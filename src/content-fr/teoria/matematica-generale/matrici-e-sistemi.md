---
titolo: "Matrices, déterminants et systèmes linéaires"
sommario: "Calcul matriciel, déterminants, matrices inverses et rang. Étudier l’existence et le calcul des solutions d’un système linéaire en utilisant la règle de Cramer, le théorème de Rouché-Capelli et l’élimination de Gauss, y compris pour les systèmes à paramètre. Les applications portent sur l’équilibre de deux marchés et le modèle de Leontief."
---

## Matrices et opérations

:::definizione{#matrice titolo="Matrice"}
De taille $m \times n$, une **matrice** est un tableau de nombres réels disposés sur $m$ lignes et $n$ colonnes.
$$
A = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix} .
$$
Le nombre $a_{ij}$ est le **entrée** en position $(i, j)$, à la ligne $i$ et à la colonne $j$. La matrice peut également être écrite $A = (a_{ij})$. Une matrice $1 \times n$ est une matrice **vectorielle de la ligne** et une matrice $m \times 1$ est une matrice **vectorielle colonne**. Par exemple,
$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}
$$
est une matrice $2 \times 3$ avec $a_{12} = 2$ et $a_{23} = 4$. Une matrice peut contenir les coefficients d’un système linéaire ou représenter des données disposées dans un tableau.
:::

:::definizione{#somma-e-prodotto-per-scalare titolo="Addition de matrices et multiplication par un scalaire"}
Soient $A = (a_{ij})$ et $B = (b_{ij})$ deux matrices $m \times n$ et laisser $\lambda \in \mathbb{R}$. Les **somme** $A + B$ et **multiplication par le scalaire** $\lambda$ sont définis comme entrées par entrées.
$$
A + B = (a_{ij} + b_{ij}),
\qquad
\lambda A = (\lambda\, a_{ij}) .
$$
L’addition n’est définie *que* pour les matrices de même dimension. Il est commutatif et associatif, avec la matrice nulle $O$ comme identité additive. Pour la matrice $A$ dans la définition et $B = \begin{pmatrix} 2 & 0 & 1 \\ -1 & 1 & 2 \end{pmatrix}$, nous avons
$$
A + B = \begin{pmatrix} 3 & 2 & 1 \\ 2 & 0 & 6 \end{pmatrix},
\qquad
2A = \begin{pmatrix} 2 & 4 & 0 \\ 6 & -2 & 8 \end{pmatrix} .
$$
:::

:::definizione{#prodotto-righe-per-colonne titolo="Multiplication des matrices"}
Soit $A$ une matrice $m \times n$ et $B$ une matrice $n \times p$. Ainsi, le nombre de colonnes de $A$ est égal au nombre de lignes de $B$. Le **produit** $AB$ est une matrice $m \times p$. Pour trouver l’entrée en position $(i, j)$, multipliez les entrées correspondantes à la ligne $i$ de $A$ et à la colonne $j$ de $B$ et ajoutez les produits.
$$
(AB)_{ij} = a_{i1} b_{1j} + a_{i2} b_{2j} + \dots + a_{in} b_{nj} = \sum_{k = 1}^{n} a_{ik}\, b_{kj} .
$$
Pour $A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}$ de taille $2 \times 3$ et $C = \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ -1 & 3 \end{pmatrix}$ de taille $3 \times 2$, le produit $AC$ a la taille $2 \times 2$.
$$
AC = \begin{pmatrix}
1 + 4 + 0 & 0 + 2 + 0 \\
3 - 2 - 4 & 0 - 1 + 12
\end{pmatrix}
= \begin{pmatrix} 5 & 2 \\ -3 & 11 \end{pmatrix} .
$$
Par contre, le produit $CA$ est une matrice $3 \times 3$.
:::

:::teorema{#proprieta-del-prodotto titolo="Propriétés de la multiplication des matrices"}
Pour les matrices de dimensions telles que les produits et les sommes soient définis, et pour chaque $\lambda \in \mathbb{R}$, la tenue suivante :

- Associativité : $(AB)C = A(BC)$ ;
- distribution : $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$ ;
- compatibilité avec les scalaires : $(\lambda A)B = A(\lambda B) = \lambda\,(AB)$.

Ces propriétés suivent en comparant les entrées correspondantes des deux côtés. L’associativité nous permet d’écrire $ABC$ sans regrouper les facteurs. Pour une matrice carrée, elle permet également de définir les puissances $A^2 = AA$, $A^3 = AAA$, etc.
:::

:::attenzione
Le produit matriciel n’est *pas* commutatif, même lorsque $AB$ et $BA$ sont tous les deux définis et ont les mêmes dimensions. Par exemple
$$
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
= \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix},
\qquad
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
= \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} .
$$
De plus, le produit de deux matrices *non* nulles peut être la matrice nulle, puisque $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix} = O$. $AB = O$ n’implique donc pas que $A = O$ ou $B = O$.
:::

:::definizione{#trasposta titolo="Transposée d’une matrice"}
Pour une matrice $A$ de taille $m \times n$, son **transposer** est la matrice $A^{T}$ de taille $n \times m$ dont les lignes sont les colonnes de $A$, donc $(A^{T})_{ij} = a_{ji}$. Les identités sont
$$
(A + B)^{T} = A^{T} + B^{T},
\qquad
(\lambda A)^{T} = \lambda A^{T},
\qquad
(AB)^{T} = B^{T} A^{T} ,
$$
et dans la dernière formule, l’ordre des facteurs est inversé. Par exemple $\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}^{T} = \begin{pmatrix} 1 & 3 \\ 2 & -1 \\ 0 & 4 \end{pmatrix}$.
:::

## Matrices carrées

