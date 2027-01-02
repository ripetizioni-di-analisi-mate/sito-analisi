---
titolo: "Produit scalaire, orthogonalité et théorème spectral"
sommario: "Utiliser le produit scalaire usuel pour calculer des normes et des angles. Construire des bases orthonormées à l’aide du procédé de Gram-Schmidt et des projections orthogonales. Étudier les matrices orthogonales et diagonaliser les matrices symétriques en base orthonormée."
---

## Produit scalaire usuel et norme

:::definizione{#prodotto-scalare-standard titolo="Produit scalaire usuel"}
Pour $u = (u_1, \dots, u_n)$ et $v = (v_1, \dots, v_n)$ dans $\mathbb{R}^n$, le **produit scalaire usuel** de $u$ et $v$ est le nombre réel
$$
\langle u, v \rangle = u_1 v_1 + u_2 v_2 + \dots + u_n v_n ,
$$
également indiqué par $u \cdot v$. En écrivant les vecteurs en colonnes, on obtient $\langle u, v \rangle = u^T v$, c’est-à-dire le produit de la ligne $u^T$ par la colonne $v$. C’est la forme utilisée pour les calculs matriciels. Pour $u = (1, 2, -1)$ et $v = (3, 0, 1)$, on obtient $\langle u, v \rangle = 3 + 0 - 1 = 2$. Dans $\mathbb{R}^2$ et dans $\mathbb{R}^3$ la définition coïncide avec le produit scalaire des vecteurs géométriques, pour lequel nous nous référons au sujet des vecteurs dans le plan et dans l’espace.
:::

:::teorema{#proprieta-prodotto-scalare titolo="Propriétés du produit scalaire"}
Pour chaque $u, v, w \in \mathbb{R}^n$ et chaque $\alpha, \beta \in \mathbb{R}$ la tenue suivante :

- **symétrie**: $\langle u, v \rangle = \langle v, u \rangle$;
- **bilinéarité** : $\langle \alpha u + \beta w, v \rangle = \alpha \langle u, v \rangle + \beta \langle w, v \rangle$, et de même dans le deuxième argument ;
- **définition positive** : $\langle v, v \rangle = v_1^2 + \dots + v_n^2 \geq 0$, avec égalité *seulement si* $v = 0$.

Les trois propriétés découlent directement de la définition, car le produit scalaire est une somme de produits de composants. La bilinéarité permet d’étendre les produits comme dans l’algèbre : par exemple $\langle u + v, u + v \rangle = \langle u, u \rangle + 2\langle u, v \rangle + \langle v, v \rangle$.
:::

:::osservazione{#prodotto-scalare-generale titolo="Produits scalaires sur un espace vectoriel"}
Sur n’importe quel espace vectoriel réel $V$, un **Produit scalaire** est toute fonction $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$ qui est symétrique, bilinéaire et positive définie. Un exemple sur $M_n(\mathbb{R})$ est $\langle A, B \rangle = \operatorname{tr}(A^T B)$, qui est la somme des produits des entrées dans la même position. Les définitions et les théorèmes de ce sujet n’utilisent que les trois propriétés, donc ils tiennent pour chaque produit scalaire ; dans les exercices d’examen le produit scalaire est presque toujours la norme sur $\mathbb{R}^n$.
:::

:::definizione{#norma titolo="Norme et distance"}
La **norme** de $v \in \mathbb{R}^n$ est le nombre
$$
\|v\| = \sqrt{\langle v, v \rangle} = \sqrt{v_1^2 + \dots + v_n^2} ,
$$
et la **distance** entre $u$ et $v$ est $d(u, v) = \|u - v\|$. Par définition positive, la norme est zéro *seulement* pour le vecteur nul ; à partir de la bilinéarité, il s’ensuit que $\|\alpha v\| = |\alpha|\, \|v\|$. Un vecteur de la norme $1$ est appelé un **vecteur unitaire** : si $v \neq 0$, le vecteur $\dfrac{v}{\|v\|}$ est un vecteur unitaire parallèle et pointant dans la même direction que $v$, et passant de $v$ à son vecteur unitaire est appelé *normalisation*. Pour $v = (1, 2, -1)$ on a $\|v\| = \sqrt{6}$, donc le vecteur unitaire est $\dfrac{1}{\sqrt{6}}\,(1, 2, -1)$.
:::

## Inégalité de Cauchy-Schwarz et angle entre deux vecteurs<span id="inégalités-et-angle-entre-les-vecteurs-de-cauchy-schwarz"></span>

::::teorema{#cauchy-schwarz titolo="Inégalité de Cauchy-Schwarz"}
Pour chaque $u, v \in \mathbb{R}^n$
$$
|\langle u, v \rangle| \leq \|u\|\, \|v\| ,
$$
et l’égalité est maintenue *si et seulement si* $u$ et $v$ sont linéairement dépendants. L’inégalité garantit que, pour les $u$ et $v$ non nul, le quotient $\dfrac{\langle u, v \rangle}{\|u\|\, \|v\|}$ se trouve dans $[-1, 1]$, et la définition de l’angle dans $\mathbb{R}^n$ est basée sur ce fait.

:::dimostrazione
Si $v = 0$ des deux côtés sont zéro et les vecteurs sont dépendants. Soit $v \neq 0$. Pour chaque $t \in \mathbb{R}$, la détermination positive et la bilinéarité donnent
$$
0 \leq \|u - t v\|^2 = \|v\|^2\, t^2 - 2 \langle u, v \rangle\, t + \|u\|^2 .
$$
La partie droite est un polynôme quadratique en $t$ avec un coefficient de tête positif qui ne prend pas de valeurs négatives, par conséquent son discriminant est inférieur ou égal à zéro :
$$
4 \langle u, v \rangle^2 - 4 \|u\|^2 \|v\|^2 \leq 0 ,
$$
c’est-à-dire, $\langle u, v \rangle^2 \leq \|u\|^2 \|v\|^2$, dont l’énoncé suit en prenant la racine carrée. Le discriminant est nul si et seulement si le polynôme a une racine $t_0$, c’est-à-dire si et seulement si $\|u - t_0 v\| = 0$ ; par définition positive, cela équivaut à $u = t_0 v$, c’est-à-dire à la dépendance linéaire de $u$ et $v$.
:::
::::

::::teorema{#disuguaglianza-triangolare titolo="Inégalité triangulaire"}
Pour chaque $u, v \in \mathbb{R}^n$ on a $\|u + v\| \leq \|u\| + \|v\|$. En termes de distances, $d(u, w) \leq d(u, v) + d(v, w)$ pour chaque $u, v, w$ : dans un triangle, chaque côté est inférieur ou égal à la somme des deux autres.

:::dimostrazione
Élargir avec la bilinéarité et appliquer l’**Inégalité de Cauchy-Schwarz** on obtient
$$
\|u + v\|^2 = \|u\|^2 + 2 \langle u, v \rangle + \|v\|^2 \leq \|u\|^2 + 2 \|u\|\,\|v\| + \|v\|^2 = \left( \|u\| + \|v\| \right)^2 ,
$$
et l’énoncé suivant en prenant la racine carrée, puisque les deux membres sont non négatifs.
:::
::::

:::definizione{#angolo-tra-vettori titolo="Angle entre deux vecteurs"}
Soit $u, v \in \mathbb{R}^n$ non nul. L’**angle** entre $u$ et $v$ est le $\theta \in [0, \pi]$ unique de telle sorte que
$$
\cos \theta = \frac{\langle u, v \rangle}{\|u\|\, \|v\|} .
$$
La définition est logique pour chaque $n$ grâce à l’inégalité de Cauchy-Schwarz, et en $\mathbb{R}^2$ et $\mathbb{R}^3$ elle donne l’angle géométrique. Le signe du produit scalaire donne le type d’angle : $\theta$ est aigu si $\langle u, v \rangle > 0$, droit si $\langle u, v \rangle = 0$, obtus si $\langle u, v \rangle < 0$. Pour $u = (3, 1)$ et $v = (1, 2)$, on obtient $\langle u, v \rangle = 5$, $\|u\| = \sqrt{10}$, $\|v\| = \sqrt{5}$, donc $\cos\theta = \dfrac{5}{\sqrt{50}} = \dfrac{1}{\sqrt{2}}$ et $\theta = \dfrac{\pi}{4}$.

::grafico{vettori="0,0,3,1;0,0,1,2" curve="0.9*cos(t),0.9*sin(t),0.3218,1.1071" etichette="1.05,0.75,θ;1.6,0.25,u;0.2,1.1,v" xmin=-0.6 xmax=3.6 ymin=-0.6 ymax=2.6 uguale=1 titolo="Les vecteurs $u = (3, 1)$ et $v = (1, 2)$ forment l’angle $\theta = \dfrac{\pi}{4}$, puisque $\cos\theta = \dfrac{1}{\sqrt{2}}$"}

:::

## Orthogonalité et bases orthonormées

:::definizione{#vettori-ortogonali titolo="Vecteurs orthogonaux"}
Deux vecteurs $u, v \in \mathbb{R}^n$ sont **orthogonale**, écrit $u \perp v$, si $\langle u, v \rangle = 0$. Un ensemble de vecteurs $\{ v_1, \dots, v_k \}$ est appelé **orthogonale** si ses vecteurs sont orthogonaux, et **orthonormé** si en plus chaque $v_i$ est un vecteur unitaire, c’est-à-dire si
$$
\langle v_i, v_j \rangle =
\begin{cases}
1 & \text{si } i = j \\[4pt]
0 & \text{si } i \neq j
\end{cases}
$$
Le vecteur nul est orthogonal pour chaque vecteur. Dans $\mathbb{R}^4$ les vecteurs $(1, 1, 2, -1)$ et $(2, 1, -1, 1)$ sont orthogonaux, parce que $2 + 1 - 2 - 1 = 0$.
:::

:::teorema{#teorema-di-pitagora titolo="Théorème de Pythagore"}
Si $u, v \in \mathbb{R}^n$ est orthogonal, alors $\|u + v\|^2 = \|u\|^2 + \|v\|^2$. Cela découle de l’expansion $\|u + v\|^2 = \|u\|^2 + 2\langle u, v \rangle + \|v\|^2$, dans laquelle le terme moyen est zéro par hypothèse. Par récurrence, la formule s’étend à n’importe quel nombre de vecteurs orthogonaux appariés. Le théorème sera utilisé pour prouver que la projection orthogonale atteint la distance minimale d’un sous-espace.
:::

::::teorema{#ortogonali-indipendenti titolo="Indépendance linéaire de vecteurs orthogonaux non nuls"}
Si $v_1, \dots, v_k \in \mathbb{R}^n$ est orthogonal non nul et par paire, alors il s’agit de **linéairement indépendant**. Par conséquent, un ensemble orthogonal de vecteurs non nuls $n$ de $\mathbb{R}^n$ est une base, sans besoin de calculer un rang ou un déterminant.

:::dimostrazione
Soit $\alpha_1 v_1 + \dots + \alpha_k v_k = 0$. Fixer un indice $j$ et prendre le produit scalaire avec $v_j$ ; par bilinéarité et puisque $\langle v_i, v_j \rangle = 0$ pour $i \neq j$, on obtient
$$
0 = \langle \alpha_1 v_1 + \dots + \alpha_k v_k, v_j \rangle = \alpha_j \langle v_j, v_j \rangle = \alpha_j \|v_j\|^2 .
$$
Comme $v_j \neq 0$, on a $\|v_j\|^2 > 0$, donc $\alpha_j = 0$. L’indice $j$ est arbitraire, donc tous les coefficients sont nuls et les vecteurs indépendants.
:::
::::

:::definizione{#base-ortonormale titolo="Base orthonormée"}
Une base d’un sous-espace $W \subseteq \mathbb{R}^n$ est appelée **orthogonale** si ses vecteurs sont orthogonaux, **orthonormé** s’ils sont en plus des vecteurs unitaires. La base canonique $e_1, \dots, e_n$ est orthonormale. D’une base orthogonale on obtient une base orthonormale en divisant chaque vecteur par sa norme : les vecteurs $(1, 1)$ et $(1, -1)$ sont orthogonaux, donc $\dfrac{1}{\sqrt{2}}\,(1, 1)$ et $\dfrac{1}{\sqrt{2}}\,(1, -1)$ forment une base orthonormale de $\mathbb{R}^2$. Les bases orthonormales sont celles dans lesquelles les coordonnées sont calculées avec un produit scalaire, comme indiqué par le théorème suivant.
:::

::::teorema{#coordinate-base-ortonormale titolo="Coordonnées dans une base orthonormée"}
Soit $\{ e_1, \dots, e_k \}$ une base orthonormale du sous-espace $W$. Puis pour chaque $w \in W$
$$
w = \langle w, e_1 \rangle\, e_1 + \dots + \langle w, e_k \rangle\, e_k ,
$$
c’est-à-dire que la coordonnée $i$-th de $w$ est le produit scalaire $\langle w, e_i \rangle$. Si la base est seulement orthogonale, avec les vecteurs $w_1, \dots, w_k$, la coordonnée $i$-th est $\dfrac{\langle w, w_i \rangle}{\langle w_i, w_i \rangle}$. Dans les deux cas, on évite de résoudre un système linéaire.

:::dimostrazione
Puisque $\{ e_1, \dots, e_k \}$ est une base de $W$, il existe $\alpha_1, \dots, \alpha_k$ avec $w = \alpha_1 e_1 + \dots + \alpha_k e_k$. En prenant le produit scalaire avec $e_j$ et en utilisant $\langle e_i, e_j \rangle = 0$ pour $i \neq j$ et $\langle e_j, e_j \rangle = 1$, on obtient $\langle w, e_j \rangle = \alpha_j$. Pour une base orthogonale, le même calcul donne $\langle w, w_j \rangle = \alpha_j \langle w_j, w_j \rangle$, à partir de laquelle la deuxième formule suit.
:::
::::

:::esempio{titolo="Coordonnées dans une base orthonormée du plan"}
En ce qui concerne la base orthonormale $e_1 = \dfrac{1}{\sqrt{2}}\,(1, 1)$, $e_2 = \dfrac{1}{\sqrt{2}}\,(1, -1)$, le vecteur $v = (3, 1)$ a des coordonnées
$$
\langle v, e_1 \rangle = \frac{4}{\sqrt{2}} = 2\sqrt{2},
\qquad
\langle v, e_2 \rangle = \frac{2}{\sqrt{2}} = \sqrt{2} .
$$
La vérification confirme le résultat : $2\sqrt{2}\, e_1 + \sqrt{2}\, e_2 = (2, 2) + (1, -1) = (3, 1)$.
:::

## Projection orthogonale

:::definizione{#proiezione-su-un-vettore titolo="Projection orthogonale sur un vecteur"}
Soit $u, v \in \mathbb{R}^n$ avec $u \neq 0$. La **projection orthogonale** de $v$ sur $u$ est le vecteur
$$
\operatorname{pr}_u(v) = \frac{\langle v, u \rangle}{\langle u, u \rangle}\, u .
$$
C’est le multiple unique de $u$ de telle sorte que la différence $v - \operatorname{pr}_u(v)$ est orthogonale à $u$ : en effet $\langle v - t u, u \rangle = \langle v, u \rangle - t \langle u, u \rangle$ disparaît seulement pour $t = \dfrac{\langle v, u \rangle}{\langle u, u \rangle}$. Ainsi, $v$ est écrit comme la somme d’un vecteur parallèle à $u$ et d’un orthogonal à $u$. Pour $u = (2, 1)$ et $v = (3, 4)$, on a $\langle v, u \rangle = 10$ et $\langle u, u \rangle = 5$, donc $\operatorname{pr}_u(v) = 2u = (4, 2)$ et $v - \operatorname{pr}_u(v) = (-1, 2)$, qui est orthogonale à $u$.

::grafico{vettori="0,0,2,1;0,0,3,4;0,0,4,2;4,2,3,4,v − p" etichette="1.2,0.1,u;1.1,2.2,v;3,1,p" segmenti="-1,-0.5,5,2.5" xmin=-1 xmax=5 ymin=-0.8 ymax=4.5 uguale=1 titolo="Projection $p = \operatorname{pr}_u(v) = (4, 2)$ de $v = (3, 4)$ sur la droite engendrée par $u = (2, 1)$ (en pointillés). La différence $v - p = (-1, 2)$ est orthogonale à cette droite"}

:::

::::teorema{#proiezione-su-sottospazio titolo="Projection orthogonale sur un sous-espace"}
Soit $W \subseteq \mathbb{R}^n$ un sous-espace avec base orthogonale $\{ w_1, \dots, w_k \}$ et laissez $v \in \mathbb{R}^n$. Le vecteur
$$
P_W(v) = \frac{\langle v, w_1 \rangle}{\langle w_1, w_1 \rangle}\, w_1 + \dots + \frac{\langle v, w_k \rangle}{\langle w_k, w_k \rangle}\, w_k
$$
appartient à $W$, et la différence $v - P_W(v)$ est orthogonale à *chaque* vecteur de $W$. De plus, $P_W(v)$ est le vecteur unique de $W$ avec cette propriété, et il est appelé la **projection orthogonale** de $v$ sur $W$. La formule est la somme des projections de $v$ sur les vecteurs de base, et elle ne tient *que* pour une base orthogonale ; si la base de $W$ n’est pas orthogonale, elle est faite orthogonale avec le processus Gram-Schmidt.

:::dimostrazione
Le vecteur $P_W(v)$ est une combinaison linéaire de $w_1, \dots, w_k$, donc il appartient à $W$. Pour chaque indice $j$, puisque $\langle w_i, w_j \rangle = 0$ pour $i \neq j$, on a
$$
\langle P_W(v), w_j \rangle = \frac{\langle v, w_j \rangle}{\langle w_j, w_j \rangle}\, \langle w_j, w_j \rangle = \langle v, w_j \rangle ,
$$
donc $\langle v - P_W(v), w_j \rangle = 0$. Chaque vecteur de $W$ est une combinaison linéaire de $w_j$, donc par bilinéarité $v - P_W(v)$ est orthogonale à tous les $W$. Pour unicité, laissez $p, p' \in W$ avec $v - p$ et $v - p'$ à la fois orthogonale à $W$. $p - p' = (v - p') - (v - p)$ est orthogonale à $W$ et appartient à $W$, donc il est orthogonal à lui-même : $\|p - p'\|^2 = 0$, c’est-à-dire $p = p'$.
:::
::::

::::teorema{#distanza-da-sottospazio titolo="Distance à un sous-espace"}
Soit $W \subseteq \mathbb{R}^n$ un sous-espace et laissez $v \in \mathbb{R}^n$. Pour chaque $w \in W$
$$
\|v - P_W(v)\| \leq \|v - w\| ,
$$
avec égalité *seulement si* $w = P_W(v)$. La projection orthogonale est donc le point de $W$ **le plus proche** à $v$, et la **distance** de $v$ de $W$ est $d(v, W) = \|v - P_W(v)\|$.

:::dimostrazione
Pour chaque $w \in W$ on écrit $v - w = \left( v - P_W(v) \right) + \left( P_W(v) - w \right)$. Le premier terme de la somme est orthogonal à $W$ et le second appartient à $W$, donc les deux terme de la sommes sont orthogonaux et par le **Théorème de Pythagore**
$$
\|v - w\|^2 = \|v - P_W(v)\|^2 + \|P_W(v) - w\|^2 \geq \|v - P_W(v)\|^2 ,
$$
avec égalité si et seulement si $\|P_W(v) - w\| = 0$, c’est-à-dire $w = P_W(v)$.
:::
::::

:::esempio{titolo="Projection sur un plan dans l’espace"}
Soit $W = \langle (1, 0, 1), (1, 1, -1) \rangle$ et laisser $v = (2, 3, 2)$. Les deux vecteurs générateurs sont orthogonaux, puisque $1 + 0 - 1 = 0$, donc la formule s’applique directement :
$$
P_W(v) = \frac{4}{2}\,(1, 0, 1) + \frac{3}{3}\,(1, 1, -1) = (3, 1, 1) .
$$
La différence entre $v - P_W(v) = (-1, 2, 1)$ et les deux vecteurs générateurs est orthogonale, comme le prédit le théorème, et la distance de $v$ de $W$ est de $\|(-1, 2, 1)\| = \sqrt{6}$.
:::

::::teorema{#matrice-di-proiezione titolo="Matrice d’une projection orthogonale"}
Soit $W \subseteq \mathbb{R}^n$ un sous-espace avec une base orthonormale $\{ q_1, \dots, q_k \}$, et que $Q$ soit la matrice $n \times k$ avec des colonnes $q_1, \dots, q_k$. Écriture de vecteurs comme colonnes, nous avons
$$
P_W(v) = Q Q^T v \qquad \text{pour tout } v \in \mathbb{R}^n ,
$$
la projection orthogonale sur $W$ est l’application linéaire dont la matrice dans la base canonique est $P = Q Q^T$. La matrice $P$ est symétrique et satisfait $P^2 = P$. Ses seules valeurs propres possibles sont $1$ et $0$. L’espace propre pour $1$ est $W$, l’espace propre pour $0$ est composé des vecteurs orthogonaux à $W$, et $P$ est diagonalisable. Pour une droite $W = \langle u \rangle$, la formule devient $P = \dfrac{u\, u^T}{u^T u}$. Si $W$ est le sous-espace des vecteurs orthogonaux à un vecteur $n \neq 0$, donné par l’équation $\langle n, x \rangle = 0$, nous obtenons la projection en soustrayant de $v$ sa projection sur $n$. Ainsi
$$
P = I_n - \frac{n\, n^T}{n^T n} .
$$

:::dimostrazione
Les entrées de $Q^T v$ sont les produits scalaires $\langle q_1, v \rangle, \dots, \langle q_k, v \rangle$, donc
$$
Q Q^T v = \langle v, q_1 \rangle\, q_1 + \dots + \langle v, q_k \rangle\, q_k ,
$$
qui est la formule de projection sur $W$ en base orthonormale, où $\langle q_i, q_i \rangle = 1$. La matrice $P$ est symétrique parce que $(Q Q^T)^T = Q Q^T$. Les colonnes de $Q$ sont orthonormales, donc $Q^T Q = I_k$ et $P^2 = Q\,(Q^T Q)\,Q^T = Q Q^T = P$. Si $w \in W$, sa projection sur $W$ est $w$ elle-même, donc $P w = w$. Si $v$ est orthogonal à $W$, alors $Q^T v = 0$ et $P v = 0$. Chaque vecteur peut être écrit sous la forme de $v = P_W(v) + \bigl( v - P_W(v) \bigr)$, la somme d’un vecteur dans $W$ et d’un vecteur orthogonal à $W$. Ainsi, les vecteurs propres pour $1$ et $0$ engendre $\mathbb{R}^n$, et $P$ est diagonalisable. Pour la dernière formule, le vecteur $v - \operatorname{pr}_n(v)$ est orthogonal à $n$ et appartient donc à $W$. La différence entre $v$ et ce vecteur est $\operatorname{pr}_n(v)$, qui est orthogonale à $W$. Par unicité de la projection,
$$
P_W(v) = v - \frac{\langle v, n \rangle}{\langle n, n \rangle}\, n = \left( I_n - \frac{n\, n^T}{n^T n} \right) v .
$$
:::
::::

:::esempio{titolo="Matrice de la projection sur un plan"}
Soit $W$ le plan de $\mathbb{R}^3$ avec l’équation $x + y - 2z = 0$. Son vecteur normal $n = (1, 1, -2)$ satisfait $n^T n = 6$. Alors
$$
P = I_3 - \frac{1}{6}
\begin{pmatrix} 1 & 1 & -2 \\ 1 & 1 & -2 \\ -2 & -2 & 4 \end{pmatrix}
= \frac{1}{6}
\begin{pmatrix} 5 & -1 & 2 \\ -1 & 5 & 2 \\ 2 & 2 & 2 \end{pmatrix} .
$$
L’espace propre pour $1$ est $W = \langle (1, -1, 0), (2, 0, 1) \rangle$, et l’espace propre pour $0$ est $\langle (1, 1, -2) \rangle$. Prendre ces trois vecteurs comme colonnes donne une matrice qui diagonalise $P$.
$$
M = \begin{pmatrix} 1 & 2 & 1 \\ -1 & 0 & 1 \\ 0 & 1 & -2 \end{pmatrix} , \qquad
M^{-1} P\, M = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix} .
$$
:::

## Le procédé de Gram-Schmidt

::::teorema{#gram-schmidt titolo="Procédé de Gram-Schmidt"}
Soit $v_1, \dots, v_k \in \mathbb{R}^n$ linéairement indépendant. Les vecteurs définis par
$$
\begin{aligned}
u_1 &= v_1 \\[6pt]
u_2 &= v_2 - \frac{\langle v_2, u_1 \rangle}{\langle u_1, u_1 \rangle}\, u_1 \\[6pt]
u_3 &= v_3 - \frac{\langle v_3, u_1 \rangle}{\langle u_1, u_1 \rangle}\, u_1 - \frac{\langle v_3, u_2 \rangle}{\langle u_2, u_2 \rangle}\, u_2
\end{aligned}
$$
et ainsi de suite, soustrayant de chaque $v_j$ ses projections sur le $u_i$ déjà construit, sont non nul, deux à deux orthogonaux, et pour chaque $j$ on a $\langle u_1, \dots, u_j \rangle = \langle v_1, \dots, v_j \rangle$. La division de chaque $u_j$ par sa norme permet d’obtenir une **base orthonormale** de $\langle v_1, \dots, v_k \rangle$. Le processus est utilisé pour construire des bases orthonormales d’un sous-espace donné, pour calculer des projections orthogonales et, en diagonalisation orthogonale, pour faire une base d’un orthonormé espace propre.

:::dimostrazione
Nous procédons par récurrence sur $j$. Pour $j = 1$, on a $u_1 = v_1 \neq 0$. Supposons que $u_1, \dots, u_{j-1}$ soit non nulle, deux à deux orthogonaux et qu’il s’étende sur $W_{j-1} = \langle v_1, \dots, v_{j-1} \rangle$. La somme soustraite de $v_j$ est la projection orthogonale $P_{W_{j-1}}(v_j)$, donc $u_j = v_j - P_{W_{j-1}}(v_j)$ est orthogonale à $W_{j-1}$ par le **théorème sur projection orthogonale sur un sous-espace**, et en particulier à $u_1, \dots, u_{j-1}$. Le vecteur $u_j$ n’est pas zéro, car sinon $v_j = P_{W_{j-1}}(v_j)$ appartiendra à $W_{j-1}$, en contradiction avec l’indépendance de $v_1, \dots, v_j$. Enfin, $u_j$ est une combinaison de $v_j$ et de vecteurs de $W_{j-1}$, et inversement $v_j = u_j + P_{W_{j-1}}(v_j)$, donc les deux ensembles $\{ u_1, \dots, u_j \}$ et $\{ v_1, \dots, v_j \}$ engendrent le même sous-espace.
:::
::::

:::esempio{titolo="Procédé de Gram-Schmidt dans le plan et dans l’espace"}
Dans $\mathbb{R}^2$, avec $v_1 = (3, 1)$ et $v_2 = (2, 4)$, on a $\langle v_2, v_1 \rangle = 10$ et $\langle v_1, v_1 \rangle = 10$, donc $u_2 = (2, 4) - (3, 1) = (-1, 3)$. Dans $\mathbb{R}^3$, on obtient avec $v_1 = (1, 1, 0)$ et $v_2 = (1, 0, 1)$,
$$
u_2 = (1, 0, 1) - \frac{1}{2}\,(1, 1, 0) = \left( \frac{1}{2}, -\frac{1}{2}, 1 \right) ,
$$
et la base orthonormale de $\langle v_1, v_2 \rangle$ est composée de $\dfrac{1}{\sqrt{2}}\,(1, 1, 0)$ et $\dfrac{1}{\sqrt{6}}\,(1, -1, 2)$.

::grafico{vettori="0,0,3,1,v₁;0,0,2,4,v₂;0,0,-1,3,u₂" segmenti="3,1,2,4" xmin=-1.8 xmax=3.8 ymin=-0.6 ymax=4.4 uguale=1 titolo="Gram-Schmidt dans $\mathbb{R}^2$ : de $v_2 = (2, 4)$ on enlève sa projection sur $v_1$, qui est $v_1$ lui-même, et $u_2 = (-1, 3)$ reste, orthogonale à $v_1$"}

:::

:::osservazione{#gram-schmidt-nei-calcoli titolo="Gram-Schmidt dans les calculs"}
Les projections ne changent pas si un vecteur $u_i$ est remplacé par un multiple non nul, car le vecteur $\dfrac{\langle v, u_i \rangle}{\langle u_i, u_i \rangle}\, u_i$ reste le même. Ainsi, à chaque étape, on peut multiplier $u_i$ par un nombre qui efface les dénominateurs : dans l’exemple de $\mathbb{R}^3$, on utilise $u_2 = (1, -1, 2)$ au lieu de $\left( \dfrac{1}{2}, -\dfrac{1}{2}, 1 \right)$. La normalisation est effectuée à la fin, une fois pour toutes. Si $u_j = 0$ est obtenu pendant le processus, le vecteur $v_j$ est une combinaison linéaire des précédents, et le processus appliqué aux vecteurs dépendants détecte ainsi la dépendance.
:::

## Complément orthogonal

:::definizione{#complemento-ortogonale titolo="Complément orthogonal"}
Soit $W \subseteq \mathbb{R}^n$ un sous-espace. Le **complément orthogonal** de $W$ est le jeu
$$
W^\perp = \{ v \in \mathbb{R}^n : \langle v, w \rangle = 0 \ \text{ pour tout } w \in W \} .
$$
C’est un sous-espace de $\mathbb{R}^n$, par la bilinéarité du produit scalaire. Si $W = \langle w_1, \dots, w_k \rangle$, un vecteur est orthogonal pour tous les $W$ si et seulement s’il est orthogonal pour les vecteurs générateurs, $W^\perp$ est donc l’ensemble de solution du système homogène $\langle v, w_1 \rangle = 0, \dots, \langle v, w_k \rangle = 0$, dont la matrice de coefficient est la matrice avec les vecteurs générateurs comme lignes. Pour $W = \langle (1, 1, 0) \rangle$ dans $\mathbb{R}^3$, on a $W^\perp = \{ x + y = 0 \} = \langle (1, -1, 0), (0, 0, 1) \rangle$.
:::

::::teorema{#dimensione-complemento titolo="Dimension du complément orthogonal"}
Soit $W \subseteq \mathbb{R}^n$ un sous-espace. Alors

- $\dim W^\perp = n - \dim W$;
- $\mathbb{R}^n = W \oplus W^\perp$, c’est-à-dire que chaque $v \in \mathbb{R}^n$ peut être écrit uniquement sous la forme de $v = w + w'$ avec $w \in W$ et $w' \in W^\perp$, et que le composant de $W$ est $w = P_W(v)$ ;
- $(W^\perp)^\perp = W$.

La deuxième propriété donne deux façons équivalentes de calculer une projection : $P_W(v)$ directement, ou $P_W(v) = v - P_{W^\perp}(v)$, ce qui est pratique lorsque $W^\perp$ a une dimension plus petite. Pour un plan dans $\mathbb{R}^3$, par exemple, $W^\perp$ est la droite engendrée par un vecteur normal $n$ et $P_W(v) = v - \operatorname{pr}_n(v)$.

:::dimostrazione
Soit $\{ w_1, \dots, w_k \}$ une base de $W$ et que $A$ soit la matrice $k \times n$ qui a les vecteurs $w_1, \dots, w_k$ comme lignes. Puisque $W^\perp$ est la solution du système homogène $Ax = 0$ et $\operatorname{rk} A = k$, le nombre de paramètres libres est $n - k$, donc $\dim W^\perp = n - \dim W$. Pour chaque $v$, le théorème de projection orthogonale donne $v = P_W(v) + \left( v - P_W(v) \right)$ avec le premier terme de la somme en $W$ et le second en $W^\perp$ ; en outre $W \cap W^\perp = \{ 0 \}$, parce qu’un orthogonal vecteur à lui-même est zéro. Donc la somme est directe. Enfin, chaque vecteur de $W$ est orthogonal pour tous les vecteurs de $W^\perp$, donc $W \subseteq (W^\perp)^\perp$ ; par la première propriété appliquée deux fois $\dim (W^\perp)^\perp = n - (n - k) = k = \dim W$, et un sous-espace contenu dans une autre de la même dimension coïncide avec lui.
:::
::::

:::richiamo{titolo="Solutions d’un système homogène"}
Si $A \in M_{k,n}(\mathbb{R})$, la solution du système $Ax = 0$ est un sous-espace de $\mathbb{R}^n$ de dimension $n - \operatorname{rk} A$.
:::

:::osservazione{#complemento-forma-cartesiana titolo="Orthogonal d’un sous-espace donné par des équations cartésiennes"}
Si $W$ est donné sous forme cartésienne, c’est-à-dire comme l’ensemble de solutions de $Ax = 0$, chaque équation indique que $x$ est orthogonale à une ligne de $A$. $W$ est donc le complément orthogonal du sous-espace couvert par les lignes de $A$ et, par la propriété $(W^\perp)^\perp = W$,
$$
W^\perp = \langle \text{lignes de } A \rangle ,
$$
de la dimension $\operatorname{rk} A$. Les deux conversions de forme paramétrique à cartésienne et vice versa deviennent ainsi un calcul de compléments : le plan $W = \{ x + y - z = 0 \}$ de $\mathbb{R}^3$ a un complément $W^\perp = \langle (1, 1, -1) \rangle$ et le vecteur $(1, 1, -1)$ est le vecteur normal du plan.

::grafico{f="x/2;-2*x" vettori="0,0,2,1;0,0,-1,2,n" etichette="1.3,0.2,w;2.3,1.55,W;-0.7,2.7,W⊥" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Dans $\mathbb{R}^2$, le complément orthogonal de la droite $W = \langle (2, 1) \rangle$ est la droite $W^\perp = \langle (-1, 2) \rangle$, avec l’équation $2x + y = 0$"}

:::

:::definizione{#minimi-quadrati titolo="Solution au sens des moindres carrés"}
Soit $A \in M_{m,n}(\mathbb{R})$ et $b \in \mathbb{R}^m$. Lorsque le système $Ax = b$ n’a pas de solution, nous cherchons un vecteur $x$ pour lequel $Ax$ est aussi proche que possible de $b$. Un vecteur $\hat{x} \in \mathbb{R}^n$ est une **solution pour les moindres carrés** du système si
$$
\|A\hat{x} - b\| \leq \|Ax - b\| \qquad \text{pour tout } x \in \mathbb{R}^n .
$$
Le nom vient du fait que $\|Ax - b\|^2$ est la somme des carrés des différences entre les deux côtés des équations $m$. Si le système est compatible, ses solutions au sens des moindres carrés sont exactement ses solutions, puisque celles-ci donnent des résidus nuls.
:::

::::teorema{#equazioni-normali titolo="Équations normales"}
Soit $A \in M_{m,n}(\mathbb{R})$ et $b \in \mathbb{R}^m$, et soit $W$ le sous-espace de $\mathbb{R}^m$ engendré par les colonnes de $A$. Un vecteur $\hat{x}$ est une solution de moindres carrés de $Ax = b$ si et seulement s’il résout le système d’**équations normales**
$$
A^T A\, \hat{x} = A^T b ,
$$
Ce qui est toujours compatible. Chaque solution satisfait $A\hat{x} = P_W(b)$. Si les colonnes de $A$ sont linéairement indépendantes, alors $A^T A$ est inversible et la solution unique est
$$
\hat{x} = (A^T A)^{-1} A^T b .
$$
Ce théorème nous permet d’adapter un modèle aux données expérimentales. Les composantes de $x$ sont les coefficients de modèle inconnus, et chaque mesure fournit une équation. Il y a généralement plus de mesures que de coefficients.

:::dimostrazione
Les vecteurs $Ax$, comme $x \in \mathbb{R}^n$ varie, sont précisément les combinaisons linéaires des colonnes de $A$, c’est-à-dire les vecteurs de $W$. Par le théorème sur **distance d’un sous-espace**, le vecteur unique dans $W$ le plus proche de $b$ est $P_W(b)$. $\hat{x}$ est donc une solution de moindres carrés si et seulement si $A\hat{x} = P_W(b)$. Un tel vecteur $\hat{x}$ existe parce que $P_W(b) \in W$. Par le théorème de projection, l’égalité $A\hat{x} = P_W(b)$ signifie que $b - A\hat{x}$ est orthogonale à $W$, ou équivalent à chaque colonne de $A$. Les produits scalaires des colonnes de $A$ avec $b - A\hat{x}$ sont les composants de $A^T (b - A\hat{x})$, donc cette condition est $A^T (b - A\hat{x}) = 0$ ou $A^T A\, \hat{x} = A^T b$. Supposons maintenant que les colonnes de $A$ soient linéairement indépendantes et que $A^T A\, x = 0$. Ensuite $\|Ax\|^2 = x^T A^T A\, x = 0$, donc $Ax = 0$ et, par indépendance linéaire des colonnes, $x = 0$. Le système homogène $A^T A\, x = 0$ n’a que la solution zéro, de sorte que la matrice carrée $A^T A$ est inversible.
:::
::::

:::richiamo{titolo="Distance à un sous-espace"}
Si $W \subseteq \mathbb{R}^n$ est un sous-espace et $v \in \mathbb{R}^n$, alors $\|v - P_W(v)\| \leq \|v - w\|$ pour chaque $w \in W$, avec égalité seulement si $w = P_W(v)$.
:::

:::esempio{titolo="Droite des moindres carrés"}
Nous recherchons la droite $y = c_0 + c_1 t$ qui correspond le mieux aux points $(0, 1)$, $(1, 2)$ et $(2, 4)$. Exiger qu’il passe par les trois points donne un système incompatible dans les inconnues $c_0$ et $c_1$.
$$
\begin{cases}
c_0 = 1 \\
c_0 + c_1 = 2 \\
c_0 + 2c_1 = 4
\end{cases}
\qquad
A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix} , \quad
b = \begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix} .
$$
Nous calculons $A^T A = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}$ et $A^T b = \begin{pmatrix} 7 \\ 10 \end{pmatrix}$, donc les équations normales sont
$$
\begin{cases}
3c_0 + 3c_1 = 7 \\
3c_0 + 5c_1 = 10
\end{cases}
$$
La soustraction de la première équation de la seconde donne $2c_1 = 3$, donc $c_1 = \dfrac{3}{2}$ et $c_0 = \dfrac{7}{3} - \dfrac{3}{2} = \dfrac{5}{6}$. La droite des moindres carrés est $y = \dfrac{5}{6} + \dfrac{3}{2}\, t$. Le vecteur résiduel $A\hat{x} - b = \left( -\dfrac{1}{6}, \dfrac{1}{3}, -\dfrac{1}{6} \right)$ est orthogonal pour les deux colonnes de $A$, comme le prédit le théorème.

::grafico{f="5/6+3*x/2" xmin=-0.5 xmax=2.8 ymin=-0.5 ymax=5.2 punti="0,1,pieno;1,2,pieno;2,4,pieno" titolo="La droite $y = \dfrac{5}{6} + \dfrac{3}{2}\, t$ minimise la somme des distances verticales carrées des trois points $(0, 1)$, $(1, 2)$ et $(2, 4)$"}

:::

## Matrices orthogonales

:::definizione{#matrice-ortogonale titolo="Matrice orthogonale"}
Une matrice $Q \in M_n(\mathbb{R})$ est appelée **orthogonale** si
$$
Q^T Q = I_n ,
$$
c’est-à-dire, si $Q$ est inversible avec $Q^{-1} = Q^T$. L’entrée en position $(i, j)$ de $Q^T Q$ est le produit scalaire entre la colonne $i$ et la colonne $j$ de $Q$, par conséquent la condition est équivalente à dire que le **colonnes** de $Q$ forment une base orthonormale de $\mathbb{R}^n$ ; depuis aussi $Q Q^T = I_n$, il en va de même pour les lignes. La vérification de l’orthogonalité ne nécessite donc que des produits scalaires entre colonnes, et l’inverse est obtenu par transposition.
:::

::::teorema{#proprieta-matrici-ortogonali titolo="Propriétés des matrices orthogonales"}
Soit $Q \in M_n(\mathbb{R})$ orthogonale. Alors :

- $\langle Qu, Qv \rangle = \langle u, v \rangle$ pour chaque $u, v \in \mathbb{R}^n$, donc $Q$ préserve les normes, les distances et les angles ;
- $\det Q = 1$ ou $\det Q = -1$ ;
- chaque valeur propre réelle de $Q$ est $1$ ou $-1$ ;
- le produit de deux matrices orthogonales et l’inverse d’une matrice orthogonale sont orthogonales.

Les matrices orthogonales sont les matrices de changement de base entre les bases orthonormales et décrivent les transformations rigides qui fixent l’origine : rotations, si $\det Q = 1$, et compositions de rotations avec réflexion, si $\det Q = -1$.

:::dimostrazione
Pour la première propriété, $\langle Qu, Qv \rangle = (Qu)^T (Qv) = u^T Q^T Q\, v = u^T v = \langle u, v \rangle$. Pour la seconde, par **multiplicabilité du déterminant** et $\det Q^T = \det Q$, il s’ensuit que $(\det Q)^2 = \det(Q^T Q) = \det I_n = 1$. Pour le troisième, si $Qv = \lambda v$ avec $v \neq 0$, la première propriété donne $\|v\| = \|Qv\| = |\lambda|\, \|v\|$, donc $|\lambda| = 1$. Pour le quatrième, si $Q$ et $R$ sont orthogonaux, alors $(QR)^T (QR) = R^T Q^T Q R = R^T R = I_n$, et $(Q^{-1})^T Q^{-1} = Q Q^T = I_n$.
:::
::::

:::richiamo{titolo="Multiplicativité du déterminant"}
Si $A, B \in M_n(\mathbb{R})$, alors $\det(AB) = \det A \cdot \det B$.
:::

:::esempio{titolo="Rotations et symétries du plan"}
Les matrices orthogonales de l’ordre $2$ sont, comme $\theta \in [0, 2\pi)$ varie,
$$
R_\theta =
\begin{pmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{pmatrix},
\qquad
S_\theta =
\begin{pmatrix}
\cos\theta & \sin\theta \\
\sin\theta & -\cos\theta
\end{pmatrix} .
$$
La matrice $R_\theta$ a un déterminant $1$ et est la **rotation** par l’angle $\theta$ à propos de l’origine ; la matrice $S_\theta$ a un déterminant $-1$ et est la **réflexion** à travers la droite à travers l’origine qui forme l’angle $\dfrac{\theta}{2}$ avec l’axe $x$. Les colonnes de $R_\theta$ sont les images des vecteurs $e_1$ et $e_2$ de la base canonique, et elles restent deux vecteurs d’unité orthogonale.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,1,0,e₁;0,0,0,1,e₂;0,0,0.866,0.5;0,0,-0.5,0.866,Re₂" etichette="0.9,0.55,Re₁" xmin=-1.4 xmax=1.5 ymin=-1.3 ymax=1.4 uguale=1 titolo="La rotation $R_\theta$ avec $\theta = \dfrac{\pi}{6}$ prend la base canonique à la base orthonormale formée par les colonnes $\left( \dfrac{\sqrt{3}}{2}, \dfrac{1}{2} \right)$ et $\left( -\dfrac{1}{2}, \dfrac{\sqrt{3}}{2} \right)$"}

:::

## Le théorème spectral

::::teorema{#matrici-simmetriche titolo="Valeurs propres et vecteurs propres d’une matrice symétrique"}
Soit $A \in M_n(\mathbb{R})$ symétrique, c’est-à-dire $A^T = A$. Alors :

- $\langle Au, v \rangle = \langle u, Av \rangle$ pour chaque $u, v \in \mathbb{R}^n$ ;
- toutes les racines du polynôme caractéristique $p_A(\lambda)$ sont **réel** ;
- les vecteurs propres associés à des valeurs propres distinctes sont **orthogonale**.

La deuxième propriété assure que le polynôme caractéristique d’une matrice symétrique tient toujours compte de facteurs linéaires réels ; la troisième dit que les espaces propres sont deux à deux orthogonaux.

:::dimostrazione
Pour la première propriété, $\langle Au, v \rangle = (Au)^T v = u^T A^T v = u^T A v = \langle u, Av \rangle$. Pour la seconde, laissez $\lambda \in \mathbb{C}$ être une racine de $p_A$ et laissez $z \in \mathbb{C}^n$ être non nul avec $Az = \lambda z$. En prenant des conjugués, puisque $A$ est réel, on a $A \bar{z} = \bar{\lambda} \bar{z}$. Calcul du nombre $\bar{z}^T A z$ de deux façons on obtient
$$
\lambda\, \bar{z}^T z = \bar{z}^T A z = (A^T \bar{z})^T z = (A \bar{z})^T z = \bar{\lambda}\, \bar{z}^T z ,
$$
et puisque $\bar{z}^T z = |z_1|^2 + \dots + |z_n|^2 > 0$, on obtient $\lambda = \bar{\lambda}$, c’est-à-dire $\lambda \in \mathbb{R}$. Pour le troisième, laissez $Au = \lambda u$ et $Av = \mu v$ avec $\lambda \neq \mu$. Par la première propriété
$$
\lambda \langle u, v \rangle = \langle Au, v \rangle = \langle u, Av \rangle = \mu \langle u, v \rangle ,
$$
donc $(\lambda - \mu) \langle u, v \rangle = 0$ et, puisque $\lambda \neq \mu$, on a $\langle u, v \rangle = 0$.
:::
::::

::::teorema{#teorema-spettrale titolo="Théorème spectral réel"}
Soit $A \in M_n(\mathbb{R})$. Les conditions suivantes sont équivalentes :

- $A$ est symétrique ;
- il existe une base orthonormale de $\mathbb{R}^n$ constituée de vecteurs propres de $A$ ;
- il existe une matrice orthogonale $P$ telle que $P^T A P = D$ soit diagonale.

En particulier **chaque matrice symétrique réelle est diagonalisable**, et la matrice diagonale peut être choisie orthogonale, de sorte que $P^{-1} = P^T$. Pour une matrice symétrique, il n’est donc pas nécessaire de comparer les multiplicités algébriques et géométriques : la diagonalizabilité est garantie dès le début, et le travail consiste à construire $P$.

:::dimostrazione
La deuxième et la troisième conditions sont équivalentes, car les colonnes de $P$ sont les vecteurs propres de la base et une matrice est orthogonale si et seulement si ses colonnes sont orthonormales. Si le troisième tient, alors $A = P D P^T$ et $A^T = P D^T P^T = P D P^T = A$, donc $A$ est symétrique.

Il reste à prouver qu’une matrice symétrique satisfait la troisième condition, et nous procédons par récurrence sur $n$ ; pour $n = 1$, il n’y a rien à prouver. Soit $n \geq 2$. Par le théorème sur matrices symétriques, $A$ a une valeur propre réelle $\lambda_1$ ; que $q_1$ soit un vecteur propre de la norme $1$. Étendre $q_1$ à une base orthonormale $q_1, \dots, q_n$ de $\mathbb{R}^n$, par exemple avec le processus Gram-Schmidt, et laisser $Q$ être la matrice orthogonale avec ces colonnes. La matrice $B = Q^T A Q$ est symétrique, et sa première colonne est $Q^T A q_1 = \lambda_1 Q^T q_1 = \lambda_1 e_1$ ; par symétrie, la première ligne est également $(\lambda_1, 0, \dots, 0)$, donc
$$
Q^T A Q =
\begin{pmatrix}
\lambda_1 & 0 \\
0 & A_1
\end{pmatrix}
$$
avec $A_1 \in M_{n-1}(\mathbb{R})$ symétrique. Par l’hypothèse de récurrence, il existe un $P_1$ orthogonal de l’ordre $n - 1$ avec une diagonale $P_1^T A_1 P_1 = D_1$. La matrice $P = Q \begin{pmatrix} 1 & 0 \\ 0 & P_1 \end{pmatrix}$ est orthogonale, comme produit de matrices orthogonales, et $P^T A P = \begin{pmatrix} \lambda_1 & 0 \\ 0 & D_1 \end{pmatrix}$ est diagonale.
:::
::::

:::osservazione{#autospazi-ortogonali titolo="Conséquences pour les espaces propres"}
Pour une matrice symétrique $A$ avec des valeurs propres distinctes $\lambda_1, \dots, \lambda_r$, le théorème spectral et la troisième propriété des matrices symétriques donnent
$$
\mathbb{R}^n = V_{\lambda_1} \oplus \dots \oplus V_{\lambda_r},
\qquad
V_{\lambda_i} \perp V_{\lambda_j} \ \text{ pour } i \neq j ,
$$
et $m_a(\lambda_i) = m_g(\lambda_i)$ pour chaque $i$. Lorsqu’il y a deux valeurs propres distinctes, chaque espace propre est le complément orthogonal de l’autre : $V_{\lambda_2} = V_{\lambda_1}^\perp$. Il suffit donc de calculer le petit espace propre et d’obtenir l’autre comme complément orthogonal, sans un second système. Pour la matrice $\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$, avec les valeurs propres $4$ et $1$, on obtient $V_4 = \langle (1, 1, 1) \rangle$ et donc $V_1 = \{ x + y + z = 0 \}$.
:::

:::osservazione{#interpretazione-geometrica-spettrale titolo="Interprétation géométrique"}
Une matrice symétrique agit sur $\mathbb{R}^n$ comme une échelle par le facteur $\lambda_i$ le long de chacune des directions orthogonales appariées de la base des vecteurs propres. Dans $\mathbb{R}^2$, si $A$ est inversible, c’est-à-dire si aucune valeur propre n’est zéro, le cercle unitaire est transformé en une ellipse dont les axes se trouvent le long des vecteurs propres et dont les demi-axes sont égaux aux valeurs absolues des valeurs propres. Pour $A = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$, les valeurs propres sont $4$, avec vecteur propre $(1, 1)$ et $2$, avec vecteur propre $(1, -1)$.

::grafico{curve="cos(t),sin(t),0,6.29;3*cos(t)+sin(t),cos(t)+3*sin(t),0,6.29" vettori="0,0,2.828,2.828,Ae₁;0,0,1.414,-1.414" etichette="0.15,-1.55,Ae₂" xmin=-3.8 xmax=3.8 ymin=-3.5 ymax=3.5 uguale=1 titolo="La matrice $A$ avec les lignes $(3, 1)$ et $(1, 3)$ transforme le cercle de l’unité en une ellipse avec les demi-axes $4$ et $2$ le long des vecteurs propres orthogonaux $e_1 = \dfrac{1}{\sqrt{2}}\,(1, 1)$ et $e_2 = \dfrac{1}{\sqrt{2}}\,(1, -1)$"}

:::

## Diagonalisation orthogonale

:::osservazione{#metodo-diagonalizzazione-ortogonale titolo="La méthode de diagonalisation orthogonale"}
Avec un $A \in M_n(\mathbb{R})$ symétrique, la matrice orthogonale $P$ et la matrice diagonale $D$ avec $P^T A P = D$ sont construites comme suit.

- Calculer les valeurs propres comme racines de $p_A(\lambda) = \det(A - \lambda I)$, qui par le théorème spectral sont toutes réelles.
- Pour chaque valeur propre calculer une base de l’espace propre $V_\lambda$, en résolvant le système homogène $(A - \lambda I) x = 0$.
- Si $\dim V_\lambda \geq 2$, faites la base de $V_\lambda$ orthogonale avec le **Procédé de Gram-Schmidt** ; les vecteurs propres de différents espaces propres sont déjà orthogonales.
- Normaliser tous les vecteurs et les organiser comme colonnes de $P$ ; sur la diagonale de $D$ écrire les valeurs propres dans le même ordre que les colonnes.

Puisque $P$ est orthogonale, la vérification $P^T A P = D$ n’exige pas de calcul inverse, et comme vérification, elle suffit pour vérifier $A p = \lambda p$ dans chaque colonne.
:::

:::esempio{titolo="Une matrice de l’ordre 2"}
Soit $A = \begin{pmatrix} 2 & 2 \\ 2 & 5 \end{pmatrix}$. Le polynôme caractéristique est $\lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6)$, donc les valeurs propres sont $1$ et $6$. Le système $(A - I)x = 0$ se réduit à l’équation $x + 2y = 0$ et donne $V_1 = \langle (2, -1) \rangle$ ; le système $(A - 6I)x = 0$ se réduit à $2x - y = 0$ et donne $V_6 = \langle (1, 2) \rangle$. Les deux vecteurs propres sont orthogonaux, comme prévu. Après normalisation,
$$
P = \frac{1}{\sqrt{5}}
\begin{pmatrix}
2 & 1 \\
-1 & 2
\end{pmatrix},
\qquad
P^T A P =
\begin{pmatrix}
1 & 0 \\
0 & 6
\end{pmatrix} .
$$
:::

:::esempio{titolo="Une matrice d’ordre 3 ayant une valeur propre double"}
Soit $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$. Le polynôme caractéristique est $p_A(\lambda) = -(\lambda - 1)^2 (\lambda - 4)$. L’espace propre $V_4$ est engendré par $(1, 1, 1)$, et $V_1$ est le plan $x + y + z = 0$, avec la base $(1, -1, 0)$, $(1, 0, -1)$. Ces deux vecteurs ne sont *pas* orthogonaux, donc le processus Gram-Schmidt est appliqué dans $V_1$ :
$$
(1, 0, -1) - \frac{1}{2}\,(1, -1, 0) = \left( \frac{1}{2}, \frac{1}{2}, -1 \right) ,
$$
qui est remplacé par le multiple $(1, 1, -2)$. Normalisation obtenue
$$
P =
\begin{pmatrix}
\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\[10pt]
-\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\[10pt]
0 & -\dfrac{2}{\sqrt{6}} & \dfrac{1}{\sqrt{3}}
\end{pmatrix},
\qquad
P^T A P =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 4
\end{pmatrix} .
$$
:::

:::attenzione
Une matrice avec des colonnes orthogonales mais *non* normalisées n’est pas orthogonale. Dans l’exemple de l’ordre $2$, la matrice $M = \begin{pmatrix} 2 & 1 \\ -1 & 2 \end{pmatrix}$ a des colonnes orthogonales, mais $M^T M = 5 I_2$, donc $M^T \neq M^{-1}$ et $M^T A M = \begin{pmatrix} 5 & 0 \\ 0 & 30 \end{pmatrix}$ n’est pas la matrice des valeurs propres. La normalisation est l’étape qui fait que $P^T$ est égal à $P^{-1}$.
:::

:::osservazione{#decomposizione-spettrale titolo="Décomposition spectrale et définition d’une matrice symétrique"}
Si $e_1, \dots, e_n$ est les colonnes de $P$, avec $A e_i = \lambda_i e_i$, l’égalité $A = P D P^T$ peut être écrite comme
$$
A = \lambda_1\, e_1 e_1^T + \dots + \lambda_n\, e_n e_n^T ,
$$
où $e_i e_i^T$ est la matrice de la projection orthogonale sur la droite $\langle e_i \rangle$. La formule permet de reconstruire une matrice symétrique à partir de ses valeurs propres et de ses vecteurs propres. Avec le changement des variables $y = P^T x$ on obtient aussi
$$
x^T A x = \lambda_1 y_1^2 + \dots + \lambda_n y_n^2 ,
$$
donc $x^T A x > 0$ pour chaque $x \neq 0$ si et seulement si toutes les valeurs propres sont positives. La classification des points critiques avec la matrice hessienne et la réduction à la forme canonique sont basées sur ce fait ; pour ce dernier, nous nous référons au sujet des coniques et des quadriques.
:::

## Formes bilinéaires et formes quadratiques

Un produit scalaire est un cas particulier de forme bilinéaire symétrique. Les formes quadratiques associées décrivent les termes du degré deux dans les équations de coniques et de quadriques.

:::definizione{#forma-bilineare titolo="Formes bilinéaires et leurs matrices"}
Une **forme bilinéaire** sur $\mathbb{R}^n$ est une fonction $\varphi : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$ linéaire dans chacun de ses deux arguments. Cela signifie que
$$
\begin{gathered}
\varphi(\alpha u + \beta w, v) = \alpha\, \varphi(u, v) + \beta\, \varphi(w, v) , \\[6pt]
\varphi(u, \alpha v + \beta w) = \alpha\, \varphi(u, v) + \beta\, \varphi(u, w) .
\end{gathered}
$$
La forme est **symétrique** si $\varphi(u, v) = \varphi(v, u)$ pour tous les $u, v$. La **matrice associée** avec $\varphi$ dans la base canonique $\{ e_1, \dots, e_n \}$ est la matrice $A$ avec les entrées $a_{ij} = \varphi(e_i, e_j)$. L’extension des $x = x_1 e_1 + \dots + x_n e_n$ et $y = y_1 e_1 + \dots + y_n e_n$ par bilinéarité donne
$$
\varphi(x, y) = \sum_{i, j = 1}^{n} a_{ij}\, x_i\, y_j = x^T A\, y ,
$$
Ainsi la matrice détermine la forme, et la forme est symétrique *si et seulement si* $A$ est symétrique. Le produit scalaire usuel est la forme bilinéaire symétrique avec la matrice $I_n$. La forme $\varphi(x, y) = x_1 y_1 + 2 x_1 y_2 + 2 x_2 y_1 - 3 x_2 y_2$ sur $\mathbb{R}^2$ a une matrice $\begin{pmatrix} 1 & 2 \\ 2 & -3 \end{pmatrix}$ et est symétrique.
:::

::::teorema{#cambio-di-base-forma-bilineare titolo="Changement de base pour une forme bilinéaire"}
Soit $\varphi$ une forme bilinéaire sur $\mathbb{R}^n$ avec la matrice $A$ dans la base canonique, et que $\mathcal{B} = \{ v_1, \dots, v_n \}$ soit une autre base. La matrice de $\varphi$ dans $\mathcal{B}$, à savoir la matrice avec les entrées $\varphi(v_i, v_j)$, est
$$
A' = P^T A\, P ,
$$
où $P$ est la matrice inverse avec les colonnes $v_1, \dots, v_n$. Deux matrices sont ainsi liées à **Congruent**. Pour une application linéaire, le changement de base donne $P^{-1} A\, P$. Les deux règles s’accordent lorsque $P$ est orthogonale, puisque lors $P^T = P^{-1}$. C’est pourquoi la matrice orthogonale $P$ fournie par le théorème spectral diagonale une matrice symétrique à la fois comme application linéaire et comme forme bilinéaire.

:::dimostrazione
Si $x'$ et $y'$ sont les colonnes de coordonnées de deux vecteurs dans $\mathcal{B}$, leurs coordonnées dans la base canonique sont $x = P x'$ et $y = P y'$. La substitution donne
$$
\varphi(x, y) = (P x')^T A\, (P y') = x'^T \left( P^T A\, P \right) y' ,
$$
donc la matrice de la forme dans $\mathcal{B}$ est $P^T A\, P$. La prise de $x' = e_i$ et $y' = e_j$ donne $x = v_i$ et $y = v_j$, donc l’entrée $(i, j)$ de $P^T A\, P$ est $\varphi(v_i, v_j)$.
:::
::::

:::definizione{#forma-quadratica titolo="Forme quadratique"}
La **forme quadratique** associé à une forme bilinéaire symétrique $\varphi$ avec la matrice $A$ est la fonction
$$
q(x) = \varphi(x, x) = x^T A\, x = \sum_{i = 1}^{n} a_{ii}\, x_i^2 + 2 \sum_{i < j} a_{ij}\, x_i\, x_j .
$$
C’est un polynôme homogène de degré deux dans les composants de $x$. Inversement, chaque polynôme homogène de degré 2 est une forme quadratique. Pour écrire sa matrice symétrique, placez les coefficients des termes carrés sur la diagonale et *moitié* le coefficient de chaque terme croisé dans les entrées hors-diagone correspondantes. Par exemple,
$$
q(x, y) = 2x^2 + 6xy + y^2 \qquad \text{a une matrice} \qquad A = \begin{pmatrix} 2 & 3 \\ 3 & 1 \end{pmatrix} .
$$
Nous pouvons récupérer la forme bilinéaire à partir de la forme quadratique en utilisant $\varphi(x, y) = \dfrac{1}{2} \bigl( q(x + y) - q(x) - q(y) \bigr)$. Les termes du degré 2 dans l’équation d’un conique ou d’une forme quadratique une forme quadratique. Cette observation sous-tend la classification présentée dans le chapitre sur les coniques et les quadriques.
:::

:::definizione{#segno-forma-quadratica titolo="Étude du signe d’une forme quadratique"}
Nous classons une forme quadratique $q$ sur $\mathbb{R}^n$ et sa matrice symétrique $A$ selon les signes des valeurs de la forme.

- **Définitivement positif** si $q(x) > 0$ pour chaque $x \neq 0$.
- **Moyennes positives** si $q(x) \geq 0$ pour chaque $x$.
- **Définissez négativement** si $q(x) < 0$ pour chaque $x \neq 0$.
- **Négatif semi-défini** si $q(x) \leq 0$ pour chaque $x$.
- **Indéfini** si la forme prend des valeurs positives et négatives.

Une forme bilinéaire symétrique est un **Produit scalaire** *si et seulement si* sa forme quadratique est positive. Sur $\mathbb{R}^2$, la forme $x^2 + y^2$ est positive et définie. La forme $x^2$ est positive semi-définie mais ne parvient pas à être positive définie parce qu’elle disparaît sur les vecteurs de la forme $(0, y)$. La forme $x^2 - y^2$ est indéfini.
:::

::::teorema{#segno-e-autovalori titolo="Signe d’une forme quadratique et valeurs propres"}
Soit $A$ une vraie matrice symétrique de l’ordre $n$ avec des valeurs propres $\lambda_1, \dots, \lambda_n$, et laissez $q(x) = x^T A\, x$. Les valeurs propres déterminent la définition de $q$.

- La forme est positive et définie *si et seulement si* toutes les valeurs propres sont positives.
- Il est positif semi-défini si et seulement si toutes les valeurs propres sont $\geq 0$.
- Il est défini négativement si et seulement si toutes les valeurs propres sont négatives, et négatif semi-défini si et seulement si elles sont toutes $\leq 0$.
- Il est indéfini si et seulement si $A$ a à la fois une valeur positive et une valeur propre négative.

On peut donc déterminer la précision à partir des racines du polynôme caractéristique sans calculer aucun vecteur propre. Pour une matrice de l’ordre $2$, considérez le déterminant, qui est le produit des deux valeurs propres. Si $\det A < 0$, les valeurs propres ont des signes opposés et la forme est indéfinie. Si $\det A > 0$, les valeurs propres ont le même signe. L’inégalité $a_{11}\, a_{22} > a_{12}^2 \geq 0$ montre que $a_{11}$ et $a_{22}$ ont le même signe que l’autre et donc que la trace $\lambda_1 + \lambda_2$. Ainsi, la forme est positive définie si $a_{11} > 0$ et négative définie si $a_{11} < 0$. En général, nous avons le **critère principal mineur**, que nous déclarons sans preuve. Soit $D_k$ le déterminant de la sous-matrix formée par les premières lignes $k$ et les premières colonnes $k$ de $A$. La matrice $A$ est positive et définie si et seulement si $D_1, \dots, D_n$ sont tous positifs. Il est défini négativement si et seulement si leurs signes alternent avec $D_1 < 0$, c’est-à-dire $D_1 < 0$, $D_2 > 0$, $D_3 < 0$ et ainsi de suite.

:::dimostrazione
Par le **Théorème spectral**, il y a une matrice orthogonale $P$ telle que $P^T A\, P = D$, où $D$ est la matrice diagonale des valeurs propres. La variation des variables $x = P y$ donne
$$
q(x) = y^T P^T A\, P\, y = \lambda_1 y_1^2 + \dots + \lambda_n y_n^2 ,
$$
et $x \neq 0$ si et seulement si $y \neq 0$ parce que $P$ est inversible. Si toutes les valeurs propres sont positives, la somme est positive pour chaque $y \neq 0$, donc $q$ est positive. Inversement, si une valeur propre $\lambda_i$ est $\leq 0$, alors le vecteur $x = P e_i$ est non nul et correspond à $y = e_i$. Par conséquent, $q(x) = \lambda_i \leq 0$ et $q$ ne sont pas positifs. Les autres cas suivent de la même façon en choisissant $y = e_i$ avec $\lambda_i$ du signe requis.
:::
::::

:::richiamo{titolo="Théorème spectral réel"}
Si $A$ est une vraie matrice symétrique, il y a une matrice orthogonale $P$ telle que $P^T A\, P$ est diagonale, avec les valeurs propres de $A$ sur sa diagonale.
:::

:::teorema{#segnatura titolo="Signature et loi d’inertie de Sylvester"}
Soit $q$ une forme quadratique sur $\mathbb{R}^n$ avec matrice symétrique $A$. Dans chaque base où la matrice de $q$ est diagonale, le nombre $p$ d’entrées diagonales positives, le nombre $r$ d’entrées négatives et le nombre de zéros sont les mêmes (**La loi d’inertie de Sylvester**). La paire $(p, r)$ est la **signature** de $q$, et $p + r = \operatorname{rk} A$. La diagonalisation orthogonale fournit une telle base. Ainsi, $p$ et $r$ comptent respectivement les valeurs propres positives et négatives de $A$, avec leurs multiplicités. Nous omettons la preuve. Deux formes quadratiques sur le même espace sont liées par un changement de base si et seulement si elles ont la même signature. Une forme est positive définie lorsque sa signature est $(n, 0)$, et indéfinie lorsque $p \geq 1$ et $r \geq 1$.
:::

:::esempio{titolo="Définition, signature et un produit scalaire non standard"}
La matrice de la forme $q(x, y, z) = x^2 + 2y^2 + 5z^2$ est diagonale avec les entrées $1$, $2$ et $5$. Comme les trois sont positifs, la forme est positive et est assortie de la signature $(3, 0)$. La forme bilinéaire associée
$$
\langle u, v \rangle_{A} = u_1 v_1 + 2 u_2 v_2 + 5 u_3 v_3
$$
est donc un produit scalaire non standard sur $\mathbb{R}^3$. En ce qui concerne ce produit scalaire, $(2, 1, 0)$ et $(1, -1, 0)$ sont orthogonales parce que $2 \cdot 1 + 2 \cdot 1 \cdot (-1) + 0 = 0$, alors que leur produit scalaire usuel est $1$. La forme $q(x, y) = 2x^2 + 6xy + y^2$ a une matrice $\begin{pmatrix} 2 & 3 \\ 3 & 1 \end{pmatrix}$ avec le déterminant $2 - 9 = -7 < 0$. Ainsi, les deux valeurs propres ont des signes opposés et la forme est **indéfinie**, avec la signature $(1, 1)$.
:::
