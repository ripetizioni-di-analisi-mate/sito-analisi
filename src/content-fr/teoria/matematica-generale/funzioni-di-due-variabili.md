---
titolo: "Fonctions de deux variables"
sommario: "Décrire des points et des ensembles du plan, déterminer les domaines de définition et les courbes de niveau, puis calculer les dérivées partielles, les gradients, les plans tangents et les différentielles. Ces outils permettent aussi de décrire la production, l’utilité et les rendements d’échelle."
---

## Le plan ℝ², voisinages et ensembles

:::definizione{#piano-r2 titolo="Le plan ℝ²"}
L’ensemble $\mathbb{R}^2$ est formé de tous les **couples ordonnés** $(x, y)$ de nombres réels. Dans un repère cartésien orthogonal, chaque couple correspond à un unique point $P = (x, y)$ et chaque point à un unique couple. Cette correspondance permet d’identifier $\mathbb{R}^2$ au plan. Comme le couple est *ordonné*, $(1, 3)$ et $(3, 1)$ sont deux points distincts. Une fonction de deux variables attribue un nombre à chaque point d’une région du plan. La distance et les voisinages aident à décrire ces régions.
:::

:::definizione{#distanza titolo="Distance entre deux points"}
La **distance** entre les points $P = (x_1, y_1)$ et $Q = (x_2, y_2)$ est
$$
d(P, Q) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} .
$$
Les différences $x_2 - x_1$ et $y_2 - y_1$ donnent les deux côtés de l’angle droit d’un triangle droit avec l’hypoténuse $PQ$, donc la formule suit du théorème pythagore. Pour $P = (1, 1)$ et $Q = (4, 5)$, la distance est $d(P, Q) = \sqrt{3^2 + 4^2} = 5$. La distance entre $P = (x, y)$ et l’origine $O$ est $\sqrt{x^2 + y^2}$. Les points à la distance $r$ de $(x_0, y_0)$ forment le cercle avec l’équation $(x - x_0)^2 + (y - y_0)^2 = r^2$.

::grafico{linee="1,1 4,5" segmenti="1,1,4,1;4,1,4,5" punti="1,1,pieno,P;4,5,pieno,Q" etichette="2.2,0.55,Δx = 3;4.2,3,Δy = 4;1.4,3.3,d = 5" xmin=-1 xmax=6 ymin=-1 ymax=6 uguale=1 titolo="La distance entre $P = (1, 1)$ et $Q = (4, 5)$ est la longueur de l’hypoténuse du triangle droit avec les côtés de l’angle droit $3$ et $4$, donc elle est égale à $\sqrt{9 + 16} = 5$"}

:::

:::definizione{#intorno titolo="Disque ouvert"}
Soit $P_0 = (x_0, y_0)$ un point et $r > 0$ un nombre réel. Le **ouvrir le disque** avec centre $P_0$ et rayon $r$ est l’ensemble de points dont la distance de $P_0$ est inférieure à $r$ :
$$
B(P_0, r) = \{ P \in \mathbb{R}^2 : d(P, P_0) < r \} = \{ (x, y) : (x - x_0)^2 + (y - y_0)^2 < r^2 \} .
$$
C’est le disque avec centre $P_0$ et rayon $r$, à l’exclusion de son cercle de limite. Ces voisinages du plan correspondent aux intervalles $(x_0 - r, x_0 + r)$ sur la droite réelle. Par exemple, $(2, 3)$ appartient à $B((1, 2), 2)$ parce que sa distance du centre est $\sqrt{2} < 2$. Le point $(3, 4)$ est à l’extérieur du disque parce que sa distance est $\sqrt{8} > 2$.
:::

:::definizione{#punti-interni-frontiera titolo="Points intérieurs et points de la frontière"}
Soit $A$ un sous-ensemble du plan et $P_0$ un point.

- $P_0$ est **intérieur** à $A$ s’il y a un voisinage $B(P_0, r)$ contenu dans $A$.
- $P_0$ est **extérieur** à $A$ s’il y a un voisinage $B(P_0, r)$ qui ne contient aucun point de $A$.
- $P_0$ est un point **limite** de $A$ si *chaque* voisinage de $P_0$ contient les deux points de $A$ et les points non dans $A$.

L’ensemble des points de limite est appelé **limite** de $A$. Un point de frontière peut appartenir ou non à $A$. Pour le disque $A = \{ (x, y) : x^2 + y^2 < 1 \}$ considérer un point $P_0$ avec $x^2 + y^2 < 1$. Sa distance par rapport à l’origine est $d(P_0, O) < 1$, donc sa distance par rapport au cercle est $1 - d(P_0, O)$. Le disque avec centre $P_0$ et rayon $r = 1 - d(P_0, O)$ est donc contenu dans $A$, et $P_0$ est intérieur. Les points du cercle $x^2 + y^2 = 1$, d’autre part, sont des points de limite, parce que chaque disque centré sur l’un d’eux contient des points plus proches de l’origine et des points plus éloignés de lui.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="0.3+sqrt(abs(0.25-(x-0.3)^2));0.3-sqrt(abs(0.25-(x-0.3)^2));-0.2;0.8|-0.8+sqrt(abs(0.0625-(x-0.6)^2));-0.8-sqrt(abs(0.0625-(x-0.6)^2));0.35;0.85" punti="0.3,0.3,pieno,P₀;0.6,-0.8,pieno,Q" etichette="-0.55,-0.45,A" xmin=-2 xmax=2 ymin=-1.5 ymax=1.5 uguale=1 legenda=";x^2 + y^2 = 1" titolo="Le disque ouvert $x^2 + y^2 < 1$ a une limite en tirets. Le point intérieur $P_0$ a un voisinage contenu dans le disque, tandis que chaque voisinage du point limite $Q$ contient des points à l’intérieur et à l’extérieur du disque"}

:::

:::definizione{#aperti-chiusi-limitati titolo="Ensembles ouverts, fermés et bornés"}
Soit $A$ un sous-ensemble du plan.

- $A$ est **ouvert** si tous ses points sont intérieurs, c’est-à-dire s’il ne contient aucun de ses points limites.
- $A$ est **fermé** s’il contient tous ses points de limite.
- $A$ est limité si elle est contenue dans un disque assez grand, c’est-à-dire s’il existe $R > 0$ tel que $d(P, O) \leq R$ pour chaque $P \in A$.

Le disque $x^2 + y^2 < 1$ est ouvert et limité. Le disque $x^2 + y^2 \leq 1$ est fermé et limité. Le demi-plan $y > 0$ est ouvert et non consolidé. En général, les inégalités strictes entre les fonctions continues définissent les ensembles ouverts et les inégalités non-strictes définissent les ensembles fermés. Le théorème de valeur extrême s’applique aux ensembles fermés et bornés, qui se trouvent également dans le chapitre sur les extrèmes non contraints et limités.
:::

:::attenzione
Un ensemble ne peut être ni ouvert ni fermé. L’annulaire $A = \{ (x, y) : 1 \leq x^2 + y^2 < 4 \}$ contient les points du cercle $x^2 + y^2 = 1$, qui sont des points limites, donc il n’est pas ouvert. Le point $(2, 0)$ est un point de limite et n’appartient pas à $A$, car $2^2 + 0^2 = 4$, donc $A$ n’est pas fermé.
:::

## Fonctions de deux variables et domaines de définition

:::definizione{#funzione-due-variabili titolo="Fonction de deux variables"}
Soit $D$ un sous-ensemble de $\mathbb{R}^2$. Une **fonction de deux variables** $f : D \to \mathbb{R}$ attribue à *chacune* point $(x, y) \in D$ *exactement un* le nombre réel $f(x, y)$. Le ensemble $D$ est l’**ensemble de définition**. Les variables $x$ et $y$ sont indépendantes, donc elles peuvent être variées séparément. Par exemple, $f(x, y) = x^2 y - 3y$ à $(2, 1)$ égale $4 - 3 = 1$. De nombreuses quantités économiques dépendent de plus d’une variable. Par exemple, la production dépend des quantités de capital et de main-d’œuvre utilisées, et une utilité de consommation dépend des quantités de biens achetés.
:::

:::definizione{#dominio-due-variabili titolo="Ensemble de définition naturel"}
Lorsqu’une fonction de deux variables est donnée uniquement par une formule, son **domaine naturel** est l’ensemble des points $(x, y)$ où cette formule est définie. Les conditions sont les mêmes que pour les fonctions d’une variable.

- les dénominateurs ne sont pas zéro ;
- les radicandes des racines de l’indice pair sont non négatifs ;
- les arguments des logarithmes sont strictement positifs.

Les solutions sont des régions du plan et peuvent être présentées dans un diagramme. Les droites, les paraboles et les cercles sont les courbes limites les plus communes.

- La droite $ax + by + c = 0$ divise le plan en deux demi-plans. Dans une, $ax + by + c > 0$. Dans l’autre, $ax + by + c < 0$. Pour savoir lequel est, testez un point de la droite, habituellement l’origine.
- L’inégalité $y > g(x)$ identifie les points qui se situent au-dessus du graphique de $g$.
- L’inégalité $(x - x_0)^2 + (y - y_0)^2 < r^2$ identifie les points intérieurs de la région circulaire avec le centre $(x_0, y_0)$ et le rayon $r$.

Une droite solide indique une courbe de limite qui appartient au domaine. Une droite en tirets indique une courbe de limite exclue.
:::

:::esempio{titolo="Domaine au-dessus d’une parabole"}
Pour $f(x, y) = \sqrt{y - x^2}$, la racine carrée nécessite $y - x^2 \geq 0$, ce qui équivaut à $y \geq x^2$. Le domaine est donc la région sur ou au-dessus de la parabole $y = x^2$. Le point $(0, 1)$ appartient au domaine car $1 \geq 0$. Le point $(2, 1)$ est en dehors du domaine car $1 < 4$. Le domaine est fermé car il contient sa limite, la parabole. Il est non consolidé car il contient chaque point $(0, y)$ avec $y \geq 0$.

::grafico{f="x^2" area="5;x^2;-2.24;2.24" punti="0,1,pieno;2,1,vuoto" xmin=-3 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="Le domaine de $\sqrt{y - x^2}$ est la région sur ou au-dessus de la parabole $y = x^2$"}

:::

:::esempio{titolo="Domaine avec une racine carrée et un logarithme"}
Pour $f(x, y) = \sqrt{4 - x^2 - y^2} + \ln(y - x)$, les deux conditions doivent être réunies :
$$
\begin{cases}
4 - x^2 - y^2 \geq 0 \\[4pt]
y - x > 0
\end{cases}
\iff
\begin{cases}
x^2 + y^2 \leq 4 \\[4pt]
y > x
\end{cases}
$$
La première condition donne le disque fermé centré à l’origine avec le rayon $2$. La seconde donne le demi-plan ouvert au-dessus de la droite $y = x$. Le domaine est leur intersection, la région semi-circulaire au-dessus de la droite $y = x$. Il est limité parce qu’il se trouve dans le disque de rayon $2$. Il n’est pas ouvert car il contient des points sur le cercle. Il n’est pas fermé car il exclut le diamètre de la droite $y = x$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;t,t,-3,3" area="sqrt(abs(4-x^2));max(x,-sqrt(abs(4-x^2)));-2;1.4142" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="x^2 + y^2 = 4;y = x" titolo="Le domaine de $\sqrt{4 - x^2 - y^2} + \ln(y - x)$ : la partie du disque de rayon $2$ au-dessus de la droite $y = x$, y compris l’arc circulaire et à l’exclusion de la droite"}

:::

## Graphe et courbes de niveau

:::definizione{#grafico-due-variabili titolo="Graphe d’une fonction de deux variables"}
La **courbe** de $f : D \to \mathbb{R}$ est le ensemble de points dans l’espace
$$
G_f = \{ (x, y, z) : (x, y) \in D, \ z = f(x, y) \} .
$$
Pour chaque point $(x, y)$ du domaine, tracer la hauteur $z = f(x, y)$. Les points résultants forment une **surface**. Le graphique de $f(x, y) = ax + by + c$ est un plan. Le graphique de $f(x, y) = x^2 + y^2$ est un paraboloide en forme de bol avec son point le plus bas à l’origine, puisque $x^2 + y^2 \geq 0$ et égal $0$ seulement à $(0, 0)$. Les sections horizontales aident à décrire une surface difficile à dessiner à la main.
:::

:::definizione{#curve-di-livello titolo="Courbes de niveau"}
Soit $k$ un vrai numéro. La **courbe de niveau** pour le niveau $k$ de $f$ est composé des points du domaine où $f$ est égal à $k$.
$$
L_k = \{ (x, y) \in D : f(x, y) = k \} .
$$
Sur le graphique, la courbe de niveau est l’intersection de la surface avec le plan horizontal $z = k$, projeté sur le plan $xy$, comme une droite de contour sur une carte topographique. Le ensemble $L_k$ peut être vide. Les courbes de niveau distinctes sont disjointes parce que $f$ prend une valeur unique à chaque point. Pour $f(x, y) = x^2 + y^2$, la courbe de niveau au niveau $k$ est vide lorsque $k < 0$, est uniquement constituée de l’origine lorsque $k = 0$, et est le cercle centré à l’origine avec le rayon $\sqrt{k}$ lorsque $k > 0$. Les courbes de niveau des fonctions de production et d’utilité sont des isoquants et des courbes d’indifférence.

::grafico{curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="x^2 + y^2 = 1;x^2 + y^2 = 4" titolo="Les courbes de niveau $k = 1$ et $k = 4$ de $f(x, y) = x^2 + y^2$ sont des cercles avec des rayons $1$ et $2$. La courbe de niveau pour $0$ est constituée de l’origine seule"}

:::

## Limites et continuité

:::definizione{#limiti-continuita titolo="Limite et continuité"}
Soit $f : D \to \mathbb{R}$, et soit $P_0$ un point intérieur de $D$ ou un point limite de $D$. $f$ a **limite** $\ell$ comme $P \to P_0$ si pour chaque $\varepsilon > 0$ il y a un $\delta > 0$ tel que
$$
P \in D, \quad 0 < d(P, P_0) < \delta \implies |f(P) - \ell| < \varepsilon ,
$$
et nous écrivons $\displaystyle\lim_{(x, y) \to (x_0, y_0)} f(x, y) = \ell$. La définition est celle des fonctions d’une variable, la distance dans le plan au lieu de $|x - x_0|$, et elle exige que les valeurs de $f$ soient proches de $\ell$ à *tous* les points assez proches de $P_0$, quelle que soit la direction qu’on approche. La fonction est **continue** à $P_0 \in D$ si $\displaystyle\lim_{P \to P_0} f(P) = f(P_0)$. Les polynômes en $x$ et $y$, exponentiels, logarithmes, racines et les fonctions obtenues à partir de ces derniers par des sommes, produits, quotients et compositions sont continus sur leur domaine, comme les fonctions d’une variable vue dans le sujet sur les limites et la continuité. Par exemple, $\displaystyle\lim_{(x, y) \to (1, 2)} (x^2 y + y) = 2 + 2 = 4$, parce que le polynôme est continu. Pour la théorie complète, voir le sujet sur les fonctions de plusieurs variables dans l’analyse mathématique 2.
:::

:::attenzione
Si l’approche de $P_0$ selon deux courbes différentes donne des valeurs limites différentes, la limite n’existe *pas*. La fonction $f(x, y) = \dfrac{2xy}{x^2 + y^2}$ est définie loin de l’origine. Le long de la droite $y = mx$ avec $x \neq 0$, sa valeur est
$$
f(x, mx) = \frac{2m x^2}{x^2 + m^2 x^2} = \frac{2m}{1 + m^2} ,
$$
une valeur qui dépend de la droite. Sur l’axe $x$, avec $m = 0$, la fonction est égale à $0$ ; sur la droite $y = x$, avec $m = 1$, elle est égale à $1$. Par conséquent, la limite de $f$ comme $(x, y) \to (0, 0)$ n’existe pas.
:::

:::teorema{#weierstrass-due-variabili titolo="Théorème des bornes atteintes pour une fonction de deux variables"}
Soit $f$ une fonction continue sur un sous-ensemble $D$ non vide, fermé et borné du plan. $f$ atteint alors un maximum et un minimum sur $D$.

Cela étend le théorème de valeur extrême du chapitre sur les limites et la continuité. Ici, l’intervalle fermé et limité $[a, b]$ est remplacé par un ensemble fermé et limité dans le plan. Pour la preuve, voir Analyse mathématique 2. Le théorème garantit l’existence des maxima absolu et minima recherchés dans le sujet sur l’extreme non contraint et limité. Si l’ensemble n’est pas fermé, la conclusion peut échouer. Sur le disque ouvert $x^2 + y^2 < 1$ la fonction $f(x, y) = x$ prend des valeurs aussi proches que souhaité de $1$, mais pas de la valeur $1$, parce que le point $(1, 0)$ n’appartient pas au disque ; donc le maximum n’existe pas.
:::

## Dérivées partielles et gradient

:::definizione{#derivate-parziali titolo="Dérivées partielles"}
Soit $(x_0, y_0)$ un point intérieur au domaine de $f$. Si $y = y_0$ est maintenu fixe, la fonction $x \mapsto f(x, y_0)$ dépend de $x$ seul, et sa dérivée à $x_0$ est la **dérivée partiel** de $f$ par rapport à $x$ :
$$
f_x(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h} .
$$
De la même manière, en tenant $x = x_0$ fixe, on définit
$$
f_y(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0, y_0 + h) - f(x_0, y_0)}{h} .
$$
La notation $\dfrac{\partial f}{\partial x}$ et $\dfrac{\partial f}{\partial y}$ est également utilisée. La dérivée $f_x$ donne le taux de variation de $f$ car seul $x$ varie. Sur le graphique, c’est la pente de la section transversale obtenue en croisant la surface avec le plan vertical $y = y_0$. Il est calculé en différenciant en ce qui concerne $x$, en tenant $y$ fixe, en utilisant les règles du chapitre sur les dérivées. Pour $f(x, y) = x^2 y + 3y^3$,
$$
f_x(x, y) = 2xy,
\qquad
f_y(x, y) = x^2 + 9y^2 ,
$$
donc à $(1, 2)$ leurs valeurs sont $f_x(1, 2) = 4$ et $f_y(1, 2) = 1 + 36 = 37$.
:::

:::esempio{titolo="Dérivées partiels avec les règles de dérivation"}
Pour $f(x, y) = e^{xy} + \ln(x^2 + y)$, défini où $x^2 + y > 0$, la règle de dérivation des fonctions composées donne
$$
f_x(x, y) = y\,e^{xy} + \frac{2x}{x^2 + y},
\qquad
f_y(x, y) = x\,e^{xy} + \frac{1}{x^2 + y} .
$$
Dans le calcul de $f_x$ la dérivée de $xy$ par rapport à $x$ est $y$, parce que $y$ est une constante ; dans le calcul de $f_y$, la dérivée de $x^2 + y$ par rapport à $y$ est $1$, parce que $x^2$ est une constante. En $(0, 1)$ nous obtenons $f_x(0, 1) = 1 + 0 = 1$ et $f_y(0, 1) = 0 + 1 = 1$.
:::

:::definizione{#gradiente titolo="Gradient"}
Si les deux dérivées partiels existent à $(x, y)$, le **gradient** de $f$ à $(x, y)$ est le vecteur dont les composantes sont ces dérivées.
$$
\nabla f(x, y) = \big( f_x(x, y), \ f_y(x, y) \big) .
$$
Le gradient enregistre les taux de changement dans les deux directions de coordonnées. Lorsque non nul, il pointe dans la direction de l’augmentation la plus rapide de $f$ et est perpendiculaire à la courbe de niveau à travers le point. L’analyse mathématique 2 couvre la première propriété. La seconde suit en prenant la dérivée le long d’une courbe. Pour $f(x, y) = x^2 y + 3y^3$, le gradient est $\nabla f(1, 2) = (4, 37)$. Les points où le gradient est zéro sont appelés **points fixes**. Ils sont candidats pour maxima et minimum dans le chapitre sur l’extrême non contrainte et contrainte.
:::

:::attenzione
Pour les fonctions d’une variable, l’existence de la dérivée implique une continuité ; l’existence des dérivées partiels, d’autre part, n’implique *pas* une continuité. Soit $f(x, y) = \dfrac{2xy}{x^2 + y^2}$ pour $(x, y) \neq (0, 0)$ et $f(0, 0) = 0$. Sur les axes, la fonction est égale à $0$, donc $f(h, 0) - f(0, 0) = 0$ et $f(0, h) - f(0, 0) = 0$ pour chaque $h$, et il s’ensuit que $f_x(0, 0) = f_y(0, 0) = 0$. La fonction, cependant, n’est pas continue à l’origine, parce que sa limite à $(0, 0)$ n’existe pas.
:::

## Dérivées partielles secondes et théorème de Schwarz<span id="second-derivatives-and-schwarzs-theorem"></span>

:::definizione{#derivate-seconde titolo="Dérivées partielles secondes"}
Les dérivées partiels $f_x$ et $f_y$ sont eux-mêmes des fonctions de deux variables. Si leurs dérivées partiels existent, il s’agit de **deuxièmes dérivées partiels** de $f$.
$$
f_{xx} = (f_x)_x,
\qquad
f_{xy} = (f_x)_y,
\qquad
f_{yx} = (f_y)_x,
\qquad
f_{yy} = (f_y)_y .
$$
Les dérivées $f_{xy}$ et $f_{yx}$ sont appelés **dérivées partiels mixtes**. Dans $f_{xy}$, la différenciation est d’abord en ce qui concerne $x$ puis en ce qui concerne $y$. Pour $f(x, y) = x^2 y + 3y^3$, les premiers dérivées partiels $f_x = 2xy$ et $f_y = x^2 + 9y^2$ donnent
$$
f_{xx} = 2y,
\qquad
f_{xy} = 2x,
\qquad
f_{yx} = 2x,
\qquad
f_{yy} = 18y .
$$
Les deuxièmes dérivées partiels décrivent la façon dont les pentes changent, tout comme $f''$ le fait pour une fonction d’une variable.
:::

:::teorema{#teorema-di-schwarz titolo="Théorème de Schwarz"}
Soit $f$ une fonction définie sur un ensemble ouvert $A$, et laissez les dérivées mixtes $f_{xy}$ et $f_{yx}$ être continus sur $A$. Alors
$$
f_{xy}(x, y) = f_{yx}(x, y) \qquad \text{pour tout } (x, y) \in A .
$$
Le théorème donne trois deuxièmes dérivées partiels distincts pour calculer les fonctions utilisées dans les applications, puisque l’ordre de dérivation n’affecte pas les dérivées partiels mixtes. Les polynômes, exponentiels, logarithmes et leurs combinaisons satisfont aux hypothèses de leurs domaines ouverts. L’informatique des dérivées partiels mixtes dans les deux ordres fournit un contrôle. Par exemple, les deux ordres donnent tous deux $2x$ dans le calcul précédent. Pour la preuve, voir le chapitre sur le calcul différentiel dans l’analyse mathématique 2.
:::

:::definizione{#matrice-hessiana titolo="Matrice hessienne"}
Si $f$ a des dérivées partiels à $(x, y)$, la **Matrice hessienne** de $f$ à $(x, y)$ est la matrice carrée de taille $2$
$$
H(x, y) =
\begin{pmatrix}
f_{xx}(x, y) & f_{xy}(x, y) \\
f_{yx}(x, y) & f_{yy}(x, y)
\end{pmatrix} .
$$
Lorsque les hypothèses du théorème de Schwarz tiennent, les entrées hors-diagone sont égales, de sorte que la matrice hessienne est **symétrique** telle que définie dans le chapitre sur les matrices, les déterminants et les systèmes linéaires. Pour $f(x, y) = x^2 y + 3y^3$, nous avons
$$
H(1, 2) =
\begin{pmatrix}
4 & 2 \\
2 & 36
\end{pmatrix},
\qquad
\det H(1, 2) = 144 - 4 = 140 .
$$
Le signe de $\det H$ et de $f_{xx}$ aux points fixes permet de reconnaître les maxima, les minima et les points de selle, comme le montre le sujet sur les extrèmes non contraints et limités.
:::

## Différentielle, plan tangent et approximation linéaire<span id="ajustage-différentiel-plan-tangent-et-linéaire"></span>

:::definizione{#differenziabilita titolo="Fonction différentiable"}
Soit $(x_0, y_0)$ un point intérieur au domaine de $f$ où existent les dérivées partiels $f_x(x_0, y_0)$ et $f_y(x_0, y_0)$. La fonction $f$ est **dérivable** à $(x_0, y_0)$ si
$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + f_x(x_0, y_0)\,h + f_y(x_0, y_0)\,k + R(h, k),
$$
avec un $R(h, k)$ restant satisfaisant $\displaystyle\lim_{(h, k) \to (0, 0)} \frac{R(h, k)}{\sqrt{h^2 + k^2}} = 0$. Pour les petits déplacements, le changement de $f$ est approximatif par une expression linéaire en $h$ et $k$, avec une erreur négligeable par rapport à la longueur du déplacement $\sqrt{h^2 + k^2}$. Une fonction dérivable en un point est continue là parce que le côté droit tend vers $f(x_0, y_0)$ comme $(h, k) \to (0, 0)$. Le **Théorème différentiel total** donne un critère pratique. Si $f_x$ et $f_y$ existent et sont continus sur un ensemble ouvert, alors $f$ est dérivable à chaque point de ce ensemble. La preuve est dans l’analyse mathématique 2. Ainsi, les fonctions construites à partir de polynômes, exponentiels et logarithmes sont dérivables aux points intérieurs de leurs domaines.
:::

:::definizione{#piano-tangente titolo="Plan tangent"}
Soit $f$ une fonction dérivable à $(x_0, y_0)$. Le **Plan tangent** au graphique de $f$ au point $(x_0, y_0, f(x_0, y_0))$ est le plan
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0) .
$$
Le plan passe par le point du graphique et a les mêmes pentes $f_x$ et $f_y$ que la surface dans les directions de coordonnées. Il est le pendant de la droite tangente $y = f(x_0) + f'(x_0)\,(x - x_0)$ dans le chapitre sur les dérivées. Pour $f(x, y) = x^2 + y^2$ à $(1, 2)$, la hauteur est $f(1, 2) = 5$ et les pentes sont $f_x = 2x = 2$ et $f_y = 2y = 4$. Le plan tangent est donc
$$
z = 5 + 2\,(x - 1) + 4\,(y - 2) = 2x + 4y - 5 .
$$
:::

:::teorema{#differenziale titolo="Différentielle et approximation linéaire"}
Soit $f$ une fonction dérivable à $(x_0, y_0)$. Le **différentiel** de $f$ à $(x_0, y_0)$ est
$$
df = f_x(x_0, y_0)\,dx + f_y(x_0, y_0)\,dy ,
$$
où $dx$ et $dy$ sont les incréments des variables. Pour les petits incréments, l’**approximation linéaire**
$$
f(x_0 + dx, y_0 + dy) \approx f(x_0, y_0) + f_x(x_0, y_0)\,dx + f_y(x_0, y_0)\,dy ,
$$
L’approximation découle de la différenciation en négligeant le reste. La droite donne la hauteur du plan tangent. Pour $f(x, y) = x^2 + y^2$ à $(x_0, y_0) = (1, 2)$ avec $dx = 0{,}1$ et $dy = -0{,}1$, la différence est $df = 2 \cdot 0{,}1 + 4 \cdot (-0{,}1) = -0{,}2$. Ainsi $f(1{,}1;\ 1{,}9) \approx 5 - 0{,}2 = 4{,}8$, comparé à la valeur exacte $1{,}21 + 3{,}61 = 4{,}82$.
:::

## Dérivées le long d’une courbe

::::teorema{#derivata-lungo-curva titolo="Dérivées le long d’une courbe"}
Soit $f$ une fonction dérivable sur un ensemble ouvert $A$, et soit $x(t)$ et $y(t)$ être dérivable sur un intervalle $I$, avec $(x(t), y(t)) \in A$ pour chaque $t \in I$. Ensuite, la fonction $g(t) = f(x(t), y(t))$ à une seule variable est dérivable sur $I$ et
$$
g'(t) = f_x(x(t), y(t))\,x'(t) + f_y(x(t), y(t))\,y'(t) .
$$
Comme $t$ varie, le point $(x(t), y(t))$ trace une courbe dans le plan, et $g(t)$ est la valeur de $f$ le long de la courbe. Le côté droit est le **produit scalaire** du gradient $\nabla f$ et le vecteur de vitesse $(x'(t), y'(t))$, c’est-à-dire la somme des produits des composantes correspondants. Pour $f(x, y) = x^2 y$ le long de $x(t) = t$, $y(t) = t^2$ nous obtenons $g'(t) = 2xy \cdot 1 + x^2 \cdot 2t = 2t^3 + 2t^3 = 4t^3$, le même résultat obtenu en différenciant directement $g(t) = t^4$.

:::dimostrazione
L’idée est d’appliquer la définition de la différenciation avec les incréments des deux variables produits par un incrément $s$ de $t$. Correction des $t \in I$ et $s \neq 0$, et des $h = x(t + s) - x(t)$ et $k = y(t + s) - y(t)$. Par la différenciation de $f$ à $(x(t), y(t))$
$$
\frac{g(t + s) - g(t)}{s} = f_x\,\frac{h}{s} + f_y\,\frac{k}{s} + \frac{R(h, k)}{s} ,
$$
avec les dérivées partiels évalués à $(x(t), y(t))$. Comme $s \to 0$, les rapports $\dfrac{h}{s}$ et $\dfrac{k}{s}$ tendent vers $x'(t)$ et $y'(t)$, selon la définition de dérivée. Il reste à montrer que le dernier terme tend vers $0$. Quand $(h, k) \neq (0, 0)$ nous l’écrivons comme
$$
\frac{R(h, k)}{s} = \frac{R(h, k)}{\sqrt{h^2 + k^2}} \cdot \frac{\sqrt{h^2 + k^2}}{s} .
$$
Les fonctions $x$ et $y$ sont dérivables et donc continues, donc $(h, k) \to (0, 0)$ et le premier facteur tend vers $0$. La valeur absolue du second facteur est $\sqrt{\left( \dfrac{h}{s} \right)^2 + \left( \dfrac{k}{s} \right)^2}$, qui tend à la valeur finie $\sqrt{x'(t)^2 + y'(t)^2}$. Le produit tend donc à $0$. Lorsque $(h, k) = (0, 0)$ le reste est zéro parce que $g(t + s) = g(t)$. Par conséquent, le taux d’accroissement de $g$ tend vers $f_x\,x'(t) + f_y\,y'(t)$.
:::
::::

:::teorema{#gradiente-curve-di-livello titolo="Gradient et courbes de niveau"}
Soit $f$ une fonction dérivable sur un ensemble ouvert, et soit $(x(t), y(t))$ une courbe différente contenue dans la courbe de niveau $f(x, y) = k$. Puis à chaque point de la courbe
$$
f_x\,x'(t) + f_y\,y'(t) = 0 ,
$$
c’est-à-dire que le gradient est perpendiculaire au vecteur de vitesse, qui est tangent à la courbe de niveau. En effet, le long de la courbe $g(t) = f(x(t), y(t)) = k$ pour chaque $t$, donc $g'(t) = 0$ et la dérivée le long d’une courbe donne l’égalité. Pour $f(x, y) = x^2 + y^2$ au point $(1, 1)$ du cercle $x^2 + y^2 = 2$, le gradient est $(2, 2)$, dirigé le long du rayon et perpendiculairement à la droite tangente $x + y = 2$. La même égalité donne la pente des courbes de niveau, et c’est le point de départ pour le taux marginal de substitution et pour la méthode des multiplicateurs de Lagrange dans le sujet sur les extremas non contraints et limités.

::grafico{curve="1.4142*cos(t),1.4142*sin(t),0,6.29" vettori="1,1,3,3,∇f" segmenti="-0.5,2.5,2.5,-0.5" punti="1,1,pieno" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 legenda="x^2 + y^2 = 2" titolo="Le gradient de $f(x, y) = x^2 + y^2$ à $(1, 1)$ est $(2, 2)$ et est perpendiculaire à la tangente $x + y = 2$ (dassé) à la courbe de niveau $x^2 + y^2 = 2$"}

:::

## Fonctions de production et d’utilité

:::definizione{#cobb-douglas titolo="Fonction de Cobb-Douglas"}
Une **fonction de production** $Q(K, L)$ donne la sortie d’une entreprise utilisant des unités $K$ de capital et $L$ d’unités de travail, avec $K > 0$ et $L > 0$. La **Fonction de Cobb-Douglas** est
$$
Q(K, L) = A\,K^{a} L^{b},
\qquad
A > 0, \quad a > 0, \quad b > 0 .
$$
La production est positive et augmente si l’un des deux facteurs augmente, car les puissances avec un exposant positif augmentent. Avec $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$, par exemple, les unités de capital $9$ et $4$ de travail produisent des unités $Q(9, 4) = 2 \cdot 3 \cdot 2 = 12$. Le même forme $U(x, y) = x^{a} y^{b}$ est utilisé comme **fonction d’utilité** d’un consommateur qui achète les quantités $x$ et $y$ de deux biens.
:::

:::definizione{#produttivita-marginali titolo="Productivités marginales"}
Les dérivées partiels $Q_K$ et $Q_L$ sont les **Produits marginaux** du capital et du travail. L’approximation linéaire donne $Q_L$ comme augmentation approximative de la production d’une unité de travail supplémentaire, avec le capital détenu fixe. Pour la fonction Cobb-Douglas,
$$
Q_K = a\,A\,K^{a - 1} L^{b} = \frac{a\,Q}{K},
\qquad
Q_L = b\,A\,K^{a} L^{b - 1} = \frac{b\,Q}{L} .
$$
Avec $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ à $(9, 4)$, nous avons $Q_K = \dfrac{1}{2} \cdot \dfrac{12}{9} = \dfrac{2}{3}$ et $Q_L = \dfrac{1}{2} \cdot \dfrac{12}{4} = \dfrac{3}{2}$. Si $a < 1$, le produit marginal du capital diminue à mesure que $K$ augmente, parce que $Q_{KK} = a(a - 1)\,A\,K^{a - 2} L^{b} < 0$, et on parle de produit marginal en baisse. De la même manière, pour les fonctions d’utilité, les dérivées $U_x$ et $U_y$ sont les **utilitaires marginaux** des deux biens.
:::

:::definizione{#isoquanti-indifferenza titolo="Isoquants et courbes d’indifférence"}
Les courbes de niveau d’une fonction de production sont appelées **isoquants**, et l’isoquant $Q(K, L) = Q_0$ se compose des combinaisons de capital et de travail qui produisent la même quantité $Q_0$. Les courbes de niveau d’une fonction d’utilité sont appelées **courbes d’indifférence**, parce que le consommateur est indifférent parmi les faisceaux qui donnent la même utilité. Pour $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$, l’isoquant $Q = 12$ est donné par $\sqrt{KL} = 6$, c’est-à-dire $K = \dfrac{36}{L}$, une branche décroissante d’une hyperbole.

::grafico{f="36/x+0*sqrt(x);18-2.25*x" punti="4,9,pieno" xmin=-2 xmax=18 ymin=-2 ymax=18 nomi="L,K" legenda="K = \dfrac{36}{L};K = 18 - \dfrac{9}{4}\,L" titolo="L’isoquant $Q = 12$ de $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ et sa tangente au point $(L, K) = (4, 9)$, avec la pente $-\dfrac{9}{4}$"}

:::

:::teorema{#saggio-marginale-sostituzione titolo="Taux marginaux de substitution"}
Soit $Q(K, L)$ une fonction dérivable avec $Q_K \neq 0$, et supposez que l’isoquant à travers $(K, L)$ est le graphique d’une fonction différente $K(L)$. Puis la pente de l’isoquant est
$$
K'(L) = -\frac{Q_L}{Q_K} .
$$
Le nombre $\mathrm{SMS} = \dfrac{Q_L}{Q_K}$ est le **taux marginal de substitution technique**. Il se rapproche de la quantité de capital qui peut être enlevée quand une unité de travail est ajoutée à la production constante. La formule découle de la prise de la dérivée le long de $L \mapsto (K(L), L)$. Le long de l’isoquant, $Q(K(L), L) = Q_0$, si différentiant par rapport à $L$ donne $Q_K\,K'(L) + Q_L = 0$. Pour la fonction Cobb-Douglas, $\mathrm{SMS} = \dfrac{b\,Q / L}{a\,Q / K} = \dfrac{b}{a} \cdot \dfrac{K}{L}$. Avec $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ à $(9, 4)$, nous obtenons $\mathrm{SMS} = \dfrac{9}{4}$, le négatif de la pente tangente dans la figure. Le taux marginal de substitution correspondant entre les deux marchandises pour une fonction d’utilité $U(x, y)$ est $\dfrac{U_x}{U_y}$.
:::

## Fonctions homogènes et rendements d’échelle

:::definizione{#funzioni-omogenee titolo="Fonctions homogènes"}
Soit $D$ un ensemble dans le plan tel que chaque fois que $(x, y) \in D$ et $t > 0$, nous avons aussi $(tx, ty) \in D$. Un exemple est le quadrant $x > 0$, $y > 0$. La fonction $f : D \to \mathbb{R}$ est **homogène du degré** $r$ si
$$
f(tx, ty) = t^{r} f(x, y) \qquad \text{pour tout } (x, y) \in D \text{ et chaque } t > 0 .
$$
Multiplier les deux variables par $t$ multiplie la valeur de la fonction par $t^{r}$. Le polynôme $x^2 + 3xy$ est homogène du degré $2$, parce que $(tx)^2 + 3\,(tx)(ty) = t^2 (x^2 + 3xy)$ ; le polynôme $x^2 + y$ n’est pas homogène, parce que ses termes ont des degrés différents, et en effet $f(t, t) = t^2 + t$ n’est pas de la forme $t^{r} f(1, 1) = 2\,t^{r}$. La fonction Cobb-Douglas est homogène du degré $a + b$, car
$$
A\,(tK)^{a} (tL)^{b} = t^{a + b} A\,K^{a} L^{b} .
$$

::grafico{f="36/x+0*sqrt(x);144/x+0*sqrt(x)" segmenti="0,0,8,18" punti="4,9,pieno;8,18,pieno" xmin=-2 xmax=18 ymin=-3 ymax=24 nomi="L,K" legenda="Q = 12;Q = 24" titolo="Pour $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$, homogène du degré $1$, doubler les facteurs de $(L, K) = (4, 9)$ à $(8, 18)$ se déplace de l’isoquant $Q = 12$ à l’isoquant $Q = 24$"}

:::

:::definizione{#rendimenti-di-scala titolo="Rendements d’échelle"}
Soit la fonction de production $Q(K, L)$ être homogène de degré $r > 0$. L’augmentation des deux entrées par $t > 1$ multiplie la sortie par $t^{r}$. Les **rendements d’échelle** sont

- **croissante** si $r > 1$, car $t^{r} > t$ et la sortie augmentent d’un facteur plus important que les entrées ;
- **constante** si $r = 1$, car la production augmente du même facteur que les entrées ;
- **décroissante** si $r < 1$, parce que $t^{r} < t$.

Pour une fonction de Cobb-Douglas, les rendements d’échelle dépendent de la somme des exposants $a + b$. La fonction $Q(K, L) = 5\,K^{\frac{1}{3}} L^{\frac{1}{2}}$ a un degré $\dfrac{1}{3} + \dfrac{1}{2} = \dfrac{5}{6} < 1$, donc elle a des retours décroissants à l’échelle. La double production de capital et de main-d’œuvre multiplie la production par $2^{\frac{5}{6}} \approx 1{,}78$.
:::

::::teorema{#teorema-di-eulero titolo="Théorème d’Euler"}
Soit $f$ une fonction dérivable et homogène de degré $r$ sur un ensemble ouvert $D$ comme dans la définition d’une fonction homogène. Puis pour chaque $(x, y) \in D$
$$
x\,f_x(x, y) + y\,f_y(x, y) = r\,f(x, y) .
$$
Pour $f(x, y) = x^2 + 3xy$, de degré $2$, nous avons $x\,(2x + 3y) + y \cdot 3x = 2x^2 + 6xy = 2\,f(x, y)$. Pour une fonction de production avec un retour constant à l’échelle, $r = 1$ et $K\,Q_K + L\,Q_L = Q$. Par conséquent, si chaque facteur est payé son produit marginal, les paiements aux deux facteurs épuisent exactement le produit. Avec $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ à $(9, 4)$, nous obtenons $9 \cdot \dfrac{2}{3} + 4 \cdot \dfrac{3}{2} = 6 + 6 = 12 = Q(9, 4)$.

:::dimostrazione
Différencier les deux membres de l’équation d’homogénéité par rapport à $t$. Correction de $(x, y) \in D$ et en posant $g(t) = f(tx, ty)$ pour $t > 0$. Par homogénéité $g(t) = t^{r} f(x, y)$, donc $g'(t) = r\,t^{r - 1} f(x, y)$. Par contre, $g$ est la valeur de $f$ le long de la courbe $(tx, ty)$, qui a une vitesse $(x, y)$, et par la dérivée le long d’une courbe
$$
g'(t) = f_x(tx, ty)\,x + f_y(tx, ty)\,y .
$$
Les deux expressions pour $g'(t)$ sont d’accord pour chaque $t > 0$. Le paramètre $t = 1$ donne $x\,f_x(x, y) + y\,f_y(x, y) = r\,f(x, y)$.
:::
::::
