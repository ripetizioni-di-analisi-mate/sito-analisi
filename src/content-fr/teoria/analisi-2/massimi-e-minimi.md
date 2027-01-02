---
titolo: "Extrema libres et extrema sous contrainte"
sommario: "Recherche des extrema d’une fonction de plusieurs variables et classification des points critiques à l’aide de la matrice hessienne. Étude des ensembles compacts et méthode des multiplicateurs de Lagrange pour les problèmes sous contrainte."
---

## Extrema sans contrainte

:::definizione{#massimo-e-minimo titolo="Maximum et minimum, locaux et globaux"}
Soit $f : A \to \mathbb{R}$ avec $A \subseteq \mathbb{R}^2$ et laisser $(x_0, y_0) \in A$.

- $(x_0, y_0)$ est un **point maximal absolu** si $f(x, y) \leq f(x_0, y_0)$ pour *chaque* $(x, y) \in A$.
- $(x_0, y_0)$ est un **point de maximum local** s’il existe $r > 0$ de telle sorte que $f(x, y) \leq f(x_0, y_0)$ pour chaque $(x, y) \in A$ avec $\sqrt{(x - x_0)^2 + (y - y_0)^2} < r$.

Avec les inégalités opposées on définit le minimum absolu et le minimum local ; maxima et minimum sont appelés **extrême**. Les définitions sont les mêmes que dans le cas d’une variable, avec le voisinage circulaire en lieu et place de l’intervalle, et elles s’étendent sans changement à $\mathbb{R}^n$. Un extrémum absolu est aussi local ; l’inverse n’est *pas* vrai, donc les deux notions nécessitent des outils différents : calcul différentiel pour l’extrema local, et une comparaison des valeurs aux candidats pour les absolus.
:::

:::esempio
$f(x, y) = x^2 + y^2$ a un **point minimal absolu** à $(0, 0)$, puisque $f(x, y) \geq 0 = f(0, 0)$ pour chaque $(x, y) \in \mathbb{R}^2$. La même fonction **n’a pas de maximum**, car le long de l’axe $x$ nous avons $f(x, 0) = x^2 \to +\infty$.
:::

## Points critiques et théorème de Fermat

:::definizione{#punto-critico titolo="Point critique"}
Soit $f$ avoir des dérivées partielles à $(x_0, y_0)$, un point intérieur du domaine. Le point $(x_0, y_0)$ est **critique** (ou **stationnaire**) pour $f$ si le gradient s’annule, c’est-à-dire si les deux conditions sont remplies *simultanément* :
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
$$
Trouver les points critiques revient à résoudre ce système de deux équations dans deux inconnues. Aux points critiques, le plan tangent au graphique est **horizontal**.
:::

::::teorema{#teorema-di-fermat titolo="Théorème de Fermat en plusieurs variables"}
Soit $(x_0, y_0)$ un point extrémum local pour $f$, intérieur au domaine, et supposez que $f$ a des dérivées partielles à $(x_0, y_0)$. Ensuite, $(x_0, y_0)$ est un **point critique** :
$$
\nabla f(x_0, y_0) = (0, 0) .
$$
Le théorème dit où chercher l’extreme non contraint : parmi les **points critiques**, en plus de tous les points intérieurs où $f$ n’est pas partiellement différentiable et aux points de la limite du domaine. Pour $f(x, y) = x^2 + y^2 - 4x$, le système $f_x = 2x - 4 = 0$, $f_y = 2y = 0$ a la solution *unique* $(2, 0)$, donc tout extrémum non contraint est à $(2, 0)$.

:::dimostrazione
Soit $(x_0, y_0)$ un point maximum local (pour le minimum, l’argument est le même). La fonction $g(t) = f(t, y_0)$ à une variable est définie dans un voisinage de $t = x_0$, car le point est intérieur au domaine, et il est différentiable à $x_0$ avec $g'(x_0) = f_x(x_0, y_0)$. Puisque $f$ a un maximum local à $(x_0, y_0)$, la restriction $g$ a un maximum local au point intérieur $x_0$, donc par **Théorème de Fermat en une variable** $g'(x_0) = 0$, c’est-à-dire $f_x(x_0, y_0) = 0$. En appliquant le même argument à $h(t) = f(x_0, t)$, nous obtenons $f_y(x_0, y_0) = 0$.
:::
::::

:::richiamo{titolo="Théorème de Fermat en une variable"}
Si $x_0$ est un point extrémum local pour $g$, intérieur au domaine, et $g$ est différentiable à $x_0$, alors $g'(x_0) = 0$.
:::

:::definizione{#punto-di-sella titolo="Point selle"}
Un point critique qui n’est pas un point d’extrémité local est appelé un **point selle**. Le nom vient du graphique de $f(x, y) = x^2 - y^2$ : l’origine est critique, mais $f(x, 0) = x^2 > 0$ et $f(0, y) = -y^2 < 0$ pour $x, y \neq 0$, donc dans chaque voisinage de l’origine la fonction prend des valeurs à la fois plus grandes et plus petites que $f(0, 0) = 0$ et l’origine **n’est pas un extrémum**. Le théorème de Fermat fournit une condition *nécessaire*, pas *suffisante*, donc après avoir trouvé les points critiques un outil est nécessaire pour les classer.

::grafico{area="abs(x);-abs(x);-2.5;2.5" segmenti="-2.3,-2.3,2.3,2.3;-2.3,2.3,2.3,-2.3" punti="0,0,pieno" etichette="1.3,0.3,f > 0;-2.1,0.3,f > 0;0.15,1.6,f < 0;0.15,-1.9,f < 0" xmin=-2.5 xmax=2.5 ymin=-2.3 ymax=2.3 uguale=1 titolo="$f(x, y) = x^2 - y^2$ est positive dans la région colorée et négative ailleurs. Elle prend donc les deux signes dans tout voisinage de l’origine"}

:::

## Matrice hessienne et classification des points critiques

:::definizione{#matrice-hessiana titolo="Matrice hessienne"}
Soit $f$ de classe $C^2$ sur un ensemble ouvert. La **Matrice hessienne** de $f$ à $(x_0, y_0)$ est la matrice des dérivées secondaires
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix} .
$$
Puisque $f$ est de classe $C^2$, par **Théorème de Schwarz**, les dérivées mixtes coïncident, d’où la matrice est **symétrique**. Dans deux variables, l’Hessienne joue le rôle du seconde dérivée dans une variable : sa définition, dans le sens défini ci-dessous, classe les points critiques.
:::

:::definizione{#segno-matrice-simmetrica titolo="Signe de la forme quadratique associée à une matrice symétrique"}
Une matrice symétrique $H$ de l’ordre $2$ s’appelle

- **positif défini** si ses valeurs propres sont toutes deux positives ;
- **négatif défini** si ses valeurs propres sont négatives ;
- **indéfinie** si elle a une valeur propre positive et une valeur propre négative ;
- semi-défini (cas dégénéré) si *au moins une* valeur propre est zéro, c’est-à-dire si $\det H = 0$.

Pour une matrice d’ordre $2$ sa définition peut être déterminée à partir du déterminant et de la première entrée, *sans* calculer les valeurs propres : puisque $\det H$ est le produit des valeurs propres, $\det H > 0$ signifie valeurs propres du même signe, avec le signe commun donné par le signe de $f_{xx}$, tandis que $\det H < 0$ signifie valeurs propres des signes opposés. Dans les variables $n$, le même critère utilise les principaux mineurs (critère de Sylvester), pour lesquels nous faisons référence au cours linéaire de l’algèbre.
:::

::::teorema{#criterio-della-hessiana titolo="Classification à l’aide de la matrice hessienne"}
Soit $f$ de classe $C^2$ et que $(x_0, y_0)$ soit un point critique avec Hessienne $H = H_f(x_0, y_0)$.

- Si $\det H > 0$ et $f_{xx}(x_0, y_0) > 0$, alors $(x_0, y_0)$ est un **point de minimum local**.
- Si $\det H > 0$ et $f_{xx}(x_0, y_0) < 0$, alors $(x_0, y_0)$ est un **point de maximum local**.
- Si $\det H < 0$, alors $(x_0, y_0)$ est un **point selle**.
- Si $\det H = 0$, le critère est *pas concluant* et le point doit être étudié directement.

Pour appliquer le critère, trouvez tous les points critiques en résolvant $\nabla f = (0, 0)$. À chaque point, calculer les trois deuxièmes dérivées partielles et examiner $\det H$ et $f_{xx}$.

:::dimostrazione
Près du point critique, le terme principal de la différence $f(x_0 + h, y_0 + k) - f(x_0, y_0)$ est déterminé par la forme quadratique associée à l’Hessienne. Laisse-moi.
$$
q(h, k) = f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 .
$$
A un point critique, les premiers dérivées s’annulent, donc la **formule Taylor de deuxième ordre** donne
$$
f(x_0 + h, y_0 + k) - f(x_0, y_0) = \frac{1}{2}\, q(h, k) + o\bigl(h^2 + k^2\bigr) \qquad \text{pour } (h, k) \to (0, 0) .
$$
Soit $\lambda_1 \leq \lambda_2$ la valeur propre de $H$. Par algèbre linéaire, la forme quadratique satisfait $\lambda_1 (h^2 + k^2) \leq q(h, k) \leq \lambda_2 (h^2 + k^2)$. Si $H$ est positif défini, alors $\lambda_1 > 0$ et
$$
f(x_0 + h, y_0 + k) - f(x_0, y_0) \geq \bigl(h^2 + k^2\bigr) \left( \frac{\lambda_1}{2} + \frac{o\bigl(h^2 + k^2\bigr)}{h^2 + k^2} \right) .
$$
Le second facteur tend vers $\dfrac{\lambda_1}{2} > 0$, donc par **conservation du signe** il est positif dans un voisinage perforé de $(0, 0)$. La différence est donc positive pour un $(h, k) \neq (0, 0)$ suffisamment petit, ce qui donne un minimum local. Si $H$ est défini négativement, appliquez ce résultat à $-f$. Si $H$ est indéfini, prenez les vecteur propres $v_1$ et $v_2$ de la norme $1$ correspondant à $\lambda_1 < 0$ et $\lambda_2 > 0$. Le long des droites à travers $(x_0, y_0)$ dans les directions $v_1$ et $v_2$, nous avons $q(t v_i) = \lambda_i t^2$, donc
$$
f\bigl((x_0, y_0) + t\, v_i\bigr) - f(x_0, y_0) = t^2 \left( \frac{\lambda_i}{2} + \frac{o(t^2)}{t^2} \right) ,
$$
qui, pour un $t$ suffisamment petit différent de $0$, est négatif pour $i = 1$ et positif pour $i = 2$. Dans chaque voisinage du point la fonction prend des valeurs à la fois en dessous et au-dessus de $f(x_0, y_0)$, donc le point est un point de selle.
:::
::::

:::esempio{titolo="Appliquer le critère"}
$f(x, y) = x^2 + 3y^2 - 6y$. Le système $f_x = 2x = 0$, $f_y = 6y - 6 = 0$ a la solution unique $(0, 1)$. Les deuxièmes dérivées sont $f_{xx} = 2$, $f_{yy} = 6$, $f_{xy} = 0$, donc $\det H = 12 > 0$ et $f_{xx} = 2 > 0$ : le point $(0, 1)$ est un **point de minimum local**, avec $f(0, 1) = -3$.
:::

## Étude directe du signe dans le cas dégénéré

:::osservazione{#caso-degenere titolo="Étude directe du signe"}
Lorsque $\det H = 0$ au point critique, la classification est obtenue en étudiant le signe de la différence
$$
f(x, y) - f(x_0, y_0)
$$
près du point. Si la différence est $\geq 0$ dans un voisinage, le point est **point de minimum local** ; si c’est $\leq 0$, un **point de maximum local** ; si dans *chaque* voisinage il faut les deux signes, le point est un **point selle**. Pour déterminer le signe, on utilise souvent deux techniques conjointement. On peut reconnaître une somme de termes positifs ou nuls (carrés, puissances paires) ou calculer la différence le long de courbes passant par le point (droites, paraboles) pour chercher des signes différents. Pour $f(x, y) = x^2 + y^4$, l’origine est critique avec un Hessienne dégénéré, et puisque $f(x, y) \geq 0 = f(0, 0)$ partout, l’origine est un point minimum absolu.
:::

:::attenzione
Le panneau peut être constant en droite, même à un point de selle. Pour $f(x, y) = (y - x^2)(y - 4x^2)$ l’origine est critique avec un Hessienne dégénéré et la restriction à chaque droite à travers l’origine a un minimum à $0$ ; sur la parabole $y = 2x^2$, au lieu de, nous avons $f = -2x^4 < 0$, tandis que sur l’axe $y$ nous avons $f = y^2 > 0$, donc l’origine est un **point selle**. Un nombre limité de restrictions peut exclure un extrémum, mais il n’est *jamais* suffisant du prouver ; un extrémum est prouvé avec une estimation valide dans tout un voisinage.

::grafico{f="2*x^2" area="4*x^2;x^2;-1.2;1.2" segmenti="-0.6,-0.6,1.2,1.2" punti="0,0,pieno" xmin=-1.2 xmax=1.2 ymin=-0.6 ymax=3 titolo="$f(x, y) = (y - x^2)(y - 4x^2)$ est négative entre les paraboles $y = x^2$ et $y = 4x^2$, dans la zone colorée. Au voisinage de l’origine, toute droite passant par l’origine, comme $y = x$ en pointillés, reste hors de la zone, tandis que la parabole $y = 2x^2$ reste à l’intérieur"}

:::

## Extrema globaux sur un compact

:::teorema{#weierstrass-in-piu-variabili titolo="Théorème des bornes atteintes"}
Soit $K \subset \mathbb{R}^2$ un ensemble compact, c’est-à-dire fermé et limité, et que $f$ soit continu sur $K$. $f$ atteint alors un **maximum absolu et minimum** sur $K$. Le théorème garantit que le problème a une solution *avant* les calculs commencent même : sur un rectangle, un disque ou un triangle (lié inclus) l’extrémité absolue d’une fonction continue existe toujours. Le théorème est indiqué dans $\mathbb{R}^n$ dans le chapitre sur les fonctions de plusieurs variables ; la preuve utilise des suites dans $\mathbb{R}^n$ et est omise.
:::

:::osservazione{#metodo-del-compatto titolo="Recherche des extrema globaux sur un compact"}
L’extrémité absolue sur $K$ est atteinte à **points intérieurs** ou sur **limite**. Aux points extrêmes intérieurs **Théorème de Fermat** s’applique, d’où les candidats sont de trois types :

- les points critiques à l’intérieur de $K$,
- tous les points intérieurs où $f$ n’est pas partiellement dissociable ;
- les points extrêmes de la restriction de $f$ à la limite de $K$.

Les valeurs de $f$ pour *tous* les candidats sont calculées et comparées : la plus grande valeur est le maximum absolu, la plus petite est le minimum absolu. La classification avec l’Hessienne n’est pas nécessaire dans cette méthode, puisque la comparaison finale des valeurs décide tout ; même un point de selle intérieure peut rester parmi les candidats sans causer d’erreurs.
:::

:::osservazione{#studio-della-frontiera titolo="Étude de la frontière"}
La restriction de $f$ à la limite est une fonction d’une variable, à étudier avec les méthodes de l’analyse mathématique 1. Les deux techniques sont la substitution et la paramétrisation.

- **Substitution** : sur les morceaux où la limite est un graphique, une variable est obtenue à partir de l’équation de la limite et remplacée. Sur le segment $y = 2$, $x \in [0, 3]$ on étudie $g(x) = f(x, 2)$ sur $[0, 3]$ ; sur le cercle $x^2 + y^2 = 1$, on peut remplacer $y^2 = 1 - x^2$ par $x \in [-1, 1]$, alors que $f$ dépend de $y$ uniquement par $y^2$.
- **Paramétrisation** : la limite est décrite par un paramètre et la fonction composite est étudiée. Pour le cercle $x^2 + y^2 = r^2$, on définit $x = r\cos t$, $y = r\sin t$ avec $t \in [0, 2\pi]$ et les études $g(t) = f(r\cos t, r\sin t)$.

Si la limite est constituée de plusieurs morceaux, tels que les côtés d’un rectangle ou d’un triangle, chaque morceau est étudié séparément et les **points de jonction** (les sommets) doivent être inclus parmi les candidats, car ils sont les paramètres des intervalles des restrictions.
:::

:::esempio{titolo="Extrema globaux sur un carré"}
$f(x, y) = xy$ sur le carré $K = [0, 1] \times [0, 1]$. La fonction est continue et $K$ est compacte, donc par le **théorème des bornes atteintes** le maximum et le minimum existent. Le seul point critique est l’origine, qui n’est *pas* intérieure à $K$, donc l’extrémité sont sur la frontière. Sur les côtés $x = 0$ et $y = 0$, on a $f = 0$. Sur le côté $x = 1$, la restriction est $g(y) = y$, croissante sur $[0, 1]$, avec des valeurs allant de $0$ à $1$. Sur le côté $y = 1$, la restriction est $g(x) = x$ et prend les mêmes valeurs. La comparaison donne le **maximum absolu** $1$ à $(1, 1)$ et le **minimum absolu** $0$, atteint à tous les points des deux côtés sur les axes.

::grafico{curve="(t+abs(t))/2,(abs(t)-t)/2,-1,1" area="1;0;0;1" punti="1,1,pieno,maximum 1" etichette="0.3,-0.27,minimum 0" xmin=-0.4 xmax=1.6 ymin=-0.4 ymax=1.5 uguale=1 titolo="Sur le carré $K = [0, 1] \times [0, 1]$, la fonction $f(x, y) = xy$ atteint son maximum $1$ au sommet $(1, 1)$ et son minimum $0$ sur les deux côtés situés sur les axes, en couleur"}

:::

## Extrema sous contrainte et multiplicateurs de Lagrange

:::definizione{#estremo-vincolato titolo="Extremum sous contrainte"}
Soient $f$ et $g$ des fonctions de classe $C^1$ et soit $Z = \{ (x, y) : g(x, y) = 0 \}$ le ensemble zéro de la contrainte. Un point $(x_0, y_0) \in Z$ est un **point maximal limité** si $f(x_0, y_0) \geq f(x, y)$ pour chaque $(x, y) \in Z$ près de $(x_0, y_0)$ ; de même pour le minimum. Autrement dit, on cherche l’extrémité de $f$ limitée à la courbe avec l’équation $g(x, y) = 0$. Théorème de Fermat **ne s’applique pas**, parce que les points de $Z$ ne sont pas intérieurs à $Z$ : une condition *nécessaire* appropriée est nécessaire, et c’est le **Théorème des multiplicateurs de Lagrange**.
:::

::::teorema{#moltiplicatori-di-lagrange titolo="Théorème des multiplicateurs de Lagrange"}
Soit $f, g$ de classe $C^1$ et que $(x_0, y_0)$ soit un point extrémum limité pour $f$ avec la contrainte $g(x, y) = 0$. Si $\nabla g(x_0, y_0) \neq (0, 0)$, alors il existe $\lambda \in \mathbb{R}$, appelé un **Multiplicateur de lagrange**, tel que
$$
\nabla f(x_0, y_0) = \lambda\, \nabla g(x_0, y_0) .
$$
Aux points d’extremum sous contrainte, les deux gradients sont **parallèle**. Les courbes de niveau de $f$ sont **tangente** à la courbe de contrainte. Si elles la traversaient, la valeur de $f$ continuerait à croître le long de la contrainte.

:::dimostrazione
Comme $\nabla g(x_0, y_0) \neq (0, 0)$, l’un des deux dérivées partielles de $g$ est non nul ; laissez $g_y(x_0, y_0) \neq 0$ (dans le cas $g_x \neq 0$ les rôles des variables sont échangés). Par le **théorème implicite de fonction**, près de $(x_0, y_0)$, le ensemble $Z$ est le graphique d’une fonction $y = \varphi(x)$ de classe $C^1$ avec $\varphi(x_0) = y_0$ et
$$
\varphi'(x_0) = -\frac{g_x(x_0, y_0)}{g_y(x_0, y_0)} .
$$
La fonction à une variable $h(x) = f(x, \varphi(x))$ a un extrémum local au point intérieur $x_0$, donc par **Théorème de Fermat** et par **dérivation d’une fonction composée**
$$
0 = h'(x_0) = f_x(x_0, y_0) + f_y(x_0, y_0)\, \varphi'(x_0)
= f_x(x_0, y_0) - f_y(x_0, y_0)\, \frac{g_x(x_0, y_0)}{g_y(x_0, y_0)} .
$$
La détermination de $\lambda = \dfrac{f_y(x_0, y_0)}{g_y(x_0, y_0)}$, à partir de l’égalité, fait suite à $f_x(x_0, y_0) = \lambda\, g_x(x_0, y_0)$, et à la définition de $\lambda$, à la $f_y(x_0, y_0) = \lambda\, g_y(x_0, y_0)$, qui est la revendication.
:::
::::

:::richiamo{titolo="Théorème des fonctions implicites"}
Si $g$ est de classe $C^1$, $g(x_0, y_0) = 0$ et $g_y(x_0, y_0) \neq 0$, alors près de $(x_0, y_0)$, l’ensemble zéro de $g$ est le graphique d’une fonction $y = \varphi(x)$ de classe $C^1$, avec $\varphi'(x) = -\dfrac{g_x(x, \varphi(x))}{g_y(x, \varphi(x))}$.
:::

:::osservazione{#sistema-di-lagrange titolo="Système de Lagrange"}
Le théorème transforme la recherche d’extrema contraint en résolution du **système de trois équations** dans les trois inconnues $x$, $y$, $\lambda$ :
$$
\begin{cases}
f_x(x, y) = \lambda\, g_x(x, y) \\[4pt]
f_y(x, y) = \lambda\, g_y(x, y) \\[4pt]
g(x, y) = 0
\end{cases}
$$
Les solutions du système, ainsi que tous les points de la contrainte avec $\nabla g = (0, 0)$, sont les candidats. Lorsque la contrainte est un ensemble compact, par le **théorème des bornes atteintes**, le maximum et le minimum existent et sont trouvés en comparant les valeurs de $f$ aux candidats. Lorsque la contrainte n’est *pas* compacte, l’existence doit être **justifié séparément**, par exemple en étudiant le comportement de $f$ le long de la contrainte à l’infini. La valeur de $\lambda$ sert seulement à résoudre le système et en règle générale n’apparaît pas dans la réponse.
:::

:::esempio{titolo="Maximum et minimum sur un cercle"}
Extrema de $f(x, y) = x + y$ avec la contrainte $g(x, y) = x^2 + y^2 - 2 = 0$. Le gradient $\nabla g = (2x, 2y)$ s’annule *seulement* à l’origine, qui n’appartient pas à la contrainte, d’où tous les candidats résolvent le système
$$
\begin{cases}
1 = 2\lambda x \\[4pt]
1 = 2\lambda y \\[4pt]
x^2 + y^2 = 2
\end{cases}
$$
De la première des deux équations $\lambda \neq 0$ et $x = y = \dfrac{1}{2\lambda}$ ; en remplaçant la troisième, nous obtenons $2x^2 = 2$, donc $x = \pm 1$. Les candidats sont $(1, 1)$ avec $f = 2$ et $(-1, -1)$ avec $f = -2$ ; puisque le cercle est compact, le **maximum sous contrainte** est $2$ et le **minimum sous contrainte** est $-2$.

::grafico{curve="sqrt(2)*cos(t),sqrt(2)*sin(t),0,6.29" segmenti="-0.4,2.4,2.4,-0.4;-2.2,2.2,2.2,-2.2;-2.4,0.4,0.4,-2.4" vettori="1,1,1.6,1.6,∇f" punti="1,1,pieno;-1,-1,pieno" etichette="1.65,0.55,x + y = 2;-2.45,-0.9,x + y = −2" xmin=-2.6 xmax=2.6 ymin=-2.5 ymax=2.5 uguale=1 titolo="La contrainte $x^2 + y^2 = 2$ et les courbes de niveau $x + y = k$ pour $k = -2, 0, 2$ (en pointillés). Au maximum $(1, 1)$ et au minimum $(-1, -1)$, la courbe de niveau est tangente au cercle et $\nabla f$ est orthogonal aux deux courbes"}

:::

:::attenzione
L’hypothèse $\nabla g \neq (0, 0)$ *ne peut pas* est omise. Sur la courbe $g(x, y) = y^3 - x^2 = 0$, la fonction $f(x, y) = y$ a un **minimum sous contrainte** à l’origine, car sur la contrainte $y = x^{\frac{2}{3}} \geq 0$ ; le système Lagrange nécessite $(0, 1) = \lambda\,(-2x, 3y^2)$, qui à l’origine devient $(0, 1) = (0, 0)$ et n’a pas de solution. Le point s’échappe du système car $\nabla g(0, 0) = (0, 0)$ : les points de la contrainte où le gradient de $g$ s’annule doivent être **ajouté à la main** pour les candidats.

::grafico{f="cbrt(x*x)" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-0.6 ymax=2 titolo="La contrainte $y^3 - x^2 = 0$, soit $y = \sqrt[3]{x^2}$. La fonction $f(x, y) = y$ admet un minimum sous contrainte à l’origine, où $\nabla g = (0, 0)$ et où la courbe présente un point de rebroussement"}

:::

## Deux contraintes en trois variables

:::teorema{#due-vincoli titolo="Méthode des multiplicateurs pour deux contraintes"}
Soit $f, g, h$ de classe $C^1$ sur $\mathbb{R}^3$ et $(x_0, y_0, z_0)$ un point extrême pour $f$ sur l’ensemble défini par les deux conditions simultanées
$$
\begin{cases}
g(x, y, z) = 0 \\[4pt]
h(x, y, z) = 0
\end{cases}
$$
qui est en général une courbe d’espace, l’intersection de deux surfaces. Si $\nabla g$ et $\nabla h$ sont **linéairement indépendantes** au point, alors il existe $\lambda, \mu \in \mathbb{R}$ de telle sorte que
$$
\nabla f(x_0, y_0, z_0) = \lambda\, \nabla g(x_0, y_0, z_0) + \mu\, \nabla h(x_0, y_0, z_0) .
$$
Le système résultant a **cinq équations** dans les cinq inconnues $x$, $y$, $z$, $\lambda$, $\mu$. Le cas typique est l’intersection d’une sphère avec un plan ; quand une des contraintes peut être résolue explicitement, il est pratique de la remplacer et de réduire à une seule contrainte en deux variables.
:::

## Problèmes d’optimisation géométrique

:::osservazione{#impostazione-problemi-geometrici titolo="Mise en équations d’un problème géométrique"}
Un problème d’optimisation géométrique demande le chiffre qui maximise ou minimise une quantité (zone, volume, distance, coût) dans une condition donnée. La configuration suit *toujours* les mêmes étapes.

- Les variables sont choisies, c’est-à-dire les mesures qui déterminent la figure, avec les restrictions géométriques ($x > 0$ pour une longueur).
- La **fonction objective** à optimiser est écrit, avec l’**équation de contrainte** reliant les variables.
- Le problème est résolu par substitution, en obtenant une variable de la contrainte de réduire à une fonction d’une variable, ou avec des multiplicateurs Lagrange ; avec deux variables et une contrainte qui peut être résolue explicitement, la substitution est généralement plus rapide.
- On justifie que l’extrémité trouvée est vraiment absolue : avec le théorème de valeur extrême si le domaine est compact, sinon en étudiant la fonction objective aux extrémités du domaine (par exemple, un volume qui tend vers $0$ à la limite rend le point critique intérieur unique un maximum).

Pour les distances, il est pratique d’optimiser le **carré de la distance**, qui a les mêmes points extrêmes que la distance et évite la racine carrée dans les calculs.
:::

:::esempio{titolo="Rectangle d’aire maximale"}
Parmi les rectangles avec périmètre $20$, nous cherchons celui avec une aire maximale. En dénotant par $x$ et $y$, les dimensions, avec $x, y > 0$, la contrainte est $2x + 2y = 20$, c’est-à-dire $y = 10 - x$ avec $x \in (0, 10)$, et l’objectif devient
$$
A(x) = x\,(10 - x) = 10x - x^2 .
$$
Comme $A'(x) = 10 - 2x$ ne s’annule qu’en $x = 5$ et que $A$ est croissante avant ce point et décroissante après, le **maximum absolu** sur $(0, 10)$ vaut $A(5) = 25$. Il est atteint pour le **carré** de côté $5$. Aux extrémités du domaine, l’aire tend vers $0$, en accord avec le fait que le maximum est intérieur.

::grafico{f="x*(10-x)" xmin=0 xmax=10 ymin=0 ymax=30 punti="5,25,pieno" nomi="x,A" legenda="A(x) = x(10 - x)" titolo="Aire $A(x) = x(10 - x)$ des rectangles de périmètre $20$. Le maximum est atteint au sommet de la parabole, pour $x = 5$"}

:::
