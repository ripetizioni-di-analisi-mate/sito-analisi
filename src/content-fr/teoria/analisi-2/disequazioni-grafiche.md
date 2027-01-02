---
titolo: "Résolution graphique d’inéquations à deux variables"
sommario: "Représentation des régions du plan définies par des inéquations en x et y. On étudie les droites, paraboles, cercles, ellipses et hyperboles en tenant compte du sens de l’inégalité, puis on applique ces méthodes aux domaines de définition, aux intégrales doubles et aux extrema."
---

## Présentation

Dans l’analyse mathématique 2, les fonctions dépendent de deux variables ou plus. Lorsque les variables sont deux, les ensembles sur lesquels nous travaillons sont des régions du plan, décrites par les inégalités dans $x$ et $y$.

:::definizione{#dove-servono titolo="Applications de la résolution graphique des inéquations"}
Une **inégalité graphique** est une inégalité en $x$ et $y$ qui est résolu en dessinant dans le plan cartésien l’ensemble de points qui le satisfont. Ces régions sont réunies à trois points du programme.

- **Domaine d’une fonction.** Les conditions d’existence forment un système d’inégalités, et le domaine est la région qui le résout.
- **Double intégrale.** L’ensemble d’intégration doit être écrit comme un domaine normal par rapport à l’axe $x$ ou à l’axe $y$, car les limites d’intégration sont lues de cette description.
- **Maxima et minima sur un ensemble, libre ou limité.** L’ensemble doit être reconnu et décomposé en points intérieurs, en pièces de bordure et en sommets, car les candidats sont recherchés séparément dans chaque partie.

Dans les trois cas, la première étape consiste à passer des inégalités au chiffre.
:::

:::esempio{titolo="Une région du plan, trois applications"}
La région $D$ située entre la parabole $y = x^2$ et la droite $y = x + 2$ est décrite par le système
$$
\begin{cases}
y \geq x^2 \\[4pt]
y \leq x + 2
\end{cases}
$$
Les deux courbes se rencontrent aux points $A(-1, 1)$ et $B(2, 4)$.

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 linee="1,1 1,3" punti="1,1,pieno;1,3,pieno;-1,1,pieno,A;2,4,pieno,B" titolo="La région $D$ avec un segment vertical la traversant"}

- Comme un **ensemble de définition** : $D$ est le domaine de la fonction $f(x, y) = \sqrt{y - x^2} + \sqrt{x + 2 - y}$.
- Comme un **ensemble d’intégration** : $D$ est écrit $-1 \leq x \leq 2$, $x^2 \leq y \leq x + 2$, et les limites de la double intégrale sont lues de cette description :
$$
\iint_D f(x, y)\, dx\, dy = \int_{-1}^{2} \left( \int_{x^2}^{x + 2} f(x, y)\, dy \right) dx .
$$
- Comme un **ensemble pour maxima et minima** : les candidats sont recherchés parmi les points intérieurs, sur l’arc de la parabole, sur le segment de ligne et aux sommets $A$ et $B$.
:::

## Inéquations à deux variables

