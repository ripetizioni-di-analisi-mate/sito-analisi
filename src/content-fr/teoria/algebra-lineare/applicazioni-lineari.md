---
titolo: "Applications linéaires"
sommario: "Étudier les applications entre espaces vectoriels qui préservent les sommes et la multiplication par un scalaire. Déterminer leur matrice, leur noyau et leur image. Appliquer le théorème du rang, reconnaître les isomorphismes et effectuer des compositions et des changements de base."
---

## Définition et exemples

:::definizione{#applicazione-lineare titolo="Application linéaire"}
Soient $V$ et $W$ deux espaces vectoriels réels. Une fonction $f : V \to W$ est une **application linéaire** si, pour tout $u, v \in V$ et tout $\lambda \in \mathbb{R}$, les deux conditions suivantes sont vérifiées.
$$
\begin{cases}
f(u + v) = f(u) + f(v) \\[4pt]
f(\lambda v) = \lambda f(v)
\end{cases}
$$
Une application linéaire de $V$ dans lui-même s’appelle un **endomorphisme** de $V$. Les deux conditions sont équivalentes à la condition unique $f(\alpha u + \beta v) = \alpha f(u) + \beta f(v)$ pour *tout* $u, v \in V$ et tout $\alpha, \beta \in \mathbb{R}$. Par récurrence, $f$ transforme toute combinaison linéaire en la combinaison linéaire des images avec les mêmes coefficients. Cette propriété permet de définir la matrice associée et de construire $f$ à partir de ses valeurs sur une base.
:::

:::teorema{#proprieta-elementari titolo="Propriétés de base"}
Supposons que $f : V \to W$ soit linéaire. Ensuite, $f(0_V) = 0_W$ et $f(-v) = -f(v)$ pour chaque $v \in V$. En effet, en posant $\lambda = 0$ dans la deuxième condition, on obtient $f(0_V) = f(0 \cdot 0_V) = 0 \cdot f(0_V) = 0_W$. En posant $\lambda = -1$, on obtient la deuxième égalité. La première propriété fournit un test immédiat, car une application vérifiant $f(0_V) \neq 0_W$ **n’est pas linéaire**.
:::

:::esempio{titolo="Applications linéaires dans les sujets d’examen"}
- Pour chaque $A \in M_{m,n}(\mathbb{R})$, la fonction $f_A : \mathbb{R}^n \to \mathbb{R}^m$, $f_A(x) = Ax$, est linéaire, puisque le produit ligne par colonne satisfait $A(x + y) = Ax + Ay$ et $A(\lambda x) = \lambda\, Ax$. Toutes les fonctions telles que $f(x, y, z) = (x + 2y,\ y - z)$, dans lesquelles chaque composant est un polynôme linéaire sans terme constant, sont de ce type.
- La dérivée $D : \mathbb{R}_n[x] \to \mathbb{R}_{n-1}[x]$, $D(p) = p'$, est linéaire, puisque la dérivée d’une somme est la somme des dérivées et que des facteurs constants peuvent être pris en dehors de la dérivée.
- La transposition $M_n(\mathbb{R}) \to M_n(\mathbb{R})$, $A \mapsto A^T$ et la trace $M_n(\mathbb{R}) \to \mathbb{R}$, $A \mapsto \operatorname{tr} A$ sont linéaires.
- La rotation par un angle droit sur l’origine, $R(x, y) = (-y, x)$, est linéaire. La rotation du parallélogramme construit sur $u$ et $v$ donne le parallélogramme construit sur $R(u)$ et $R(v)$, de sorte que la diagonale $u + v$ va à la diagonale $R(u) + R(v)$.

::grafico{vettori="0,0,2,1;0,0,1,2,v;0,0,3,3;0,0,-1,2;0,0,-2,1;0,0,-3,3" segmenti="2,1,3,3;1,2,3,3;-1,2,-3,3;-2,1,-3,3" etichette="1.3,0.3,u;2.95,3.25,u + v;-0.8,2.15,R(u);-1.8,0.35,R(v);-3.55,3.25,R(u + v)" xmin=-3.8 xmax=3.8 ymin=-0.6 ymax=3.7 uguale=1 titolo="La rotation $R(x, y) = (-y, x)$ envoie le parallélogramme construit sur $u = (2, 1)$ et $v = (1, 2)$ à celui construit sur $R(u)$ et $R(v)$, donc $R(u + v) = R(u) + R(v)$"}

:::

:::attenzione
La condition $f(0_V) = 0_W$ est *nécessaire* et ne suffit pas pour la linéarité.

- $f(x, y) = (x + 1,\ y)$ n’est pas linéaire, puisque $f(0, 0) = (1, 0)$.
- $g(x, y) = (xy,\ x)$ satisfait $g(0, 0) = (0, 0)$ et n’est pas linéaire, puisque $g(2, 2) = (4, 2)$ est différent de $2\, g(1, 1) = (2, 2)$.

Pour exclure la linéarité, un contre-exemple numérique suffit ; pour le prouver, les deux conditions pour les vecteurs arbitraires et les scalaires sont nécessaires.
:::

## Applications définies par les images des vecteurs d’une base

::::teorema{#esistenza-e-unicita titolo="Existence et unicité sur les vecteurs d’une base"}
Soit $\mathcal{B} = (v_1, \dots, v_n)$ une base de $V$ et que $w_1, \dots, w_n$ soit des vecteurs arbitraires de $W$. Il existe ensuite une seule et même application linéaire $f : V \to W$ telle que $f(v_i) = w_i$ pour $i = 1, \dots, n$, et elle est donnée par
$$
f(a_1 v_1 + \dots + a_n v_n) = a_1 w_1 + \dots + a_n w_n .
$$
Une application linéaire est donc **de ses valeurs sur une base** et ces valeurs peuvent être choisies librement. Pour calculer $f(v)$ on écrit $v$ comme une combinaison des vecteurs de base et remplace chaque $v_i$ par $w_i$.

:::dimostrazione
Par l’unicité des coordonnées chaque $v \in V$ peut être écrit d’une seule manière comme $v = a_1 v_1 + \dots + a_n v_n$, donc la formule définit une fonction $f : V \to W$ ; en outre $f(v_i) = w_i$, parce que les coordonnées de $v_i$ sont $1$ en position $i$ et $0$ ailleurs. Si $u = b_1 v_1 + \dots + b_n v_n$, alors $\alpha u + \beta v = \sum_{i} (\alpha b_i + \beta a_i)\, v_i$, donc
$$
f(\alpha u + \beta v) = \sum_{i=1}^{n} (\alpha b_i + \beta a_i)\, w_i = \alpha f(u) + \beta f(v) ,
$$
$f$ est linéaire. Si $g$ est une autre application linéaire avec $g(v_i) = w_i$, par linéarité $g(v) = \sum_i a_i\, g(v_i) = \sum_i a_i w_i = f(v)$ pour chaque $v$, donc $g = f$.
:::
::::

:::richiamo{titolo="Unicité des coordonnées"}
Si $\mathcal{B} = (v_1, \dots, v_n)$ est une base de $V$, chaque $v \in V$ peut être écrit d’une seule façon comme $v = a_1 v_1 + \dots + a_n v_n$.
:::

:::esempio{titolo="Une application définie sur une base du plan"}
Nous recherchons un $f : \mathbb{R}^2 \to \mathbb{R}^3$ linéaire avec $f(1, 1) = (2, 0, 1)$ et $f(1, 2) = (1, 1, 0)$. Les vecteurs $(1, 1)$ et $(1, 2)$ forment une base de $\mathbb{R}^2$, puisqu’ils ne sont pas proportionnels, donc $f$ **existe et est unique**. Nous écrivons $(x, y) = a\,(1, 1) + b\,(1, 2)$, c’est-à-dire
$$
\begin{cases}
a + b = x \\[4pt]
a + 2b = y
\end{cases}
\quad\Longrightarrow\quad
a = 2x - y, \quad b = y - x ,
$$
et par linéarité
$$
\begin{aligned}
f(x, y) &= (2x - y)\,(2, 0, 1) + (y - x)\,(1, 1, 0) \\[6pt]
&= (3x - y,\ -x + y,\ 2x - y) .
\end{aligned}
$$
:::

:::osservazione{#valori-su-vettori-dipendenti titolo="Images imposées à des vecteurs liés"}
Si les valeurs sont spécifiées sur les vecteurs *linéairement dépendantes* $u_1, \dots, u_k$, chaque relation entre les vecteurs doit également tenir parmi les valeurs : par exemple, à partir de $u_3 = u_1 + u_2$, il s’ensuit qu’un $f$ linéaire satisfait $f(u_3) = f(u_1) + f(u_2)$. Si toutes les relations sont satisfaites, $f$ existe, et il est unique *si et seulement si* $u_1, \dots, u_k$ engendre $V$ ; si une relation n’est pas satisfaite, $f$ **n’existe pas**. Il n’y a, par exemple, aucune application linéaire $f : \mathbb{R}^2 \to \mathbb{R}^2$ avec $f(1, 0) = (1, 1)$, $f(0, 1) = (2, 0)$ et $f(1, 1) = (3, 2)$, puisque puisque $(1, 1) = (1, 0) + (0, 1)$, il suivrait cette $f(1, 1) = (3, 1)$.
:::

## La matrice associée

:::definizione{#matrice-associata titolo="Matrice associée"}
Soit $\mathcal{B} = (v_1, \dots, v_n)$ une base de $V$, $\mathcal{C} = (w_1, \dots, w_m)$ une base de $W$ et $f : V \to W$ linéaire. Pour chaque vecteur $v$ nous indiquons par $[v]_{\mathcal{B}}$ la colonne de ses coordonnées par rapport à $\mathcal{B}$. La **matrice associée** avec $f$ par rapport aux bases $\mathcal{B}$ et $\mathcal{C}$ est la matrice $M^{\mathcal{B}}_{\mathcal{C}}(f) \in M_{m,n}(\mathbb{R})$ dont la colonne $j$-ème est $[f(v_j)]_{\mathcal{C}}$, c’est-à-dire les coordonnées par rapport à $\mathcal{C}$ de l’image du vecteur $j$-ème de $\mathcal{B}$. La matrice a autant de colonnes que la dimension du domaine et autant de lignes que la dimension du ensemble d’arrivée. Par l’existence et le théorème unique, il contient toutes les informations sur $f$.
:::

::::teorema{#matrice-e-coordinate titolo="Coordonnées de l’image"}
Selon les hypothèses de la définition, pour chaque $v \in V$
$$
[f(v)]_{\mathcal{C}} = M^{\mathcal{B}}_{\mathcal{C}}(f)\, [v]_{\mathcal{B}} .
$$
La matrice associée transforme les coordonnées de $v$ en coordonnées de $f(v)$, de sorte que chaque calcul sur $f$ devient un **calcul avec matrices**, même lorsque $V$ et $W$ sont des espaces de polynômes ou de matrices.

:::dimostrazione
Soit $[v]_{\mathcal{B}} = (a_1, \dots, a_n)$, c’est-à-dire $v = a_1 v_1 + \dots + a_n v_n$, et $M^{\mathcal{B}}_{\mathcal{C}}(f) = (c_{ij})$, de sorte que $f(v_j) = \sum_{i=1}^{m} c_{ij} w_i$. Par linéarité
$$
f(v) = \sum_{j=1}^{n} a_j f(v_j) = \sum_{j=1}^{n} a_j \sum_{i=1}^{m} c_{ij} w_i = \sum_{i=1}^{m} \Big( \sum_{j=1}^{n} c_{ij} a_j \Big) w_i ,
$$
Ainsi, la coordonnée $i$-th de $f(v)$ est $\sum_{j} c_{ij} a_j$, qui est la $i$-th entrée du produit $M^{\mathcal{B}}_{\mathcal{C}}(f)\, [v]_{\mathcal{B}}$.
:::
::::

:::osservazione{#matrice-rispetto-alle-basi-canoniche titolo="Matrice dans les bases canoniques"}
Pour $f : \mathbb{R}^n \to \mathbb{R}^m$ avec les bases standard, les coordonnées coïncident avec les composants, de sorte que la matrice associée $A$ a des colonnes $f(e_1), \dots, f(e_n)$ et $f(x) = Ax$. En pratique, la matrice est lue à partir des coefficients, car la ligne $i$-e contient les coefficients de la composante $i$-e de $f$. Pour $f(x, y, z) = (x + 2y,\ y - z)$, nous avons
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
0 & 1 & -1
\end{pmatrix} .
$$
:::

:::esempio{titolo="Image d’un carré"}
L’endomorphisme de $\mathbb{R}^2$ avec la matrice
$$
A =
\begin{pmatrix}
2 & 1 \\
1 & 2
\end{pmatrix}
$$
envoie $e_1$ à $(2, 1)$ et $e_2$ à $(1, 2)$. Chaque point du carré $[0, 1] \times [0, 1]$ peut être écrit $a e_1 + b e_2$ avec $a, b \in [0, 1]$, et son image est $a\,(2, 1) + b\,(1, 2)$, de sorte que le carré va au **parallélogramme** construite sur les colonnes de $A$, avec des côtés opposés qui restent parallèles.

::grafico{area="(5*x+3-abs(3*x-3))/4;(5*x/2-3+abs(3-3*x/2))/2;0;3" vettori="0,0,1,0,e₁;0,0,0,1,e₂;0,0,2,1;0,0,1,2" segmenti="1,0,1,1;0,1,1,1" etichette="2.05,0.72,f(e₁);0.45,2.1,f(e₂)" xmin=-0.5 xmax=3.6 ymin=-0.5 ymax=3.4 uguale=1 titolo="Le carré $[0, 1] \times [0, 1]$ (en pointillés) et son image sous $A$ : le parallélogramme coloré construit sur $f(e_1) = (2, 1)$ et $f(e_2) = (1, 2)$"}

:::

:::esempio{titolo="La dérivation des polynômes"}
Soit $D : \mathbb{R}_2[x] \to \mathbb{R}_1[x]$, $D(p) = p'$, avec les bases $(1, x, x^2)$ et $(1, x)$. Comme $D(1) = 0$, $D(x) = 1$ et $D(x^2) = 2x$, les colonnes de la matrice sont les coordonnées de ces trois polynômes :
$$
M(D) =
\begin{pmatrix}
0 & 1 & 0 \\
0 & 0 & 2
\end{pmatrix} .
$$
Pour $p(x) = 3 - x + 5x^2$, avec les coordonnées $(3, -1, 5)$, le produit $M(D)\,(3, -1, 5)^T = (-1, 10)^T$ donne les coordonnées de $p'(x) = -1 + 10x$, comme on vérifie en différenciant directement.
:::

## Noyau et image

:::definizione{#nucleo-e-immagine titolo="Noyau et image"}
Supposons que $f : V \to W$ soit linéaire. Le **noyau** de $f$ est l’ensemble de vecteurs de $V$ dont l’image est zéro,
$$
\ker f = \{ v \in V : f(v) = 0_W \} ,
$$
et l’**image** de $f$ est l’ensemble de valeurs prises,
$$
\operatorname{Im} f = \{ f(v) : v \in V \} \subseteq W .
$$
Le noyau recueille les vecteurs que $f$ envoie à zéro, l’image les vecteurs de $W$ qui sont atteints. Le premier est utilisé pour décider de l’injectivité, le second de la surjectivité.
:::

::::teorema{#nucleo-e-immagine-sottospazi titolo="Le noyau et l’image sont des sous-espaces"}
Supposons que $f : V \to W$ soit linéaire. $\ker f$ est alors un sous-espace de $V$ et $\operatorname{Im} f$ est un sous-espace de $W$. Il est donc logique de rechercher une base et la dimension de chacun, avec les méthodes du sujet sur les espaces vectoriels.

:::dimostrazione
Nous appliquons le **critère de subespace**. Comme $f(0_V) = 0_W$, le vecteur nul appartient à $\ker f$. Si $u, v \in \ker f$ et $\lambda \in \mathbb{R}$, alors $f(u + v) = f(u) + f(v) = 0_W$ et $f(\lambda u) = \lambda f(u) = 0_W$, donc $u + v$ et $\lambda u$ appartiennent à $\ker f$. Pour l’image, $0_W = f(0_V) \in \operatorname{Im} f$ ; si $w_1 = f(u)$ et $w_2 = f(v)$, alors $w_1 + w_2 = f(u + v)$ et $\lambda w_1 = f(\lambda u)$ appartiennent à $\operatorname{Im} f$.
:::
::::

:::richiamo{titolo="Critère de sous-espace vectoriel"}
Un sous-ensemble $U \subseteq V$ est un sous-espace si et seulement si $0 \in U$, $u + v \in U$ pour chaque $u, v \in U$ et $\lambda u \in U$ pour chaque $u \in U$ et $\lambda \in \mathbb{R}$.
:::

:::teorema{#generatori-dell-immagine titolo="Famille génératrice de l’image et rang"}
Si $v_1, \dots, v_n$ engendre $V$, alors $f(v_1), \dots, f(v_n)$ engendre $\operatorname{Im} f$. En effet, chaque vecteur de l’image est $f(v)$ avec $v = \sum_i a_i v_i$, donc $f(v) = \sum_i a_i f(v_i)$. Pour $f(x) = Ax$ avec les bases standard, les vecteurs $f(e_j)$ sont les colonnes de $A$, donc l’image est le sous-espace couvert par le **colonnes** de $A$ et
$$
\dim \operatorname{Im} f = \operatorname{rk} A .
$$
Cette égalité vaut pour la matrice associée dans des bases quelconques. Ses colonnes sont en effet les coordonnées des vecteurs générateurs $f(v_j)$ et le passage aux coordonnées préserve l’indépendance linéaire. Le numéro $\dim \operatorname{Im} f$ est appelé le **rank** de $f$.
:::

:::osservazione{#calcolo-di-nucleo-e-immagine titolo="Calcul du noyau et de l’image"}
Soit $A \in M_{m,n}(\mathbb{R})$ la matrice de $f$ par rapport aux bases standard.

- Le noyau est le ensemble des solutions du système homogène $Ax = 0$, qui est résolu par réduction à la forme échelonnée. Il y a des paramètres libres de $n - \operatorname{rk} A$ et chacun donne un vecteur d’une base du noyau (voir le sujet sur les systèmes linéaires).
- L’image est engendrée par les colonnes de $A$. On en obtient une base en prenant les colonnes de $A$ qui correspondent aux pivots de la forme échelonnée. Pour écrire l’image dans la forme cartésienne, il faut qu’un vecteur arbitraire $(x, y, z)$ soit linéairement dépendant des vecteurs de base, par exemple en mettant un déterminant égal à zéro.
:::

:::esempio{titolo="Noyau et image dans l’espace"}
Soit $f(x, y, z) = (x + y,\ y - z,\ x + z)$. L’échelonnement de la matrice donne
$$
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
1 & 0 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - R_1}
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
0 & -1 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 + R_2}
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
0 & 0 & 0
\end{pmatrix} ,
$$
Donc le rang est $2$. Le système réduit donne $y = z$ et $x = -y = -z$, donc $\ker f = \langle (-1, 1, 1) \rangle$. Les pivots sont dans les deux premières colonnes, donc $\operatorname{Im} f = \langle (1, 0, 1), (1, 1, 0) \rangle$, et la condition
$$
\begin{vmatrix}
1 & 1 & x \\
0 & 1 & y \\
1 & 0 & z
\end{vmatrix}
= -x + y + z = 0
$$
donne l’équation cartésienne $x - y - z = 0$ de l’image, qui est un plan à travers l’origine.
:::

:::esempio{titolo="Noyau et image dans le plan"}
Soit $f(x, y) = (x - 2y,\ 2x - 4y)$. Le deuxième composant est le double du premier, donc $f(x, y) = (x - 2y)\,(1, 2)$. Le noyau est donné par $x - 2y = 0$, c’est-à-dire $\ker f = \langle (2, 1) \rangle$, la droite $y = \dfrac{x}{2}$ ; l’image est $\operatorname{Im} f = \langle (1, 2) \rangle$, la droite $y = 2x$. L’application s’effondre sur la droite $y = 2x$, et les points de chaque droite parallèle au noyau ont la même image, puisque $f(v + t\,(2, 1)) = f(v)$ pour chaque $t$.

::grafico{f="2*x;x/2" vettori="0,0,2,1;0,0,1,2" etichette="1.2,3.2,Im f;2.7,0.9,ker f" xmin=-2 xmax=3.5 ymin=-1.5 ymax=3.6 uguale=1 titolo="L’image $y = 2x$ et le noyau $y = \dfrac{x}{2}$ (en pointillés) de $f(x, y) = (x - 2y,\ 2x - 4y)$"}

:::

## Injectivité et surjectivité

::::teorema{#iniettivita-e-nucleo titolo="Injectivité et noyau"}
Supposons que $f : V \to W$ soit linéaire. $f$ est alors injective si et seulement si $\ker f = \{0_V\}$. Pour établir l’injectivité, il suffit donc de vérifier que le système homogène associé a **seulement la solution zéro**, au lieu de comparer les images de toutes les paires de vecteurs.

:::dimostrazione
Si $f$ est injective et $v \in \ker f$, alors $f(v) = 0_W = f(0_V)$, donc $v = 0_V$. Inversement, laissez $\ker f = \{0_V\}$ et laissez $u, v \in V$ avec $f(u) = f(v)$. Par linéarité $f(u - v) = f(u) - f(v) = 0_W$, donc $u - v \in \ker f$, c’est-à-dire $u - v = 0_V$ et $u = v$.
:::
::::

:::teorema{#suriettivita titolo="Surjectivité et rang"}
Soit $f : V \to W$ linéaire avec $\dim W = m$ et soit $A$ une matrice associée à elle. $f$ est alors surjectif si et seulement si $\operatorname{rk} A = m$, c’est-à-dire si le rang est égal au nombre de lignes. En effet, $f$ est surjectif lorsque $\operatorname{Im} f = W$, et puisque $\operatorname{Im} f$ est un sous-espace de $W$, cela se produit seulement si $\dim \operatorname{Im} f = \dim W$. Pour $f(x, y, z) = (x + y + z,\ x - y)$, le rang est $2$, donc $f$ est **surjectif** sur $\mathbb{R}^2$.
:::

::::teorema{#immagine-di-vettori-indipendenti titolo="Applications injectives et familles libres"}
Soit $f : V \to W$ linéaire et injective. Si $v_1, \dots, v_k$ est linéairement indépendant, alors $f(v_1), \dots, f(v_k)$ est aussi linéairement indépendant. En particulier, une application injective envoie une base de $V$ à une base de $\operatorname{Im} f$, et donc $\dim \operatorname{Im} f = \dim V$.

:::dimostrazione
Soit $a_1 f(v_1) + \dots + a_k f(v_k) = 0_W$. Par linéarité $f(a_1 v_1 + \dots + a_k v_k) = 0_W$, donc $a_1 v_1 + \dots + a_k v_k \in \ker f = \{0_V\}$. Puisque les vecteurs $v_i$ sont indépendants, $a_1 = \dots = a_k = 0$.
:::
::::

:::attenzione
Sans injection, l’indépendance n’est *pas* préservée. La projection $f(x, y) = (x, 0)$ envoie les vecteurs indépendants $(1, 0)$ et $(1, 1)$ au même vecteur $(1, 0)$, en accord avec le fait que $\ker f$ est l’axe $y$.
:::

## Le théorème du rang

::::teorema{#teorema-della-dimensione titolo="Théorème du rang"}
Soit $V$ fini-dimensionnel et soit $f : V \to W$ linéaire. Alors
$$
\dim V = \dim \ker f + \dim \operatorname{Im} f .
$$
Le théorème est aussi appelé théorème de la dimension ; le nom rang-dimension du noyau vient du fait que $\dim \ker f$ est appelé la dimension du noyau de $f$. Une fois l’une des deux dimensions calculée, l’autre suit sans autre calcul. Si $A \in M_{m,n}(\mathbb{R})$ est une matrice associée à $f$, on obtient $\dim \ker f = n - \operatorname{rk} A$, qui est le nombre de paramètres libres du système $Ax = 0$.

:::dimostrazione
Soit $(u_1, \dots, u_k)$ une base de $\ker f$, avec $k = 0$ si le noyau est zéro, et l’étendre à une base de $(u_1, \dots, u_k, v_1, \dots, v_r)$ de $V$, de sorte que $\dim V = k + r$. Il suffit de prouver que $f(v_1), \dots, f(v_r)$ constitue une base de $\operatorname{Im} f$. Les images des vecteurs d’une base engendrent $\operatorname{Im} f$ et $f(u_i) = 0_W$, donc $f(v_1), \dots, f(v_r)$ engendre $\operatorname{Im} f$. Pour l’indépendance, laissez $b_1 f(v_1) + \dots + b_r f(v_r) = 0_W$. Puis $b_1 v_1 + \dots + b_r v_r \in \ker f$, il existe donc $a_1, \dots, a_k$ avec
$$
b_1 v_1 + \dots + b_r v_r = a_1 u_1 + \dots + a_k u_k .
$$
Puisque $u_1, \dots, u_k, v_1, \dots, v_r$ est indépendant, tous les coefficients sont nuls, en particulier $b_1 = \dots = b_r = 0$. Par conséquent, $\dim \operatorname{Im} f = r = \dim V - \dim \ker f$.
:::
::::

:::richiamo{titolo="Compléter une famille libre en une base"}
Si $\dim V = n$ et $u_1, \dots, u_k \in V$ sont linéairement indépendants, avec $k < n$, il existe alors $v_1, \dots, v_{n-k} \in V$ de telle sorte que $(u_1, \dots, u_k, v_1, \dots, v_{n-k})$ est une base de $V$.
:::

:::teorema{#conseguenze-del-teorema-della-dimensione titolo="Conséquences du théorème du rang"}
Soit $f : V \to W$ linéaire, avec $\dim V = n$ et $\dim W = m$, et soit $A$ une matrice associée à elle.

- $f$ est injective si et seulement si $\operatorname{rk} A = n$ ; si $n > m$, $f$ **n’est pas injective**.
- $f$ est surjectif si et seulement si $\operatorname{rk} A = m$ ; si $n < m$, $f$ **n’est pas surjectif**.
- Si $n = m$, $f$ est injective si et seulement si elle est surjective, et cela se produit si et seulement si $\det A \neq 0$.

Par le théorème, $\dim \ker f = 0$ est équivalent à $\dim \operatorname{Im} f = n$, c’est-à-dire à $\operatorname{rk} A = n$ ; puisque $\operatorname{rk} A \leq m$, c’est impossible si $n > m$. Le second fait suite au critère de surjectivité et à l’inégalité $\operatorname{rk} A \leq n$. La troisième combine les deux premières, puisque pour une matrice carrée le rang est maximal si et seulement si le déterminant est non nul. Aucune application linéaire $\mathbb{R}^3 \to \mathbb{R}^2$ n’est injective et aucune application linéaire $\mathbb{R}^2 \to \mathbb{R}^3$ n’est surjective.
:::

:::esempio{titolo="La dérivée sur polynômes de degré au plus trois"}
Soit $D : \mathbb{R}_3[x] \to \mathbb{R}_3[x]$, $D(p) = p'$. Le noyau est constitué des polynômes constants, donc $\dim \ker D = 1$. L’image est $\mathbb{R}_2[x]$, puisque chaque polynôme de degré au plus deux est la dérivée d’un polynôme de degré au plus trois, donc $\dim \operatorname{Im} D = 3$. La somme $1 + 3 = 4$ est $\dim \mathbb{R}_3[x]$, comme le théorème le prévoit. L’endomorphisme $D$ **n’est pas injective** et, en accord avec la troisième conséquence, il n’est pas non plus surjectif.
:::

## Isomorphismes

:::definizione{#isomorfismo titolo="Isomorphisme"}
Une application linéaire bijective $f : V \to W$ est appelée **isomorphisme**, et deux espaces entre lesquels existe un isomorphisme sont appelés **isomorphe**. La fonction réciproque $f^{-1} : W \to V$ est de nouveau linéaire. En effet, si $w_1 = f(v_1)$ et $w_2 = f(v_2)$, la linéarité de $f$ donne $f(\alpha v_1 + \beta v_2) = \alpha w_1 + \beta w_2$, donc
$$
f^{-1}(\alpha w_1 + \beta w_2) = \alpha v_1 + \beta v_2 = \alpha f^{-1}(w_1) + \beta f^{-1}(w_2) .
$$
Un isomorphisme envoie des bases à des bases et des sous-espaces à des sous-espaces de même dimension, donc deux espaces isomorphiques sont étudiés avec les mêmes calculs.
:::

::::teorema{#isomorfismo-e-dimensione titolo="Espaces et dimensions isomorphes"}
Soit les $V$ et $W$ être finis. Alors $V$ et $W$ sont isomorphes si et *seulement* si $\dim V = \dim W$. La dimension est donc la seule information qui distingue deux espaces vectoriels à dimensions finies.

:::dimostrazione
Si $f : V \to W$ est un isomorphisme, alors $\ker f = \{0_V\}$ et $\operatorname{Im} f = W$, donc par le **théorème du rang** $\dim V = 0 + \dim W$. À l’inverse, laissez $\dim V = \dim W = n$ et $(v_1, \dots, v_n)$ être une base de $V$ et $(w_1, \dots, w_n)$ une base de $W$. Par l’existence et le théorème unique il existe un $f$ linéaire avec $f(v_i) = w_i$ ; son image contient une base de $W$, donc $f$ est surjectif, et par les conséquences du théorème de nullité de rang il est également injecteur.
:::
::::

:::esempio{#isomorfismo-delle-coordinate titolo="Isomorphisme de coordonnées"}
Soit $\mathcal{B}$ une base de $V$, avec $\dim V = n$. La fonction $V \to \mathbb{R}^n$ qui attribue à $v$ la colonne de coordonnées $[v]_{\mathcal{B}}$ est l’application linéaire qui envoie la base $\mathcal{B}$ à la base canonique, et c’est un **isomorphisme**. Ainsi, $\mathbb{R}_2[x]$ est isomorphe à $\mathbb{R}^3$ et $M_2(\mathbb{R})$ est isomorphe à $\mathbb{R}^4$. On peut donc traiter les questions de liberté, de familles génératrices et de bases de polynômes ou de matrices à l’aide des coordonnées dans $\mathbb{R}^n$. Le polynôme $2 - x + 3x^2$ correspond à $(2, -1, 3)$, la matrice $\begin{pmatrix} 1 & 0 \\ 4 & -2 \end{pmatrix}$ correspond à $(1, 0, 4, -2)$.
:::

:::teorema{#isomorfismi-e-determinante titolo="Isomorphismes et déterminants"}
Soit $f : V \to W$ linéaire avec $\dim V = \dim W = n$ et soit $A$ une matrice associée à elle. $f$ est alors un isomorphisme si et seulement si $\det A \neq 0$. C’est la troisième conséquence du théorème de nullité de rang : pour l’injectivité et la surjectivité $f$, elles sont équivalentes à $\operatorname{rk} A = n$. Pour $f(x, y) = (x + y,\ x + 2y)$, le déterminant de la matrice est $1 \cdot 2 - 1 \cdot 1 = 1 \neq 0$, donc $f$ est un **isomorphisme** de $\mathbb{R}^2$.
:::

## Composition et produit matriciel

::::teorema{#composizione titolo="Matrice de la composition"}
Soient $f : U \to V$ et $g : V \to W$ linéaires et laissez $\mathcal{A}$, $\mathcal{B}$, $\mathcal{C}$ être des bases de $U$, $V$, $W$. $g \circ f : U \to W$ est linéaire et
$$
M^{\mathcal{A}}_{\mathcal{C}}(g \circ f) = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f) .
$$
La composition des applications linéaires correspond à **multiplier les matrices** dans l’ordre dans lequel la composition est écrite, de sorte que la matrice de l’application appliquée apparaît d’abord à droite. La définition du produit ligne par colonne est celle qui rend cette règle vraie.

:::dimostrazione
Pour $u_1, u_2 \in U$ et $\alpha, \beta \in \mathbb{R}$, la linéarité de $f$ et ensuite celle de $g$ donnent
$$
g(f(\alpha u_1 + \beta u_2)) = g(\alpha f(u_1) + \beta f(u_2)) = \alpha\, g(f(u_1)) + \beta\, g(f(u_2)) ,
$$
Donc $g \circ f$ est linéaire. Appliquer deux fois le théorème sur les coordonnées de l’image, pour chaque $u \in U$
$$
[g(f(u))]_{\mathcal{C}} = M^{\mathcal{B}}_{\mathcal{C}}(g)\, [f(u)]_{\mathcal{B}} = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f)\, [u]_{\mathcal{A}} .
$$
Si $u$ est le vecteur $j$-ème de $\mathcal{A}$, la colonne $[u]_{\mathcal{A}}$ est le vecteur $j$-ème de la base canonique, de sorte que la colonne $j$-ème de $M^{\mathcal{A}}_{\mathcal{C}}(g \circ f)$ coïncide avec la colonne $j$-ème du produit.
:::
::::

:::esempio{titolo="Composition dans les deux ordres"}
Soit $f(x, y) = (x + y,\ y)$ et $g(x, y) = (2x,\ x - y)$. Les matrices relatives à la base canonique donnent
$$
\begin{aligned}
M(g \circ f) &=
\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
=
\begin{pmatrix} 2 & 2 \\ 1 & 0 \end{pmatrix} , \\[8pt]
M(f \circ g) &=
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}
=
\begin{pmatrix} 3 & -1 \\ 1 & -1 \end{pmatrix} ,
\end{aligned}
$$
qui est $(g \circ f)(x, y) = (2x + 2y,\ x)$ et $(f \circ g)(x, y) = (3x - y,\ x - y)$. Les deux compositions sont différentes, comme les deux produits matriciels, donc la composition des applications linéaires **n’est pas commutatif**.
:::

:::teorema{#matrice-dell-inversa titolo="Matrice de l’application réciproque"}
Soit $f : V \to W$ un isomorphisme et que $A = M^{\mathcal{B}}_{\mathcal{C}}(f)$. $A$ est alors inversible et
$$
M^{\mathcal{C}}_{\mathcal{B}}(f^{-1}) = A^{-1} .
$$
En effet $f^{-1} \circ f = \operatorname{id}_V$, et la matrice de l’identité avec la même base dans le domaine et dans le ensemble d’arrivée est la matrice identité ; par la formule de la matrice d’une composition $M^{\mathcal{C}}_{\mathcal{B}}(f^{-1})\, A = I_n$, et de la même manière $f \circ f^{-1} = \operatorname{id}_W$ donne $A\, M^{\mathcal{C}}_{\mathcal{B}}(f^{-1}) = I_n$. Pour $f(x, y) = (x + y,\ x + 2y)$ on obtient
$$
\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}^{-1}
=
\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} ,
\qquad
f^{-1}(x, y) = (2x - y,\ -x + y) .
$$
:::

## Changement de base et matrices semblables

:::definizione{#matrice-del-cambiamento-di-base titolo="Matrice de passage"}
Soient $\mathcal{B}$ et $\mathcal{B}'$ soient deux bases de $V$. La **matrice de changement de base** de $\mathcal{B}'$ à $\mathcal{B}$ est $P = M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V)$, la matrice de l’identité avec la base $\mathcal{B}'$ dans le domaine et la base $\mathcal{B}$ dans le ensemble d’arrivée. Ses colonnes sont les coordonnées par rapport à $\mathcal{B}$ des vecteurs de $\mathcal{B}'$, et par le théorème sur les coordonnées de l’image
$$
[v]_{\mathcal{B}} = P\, [v]_{\mathcal{B}'} ,
$$
$P$ transforme donc les coordonnées par rapport à la nouvelle base en coordonnées par rapport à l’ancienne base. La matrice $P$ est inversible, avec $M^{\mathcal{B}}_{\mathcal{B}'}(\operatorname{id}_V)$ inverse. Dans $\mathbb{R}^n$, avec $\mathcal{B}$ la base canonique, les colonnes de $P$ sont les vecteurs de $\mathcal{B}'$.
:::

::::teorema{#formula-del-cambiamento-di-base titolo="Formule de changement de base"}
Soit $f : V \to W$ linéaire, que $\mathcal{B}, \mathcal{B}'$ soit des bases de $V$ et $\mathcal{C}, \mathcal{C}'$ de $W$. Poser $P = M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V)$ et $Q = M^{\mathcal{C}'}_{\mathcal{C}}(\operatorname{id}_W)$, nous avons
$$
M^{\mathcal{B}'}_{\mathcal{C}'}(f) = Q^{-1}\, M^{\mathcal{B}}_{\mathcal{C}}(f)\, P .
$$
Pour un endomorphisme, avec la même base dans le domaine et dans le ensemble d’arrivée, la formule devient
$$
M^{\mathcal{B}'}_{\mathcal{B}'}(f) = P^{-1}\, M^{\mathcal{B}}_{\mathcal{B}}(f)\, P .
$$
Dans les calculs $\mathcal{B}$ et $\mathcal{C}$ sont les bases standard, $P$ et $Q$ ont comme colonnes les vecteurs des nouvelles bases, et la formule donne la matrice de $f$ par rapport aux nouvelles bases avec deux produits et un inverse.

:::dimostrazione
Nous écrivons $f = \operatorname{id}_W \circ f \circ \operatorname{id}_V$, où $\operatorname{id}_V$ va de $V$ avec la base $\mathcal{B}'$ à $V$ avec la base $\mathcal{B}$, $f$ va de $V$ avec la base $\mathcal{B}$ à $W$ avec la base $\mathcal{C}$, et $\operatorname{id}_W$ va de $W$ avec la base $\mathcal{C}$ à $W$ avec la base $\mathcal{C}'$. Par la formule pour la **matrice d’une composition**
$$
M^{\mathcal{B}'}_{\mathcal{C}'}(f) = M^{\mathcal{C}}_{\mathcal{C}'}(\operatorname{id}_W)\, M^{\mathcal{B}}_{\mathcal{C}}(f)\, M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V) ,
$$
et par la formule de la matrice de l’application inverse $M^{\mathcal{C}}_{\mathcal{C}'}(\operatorname{id}_W) = \big( M^{\mathcal{C}'}_{\mathcal{C}}(\operatorname{id}_W) \big)^{-1} = Q^{-1}$.
:::
::::

:::richiamo{titolo="Matrice de la composition"}
Si $f : U \to V$ et $g : V \to W$ sont linéaires et $\mathcal{A}$, $\mathcal{B}$, $\mathcal{C}$ sont des bases de $U$, $V$, $W$, puis $M^{\mathcal{A}}_{\mathcal{C}}(g \circ f) = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f)$.
:::

:::esempio{titolo="Base dans laquelle la matrice est diagonale"}
Soit $f$ l’endomorphisme de $\mathbb{R}^2$ avec la matrice $A$ par rapport à la base canonique et que $\mathcal{B}' = \big( (1, 1), (2, 1) \big)$. Alors
$$
A =
\begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix} ,
\qquad
P =
\begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix} ,
\qquad
P^{-1} =
\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix} ,
$$
$$
P^{-1} A P =
\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix}
\begin{pmatrix} 2 & 6 \\ 2 & 3 \end{pmatrix}
=
\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} .
$$
Le résultat peut être lu à partir des vecteurs de la nouvelle base, puisque $f(1, 1) = (2, 2) = 2\,(1, 1)$ et $f(2, 1) = (6, 3) = 3\,(2, 1)$. En ce qui concerne $\mathcal{B}'$, la matrice est **diagonale**, et la recherche de bases de ce type est l’objet du sujet sur les valeurs propres et la diagonalisation.

::grafico{vettori="0,0,6,3;0,0,2,2;0,0,2,1;0,0,1,1" etichette="3.3,1.05,f(b₂);0.75,1.55,f(b₁);1.25,0.22,b₂;0.3,0.65,b₁" segmenti="0,0,3.4,3.4;0,0,6.6,3.3" xmin=-0.5 xmax=6.9 ymin=-0.5 ymax=3.7 uguale=1 titolo="Les vecteurs $b_1 = (1, 1)$ et $b_2 = (2, 1)$ et leurs images $f(b_1) = 2\,b_1$ et $f(b_2) = 3\,b_2$ : chacun reste sur sa propre droite à travers l’origine"}

:::

:::definizione{#matrici-simili titolo="Matrices semblables"}
Deux matrices $A, A' \in M_n(\mathbb{R})$ sont **similaire** s’il existe une matrice inversible $P \in M_n(\mathbb{R})$ telle que $A' = P^{-1} A P$. Par la formule du changement de base, les matrices associées au même endomorphisme par rapport à différentes bases sont semblables. Inversement, si $A' = P^{-1} A P$, les colonnes de $P$ forment une base de $\mathbb{R}^n$ pour laquelle l’endomorphisme $x \mapsto Ax$ a une matrice $A'$.
:::

::::teorema{#invarianti-per-similitudine titolo="Invariants de similitude"}
Si $A, A' \in M_n(\mathbb{R})$ est similaire, ils ont le même déterminant, la même trace et le même rang. Les trois quantités dépendent donc uniquement de l’endomorphisme et sont utilisées pour prouver que deux matrices **ne sont pas similaires**. Les matrices $\begin{pmatrix} 3 & 1 \\ 2 & 0 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ ont toutes deux une trace de $3$, mais les déterminants sont $-2$ et $2$, donc ils ne sont pas similaires.

:::dimostrazione
Soit $A' = P^{-1} A P$. Par **multiplicabilité du déterminant** $\det A' = \det P^{-1} \det A \det P = \det A$, puisque $\det P^{-1} \det P = \det I_n = 1$. Pour la trace, nous utilisons l’égalité $\operatorname{tr}(XY) = \operatorname{tr}(YX)$, valide pour $X, Y \in M_n(\mathbb{R})$ car les deux traces sont égales à $\sum_{i,j} x_{ij} y_{ji}$ ; avec $X = P^{-1}$ et $Y = AP$, nous obtenons $\operatorname{tr} A' = \operatorname{tr}(A P P^{-1}) = \operatorname{tr} A$. Enfin $A$ et $A'$ sont des matrices du même endomorphisme $f$, donc le rang des deux est $\dim \operatorname{Im} f$.
:::
::::

:::richiamo{titolo="Multiplicativité du déterminant"}
Si $A, B \in M_n(\mathbb{R})$, alors $\det(AB) = \det A \det B$.
:::

:::attenzione
L’égalité de déterminant, de trace et de rang ne suffit *pas* pour être similarité. Les matrices $I_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont un déterminant $1$, une trace $2$ et un rang $2$. Cependant, la seule matrice similaire à $I_2$ est $I_2$ elle-même, puisque $P^{-1} I_2 P = I_2$ pour chaque $P$ inversible ; donc les deux matrices **ne sont pas similaires**.
:::

## Applications linéaires dépendant d’un paramètre

:::osservazione{#applicazioni-con-parametro titolo="Étude selon les valeurs du paramètre"}
Lorsque la matrice $A_k$ de $f$ dépend d’un paramètre $k$, l’analyse est basée sur le rang de $A_k$.

- Si $A_k$ est carré, calculez $\det A_k$. Pour les valeurs de $k$ avec $\det A_k \neq 0$, l’application est un isomorphisme, avec $\ker f = \{0\}$ et $\operatorname{Im} f = W$.
- Pour chacune des valeurs qui font disparaître le déterminant, remplacez $k$ dans la matrice et calculez le rang, le noyau et l’image comme pour une matrice numérique.
- Si $A_k$ n’est pas carré, réduisez-le à la ligne échelonnée en conservant $k$ dans les calculs et identifiez les valeurs de $k$ pour lesquelles une ligne disparaît ; sinon, utilisez des mineurs et le théorème des mineurs bordés.

La question de savoir si un vecteur $w$ appartient à $\operatorname{Im} f$ est équivalente à la solvabilité du système $A_k x = w$, qui est analysé à l’aide du **Théorème de Rouché-Capelli** (voir le sujet sur les systèmes linéaires).
:::

:::esempio{titolo="Un endomorphisme avec un paramètre"}
Soit $f_k$ l’endomorphisme de $\mathbb{R}^3$ avec la matrice
$$
A_k =
\begin{pmatrix}
1 & 2 & 0 \\
2 & k & 1 \\
0 & 1 & 1
\end{pmatrix} ,
\qquad
\det A_k = 1 \cdot (k - 1) - 2 \cdot (2 - 0) = k - 5 .
$$
Pour $k \neq 5$, l’application est un **isomorphisme**. Pour $k = 5$, la réduction $R_2 \to R_2 - 2R_1$ donne la ligne $(0, 1, 1)$, égale au troisième, donc le rang est $2$. Le système réduit $x + 2y = 0$, $y + z = 0$ donne $\ker f_5 = \langle (2, -1, 1) \rangle$. L’image est engendrée par les deux premières colonnes, $\operatorname{Im} f_5 = \langle (1, 2, 0), (2, 5, 1) \rangle$, et le réglage égal à zéro du déterminant avec la colonne $(x, y, z)$ donne l’équation cartésienne $2x - y + z = 0$.
:::
