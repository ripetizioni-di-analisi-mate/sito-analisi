---
titolo: "Matrices et opérations matricielles"
sommario: "Reconnaître les différents types de matrices, effectuer des sommes et des produits ligne par colonne, transposer une matrice et calculer ses puissances. Échelonner une matrice et déterminer son inverse par la méthode de Gauss-Jordan."
---

## Matrices et notation

:::definizione{#matrice titolo="Matrice"}
Soient $m, n$ des entiers strictement positifs. De taille $m \times n$, une **matrice** à coefficients réels est un tableau de $mn$ nombres réels disposés sur $m$ lignes et $n$ colonnes.
$$
A =
\begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix} .
$$
Le nombre $a_{ij}$ est le **coefficient de position** $(i, j)$. Le premier indice désigne la ligne et le second la colonne. On écrit en abrégé $A = (a_{ij})$ et l’on note l’ensemble des matrices de taille $m \times n$ par $M_{m,n}(\mathbb{R})$. Deux matrices sont égales si elles ont les mêmes dimensions et les mêmes coefficients aux mêmes positions. Une égalité entre matrices de taille $m \times n$ équivaut donc à $mn$ égalités entre nombres. Une matrice permet de regrouper les coefficients d’un système linéaire, d’une application linéaire ou d’une forme quadratique. Les opérations matricielles traduisent les opérations sur ces objets.
:::

:::esempio
La matrice
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 4
\end{pmatrix}
\in M_{2,3}(\mathbb{R})
$$
possède deux lignes et trois colonnes. Son coefficient de position $(2, 3)$ est $a_{23} = 4$, tandis que $a_{12} = 2$ et $a_{21} = -1$. La deuxième ligne est la matrice de taille $1 \times 3$ donnée par $(-1 \ \ 3 \ \ 4)$.
:::