:::definizione{#matrice-quadrata titolo="Matrice carrée et matrice identité"}
Une matrice est **carré** de l’ordre $n$ si elle comporte des lignes $n$ et des colonnes $n$. Les entrées $a_{11}, a_{22}, \dots, a_{nn}$ forment la **diagonale principale**. La **matrice identité** $I_n$ est la matrice carrée de l’ordre $n$ avec $1$ sur la diagonale principale et $0$ ailleurs :
$$
I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix},
\qquad
I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} .
$$
Pour toute matrice carrée $A$ de l’ordre $n$, nous avons $A I_n = I_n A = A$ parce que multiplier $A$ par la colonne $j$ de $I_n$ donne la colonne $j$ de $A$. La matrice identité joue donc le même rôle dans la multiplication de matrices que $1$ pour les nombres.
:::

:::definizione{#matrici-diagonali-e-triangolari titolo="Matrices diagonales et triangulaires"}
Soit $A$ une matrice carrée de l’ordre $n$.

- $A$ est **diagonale** si $a_{ij} = 0$ pour chaque $i \neq j$, c’est-à-dire si les entrées hors diagonale principale sont nulles.
- $A$ est **triangulaire supérieur** si $a_{ij} = 0$ pour chaque $i > j$, c’est-à-dire si les entrées au-dessous de la diagonale principale sont nulles.
- $A$ est **triangulaire inférieure** si $a_{ij} = 0$ pour chaque $i < j$.

Le produit de deux matrices diagonales est diagonale et est obtenu en multipliant les entrées diagonales correspondantes, de sorte que les puissances d’une matrice diagonale peuvent être calculées directement. Par exemple,
$$
\begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}^{3} = \begin{pmatrix} 8 & 0 \\ 0 & -1 \end{pmatrix} .
$$
L’élimination gaussienne transforme une matrice carrée en matrice triangulaire supérieure, dont le déterminant est le produit des entrées diagonales.
:::

:::definizione{#matrice-simmetrica titolo="Matrice symétrique"}
Une matrice carrée $A$ est **symétrique** si $A^{T} = A$, ou équivalent si $a_{ij} = a_{ji}$ pour chaque $i$ et $j$. Ses entrées sont symétriques sur la diagonale principale. Par exemple, $\begin{pmatrix} 1 & 4 \\ 4 & -3 \end{pmatrix}$ est symétrique. Pour toute matrice $B$, la matrice $B B^{T}$ est symétrique parce que $(B B^{T})^{T} = (B^{T})^{T} B^{T} = B B^{T}$. Des matrices symétriques se produisent dans les fonctions de deux variables, où le théorème Hessienne est symétrique par Schwarz.
:::

## Déterminant

:::definizione{#determinante-2x2 titolo="Déterminant d’une matrice 2 × 2"}
Le **déterminant** d’une matrice carrée de l’ordre $2$ est le nombre
$$
\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc ,
$$
à savoir le produit des entrées sur la diagonale principale moins le produit sur l’autre diagonale. Par exemple, $\begin{vmatrix} 4 & 1 \\ 1 & 3 \end{vmatrix} = 12 - 1 = 11$. La valeur absolue du déterminant est la surface du parallélogramme parcourue par les vecteurs de ligne $(a, b)$ et $(c, d)$. En particulier, le déterminant est zéro exactement lorsque les deux droites sont proportionnelles et le parallélogramme se trouve sur une droite.

::grafico{area="3*x;x/4;0;1|3+(x-1)/4;x/4;1;4|3+(x-1)/4;1+3*(x-4);4;5" vettori="0,0,4,1,u;0,0,1,3,v" segmenti="4,1,5,4;1,3,5,4" etichette="2.1,1.9,aire 11" xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 titolo="Le parallélogramme avec les côtés $u = (4, 1)$ et $v = (1, 3)$ a une surface $\begin{vmatrix} 4 & 1 \\ 1 & 3 \end{vmatrix} = 11$"}

:::

:::definizione{#complemento-algebrico titolo="Mineur et cofacteur"}
Soit $A$ une matrice carrée de l’ordre $n \geq 2$. Le **mineure** $M_{ij}$ de l’entrée $a_{ij}$ est le déterminant de la matrice de l’ordre $n - 1$ obtenue à partir de $A$ en supprimant la ligne $i$ et la colonne $j$. Le **cofacteur** de $a_{ij}$ est
$$
A_{ij} = (-1)^{i + j}\, M_{ij} .
$$
Le signe $(-1)^{i + j}$ vaut $+1$ si $i + j$ est pair et $-1$ s’il est impair. Les panneaux alternent dans un motif de tableau de bord commençant par $+$ dans le coin supérieur gauche. Pour $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}$, supprimer la première ligne et la deuxième colonne donne $M_{12} = \begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix} = 4$, donc $A_{12} = -4$.
:::

:::definizione{#determinante titolo="Déterminant d’une matrice carrée"}
Le déterminant d’une matrice carrée de l’ordre $n$ est défini à partir de l’ordre $n - 1$. Pour $n = 1$ on définit $\det (a_{11}) = a_{11}$ ; pour $n \geq 2$
$$
\det A = a_{11} A_{11} + a_{12} A_{12} + \dots + a_{1n} A_{1n} ,
$$
c’est-à-dire que chaque entrée de la première rangée est multipliée par son cofacteur et que les produits sont ajoutés. Pour $n = 2$, nous récupérons $ad - bc$, puisque $A_{11} = d$ et $A_{12} = -c$. Pour la matrice $A$ de la définition précédente
$$
\det A = 2 \begin{vmatrix} 3 & 1 \\ 2 & 4 \end{vmatrix} - 1 \begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix} + 0 = 2 \cdot 10 - 4 = 16 .
$$
:::

:::teorema{#regola-di-sarrus titolo="La règle de Sarrus"}
Pour une matrice carrée de l’ordre $3$, les deux premières colonnes sont copiées à droite. Le déterminant est la somme des produits le long des trois diagonales descendant à droite moins la somme des produits le long des trois diagonales montant à droite :
$$
\det A = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} .
$$
La formule est obtenue en élargissant les trois déterminants $2 \times 2$ de la définition. Pour $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}$, nous avons $\det A = (24 + 0 + 0) - (0 + 4 + 4) = 16$, comme pour la définition. La règle ne s’applique qu’à l’ordre $3$ ; pour l’ordre $4$, on utilise l’extension Laplace.

