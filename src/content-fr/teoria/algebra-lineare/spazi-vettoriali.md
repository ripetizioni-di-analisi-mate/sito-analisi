---
titolo: "Espaces vectoriels, bases et dimension"
sommario: "Identifier la structure commune aux vecteurs, aux matrices et aux polynômes. Décrire un sous-espace par une famille génératrice ou par des équations. Trouver une base, calculer une dimension et appliquer la formule de Grassmann à la somme et à l’intersection de sous-espaces."
---

## Espaces vectoriels

:::definizione{#spazio-vettoriale titolo="Espace vectoriel réel"}
Un **espace vectoriel réel** est un ensemble $V$ muni de deux opérations, l’addition $V \times V \to V$, $(u, v) \mapsto u + v$, et la multiplication par un scalaire $\mathbb{R} \times V \to V$, $(\lambda, v) \mapsto \lambda v$. Elles vérifient les propriétés suivantes pour tout $u, v, w \in V$ et tout $\lambda, \mu \in \mathbb{R}$.

- L’addition est associative et commutative : $(u + v) + w = u + (v + w)$ et $u + v = v + u$.
- Il existe un vecteur nul $0 \in V$ tel que $v + 0 = v$ pour tout $v$.
- Tout $v$ possède un opposé $-v$ tel que $v + (-v) = 0$.
- Distribution : $\lambda(u + v) = \lambda u + \lambda v$ et $(\lambda + \mu)v = \lambda v + \mu v$.
- Compatibilité : $\lambda(\mu v) = (\lambda\mu)v$ et $1 \cdot v = v$.

Les éléments de $V$ sont appelés **vecteurs** et les nombres réels sont appelés scalaires. Cette définition rassemble les seules règles de calcul nécessaires pour parler de combinaisons linéaires, de bases et de dimension. Tout résultat qui en découle vaut donc *simultanément* pour les $n$-uplets, les matrices et les polynômes.
:::

:::esempio{titolo="Les espaces vectoriels de l’examen"}
- $\mathbb{R}^n$, avec ajout par composants et multiplication scalaire : $(1, 2, 0) + 3\,(0, 1, 1) = (1, 5, 3)$.
- $M_{m,n}(\mathbb{R})$, les matrices $m \times n$ avec addition par entrée et multiplication scalaire ; le vecteur nul est la matrice nulle.
- $\mathbb{R}_n[x]$, les polynômes avec des coefficients réels de degré inférieur ou égal à $n$, y compris le polynôme zéro, avec les opérations habituelles sur les polynômes.

Pour $\mathbb{R}_n[x]$, la condition sur le degré est écrite comme une inégalité parce que les polynômes du degré *exactement* $2$ ne forment pas un espace vectoriel : la somme $(x^2 + x) + (-x^2) = x$ a le degré $1$.
:::

:::osservazione{#proprieta-elementari titolo="Règles de calcul"}
Les axiomes impliquent les règles $0 \cdot v = 0$, $\lambda \cdot 0 = 0$ et $(-1)\,v = -v$. Pour le premier, nous écrivons $0 \cdot v = (0 + 0)\,v = 0 \cdot v + 0 \cdot v$ ; l’ajout de l’additif inverse de $0 \cdot v$ sur les deux côtés donne $0 = 0 \cdot v$. De plus, la loi zéro produit contient : si $\lambda v = 0$, alors $\lambda = 0$ ou $v = 0$. Ces règles sont utilisées dans tous les calculs ultérieurs sans être citées.
:::

## Sous-espaces vectoriels

:::definizione{#sottospazio titolo="Sous-espace vectoriel"}
Un sous-ensemble $W \subseteq V$ est un **sous-espace vecteur** de $V$ s’il est lui-même un espace vectoriel avec les opérations de $V$. Chaque espace $V$ contient les sous-espaces triviaux $\{0\}$ et $V$. Dans $\mathbb{R}^2$ les autres sous-espaces sont les droites à travers l’origine, dans $\mathbb{R}^3$ les droites et les plans à travers l’origine, comme le calcul de la dimension va le montrer.
:::

::::teorema{#criterio-sottospazio titolo="Critère de sous-espace vectoriel"}
Soit $V$ un espace vectoriel et laissez $W \subseteq V$. $W$ est alors un sous-espace de $V$ si et seulement si les trois conditions suivantes sont remplies ensemble :
$$
\begin{cases}
0 \in W \\[4pt]
u + v \in W \quad \text{pour tout } u, v \in W \\[4pt]
\lambda u \in W \quad \text{pour tout } u \in W, \ \lambda \in \mathbb{R}
\end{cases}
$$
Le critère réduit la vérification des axiomes à trois contrôles. Pour exclure que $W$ soit un sous-espace, un contre-exemple à *une* des trois conditions est suffisant, et le plus rapide à vérifier est $0 \in W$.

:::dimostrazione
Si $W$ est un sous-espace, la somme et le multiple scalaire des éléments de $W$ se trouvent dans $W$ par définition, et $0 \in W$ depuis pour chaque $u \in W$ nous avons $0 = 0 \cdot u \in W$. Inversement, si les trois conditions sont remplies, les deux opérations de $V$ demeurent opérationnelles sur $W$. Les propriétés associatives, commutatives, distributives et de compatibilité sont maintenues dans $W$ parce qu’elles sont maintenues dans $V$ ; le vecteur nul est dans $W$ par la première condition, et l’additif inverse de $u \in W$ est $-u = (-1)\,u$, qui est dans $W$ par la troisième. $W$ est donc un espace vectoriel.
:::
::::

:::esempio{titolo="Un plan passant par l’origine"}
$W = \{ (x, y, z) \in \mathbb{R}^3 : x + y - 2z = 0 \}$. Le vecteur nul satisfait à l’équation. Si $u = (u_1, u_2, u_3)$ et $v = (v_1, v_2, v_3)$ se trouvent dans $W$, alors
$$
\begin{aligned}
(u_1 + v_1) + (u_2 + v_2) - 2(u_3 + v_3) &= (u_1 + u_2 - 2u_3) + (v_1 + v_2 - 2v_3) \\[6pt]
&= 0 + 0 = 0 ,
\end{aligned}
$$
$u + v \in W$ ; de la même manière $\lambda u_1 + \lambda u_2 - 2\lambda u_3 = \lambda \cdot 0 = 0$, donc $\lambda u \in W$. Par le **critère de subespace**, $W$ **est un sous-espace** de $\mathbb{R}^3$.
:::

:::osservazione{#sottospazi-ed-equazioni titolo="Équations homogènes et non homogènes"}
L’argument de l’exemple tient pour chaque système linéaire homogène : le jeu de solutions de $A x = 0$, avec $A \in M_{m,n}(\mathbb{R})$, est un **sous-espace** de $\mathbb{R}^n$, puisque $A0 = 0$, $A(u + v) = Au + Av$ et $A(\lambda u) = \lambda\, Au$. La solution d’un système $A x = b$ avec $b \neq 0$ n’est *pas* un sous-espace, car le vecteur nul ne le satisfait pas. Dans le plan, la droite $x - 2y = 0$ est un sous-espace, tandis que la droite parallèle $x - 2y = -2$ ne contient pas l’origine.

::grafico{f="x/2;x/2+1" punti="0,0,pieno;0,1,vuoto" etichette="2.3,0.6,x − 2y = 0;-3.6,0.2,x − 2y = −2" xmin=-4 xmax=4 ymin=-2.5 ymax=3 uguale=1 titolo="La droite $x - 2y = 0$ passe par l’origine et est un sous-espace de $\mathbb{R}^2$ ; la droite parallèle $x - 2y = -2$ (en pointillés) ne contient pas le vecteur nul"}

:::

:::attenzione
Un sous-ensemble peut contenir le vecteur nul et être fermé sous la multiplication scalaire sans être un sous-espace. L’union des deux axes de $\mathbb{R}^2$, c’est-à-dire $\{ (x, y) : xy = 0 \}$, contient $(1, 0)$ et $(0, 1)$, alors que leur somme $(1, 1)$ ne satisfait pas $xy = 0$. Les trois conditions du critère doivent *toutes* être vérifiées.

::grafico{curve="t<2.6?t:(t>3.4?0:NaN),t<2.6?0:(t>3.4?t-6:NaN),-2.5,8.5" vettori="0,0,1,0,u;0,0,0,1,v;0,0,1,1,u + v" punti="1,1,vuoto" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 uguale=1 titolo="Le jeu $xy = 0$ (en couleur) est l’union des deux axes : il contient $u = (1, 0)$ et $v = (0, 1)$, et il ne contient pas la somme $u + v = (1, 1)$"}

:::

## Combinaisons linéaires et familles génératrices

:::definizione{#combinazione-lineare titolo="Combinaison linéaire"}
Vu $v_1, \dots, v_k \in V$, une **combinaison linéaire** de ces vecteurs est un vecteur de la forme
$$
\lambda_1 v_1 + \lambda_2 v_2 + \dots + \lambda_k v_k , \qquad \lambda_1, \dots, \lambda_k \in \mathbb{R} .
$$
Les nombres $\lambda_i$ sont les coefficients de la combinaison. Déterminer si $v$ est une combinaison linéaire de $v_1, \dots, v_k$ équivaut à déterminer si un système linéaire dans les inconnues $\lambda_i$ a une solution. Par exemple, $(3, 5) = \lambda_1 (1, 1) + \lambda_2 (1, 2)$ est équivalent au système $\lambda_1 + \lambda_2 = 3$, $\lambda_1 + 2\lambda_2 = 5$, qui a la solution $\lambda_1 = 1$, $\lambda_2 = 2$.
:::

::::teorema{#sottospazio-generato titolo="Sous-espace engendré"}
Soit $v_1, \dots, v_k \in V$. L’ensemble de toutes leurs combinaisons linéaires
$$
\langle v_1, \dots, v_k \rangle = \{ \lambda_1 v_1 + \dots + \lambda_k v_k : \lambda_1, \dots, \lambda_k \in \mathbb{R} \}
$$
est un sous-espace de $V$, et c’est le **plus petit sous-espace** qui contient $v_1, \dots, v_k$. Le sous-espace couvert par un vecteur non nul est la droite à travers l’origine avec cette direction ; dans $\mathbb{R}^3$, le sous-espace couvert par deux vecteurs non proportionnels est le plan à travers l’origine qui les contient.

::grafico{f="2*x" vettori="0,0,1,2,v;0,0,-1,-2,−v" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-3.5 ymax=3.5 uguale=1 titolo="Le sous-espace $\langle v \rangle$ éclavé par $v = (1, 2)$ est la droite $y = 2x$ : il contient tous les multiples $\lambda v$, comme $-v = (-1, -2)$"}

:::dimostrazione
La combinaison avec tous les coefficients égaux à zéro donne $0$. La somme de deux combinaisons est la combinaison avec les coefficients $\lambda_i + \mu_i$, et le produit d’une combinaison par $c \in \mathbb{R}$ est la combinaison avec les coefficients $c\lambda_i$ ; par conséquent, par le **critère de subespace** $\langle v_1, \dots, v_k \rangle$ est un sous-espace. Si $U$ est un sous-espace qui contient $v_1, \dots, v_k$, alors il contient tous les $\lambda_i v_i$ et toutes les somme de ces vecteurs, parce qu’il est fermé sous les deux opérations ; donc $\langle v_1, \dots, v_k \rangle \subseteq U$.
:::
::::

:::definizione{#sistema-di-generatori titolo="Famille génératrice"}
Les vecteurs $v_1, \dots, v_k$ **sous-espace engendré** $V$ si $\langle v_1, \dots, v_k \rangle = V$, c’est-à-dire si chaque vecteur de $V$ est une combinaison linéaire d’entre eux. Un espace qui admet un nombre fini de générateurs est appelé finiement généré, et tous les espaces de ce sujet sont. Par exemple, $(1, 1)$ et $(1, -1)$ engendrent $\mathbb{R}^2$ puisque, pour tout $(a, b)$, on a
$$
(a, b) = \frac{a + b}{2}\,(1, 1) + \frac{a - b}{2}\,(1, -1) .
$$
L’espace $\mathbb{R}[x]$ de *tous* les polynômes n’est pas généré finiement : un nombre fini de polynômes a un degré maximum $d$, donc leurs combinaisons ont un degré au plus $d$.
:::

:::teorema{#generatori-ridondanti titolo="Suppression d’un générateur redondant"}
Soit $v_1, \dots, v_k \in V$. Si $v_k$ est une combinaison linéaire de $v_1, \dots, v_{k-1}$, alors
$$
\langle v_1, \dots, v_{k-1}, v_k \rangle = \langle v_1, \dots, v_{k-1} \rangle .
$$
En effet, dans chaque combinaison de $v_1, \dots, v_k$ on peut remplacer $v_k$ par son expression, et on obtient une combinaison de $v_1, \dots, v_{k-1}$ seule. Ce théorème permet de réduire une famille génératrice. En effet, puisque $(2, 3) = 2\,(1, 0) + 3\,(0, 1)$, on a $\langle (1, 0), (0, 1), (2, 3) \rangle = \langle (1, 0), (0, 1) \rangle = \mathbb{R}^2$.
:::

## Dépendance et indépendance linéaires<span id="dépendance-linéaire-et-indépendance"></span>

:::definizione{#indipendenza-lineare titolo="Vecteurs linéairement indépendants"}
Les vecteurs $v_1, \dots, v_k \in V$ sont **linéairement indépendant** si la seule combinaison linéaire qui donne le vecteur nul est celle avec tous les coefficients égaux à zéro :
$$
\lambda_1 v_1 + \dots + \lambda_k v_k = 0 \quad \Longrightarrow \quad \lambda_1 = \dots = \lambda_k = 0 .
$$
Autrement, ils sont **linéairement dépendantes**, et une combinaison linéaire égale à zéro avec des coefficients qui ne sont pas tous zéro est appelée une relation de dépendance. La vérification consiste à résoudre le système homogène dans les inconnus $\lambda_i$ : les vecteurs sont indépendants lorsque la *seule* solution est la solution zéro.
:::

::::teorema{#caratterizzazione-dipendenza titolo="Dépendance et combinaisons linéaires"}
Soit $v_1, \dots, v_k \in V$ avec $k \geq 2$. Les vecteurs sont linéairement dépendants si et seulement si au moins l’un d’eux est une combinaison linéaire des autres. De la relation de dépendance $2v_1 - v_2 + 3v_3 = 0$, par exemple, on obtient $v_2 = 2v_1 + 3v_3$.

:::dimostrazione
Si $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$ avec un coefficient $\lambda_j \neq 0$, nous nous divisons par $\lambda_j$ et obtenons
$$
v_j = -\sum_{i \neq j} \frac{\lambda_i}{\lambda_j}\, v_i ,
$$
$v_j$ est donc une combinaison des autres. Inversement, si $v_j = \sum_{i \neq j} \mu_i v_i$, alors $\sum_{i \neq j} \mu_i v_i - v_j = 0$ est une combinaison linéaire égale à zéro dans laquelle le coefficient de $v_j$ est égal à $-1 \neq 0$, donc les vecteurs sont dépendants.
:::
::::

:::osservazione{#casi-particolari-indipendenza titolo="Cas particuliers"}
- Un seul vecteur $v$ est indépendant si et seulement si $v \neq 0$.
- Deux vecteurs sont dépendants si et seulement s’ils sont proportionnels.
- Un ensemble qui contient le vecteur nul est dépendant, puisque $1 \cdot 0 = 0$ est une relation de dépendance.
- Un sous-ensemble de vecteurs indépendants est constitué de vecteurs indépendants.
:::

:::attenzione
Pour trois vecteurs ou plus, la comparaison par paires n’est pas concluante. Les vecteurs $(1, 0)$, $(0, 1)$, $(1, 1)$ sont non proportionnels par paires, mais ils sont **à charge**, parce que $(1, 1) = (1, 0) + (0, 1)$.

::grafico{vettori="0,0,1,0,u;0,0,0,1,v;0,0,1,1,w" segmenti="1,0,1,1;0,1,1,1" xmin=-0.6 xmax=1.8 ymin=-0.5 ymax=1.6 uguale=1 titolo="Le vecteur $w = (1, 1)$ est la diagonale du parallélogramme avec les côtés $u = (1, 0)$ et $v = (0, 1)$ : puisque $w = u + v$, les trois vecteurs sont dépendants"}

:::

::::teorema{#indipendenza-e-rango titolo="Indépendance et rang"}
Soient $v_1, \dots, v_k \in \mathbb{R}^n$ et $A \in M_{n,k}(\mathbb{R})$ la matrice qui a ces vecteurs comme colonnes. Les vecteurs sont linéairement indépendants si et seulement si $\operatorname{rk} A = k$. En particulier, pour $k = n$, les vecteurs sont indépendants si et seulement si $\det A \neq 0$. Le rang est calculé avec réduction de ligne ou avec des mineurs, comme dans le sujet sur les systèmes linéaires.

:::dimostrazione
L’égalité $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$ est le système homogène $A \lambda = 0$ dans le $\lambda = (\lambda_1, \dots, \lambda_k)$ inconnu. Par le **Théorème de Rouché-Capelli** ses solutions dépendent des paramètres libres de $k - \operatorname{rk} A$, de sorte que la seule solution est le zéro si et seulement si $\operatorname{rk} A = k$. Pour $k = n$, la matrice est carrée et $\operatorname{rk} A = n$ est équivalente à $\det A \neq 0$.
:::
::::

:::richiamo{titolo="Théorème de Rouché-Capelli dans le cas homogène"}
Soit $A \in M_{m,k}(\mathbb{R})$. Le système $A \lambda = 0$ est toujours solvable et ses solutions dépendent des paramètres libres de $k - \operatorname{rk} A$.
:::

:::esempio{titolo="Trois vecteurs indépendants"}
Les vecteurs $(1, 2, 0)$, $(0, 1, 1)$, $(1, 1, 1)$ sont **indépendant**, puisque la matrice qui les a comme colonnes n’a pas de déterminant zéro :
$$
\begin{vmatrix}
1 & 0 & 1 \\
2 & 1 & 1 \\
0 & 1 & 1
\end{vmatrix}
= 1 \cdot (1 - 1) - 0 + 1 \cdot (2 - 0) = 2 \neq 0 .
$$
:::

::::teorema{#aggiunta-di-un-vettore titolo="Ajouter un vecteur à une famille libre"}
Soit $v_1, \dots, v_k \in V$ linéairement indépendant et soit $v \in V$ avec $v \notin \langle v_1, \dots, v_k \rangle$. Ensuite, $v_1, \dots, v_k, v$ est linéairement indépendant. Le théorème permet d’étendre un ensemble indépendant à un vecteur à la fois, et il est utilisé pour étendre un ensemble indépendant à une base.

:::dimostrazione
Soit $\lambda_1 v_1 + \dots + \lambda_k v_k + \mu v = 0$. Si $\mu \neq 0$, nous aurions $v = -\dfrac{1}{\mu}(\lambda_1 v_1 + \dots + \lambda_k v_k) \in \langle v_1, \dots, v_k \rangle$, contrairement à l’hypothèse ; donc $\mu = 0$. La relation devient $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$, et puisque $v_1, \dots, v_k$ est indépendant, tous les $\lambda_i$ sont zéro.
:::
::::

## Bases et coordonnées

:::definizione{#base titolo="Base"}
Une **base** de $V$ est une séquence ordonnée $\mathcal{B} = (v_1, \dots, v_n)$ de vecteurs de $V$ qui sont linéairement indépendants et engendrent $V$. Les deux conditions jouent des rôles distincts : puisque les vecteurs engendrent $V$, chaque vecteur peut être écrit comme une combinaison d’entre eux ; puisqu’ils sont indépendants, cette expression est unique, comme l’affirme le théorème sur l’unicité des coordonnées.
:::

:::osservazione{#basi-canoniche titolo="Bases canoniques"}
- Dans $\mathbb{R}^n$ la base canonique est $e_1 = (1, 0, \dots, 0)$, $\dots$, $e_n = (0, \dots, 0, 1)$, et nous avons $(a_1, \dots, a_n) = a_1 e_1 + \dots + a_n e_n$.
- Dans $M_{m,n}(\mathbb{R})$, la base canonique est constituée des matrices $mn$ $E_{ij}$ avec $1$ en position $(i, j)$ et $0$ ailleurs.
- Dans $\mathbb{R}_n[x]$, la base canonique est $(1, x, x^2, \dots, x^n)$, composée de polynômes $n + 1$.
:::

::::teorema{#unicita-delle-coordinate titolo="Unicité des coordonnées"}
Soit $\mathcal{B} = (v_1, \dots, v_n)$ une base de $V$. Ensuite, chaque $v \in V$ peut être écrit en **Un seul et unique moyen** comme
$$
v = a_1 v_1 + \dots + a_n v_n .
$$

:::dimostrazione
L’existence de l’expression découle du fait que $v_1, \dots, v_n$ engendre $V$. Si $v = a_1 v_1 + \dots + a_n v_n = b_1 v_1 + \dots + b_n v_n$, soustrayant les deux expressions donne $(a_1 - b_1)\,v_1 + \dots + (a_n - b_n)\,v_n = 0$ ; puisque les vecteurs de base sont indépendants, $a_i - b_i = 0$ pour chaque $i$, les deux expressions coïncident.
:::
::::

:::definizione{#coordinate titolo="Coordonnées dans une base"}
Les nombres $a_1, \dots, a_n$ du théorème unique sont les **coordonnées** de $v$ par rapport à $\mathcal{B}$, et $(a_1, \dots, a_n) \in \mathbb{R}^n$ est le vecteur de coordonnées. En ce qui concerne la base canonique, les coordonnées d’un vecteur de $\mathbb{R}^n$ sont ses composantes, et les coordonnées de $p(x) = 3 - x + 2x^2$ par rapport à $(1, x, x^2)$ sont $(3, -1, 2)$. Pour une autre base, les coordonnées sont trouvées en résolvant un système linéaire : avec $\mathcal{B} = \big( (1, 1), (1, -1) \big)$ nous avons $(5, 1) = 3\,(1, 1) + 2\,(1, -1)$, donc les coordonnées de $(5, 1)$ sont $(3, 2)$.

::grafico{vettori="0,0,3,3,3b₁;3,3,5,1,2b₂;0,0,5,1,v;0,0,1,1,b₁;0,0,1,-1,b₂" segmenti="0,0,2,-2;2,-2,5,1" xmin=-0.8 xmax=5.8 ymin=-2.6 ymax=3.6 uguale=1 titolo="En ce qui concerne la base $b_1 = (1, 1)$, $b_2 = (1, -1)$ le vecteur $v = (5, 1)$ est écrit $3b_1 + 2b_2$ : ses coordonnées sont $(3, 2)$"}

:::

:::osservazione{#calcoli-in-coordinate titolo="Calculs en coordonnées"}
Une fois la base de $V$ fixée, passer des vecteurs aux coordonnées préserve les sommes, les multiples scalaires et les combinaisons linéaires. Par conséquent, les vecteurs de $V$ sont indépendants si et seulement si leurs vecteurs de coordonnées dans $\mathbb{R}^n$ sont, et les mêmes sont pour les générateurs. Dans les calculs avec des polynômes ou des matrices on passe donc aux coordonnées par rapport à la base canonique et applique les méthodes de $\mathbb{R}^n$ : les polynômes $1 + x$, $x - x^2$, $1 + 2x + x^2$ correspondent aux vecteurs $(1, 1, 0)$, $(0, 1, -1)$, $(1, 2, 1)$, qui sont indépendants parce que le déterminant de la matrice qui les a en colonnes est $2$. Cette correspondance est un isomorphisme, une notion pour laquelle nous nous référons au sujet sur les applications linéaires.
:::

## Dimension

::::teorema{#lemma-di-steinitz titolo="Lemme de Steinitz"}
Supposons que $V$ soit engendré par $w_1, \dots, w_n$. Ensuite, chaque ensemble de vecteurs linéairement indépendants de $V$ a *au plus* des éléments $n$. Par exemple, $\mathbb{R}^3$ est engendré par les trois vecteurs de la base canonique. Quatre vecteurs de $\mathbb{R}^3$ forment donc toujours une famille liée.

:::dimostrazione
Soit $v_1, \dots, v_m \in V$ avec $m > n$ ; nous montrons qu’ils sont dépendants. Comme les $w_i$ engendrent $V$, chaque $v_j$ s’écrit $v_j = \sum_{i=1}^{n} a_{ij} w_i$. Système homogène
$$
\sum_{j=1}^{m} a_{ij}\, x_j = 0 , \qquad i = 1, \dots, n ,
$$
a des équations $n$ et des inconnues $m > n$, donc il a une solution non nulle $(x_1, \dots, x_m)$. Pour cette solution
$$
\begin{aligned}
\sum_{j=1}^{m} x_j v_j &= \sum_{j=1}^{m} x_j \sum_{i=1}^{n} a_{ij} w_i \\[6pt]
&= \sum_{i=1}^{n} \Big( \sum_{j=1}^{m} a_{ij} x_j \Big) w_i = 0 ,
\end{aligned}
$$
$v_1, \dots, v_m$ est donc linéairement dépendante.
:::
::::

:::richiamo{titolo="Systèmes homogènes avec plus d’inconnus que d’équations"}
Un système linéaire homogène d’équations $n$ dans les inconnus de $m > n$ a des solutions non nulles, puisque le rang est au maximum de $n$ et que les solutions dépendent d’au moins des paramètres libres de $m - n \geq 1$.
:::

::::teorema{#invarianza-della-dimensione titolo="Invariance du nombre d’éléments d’une base"}
Soit $V \neq \{0\}$ généré en fin de compte. Ensuite, $V$ a une base, et deux bases de $V$ ont la **même nombre d’éléments**. L’existence d’une base découle du théorème d’extraction d’une base appliqué à une famille génératrice finie.

:::dimostrazione
Soient $(v_1, \dots, v_n)$ et $(w_1, \dots, w_m)$ soient deux bases de $V$. Les $w_j$ sont indépendants et les $v_i$ engendrent $V$, donc par le **Lemme de Steinitz** $m \leq n$. L’échange des rôles des deux bases donne $n \leq m$, donc $m = n$.
:::
::::

:::definizione{#dimensione titolo="Dimension"}
La **dimension** de $V$, indiqué par $\dim V$, est le nombre d’éléments de toute base ; par convention $\dim \{0\} = 0$. De la base canonique nous obtenons
$$
\dim \mathbb{R}^n = n , \qquad \dim M_{m,n}(\mathbb{R}) = mn , \qquad \dim \mathbb{R}_n[x] = n + 1 .
$$
La dimension est le nombre de paramètres libres nécessaires pour décrire un vecteur de l’espace : une droite à travers l’origine a la dimension $1$, un plan à travers la dimension d’origine $2$.
:::

::::teorema{#conseguenze-della-dimensione titolo="Conséquences de la dimension"}
Soit $\dim V = n$. Alors :

- plus de vecteurs $n$ de $V$ dépendent linéairement ;
- moins de $n$ vecteurs de $V$ ne suffisent pas à engendrer $V$,
- $n$ vecteurs linéairement indépendants forment une base de $V$ ;
- Les vecteurs $n$ qui engendrent $V$ forment une base de $V$.

Les deux dernières propriétés réduisent les contrôles : pour vérifier que les vecteurs $n$ d’un espace de dimension $n$ forment une base, il suffit de vérifier *Un seul* des deux conditions, généralement l’indépendance au moyen du déterminant.

:::dimostrazione
Les deux premières propriétés découlent du **Lemme de Steinitz** appliqué à une base de $V$, constituée de $n$ vecteurs formant une famille libre et génératrice. Supposons que $v_1, \dots, v_n$ forment une famille libre. Si ces vecteurs n’engendraient pas $V$, il existerait $v \notin \langle v_1, \dots, v_n \rangle$ et, d’après le théorème d’adjonction d’un vecteur, $v_1, \dots, v_n, v$ formeraient une famille de $n + 1$ vecteurs libres, contrairement à la première propriété. Maintenant, que $v_1, \dots, v_n$ soit générateurs : s’ils étaient dépendants, l’un d’eux serait une combinaison des autres et, en le retirant, $V$ serait engendré par des vecteurs $n - 1$, contrairement à la deuxième propriété.
:::
::::

:::richiamo{titolo="Ajouter un vecteur à une famille libre"}
Si $v_1, \dots, v_k$ est linéairement indépendant et $v \notin \langle v_1, \dots, v_k \rangle$, alors $v_1, \dots, v_k, v$ est linéairement indépendant.
:::

:::teorema{#dimensione-di-un-sottospazio titolo="Dimension d’un sous-espace"}
Soit $\dim V = n$ et soit $W$ un sous-espace de $V$. Ensuite $\dim W \leq n$, et $\dim W = n$ si et seulement si $W = V$. En effet, par le lemme Steinitz, chaque ensemble de vecteurs indépendants de $W$ a au plus des éléments $n$. Si $W \neq \{0\}$, nous choisissons un ensemble indépendant $w_1, \dots, w_m$ de $W$ avec $m$ maximal ; chaque $w \in W$ appartient à $\langle w_1, \dots, w_m \rangle$, sinon, par le théorème sur l’ajout d’un vecteur, $w_1, \dots, w_m, w$ serait $m + 1$ vecteurs indépendants de $W$. $(w_1, \dots, w_m)$ est donc une base de $W$ et $\dim W = m \leq n$. Si $m = n$, par les conséquences de la dimension $w_1, \dots, w_n$ forment une base de $V$, donc $W = V$. Le théorème est utilisé pour prouver les équivalences entre les sous-espaces : si $U \subseteq W$ et $\dim U = \dim W$, alors $U = W$.
:::

## Extraire une base ou compléter une famille libre

::::teorema{#estrazione-di-una-base titolo="Extraire une base"}
Soit $v_1, \dots, v_k$ des générateurs de $V \neq \{0\}$. Ensuite, une base de $V$ peut être choisie parmi eux. En particulier, $\dim \langle v_1, \dots, v_k \rangle$ est le nombre maximal de vecteurs indépendants parmi $v_1, \dots, v_k$.

:::dimostrazione
Si $v_1, \dots, v_k$ est indépendant, ils forment déjà une base. Sinon, par le théorème de dépendance et de combinaisons linéaires, l’un d’eux est une combinaison des autres, et par le **théorème sur l’enlèvement d’un générateur redondant** les autres encore engendrent $V$. La procédure est répétée jusqu’à ce que les vecteurs restants soient indépendants. A chaque étape, le nombre de vecteurs diminue d’un seul, et un seul vecteur non nul est indépendant, de sorte que la procédure se termine par une base de $V$.
:::
::::

::::teorema{#completamento-a-base titolo="Compléter une famille libre en une base"}
Soit $\dim V = n$ et soit $v_1, \dots, v_k \in V$ linéairement indépendants, avec $k < n$. Ensuite, il existe $v_{k+1}, \dots, v_n \in V$ de telle sorte que $(v_1, \dots, v_n)$ est une base de $V$. Les vecteurs ajoutés peuvent être choisis parmi ceux de toute base fixe de $V$, par exemple la base canonique.

:::dimostrazione
Soit $(e_1, \dots, e_n)$ une base de $V$. Comme $k < n$, les propriétés de la dimension montrent que les vecteurs $v_1, \dots, v_k$ n’engendrent pas $V$. Si tous les $e_j$ appartenaient à $\langle v_1, \dots, v_k \rangle$, ce sous-espace en contiendrait toutes les combinaisons et serait égal à $V$ ; il existe donc un $e_j \notin \langle v_1, \dots, v_k \rangle$, et par le **théorème sur l’ajout d’un vecteur** les vecteurs $v_1, \dots, v_k, e_j$ sont indépendants. L’étape est répétée jusqu’à ce qu’il y ait des vecteurs indépendants $n$, qui par les conséquences de la dimension forment une base de $V$.
:::
::::

:::osservazione{#metodo-della-riduzione-a-scala titolo="Méthode par échelonnement"}
En $\mathbb{R}^n$, ou en coordonnées, l’extraction et l’extension sont effectuées avec réduction de ligne.

- **Extraction** : écrivez les générateurs comme *colonnes* d’une matrice $A$ et réduisez $A$ à la forme échélonique de ligne. Les colonnes de $A$ correspondant aux colonnes pivotantes forment une base de $\langle v_1, \dots, v_k \rangle$, et $\dim \langle v_1, \dots, v_k \rangle = \operatorname{rk} A$. La méthode est correcte car les opérations sur les lignes élémentaire ne changent pas les solutions de $A x = 0$, c’est-à-dire les relations linéaires entre les colonnes.
- **Prolongation** : écrire les vecteurs indépendants comme *lignes* et réduire à la forme échelonnée, puis ajouter les vecteurs de base canonique $e_j$ correspondant aux colonnes sans pivot. Les opérations de lignes ne changent pas le sous-espace couvert par les lignes, et les lignes échélons avec les vecteurs ajoutés ont un pivot dans chaque colonne, de sorte qu’elles forment des vecteurs indépendants $n$ et span $\mathbb{R}^n$. Puisque les lignes échelons engendrent le même sous-espace que les vecteurs originaux, les vecteurs originaux ainsi que les vecteurs ajoutés s’étendent également sur $\mathbb{R}^n$, et par les conséquences de la dimension qu’ils forment une base de celui-ci.
:::

:::esempio{titolo="Extraire une base par échelonnement"}
Générateurs $v_1 = (1, 2, 1)$, $v_2 = (2, 4, 2)$, $v_3 = (0, 1, 1)$, $v_4 = (1, 3, 2)$, écrits en colonnes :
$$
\begin{pmatrix}
1 & 2 & 0 & 1 \\
2 & 4 & 1 & 3 \\
1 & 2 & 1 & 2
\end{pmatrix}
\xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - R_1}}
\begin{pmatrix}
1 & 2 & 0 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 1 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - R_2}
\begin{pmatrix}
1 & 2 & 0 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0
\end{pmatrix}
$$
Les pivots sont dans les colonnes $1$ et $3$, donc $(v_1, v_3)$ est une **base** du sous-espace à travées, qui a la dimension $2$. Les colonnes sans pivot donnent les relations $v_2 = 2v_1$ et $v_4 = v_1 + v_3$.
:::

:::attenzione
La base est prise parmi les colonnes de la matrice *originale*. Les colonnes de la matrice échelon en général n’appartiennent pas au sous-espace : pour $\langle (1, 2) \rangle$, la réduction de $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ donne $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$, et $(1, 0)$ n’est pas un multiple de $(1, 2)$.

::grafico{f="2*x" vettori="0,0,1,2,v;0,0,1,0,e₁" xmin=-2 xmax=2.5 ymin=-2.5 ymax=3 uguale=1 titolo="Le sous-espace $\langle (1, 2) \rangle$ est la ligne $y = 2x$ qui contient $v = (1, 2)$ ; le vecteur $e_1 = (1, 0)$ obtenu à partir de la réduction de ligne ne se trouve pas sur la ligne"}

:::

## Forme paramétrique et forme cartésienne

:::definizione{#forma-parametrica titolo="Forme paramétrique"}
Un sous-espace $W = \langle w_1, \dots, w_k \rangle$ de $\mathbb{R}^n$ est décrit dans **forme paramétrique** par l’égalité $x = t_1 w_1 + \dots + t_k w_k$, avec $t_1, \dots, t_k \in \mathbb{R}$. Si les générateurs sont indépendants, le nombre de paramètres est $\dim W$. Par exemple, $\{ (s + t, s, t) : s, t \in \mathbb{R} \} = \langle (1, 1, 0), (1, 0, 1) \rangle$ est un plan de $\mathbb{R}^3$.
:::

:::definizione{#forma-cartesiana titolo="Forme cartésienne"}
Un sous-espace $W$ de $\mathbb{R}^n$ est décrit dans **Forme cartésienne** comme étant le jeu de solutions d’un système homogène $A x = 0$, avec $A \in M_{m,n}(\mathbb{R})$. Par le théorème de Rouché-Capelli
$$
\dim W = n - \operatorname{rk} A ,
$$
Ainsi, si les équations sont indépendantes, leur nombre est $n - \dim W$ : un plan de $\mathbb{R}^3$ a une équation, une droite de $\mathbb{R}^3$ en a deux, un sous-espace de dimension $3$ dans $\mathbb{R}^4$ en a une.
:::

:::osservazione{#da-cartesiana-a-parametrica titolo="De la forme cartésienne à la forme paramétrique"}
Résoudre le système, exprimer les variables dépendantes en termes de variables libres et considérer les variables libres : les vecteurs de leurs coefficients forment une base de $W$. Pour
$$
W :
\begin{cases}
x + y - z = 0 \\[4pt]
y + 2z = 0
\end{cases}
$$
la seconde équation donne $y = -2z$ et la première $x = z - y = 3z$, donc $(x, y, z) = z\,(3, -2, 1)$ et $W = \langle (3, -2, 1) \rangle$, de la dimension $3 - 2 = 1$.
:::

:::osservazione{#da-parametrica-a-cartesiana titolo="De la forme paramétrique à la forme cartésienne"}
Soit $W = \langle w_1, \dots, w_k \rangle$ avec générateurs indépendants. Un vecteur $x$ appartient à $W$ si et seulement si $w_1, \dots, w_k, x$ est dépendant, c’est-à-dire si et seulement si
$$
\operatorname{rk} \begin{pmatrix} w_1 & \cdots & w_k & x \end{pmatrix} = k .
$$
Réduire en lignes échéléon forment la matrice avec les colonnes $w_1, \dots, w_k, x$ : les lignes qui disparaissent dans les premières colonnes $k$ donnent, dans la dernière colonne, les équations de $n - k$ cartésienne. Lorsque $k = n - 1$ l’état est la disparition d’un déterminant. Pour $W = \langle (1, 0, 2), (0, 1, -1) \rangle$ on obtient
$$
\begin{vmatrix}
1 & 0 & x \\
0 & 1 & y \\
2 & -1 & z
\end{vmatrix}
= -2x + y + z = 0 ,
$$
c’est $W : 2x - y - z = 0$. La vérification consiste à substituer les générateurs à l’équation trouvée : $2 - 0 - 2 = 0$ et $0 - 1 + 1 = 0$.
:::

## Intersection, somme et formule de Grassmann

:::teorema{#intersezione-di-sottospazi titolo="Intersection des sous-espaces"}
Soient $U$ et $W$ soient des sous-espaces de $V$. Ensuite, $U \cap W$ est un sous-espace de $V$. En effet, le vecteur nul se trouve à la fois, et les sommes et les multiples de vecteurs communs restent dans les deux, donc le critère du subespace s’applique. Si $U$ et $W$ sont sous forme cartésienne, les équations de $U \cap W$ sont obtenues en combinant les équations de $U$ et celles de $W$ en un seul système.
:::

:::attenzione
L’union de deux sous-espaces n’est généralement *pas* un sous-espace. Les droites $\langle (1, 1) \rangle$ et $\langle (1, -1) \rangle$ de $\mathbb{R}^2$ sont des sous-espaces, alors que leur union ne contient pas la somme $(1, 1) + (1, -1) = (2, 0)$.
:::

:::definizione{#somma-di-sottospazi titolo="Somme des sous-espaces"}
Soient $U$ et $W$ soient des sous-espaces de $V$. Leur **somme** est
$$
U + W = \{ u + w : u \in U, \ w \in W \} .
$$
C’est le plus petit sous-espace qui contient $U \cup W$. Si $U = \langle u_1, \dots, u_r \rangle$ et $W = \langle w_1, \dots, w_s \rangle$, alors $U + W = \langle u_1, \dots, u_r, w_1, \dots, w_s \rangle$, une base de la somme est extraite de l’union des deux bases.
:::

::::teorema{#formula-di-grassmann titolo="Formule de Grassmann"}
Soient $U$ et $W$ soient des sous-espaces d’un espace fini en dimension $V$. Alors
$$
\dim (U + W) = \dim U + \dim W - \dim (U \cap W) .
$$
La formule permet à l’un de calculer l’une des quatre dimensions en connaissant les trois autres, et elle fournit un contrôle sur les calculs. Deux plans distincts à travers l’origine en $\mathbb{R}^3$ ont la somme $\mathbb{R}^3$, donc $\dim (U \cap W) = 2 + 2 - 3 = 1$, c’est-à-dire qu’ils se croisent en une droite.

:::dimostrazione
Soit $(z_1, \dots, z_r)$ une base de $U \cap W$. Par le **Théorème de l’extension**, il est étendu à une base $(z_1, \dots, z_r, u_1, \dots, u_s)$ de $U$ et à une base $(z_1, \dots, z_r, w_1, \dots, w_t)$ de $W$, donc $\dim U = r + s$ et $\dim W = r + t$. Nous montrons que $\mathcal{B} = (z_1, \dots, z_r, u_1, \dots, u_s, w_1, \dots, w_t)$ est une base de $U + W$. Les vecteurs de $\mathcal{B}$ engendrent $U + W$, car ils comprennent une base de $U$ et une base de $W$. Pour l’indépendance, laissez-nous
$$
\sum_i a_i z_i + \sum_j b_j u_j + \sum_l c_l w_l = 0 .
$$
Le vecteur $w = \sum_l c_l w_l$ se trouve dans $W$ et est égal à $-\sum_i a_i z_i - \sum_j b_j u_j$, qui se trouve dans $U$ ; donc $w \in U \cap W$ et il peut être écrit $w = \sum_i d_i z_i$. De $\sum_i d_i z_i - \sum_l c_l w_l = 0$ et l’indépendance de la base de $W$ il s’ensuit que tous les $c_l$ sont zéro. La relation initiale devient $\sum_i a_i z_i + \sum_j b_j u_j = 0$, et à partir de l’indépendance de la base de $U$, il s’ensuit que les $a_i$ et les $b_j$ sont également nuls. Par conséquent
$$
\dim (U + W) = r + s + t = (r + s) + (r + t) - r .
$$
:::
::::

:::richiamo{titolo="Compléter une famille libre en une base"}
Si $\dim V = n$ et $v_1, \dots, v_k \in V$ sont linéairement indépendants avec $k < n$, il existe $v_{k+1}, \dots, v_n$ de telle sorte que $(v_1, \dots, v_n)$ est une base de $V$.
:::

:::osservazione{#calcolo-di-somma-e-intersezione titolo="Calcul de la somme et de l’intersection"}
- **Somme** : rejoindre les bases de $U$ et de $W$ et extraire une base avec réduction de ligne ; $\dim (U + W)$ est le rang de la matrice qui a tous les générateurs comme colonnes.
- **Intersection** avec les deux sous-espaces sous forme cartésienne : combiner toutes les équations en un seul système.
- **Intersection** avec $U$ sous forme cartésienne et $W = \langle w_1, \dots, w_s \rangle$ : remplacer le vecteur générique $t_1 w_1 + \dots + t_s w_s$ par les équations de $U$ et calculer les conditions sur les paramètres.

Les dimensions trouvées doivent satisfaire à la formule de Grassmann. Pour $U : x - z = 0$ et $W : y + z = 0$ dans $\mathbb{R}^3$, le système des deux équations donne $x = z$, $y = -z$, donc $U \cap W = \langle (1, -1, 1) \rangle$, et $\dim (U + W) = 2 + 2 - 1 = 3$, c’est-à-dire $U + W = \mathbb{R}^3$.
:::

## Somme directe

:::definizione{#somma-diretta titolo="Somme directe"}
La somme de deux sous-espaces $U$ et $W$ est **directe** si $U \cap W = \{0\}$, et dans ce cas on écrit $U \oplus W$. Si en outre $U \oplus W = V$, les deux sous-espaces sont appelés **complémentaire** dans $V$. Par la formule de Grassmann, la somme est directe si et seulement si $\dim (U + W) = \dim U + \dim W$.
:::

::::teorema{#caratterizzazione-somma-diretta titolo="Unicité de la décomposition"}
Soient $U$ et $W$ soient des sous-espaces de $V$. La somme $U + W$ est directe si et seulement si chaque vecteur de $U + W$ peut être écrit en **Une seule façon** sous $u + w$ avec $u \in U$ et $w \in W$. En somme directe, chaque vecteur a donc deux composantes déterminés de façon unique, un en $U$ et un en $W$.

::grafico{f="x/2;-x" vettori="0,0,2,1,u;0,0,-1,1,w;0,0,1,2,v" segmenti="2,1,1,2;-1,1,1,2" xmin=-2.5 xmax=3 ymin=-1.5 ymax=2.6 uguale=1 titolo="$\mathbb{R}^2 = U \oplus W$ avec $U = \langle (2, 1) \rangle$ et $W = \langle (-1, 1) \rangle$ (en pointillés) : le vecteur $v = (1, 2)$ se décompose d’une seule manière comme $u + w$, avec $u = (2, 1)$ et $w = (-1, 1)$"}

:::dimostrazione
Soit $U \cap W = \{0\}$ et soit $u + w = u' + w'$ avec $u, u' \in U$ et $w, w' \in W$. Puis $u - u' = w' - w$ ; le côté gauche se trouve dans $U$, le côté droit dans $W$, donc les deux se trouvent dans $U \cap W = \{0\}$, donc $u = u'$ et $w = w'$. Inversement, si la décomposition est unique et que $v \in U \cap W$, les expressions $v = v + 0$ et $v = 0 + v$ sont deux décompositions de $v$, elles coïncident donc avec $v = 0$.
:::
::::

:::osservazione{#criterio-dei-supplementari titolo="Critère de supplémentarité de deux sous-espaces"}
Soit $\dim V = n$. $V = U \oplus W$ si et seulement si les conditions suivantes sont remplies simultanément
$$
\begin{cases}
U \cap W = \{0\} \\[4pt]
\dim U + \dim W = n
\end{cases}
$$
et cela équivaut à dire que l’union d’une base de $U$ et d’une base de $W$ est une base de $V$. En effet, par la formule de Grassmann, les deux conditions donnent $\dim (U + W) = n$ et par le théorème sur la dimension d’un sous-espace $U + W = V$. Dans $\mathbb{R}^3$, le plan $U : x + y + z = 0$ et la droite $W = \langle (1, 1, 1) \rangle$ sont **complémentaire**, puisque $(1, 1, 1)$ ne satisfait *pas* à l’équation de $U$ et $2 + 1 = 3$. Le complément n’est pas unique : $\langle (1, 0, 0) \rangle$ est aussi un complément de $U$.
:::

:::esempio{titolo="Matrices symétriques et antisymétriques"}
Dans $M_n(\mathbb{R})$, notons $S$ le sous-espace des matrices symétriques ($A^T = A$) et $K$ celui des matrices antisymétriques ($A^T = -A$). Chaque matrice se décompose comme suit :
$$
A = \frac{A + A^T}{2} + \frac{A - A^T}{2} ,
$$
avec le premier résumé en $S$ et le second en $K$, donc $S + K = M_n(\mathbb{R})$. Si $A \in S \cap K$, alors $A = A^T = -A$, donc $A = 0$. Par conséquent, $M_n(\mathbb{R}) = S \oplus K$ ; pour $n = 2$, les dimensions sont $\dim S = 3$ et $\dim K = 1$, avec la somme $4 = \dim M_2(\mathbb{R})$.
:::