:::definizione{#soluzioni-due-variabili titolo="Solutions d’une inéquation à deux variables"}
Une **solution** de l’inégalité $F(x, y) > 0$ est une paire de nombres $(x_0, y_0)$ pour lesquels $F(x_0, y_0) > 0$ est vrai. Chaque paire est un point du plan cartésien, donc la solution est une **région du plan**. Résoudre l’inégalité graphiquement signifie dessiner cette région.

Dans l’inégalité $x + y > 2$ le point $(3, 1)$ est une solution, car $3 + 1 = 4$ et $4 > 2$. Le point $(0, 0)$ n’est pas une solution, car $0 > 2$ est faux.
:::

:::definizione{#frontiera-e-simboli titolo="Frontière et signification des symboles"}
L’équation $F(x, y) = 0$ décrit une courbe qui divise le plan en deux ou plusieurs régions. La courbe est appelée **limite**. Le symbole de l’inégalité détermine si la frontière fait partie des solutions.

| Symbole | Solutions | Limite dans le dessin |
| --- | --- | --- |
| $F = 0$ | seulement les points de la courbe | droite solide |
| $F < 0$, $F > 0$ | une ou plusieurs régions, hors courbe | droite en pointillés |
| $F \leq 0$, $F \geq 0$ | les mêmes régions et en plus la courbe | droite solide |
| $F \neq 0$ | tout le plan, sauf la courbe | droite en pointillés |

Dans la figure on choisit une courbe et un symbole, et lis quelle région est ombragée et comment la limite est tracée.

::simboli{curva="circonferenza" simbolo="<=" titolo="Une courbe et six symboles. La région retenue dépend du symbole choisi"}
:::

:::richiamo{titolo="Théorème de Bolzano"}
**Hypothèses.** $\varphi$ est continu sur $[a, b]$ et $\varphi(a)$, $\varphi(b)$ ont des signes opposés.

**Conclusion.** Il existe $t_0 \in (a, b)$ de telle sorte que $\varphi(t_0) = 0$.
:::

::::teorema{#segno-costante titolo="Constance du signe dans chaque région"}
Soit $F$ une fonction continue sur l’ensemble du plan, comme tous les polynômes de $x$ et $y$. Ensuite, dans chacune des régions dans lesquelles la courbe $F(x, y) = 0$ divise le plan, $F$ a **signe constant**.

Le théorème justifie la **Méthode du point d’essai**. On choisit un point dans chaque région et calcule $F$ à ce moment. Le signe trouvé est le signe de $F$ dans toute la région.

:::dimostrazione
Soit $A$ l’une des régions, c’est-à-dire un ensemble de points où $F \neq 0$ de telle sorte que deux de ses points puissent être rejoints par un arc continu contenu dans $A$. Supposons par contradiction qu’il existe deux points $P$ et $Q$ de $A$ avec $F(P) > 0$ et $F(Q) < 0$. Soit $\gamma : [0, 1] \to A$ un arc continu avec $\gamma(0) = P$ et $\gamma(1) = Q$. La fonction $\varphi(t) = F(\gamma(t))$ est continue sur $[0, 1]$, car c’est une composition de fonctions continues, et nous avons $\varphi(0) > 0$ et $\varphi(1) < 0$. Par le théorème de Bolzano il existe $t_0 \in (0, 1)$ avec $F(\gamma(t_0)) = 0$. Le point $\gamma(t_0)$ appartient à $A$, où $F$ est différent de zéro, et c’est une contradiction. $F$ a donc le même signe à tous les points de $A$.
:::
::::

:::esempio{titolo="Point test"}
Dans l’inégalité $x^2 + y^2 - 4 > 0$, la limite est le cercle $x^2 + y^2 = 4$, qui divise le plan en deux régions. A l’origine, nous avons $F(0, 0) = -4$, donc $F$ est négatif à tous les points intérieurs. Au point $(3, 0)$, nous avons $F(3, 0) = 5$, donc $F$ est positif à tous les points extérieurs. Les solutions sont donc les **points extérieurs** du cercle.

::grafico{regione="x^2+y^2>4" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="0,0,pieno,F < 0;3,0,pieno,F > 0" titolo="$x^2 + y^2 - 4 > 0$ avec les deux points d’essai"}
:::

:::teorema{#variabile-isolata titolo="Règle d’isolement d’une variable"}
Lorsque l’une des deux variables est isolée, la région est lue à partir de l’inégalité.

- $y > f(x)$ : les points **ci-dessus** et $y = f(x)$ ;
- $y < f(x)$ : les points **ci-dessous** du graphique ;
- $x > g(y)$ : les points **à droite** de la courbe $x = g(y)$ ;
- $x < g(y)$ : les points **à gauche** de la courbe.

Sur la droite verticale avec $x$-coordonné $x_0$, le point du graphique a $y$-coordonné $f(x_0)$, et un point de la même droite avec une plus grande $y$-coordonnée est plus élevé. Pour les courbes $x = g(y)$, le raisonnement est le même sur les droites horizontales. La variable isolée permet donc d’obtenir la région sans point d’essai.
:::

:::attenzione
Pour isoler une variable, il peut être nécessaire de diviser par un nombre négatif, et dans ce cas, la direction de l’inégalité change. De $4x - 2y < 6$ nous obtenons $-2y < -4x + 6$, donc $y > 2x - 3$. La région est **ci-dessus** la droite $y = 2x - 3$, tandis que le symbole $<$ de l’inégalité initiale suggère les points sous la droite.
:::

## Droites et demi-plans

:::definizione{#semipiano titolo="Demi-plan"}
Une droite divise le plan en deux régions, appelées **demi-plans**.

- Droite non verticale $y = mx + q$ : l’inégalité $y > mx + q$ décrit le demi-plan au-dessus de la droite, $y < mx + q$ celui ci-dessous.
- Droite verticale $x = k$ : l’inégalité $x > k$ décrit le demi-plan à droite, $x < k$ celui à gauche.

Pour une droite sous forme implicite $ax + by + c = 0$, on isole une variable ou on utilise un point d’essai. Si $c \neq 0$ la droite ne passe pas par l’origine, et l’origine est le point de test le plus pratique, parce que le côté gauche est égal à $c$.
:::

:::esempio{titolo="Quatre demi-plans"}
Dans l’inégalité $y \geq 2x - 1$ la variable $y$ est isolée, de sorte que les solutions sont les points au-dessus de la droite, droite incluse. Dans l’inégalité $2x + 3y < 6$ nous utilisons l’origine comme point de test : $0 < 6$ est vrai, donc le demi-plan est celui qui contient l’origine, droite exclue. L’inégalité $x \geq -1$ décrit le demi-plan à droite de la droite verticale $x = -1$. Dans l’inégalité $y > x$ la droite passe par l’origine, donc nous prenons $(0, 1)$ comme point de test : $1 > 0$ est vrai, et le demi-plan est celui au-dessus de la droite.

<div class="figure-affiancate">

::grafico{regione="y>=2*x-1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$y \geq 2x - 1$"}

::grafico{regione="2*x+3*y<6" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 titolo="$2x + 3y < 6$"}

::grafico{regione="x>=-1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x \geq -1$"}

::grafico{regione="y>x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 punti="0,1,pieno" titolo="$y > x$ avec le point d’essai $(0, 1)$"}

</div>
:::

:::definizione{#striscia titolo="Bande"}
Une double inégalité avec la même expression au milieu décrit une **bande** qui se trouve entre deux droites parallèles. L’inéquation $|x| \leq 2$ équivaut à $-2 \leq x \leq 2$. L’inégalité $|y - x| < 1$ est équivalente à $-1 < y - x < 1$, c’est-à-dire à $x - 1 < y < x + 1$.

<div class="figure-affiancate">

::grafico{regione="x>=-2; x<=2" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$|x| \leq 2$. Bande verticale, droites incluses"}

::grafico{regione="y>x-1; y<x+1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$|y - x| < 1$. Bande comprise entre $y = x - 1$ et $y = x + 1$, droites exclues"}

</div>

Des bandes apparaissent dans les domaines des fonctions $\arcsin$ et $\arccos$, dont l’argument doit se situer entre $-1$ et $1$.
:::

## Paraboles

Dans une parabole, une seule variable apparaît au carré. Si $x$ apparaît au carré, l’axe de la parabole est vertical ; si $y$ le fait, l’axe est horizontal.

:::definizione{#parabola-asse-verticale titolo="Parabole avec axe vertical"}
L’équation est $y = ax^2 + bx + c$ avec $a \neq 0$. Le sommet a $x$-coordonné $x_V = -\dfrac{b}{2a}$ et $y$-coordonné $y_V = a x_V^2 + b x_V + c$. La parabole s’ouvre vers le haut si $a > 0$, vers le bas si $a < 0$.

- $y > ax^2 + bx + c$ : les points **ci-dessus** la parabole ;
- $y < ax^2 + bx + c$ : les points **ci-dessous** la parabole.

<div class="figure-affiancate">

::grafico{regione="y>=x^2" xmin=-3 xmax=3 ymin=-1 ymax=5 uguale=1 titolo="$y \geq x^2$"}

::grafico{regione="y<x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=4 uguale=1 punti="2,-1,pieno,V" titolo="$y < x^2 - 4x + 3$ : sommet $(2, -1)$, intersections avec l’axe $x$ aux points $1$ et $3$"}

::grafico{regione="y<=2*x-x^2" xmin=-2 xmax=4 ymin=-3 ymax=3 uguale=1 punti="1,1,pieno,V" titolo="$y \leq 2x - x^2$. Sommet $(1, 1)$, ouverture vers le bas"}

</div>
:::

:::definizione{#parabola-asse-orizzontale titolo="Parabole avec axe horizontal"}
L’équation est $x = ay^2 + by + c$ avec $a \neq 0$. Les rôles de $x$ et $y$ sont échangés : le sommet a $y$-coordonné $y_V = -\dfrac{b}{2a}$ et $x$-coordonné $x_V = a y_V^2 + b y_V + c$. La parabole s’ouvre à droite si $a > 0$, à gauche si $a < 0$.

- $x > ay^2 + by + c$ : les points **à droite** de la parabole ;
- $x < ay^2 + by + c$ : les points **à gauche** de la parabole.

<div class="figure-affiancate">

::grafico{regione="x>y^2" xmin=-1 xmax=5 ymin=-3 ymax=3 uguale=1 titolo="$x > y^2$"}

::grafico{regione="x<=-y^2+2*y+3" xmin=-2 xmax=5 ymin=-2.5 ymax=4.5 uguale=1 punti="4,1,pieno,V" titolo="$x \leq -y^2 + 2y + 3$. Sommet $(4, 1)$, ouverture de la parabole vers la gauche"}

</div>

Le graphique de $y = \sqrt{x}$ est la moitié supérieure de la parabole $x = y^2$, et celui de $y = -\sqrt{x}$ est la moitié inférieure. Pour cette raison, des paraboles avec axe horizontal apparaissent chaque fois qu’un domaine ou une double intégrale contient une racine carrée.
:::

:::definizione{#parabola-traslata titolo="Parabole dont le sommet n’est pas à l’origine"}
En remplissant le carré, l’équation prend la forme $y - y_V = a(x - x_V)^2$ ou $x - x_V = a(y - y_V)^2$. C’est la parabole $y = ax^2$, ou $x = ay^2$, translatée de sorte que le sommet est $V(x_V, y_V)$. La forme sommet permet de dessiner la parabole sans autres calculs.
:::

:::esempio{titolo="Passage de l’équation générale aux coordonnées du sommet"}
Dans l’inégalité $y^2 - 4y - 2x + 6 \leq 0$ la variable au carré est $y$, donc nous isolons $x$.
$$
\begin{aligned}
2x &\geq y^2 - 4y + 6 \\[6pt]
x &\geq \frac{1}{2} y^2 - 2y + 3 \\[6pt]
x &\geq \frac{1}{2} (y - 2)^2 + 1
\end{aligned}
$$
La limite est la parabole avec axe horizontal et sommet $(1, 2)$, qui s’ouvre à droite. La variable $x$ est isolée avec le symbole $\geq$, de sorte que les solutions sont les points **à droite de la parabole**, parabole inclus.

::grafico{regione="x>=0.5*(y-2)^2+1" xmin=-1 xmax=6 ymin=-1.5 ymax=5.5 uguale=1 punti="1,2,pieno,V" titolo="$y^2 - 4y - 2x + 6 \leq 0$"}
:::

## Cercles

:::definizione{#cerchio-interno-esterno titolo="Points intérieurs et extérieurs à un cercle"}
Le cercle avec centre $C(x_0, y_0)$ et rayon $r > 0$ a l’équation $(x - x_0)^2 + (y - y_0)^2 = r^2$. Le côté gauche est le carré de la distance du point $(x, y)$ du centre.

- $(x - x_0)^2 + (y - y_0)^2 < r^2$ : les points situés à une distance inférieure à $r$ du centre, c’est-à-dire les **points intérieurs** ;
- $(x - x_0)^2 + (y - y_0)^2 > r^2$ : les **points extérieurs**.

Avec $\leq$ et $\geq$, le cercle est ajouté aux solutions. Le ensemble de points intérieurs avec le cercle est le **disque**, également appelé le disque fermé. La double inégalité $r_1^2 < (x - x_0)^2 + (y - y_0)^2 < r_2^2$ décrit un **annulaire**.
:::

:::teorema{#centro-e-raggio titolo="Détermination du centre et du rayon à partir de l’équation générale"}
L’équation $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ est réécrite en complétant les carrés :
$$
\left( x + \frac{\alpha}{2} \right)^2 + \left( y + \frac{\beta}{2} \right)^2 = \frac{\alpha^2}{4} + \frac{\beta^2}{4} - \gamma .
$$
On note la droite par $k$, il y a trois cas.

- $k > 0$ : cercle avec centre $\left( -\dfrac{\alpha}{2}, -\dfrac{\beta}{2} \right)$ et rayon $\sqrt{k}$ ;
- $k = 0$ : le centre seul ;
- $k < 0$ : aucun point.

La forme avec le centre et le rayon est celle d’où la région est lue, donc compléter les carrés est la première étape de chaque inégalité avec $x^2$ et $y^2$.
:::

:::esempio{titolo="Extérieur d’un disque non centré à l’origine"}
Dans l’inégalité $x^2 + y^2 - 2x + 4y - 4 > 0$ nous complétons les carrés en $x$ et en $y$.
$$
\begin{aligned}
(x - 1)^2 - 1 + (y + 2)^2 - 4 - 4 &> 0 \\[6pt]
(x - 1)^2 + (y + 2)^2 &> 9
\end{aligned}
$$
La limite est le cercle avec le centre $(1, -2)$ et le rayon $3$. Le carré de la distance du centre est supérieur à $9$, de sorte que les solutions sont le cercle **points extérieurs** exclu.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x^2 + y^2 \leq 4$"}

::grafico{regione="(x-1)^2+(y+2)^2>9" xmin=-3 xmax=5 ymin=-6 ymax=2 uguale=1 punti="1,-2,pieno,C" titolo="$(x - 1)^2 + (y + 2)^2 > 9$"}

::grafico{regione="x^2+y^2>1; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$1 < x^2 + y^2 \leq 4$. Cercle intérieur exclu, cercle extérieur inclus"}

::grafico{regione="x^2+y^2<=2*x" xmin=-1.5 xmax=2.5 ymin=-2 ymax=2 uguale=1 punti="1,0,pieno,C" titolo="$x^2 + y^2 \leq 2x$, c’est-à-dire $(x - 1)^2 + y^2 \leq 1$"}

</div>
:::

:::osservazione{#semicirconferenze titolo="Sémiciles"}
L’isolement de $y$ dans l’équation $x^2 + y^2 = 4$ donne le demi-cercle supérieur $y = \sqrt{4 - x^2}$ et le $y = -\sqrt{4 - x^2}$ inférieur. La double inégalité $0 \leq y \leq \sqrt{4 - x^2}$ décrit donc la moitié supérieure du disque. Avec cette description, les disques apparaissent dans les limites des doubles intégrales.

::grafico{regione="y>=0; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 tracce=0 titolo="$0 \leq y \leq \sqrt{4 - x^2}$"}
:::

:::osservazione{#cerchi-degeneri titolo="Cas dégénérés"}
L’inégalité $(x - 1)^2 + (y + 2)^2 \leq 0$ n’est satisfaite que par le point $(1, -2)$, car une somme de carrés est zéro seulement si les deux carrés sont zéro. L’inégalité $(x - 1)^2 + (y + 2)^2 > -3$ est satisfaite par tous les points du plan, car une somme de carrés est supérieure ou égale à zéro.
:::

## Ellipses

:::definizione{#ellisse-interno-esterno titolo="Points intérieurs et extérieurs à une ellipse"}
L’ellipse avec centre $C(x_0, y_0)$, horizontal semi-axe $a$ et vertical semi-axe $b$ a l’équation
$$
\frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} = 1 .
$$
Les sommets sont $(x_0 \pm a,\, y_0)$ et $(x_0,\, y_0 \pm b)$. Au centre, le côté gauche est égal à $0$, ce qui est inférieur à $1$.

- côté gauche $< 1$ : les **points intérieurs** ;
- côté gauche $> 1$ : les **points extérieurs**.

Une équation $Ax^2 + By^2 + Cx + Dy + E = 0$ avec $A$ et $B$ du même signe et différente l’un de l’autre est apportée à cette forme en complétant les carrés en $x$ et en $y$ et en divisant par le terme constant. L’ellipse est tirée des demi-axes, et la région est lue du symbole.
:::

:::esempio{titolo="Ellipse non centrée à l’origine"}
Dans l’inégalité $4x^2 + y^2 - 8x + 2y + 1 < 0$ nous calculons le coefficient de $x^2$ et complétons les carrés.
$$
\begin{aligned}
4(x^2 - 2x) + (y^2 + 2y) + 1 &< 0 \\[6pt]
4(x - 1)^2 - 4 + (y + 1)^2 - 1 + 1 &< 0 \\[6pt]
4(x - 1)^2 + (y + 1)^2 &< 4 \\[6pt]
(x - 1)^2 + \frac{(y + 1)^2}{4} &< 1
\end{aligned}
$$
La limite est l’ellipse avec centre $(1, -1)$ avec $a = 1$ et $b = 2$. Le côté gauche est inférieur à $1$, de sorte que les solutions sont l’ellipse **points intérieurs**.

<div class="figure-affiancate">

::grafico{regione="x^2/9+y^2/4<=1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$\dfrac{x^2}{9} + \dfrac{y^2}{4} \leq 1$"}

::grafico{regione="4*x^2+y^2>4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$4x^2 + y^2 > 4$, c’est-à-dire $x^2 + \dfrac{y^2}{4} > 1$"}

::grafico{regione="(x-1)^2+(y+1)^2/4<1" xmin=-2 xmax=4 ymin=-4 ymax=2 uguale=1 punti="1,-1,pieno,C" titolo="$(x - 1)^2 + \dfrac{(y + 1)^2}{4} < 1$"}

</div>
:::

## Hyperboles

L’hyperbole se compose de deux branches, donc il divise le plan en trois régions.

:::definizione{#iperbole-rami-orizzontali titolo="Hyperbole avec branches à droite et à gauche"}
$$
\frac{(x - x_0)^2}{a^2} - \frac{(y - y_0)^2}{b^2} = 1
$$
Le centre est $C(x_0, y_0)$, les sommets sont $(x_0 \pm a,\, y_0)$ et les asymptotes sont les droites $y - y_0 = \pm \dfrac{b}{a} (x - x_0)$. Au centre, le côté gauche est égal à $0$, ce qui est inférieur à $1$.

- côté gauche $< 1$ : la région **entre les deux branches**, qui contient le centre ;
- côté gauche $> 1$ : les deux régions **à l’intérieur des branches**, une à droite et une à gauche.
:::

:::definizione{#iperbole-rami-verticali titolo="Hyperbole avec des branches supérieures et inférieures"}
$$
\frac{(y - y_0)^2}{b^2} - \frac{(x - x_0)^2}{a^2} = 1
$$
Les sommets sont $(x_0,\, y_0 \pm b)$ et les asymptotes sont les mêmes. Ici aussi, le côté gauche est inférieur à $1$ et décrit la région entre les deux branches, et le côté gauche est supérieur à $1$ les deux régions à l’intérieur des branches, une au-dessus et une au-dessous. Le signe moins devant $x^2$ ou $y^2$ détermine donc de quel côté les branches se trouvent.

<div class="figure-affiancate">

::grafico{regione="x^2-y^2>=1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 segmenti="-4,-4,4,4;-4,4,4,-4" titolo="$x^2 - y^2 \geq 1$"}

::grafico{regione="y^2/4-x^2<1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 segmenti="-2,-4,2,4;-2,4,2,-4" titolo="$\dfrac{y^2}{4} - x^2 < 1$ : sommets $(0, \pm 2)$, asymptotes $y = \pm 2x$"}

</div>
:::

:::definizione{#iperbole-equilatera titolo="Hyperbole rectangulaire, ses asymptotes"}
L’hyperbole $xy = k$, avec $k \neq 0$, a les axes de coordonnées comme asymptotes. Les branches se trouvent dans les premier et troisième quadrants si $k > 0$, dans les deuxième et quatrième si $k < 0$. À l’origine, le produit $xy$ est égal à $0$. Pour $k > 0$, nous avons donc :

- $xy < k$ : la région entre les deux branches, qui contient l’origine et les axes ;
- $xy > k$ : les deux régions au-delà des branches.

Pour $k < 0$, la région qui contient l’origine est $xy > k$. L’hyperbole $(x - x_0)(y - y_0) = k$ est la même courbe avec les asymptotes $x = x_0$ et $y = y_0$. Ces régions apparaissent dans les domaines dans lesquels un produit $xy$ est l’argument d’un logarithme ou d’une racine.
:::

:::attenzione
La division des deux côtés de $xy > 1$ par $x$, la direction dépend du signe de $x$.

- Pour $x > 0$, nous obtenons $y > \dfrac{1}{x}$.
- Pour $x < 0$, nous obtenons $y < \dfrac{1}{x}$.

L’inégalité $y > \dfrac{1}{x}$ décrit une région différente de $xy > 1$, car pour $x < 0$, elle contient les points au-dessus de la branche dans le troisième quadrant.

<div class="figure-affiancate">

::grafico{regione="x*y>1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$xy > 1$"}

::grafico{regione="x>0; x*y>1 | x<0; x*y<1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 tracce=0 titolo="$y > \dfrac{1}{x}$"}

</div>
:::

:::esempio{titolo="Hyperbole avec centre loin de l’origine"}
Dans l’inégalité $x^2 - 4y^2 - 2x - 16y - 19 \leq 0$ les coefficients de $x^2$ et $y^2$ ont des signes opposés, donc la limite est une hyperbole.
$$
\begin{aligned}
(x^2 - 2x) - 4(y^2 + 4y) - 19 &\leq 0 \\[6pt]
(x - 1)^2 - 1 - 4(y + 2)^2 + 16 - 19 &\leq 0 \\[6pt]
(x - 1)^2 - 4(y + 2)^2 &\leq 4 \\[6pt]
\frac{(x - 1)^2}{4} - (y + 2)^2 &\leq 1
\end{aligned}
$$
Le centre est $(1, -2)$, les sommets sont $(-1, -2)$ et $(3, -2)$, les asymptotes sont $y + 2 = \pm \dfrac{1}{2} (x - 1)$. Le côté gauche est inférieur ou égal à $1$, de sorte que les solutions forment les branches **région entre les deux branches** incluses.

::grafico{regione="(x-1)^2/4-(y+2)^2<=1" xmin=-4 xmax=6 ymin=-7 ymax=3 uguale=1 segmenti="-4,-4.5,6,0.5;-4,0.5,6,-4.5" punti="1,-2,pieno,C" titolo="$\dfrac{(x - 1)^2}{4} - (y + 2)^2 \leq 1$ avec les asymptotes"}
:::

:::osservazione{#iperboli-degeneri titolo="Paires de droites"}
L’équation $x^2 - y^2 = 0$ est équivalente à $(x - y)(x + y) = 0$, c’est-à-dire aux deux droites $y = x$ et $y = -x$. L’inégalité $x^2 - y^2 > 0$ est équivalente à $|x| > |y|$ et décrit les deux angles opposés qui contiennent l’axe $x$. De la même manière, $xy > 0$ décrit les premier et troisième quadrants, les axes exclus.

<div class="figure-affiancate">

::grafico{regione="x^2-y^2>0" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x^2 - y^2 > 0$"}

::grafico{regione="x*y>0" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$xy > 0$"}

</div>
:::

## Comment reconnaître et étudier une conique<span id="reconnaissance-du-conique-et-de-la-procédure"></span>

:::teorema{#riconoscere-la-conica titolo="Reconnaître le conique des coefficients"}
Dans l’équation $Ax^2 + By^2 + Cx + Dy + E = 0$, sans le terme $xy$, la courbe est reconnue à partir des coefficients de $x^2$ et de $y^2$.

| Coefficients | Courbe |
| --- | --- |
| $A = B \neq 0$ | cercle |
| $A$ et $B$ du même signe, $A \neq B$ | ellipse |
| $A$ et $B$ de signes opposés | hyperbole |
| $B = 0$, $A \neq 0$, $D \neq 0$ | Parabole avec axe vertical |
| $A = 0$, $B \neq 0$, $C \neq 0$ | Parabole avec axe horizontal |

Après avoir complété les carrés, les cas dégénérés peuvent se produire : un point, aucun point, une paire de droites. La reconnaissance indique immédiatement quelle forme canonique chercher et donc quelle région attendre.

Dans ce chapitre, le terme $xy$ n’apparaît que dans l’hyperbole $xy = k$. Les coniques avec le terme $xy$ ont des axes tournants et sont traités dans l’algèbre linéaire, dans le chapitre sur les coniques et les quadriques. Les formes canoniques des coniques et l’achèvement du carré sont expliqués dans le Précalcul, dans le chapitre sur la géométrie analytique.
:::

:::osservazione{#procedimento titolo="Procédure"}
Une inégalité graphique est résolue en quatre étapes.

1. Tous les termes sont apportés à gauche, de façon à comparer $F(x, y)$ avec $0$, ou une variable est isolée.
2. La courbe $F(x, y) = 0$ est reconnue et dessinée, comme une droite solide avec $\leq$, $\geq$, $=$ et comme une droite en tirets avec $<$, $>$, $\neq$.
3. Le signe de $F$ dans chaque région est déterminé, avec la règle de la variable isolée ou avec un point d’essai.
4. Les régions où l’inégalité est vraie sont ombrées.
:::

:::osservazione{#tabella-riassuntiva titolo="Tableau récapitulatif"}
Pour les droites et les paraboles, le côté gauche est la variable isolée, $y$ ou $x$.

| Limite | Côté gauche moins | Côté gauche plus grand |
| --- | --- | --- |
| $y = mx + q$ | au-dessous de la droite | au-dessus de la droite |
| $x = k$ | à gauche | à droite |
| $y = ax^2 + bx + c$ | sous la parabole | au-dessus de la parabole |
| $x = ay^2 + by + c$ | à gauche de la parabole | à droite de la parabole |
| $(x - x_0)^2 + (y - y_0)^2 = r^2$ | points intérieurs | points extérieurs |
| $\dfrac{(x - x_0)^2}{a^2} + \dfrac{(y - y_0)^2}{b^2} = 1$ | points intérieurs | points extérieurs |
| $\dfrac{(x - x_0)^2}{a^2} - \dfrac{(y - y_0)^2}{b^2} = 1$ | entre les deux branches | à l’intérieur des branches |
| $xy = k$, avec $k > 0$ | entre les deux branches | au-delà des branches |
:::

## Courbes qui ne sont pas des coniques

La règle de la variable isolée tient pour le graphique de n’importe quella fonction, de sorte que les régions bornées par exponentielles, logarithmes et fonctions trigonométriques sont dessinés de la même manière.

:::definizione{#regioni-con-grafici titolo="Régions bornées par le graphique d’une fonction"}
Soit $f$ une fonction définie sur un intervalle $I$. L’inégalité $y > f(x)$ décrit les points au-dessus du graphique de $f$ et l’inégalité $y < f(x)$ les points ci-dessous, **limité aux coordonnées $x$** $x \in I$. La condition d’existence de $f$ fait donc partie de la région : l’inégalité $y < \ln x$ est équivalente au système formé par $x > 0$ et $y < \ln x$.

<div class="figure-affiancate">

::grafico{regione="y>exp(x)" xmin=-4 xmax=3 ymin=-1 ymax=6 uguale=1 titolo="$y > e^x$"}

::grafico{regione="y<log(x)" xmin=-1 xmax=6 ymin=-4 ymax=3 uguale=1 titolo="$y < \ln x$ : la région se trouve à droite de l’axe $y$"}

::grafico{regione="y>=sin(x); y<=1" xmin=-7 xmax=7 ymin=-2 ymax=2 uguale=1 titolo="$\sin x \leq y \leq 1$"}

::grafico{regione="x>=0; y<=sqrt(x)" xmin=-1 xmax=6 ymin=-3 ymax=4 uguale=1 tracce=0 titolo="$y \leq \sqrt{x}$ : la courbe est la moitié supérieure de $x = y^2$"}

</div>
:::

:::teorema{#funzioni-monotone titolo="Inégalités avec les logarithmes, exponentiels et racines"}
Soient $F$ et $G$ soient deux expressions dans $x$ et $y$. Les fonctions $\ln t$, $e^t$ et $\sqrt{t}$ sont strictement croissantes. Elles conservent donc le sens des inégalités.

- $\ln F \geq 0$ est équivalent à $F \geq 1$, et $\ln F < 0$ est équivalent à $0 < F < 1$ ;
- $e^F > e^G$ est équivalent à $F > G$ ;
- $\sqrt{F} \leq c$, avec $c \geq 0$, est équivalent à $0 \leq F \leq c^2$ ;
- $|F| \leq c$, avec $c \geq 0$, est équivalent à $-c \leq F \leq c$.

Avec ces équivalences, une inégalité qui contient une fonction transcendantale est réduite à une inégalité entre les expressions algébriques, et la frontière est à nouveau une droite ou un conique.
:::

:::esempio{titolo="Deux domaines qui se réduisent à un conique"}
La fonction $f(x, y) = \sqrt{\ln(x^2 + y^2 - 1)}$ est définie où $\ln(x^2 + y^2 - 1) \geq 0$, c’est-à-dire où $x^2 + y^2 - 1 \geq 1$. Le domaine est donc le ensemble $x^2 + y^2 \geq 2$, formé par les points extérieurs du cercle avec centre l’origine et rayon $\sqrt{2}$, cercle inclus.

La fonction $g(x, y) = \arcsin(x^2 + y^2 - 2)$ est définie où $-1 \leq x^2 + y^2 - 2 \leq 1$, c’est-à-dire où $1 \leq x^2 + y^2 \leq 3$. Le domaine est le **annulaire** situé entre les cercles de rayon $1$ et $\sqrt{3}$, tous deux inclus.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2>=2" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Domaine de $f$ : $x^2 + y^2 \geq 2$"}

::grafico{regione="x^2+y^2>=1; x^2+y^2<=3" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Domaine de $g$ : $1 \leq x^2 + y^2 \leq 3$"}

</div>
:::

## Systèmes, produits et quotients

:::definizione{#sistema-di-disequazioni titolo="Système d’inégalités"}
Les solutions d’un système sont les points qui satisfont à *toutes* les inégalités, c’est-à-dire l’**intersection** des régions. Chaque pièce de frontière suit le symbole de sa propre inégalité. Un point où une limite incluse rencontre une limite exclue n’appartient pas à la région.

<div class="figure-affiancate">

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 punti="-1,1,pieno;2,4,pieno" titolo="$y \geq x^2$ et $y \leq x + 2$ : les courbes se rencontrent aux $(-1, 1)$ et $(2, 4)$"}

::grafico{regione="x^2+y^2>=1; x^2+y^2<=4; x>=0; y>=0" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="$1 \leq x^2 + y^2 \leq 4$ avec $x \geq 0$ et $y \geq 0$"}

::grafico{regione="x>=y^2; x<4" xmin=-1 xmax=6 ymin=-3.5 ymax=3.5 uguale=1 punti="4,2,vuoto;4,-2,vuoto" titolo="$x \geq y^2$ et $x < 4$ : les points $(4, \pm 2)$ sont exclus"}

</div>

Les domaines de fonctions de deux variables sont presque toujours des systèmes, car chaque racine, logarithme ou dénominateur ajoute une condition.
:::

:::esempio{titolo="Un domaine avec trois symboles différents"}
La fonction $f(x, y) = \dfrac{\sqrt{y - x^2}}{\ln(4 - x^2 - y^2)}$ est définie lorsque le radicande est supérieur ou égal à zéro, l’argument du logarithme est supérieur à zéro et le dénominateur est différent de zéro. Le logarithme s’annule quand son argument est égal à $1$, c’est-à-dire quand $x^2 + y^2 = 3$.
$$
\begin{cases}
y \geq x^2 \\[4pt]
x^2 + y^2 < 4 \\[4pt]
x^2 + y^2 \neq 3
\end{cases}
$$
Le domaine est la partie du disque du rayon $2$ qui se trouve au-dessus de la parabole, avec l’arc du cercle du rayon $\sqrt{3}$. La parabole est incluse, les deux cercles sont exclus.

::grafico{regione="y>=x^2; x^2+y^2<4; x^2+y^2!=3" xmin=-3 xmax=3 ymin=-2.5 ymax=3.5 uguale=1 punti="1.2496,1.5616,vuoto;-1.2496,1.5616,vuoto;1.1414,1.3028,vuoto;-1.1414,1.3028,vuoto" titolo="Le domaine de $f$"}
:::

:::teorema{#prodotto-e-quoziente titolo="Produit et quotient"}
L’inégalité $F(x, y) \cdot G(x, y) > 0$ est vraie aux points où $F$ et $G$ ont le même signe. Les courbes $F = 0$ et $G = 0$ divisent le plan en régions. Dans chacun d’eux, le signe de $F$ et celui de $G$ sont déterminés et la règle des signes est appliquée, comme dans l’analyse des signes de l’analyse mathématique 1. Pour un quotient, la procédure est la même, et la courbe où le dénominateur s’annule est *toujours* exclue.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2>=1; y>=x | x^2+y^2<=1; y<=x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$(x^2 + y^2 - 1)(y - x) \geq 0$"}

::grafico{regione="y>=x^2; x^2+y^2>4 | y<=x^2; x^2+y^2<4" xmin=-3.5 xmax=3.5 ymin=-3 ymax=4 uguale=1 punti="1.2496,1.5616,vuoto;-1.2496,1.5616,vuoto" titolo="$\dfrac{y - x^2}{x^2 + y^2 - 4} \geq 0$ : parabole incluse, cercle exclu"}

</div>
:::

:::osservazione{#valore-assoluto-nel-piano titolo="Valeur absolue"}
Une inégalité avec les valeurs absolues est résolue en distinguant les cas selon le signe des arguments. Chaque cas est un système, et la région est l’union des régions des cas. Dans l’inégalité $|x| + |y| \leq 1$ le premier quadrant donne $x + y \leq 1$, et les autres quadrants donnent les droites symétriques. La région est la place avec les sommets $(\pm 1, 0)$ et $(0, \pm 1)$.

<div class="figure-affiancate">

::grafico{regione="abs(x)+abs(y)<=1" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 titolo="$|x| + |y| \leq 1$"}

::grafico{regione="y>=abs(x)" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 titolo="$y \geq |x|$"}

</div>
:::

## Domaines simples pour les intégrales doubles<span id="domaines-normaux-pour-les-doubles-intégrales"></span>

Dans les deux intégrales, la région est donnée, par un chiffre ou par un système, et doit être réécrite sous une forme à partir de laquelle les limites de l’intégration sont lues.

:::definizione{#dominio-normale-x titolo="Domaine normal par rapport à l’axe des x"}
Un ensemble $D$ est un axe **domaine normal par rapport à la** $x$ s’il peut être écrit dans la forme
$$
D = \{ (x, y) : a \leq x \leq b,\ g_1(x) \leq y \leq g_2(x) \}
$$
avec des fonctions continues $g_1$ et $g_2$ sur $[a, b]$ et $g_1 \leq g_2$. Chaque droite verticale avec la coordination $x$ entre $a$ et $b$ rencontre $D$ en un seul segment, qui va du graphique de $g_1$, en bas, au graphique de $g_2$, en haut.

Dans la figure, le curseur déplace le segment vertical dans la région située entre $y = x^2$ et $y = x + 2$. Pour chaque $x$, la coordination $y$ de l’entrée et celle de la sortie sont lues.

::cursore{tipo="sezione-verticale" titolo="Segments verticaux : de $y = x^2$ à $y = x + 2$ pour chaque $x$ entre $-1$ et $2$"}
:::

:::definizione{#dominio-normale-y titolo="Domaine normal par rapport à l’axe des y"}
Un ensemble $D$ est un axe **domaine normal par rapport à la** $y$ s’il peut être écrit dans la forme
$$
D = \{ (x, y) : c \leq y \leq d,\ h_1(y) \leq x \leq h_2(y) \}
$$
avec des fonctions continues $h_1$ et $h_2$ sur $[c, d]$ et $h_1 \leq h_2$. Chaque droite horizontale avec la coordination $y$ entre $c$ et $d$ rencontre $D$ en un seul segment, qui va de la courbe $x = h_1(y)$, à gauche, à la courbe $x = h_2(y)$, à droite.

Les paramètres de l’intervalle fixe et les deux fonctions deviennent les limites de la double intégrale. Les formules de réduction sont dans le chapitre sur les doubles et triples intégrales.
:::

:::osservazione{#forma-normale titolo="Procédure pour la forme normale"}
1. La région est tracée et les points où les courbes limites se rencontrent sont trouvés.
2. Pour la forme relatif à l’axe $x$, l’intervalle $[a, b]$ est la projection de la région sur l’axe $x$. Nous isolons $y$ dans les équations des courbes limites : la courbe la plus basse est $g_1$, la plus élevée est $g_2$.
3. Pour la forme relatif à l’axe $y$, l’intervalle $[c, d]$ est la projection sur l’axe $y$. Nous isolons $x$ : la courbe à gauche est $h_1$, celle à droite est $h_2$.

Si la courbe d’entrée ou la courbe de sortie change le long de l’intervalle, la fonction correspondante est définie par pièce. La région est ensuite divisée en plusieurs domaines normaux, un pour chaque pièce, et la double intégrale est la somme des intégrales sur les domaines uniques.
:::

:::esempio{titolo="La même région sous les deux formes"}
Soit $D$ la région située entre la parabole $y = x^2$ et la droite $y = x + 2$, qui se rencontrent aux $(-1, 1)$ et $(2, 4)$.

En ce qui concerne l’axe $x$, la projection est l’intervalle $[-1, 2]$. Chaque segment vertical entre dans la parabole et sort par la droite, d’où
$$
D = \{ (x, y) : -1 \leq x \leq 2,\ x^2 \leq y \leq x + 2 \} .
$$
En ce qui concerne l’axe $y$, la projection est l’intervalle $[0, 4]$. Isolant $x$, la parabole donne $x = -\sqrt{y}$ et $x = \sqrt{y}$, la droite donne $x = y - 2$. La courbe à droite est toujours $x = \sqrt{y}$. La courbe de gauche est $x = -\sqrt{y}$ pour $0 \leq y \leq 1$ et la droite $x = y - 2$ pour $1 \leq y \leq 4$, de sorte que la fonction $h_1$ est définie par pièce. La région est écrite comme l’union de deux domaines normaux, un pour chaque pièce :
$$
\begin{gathered}
D_1 = \{ (x, y) : 0 \leq y \leq 1,\ -\sqrt{y} \leq x \leq \sqrt{y} \} \\[6pt]
D_2 = \{ (x, y) : 1 \leq y \leq 4,\ y - 2 \leq x \leq \sqrt{y} \}
\end{gathered}
$$
En ce qui concerne l’axe $x$, les limites ont **une seule expression**, de sorte que la double intégrale est calculée avec une seule intégrale itérée. En ce qui concerne l’axe $y$, deux sont nécessaires.

::cursore{tipo="sezione-orizzontale" valore=2.5 titolo="Segments horizontaux : sous $y = 1$ ils entrent par la parabole, au-dessus ils entrent par la droite"}
:::

:::esempio{titolo="Trois régions fréquentes"}
<div class="figure-affiancate">

::grafico{regione="y<=x; y>=0; x<=2" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 tracce=0 linee="1.3,0 1.3,1.3" punti="1.3,0,pieno;1.3,1.3,pieno" titolo="Triangle avec sommets $(0, 0)$, $(2, 0)$, $(2, 2)$"}

::grafico{regione="x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 linee="1,-1.732 1,1.732" punti="1,-1.732,pieno;1,1.732,pieno" titolo="Disque $x^2 + y^2 \leq 4$"}

::grafico{regione="x>=y^2; x<=4" xmin=-1 xmax=6 ymin=-3.5 ymax=3.5 uguale=1 tracce=0 linee="1,1 4,1" punti="1,1,pieno;4,1,pieno" titolo="Région entre $x = y^2$ et $x = 4$"}

</div>

- **Triangle.** En ce qui concerne l’axe $x$ : $0 \leq x \leq 2$, $0 \leq y \leq x$. En ce qui concerne l’axe $y$ : $0 \leq y \leq 2$, $y \leq x \leq 2$.
- **Disque.** En ce qui concerne l’axe $x$ : $-2 \leq x \leq 2$, $-\sqrt{4 - x^2} \leq y \leq \sqrt{4 - x^2}$. En ce qui concerne l’axe $y$ : $-2 \leq y \leq 2$, $-\sqrt{4 - y^2} \leq x \leq \sqrt{4 - y^2}$.
- **Région entre $x = y^2$ et $x = 4$.** En ce qui concerne l’axe $x$ : $0 \leq x \leq 4$, $-\sqrt{x} \leq y \leq \sqrt{x}$. En ce qui concerne l’axe $y$ : $-2 \leq y \leq 2$, $y^2 \leq x \leq 4$.
:::

:::osservazione{#regioni-non-normali titolo="Régions qui ne sont pas normales"}
L’annulaire $1 \leq x^2 + y^2 \leq 4$ n’est pas un domaine normal par rapport à l’axe $x$, car la droite verticale $x = 0$ le rencontre en deux segments. Par symétrie, il n’est pas normal non plus par rapport à l’axe $y$. Une région de ce type est divisée en plusieurs domaines normaux ou est décrite en coordonnées polaires.

::grafico{regione="x^2+y^2>=1; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 linee="0,1 0,2;0,-2 0,-1" punti="0,1,pieno;0,2,pieno;0,-1,pieno;0,-2,pieno" titolo="La droite $x = 0$ répond à l’annulaire en deux segments"}
:::

:::definizione{#regioni-polari titolo="Disques, annulaires et secteurs en coordonnées polaires"}
Dans **coordonnées polaires** $x = \rho \cos\theta$, $y = \rho \sin\theta$ le nombre $\rho \geq 0$ est la distance du point de l’origine et $\theta$ est l’angle que le point forme avec l’axe positif $x$. Nous avons $x^2 + y^2 = \rho^2$, donc les régions bornées par des cercles centrés à l’origine et par des rayons émis de l’origine ont des limites constantes.

| Région | En coordonnées polaires |
| --- | --- |
| $x^2 + y^2 \leq 4$ | $0 \leq \rho \leq 2,\ \ 0 \leq \theta \leq 2\pi$ |
| $1 \leq x^2 + y^2 \leq 4$ | $1 \leq \rho \leq 2,\ \ 0 \leq \theta \leq 2\pi$ |
| $x^2 + y^2 \leq 4$ avec $y \geq 0$ | $0 \leq \rho \leq 2,\ \ 0 \leq \theta \leq \pi$ |
| $1 \leq x^2 + y^2 \leq 4$ avec $x \geq 0$, $y \geq 0$ | $1 \leq \rho \leq 2,\ \ 0 \leq \theta \leq \dfrac{\pi}{2}$ |
| $x^2 + y^2 \leq 4$ avec $y \geq x$ | $0 \leq \rho \leq 2,\ \ \dfrac{\pi}{4} \leq \theta \leq \dfrac{5\pi}{4}$ |
| $x^2 + y^2 \leq 2x$ | $-\dfrac{\pi}{2} \leq \theta \leq \dfrac{\pi}{2},\ \ 0 \leq \rho \leq 2\cos\theta$ |

Dans la dernière ligne, l’inégalité devient $\rho^2 \leq 2\rho\cos\theta$, c’est-à-dire $\rho \leq 2\cos\theta$, ce qui nécessite $\cos\theta \geq 0$. Le théorème sur le changement des variables, avec le facteur $\rho$ dans l’intégrale, est dans le chapitre sur les doubles et triples intégrales.
:::

## Recherche des extrema à l’intérieur, sur le bord et aux sommets<span id="intérieur-limites-et-sommets-pour-maxima-et-minima"></span>

Dans la recherche des maxima et des minima sur un ensemble, les candidats sont recherchés séparément aux points intérieurs, sur les morceaux de bordure et aux sommets. L’ensemble doit donc être reconnu et décomposé en ces parties.

:::definizione{#scomposizione-di-una-regione titolo="Décomposition d’une région"}
Soit $D$ une région décrite par un système d’inégalités avec les symboles $\leq$ et $\geq$, bornés par des droites et par des coniques non dégénérés.

- Les **points intérieurs** sont ceux où toutes les inégalités tiennent avec le symbole strict.
- Un **pièce limite** est obtenu quand une inégalité devient une égalité et les autres restent. C’est un arc d’une courbe, et il est écrit avec l’équation de la courbe et avec l’intervalle sur lequel la variable libre s’étend.
- Les **verticilles** sont les points où se rencontrent deux pièces, et ils sont trouvés en résolvant le système des deux équations.

Sur chaque pièce de limite, la fonction $f(x, y)$ devient une fonction d’une variable unique, à étudier avec les méthodes de l’analyse mathématique 1. La méthode complète est dans le chapitre sur maxima et minimum.
:::

:::esempio{titolo="Trois ensembles décomposés"}
Soit $D$ la région décrite par $y \geq x^2$ et $y \leq x + 2$.

- Points intérieurs : $x^2 < y < x + 2$.
- Première partie de la limite : l’arc de la parabole $y = x^2$ avec $-1 \leq x \leq 2$. Sur cette pièce nous étudions $f(x, x^2)$.
- Deuxième partie de la limite : le segment $y = x + 2$ avec $-1 \leq x \leq 2$. Sur cette pièce nous étudions $f(x, x + 2)$.
- Sommets : $A(-1, 1)$ et $B(2, 4)$.

Dans le demi disque $x^2 + y^2 \leq 4$ avec $y \geq 0$, le demi-cercle est écrit $x = 2\cos t$, $y = 2\sin t$ avec $0 \leq t \leq \pi$, le diamètre est écrit $y = 0$ avec $-2 \leq x \leq 2$, et les sommets sont $(\pm 2, 0)$. Le triangle $x \geq 0$, $y \geq 0$, $x + y \leq 3$ a trois côtés et les trois sommets $(0, 0)$, $(3, 0)$, $(0, 3)$.

<div class="figure-affiancate">

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 punti="-1,1,pieno,A;2,4,pieno,B" titolo="Arc de la parabole, segment et sommets $A$, $B$"}

::grafico{regione="y>=0; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 tracce=0 punti="-2,0,pieno;2,0,pieno" titolo="Sémicircle, diamètre et deux sommets"}

::grafico{regione="x>=0; y>=0; x+y<=3" xmin=-1 xmax=4 ymin=-1 ymax=4 uguale=1 tracce=0 punti="0,0,pieno;3,0,pieno;0,3,pieno" titolo="Trois côtés et trois sommets"}

</div>
:::

:::definizione{#vincolo-di-uguaglianza titolo="Contrainte d’égalité"}
Dans les maxima et les minima limités, l’ensemble est décrit par une équation $g(x, y) = 0$, appelée **contrainte**. L’ensemble est alors la courbe seule, sans points intérieurs, et il est reconnu à partir des coefficients de $x^2$ et $y^2$ comme les limites des régions.

La contrainte $x^2 + 4y^2 = 4$, divisée par $4$, devient $\dfrac{x^2}{4} + y^2 = 1$. C’est l’ellipse centrée à l’origine avec des demi-axes $a = 2$ et $b = 1$, qui est traversé avec $x = 2\cos t$, $y = \sin t$, $0 \leq t \leq 2\pi$. La reconnaissance de la courbe permet de la parametriser et de savoir si elle est un ensemble borné.

::grafico{regione="x^2+4*y^2=4" xmin=-3 xmax=3 ymin=-2 ymax=2 uguale=1 titolo="La contrainte $x^2 + 4y^2 = 4$"}
:::

:::definizione{#limitati-e-chiusi titolo="Ensembles bornés et ensembles fermés"}
Un ensemble dans le plan est limité s’il est contenu dans un disque. Un ensemble décrit par un système dans lequel seuls les symboles $\leq$, $\geq$, $=$ apparaissent, avec des fonctions continues, est **fermé**.

| Ensemble | Bruit |
| --- | --- |
| cercle, ellipse | oui |
| disque, points intérieurs d’une ellipse, annulaire | oui |
| droite, parabole, hyperbole | non |
| demi-plan, bande, points extérieurs d’un cercle ou d’une ellipse | non |
| régions bornées par une seule parabole ou par une seule hyperbole | non |

Sur un ensemble fermé et borné, une fonction continue a un maximum absolu et un minimum, par le **théorème des bornes atteintes**. Reconnaissant que l’ensemble est fermé et limité, il garantit, avant tout calcul, que le maximum et le minimum existent. Les définitions de l’ensemble ouvert, fermé et connecté sont dans le chapitre sur les fonctions de plusieurs variables.
:::