:::definizione{#matrice-quadrata titolo="Matrices carrées, vecteurs lignes et vecteurs colonnes"}
- Toute matrice telle que $m = n$ est dite **carrée** d’ordre $n$. On note l’ensemble des matrices carrées d’ordre $n$ par $M_n(\mathbb{R})$.
- Dans une matrice carrée, les entrées $a_{11}, a_{22}, \dots, a_{nn}$ forment la **diagonale principale**. Leur somme est la **trace**, $\operatorname{tr} A = a_{11} + a_{22} + \dots + a_{nn}$.
- Une matrice $1 \times n$ est un vecteur de ligne ; une matrice $m \times 1$ est un vecteur de colonne. Dans les calculs matriciels, les vecteurs de $\mathbb{R}^n$ sont écrits en colonnes.
- La matrice nulle $O$ a toutes les entrées égales à $0$.

Pour $A = \begin{pmatrix} 2 & 5 \\ -1 & 3 \end{pmatrix}$, la diagonale principale est $2$ et $3$, donc $\operatorname{tr} A = 5$.
:::

## Matrices carrées spéciales

:::definizione{#matrici-diagonali-e-triangolari titolo="Matrices diagonales, matrices triangulaires et matrice identité"}
Soit $A = (a_{ij}) \in M_n(\mathbb{R})$.

- $A$ est **triangulaire supérieur** si $a_{ij} = 0$ pour $i > j$, c’est-à-dire si les entrées sous la diagonale principale sont nulles.
- $A$ est triangulaire inférieure si $a_{ij} = 0$ pour $i < j$, c’est-à-dire si les entrées au-dessus de la diagonale principale sont nulles.
- $A$ est **diagonale** si $a_{ij} = 0$ pour $i \neq j$ ; on écrit $A = \operatorname{diag}(a_{11}, \dots, a_{nn})$.
- La matrice **matrice identité** $I_n$ est la matrice diagonale avec toutes les entrées diagonales égales à $1$.

Une matrice diagonale est triangulaire supérieure et inférieure. Le produit de deux matrices triangulaires supérieures du même ordre est triangulaire supérieure, et les mêmes tient pour les matrices diagonales. Les calculs deviennent plus simples pour ces classes : la réduction à la forme échelonnée de ligne produit des matrices triangulaires supérieures, et les puissances d’une matrice diagonale sont calculées entrée par entrée.
:::

:::esempio
$$
T =
\begin{pmatrix}
1 & 4 & -2 \\
0 & 3 & 5 \\
0 & 0 & 2
\end{pmatrix},
\qquad
D =
\begin{pmatrix}
2 & 0 & 0 \\
0 & -1 & 0 \\
0 & 0 & 0
\end{pmatrix},
\qquad
I_3 =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{pmatrix} .
$$
$T$ est triangulaire supérieure et $D = \operatorname{diag}(2, -1, 0)$ est diagonale. Une entrée de diagonale zéro est autorisée, puisque la définition n’impose des conditions *que* sur les entrées de la diagonale.
:::

:::definizione{#matrice-simmetrica titolo="Matrices symétriques et antisymétriques"}
Une matrice $A = (a_{ij}) \in M_n(\mathbb{R})$ est appelée

- **symétrique** si $a_{ij} = a_{ji}$ pour tous les $i, j$ ;
- **symétrie de l’oscillation** si $a_{ij} = -a_{ji}$ pour tous les $i, j$.

Dans une matrice symétrique, les entrées sont disposées comme des images miroirs par rapport à la diagonale principale. Dans une matrice symétrique, le choix $i = j$ donne $a_{ii} = -a_{ii}$, donc les entrées diagonales sont nulles. Les matrices symétriques décrivent les formes quadratiques et les coniques, et le théorème spectral garantit qu’elles sont toujours diagonalisables ; elles sont abordées dans les sujets sur le produit scalaire et sur les coniques.
:::

:::esempio
$$
S =
\begin{pmatrix}
1 & 2 & -3 \\
2 & 0 & 4 \\
-3 & 4 & 5
\end{pmatrix},
\qquad
K =
\begin{pmatrix}
0 & 1 & -2 \\
-1 & 0 & 3 \\
2 & -3 & 0
\end{pmatrix} .
$$
$S$ est symétrique, puisque $s_{12} = s_{21} = 2$, $s_{13} = s_{31} = -3$ et $s_{23} = s_{32} = 4$. $K$ est symétrique par un biais de bascule, car il a une diagonale zéro et les entrées en position miroir sont négatives les unes des autres.
:::

## Addition et multiplication par un scalaire

:::definizione{#somma-e-prodotto-per-scalare titolo="Addition et multiplication par un scalaire"}
Soient $A = (a_{ij})$ et $B = (b_{ij})$ dans $M_{m,n}(\mathbb{R})$ et laissez $k \in \mathbb{R}$. **Ajout** et **multiplication scalaire** sont effectués par entrée :
$$
A + B = (a_{ij} + b_{ij}),
\qquad
kA = (k\, a_{ij}) .
$$
La somme n’est définie qu’entre matrices ayant les mêmes dimensions. On définit $-A = (-1)A$ et $A - B = A + (-B)$. Une expression comme $2A - 3B$ est appelée **combinaison linéaire** de $A$ et $B$.
:::

:::esempio
Avec
$$
A =
\begin{pmatrix}
1 & -2 \\
0 & 3
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
4 & 1 \\
2 & -1
\end{pmatrix}
$$
on obtient
$$
A + B =
\begin{pmatrix}
5 & -1 \\
2 & 2
\end{pmatrix},
\qquad
2A - B =
\begin{pmatrix}
2 - 4 & -4 - 1 \\
0 - 2 & 6 + 1
\end{pmatrix}
=
\begin{pmatrix}
-2 & -5 \\
-2 & 7
\end{pmatrix} .
$$
:::

:::teorema{#proprieta-operazioni-lineari titolo="Propriétés de l’addition et de la multiplication par un scalaire"}
Pour tous les $A, B, C \in M_{m,n}(\mathbb{R})$ et tous les $h, k \in \mathbb{R}$ :

- $(A + B) + C = A + (B + C)$ et $A + B = B + A$ ;
- $A + O = A$ et $A + (-A) = O$ ;
- $k(A + B) = kA + kB$ et $(h + k)A = hA + kA$ ;
- $h(kA) = (hk)A$ et $1A = A$.

Chaque bien, inscrit par écrit, est la propriété correspondante des nombres réels, donc il en découle. Ces règles permettent de résoudre des équations telles que $2X + A = B$ avec les mêmes étapes que les équations numériques, obtenant $X = \dfrac{1}{2}(B - A)$. Ils disent aussi que $M_{m,n}(\mathbb{R})$ est un espace vectoriel de dimension $mn$, qui est couvert dans le sujet sur les espaces vectoriels.
:::

## Produit ligne par colonne

:::definizione{#prodotto-righe-per-colonne titolo="Produit ligne par colonne"}
Soit $A = (a_{ij}) \in M_{m,n}(\mathbb{R})$ et $B = (b_{jk}) \in M_{n,p}(\mathbb{R})$, c’est-à-dire que le nombre de colonnes de $A$ est égal au nombre de lignes de $B$. Le **Produit ligne par colonne** $AB$ est la matrice en $M_{m,p}(\mathbb{R})$ avec entrée en position $(i, k)$
$$
(AB)_{ik} = \sum_{j=1}^{n} a_{ij}\, b_{jk} = a_{i1} b_{1k} + a_{i2} b_{2k} + \dots + a_{in} b_{nk} .
$$
La rubrique $(i, k)$ du produit est donc obtenue en multipliant la ligne $i$ de $A$ par la colonne $k$ de $B$, c’est-à-dire en multipliant les rubriques correspondantes et en ajoutant les résultats. Les dimensions suivent le modèle $(m \times n) \cdot (n \times p) = m \times p$ ; si les dimensions intérieures sont différentes, le produit n’est *pas* défini.
:::

:::esempio{titolo="Produit d’une matrice 2 × 3 par une matrice 3 × 2"}
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 1
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
2 & 1 \\
0 & -1 \\
3 & 4
\end{pmatrix} .
$$
Puisque $A$ a trois colonnes et $B$ a trois lignes, le produit $AB$ est défini et est $2 \times 2$ :
$$
AB =
\begin{pmatrix}
1 \cdot 2 + 2 \cdot 0 + 0 \cdot 3 & 1 \cdot 1 + 2 \cdot (-1) + 0 \cdot 4 \\
-1 \cdot 2 + 3 \cdot 0 + 1 \cdot 3 & -1 \cdot 1 + 3 \cdot (-1) + 1 \cdot 4
\end{pmatrix}
=
\begin{pmatrix}
2 & -1 \\
1 & 0
\end{pmatrix} .
$$
$BA$ est également défini, puisque $B$ a deux colonnes et $A$ a deux lignes, mais c’est une matrice $3 \times 3$ ; donc $AB$ et $BA$ sont différents.
:::

:::osservazione{#prodotto-per-colonne titolo="Le produit colonne par colonne et les systèmes linéaires"}
La colonne $k$ de $AB$ est le produit de $A$ par la colonne $k$ de $B$. Le produit de $A \in M_{m,n}(\mathbb{R})$ par un vecteur de colonne $x \in \mathbb{R}^n$ est la **combinaison linéaire des colonnes** $A^1, \dots, A^n$ de $A$ avec des coefficients donnés par les composantes de $x$ :
$$
Ax = x_1 A^1 + x_2 A^2 + \dots + x_n A^n .
$$
Cette interprétation explique la définition du produit : un système linéaire d’équations $m$ dans les inconnues $n$ est écrit comme une seule équation de matrice $Ax = b$, avec $A$ la matrice de coefficient et $b$ la colonne des termes constants. Le système
$$
\begin{cases}
2x_1 - x_2 = 3 \\[4pt]
x_1 + 4x_2 = 6
\end{cases}
$$
est équivalent à $\begin{pmatrix} 2 & -1 \\ 1 & 4 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$ et demande avec quels coefficients les colonnes $(2, 1)$ et $(-1, 4)$ donnent $(3, 6)$ ; la solution est $x = (2, 1)$, comme le montre la figure. L’étude des systèmes sous cette forme se trouve dans le sujet sur les systèmes linéaires et le rang.

::grafico{vettori="0,0,2,1,A¹;0,0,-1,4,A²;0,0,3,6,b" segmenti="2,1,4,2;4,2,3,6" punti="4,2,vuoto" etichette="4.15,1.55,2A¹" xmin=-2 xmax=5.5 ymin=-0.8 ymax=6.8 uguale=1 titolo="Le vecteur $b = (3, 6)$ est la combinaison $2A^1 + A^2$ des colonnes $A^1 = (2, 1)$ et $A^2 = (-1, 4)$, donc $x = (2, 1)$ résout $Ax = b$"}

:::

::::teorema{#proprieta-del-prodotto titolo="Propriétés du produit ligne par colonne"}
Soit $A, B, C$ des matrices et $k \in \mathbb{R}$, avec des dimensions telles que les opérations indiquées soient définies. Alors :

- $(AB)C = A(BC)$ (biens d’association) ;
- $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$ (propriétés distributives) ;
- $(kA)B = k(AB) = A(kB)$;
- $I_m A = A = A I_n$ pour chaque $A \in M_{m,n}(\mathbb{R})$.

La propriété associative permet d’écrire $ABC$ sans ambiguïté et de définir les puissances ; l’identité joue le rôle du nombre $1$. Dans les propriétés distributives, le côté compte : dans $A(B + C)$, la matrice $A$ reste à gauche dans les deux termes.

:::dimostrazione
Soit $A \in M_{m,n}(\mathbb{R})$, $B \in M_{n,p}(\mathbb{R})$, $C \in M_{p,q}(\mathbb{R})$. Selon la définition du produit, l’entrée en position $(i, l)$ de $(AB)C$ est
$$
\big( (AB)C \big)_{il}
= \sum_{k=1}^{p} (AB)_{ik}\, c_{kl}
= \sum_{k=1}^{p} \sum_{j=1}^{n} a_{ij}\, b_{jk}\, c_{kl} .
$$
L’entrée en position $(i, l)$ de $A(BC)$ est
$$
\big( A(BC) \big)_{il}
= \sum_{j=1}^{n} a_{ij}\, (BC)_{jl}
= \sum_{j=1}^{n} \sum_{k=1}^{p} a_{ij}\, b_{jk}\, c_{kl} .
$$
Les deux doubles sommes ont les mêmes termes dans un ordre différent, donc elles coïncident ; puisque les deux matrices ont aussi les mêmes dimensions $m \times q$, elles sont égales. Les autres propriétés sont vérifiées de la même manière : pour la première propriété distributive on a $\sum_j a_{ij}(b_{jk} + c_{jk}) = \sum_j a_{ij} b_{jk} + \sum_j a_{ij} c_{jk}$, et pour l’identité on observe que dans la somme $\sum_j a_{ij}\, (I_n)_{jk}$, le seul terme non nul est celui avec $j = k$, qui est $a_{ik}$.
:::
::::

## Non-commutativité et diviseurs de zéro

:::attenzione
Le produit matriciel est **non commutative**. Même lorsque $A$ et $B$ sont carrés du même ordre, de sorte que $AB$ et $BA$ sont tous les deux définis et ont les mêmes dimensions, en général $AB \neq BA$ :
$$
A =
\begin{pmatrix}
1 & 1 \\
0 & 1
\end{pmatrix},
\quad
B =
\begin{pmatrix}
1 & 0 \\
1 & 1
\end{pmatrix},
\qquad
AB =
\begin{pmatrix}
2 & 1 \\
1 & 1
\end{pmatrix},
\quad
BA =
\begin{pmatrix}
1 & 1 \\
1 & 2
\end{pmatrix} .
$$
:::

:::definizione{#matrici-che-commutano titolo="Matrices qui commutent"}
Deux matrices $A, B \in M_n(\mathbb{R})$ **commuté** si $AB = BA$. Chaque matrice se commute avec $I_n$, avec la matrice nulle et avec ses propres puissances ; deux matrices diagonales du même ordre se commutent toujours, parce que leur produit est la matrice diagonale des produits des entrées diagonales. Pour trouver *toutes* les matrices qui se déplacent avec une matrice donnée $A$ on écrit $X$ avec des entrées inconnues et résout le système linéaire obtenu à partir de l’égalité $AX = XA$.
:::

:::osservazione{#prodotti-notevoli titolo="Identités algébriques standard pour matrices"}
Par la propriété distributive, pour tous les $A, B \in M_n(\mathbb{R})$
$$
(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2 .
$$
La formule $(A + B)^2 = A^2 + 2AB + B^2$ est retenue *si et seulement si* $AB + BA = 2AB$, c’est-à-dire si et seulement si $A$ et $B$ se déplacent. De même, $(A + B)(A - B) = A^2 - AB + BA - B^2$, qui coïncide avec $A^2 - B^2$ si et seulement si $AB = BA$. Lorsque $AB = BA$ la **formule binôme** $(A + B)^k = \sum_{j=0}^{k} \binom{k}{j} A^{k-j} B^j$ est également maintenu, avec la même preuve par récurrence que dans le cas numérique.
:::

:::definizione{#divisori-dello-zero titolo="Diviseurs de zéro"}
Une matrice $A \neq O$ est appelée **0 diviseur** s’il existe une matrice $B \neq O$ telle que $AB = O$ ou $BA = O$. Parmi les nombres réels, un produit n’est zéro que lorsque l’un des facteurs est zéro ; parmi les matrices, cette propriété zéro produit ne tient *pas* :
$$
\begin{pmatrix}
1 & 1 \\
1 & 1
\end{pmatrix}
\begin{pmatrix}
1 & -1 \\
-1 & 1
\end{pmatrix}
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix},
\qquad
\begin{pmatrix}
0 & 1 \\
0 & 0
\end{pmatrix}^2
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix} .
$$
Dans le premier produit, le facteur de gauche envoie chaque vecteur $(t, -t)$ au vecteur nul, et les colonnes du facteur de droite sont de ce type, comme le montre la figure.

::grafico{f="-x;x" vettori="0,0,1,-1,c₁;0,0,-1,1,c₂" etichette="1.25,-1.75,y = −x;1.3,1.75,y = x" xmin=-2.2 xmax=2.2 ymin=-2.2 ymax=2.2 uguale=1 titolo="Les colonnes $c_1 = (1, -1)$ et $c_2 = (-1, 1)$ du facteur de droite se trouvent sur la droite $y = -x$, que le facteur de gauche envoie au vecteur nul ; l’image de chaque vecteur sous le facteur de gauche se trouve sur la droite $y = x$ (en pointillés)"}

:::

:::attenzione
De $AB = AC$ avec $A \neq O$ il ne suit *pas* que $B = C$. Avec
$$
A =
\begin{pmatrix}
1 & 1 \\
1 & 1
\end{pmatrix},
\qquad
C =
\begin{pmatrix}
2 & 1 \\
-1 & 0
\end{pmatrix}
$$
on a $AC = A = A I_2$, et pourtant $C \neq I_2$. L’annulation est autorisée lorsque $A$ est inversible : le fait de multiplier les deux côtés de la gauche par $A^{-1}$ donne $B = C$.
:::

## Transposée d’une matrice

:::definizione{#trasposta titolo="Transposée d’une matrice"}
Soit $A = (a_{ij}) \in M_{m,n}(\mathbb{R})$. Le **transposer** de $A$ est la matrice $A^T \in M_{n,m}(\mathbb{R})$ avec entrée en position $(i, j)$ égale à $a_{ji}$, c’est-à-dire la matrice dont les colonnes sont les lignes de $A$. Une matrice carrée est symétrique si et seulement si $A^T = A$, et elle est asymétrique si et seulement si $A^T = -A$. La transposition est utilisée pour écrire le produit scalaire sous forme de matrice, $u \cdot v = u^T v$ pour les vecteurs de colonne $u, v \in \mathbb{R}^n$, et pour passer des lignes aux colonnes d’une matrice.
:::

:::esempio
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 1
\end{pmatrix},
\qquad
A^T =
\begin{pmatrix}
1 & -1 \\
2 & 3 \\
0 & 1
\end{pmatrix},
\qquad
A A^T =
\begin{pmatrix}
5 & 5 \\
5 & 11
\end{pmatrix} .
$$
Le produit $A A^T$ est carré et symétrique, en accord avec les propriétés de la transposition.
:::

::::teorema{#proprieta-della-trasposta titolo="Propriétés de la transposition"}
Soit $A, B$ des matrices et $k \in \mathbb{R}$, avec des dimensions telles que les opérations indiquées soient définies. Alors :

- $(A^T)^T = A$;
- $(A + B)^T = A^T + B^T$ et $(kA)^T = k A^T$ ;
- $(AB)^T = B^T A^T$.

Dans la transposition d’un produit, le **l’ordre des facteurs est inversé**. Pour chaque $A \in M_{m,n}(\mathbb{R})$, il s’ensuit que $A A^T$ et $A^T A$ sont symétriques, puisque $(A A^T)^T = (A^T)^T A^T = A A^T$ ; de même, pour chaque $A \in M_n(\mathbb{R})$, la matrice $A + A^T$ est symétrique et $A - A^T$ est asymétrique.

:::dimostrazione
Les premières propriétés découlent de la définition, puisque la transposition deux fois ramène chaque entrée à sa place et transpose une somme ou un acte multiple entrée par entrée. Pour la dernière, laissez $A \in M_{m,n}(\mathbb{R})$ et $B \in M_{n,p}(\mathbb{R})$ ; les matrices $(AB)^T$ et $B^T A^T$ sont $p \times m$. L’entrée en position $(k, i)$ de $(AB)^T$ est l’entrée en position $(i, k)$ de $AB$ :
$$
\big( (AB)^T \big)_{ki} = (AB)_{ik} = \sum_{j=1}^{n} a_{ij}\, b_{jk} .
$$
Comme $(B^T)_{kj} = b_{jk}$ et $(A^T)_{ji} = a_{ij}$, l’entrée en position $(k, i)$ de $B^T A^T$ est
$$
\big( B^T A^T \big)_{ki} = \sum_{j=1}^{n} (B^T)_{kj}\, (A^T)_{ji} = \sum_{j=1}^{n} b_{jk}\, a_{ij} .
$$
Les deux sommes coïncident avec la communautivité du produit des nombres réels, donc $(AB)^T = B^T A^T$.
:::
::::

:::attenzione
La formule $(AB)^T = A^T B^T$ est fausse. Avec $A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ et $B = \begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix}$ on obtient
$$
(AB)^T = B^T A^T =
\begin{pmatrix}
5 & -1 \\
4 & -2
\end{pmatrix},
\qquad
A^T B^T =
\begin{pmatrix}
3 & 1 \\
6 & 0
\end{pmatrix} .
$$
:::

## Puissances d’une matrice

:::definizione{#potenze-di-una-matrice titolo="Puissances d’une matrice carrée"}
Soit $A \in M_n(\mathbb{R})$. On définit $A^0 = I_n$ et, pour chaque entier $k \geq 1$, $A^k = A^{k-1} A$, c’est-à-dire $A^k$ est le produit de facteurs $k$ égaux à $A$. **Compétences** sont définis *uniquement* pour les matrices carrées, parce que le produit $AA$ nécessite le nombre de colonnes de $A$ pour égaler le nombre de lignes. Par la propriété associative, $A^h A^k = A^{h+k}$ et $(A^h)^k = A^{hk}$ ; la règle $(AB)^k = A^k B^k$ tient plutôt lorsque $A$ et $B$ commutent.
:::

:::teorema{#potenze-di-matrici-diagonali titolo="Puissances des matrices diagonales et triangulaires"}
Soit $D = \operatorname{diag}(d_1, \dots, d_n)$. Puis pour chaque entier $k \geq 0$
$$
D^k = \operatorname{diag}(d_1^{\,k}, \dots, d_n^{\,k}) .
$$
La proposition est prouvée par **par récurrence** sur $k$ : le produit de deux matrices diagonales est la matrice diagonale des produits des entrées correspondantes, donc de $D^{k-1} = \operatorname{diag}(d_1^{\,k-1}, \dots, d_n^{\,k-1})$ il s’ensuit que $D^k = D^{k-1} D = \operatorname{diag}(d_1^{\,k}, \dots, d_n^{\,k})$. Par exemple $\operatorname{diag}(2, -1)^5 = \operatorname{diag}(32, -1)$. Les puissances d’une matrice triangulaire supérieure restent triangulaires supérieures et ont sur la diagonale les puissances des entrées diagonales, tandis que les entrées au-dessus de la diagonale doivent être calculées. Ce théorème est la base du calcul des puissances par diagonalisation, $A^k = P D^k P^{-1}$, qui est couvert dans le sujet sur les valeurs propres.
:::

:::osservazione{#potenze-per-induzione titolo="Calcul de puissances par conjecture puis récurrence"}
Pour une matrice qui n’est pas diagonale on calcule les premières puissances, conjectures la forme générale de $A^k$ et prouve que **par récurrence**. Pour $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ on trouve $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ et $A^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$, ce qui conduit à la conjecture $A^k = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$. La propriété est vraie pour $k = 1$ ; s’la propriété est vraie pour $k$, alors
$$
A^{k+1} = A^k A =
\begin{pmatrix}
1 & 2k \\
0 & 1
\end{pmatrix}
\begin{pmatrix}
1 & 2 \\
0 & 1
\end{pmatrix}
=
\begin{pmatrix}
1 & 2k + 2 \\
0 & 1
\end{pmatrix},
$$
donc il tient aussi pour $k + 1$. La deuxième colonne de $A^k$ est $A^k$ appliquée au vecteur $(0, 1)$, et la figure montre comment chaque multiplication par $A$ la déplace par $2$ horizontalement.

::grafico{vettori="0,0,0,1;0,0,2,1;0,0,4,1;0,0,6,1" segmenti="-0.5,1,7,1" etichette="0.12,1.35,k = 0;1.8,1.35,k = 1;3.8,1.35,k = 2;5.8,1.35,k = 3" xmin=-1 xmax=7.5 ymin=-0.8 ymax=2 uguale=1 titolo="La deuxième colonne $(2k, 1)$ de $A^k$ pour $k = 0, 1, 2, 3$ se trouve sur la droite $y = 1$, à la distance $2$ entre les deux"}

:::

:::definizione{#matrice-nilpotente titolo="Matrice nilpotente"}
Une matrice $N \in M_n(\mathbb{R})$ est appelée **Aucunpotent** s’il existe un entier $k \geq 1$ tel que $N^k = O$ ; une matrice non nulle est donc un diviseur zéro. Les matrices triangulaires supérieures avec diagonale zéro sont nulles :
$$
N =
\begin{pmatrix}
0 & 1 & 0 \\
0 & 0 & 1 \\
0 & 0 & 0
\end{pmatrix},
\qquad
N^2 =
\begin{pmatrix}
0 & 0 & 1 \\
0 & 0 & 0 \\
0 & 0 & 0
\end{pmatrix},
\qquad
N^3 = O .
$$
A chaque puissance, la diagonale des entrées égale à $1$ déplace un endroit vers la droite, donc après trois étapes, la matrice est zéro. Les matrices nilpotentes sont utilisées pour calculer les puissances des matrices de la forme $\lambda I_n + N$ : puisque $I_n$ se déplace avec $N$, la **formule binôme** s’applique, et la somme se termine parce que les puissances de $N$ sont nuls de quelque exposant.
:::

## Matrice inverse

:::definizione{#matrice-invertibile titolo="Matrice inverse"}
Une matrice $A \in M_n(\mathbb{R})$ est appelée **inverse** s’il existe une matrice $B \in M_n(\mathbb{R})$ telle que
$$
AB = BA = I_n .
$$
Un tel $B$ est appelé le **inverse** de $A$ et est indiqué par $A^{-1}$. L’inverse permet de résoudre des équations de matrice comme des équations numériques : si $A$ est inversible, l’équation $AX = C$ a la solution unique $X = A^{-1} C$, obtenue en multipliant les deux côtés de la gauche par $A^{-1}$. En particulier, le système linéaire $Ax = b$ possède la solution unique $x = A^{-1} b$. La définition ne concerne *que* les matrices carrées.
:::

:::esempio
Pour $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ on calcule
$$
AB =
\begin{pmatrix}
2 - 1 & -2 + 2 \\
1 - 1 & -1 + 2
\end{pmatrix}
= I_2,
\qquad
BA =
\begin{pmatrix}
2 - 1 & 1 - 1 \\
-2 + 2 & -1 + 2
\end{pmatrix}
= I_2,
$$
$A$ est donc **inverse** et $A^{-1} = B$. Appliqué à un vecteur, $A^{-1}$ annule l’effet de $A$, comme le montre la figure.

::grafico{vettori="0,0,1,1,x;0,0,3,2,Ax" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="$A$ envoie $x = (1, 1)$ à $Ax = (3, 2)$, et $A^{-1}$ ramène $(3, 2)$ à $(1, 1)$, puisque $A^{-1}(Ax) = I_2\, x = x$"}

:::

::::teorema{#unicita-dell-inversa titolo="Unicité de l’inverse"}
Soient $A \in M_n(\mathbb{R})$ et $B, C \in M_n(\mathbb{R})$ tels que $BA = I_n$ et $AC = I_n$. Puis $B = C$. En particulier, si $A$ est inversible, son inverse est **unique**, et la notation $A^{-1}$ est justifiée.

:::dimostrazione
Par la propriété associative du produit et par les propriétés de l’identité,
$$
B = B I_n = B(AC) = (BA)C = I_n C = C .
$$
Si $B$ et $C$ sont deux inverses de $A$, ils satisfont en particulier $BA = I_n$ et $AC = I_n$, de sorte qu’ils coïncident.
:::
::::

::::teorema{#proprieta-dell-inversa titolo="Propriétés de la matrice inverse"}
Soit $A, B \in M_n(\mathbb{R})$ inversible et soit $k \in \mathbb{R}$ avec $k \neq 0$. Ensuite, $A^{-1}$, $AB$, $A^T$ et $kA$ sont inversibles et
$$
(A^{-1})^{-1} = A,
\qquad
(AB)^{-1} = B^{-1} A^{-1},
\qquad
(A^T)^{-1} = (A^{-1})^T,
\qquad
(kA)^{-1} = \frac{1}{k}\, A^{-1} .
$$
Comme pour la transposition, à l’inverse d’un produit, le **l’ordre des facteurs est inversé**. Par récurrence, le produit de n’importe quel nombre de matrices inversées est inversible, avec $(A_1 A_2 \cdots A_r)^{-1} = A_r^{-1} \cdots A_2^{-1} A_1^{-1}$. Une matrice diagonale avec toutes les entrées diagonales non nulle est inversible, avec $\operatorname{diag}(d_1, \dots, d_n)^{-1} = \operatorname{diag}\!\left( \dfrac{1}{d_1}, \dots, \dfrac{1}{d_n} \right)$.

:::dimostrazione
Par l’unicité de l’inverse, il suffit de vérifier, dans chaque cas, que la matrice proposée multipliée à droite et à gauche donne $I_n$. L’égalité $A A^{-1} = A^{-1} A = I_n$ dit que $A$ est l’inverse de $A^{-1}$. Pour le produit, en utilisant la propriété associative,
$$
(AB)(B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I_n A^{-1} = A A^{-1} = I_n,
$$
et de la même manière $(B^{-1} A^{-1})(AB) = B^{-1} (A^{-1} A) B = B^{-1} B = I_n$. Pour la transposition, la règle $(XY)^T = Y^T X^T$ prévoit :
$$
A^T (A^{-1})^T = (A^{-1} A)^T = I_n^T = I_n,
\qquad
(A^{-1})^T A^T = (A A^{-1})^T = I_n .
$$
Enfin $(kA) \cdot \dfrac{1}{k} A^{-1} = \dfrac{k}{k}\, A A^{-1} = I_n$, et de même avec les facteurs échangés.
:::
::::

:::richiamo{titolo="Unicité de l’inverse"}
Si $BA = I_n$ et $AC = I_n$, alors $B = C$.
:::

::::teorema{#matrici-non-invertibili titolo="Conditions suffisantes de non-inversibilité"}
Soit $A \in M_n(\mathbb{R})$.

- Si $A$ a une ligne nulle ou une colonne nulle, alors $A$ n’est pas inversible.
- Si $B \in M_n(\mathbb{R})$ existe avec $B \neq O$ de telle sorte que $AB = O$ ou $BA = O$, alors $A$ n’est pas inversible.

Le deuxième point indique qu’une matrice **Le diviseur zéro n’est pas inversible** ; en particulier une matrice zéropotent n’est pas inversible. Ces conditions permettent d’exclure l’invertibilité sans calcul, alors que la réduction à la forme de range décide dans tous les cas.

:::dimostrazione
Si la ligne $i$ de $A$ est zéro, selon la définition de la ligne de produit $i$ de $AB$ est zéro pour chaque $B$, donc $AB \neq I_n$ pour chaque $B$ et $A$ n’a pas d’inverse ; si la colonne $k$ de $A$ est zéro, on avance de la même façon sur la colonne $k$ de $BA$. Maintenant, supposez $AB = O$ avec $B \neq O$ et, pour une contradiction, que $A$ est inversible. Multiplier sur la gauche par $A^{-1}$ donne
$$
B = I_n B = (A^{-1} A) B = A^{-1} (AB) = A^{-1} O = O,
$$
qui contredit $B \neq O$. Le cas $BA = O$ est traité en multipliant à droite par $A^{-1}$.
:::
::::

:::osservazione{#inversa-da-un-identita titolo="Déduire l’inverse d’une identité polynomiale"}
Lorsqu’une matrice satisfait à une identité polynôme avec un terme non nul constant, l’inverse est obtenu en factorisant $A$. Si par exemple $A^2 - 4A + 3I_n = O$, alors $A(4I_n - A) = 3I_n$ et aussi $(4I_n - A)A = 3I_n$, parce que $A$ se déplace avec $I_n$ ; donc $A$ est inversible et
$$
A^{-1} = \frac{1}{3}\,(4I_n - A) .
$$
Avec le même facteur d’factorisation, pour $N$ zéropotent avec $N^3 = O$ on a $(I_n - N)(I_n + N + N^2) = I_n - N^3 = I_n$, donc $I_n - N$ est inversible avec $I_n + N + N^2$ inverse.
:::

## Réduction à la forme échelonnée

:::definizione{#operazioni-elementari titolo="Opérations élémentaires sur les lignes"}
Soit $A$ une matrice avec des lignes $R_1, \dots, R_m$. Il y a trois **opérations de ligne élémentaire** :

- échange de deux lignes, $R_i \leftrightarrow R_j$ ;
- multiplier une ligne par un scalaire non nul, $R_i \to k R_i$ avec $k \neq 0$ ;
- remplaçant une ligne par la somme de elle-même et un multiple d’une autre ligne, $R_i \to R_i + k R_j$ par $j \neq i$.

Chaque opération élémentaire est annulée par une opération élémentaire du même type : $R_i \leftrightarrow R_j$ par elle-même, $R_i \to k R_i$ par $R_i \to \dfrac{1}{k} R_i$, $R_i \to R_i + k R_j$ par $R_i \to R_i - k R_j$. Appliquées à la matrice augmentée d’un système linéaire, les opérations élémentaires produisent un système avec le **mêmes solutions** ; pour cette raison, elles sont l’outil de calcul pour les systèmes, le rang et l’inverse. Dans les calculs, chaque opération est écrite au-dessus de la flèche, par exemple $\xrightarrow{R_2 \to R_2 - 2R_1}$.
:::

:::definizione{#matrice-a-scala titolo="Matrice échelonnée et pivots"}
Une matrice est en **ligne échelon** si les deux conditions sont remplies :

- les lignes zéro se trouvent au bas de la matrice ;
- dans chaque ligne non nul, la première entrée non nul, appelée **pivot**, se trouve dans une colonne strictement à droite du pivot de la ligne précédente.

En dessous de chaque pivot, il n’y a donc que des zéros. Une matrice échélon de ligne est appelée **réduit** si, en plus, chaque pivot est égal à $1$ et est la seule entrée non nulle de sa colonne. Une matrice carrée en ligne est triangulaire supérieure.
:::

:::esempio
$$
\begin{pmatrix}
2 & 1 & 0 & 3 \\
0 & 0 & -1 & 4 \\
0 & 0 & 0 & 5
\end{pmatrix},
\qquad
\begin{pmatrix}
1 & 0 & 2 \\
0 & 1 & -3 \\
0 & 0 & 0
\end{pmatrix} .
$$
La première matrice est en ligne échélon avec les pivots $2$, $-1$, $5$ dans les colonnes $1$, $3$, $4$. La deuxième est en rang réduit, avec deux pivots et une ligne zéro. La matrice $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ n’est *pas* en forme d’échelon de rang, car le pivot de la deuxième ligne se trouve à gauche de celle de la première ; l’échange $R_1 \leftrightarrow R_2$ l’amène à la forme d’échelon de rang.
:::

::::teorema{#algoritmo-di-gauss titolo="Élimination gaussienne"}
Chaque matrice peut être transformée en matrice échelonnée en lignes avec un nombre fini d’opérations sur les lignes élémentaire, et avec d’autres opérations en matrice échelonnée en ligne réduite. La réduction à la forme échéléon de ligne est utilisée pour résoudre les systèmes linéaires, pour calculer le rang et pour calculer l’inverse. Le nombre de pivots ne dépend pas des opérations choisies et est le rang de la matrice, qui est couverte dans le sujet sur les systèmes linéaires et le rang.

:::dimostrazione
Nous procédons par récurrence sur le nombre $m$ de lignes. Si la matrice est zéro, elle est déjà en ligne échelonnée. Sinon, que $c$ soit la première colonne non nul ; avec un swap on apporte à la première ligne une ligne avec une entrée non nul $p$ dans la colonne $c$, qui devient le pivot. Pour chaque ligne $R_i$ avec $i \geq 2$ et entrée $a_{ic}$ dans la colonne $c$, l’opération $R_i \to R_i - \dfrac{a_{ic}}{p} R_1$ fait que cette entrée est nulle. Après ces étapes, les colonnes à gauche de $c$ sont zéro et dans la colonne $c$, la seule entrée non nul est le pivot dans la première ligne. Par l’hypothèse de récurrence, la sous-matrix formée par les lignes de la seconde est réduite à la forme échélonique de la ligne avec des opérations qui n’affectent pas la première ligne ; la matrice résultante est en forme échélonique de la ligne, parce que les pivots des lignes suivantes se trouvent à droite de la colonne $c$. Pour obtenir la forme réduite, on divise chaque ligne non nul par son pivot et, en passant du dernier pivot au premier, on fait les entrées au-dessus de chaque pivot zéro avec des opérations du troisième type.
:::
::::

:::esempio{titolo="Échelonnement d’une matrice 3 × 4"}
$$
\begin{pmatrix}
1 & 2 & -1 & 3 \\
2 & 4 & 1 & 0 \\
-1 & -2 & 2 & -5
\end{pmatrix}
\xrightarrow[R_3 \to R_3 + R_1]{R_2 \to R_2 - 2R_1}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 3 & -6 \\
0 & 0 & 1 & -2
\end{pmatrix}
$$
$$
\xrightarrow{R_2 \leftrightarrow R_3}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 3 & -6
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - 3R_2}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 0 & 0
\end{pmatrix}
$$
Après la première étape, la deuxième colonne est zéro sous la première ligne, de sorte que le deuxième pivot est recherché dans la troisième colonne ; l’échange de lignes amène le pivot $1$ au sommet et évite les fractions. La matrice finale est en ligne échelonnée avec **deux pivots**, dans les colonnes $1$ et $3$.
:::

::::teorema{#matrici-elementari titolo="Matrices élémentaires"}
Une **matrice élémentaire** de l’ordre $m$ est la matrice $E$ obtenue en appliquant une seule opération de ligne élémentaire à $I_m$. Alors :

- pour chaque $A \in M_{m,n}(\mathbb{R})$, le produit $EA$ est la matrice obtenue en appliquant la même opération à $A$ ;
- $E$ est inversible, et $E^{-1}$ est la matrice élémentaire de l’opération inverse.

La réduction de $A$ avec les opérations correspondant à $E_1, E_2, \dots, E_r$ signifie donc la multiplier à gauche par le produit $E_r \cdots E_2 E_1$, qui est inversible. Par exemple, dans l’ordre $3$, l’opération $R_3 \to R_3 - 2R_1$ correspond à
$$
E =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
-2 & 0 & 1
\end{pmatrix},
\qquad
E^{-1} =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
2 & 0 & 1
\end{pmatrix} .
$$

:::dimostrazione
La ligne $i$ de $EA$ est le produit de la ligne $i$ de $E$ par $A$, c’est-à-dire la combinaison linéaire des lignes de $A$ avec les coefficients donnés par les entrées de la ligne $i$ de $E$. Pour $R_i \to R_i + k R_j$ ligne $i$ de $E$ a $1$ en position $i$ et $k$ en position $j$, donc la ligne $i$ de $EA$ est $R_i + k R_j$, tandis que les autres lignes de $E$ coïncident avec celles de $I_m$ et laissent les autres lignes de $A$ inchangées. Les deux autres types sont vérifiés de la même manière. Maintenant, que $E'$ soit la matrice élémentaire de l’opération inverse. Par le premier point $E'E$ est obtenu en appliquant à $E$ l’inverse de l’opération qui a produit $E$ à partir de $I_m$, donc $E'E = I_m$ ; par le même raisonnement $EE' = I_m$, donc $E' = E^{-1}$.
:::
::::

## Calcul de l’inverse par la méthode de Gauss-Jordan<span id="calcul-de-linverse-avec-la-méthode-gauss-jordan"></span>

::::teorema{#teorema-di-gauss-jordan titolo="Théorème de Gauss-Jordan"}
Soit $A \in M_n(\mathbb{R})$ et soit $R$ la matrice échelon de ligne réduite obtenue à partir de $A$ avec des opérations sur les lignes élémentaire. $A$ est alors inversible *si et seulement si* $R = I_n$, c’est-à-dire si et seulement si la réduction à la forme échelonnée de $A$ produit des pivots $n$. Dans ce cas, les mêmes opérations qui transforment $A$ en $I_n$ transforment $I_n$ en $A^{-1}$.

Le théorème fournit à la fois un **critère d’invertibilité** et une **méthode de calcul** l’inverse. Une matrice triangulaire supérieure avec toutes les entrées diagonales non nulles, par exemple, a des pivots $n$ et est donc inversible.

:::dimostrazione
Soit $E_1, \dots, E_r$ les matrices élémentaires des opérations utilisées, et que $P = E_r \cdots E_1$, de sorte que $R = PA$ ; par le théorème sur les matrices élémentaires et par les propriétés de l’inverse, $P$ soit inversible. Si $R$ a des pivots $n$, les colonnes de pivot sont des indices $n$ qui augmentent strictement entre $1$ et $n$, de sorte que le pivot de la ligne $i$ se trouve dans la colonne $i$ ; puisque chaque pivot est égal à $1$ et est la seule entrée non nulle de sa colonne, $R = I_n$. Si au contraire il y a moins de pivots $n$, il y a moins de lignes $n$ non nul, et puisque les lignes zéro sont en bas, la dernière ligne de $R$ est zéro.

Si $R = I_n$, alors $PA = I_n$. Le multipliage à gauche par $P^{-1}$ donne $A = P^{-1}$, donc $A$ est inversible, comme l’inverse d’une matrice inversible, et $A^{-1} = (P^{-1})^{-1} = P = E_r \cdots E_1 I_n$ ; par conséquent l’inverse est obtenu en appliquant à $I_n$ les mêmes opérations dans le même ordre.

Si $R \neq I_n$, alors $R$ a sa dernière ligne nulle et, par les conditions suffisantes pour la non-invertibilité, $R$ n’est pas inversible. Si $A$ était inversible, $R = PA$ serait également inversible, en tant que produit de matrices inversibles ; par conséquent, $A$ n’est pas inversible.
:::
::::

:::richiamo{titolo="Matrices élémentaires"}
Si $E$ est la matrice élémentaire d’une opération de ligne, alors $EA$ est la matrice obtenue en appliquant cette opération à $A$, et $E$ est inversible.
:::

:::osservazione{#metodo-di-gauss-jordan titolo="La méthode de Gauss-Jordan en pratique"}
On écrit la matrice $n \times 2n$ obtenue en plaçant $A$ et $I_n$ côte à côte, et on la réduit avec les opérations de rang jusqu’à ce que le bloc gauche soit sous forme d’échelons de rang réduit :
$$
\left( A \mid I_n \right) \longrightarrow \left( I_n \mid A^{-1} \right) .
$$
Les opérations sont appliquées à des lignes entières, donc elles agissent simultanément sur les deux blocs. La première produit les zéros sous la diagonale, puis on fait les pivots égaux à $1$, et enfin on produit les zéros au-dessus de la diagonale passant de la dernière colonne à la première. Si, pendant la réduction, une ligne nulle apparaît dans le bloc gauche, il y a moins de pivots $n$ et $A$ est **non réversible**. Les opérations sont *toutes* des opérations de ligne, car une opération de colonne correspond à la multiplication à droite par une matrice élémentaire, et avec elle le bloc droit ne donnerait plus $A^{-1}$. A la fin, le résultat est vérifié avec le produit $A A^{-1} = I_n$ unique par le théorème à droite et à gauche inverses.
:::

::::teorema{#inversa-unilaterale titolo="Inverse à droite et inverse à gauche"}
Soit $A, B \in M_n(\mathbb{R})$ tel que $AB = I_n$. $A$ est alors inversible et $B = A^{-1}$ ; en particulier $BA = I_n$ est également maintenu. Pour les matrices carrées, il faut donc *Un seul* des deux parités dans la définition de l’inverse. Le critère d’inversion par l’intermédiaire du déterminant et la formule pour l’inverse par l’intermédiaire des cofacteurs se trouvent dans le sujet sur le déterminant et la matrice inverse.

:::dimostrazione
Soit $R = PA$ la forme échelonnée de ligne réduite de $A$, avec $P$ inversible et un produit de matrices élémentaires. Si $A$ n’était pas inversible, par le théorème Gauss-Jordan, la dernière ligne de $R$ serait zéro, de sorte que la dernière ligne de $RB$ serait également zéro ; mais $RB = PAB = P$, qui est inversible et par les conditions suffisantes pour la non-invertibilité n’a pas de lignes zéro. $A$ est donc inversible, et le fait de multiplier $AB = I_n$ à gauche par $A^{-1}$ donne $B = A^{-1}$.
:::
::::

:::esempio{titolo="Inverse d’une matrice 3 × 3"}
Soit $A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 1 \end{pmatrix}$.
$$
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
1 & 2 & 1 & 0 & 0 & 1
\end{array}\right)
\xrightarrow{R_3 \to R_3 - R_1}
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
$$
$$
\xrightarrow{R_2 \to R_2 - R_3}
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
\xrightarrow{R_1 \to R_1 - 2R_2}
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & -1 & -2 & 2 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
$$
Le bloc gauche est devenu $I_3$, donc $A$ est **inverse** et
$$
A^{-1} =
\begin{pmatrix}
-1 & -2 & 2 \\
1 & 1 & -1 \\
-1 & 0 & 1
\end{pmatrix} .
$$
:::

:::esempio{titolo="Matrice non inversible"}
Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, la réduction de $\left( A \mid I_2 \right)$ donne
$$
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
2 & 4 & 0 & 1
\end{array}\right)
\xrightarrow{R_2 \to R_2 - 2R_1}
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
0 & 0 & -2 & 1
\end{array}\right) .
$$
Une ligne nulle apparaît dans le bloc gauche, de sorte que la réduction produit un pivot unique et $A$ est **non réversible**. En accord avec les conditions suffisantes pour la non-invertibilité, $A$ est un séparateur zéro :
$$
\begin{pmatrix}
1 & 2 \\
2 & 4
\end{pmatrix}
\begin{pmatrix}
2 & 0 \\
-1 & 0
\end{pmatrix}
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix} .
$$
:::

:::osservazione{#equazioni-matriciali titolo="Équations matricielles"}
Soit $A \in M_n(\mathbb{R})$ inversible. Les équations dans le $X$ inconnu
$$
AX = B
\qquad \text{et} \qquad
XA = B
$$
ont respectivement les solutions uniques $X = A^{-1} B$ et $X = B A^{-1}$ : dans le premier cas, on multiplie à gauche par $A^{-1}$, dans le second à droite, et les deux résultats sont généralement différents parce que le produit n’est *pas* commutatif. Pour $AX = B$, on peut éviter de calculer $A^{-1}$ en réduisant la matrice augmentée $\left( A \mid B \right)$ à $\left( I_n \mid X \right)$, par le même argument que dans le théorème Gauss-Jordan. Lorsque $A$ n’est pas inversible, on écrit $X$ avec des entrées inconnues et résout le système linéaire résultant ; les solutions peuvent n’exister ou être infiniment nombreuses.
:::