::grafico{assi=0 uguale=1 etichette="0,2,2;1,2,1;2,2,0;3,2,2;4,2,1;0,1,1;1,1,3;2,1,1;3,1,1;4,1,3;0,0,0;1,0,2;2,0,4;3,0,0;4,0,2" linee="-0.3,2.3 2.3,-0.3;0.7,2.3 3.3,-0.3;1.7,2.3 4.3,-0.3" segmenti="-0.3,-0.3,2.3,2.3;0.7,-0.3,3.3,2.3;1.7,-0.3,4.3,2.3" xmin=-1 xmax=5 ymin=-1 ymax=3 titolo="Règle de Sarrus : les deux premières colonnes sont copiées à droite ; les produits le long des diagonales solides ($24$, $0$, $0$) sont ajoutés, ceux le long des diagonales en tirets ($0$, $4$, $4$) sont soustraits"}

:::

:::teorema{#sviluppo-di-laplace titolo="Développement de Laplace"}
Soit $A$ une matrice carrée de l’ordre $n \geq 2$. Pour chaque ligne $i$ et chaque colonne $j$
$$
\det A = \sum_{k = 1}^{n} a_{ik}\, A_{ik} = \sum_{k = 1}^{n} a_{kj}\, A_{kj} ,
$$
c’est-à-dire que le déterminant peut être élargi le long de la ligne *n’importe lequel* ou de la colonne *n’importe lequel*. Si au contraire les entrées d’une ligne sont multipliées par les cofacteurs d’une autre ligne, la somme est zéro :
$$
\sum_{k = 1}^{n} a_{ik}\, A_{jk} = 0 \qquad \text{pour } i \neq j .
$$
L’expansion le long de la ligne ou de la colonne avec le plus de zéros évite les termes de calcul avec $a_{ik} = 0$. La deuxième formule élargit le déterminant d’une matrice avec deux lignes égales, puisque la ligne $i$ est répétée au lieu de la ligne $j$. Ce déterminant est zéro. La preuve est couverte dans le chapitre des déterminants de l’algèbre linéaire.
:::

:::esempio{titolo="Déterminant de l’ordre 4"}
Dans la matrice
$$
A = \begin{pmatrix} 1 & 0 & 2 & 0 \\ 3 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 1 & 0 & 1 & 2 \end{pmatrix}
$$
la quatrième colonne a une seule entrée non nulle, $a_{44} = 2$, avec le signe $(-1)^{4 + 4} = +1$. L’expansion le long de la quatrième colonne et ensuite le long de la première ligne donne
$$
\begin{aligned}
\det A &= 2 \begin{vmatrix} 1 & 0 & 2 \\ 3 & 1 & 0 \\ 0 & 2 & 1 \end{vmatrix} \\[6pt]
&= 2 \left( 1 \cdot (1 - 0) - 0 + 2 \cdot (6 - 0) \right) \\[6pt]
&= 2 \cdot 13 = 26 .
\end{aligned}
$$
:::

:::teorema{#determinante-triangolare titolo="Déterminant d’une matrice triangulaire"}
Le déterminant d’une matrice triangulaire, supérieure ou inférieure, et en particulier d’une matrice diagonale, est le produit des entrées de la diagonale principale :
$$
\det A = a_{11}\, a_{22} \cdots a_{nn} .
$$
Pour une matrice triangulaire supérieure, l’expansion le long de la première colonne ne laisse que la contribution possible de $a_{11}$. Son mineur est de nouveau triangulaire supérieur, donc répéter l’expansion donne le produit des entrées diagonales. En particulier, $\det I_n = 1$, et par exemple $\begin{vmatrix} 2 & 5 & -1 \\ 0 & 3 & 7 \\ 0 & 0 & -1 \end{vmatrix} = -6$.
:::

## Propriétés du déterminant

:::teorema{#proprieta-del-determinante titolo="Propriétés du déterminant"}
Soit $A$ une matrice carrée de l’ordre $n$. Les propriétés suivantes sont maintenues.

- $\det A^{T} = \det A$ ; donc chaque propriété indiquée pour les lignes détient également pour les colonnes.
- Si $A$ a une ligne zéro ou deux lignes égales ou proportionnelles, alors $\det A = 0$.
- Le fait de changer deux lignes change le signe du déterminant.
- Multiplier une ligne par $\lambda$ multiplie le déterminant par $\lambda$ ; par conséquent $\det(\lambda A) = \lambda^{n} \det A$.
- L’ajout d’un multiple d’une ligne à une autre ne change pas le déterminant.

La dernière propriété permet de créer des zéros dans une colonne sans changer le déterminant, et d’arriver à une matrice triangulaire. Pour la preuve, voir le sujet sur les déterminants dans l’algèbre linéaire.
:::

:::esempio{titolo="Calcul par opérations sur les lignes"}
Pour $\begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 3 & 5 \end{pmatrix}$, soustrayez deux fois la première ligne de la deuxième ligne et la première ligne de la troisième. Puis soustraire la nouvelle deuxième ligne de la troisième. Chaque opération conserve le déterminant, donc
$$
\begin{vmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 3 & 5 \end{vmatrix}
= \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}
= \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{vmatrix}
= 1 .
$$
Le dernier déterminant est celui d’une matrice triangulaire, et il est égal au produit $1 \cdot 1 \cdot 1$.
:::

:::teorema{#teorema-di-binet titolo="Multiplication du déterminant (théorème de Binet)"}
Soient $A$ et $B$ soient des matrices carrées du même ordre. Alors
$$
\det(AB) = \det A \cdot \det B .
$$
Il s’ensuit que $\det(AB) = \det(BA)$, bien qu’en général $AB \neq BA$, et que $\det(A^{k}) = (\det A)^{k}$. Par exemple, avec $\det A = 3$ et $\det B = -2$, nous obtenons $\det(A^{2} B) = 9 \cdot (-2) = -18$. Pour la preuve, voir le sujet sur les déterminants dans l’algèbre linéaire.
:::

:::attenzione
Le déterminant n’est *pas* additif. Avec $A = B = I_2$, nous avons $\det(A + B) = \det(2 I_2) = 4$, alors que $\det A + \det B = 2$. De la même manière, $\det(2A) = 2^{n} \det A$, et non $2 \det A$.
:::

## Matrice inverse

:::definizione{#matrice-inversa titolo="Matrice inverse"}
Une matrice carrée $A$ de l’ordre $n$ est **inverse** s’il existe une matrice $B$ de l’ordre $n$ telle que
$$
AB = BA = I_n .
$$
Si une telle matrice $B$ existe, elle est unique. Il est le **inverse** de $A$ et est indiqué par $A^{-1}$. L’associativité donne un caractère unique parce que si $C$ satisfait également $AC = CA = I_n$, alors $C = C\,(AB) = (CA)\,B = B$. Inverses résolvent les équations de matrice. Par exemple, à partir de $AX = B$, la multiplication gauche par $A^{-1}$ donne $X = A^{-1} B$.
:::

::::teorema{#esistenza-inversa titolo="Existence et calcul de l’inverse"}
Une matrice carrée $A$ est inversible si et seulement si $\det A \neq 0$. Dans ce cas
$$
A^{-1} = \frac{1}{\det A}
\begin{pmatrix}
A_{11} & A_{21} & \cdots & A_{n1} \\
A_{12} & A_{22} & \cdots & A_{n2} \\
\vdots & \vdots & & \vdots \\
A_{1n} & A_{2n} & \cdots & A_{nn}
\end{pmatrix} ,
$$
Ainsi, l’entrée en position $(i, j)$ de l’inverse est $\dfrac{A_{ji}}{\det A}$. Formez la matrice de cofacteur, la transposez et diviser par $\det A$. Pour $n = 2$, la formule devient
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix},
\qquad ad - bc \neq 0 ,
$$
Ainsi, les entrées de la diagonale principale sont échangées et les deux autres signes de changement. Par exemple $\begin{pmatrix} 4 & 1 \\ 1 & 3 \end{pmatrix}^{-1} = \dfrac{1}{11} \begin{pmatrix} 3 & -1 \\ -1 & 4 \end{pmatrix}$.

:::dimostrazione
Chaque entrée du produit de $A$ et la transposition de sa matrice de cofacteur, indiquée par $\operatorname{adj} A$, est une expansion Laplace. Si $A$ est inversible, **Le théorème de Binet,** donne $\det A \cdot \det A^{-1} = \det I_n = 1$, donc $\det A \neq 0$. Inversement, supposons $\det A \neq 0$. La position $(i, j)$ du produit $A \cdot \operatorname{adj} A$ est
$$
\sum_{k = 1}^{n} a_{ik}\, A_{jk} .
$$
Pour $i = j$, la somme est l’expansion de $\det A$ le long de la ligne $i$. Pour $i \neq j$, la deuxième formule **Développement de Laplace** donne zéro. Par conséquent, $A \cdot \operatorname{adj} A = \det A \cdot I_n$. L’expansion des colonnes donne $\operatorname{adj} A \cdot A = \det A \cdot I_n$ de la même manière. La division par $\det A \neq 0$ montre que $\dfrac{1}{\det A} \operatorname{adj} A$ est l’inverse de $A$.
:::
::::

:::esempio{titolo="Inverse d’une matrice de l’ordre 3"}
Pour $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$, l’expansion le long de la première colonne donne $\det A = 1 \cdot (1 - 1) + 1 \cdot (2 - 1) = 1 \neq 0$, donc $A$ est inversible. Les cofacteurs sont :
$$
\begin{aligned}
&A_{11} = 0, \quad A_{12} = 1, \quad A_{13} = -1, \\[4pt]
&A_{21} = -1, \quad A_{22} = 0, \quad A_{23} = 1, \\[4pt]
&A_{31} = 1, \quad A_{32} = -1, \quad A_{33} = 1 ,
\end{aligned}
$$
et de transposer leur matrice que nous obtenons
$$
A^{-1} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 1 \end{pmatrix} .
$$
La première ligne de $A$ fois la première colonne de $A^{-1}$ donne $0 + 2 - 1 = 1$, et la première ligne de $A$ fois la deuxième colonne donne $-1 + 0 + 1 = 0$.
:::

:::teorema{#proprieta-dell-inversa titolo="Propriétés de l’inverse"}
Laisser les matrices $A$ et $B$ être inversées carrées du même ordre. Ensuite, $AB$, $A^{T}$ et $A^{-1}$ sont inversibles et
$$
(AB)^{-1} = B^{-1} A^{-1},
\qquad
(A^{T})^{-1} = (A^{-1})^{T},
\qquad
\det(A^{-1}) = \frac{1}{\det A} .
$$
La première formule est vérifiée avec le produit, puisque $(AB)(B^{-1}A^{-1}) = A\,(B B^{-1})\,A^{-1} = A A^{-1} = I_n$ ; quant à la transposition, l’ordre des facteurs est inversé. Le troisième fait suite au théorème de Binet appliqué à $A A^{-1} = I_n$.
:::

## Rang

:::definizione{#rango titolo="Mineurs et rang"}
Soit $A$ une matrice $m \times n$. Un **mineur de l’ordre** $k$ de $A$ est le déterminant d’une matrice carrée $k \times k$ obtenue en choisissant les lignes $k$ et les colonnes $k$ de $A$. Le **rank** $\operatorname{rk} A$ est l’ordre le plus large d’un mineur non nul de $A$, et la matrice nulle a rang $0$. Nous avons toujours $\operatorname{rk} A \leq \min(m, n)$, et une matrice carrée de l’ordre $n$ a rang $n$ si et seulement si $\det A \neq 0$.
:::

:::esempio{titolo="Déterminer le rang à l’aide des mineurs"}
Pour $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{pmatrix}$ la seule mineure de l’ordre $3$ est $\det A$, ce qui est zéro parce que la deuxième ligne est deux fois la première. Le mineur de l’ordre $2$ formé par les première et troisième lignes et par les deux premières colonnes est
$$
\begin{vmatrix} 1 & 2 \\ 1 & 0 \end{vmatrix} = -2 \neq 0 ,
$$
donc $\operatorname{rk} A = 2$.
:::

:::teorema{#teorema-degli-orlati titolo="Théorème des mineurs bordants"}
Soit $M$ un mineur non nul de l’ordre $r$ d’une matrice $A$. Si tous les mineurs de l’ordre $r + 1$ qui contiennent $M$, appelé le **mineurs frontaliers** de $M$, sont zéro, alors $\operatorname{rk} A = r$. Les mineurs frontaliers sont obtenus en ajoutant à $M$ une rangée et une colonne de $A$ ; pour une matrice $3 \times 4$ avec un mineur non nul de l’ordre $2$, par exemple, $2$ mineurs frontaliers suffit au lieu des mineurs $4$ de l’ordre $3$. Pour la preuve, voir le sujet sur les systèmes linéaires et rang dans l’Algèbre linéaire.
:::

:::definizione{#matrice-a-scala titolo="Forme échelonnée"}
Une matrice est en **ligne échelon** si la première entrée non nulle de chaque ligne non nulle, appelée son **pivot**, se trouve strictement à droite du pivot au-dessus, et toute ligne zéro se trouve en bas. Chaque entrée sous un pivot est donc zéro. Par exemple,
$$
\begin{pmatrix} 1 & 2 & -1 & 3 \\ 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}
$$
est en ligne échélon, avec pivot $1$ dans la première colonne et $3$ dans la troisième. Le rang d’une matrice sous forme d’échelon de rangée est le **nombre de lignes non nulles**, car les rangées avec les pivots et les colonnes des pivots forment un mineur triangulaire avec des entrées diagonales non nul, tandis que chaque mineur plus grand contient une rangée zéro.

::grafico{assi=0 uguale=1 etichette="0,2,1;1,2,2;2,2,-1;3,2,3;0,1,0;1,1,0;2,1,3;3,1,1;0,0,0;1,0,0;2,0,0;3,0,0" linee="-0.5,2.5 -0.5,1.5 1.5,1.5 1.5,0.5 3.5,0.5" xmin=-1 xmax=4 ymin=-1 ymax=3 titolo="Dans cette matrice en rangée, les pivots $1$ et $3$ se trouvent juste au-dessus de l’escalier, et toutes les entrées au-dessous sont zéro. Il y a deux lignes non nul, donc le rang est $2$"}

:::

:::teorema{#riduzione-a-scala titolo="Échelonnement par lignes"}
Le **opérations de ligne élémentaire** sur une matrice sont

- échange de deux lignes ;
- en multipliant une ligne par un scalaire non nul ;
- ajouter un multiple d’une rangée à une autre rangée.

Les opérations de rangée élémentaire préservent le rang, et finalement beaucoup de telles opérations mettent toute matrice en forme de rangée échelon par **Élimination gaussienne**. Par exemple, dans $\begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & 7 \\ 1 & 2 & 2 & 4 \end{pmatrix}$, soustrayez deux fois la première ligne de la deuxième et la première ligne de la troisième pour obtenir les lignes $(0, 0, 3, 1)$ et $(0, 0, 3, 1)$. Soustraire la deuxième ligne de la troisième donne alors la matrice en ligne échelon dans la définition, donc le rang est $2$. L’invariance du rang découle des propriétés du déterminant. La démonstration figure dans le chapitre d’algèbre linéaire consacré aux systèmes linéaires et au rang.
:::

## Systèmes linéaires et règle de Cramer

:::definizione{#sistema-lineare titolo="Écriture matricielle d’un système linéaire"}
Un **système linéaire** des équations $m$ dans les inconnues $n$ $x_1, \dots, x_n$ est
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = b_1 \\[4pt]
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = b_2 \\[4pt]
\quad \vdots \\[4pt]
a_{m1} x_1 + a_{m2} x_2 + \dots + a_{mn} x_n = b_m
\end{cases}
$$
Les nombres $a_{ij}$ forment la **matrice de coefficients** $A$ de la taille $m \times n$, et les termes constants forment le vecteur de colonne $b$. Avec le vecteur de colonne $x$ des inconnus, le système prend la **forme matricielle**
$$
A x = b ,
$$
parce que le produit de la ligne $i$ de $A$ et du vecteur de colonne $x$ est le côté gauche de l’équation $i$. La colonne **matrice augmentée** $(A \mid b)$ ajoute la colonne droite à la colonne $A$. Un système est **cohérente** s’il a au moins une solution et **Incohérence** s’il n’en a pas. Un système cohérent a une **solution unique** ou **infiniment de solutions**. C’est **homogène** si $b = 0$, auquel cas le vecteur nul est toujours une solution.
:::

:::osservazione{#sistemi-in-due-incognite titolo="Systèmes de deux équations à deux inconnues"}
Chaque équation $a x + b y = c$, avec $a$ et $b$ non pas les deux zéro, représente une droite dans le plan, et les solutions du système sont les points communs aux deux droites.

- Si les droites se croisent en un point, le système a une solution unique.
- Si les droites sont parallèles et distinctes, le système est incohérent.
- Si les droites coïncident, le système a infiniment de solutions.

Les droites sont parallèles ou coïncident exactement lorsque les coefficients des inconnus sont proportionnels, c’est-à-dire lorsque le déterminant de la matrice des coefficients est zéro. Par exemple, le système formé par $x - 2y = 2$ et $x - 2y = -2$ a un facteur $\begin{vmatrix} 1 & -2 \\ 1 & -2 \end{vmatrix} = 0$ déterminant et des termes constants différents, donc il est incohérent.

::grafico{f="(x-2)/2;(x+2)/2" etichette="4,-1,x − 2y = 2;-3.6,0.6,x − 2y = −2" xmin=-4 xmax=6 ymin=-3 ymax=4 uguale=1 titolo="Les droites $x - 2y = 2$ et $x - 2y = -2$ sont parallèles et distinctes, de sorte que le système formé par les deux équations est incohérent"}

:::

::::teorema{#regola-di-cramer titolo="Règle de Cramer"}
Soit $A x = b$ un système d’équations $n$ dans des inconnues $n$ avec $\det A \neq 0$. Ensuite, le système a la solution unique
$$
x = A^{-1} b,
\qquad
x_j = \frac{\det A_j}{\det A}, \quad j = 1, \dots, n ,
$$
où $A_j$ est la matrice obtenue à partir de $A$ en remplaçant la colonne $j$ par la colonne $b$ des termes constants. La règle est pratique pour les systèmes d’ordre $2$ et $3$ et pour les systèmes avec un paramètre.

:::dimostrazione
Comme $\det A \neq 0$, la matrice $A$ est inversible. Si $x$ est une solution, $Ax = b$ par $A^{-1}$ donne $x = A^{-1} b$. À l’inverse, $x = A^{-1}b$ satisfait $A x = A A^{-1} b = b$. La solution existe donc et est unique. La **formule inverse** donne le composant $j$ de $A^{-1} b$ comme
$$
x_j = \frac{1}{\det A} \sum_{i = 1}^{n} A_{ij}\, b_i .
$$
La somme est le **Développement de Laplace** de $\det A_j$ sur la colonne $j$. Dans cette colonne, $A_j$ contient les entrées $b_i$. Ses autres colonnes sont en accord avec $A$, de sorte que les cofacteurs $A_{ij}$ sont les mêmes. Par conséquent, $x_j = \dfrac{\det A_j}{\det A}$.
:::
::::

:::esempio{titolo="Règle de Cramer pour un système d’ordre 2"}
Pour le système
$$
\begin{cases}
2x + y = 5 \\[4pt]
x - y = 1
\end{cases}
$$
nous avons $\det A = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3 \neq 0$, donc la règle de Cramer s’applique et
$$
x = \frac{\begin{vmatrix} 5 & 1 \\ 1 & -1 \end{vmatrix}}{-3} = \frac{-6}{-3} = 2,
\qquad
y = \frac{\begin{vmatrix} 2 & 5 \\ 1 & 1 \end{vmatrix}}{-3} = \frac{-3}{-3} = 1 .
$$

::grafico{f="5-2*x;x-1" punti="2,1,pieno" etichette="3.4,-1.1,2x + y = 5;4.3,2.4,x − y = 1" xmin=-2 xmax=6 ymin=-2 ymax=6 uguale=1 titolo="Les droites $2x + y = 5$ et $x - y = 1$ ne répondent qu’au point $(2, 1)$, la solution donnée par la règle de Cramer"}

:::

## Théorème de Rouché-Capelli et élimination de Gauss<span id="rouché-capelli-theorem-and-gausss-method"></span>

:::teorema{#metodo-di-gauss titolo="Élimination gaussienne"}
Les opérations de rangée élémentaire sur la matrice augmentée $(A \mid b)$ donnent un système **équivalent** avec les mêmes solutions. Ils correspondent à l’échange de deux équations, multipliant une équation par un scalaire non nul, et ajoutant un multiple d’une équation à une autre. Chaque opération est réversible par une autre de la même nature. **Élimination gaussienne** met la matrice augmentée en ligne échelon et résout le système résultant par substitution de dos, à partir de la dernière équation. Par exemple,
$$
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 1 & 2 & 3 & 3 \\ 2 & 3 & 4 & 5 \end{array} \right)
\longrightarrow
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 1 \\ 0 & 1 & 2 & 1 \end{array} \right)
\longrightarrow
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 0 & 0 \end{array} \right),
$$
où la première rangée a été soustraite de la deuxième, deux fois la première de la troisième et enfin la deuxième de la troisième. Les équations $x + y + z = 2$ et $y + 2z = 1$ restent ; en posant $z = t$, nous obtenons $y = 1 - 2t$ et ensuite $x = 2 - y - z = 1 + t$. Les solutions sont $(1 + t,\ 1 - 2t,\ t)$ avec $t \in \mathbb{R}$.
:::

::::teorema{#rouche-capelli titolo="Théorème de Rouché-Capelli"}
Un système linéaire $A x = b$ dans les inconnues de $n$ est cohérent si et seulement si
$$
\operatorname{rk} A = \operatorname{rk}(A \mid b) .
$$
Dans ce cas, laissez $r$ être le rang commun.

- si $r = n$ le système a une solution unique ;
- si $r < n$, le système a infiniment de solutions avec des paramètres libres de $n - r$, désignés par $\infty^{n - r}$.

Ce critère du rang permet de déterminer l’existence et le nombre de solutions sans résoudre le système. Dans l’exemple d’élimination gaussienne, la matrice de coefficients et la matrice augmentée ont toutes deux le rang $2$ et il y a des inconnues de $3$. Il existe donc infiniment de solutions, désignées par $\infty^{1}$, en accord avec le paramètre $t$ dans l’exemple.

:::dimostrazione
La forme de la ligne échelon rend visible la structure de la solution. L’application de **Élimination gaussienne** à la matrice augmentée donne $(A' \mid b')$. Le système $A' x = b'$ est équivalent à l’original, et les mêmes opérations réduisent $A$ à la matrice $A'$ sous forme d’échelon de ligne. **Échelonnement par lignes** conserve le rang, donc $\operatorname{rk} A = \operatorname{rk} A'$ et $\operatorname{rk}(A \mid b) = \operatorname{rk}(A' \mid b')$, chaque rang étant égal au nombre de lignes non nulles. Les rangs diffèrent exactement lorsque $(A' \mid b')$ a une ligne de la forme $(0 \ \cdots \ 0 \mid c)$ avec $c \neq 0$, ce qui représente l’équation $0 = c$. Dans ce cas, le système est incohérent. Si les deux rangs sont égaux à $r$, il reste des équations $r$, chacune avec un pivot. Les inconnus $n - r$ sans pivots sont libres. Travailler en arrière de la dernière équation détermine ensuite chaque pivot inconnu de façon unique. Les solutions dépendent donc des paramètres $n - r$, avec une solution unique lorsque $r = n$.
:::
::::

:::osservazione{#sistemi-omogenei titolo="Systèmes homogènes"}
Pour un système homogène $A x = 0$ la colonne droite est zéro, donc $\operatorname{rk}(A \mid 0) = \operatorname{rk} A$ et le système est toujours cohérent. Par le théorème Rouché–Capelli, il a des solutions non nulles si et seulement si $\operatorname{rk} A < n$, c’est-à-dire pour un système carré, si et seulement si $\det A = 0$. Par exemple, le système formé par $x + 2y = 0$ et $3x + 6y = 0$ a un déterminant zéro, et ses solutions sont $(-2t, t)$ avec $t \in \mathbb{R}$.
:::

## Systèmes dépendant d’un paramètre<span id="systèmes-avec-un-paramètre"></span>

:::osservazione{#discussione-con-parametro titolo="Discuter un système selon les valeurs du paramètre"}
Lorsque les coefficients ou les termes constants dépendent d’un paramètre $k$, *classement*, le système signifie identifier les valeurs de $k$ pour lesquelles le système a une solution unique, infiniment de solutions, ou aucune solution. Pour un système carré, la procédure est la suivante.

- Calculer $\det A$ en fonction de $k$ et déterminer les valeurs qui le font zéro.
- Pour les valeurs de $k$ avec $\det A \neq 0$, le système a une solution unique, et la solution est trouvée avec la règle de Cramer.
- Pour chaque valeur avec $\det A = 0$, remplacer $k$ dans le système et comparer $\operatorname{rk} A$ et $\operatorname{rk}(A \mid b)$ en utilisant le théorème Rouché-Capelli.

Si le système n’est pas carré, les rangs sont étudiés directement, par exemple avec des mineurs et le théorème des mineurs bordés, ou avec réduction de la rangée.
:::

:::esempio{titolo="Système à deux inconnues dépendant d’un paramètre"}
Classer le système
$$
\begin{cases}
x + k y = 2 \\[4pt]
k x + 4 y = 4
\end{cases}
$$
Le déterminant est $\begin{vmatrix} 1 & k \\ k & 4 \end{vmatrix} = 4 - k^{2}$, qui s’annule pour $k = 2$ et pour $k = -2$.

- Pour $k \neq \pm 2$, le système dispose d’une solution unique. La règle de Cramer donne $x = \dfrac{8 - 4k}{4 - k^{2}} = \dfrac{4}{k + 2}$ et $y = \dfrac{4 - 2k}{4 - k^{2}} = \dfrac{2}{k + 2}$, après avoir annulé le facteur $2 - k \neq 0$.
- À $k = 2$, la deuxième équation $2x + 4y = 4$ est deux fois la première, donc $\operatorname{rk} A = \operatorname{rk}(A \mid b) = 1$. Le système a infiniment de solutions, indiquées par $\infty^{1}$, données par $(2 - 2t,\ t)$.
- Pour $k = -2$, les équations sont $x - 2y = 2$ et $-2x + 4y = 4$. La deuxième équation est équivalente à $x - 2y = -2$. Le $\begin{vmatrix} 1 & 2 \\ -2 & 4 \end{vmatrix} = 8$ mineur de la matrice augmentée est non nul, donc $\operatorname{rk}(A \mid b) = 2 > 1 = \operatorname{rk} A$ et le système est incohérent. Les deux équations représentent les droites parallèles et distinctes $x - 2y = 2$ et $x - 2y = -2$.
:::

## Applications économiques

:::definizione{#equilibrio-due-beni titolo="Équilibre du marché avec deux biens"}
Pour les biens connexes, la demande pour chaque bien dépend également du prix de l’autre bien. Avec la demande et l’offre linéaires dans les prix $p_1$ et $p_2$, **équilibre** est la paire de prix à laquelle la quantité demandée équivaut à la quantité fournie sur les deux marchés.
$$
\begin{cases}
q_{d1}(p_1, p_2) = q_{s1}(p_1, p_2) \\[4pt]
q_{d2}(p_1, p_2) = q_{s2}(p_1, p_2)
\end{cases}
$$
Ces deux conditions forment un système linéaire de deux équations dans les inconnues $p_1$ et $p_2$. Un coefficient positif de $p_2$ dans la demande du premier produit indique que les deux produits sont des produits de remplacement.
:::

:::esempio{titolo="Deux biens substituables"}
Les fonctions de demande et d’offre pour deux biens sont :
$$
q_{d1} = 25 - 2p_1 + p_2, \quad q_{s1} = 2 + 2p_1, \qquad q_{d2} = 12 + p_1 - 2p_2, \quad q_{s2} = 4 + p_2 .
$$
La fixation de la demande égale à l’offre dans chaque marché donne au système
$$
\begin{cases}
4p_1 - p_2 = 23 \\[4pt]
-p_1 + 3p_2 = 8
\end{cases}
$$
avec le déterminant $12 - 1 = 11 \neq 0$. La règle de Cramer donne
$$
p_1 = \frac{23 \cdot 3 - (-1) \cdot 8}{11} = \frac{77}{11} = 7,
\qquad
p_2 = \frac{4 \cdot 8 - (-1) \cdot 23}{11} = \frac{55}{11} = 5 .
$$
Les quantités d’équilibre sont $q_1 = 2 + 14 = 16$ et $q_2 = 4 + 5 = 9$ ; comme un contrôle, $25 - 14 + 5 = 16$ et $12 + 7 - 10 = 9$.

::grafico{f="4*x-23;(x+8)/3" punti="7,5,pieno" etichette="8.7,8.4,marché 1;1,4.4,marché 2" xmin=0 xmax=12 ymin=0 ymax=12 nomi="p₁,p₂" titolo="Les paires de prix qui équilibrent le premier marché ($4p_1 - p_2 = 23$) et le second ($-p_1 + 3p_2 = 8$) se situent sur deux droites qui se rencontrent à l’équilibre $(7, 5)$"}

:::

:::definizione{#modello-di-leontief titolo="Modèle entrées-sorties de Leontief"}
Une économie a des secteurs $n$ et chaque secteur utilise une partie de la production des autres secteurs comme intrants. Le **coefficient technique** $a_{ij} \geq 0$ est la quantité de production du secteur $i$ nécessaire pour produire une unité de production du secteur $j$. Ces coefficients forment la **matrice des coefficients techniques** $A$. Si $x$ est le vecteur des sorties sectorielles et $d$ le vecteur **Demande finale**, la sortie du secteur $i$ doit répondre à la fois à la demande intermédiaire $a_{i1} x_1 + \dots + a_{in} x_n$ et à la demande finale $d_i$, de sorte que
$$
x = A x + d
\iff
(I_n - A)\, x = d .
$$
Si $I_n - A$ est inversible, la production qui répond à la demande finale est
$$
x = (I_n - A)^{-1} d .
$$
Si chaque colonne de $A$ est inférieure à $1$, on peut montrer que $(I_n - A)^{-1}$ existe et a des entrées non négatives. Ainsi, la demande finale non négative produit une production non négative.
:::

:::esempio{titolo="Économie à deux secteurs"}
La matrice des coefficients techniques et le vecteur de demande final sont
$$
A = \begin{pmatrix} 0{,}2 & 0{,}3 \\ 0{,}4 & 0{,}1 \end{pmatrix},
\qquad
d = \begin{pmatrix} 12 \\ 24 \end{pmatrix} .
$$
Les colonnes de la somme $A$ à $0{,}6$ et $0{,}4$, respectivement, sont inférieures à $1$. On a
$$
I_2 - A = \begin{pmatrix} 0{,}8 & -0{,}3 \\ -0{,}4 & 0{,}9 \end{pmatrix},
\qquad
\det(I_2 - A) = 0{,}72 - 0{,}12 = 0{,}6 ,
$$
et l’application de la formule inverse pour matrices de l’ordre $2$ donne
$$
x = \frac{1}{0{,}6} \begin{pmatrix} 0{,}9 & 0{,}3 \\ 0{,}4 & 0{,}8 \end{pmatrix} \begin{pmatrix} 12 \\ 24 \end{pmatrix}
= \frac{1}{0{,}6} \begin{pmatrix} 18 \\ 24 \end{pmatrix}
= \begin{pmatrix} 30 \\ 40 \end{pmatrix} .
$$
Le premier secteur doit produire des unités $30$. La demande intermédiaire représente $0{,}2 \cdot 30 + 0{,}3 \cdot 40 = 18$ de ces unités, et $12$ répond à la demande finale.

::grafico{f="(0.8*x-12)/0.3;(24+0.4*x)/0.9" punti="30,40,pieno" etichette="44,60,secteur 1;3,40,secteur 2" xmin=0 xmax=72 ymin=0 ymax=72 nomi="x₁,x₂" titolo="Les équations $0{,}8\,x_1 - 0{,}3\,x_2 = 12$ et $-0{,}4\,x_1 + 0{,}9\,x_2 = 24$ sont deux droites qui se rencontrent dans le premier quadrant, au point $(30, 40)$"}

:::
