---
titolo: "Fonctions de plusieurs variables"
sommario: "Normes, distances et voisinages dans ℝⁿ, ensembles du plan, domaines de définition et ensembles de niveau. Limites en deux variables, continuité et théorème des bornes atteintes."
---

## L’espace ℝⁿ

:::definizione{#spazio-rn titolo="L’espace ℝⁿ"}
$\mathbb{R}^n$ est l’ensemble de $n$-tuples de nombres réels commandés $\mathbf{x} = (x_1, \dots, x_n)$. Pour les points $n = 2$ sont écrits $(x, y)$, pour $n = 3$, ils sont écrits $(x, y, z)$. L’addition et la multiplication par un scalaire sont effectuées **composante** :
$$
\mathbf{x} + \mathbf{y} = (x_1 + y_1, \dots, x_n + y_n),
\qquad
\lambda \mathbf{x} = (\lambda x_1, \dots, \lambda x_n) .
$$
Les fonctions de plusieurs variables sont définies sur des sous-ensembles de $\mathbb{R}^n$ ; les définitions de ce chapitre sont indiquées pour $n$ arbitraire et dans les exercices, elles sont presque toujours utilisées avec $n = 2$.
:::

:::definizione{#norma-e-distanza titolo="Norme et distance euclidiennes"}
La **Norme euclidienne** de $\mathbf{x} \in \mathbb{R}^n$ est
$$
\lVert \mathbf{x} \rVert = \sqrt{x_1^2 + \dots + x_n^2},
\qquad
\lVert (x, y) \rVert = \sqrt{x^2 + y^2} \ \text{ dans } \mathbb{R}^2 .
$$
La **distance** entre deux points $P$ et $Q$ est $d(P, Q) = \lVert P - Q \rVert$ ; dans le plan, pour $P = (x_1, y_1)$ et $Q = (x_2, y_2)$,
$$
d(P, Q) = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2} .
$$
Pour $n = 1$ la norme coïncide avec la **valeur absolue**, de sorte que la norme s’étend vers $\mathbb{R}^n$ l’outil avec lequel la proximité est mesurée dans l’analyse mathématique 1: chaque condition de la forme $|x - x_0| < \delta$ devient $\lVert P - P_0 \rVert < \delta$.
:::

:::definizione{#intorno-circolare titolo="Voisinage circulaire"}
Pour $P_0 \in \mathbb{R}^n$ et $r > 0$, le **voisinage** de $P_0$ du rayon $r$ est
$$
B(P_0, r) = \{ P \in \mathbb{R}^n : \lVert P - P_0 \rVert < r \} .
$$
Dans $\mathbb{R}^2$, il s’agit de **ouvrir le disque** avec centre $P_0$ et rayon $r$, *sans* son cercle de limite ; dans $\mathbb{R}^3$, il s’agit de **bille ouverte**. Le voisinage circulaire remplace l’intervalle $(x_0 - r, x_0 + r)$ de l’analyse mathématique 1 et apparaît dans toutes les définitions qui suivent : points intérieurs, ensembles ouverts, limites et continuité.

::grafico{f="NaN" curve="1+1.5*cos(t),1+1.5*sin(t),0,6.29" area="1+sqrt(abs(2.25-(x-1)^2));1-sqrt(abs(2.25-(x-1)^2));-0.5;2.5" segmenti="1,1,2.0607,2.0607" punti="1,1,pieno,P₀" etichette="1.3,1.68,r" xmin=-1.5 xmax=3.5 ymin=-1 ymax=3 uguale=1 titolo="Disque ouvert $B(P_0, r)$. Il contient les points situés à une distance strictement inférieure à $r$ de $P_0$, à l’exclusion du cercle frontière en pointillés"}

:::

## Points et ensembles dans le plan

Les définitions qui suivent sont indiquées pour $A \subseteq \mathbb{R}^2$ et sont identiques à celles de $\mathbb{R}^n$.

:::definizione{#punti-interni-esterni-frontiera titolo="Points intérieurs, extérieurs et frontières"}
Soit $A \subseteq \mathbb{R}^2$ et $P_0 \in \mathbb{R}^2$. Le point $P_0$ est

- **intérieur** à $A$ s’il existe un voisinage $B(P_0, r)$ contenu dans $A$ ;
- **extérieur** à $A$ s’il existe un voisinage $B(P_0, r)$ contenu dans le complément de $A$ ;
- un point **limite** de $A$ si *chaque* voisinage de $P_0$ contient à la fois des points de $A$ et des points du complément.

Chaque point du plan est *exactement* de l’un des trois types. L’ensemble des points intérieurs est indiqué par $\mathring{A}$, l’ensemble des points limites par $\partial A$. La classification des points est utilisée pour reconnaître les ensembles ouverts et fermés, qui apparaissent dans les hypothèses des théorèmes de ce chapitre.
:::

:::esempio{titolo="Points du disque"}
Soit $A = \{ (x, y) : x^2 + y^2 < 1 \}$ le disque d’unité ouvert. Soit $P_0$ un point avec $x^2 + y^2 < 1$. Sa distance par rapport à l’origine est $\lVert P_0 \rVert < 1$, donc sa distance par rapport au cercle est $1 - \lVert P_0 \rVert$. Le disque avec centre $P_0$ et rayon $r = 1 - \lVert P_0 \rVert$ est donc contenu dans $A$, et $P_0$ est **intérieur**. Si au contraire $x^2 + y^2 > 1$, la distance de $P_0$ par rapport au cercle est $\lVert P_0 \rVert - 1$, et le disque avec le centre $P_0$ et ce rayon ne contient aucun point de $A$ ; donc $P_0$ est **extérieur**. Un point sur le cercle $x^2 + y^2 = 1$ est un point **limite**, puisque chaque voisinage contient des points à l’intérieur et à l’extérieur du disque ; donc $\partial A$ est le cercle unitaire, qui n’appartient pas à $A$.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="0.2+sqrt(abs(0.1225-(x+0.3)^2));0.2-sqrt(abs(0.1225-(x+0.3)^2));-0.65;0.05|1+sqrt(abs(0.1225-(x-1.5)^2));1-sqrt(abs(0.1225-(x-1.5)^2));1.15;1.85|-0.643+sqrt(abs(0.1225-(x-0.766)^2));-0.643-sqrt(abs(0.1225-(x-0.766)^2));0.416;1.116" punti="-0.3,0.2,pieno,intérieur;1.5,1,pieno,extérieur;0.766,-0.643,pieno,point frontière" etichette="-0.75,-0.45,A" xmin=-2 xmax=2.6 ymin=-1.5 ymax=1.7 uguale=1 titolo="Le disque ouvert $A$ et sa frontière en pointillés. Un point intérieur possède un voisinage inclus dans $A$ et un point extérieur un voisinage disjoint de $A$. Tout voisinage d’un point frontière rencontre à la fois le disque et son complémentaire"}

:::

:::definizione{#punto-di-accumulazione titolo="Point d’accumulation"}
$P_0 \in \mathbb{R}^2$ est un **point d’accumulation** de $A$ si *chaque* voisinage de $P_0$ contient *au moins un* point de $A$ différent de $P_0$. Ce point peut appartenir ou non à $A$. Un point de $A$ qui n’est pas un point d’accumulation de $A$ est appelé **isolé**. Comme dans une variable, la limite comme $(x, y) \to (x_0, y_0)$ n’a de sens que si $(x_0, y_0)$ est un point d’accumulation du domaine : dans les exercices, le cas typique est l’origine, un point d’accumulation de $\mathbb{R}^2 \setminus \{(0,0)\}$.
:::

:::definizione{#aperti-e-chiusi titolo="Ensemble ouvert et ensemble fermé"}
$A \subseteq \mathbb{R}^2$ est **ouvert** si chacun de ses points est intérieur, c’est-à-dire si $A = \mathring{A}$ ; si son complément est ouvert, c’est-à-dire **fermé** si son complément est équivalent à $\partial A \subseteq A$. Le disque $x^2 + y^2 < 1$ est ouvert ; le disque $x^2 + y^2 \leq 1$ est fermé. Dans la pratique, un ensemble défini par des inégalités strictes entre les fonctions continues est ouvert, tandis qu’un ensemble défini par des inégalités non-strictes ou par des inégalités est fermé ; ce critère permet de classer les domaines trouvés dans les exercices.
:::

:::attenzione
Un ensemble *non* ouvert n’est pas nécessairement fermé : l’annulaire $\{ (x, y) : 1 \leq x^2 + y^2 < 4 \}$ contient le cercle intérieur, dont les points ne sont pas intérieurs, de sorte qu’il n’est pas ouvert ; il ne contient pas le cercle extérieur, qui consiste en points de limite, de sorte qu’il n’est pas fermé. Les ensembles $\mathbb{R}^2$ et $\varnothing$, par contre, sont tous *deux* ouverts *et* fermés.

::grafico{curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" area="sqrt(max(0,4-x^2));sqrt(max(0,1-x^2));-2;2|-sqrt(max(0,1-x^2));-sqrt(max(0,4-x^2));-2;2" xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 uguale=1 titolo="Couronne $1 \leq x^2 + y^2 < 4$. Le cercle intérieur appartient à l’ensemble (trait plein), le cercle extérieur en est exclu (pointillés)"}

:::

:::definizione{#limitati-e-compatti titolo="Ensemble borné et ensemble compact"}
$A \subseteq \mathbb{R}^2$ est limité si elle est contenue dans un disque centré à l’origine, c’est-à-dire s’il existe $R > 0$ avec $\lVert P \rVert \leq R$ pour chaque $P \in A$. Un ensemble fermé et limité s’appelle **compact**. Le disque fermé $x^2 + y^2 \leq 4$ est compact ; le demi-plan $y \geq 0$ est fermé mais non limité, donc il n’est pas compact. Les ensembles compacts sont les ensembles sur lesquels s’applique le **théorème des bornes atteintes** dans plusieurs variables, et des problèmes de maximum absolu et minimum sont mis en place sur eux.
:::

:::definizione{#insiemi-connessi titolo="Ensemble connexe"}
$A \subseteq \mathbb{R}^2$ est **connecté au chemin** si chaque paire de points de $A$ peut être jointe par une courbe continue entièrement contenue dans $A$. Un disque et un annulaire sont connectés ; l’union de deux disques disjoints ne l’est pas. Sur un ensemble ouvert connecté, une fonction continue qui s’annule en aucun point a **signe constant**, donc la connexion entre dans l’analyse des signes : le signe est déterminé à un point d’échantillonnage pour chaque composant connecté.
:::

## Fonctions de deux variables ou plus

:::definizione{#funzione-due-variabili titolo="Fonction de deux variables ou plus"}
Une **fonction de deux variables** est une règle $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ qui attribue à chaque point $(x, y) \in A$ un nombre réel $z = f(x, y)$. La **courbe**
$$
G_f = \{ (x, y, f(x, y)) : (x, y) \in A \} \subset \mathbb{R}^3
$$
est en général une **surface** dans l’espace. Pour $f(x, y) = x^2 + y^2$, le graphique est un paraboloide ; pour $f(x, y) = 2 - x + y$, c’est un plan. Avec les variables $n \geq 3$ la définition est identique, mais le graphique vit en $\mathbb{R}^{n+1}$ et ne peut pas être dessiné ; pour visualiser la fonction on utilise des ensembles de niveaux, définis dans la section sur les courbes de niveau et les surfaces de niveau.
:::

:::definizione{#dominio-naturale titolo="Ensemble de définition naturel"}
L’**ensemble de définition naturel** de $f(x, y)$ est l’ensemble des points du plan où l’expression définissant $f$ a du sens. Les conditions sont les mêmes que dans l’analyse mathématique 1:

- les dénominateurs différents de zéro ;
- radicandes des racines d’indice pair supérieurs ou égaux à zéro,
- arguments de logarithmes supérieurs à zéro ;
- arguments de $\arcsin$ et $\arccos$ entre $-1$ et $1$.

Les conditions à remplir *simultanément* sont recueillies dans un **système**. Le résultat est une région du plan, décrite par les inégalités et reconnue géométriquement : demi-plans, disques, annulaires, régions bornées par des paraboles ou hyperboles. On précise ensuite si le domaine est ouvert ou fermé, limité, connecté, parce que ces propriétés décident quels théorèmes s’appliquent.
:::

:::esempio{titolo="Domaine avec logarithme"}
$f(x, y) = \ln(xy)$ nécessite $xy > 0$, donc le domaine est
$$
D = \{ (x, y) : xy > 0 \} ,
$$
l’union des premiers et troisièmes quadrants ouverts, les axes exclus. L’inégalité est stricte avec les fonctions continues, donc $D$ est **ouvert** ; c’est **non limité** et **non connecté**, puisque les deux quadrants ne peuvent pas être rejoints par une courbe qui évite les axes.

::grafico{area="3;0;0;3.5|0;-3;-3.5;0" etichette="1.3,1.5,xy > 0;-2.2,-1.6,xy > 0" xmin=-3.5 xmax=3.5 ymin=-3 ymax=3 titolo="Le domaine de $\ln(xy)$ : premier et troisième quadrants, axes exclus"}

:::

## Courbes et surfaces de niveau

:::definizione{#curve-di-livello titolo="Courbe de niveau"}
Pour $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ et $k \in \mathbb{R}$, la **courbe de niveau** correspondant à $k$ est le ensemble
$$
E_k = \{ (x, y) \in A : f(x, y) = k \} .
$$
C’est la projection sur le plan $xy$ des points du graphique en hauteur $z = k$, comme les droites de contour d’une carte topographique. Comme $k$ varie, les courbes de niveau décrivent la fonction sans le dessin tridimensionnel : où les courbes deviennent plus denses la fonction **change rapidement**. Pour certaines valeurs de $k$, le ensemble $E_k$ peut se réduire à un point ou être vide, et l’étude de ces cas fait partie de l’exercice.
:::

:::esempio{titolo="Courbes de niveau du paraboloïde"}
Pour $f(x, y) = x^2 + y^2$, la courbe de niveau correspondant à $k$ est la solution de $x^2 + y^2 = k$. Si $k > 0$ c’est le **cercle** avec centre à l’origine et rayon $\sqrt{k}$ ; si $k = 0$ c’est le seul point $(0, 0)$ ; si $k < 0$ c’est **vide**, car une somme de carrés n’est *jamais* négative. Les cercles deviennent plus denses et s’éloignent de l’origine, ce qui reflète la croissance de plus en plus rapide du paraboloide.

::grafico{curve="cos(t),sin(t),0,6.29;sqrt(2)*cos(t),sqrt(2)*sin(t),0,6.29;sqrt(3)*cos(t),sqrt(3)*sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" punti="0,0,pieno,k = 0" etichette="0.1,1.04,k = 1;0.1,1.45,k = 2;0.1,1.77,k = 3;0.1,2.04,k = 4" xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 uguale=1 titolo="Courbes de niveau de $f(x, y) = x^2 + y^2$ pour $k = 0, 1, 2, 3, 4$ : les cercles deviennent plus denses et s’éloignent de l’origine"}

:::

:::definizione{#superfici-di-livello titolo="Surface de niveau"}
Pour une fonction de trois variables $f : A \subseteq \mathbb{R}^3 \to \mathbb{R}$, le niveau défini $\{ (x, y, z) \in A : f(x, y, z) = k \}$ est en général une surface dans l’espace et est appelé une **surface du niveau**. Pour $f(x, y, z) = x^2 + y^2 + z^2$, les surfaces de niveau $k > 0$ sont le **sphères** avec centre à l’origine et rayon $\sqrt{k}$. Comme le graphique d’une fonction de trois variables ne peut pas être dessiné, les surfaces de niveau sont son principal outil de visualisation.
:::

## Limites des fonctions de deux variables<span id="limites-en-deux-variables"></span>

:::definizione{#limite-due-variabili titolo="Limite en deux variables"}
Soit $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ et soit $P_0 = (x_0, y_0)$ un point d’accumulation de $A$. On écrit
$$
\lim_{(x, y) \to (x_0, y_0)} f(x, y) = L \in \mathbb{R}
$$
si pour chaque $\varepsilon > 0$ il existe $\delta > 0$ de telle sorte que, pour chaque $(x, y) \in A$,
$$
0 < \lVert (x, y) - (x_0, y_0) \rVert < \delta \implies |f(x, y) - L| < \varepsilon .
$$
La limite est $+\infty$ si pour chaque $M > 0$ il existe $\delta > 0$ de telle sorte que $f(x, y) > M$ aux mêmes points. La structure est celle de l’analyse mathématique 1 avec la **norme** en lieu et place de la valeur absolue ; pour cette raison, l’unicité de la limite, les limites de la somme, du produit et du quotient et le théorème de compression tiennent avec les mêmes énoncés et les mêmes preuves, et nous nous référons au chapitre sur les limites dans l’analyse mathématique 1.
:::

:::osservazione
Dans une variable, on approche $x_0$ de deux côtés seulement, et la limite existe lorsque les deux limites unidirectionnelles coïncident. Dans le plan on approche $P_0$ le long des droites *infiniment nombreux* et infiniment de nombreuses courbes : la définition exige que $f(x, y)$ soit proche de $L$ à *tous* les points d’un disque perforé autour de $P_0$, quel que soit le chemin par lequel ils sont atteints. L’existence de la limite est donc une **condition plus restrictive**, et la vérification nécessite deux outils distincts : le théorème de restriction pour prouver qu’une limite n’existe pas, le théorème de compression et les coordonnées polaires pour prouver qu’elle existe.
:::

::::teorema{#teorema-delle-restrizioni titolo="Théorème de restriction"}
Soient $\displaystyle\lim_{(x, y) \to P_0} f(x, y) = L$ et $\gamma(t)$ une courbe avec des valeurs dans le domaine de $f$ avec $\gamma(t) \to P_0$ et $\gamma(t) \neq P_0$ comme $t \to t_0$. Alors
$$
\lim_{t \to t_0} f(\gamma(t)) = L .
$$
La limite de *chaque* restriction coïncide avec la limite de la fonction. Le théorème est utilisé **sous forme contra positive** : si deux restrictions produisent des limites différentes, ou si une restriction produit une limite qui **n’existe pas**, alors la limite de $f$ n’existe pas. C’est l’outil standard pour prouver l’absence d’une limite en deux variables.

:::dimostrazione
Correction de $\varepsilon > 0$ ; par la définition de limite il existe $\delta > 0$ de telle sorte que $|f(P) - L| < \varepsilon$ pour chaque $P$ dans le domaine avec $0 < \lVert P - P_0 \rVert < \delta$. Comme $\gamma(t) \to P_0$ comme $t \to t_0$ et $\gamma(t) \neq P_0$, pour $t$ *suffisamment près* à $t_0$, nous avons $0 < \lVert \gamma(t) - P_0 \rVert < \delta$, donc $|f(\gamma(t)) - L| < \varepsilon$. Par conséquent, $f(\gamma(t)) \to L$.
:::
::::

:::esempio{titolo="Non-existence de la limite par restriction aux axes"}
Pour $f(x, y) = \dfrac{2x^2}{x^2 + y^2}$ à l’origine : le long de l’axe $x$, c’est-à-dire sur la restriction $y = 0$, nous avons $f(x, 0) = \dfrac{2x^2}{x^2} = 2 \to 2$ ; le long de l’axe $y$, nous avons $f(0, y) = 0 \to 0$. Puisque deux restrictions produisent **différentes limites**, la limite étant $(x, y) \to (0, 0)$ **n’existe pas**.
:::

:::attenzione
Les restrictions prouvent que *non-existence* est une limite, et *non* son existence. Pour $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ chaque droite $y = mx$ donne
$$
f(x, mx) = \frac{m x^3}{x^4 + m^2 x^2} = \frac{m x}{x^2 + m^2} \to 0 ,
$$
et l’axe $y$ donne également $0$ ; le long de la parabole $y = x^2$, cependant, $f(x, x^2) = \dfrac{x^4}{2x^4} = \dfrac{1}{2}$. La limite **n’existe pas**, même si toutes les droites produisent la même valeur. Pour prouver qu’une limite existe, il faut un **majorant**, avec le théorème de compression ou avec des coordonnées polaires.

::grafico{f="x^2" segmenti="-1.5,-1.5,2,2;-2,2,1.5,-1.5;-0.75,-1.5,1.25,2.5;-1.25,2.5,0.75,-1.5" punti="0,0,vuoto" xmin=-2.2 xmax=2.2 ymin=-1.5 ymax=2.5 uguale=1 titolo="À l’approche de l’origine, le long des droites $y = mx$ (en pointillés) et de la parabole $y = x^2$. Sur les droites, $f$ tend vers $0$, tandis que sur la parabole sa valeur est constamment $\dfrac{1}{2}$"}

:::

## Calcul de limites par comparaison et passage en coordonnées polaires

:::teorema{#confronto-due-variabili titolo="Théorème des gendarmes en deux variables"}
Si dans un voisinage de $P_0$ (hors $P_0$) nous avons
$$
|f(x, y) - L| \leq g(x, y)
\qquad \text{avec} \qquad
\lim_{(x, y) \to P_0} g(x, y) = 0 ,
$$
puis $f(x, y) \to L$ comme $(x, y) \to P_0$. La preuve est identique à celle d’une variable, et nous nous référons au chapitre sur les limites de l’analyse mathématique 1. C’est l’outil avec lequel on prouve qu’il *existe* une limite : on lie $|f - L|$ d’en haut par une fonction plus simple qui tend vers $0$.
:::

:::proposizione{#maggiorazioni-utili titolo="Majorations utiles"}
Pour chaque $(x, y) \in \mathbb{R}^2$ les inégalités
$$
|x| \leq \sqrt{x^2 + y^2},
\qquad
x^2 \leq x^2 + y^2,
\qquad
|xy| \leq \frac{x^2 + y^2}{2} ,
$$
tenir, avec les analogues avec $y$ à la place de $x$. Le troisième suit de $(|x| - |y|)^2 \geq 0$ en élargissant le carré. Pour les limites de dénominateur $x^2 + y^2$, ces inégalités **éliminer le dénominateur**. Puisque $x^2 \leq x^2 + y^2$, le rapport $\dfrac{x^2}{x^2 + y^2}$ est compris entre $0$ et $1$. Tout facteur de ce type est donc majoré par $1$.
:::

:::teorema{#limitata-per-infinitesima titolo="Produit d’une fonction bornée et d’une fonction infinitésimale"}
Si $|f(x, y)| \leq C$ dans un voisinage de $P_0$ et $g(x, y) \to 0$ comme $(x, y) \to P_0$, alors $f(x, y)\, g(x, y) \to 0$. Cela découle du **théorème des gendarmes**, puisque $|f g| \leq C |g| \to 0$. On l’utilise avec les **Facteurs limites** usuelles, notamment $\sin$ et $\cos$ quel que soit l’argument, ainsi qu’avec les rapports de la forme $\dfrac{x^2}{x^2 + y^2}$ majorés par $1$.
:::

:::esempio{titolo="Calcul d’une limite par majoration"}
$$
\lim_{(x, y) \to (0, 0)} \frac{x y^3}{x^2 + y^2} = 0 .
$$
Comme $|xy| \leq \dfrac{x^2 + y^2}{2}$, nous obtenons
$$
\left| \frac{x y^3}{x^2 + y^2} \right|
= \frac{|xy|\, y^2}{x^2 + y^2}
\leq \frac{x^2 + y^2}{2} \cdot \frac{y^2}{x^2 + y^2}
= \frac{y^2}{2} ,
$$
et $\dfrac{y^2}{2} \to 0$, donc par le **théorème des gendarmes**, la limite est $0$.
:::

:::proposizione{#coordinate-polari titolo="Calcul avec coordonnées polaires"}
Le changement de coordonnées centrées sur $P_0 = (x_0, y_0)$ est
$$
x = x_0 + \rho \cos\theta,
\qquad
y = y_0 + \rho \sin\theta,
\qquad \rho > 0, \ \theta \in [0, 2\pi) ,
$$
où $\rho = \lVert (x, y) - P_0 \rVert$ est la distance du point. S’il existe une fonction $g(\rho)$, indépendante de $\theta$, telle que
$$
\begin{cases}
|f(x_0 + \rho \cos\theta,\; y_0 + \rho \sin\theta) - L| \leq g(\rho) \ \text{ pour tout } \theta \\[4pt]
g(\rho) \to 0 \ \text{ lorsque } \rho \to 0^+
\end{cases}
$$
puis $\displaystyle\lim_{(x, y) \to P_0} f(x, y) = L$. La méthode est pratique lorsque le **dénominateur** est $x^2 + y^2$ : avec $P_0$ à l’origine, il devient $\rho^2$ et simplifie, puisque $\cos^2\theta + \sin^2\theta = 1$. La *indépendant* liée de $\theta$ garantit que l’approche de $L$ est **uniforme** dans toutes les directions, comme l’exige la définition de la limite.

::grafico{curve="1+0.6*cos(t),1+0.6*sin(t),0,0.7" vettori="1,1,2.53,2.288" segmenti="1,1,3.3,1;2.53,1,2.53,2.288" punti="1,1,pieno,P₀;2.53,2.288,pieno,P" etichette="1.5,1.8,ρ;1.7,1.1,θ;1.45,0.78,ρ cos θ;2.62,1.55,ρ sin θ" xmin=-0.5 xmax=4 ymin=-0.5 ymax=3 uguale=1 titolo="Coordonnées polaires centrées à $P_0$ : $\rho$ est la distance de $P$ par rapport à $P_0$, $\theta$ l’angle avec la direction positive de l’axe $x$"}

:::

:::esempio{titolo="Limite des coordonnées polaires"}
$$
\lim_{(x, y) \to (0, 0)} \frac{x^3 + 2y^3}{x^2 + y^2} = 0 .
$$
En coordonnées polaires, le numérateur est $\rho^3(\cos^3\theta + 2\sin^3\theta)$ et le dénominateur est $\rho^2$, de sorte que
$$
\left| \frac{x^3 + 2y^3}{x^2 + y^2} \right|
= \rho\, |\cos^3\theta + 2 \sin^3\theta|
\leq 3\rho = g(\rho) ,
$$
puisque $|\cos\theta| \leq 1$ et $|\sin\theta| \leq 1$. Puisque $g(\rho) = 3\rho \to 0$ comme $\rho \to 0^+$ et $g$ ne dépend *pas* de $\theta$, la limite est $0$.
:::

:::attenzione
Le calcul de la limite comme $\rho \to 0^+$ avec $\theta$ fixe est équivalent à une **restriction** le long d’un rayon, de sorte qu’il ne prouve *pas* l’existence de la limite. Pour $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$, pour chaque $\theta$ fixe, la limite comme $\rho \to 0^+$ est $0$, mais la limite dans deux variables n’existe pas, comme indiqué avec la parabole $y = x^2$. La conclusion n’est légitime que si le $g(\rho)$ est lié et valide pour chaque $\theta$ *simultanément*.
:::

## Continuité

:::definizione{#continuita-due-variabili titolo="Fonction continue"}
Soit $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ et soit $P_0 \in A$ un point d’accumulation de $A$. $f$ est **continu** à $P_0$ si
$$
\lim_{(x, y) \to P_0} f(x, y) = f(P_0) ,
$$
c’est-à-dire que, si la limite existe, elle est finie et coïncide avec la valeur de la fonction ; à des points isolés de $A$, la fonction est considérée comme continue. $f$ est continu sur $A$ s’il est continu à chaque point. Pour une fonction continue, la limite est calculée **par substitution**, de sorte que le travail dans les exercices se concentre sur les points où la continuité n’est pas garantie par la forme de l’expression.
:::

:::teorema{#continuita-elementari-due-variabili titolo="Continuité des fonctions élémentaires"}
Les polynômes en $x$ et $y$ sont continus sur $\mathbb{R}^2$ ; les sommes, les produits, les quotients avec dénominateur non nul et les compositions de fonctions **continues** sont continus. En particulier, la composition d’une fonction continue d’une variable avec une fonction continue de deux variables donne une fonction continue : $e^{x^2 + y^2}$, $\sin(xy)$ et $\ln(1 + x^2 + y^2)$ sont continus sur $\mathbb{R}^2$. Par conséquent, la continuité doit être vérifiée avec la définition *uniquement* aux **points de jonction** des fonctions définies à la pièce, ce qui est le cas typique dans les exercices d’examen.
:::

:::esempio{titolo="Continuité à vérifier en un seul point"}
$$
f(x, y) =
\begin{cases}
\dfrac{x^3}{x^2 + y^2} & (x, y) \neq (0, 0) \\[8pt]
0 & (x, y) = (0, 0)
\end{cases}
$$
Loin de l’origine $f$ est un quotient de polynômes avec dénominateur non nul, donc il est **continu**. À l’origine, la continuité est équivalente à la condition $\displaystyle\lim_{(x,y) \to (0,0)} f(x, y) = f(0, 0) = 0$. Comme $\dfrac{x^2}{x^2 + y^2} \leq 1$, nous avons $|f(x, y)| = \dfrac{x^2}{x^2 + y^2}\, |x| \leq |x|$, et $|x| \to 0$ ; par le **théorème des gendarmes**, la limite est $0$, donc $f$ est continu à l’origine aussi bien.
:::

:::definizione{#prolungamento-continuita titolo="Prolongement par continuité"}
Soit $f : A \to \mathbb{R}$ et soit $P_0 \notin A$ un point d’accumulation de $A$. Si la limite finie
$$
\lim_{(x, y) \to P_0} f(x, y) = L ,
$$
existe, la fonction $\tilde{f}$ qui coïncide avec $f$ sur $A$ et prend la valeur $L$ à $P_0$ est continue à $P_0$ et est appelée **prolongement continu** de $f$. Si la limite n’existe pas ou est infinie, une extension continue **n’est pas possible**. L’exercice typique donne une fonction définie sur $\mathbb{R}^2 \setminus \{(0,0)\}$ et demande si elle peut être étendue à l’origine : la réponse est le calcul de la limite.
:::

:::esempio{titolo="Prolongement à l’origine"}
$f(x, y) = \dfrac{\ln(1 + x^2 + y^2)}{x^2 + y^2}$ est défini sur $\mathbb{R}^2 \setminus \{(0,0)\}$. En coordonnées polaires, la quantité $x^2 + y^2$ devient $\rho^2$, donc
$$
f = \frac{\ln(1 + \rho^2)}{\rho^2} \to 1 \qquad \text{lorsque } \rho \to 0^+ ,
$$
par la **limite standard du logarithme** avec l’argument $\rho^2 \to 0$ ; l’expression dépend uniquement de $\rho$, donc la convergence est uniforme dans $\theta$. Par conséquent, $f$ **s’étend en permanence** en réglant $\tilde{f}(0, 0) = 1$.
:::

## Le théorème des bornes atteintes

:::teorema{#weierstrass-piu-variabili titolo="Théorème des bornes atteintes en plusieurs variables"}
Si $K \subset \mathbb{R}^n$ est compact, c’est-à-dire fermé et limité, et $f : K \to \mathbb{R}$ est continu, alors $f$ atteint un **maximum absolu et minimum** sur $K$ : il existe $P_m, P_M \in K$ de telle sorte que
$$
f(P_m) \leq f(P) \leq f(P_M) \qquad \text{pour tout } P \in K .
$$
L’énoncé étend le théorème de valeur extrême de l’analyse mathématique 1, avec l’**ensemble compact** $K$ en lieu et place de l’intervalle $[a, b]$. Il garantit que les problèmes de maximum absolu et minimum sur un ensemble compact ont une solution ; les points où il à rechercher sont déterminés avec des dérivées partielles et des multiplicateurs Lagrange, et nous nous référons au chapitre sur maxima et minimum. La preuve utilise des suites dans $\mathbb{R}^n$ et est omise.
:::

:::esempio{titolo="Vérification des hypothèses"}
Soit $f(x, y) = \dfrac{x + y}{1 + x^2 + y^2}$ sur $K = \{ (x, y) : x^2 + y^2 \leq 4 \}$. La fonction est continue sur $\mathbb{R}^2$, car c’est un quotient de polynômes avec un dénominateur qui ne s’annule jamais ; le ensemble $K$ est fermé, parce qu’il est défini par une inégalité non-stricte, et il est limité, parce qu’il est contenu dans le disque du rayon $2$. Les deux hypothèses sont satisfaites, donc le **théorème des bornes atteintes** s’applique et $f$ atteint un **maximum absolu et minimum** sur $K$.
:::

:::attenzione
Sans **compactité**, la conclusion n’est *pas* garantie. Sur le disque ouvert $A = \{ x^2 + y^2 < 1 \}$ la fonction $f(x, y) = x$ est continue et limitée, mais elle **n’a pas de maximum** : la borne supérieure est $1$ et il ne serait atteint qu’au point $(1, 0)$, qui n’appartient pas à $A$. Sur $\mathbb{R}^2$, fermé mais non borné, la même fonction n’est même pas bornée.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="sqrt(abs(1-x^2));-sqrt(abs(1-x^2));-1;1" punti="1,0,vuoto" etichette="1.1,0.15,(1, 0)" xmin=-1.6 xmax=1.8 ymin=-1.4 ymax=1.4 uguale=1 titolo="Sur le disque ouvert $x^2 + y^2 < 1$ la fonction $f(x, y) = x$ approche $1$ vers le point $(1, 0)$, qui n’appartient pas au disque : le maximum n’existe pas"}

:::
