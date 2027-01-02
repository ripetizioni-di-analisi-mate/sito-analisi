---
titolo: "Systèmes linéaires et rang"
sommario: "Écrire un système linéaire sous forme matricielle et calculer son rang. Déterminer l’existence et le nombre de solutions, résoudre le système par la méthode de Gauss ou la règle de Cramer et discuter les solutions selon les valeurs d’un paramètre."
---

## Systèmes linéaires et écriture matricielle

:::definizione{#sistema-lineare titolo="Système linéaire"}
Un **système linéaire** de $m$ équations à $n$ inconnues $x_1, \dots, x_n$ est un ensemble d’équations à vérifier simultanément
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = b_1 \\[4pt]
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = b_2 \\[4pt]
\quad \vdots \\[4pt]
a_{m1} x_1 + a_{m2} x_2 + \dots + a_{mn} x_n = b_m
\end{cases}
$$
où les coefficients sont $a_{ij} \in \mathbb{R}$ et les seconds membres $b_i \in \mathbb{R}$. Une **solution** est un $n$-uplet $(x_1, \dots, x_n) \in \mathbb{R}^n$ qui vérifie les $m$ équations. Résoudre le système consiste à déterminer l’ensemble de ses solutions. Les équations sont linéaires parce que les inconnus apparaissent seulement au premier degré et ne sont pas multipliés ensemble.
:::

:::definizione{#sistema-compatibile titolo="Système compatible ou incompatible"}
Un système linéaire est appelé

- **compatible** s’il admet *au moins une* solution et incompatible s’il n’en admet aucune,
- **à solution unique** si elle est compatible avec une solution exactement ; elle a des solutions non uniques si elle est compatible avec plusieurs solutions.

Le système formé par $x + y = 1$ et $x + y = 3$ est incompatible, car la même quantité $x + y$ ne peut pas égaler à la fois $1$ et $3$. Un système avec des solutions non uniques a toujours infiniment de solutions, comme le montre le théorème Rouché-Capelli ; par conséquent, un système linéaire avec exactement deux solutions n’existe pas.
:::

:::definizione{#forma-matriciale titolo="Écriture matricielle"}
Le système est écrit sous forme compacte comme
$$
A x = b, \qquad
A = (a_{ij}) \in M_{m,n}(\mathbb{R}), \quad
x =
\begin{pmatrix}
x_1 \\ \vdots \\ x_n
\end{pmatrix}, \quad
b =
\begin{pmatrix}
b_1 \\ \vdots \\ b_m
\end{pmatrix},
$$
où $A$ est la **matrice de coefficients** et le produit est le produit ligne par colonne, pour lequel voir le sujet sur les matrices. La **matrice augmentée** $(A \mid b) \in M_{m, n+1}(\mathbb{R})$ est obtenu en ajoutant la colonne de termes constants à $A$. La ligne $i$ de la matrice augmentée contient toutes les informations de l’équation $i$, donc chaque opération sur les équations se translaté en opération sur les lignes de $(A \mid b)$.
:::

:::esempio
Le système
$$
\begin{cases}
x + 2y - z = 3 \\[4pt]
2x - y + z = 1
\end{cases}
$$
a des équations $m = 2$ et des inconnues $n = 3$, avec
$$
A =
\begin{pmatrix}
1 & 2 & -1 \\
2 & -1 & 1
\end{pmatrix},
\qquad
(A \mid b) =
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3 \\
2 & -1 & 1 & 1
\end{array}\right).
$$
:::

## Interprétation géométrique

:::osservazione{#interpretazione-geometrica titolo="Interprétation géométrique"}
Une équation $a x + b y = c$ avec $(a, b) \neq (0, 0)$ représente une droite dans le plan, donc résoudre un système de deux équations dans deux inconnues signifie trouver les points communs à deux droites. Il y a trois cas possibles.

- Les droites sont **entre les deux** : le système est uniquement soluble et la solution est le point d’intersection. Cela se produit lorsque les coefficients des inconnus ne sont *pas* proportionnels, c’est-à-dire lorsque $\det A \neq 0$.
- Les droites sont **parallèle et distinct**. Le système est incompatible.
- Les droites sont **coïncident** : les deux équations sont proportionnelles et le système a infiniment de solutions, les points de la droite.

::grafico{f="3-x;x-1" punti="2,1,pieno" etichette="0.9,3.0,x + y = 3;3.3,1.7,x − y = 1" xmin=-1.5 xmax=5 ymin=-2 ymax=4 uguale=1 titolo="Le système formé par $x + y = 3$ et $x - y = 1$ est uniquement solvable : les deux droites ne se rencontrent qu’au point $(2, 1)$"}

::grafico{f="3-x;1-x" etichette="2.1,1.5,x + y = 3;-1.4,0.55,x + y = 1" xmin=-1.5 xmax=5 ymin=-2 ymax=4 uguale=1 titolo="Le système formé par $x + y = 3$ et $x + y = 1$ est incompatible, car les deux droites sont parallèles et distinctes"}

Dans trois inconnues, chaque équation représente un plan dans l’espace, et trois plans peuvent avoir en commun un point, une droite, un plan, ou aucun point du tout ; pour l’étude de leurs positions relatives, voir le sujet sur les droites et les plans dans l’espace.
:::

## Opérations élémentaires et élimination gaussienne

:::definizione{#operazioni-elementari titolo="Opérations élémentaires sur les lignes"}
Il y a trois **opérations élémentaires** sur les lignes d’une matrice :

- échange de deux lignes, $R_i \leftrightarrow R_j$ ;
- multiplier une ligne par un nombre non nul, $R_i \to c\, R_i$ avec $c \neq 0$ ;
- ajouter à une ligne un multiple d’une autre ligne, $R_i \to R_i + c\, R_j$ avec $j \neq i$.

Sur la matrice augmentée d’un système, ils correspondent à l’échange de deux équations, multipliant une équation par une constante non nulle, et ajoutant à une équation un multiple d’une autre. Ce sont les mêmes opérations utilisées dans le sujet sur matrices pour réduire à la forme échélienne et pour calculer l’inverse.
:::

::::teorema{#sistemi-equivalenti titolo="Opérations élémentaires et systèmes équivalents"}
Si la matrice augmentée $(A' \mid b')$ est obtenue à partir de $(A \mid b)$ par une séquence d’opérations sur les lignes élémentaire, alors les systèmes $A x = b$ et $A' x = b'$ ont les mêmes solutions. Deux systèmes avec les mêmes solutions sont appelés **équivalent**. Le théorème garantit que pendant la réduction à échelon former l’ensemble de solution reste le même, de sorte que l’on peut résoudre le système réduit à la place de l’original.

:::dimostrazione
Il suffit de considérer une seule opération, car le cas d’une séquence suit en appliquant l’argument à chaque étape. Chaque équation du nouveau système est une combinaison linéaire des équations de l’ancien, de sorte que chaque solution de l’ancien système satisfait aussi le nouveau. Chaque opération élémentaire est annulée par une opération du même type : l’échange $R_i \leftrightarrow R_j$ par le même échange, $R_i \to c\, R_i$ par $R_i \to \dfrac{1}{c}\, R_i$, qui est défini puisque $c \neq 0$, et $R_i \to R_i + c\, R_j$ par $R_i \to R_i - c\, R_j$. Par conséquent, l’ancien système est également obtenu à partir du nouveau par une opération élémentaire, et par le même argument, toute solution du nouveau système satisfait l’ancien.
:::
::::

:::attenzione
Le théorème concerne les opérations effectuées l’une après l’autre. Deux opérations effectuées à la même étape produisent un système équivalent lorsque chaque ligne modifiée utilise des lignes qui restent inchangées à cette étape. Le système formé par $x + y = 2$ et $x - y = 0$ possède la solution unique $(1, 1)$ ; l’exécution de $R_1 \to R_1 - R_2$ et $R_2 \to R_2 - R_1$ ensemble donne les équations $2y = 2$ et $-2y = -2$, qui ont l’infiniment nombreuses solutions $(t, 1)$. Le nouveau système **n’est pas équivalent** au premier, parce que les informations sur $x$ ont été perdues.
:::

:::osservazione{#sistema-a-scala titolo="Résoudre un système échelonné"}
Un système dont la matrice augmentée est sous forme échelonnée est résolu à partir du bas vers le haut. La première entrée non nulle de chaque ligne non nulle est appelée **pivot**.

- Si une ligne a la forme $(0 \ \cdots \ 0 \mid c)$ avec $c \neq 0$, elle correspond à l’équation $0 = c$, donc le système est **Incompatibilité**.
- Sinon, les variables correspondant aux colonnes avec un pivot sont trouvées par substitution arrière, de la dernière équation à la première, et les variables correspondant aux colonnes sans pivot restent libres : chacune est assignée à un paramètre réel.

Les lignes de la forme $(0 \ \cdots \ 0 \mid 0)$ correspondent à l’équation $0 = 0$ et sont rejetées. Le nombre de paramètres libres est donc le nombre d’inconnus moins le nombre de pivots.
:::

:::osservazione{#metodo-di-gauss titolo="Élimination gaussienne"}
**Élimination gaussienne** résout un système en deux phases : la matrice augmentée $(A \mid b)$ est réduite à la forme échelonnée par les opérations sur les lignes élémentaire, puis le système échelon résultant est résolu. Par le théorème sur des systèmes équivalents les solutions trouvées sont celles du système original. La méthode s’applique quels que soient le nombre d’équations et le nombre d’inconnues. Le même calcul permet de déterminer si le système est compatible.
:::

:::esempio{titolo="Un système à solution unique"}
$$
\begin{cases}
x + y + z = 6 \\[4pt]
2x + 3y + z = 11 \\[4pt]
x - y + 2z = 5
\end{cases}
$$
$$
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
2 & 3 & 1 & 11 \\
1 & -1 & 2 & 5
\end{array}\right)
\xrightarrow[R_3 \to R_3 - R_1]{R_2 \to R_2 - 2R_1}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
0 & 1 & -1 & -1 \\
0 & -2 & 1 & -1
\end{array}\right)
\xrightarrow{R_3 \to R_3 + 2R_2}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
0 & 1 & -1 & -1 \\
0 & 0 & -1 & -3
\end{array}\right)
$$
La dernière équation $-z = -3$ donne $z = 3$ ; la seconde, $y - z = -1$, donne $y = 2$ ; la première donne $x = 6 - y - z = 1$. Il y a trois pivots et trois inconnus, donc aucune variable n’est libre et la **solution unique** est $(1, 2, 3)$.
:::

## Le rang d’une matrice

:::definizione{#minore titolo="Mineur d’une matrice"}
Soit $A \in M_{m,n}(\mathbb{R})$ et laisser $p \leq \min(m, n)$. Choisir les lignes $p$ et les colonnes $p$ de $A$ et garder les entrées à leurs intersections, dans l’ordre dans lequel elles apparaissent, on obtient une sous-matrice carrée de l’ordre $p$. Son déterminant est appelé un **mineure** de l’ordre $p$ de $A$. Les entrées de $A$ sont les mineurs de l’ordre $1$ ; pour le calcul des déterminants, voir le sujet sur le déterminant et la matrice inverse.
:::

:::definizione{#rango titolo="Rang"}
Le **rank** d’une matrice non nul $A \in M_{m,n}(\mathbb{R})$, indiqué par $\operatorname{rk} A$, est l’ordre le plus grand d’un mineur non nul de $A$ ; la matrice nulle a rang $0$. Dire que $\operatorname{rk} A = r$ signifie qu’il existe un mineur non nul de l’ordre $r$ et que *tous* les mineurs de l’ordre $r + 1$ sont zéro. Trois propriétés découlent de la définition.

- $\operatorname{rk} A \leq \min(m, n)$, parce qu’il n’y a pas de mineurs de plus grande taille.
- $\operatorname{rk} A^T = \operatorname{rk} A$, parce que les mineurs de $A^T$ sont les mineurs de $A$, étant donné que le déterminant d’une matrice carrée est égal à celui de sa transposition.
- Si $A \in M_n(\mathbb{R})$, alors $\operatorname{rk} A = n$ si et seulement si $\det A \neq 0$, parce que le seul mineur de l’ordre $n$ est $\det A$.

Le rang est égal au nombre maximal de lignes ou de colonnes linéairement indépendantes, et pour cette interprétation, voir le sujet sur les espaces vectoriels.
:::

:::esempio
Pour
$$
A =
\begin{pmatrix}
1 & 2 & 3 \\
2 & 4 & 6 \\
1 & 0 & 1
\end{pmatrix}
$$
le déterminant est zéro, puisque la deuxième ligne est deux fois la première ; donc $\operatorname{rk} A < 3$. Le mineur formé par les lignes $1$, $3$ et les colonnes $1$, $2$ est égal
$$
\begin{vmatrix}
1 & 2 \\
1 & 0
\end{vmatrix}
= -2 \neq 0,
$$
donc $\operatorname{rk} A = 2$.
:::

::::teorema{#rango-e-riduzione-a-scala titolo="Rang et réduction à la forme échelonnée"}
Les opérations sur les lignes élémentaire ne changent pas le rang d’une matrice, et le rang d’une matrice en forme d’échelon est égal au nombre de ses pivots. Ainsi, pour calculer $\operatorname{rk} A$, on réduit $A$ à la forme échelonnée et compte les pivots ; pour les matrices avec de nombreuses lignes et colonnes, le calcul est beaucoup plus court que l’examen de tous les mineurs.

:::dimostrazione
L’invariance du rang découle des propriétés du déterminant en ce qui concerne les opérations élémentaires, pour lesquelles voir le sujet sur le déterminant et la matrice inverse. Un swap de ligne change au maximum le signe d’un mineur ; en multipliant une ligne par $c \neq 0$ multiplie par $c$ les mineurs qui contiennent cette ligne ; l’opération $R_i \to R_i + c\, R_j$ laisse inchangés les mineurs qui contiennent les deux lignes ou aucune des deux et transforme un mineur qui ne contient que la ligne $i$ en la somme de ce mineur et $c$ fois, jusqu’à signer, un autre mineur de la même matrice, celui dans lequel la ligne $j$ prend la place de la ligne $i$. Ainsi, si tous les mineurs de l’ordre $r + 1$ de $A$ sont zéro, ceux de la nouvelle matrice le sont aussi, et comme les opérations sont inversibles, l’inverse est également maintenu.

Maintenant, laissez $S$ être sous forme échélonique avec les pivots $r$. Le mineur formé par les lignes non nul $r$ et les colonnes pivot $r$ est le déterminant d’une matrice triangulaire supérieure avec les pivots sur la diagonale, donc il est le produit des pivots et est non nul. Chaque sous-matrice de l’ordre $r + 1$ contient au moins une ligne nulle de $S$, puisqu’il n’y a que des lignes $r$ non nul, donc chaque mineur de l’ordre $r + 1$ est zéro. Il s’ensuit que $\operatorname{rk} S = r$.
:::
::::

## Théorème des mineurs bordants

:::definizione{#orlato titolo="Mineur bordant"}
Soit $M$ un mineur de l’ordre $p$ de $A$, obtenu à partir des lignes $i_1, \dots, i_p$ et des colonnes $j_1, \dots, j_p$. Un **mineur bordé** de $M$ est un mineur de l’ordre $p + 1$ obtenu en ajoutant à ces lignes et colonnes une ligne et une colonne de $A$ non encore choisi. Une matrice $m \times n$ a exactement $(m - p)(n - p)$ des mineurs bordés d’un mineur de l’ordre $p$, un pour chaque paire formée par une ligne restante et une colonne restante.
:::

:::teorema{#teorema-degli-orlati titolo="Théorème de Kronecker sur les mineurs bordants"}
Soit $A \in M_{m,n}(\mathbb{R})$ et soit $M$ une mineure non nulle de l’ordre $r$ de $A$. Si tous les mineurs limitrophes de $M$ sont zéro, alors $\operatorname{rk} A = r$. Le théorème réduit le nombre de déterminants à calculer : au lieu de tous les mineurs de l’ordre $r + 1$, les mineurs de $(m - r)(n - r)$ bordés d’un mineur non nul déjà trouvé sont suffisants. La procédure commence par une entrée non nulle et monte dans l’ordre ; si un mineur bordé est non nulle, le rang est au moins $r + 1$ et le contrôle est répété sur les mineurs bordé du nouveau mineur. La preuve utilise une dépendance linéaire entre les lignes et est omise.
:::

:::esempio{titolo="Rang d’une matrice 3 × 4"}
$$
A =
\begin{pmatrix}
1 & 2 & 0 & 1 \\
2 & 4 & 1 & 3 \\
3 & 6 & 1 & 4
\end{pmatrix}
$$
Le mineur des lignes $1$, $2$ et des colonnes $1$, $3$ est égal
$$
\begin{vmatrix}
1 & 0 \\
2 & 1
\end{vmatrix}
= 1 \neq 0,
$$
donc $\operatorname{rk} A \geq 2$. Il a $(3 - 2)(4 - 2) = 2$ mineurs bordés, obtenu en ajoutant la ligne $3$ et une des colonnes $2$ et $4$ :
$$
\begin{vmatrix}
1 & 2 & 0 \\
2 & 4 & 1 \\
3 & 6 & 1
\end{vmatrix}
= 0,
\qquad
\begin{vmatrix}
1 & 0 & 1 \\
2 & 1 & 3 \\
3 & 1 & 4
\end{vmatrix}
= 1 \cdot 1 - 0 + 1 \cdot (-1) = 0 .
$$
La première est zéro parce que sa deuxième colonne est deux fois la première. Comme les deux mineurs frontaliers sont zéro, par le **Théorème des mineurs frontaliers** $\operatorname{rk} A = 2$. À partir de la seule définition, les quatre mineurs de l’ordre $3$ auraient dû être calculés.
:::

## Le théorème de Rouché-Capelli

::::teorema{#rouche-capelli titolo="Théorème de Rouché-Capelli"}
Soit $A x = b$ un système linéaire avec $A \in M_{m,n}(\mathbb{R})$. Le système est compatible si et seulement si
$$
\operatorname{rk} A = \operatorname{rk} (A \mid b) .
$$
Dans ce cas, en dénotant par $r$ la valeur commune des deux rangs, les solutions dépendent des paramètres libres de $n - r$ :

- si $r = n$, le système a **exactement une solution** ;
- Si $r < n$, le système a **infiniment de solutions**, et on dit qu’il a $\infty^{n - r}$ d’entre eux.

Le théorème répond aux deux questions préliminaires sur un système, à savoir s’il a des solutions et combien, avec seulement le calcul de deux rangs. Puisque $A$ est une sous-matrice de $(A \mid b)$, il tient toujours que $\operatorname{rk} A \leq \operatorname{rk} (A \mid b) \leq \operatorname{rk} A + 1$, il y a donc deux cas possibles : des rangs égaux, ou le rang de la matrice augmentée plus grande par un.

:::dimostrazione
Réduire $(A \mid b)$ à une matrice échelon $(S \mid c)$ par des opérations sur les lignes élémentaires. Les mêmes opérations, limitées aux premières colonnes $n$, réduisent $A$ à la matrice échelon $S$. Par le théorème sur les systèmes équivalents, le système $S x = c$ a les mêmes solutions que $A x = b$ ; par le théorème sur le rang et la réduction à l’échelon $\operatorname{rk} A = \operatorname{rk} S$ et $\operatorname{rk} (A \mid b) = \operatorname{rk} (S \mid c)$, et ces rangs sont le nombre de pivots.

Les pivots de $S$ sont les pivots de $(S \mid c)$ qui ne sont pas dans la dernière colonne. Par conséquent, $\operatorname{rk} (S \mid c) = \operatorname{rk} S + 1$ si et seulement si la dernière colonne contient un pivot, c’est-à-dire si et seulement si une ligne $(0 \ \cdots \ 0 \mid c_i)$ avec $c_i \neq 0$ apparaît ; dans ce cas, le système contient l’équation $0 = c_i$ et est incompatible.

Si au contraire les rangs sont tous deux égaux à $r$, chaque ligne non nulle a son pivot dans une colonne de $S$. Les variables de pivot $r$ sont trouvées par substitution en fonction de l’autre $n - r$, qui reste libre, et à chaque choix de valeurs des variables libres correspond exactement à une solution. Par conséquent, la solution est unique si $r = n$, alors que si $r < n$ les solutions sont infiniment nombreuses et dépendent des paramètres $n - r$.
:::
::::

:::richiamo{titolo="Opérations élémentaires et systèmes équivalents"}
Si $(A' \mid b')$ est obtenu à partir de $(A \mid b)$ par des opérations sur les lignes élémentaires, alors $A x = b$ et $A' x = b'$ ont les mêmes solutions.
:::

:::richiamo{titolo="Rang et réduction à la forme échelonnée"}
Les opérations sur les lignes élémentaires ne changent pas le rang. Le rang d’une matrice sous forme échelonnée est le nombre de ses pivots.
:::

:::esempio{titolo="Un système incompatible"}
$$
\begin{cases}
x + y + z = 2 \\[4pt]
x - y + 3z = 0 \\[4pt]
2x + 4z = 1
\end{cases}
$$
La troisième ligne de $A$ est la somme des deux premières, donc $\det A = 0$, alors que le mineur $\begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -2$ est non nul ; donc $\operatorname{rk} A = 2$. Dans la matrice augmentée, le mineur bordé obtenu avec la troisième ligne et la colonne de termes constants est égale
$$
\begin{vmatrix}
1 & 1 & 2 \\
1 & -1 & 0 \\
2 & 0 & 1
\end{vmatrix}
= -1 - 1 + 4 = 2 \neq 0,
$$
donc $\operatorname{rk} (A \mid b) = 3 \neq \operatorname{rk} A$ et le système est **Incompatibilité**. La raison peut également être lue à partir des équations : la somme des deux premiers donne $2x + 4z = 2$, ce qui contredit la troisième.
:::

:::osservazione{#incognite-libere titolo="Choix des variables libres"}
Lorsque le rang commun $r$ a été trouvé avec un $M$ mineur non nul de l’ordre $r$, le système est résolu en trois étapes.

- Gardez les équations $r$ correspondant aux lignes de $M$ ; les autres sont des conséquences de celles-ci et sont rejetées.
- Les inconnus correspondant aux colonnes de $M$ restent à gauche, les autres $n - r$ se déplacent à droite et deviennent des paramètres.
- Le système $r \times r$ résultant a un déterminant $M \neq 0$, donc il a exactement une solution pour chaque valeur des paramètres.

Dans le système précédent, avec le terme constant de la troisième équation remplacé par $2$, les deux rangs sont $2$ et il y a des solutions $\infty^{3 - 2} = \infty^1$. Le mineur utilisé concerne les colonnes de $x$ et $y$, donc $z = t$ est libre ; à partir des équations $x + y = 2 - t$ et $x - y = -3t$, on obtient $x = 1 - 2t$, $y = 1 + t$, et les solutions sont $(1 - 2t, \, 1 + t, \, t)$ avec $t \in \mathbb{R}$.
:::

## Règle de Cramer

::::teorema{#regola-di-cramer titolo="Règle de Cramer"}
Soit $A x = b$ un système d’équations $n$ dans des inconnues $n$ avec $\det A \neq 0$. Ensuite, le système a **exactement une solution**, donné par
$$
x_j = \frac{\det A_j}{\det A}, \qquad j = 1, \dots, n,
$$
où $A_j$ est la matrice obtenue à partir de $A$ en remplaçant la colonne $j$ par la colonne $b$ de termes constants. La règle donne à chaque inconnu un rapport de déterminants, sans réduire à la forme échelonnée ; elle est pratique pour les systèmes $2 \times 2$ et $3 \times 3$ et quand un seul inconnu est nécessaire. Le calcul complet nécessite des déterminants $n + 1$ de l’ordre $n$, donc pour l’élimination de la gaussienne $n \geq 4$ nécessite moins d’opérations.

:::dimostrazione
Comme $\det A \neq 0$, la matrice $A$ est inversible et le système est équivalent à $x = A^{-1} b$, qui est la solution unique. L’inverse est écrit en termes des cofacteurs $C_{ij}$ des entrées $a_{ij}$ sous $(A^{-1})_{ji} = \dfrac{C_{ij}}{\det A}$, donc
$$
x_j = \sum_{i=1}^{n} (A^{-1})_{ji}\, b_i = \frac{1}{\det A} \sum_{i=1}^{n} b_i\, C_{ij} .
$$
D’autre part, $A_j$ diffère de $A$ seulement dans la colonne $j$, et les cofacteurs des entrées de cette colonne ne dépendent pas de la colonne elle-même, de sorte que dans $A_j$, ils sont toujours le $C_{ij}$. L’expansion de la Laplace de $\det A_j$ le long de la colonne $j$ donne donc $\det A_j = \sum_{i} b_i\, C_{ij}$ et remplace la revendication.
:::
::::

:::richiamo{titolo="Calcul de l’inverse par les cofacteurs"}
Si $A \in M_n(\mathbb{R})$ et $\det A \neq 0$, alors $A$ est inversible et $(A^{-1})_{ji} = \dfrac{C_{ij}}{\det A}$, où $C_{ij}$ est le cofacteur de $a_{ij}$.
:::

:::richiamo{titolo="Développement de Laplace suivant une colonne"}
Pour chaque $A \in M_n(\mathbb{R})$ et chaque colonne $j$, nous avons $\det A = \sum_{i=1}^{n} a_{ij}\, C_{ij}$.
:::

:::esempio
$$
\begin{cases}
2x + y = 5 \\[4pt]
x - 3y = -1
\end{cases}
\qquad
\det A =
\begin{vmatrix}
2 & 1 \\
1 & -3
\end{vmatrix}
= -7 \neq 0
$$
$$
x = \frac{1}{-7}
\begin{vmatrix}
5 & 1 \\
-1 & -3
\end{vmatrix}
= \frac{-14}{-7} = 2,
\qquad
y = \frac{1}{-7}
\begin{vmatrix}
2 & 5 \\
1 & -1
\end{vmatrix}
= \frac{-7}{-7} = 1
$$
La solution est $(2, 1)$, comme on peut le vérifier par substitution : $4 + 1 = 5$ et $2 - 3 = -1$.
:::

:::attenzione
La règle exige l’hypothèse $\det A \neq 0$. Si $\det A = 0$, les rapports ne sont pas définis et le système peut être incompatible ou admettre plusieurs solutions. Le système formé par $x + y = 1$ et $2x + 2y = 3$ est incompatible, tandis que celui formé par $x + y = 1$ et $2x + 2y = 2$ admet une infinité de solutions $(1 - t, t)$. Dans les deux cas, $\det A = 0$ et décider d’une application, **Théorème de Rouché-Capelli**.
:::

## Systèmes homogènes et structure des solutions

:::definizione{#sistema-omogeneo titolo="Système homogène"}
Le système $A x = b$ est appelé **homogène** si $b = 0$, c’est-à-dire si tous les termes constants sont zéro. Un système homogène est toujours compatible, car $x = 0$ est une solution, appelée **une solution triviale**. Nous indiquons par
$$
S_0 = \{ x \in \mathbb{R}^n : A x = 0 \}
$$
sa solution set. Étant donné tout système $A x = b$, le système $A x = 0$ avec la même matrice de coefficients est appelé le **système homogène associé**.
:::

::::teorema{#soluzioni-non-banali titolo="Solutions non triviales d’un système homogène"}
Soit $A \in M_{m,n}(\mathbb{R})$. Le système homogène $A x = 0$ a des solutions autres que la solution triviale si et seulement si $\operatorname{rk} A < n$ ; dans ce cas il y a des solutions $\infty^{n - \operatorname{rk} A}$. Si $A$ est carré, cela se produit seulement si $\det A = 0$. En particulier, un système homogène avec plus d’inconnus que d’équations, $n > m$, a *toujours* des solutions non triviales, puisque $\operatorname{rk} A \leq m < n$.

:::dimostrazione
Ajouter une colonne nulle ne change pas le rang, car chaque mineur qui contient cette colonne est zéro ; donc $\operatorname{rk} (A \mid 0) = \operatorname{rk} A$. Par le théorème Rouché-Capelli la solution est unique, et alors c’est la solution triviale, si et seulement si $\operatorname{rk} A = n$, alors qu’il y a des solutions $\infty^{n - \operatorname{rk} A}$ si $\operatorname{rk} A < n$. Pour $A$ carré de l’ordre $n$, la condition $\operatorname{rk} A < n$ est équivalente à $\det A = 0$, par les propriétés du rang.
:::
::::

:::osservazione{#spazio-delle-soluzioni-omogenee titolo="Espace des solutions d’un système homogène"}
Si $u$ et $v$ sont des solutions de $A x = 0$ et $\alpha \in \mathbb{R}$, alors $A(u + v) = Au + Av = 0$ et $A(\alpha u) = \alpha\, Au = 0$, donc $S_0$ est fermé sous addition et multiplication scalaire. $S_0$ est donc un **sous-espace** de $\mathbb{R}^n$, de dimension $n - \operatorname{rk} A$, et c’est le noyau de l’application linéaire $x \mapsto A x$ ; voir les sujets sur les espaces vectoriels et les applications linéaires. Dans les calculs, les solutions sont écrites sous forme de combinaisons linéaires de vecteurs $n - \operatorname{rk} A$, un pour chaque paramètre libre, et ces vecteurs forment une base de $S_0$.
:::

:::esempio
$$
\begin{cases}
x + y - z = 0 \\[4pt]
2x - y + z = 0
\end{cases}
$$
L’ajout des deux équations donne $3x = 0$, donc $x = 0$, et la première donne $y = z$. En posant $z = t$, les solutions sont
$$
S_0 = \{ t\,(0, 1, 1) : t \in \mathbb{R} \} = \langle (0, 1, 1) \rangle,
$$
en accord avec le théorème, puisque $\operatorname{rk} A = 2$ et il existe des solutions $\infty^{3 - 2} = \infty^1$.
:::

::::teorema{#struttura-delle-soluzioni titolo="Structure des solutions"}
Soient $A x = b$ un système compatible, $x_0$ l’une de ses solutions, appelée **solution particulière**, et $S_0$ l’ensemble des solutions du système homogène associé. Ensuite, la solution de $S$ de $A x = b$ est
$$
S = x_0 + S_0 = \{ x_0 + y : y \in S_0 \} .
$$
Toutes les solutions sont donc obtenues à partir d’une seule solution, en ajoutant les solutions du système homogène associé. Un système compatible admet donc soit une solution unique, soit une infinité de solutions. Il a autant de solutions que $A x = 0$.

:::dimostrazione
Soit $x \in S$. $A(x - x_0) = Ax - Ax_0 = b - b = 0$, donc $y = x - x_0$ appartient à $S_0$ et $x = x_0 + y$. Inversement, si $y \in S_0$, alors $A(x_0 + y) = A x_0 + A y = b + 0 = b$, donc $x_0 + y \in S$. Les deux inclusions donnent l’égalité.
:::
::::

:::esempio
Le système
$$
\begin{cases}
x + y - z = 1 \\[4pt]
2x - y + z = 2
\end{cases}
$$
a le même système homogène associé que l’exemple précédent. L’ajout des équations donne $3x = 3$, donc $x = 1$ et $y = z$ ; les solutions sont
$$
(1, t, t) = (1, 0, 0) + t\,(0, 1, 1), \qquad t \in \mathbb{R},
$$
c’est-à-dire la solution particulière $(1, 0, 0)$ plus les solutions du système homogène. Géométriquement, $S_0$ est une droite à travers l’origine et $S$ est la droite parallèle à $(1, 0, 0)$. Dans le plan, il en va de même pour une seule équation en deux inconnues, comme le montre la figure pour $x - 2y = 2$.

::grafico{f="x/2-1;x/2" vettori="0,0,2,0,x₀;0,0,2,1,v" punti="2,0,pieno" etichette="3.4,0.3,S;-2.6,-0.75,S₀" xmin=-3 xmax=5 ymin=-3 ymax=2.5 uguale=1 titolo="Les solutions de $x - 2y = 2$ (en couleur) forment la droite parallèle à la droite de solutions de $x - 2y = 0$ (en pointillés) à travers la solution particulière $x_0 = (2, 0)$ : $S = \{ (2, 0) + t\,(2, 1) : t \in \mathbb{R} \}$"}

:::

## Systèmes dépendant d’un paramètre<span id="systèmes-avec-un-paramètre"></span>

:::osservazione{#discussione-con-parametro titolo="Discussion d’un système linéaire selon les valeurs d’un paramètre"}
**Analyse** un système dépendant d’un paramètre réel $k$ consiste à déterminer, pour chaque valeur de $k$, si le système est compatible et, le cas échéant, à trouver le nombre et l’expression des solutions. Pour un système carré, avec des équations $n$ dans des inconnues $n$, la procédure comporte trois étapes.

- Calculer $\det A$ en fonction de $k$ et déterminer ses zéros.
- Pour les valeurs de $k$ avec $\det A \neq 0$, nous avons $\operatorname{rk} A = \operatorname{rk}(A \mid b) = n$, donc le système est uniquement solvable ; la solution est trouvée par la règle de Cramer ou par élimination gaussienne.
- Pour chacune des valeurs avec $\det A = 0$, remplacer la valeur dans le système et appliquer le théorème Rouché-Capelli au système numérique résultant.

Si le système n’est pas carré, calculez les rangs de $A$ et de $(A \mid b)$ en tant que fonctions de $k$, avec le théorème des mineurs bordés ou avec la réduction à la forme échelonnée.
:::

:::esempio{titolo="Analyse complète"}
$$
\begin{cases}
x + y + z = 1 \\[4pt]
-x + ky + z = 1 \\[4pt]
x + y + kz = 1
\end{cases}
\qquad
\det A =
\begin{vmatrix}
1 & 1 & 1 \\
-1 & k & 1 \\
1 & 1 & k
\end{vmatrix}
= (k^2 - 1) + (k + 1) + (-1 - k) = k^2 - 1
$$
Le déterminant disparaît pour $k = 1$ et pour $k = -1$.

- Si $k \neq \pm 1$, le système est **à solution unique**. La soustraction de la première équation de la troisième donne $(k - 1) z = 0$, donc $z = 0$ puisque $k \neq 1$ ; ajouter les deux premières feuilles $(k + 1) y = 2$. La solution est
$$
\left( \frac{k - 1}{k + 1}, \ \frac{2}{k + 1}, \ 0 \right).
$$
- Si $k = 1$, la troisième équation coïncide avec la première. Le $\begin{vmatrix} 1 & 1 \\ -1 & 1 \end{vmatrix} = 2$ mineur est non nul, donc $\operatorname{rk} A = \operatorname{rk} (A \mid b) = 2$ et il y a des solutions $\infty^1$. La soustraction de la deuxième équation de la première donne $2x = 0$, donc les solutions sont $(0, \, 1 - t, \, t)$ avec $t \in \mathbb{R}$.
- Si $k = -1$, les colonnes de $y$ et $z$ dans les deux premières lignes donnent le $\begin{vmatrix} 1 & 1 \\ -1 & 1 \end{vmatrix} = 2 \neq 0$ mineur, donc $\operatorname{rk} A = 2$. Sa limite mineure dans la matrice augmentée avec la troisième ligne et la colonne de termes constants est égale à $\begin{vmatrix} 1 & 1 & 1 \\ -1 & 1 & 1 \\ 1 & -1 & 1 \end{vmatrix} = 4 \neq 0$, donc $\operatorname{rk} (A \mid b) = 3$ et le système est **Incompatibilité**.
:::

:::attenzione
Dans la réduction, la division par une expression contenant le paramètre exige que l’expression soit non nulle, et les valeurs qui la font disparaître doivent être étudiées séparément. Dans l’exemple précédent, l’équation $(k - 1) z = 0$ ne donne $z = 0$ que pour $k \neq 1$ ; pour $k = 1$, elle devient $0 = 0$, ce qui est satisfait par chaque $z$, et en effet pour $k = 1$, les solutions ont $z = t$ arbitraire. De même, $R_i \to (k - 1)\, R_i$ est une opération élémentaire uniquement pour $k \neq 1$.
:::

:::osservazione{#sistemi-sovradeterminati titolo="Systèmes comportant plus d’équations que d’inconnues"}
Si le système a des équations $n + 1$ dans des inconnues de $n$, la matrice augmentée $(A \mid b)$ est carrée de l’ordre $n + 1$, alors que $\operatorname{rk} A \leq n$. Par conséquent, si $\det (A \mid b) \neq 0$ alors $\operatorname{rk} (A \mid b) = n + 1 > \operatorname{rk} A$ et le système est incompatible. La condition $\det (A \mid b) = 0$ est donc *nécessaire* pour la cohérence, et les valeurs du paramètre qui le satisfont sont étudiées une par une. Pour le système formé par $x + y = 1$, $x - y = 3$ et $x + 2y = k$, nous avons
$$
\det (A \mid b) =
\begin{vmatrix}
1 & 1 & 1 \\
1 & -1 & 3 \\
1 & 2 & k
\end{vmatrix}
= -2k,
$$
donc le système ne peut être compatible que pour $k = 0$. Pour $k = 0$ les deux premières équations donnent $(2, -1)$, qui satisfait également le troisième, et puisque $\operatorname{rk} A = 2$ c’est la **solution unique**.

::grafico{f="1-x;x-3;-x/2" punti="2,-1,pieno" etichette="-1.9,3.4,x + y = 1;3.9,0.25,x − y = 3;-1.9,1.4,x + 2y = 0" xmin=-2 xmax=5 ymin=-3.5 ymax=4 uguale=1 titolo="Pour $k = 0$, les lignes $x + y = 1$, $x - y = 3$ et $x + 2y = 0$ passent toutes par $(2, -1)$ ; pour $k \neq 0$, la troisième ligne ne passe pas par ce point et le système est incompatible."}

:::
