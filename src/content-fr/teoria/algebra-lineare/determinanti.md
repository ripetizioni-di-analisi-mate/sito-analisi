---
titolo: "Déterminant et matrice inverse"
sommario: "Calculer le déterminant d’une matrice carrée en exploitant ses propriétés. Utiliser le déterminant pour vérifier l’inversibilité d’une matrice et établir la formule de son inverse."
---

## Déterminants d’ordre 2 et 3

:::definizione{#determinante-ordine-2 titolo="Déterminant d’ordre 2"}
Soit $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in M_2(\mathbb{R})$. Le **déterminant** de $A$ est le nombre réel
$$
\det A =
\begin{vmatrix} a & b \\ c & d \end{vmatrix}
= ad - bc ,
$$
c’est-à-dire le produit des entrées sur la diagonale principale moins le produit des entrées sur l’antidiagonal. Le déterminant attribue un seul nombre à chaque matrice carrée, et par le critère d’invertibilité ce nombre décide si la matrice est inversible. Par exemple
$$
\begin{vmatrix} 3 & -2 \\ 5 & 4 \end{vmatrix} = 3 \cdot 4 - (-2) \cdot 5 = 22 .
$$
:::

:::osservazione{#significato-geometrico titolo="Signification géométrique"}
Soient $u = (u_1, u_2)$ et $v = (v_1, v_2)$ soient deux vecteurs dans le plan. La **zone du parallélogramme** avec deux côtés adjacents le long de $u$ et $v$ est la valeur absolue du déterminant de la matrice avec les lignes $u$ et $v$ :
$$
\text{Aire} = \left| \det \begin{pmatrix} u_1 & u_2 \\ v_1 & v_2 \end{pmatrix} \right| .
$$
Le signe indique l’orientation : le déterminant est positif lorsque la rotation la plus courte prenant $u$ à $v$ est dans le sens antihoraire, négatif lorsqu’il est dans le sens horaire. Pour $u = (3, 1)$ et $v = (1, 2)$, on obtient $\det = 3 \cdot 2 - 1 \cdot 1 = 5$, donc le parallélogramme a l’aire $5$. Le triangle avec les côtés $u$ et $v$ est la moitié du parallélogramme et a la surface $\dfrac{5}{2}$.

::grafico{area="2*x;x/3;0;1|2+(x-1)/3;x/3;1;3|2+(x-1)/3;1+2*(x-3);3;4" vettori="0,0,3,1,u;0,0,1,2,v" segmenti="3,1,4,3;1,2,4,3" etichette="1.8,1.4,aire 5" xmin=-0.5 xmax=4.6 ymin=-0.5 ymax=3.5 uguale=1 titolo="Le parallélogramme avec les côtés $u = (3, 1)$ et $v = (1, 2)$ a une surface $\left|\det \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}\right| = 5$"}

:::

:::attenzione
Le déterminant est zéro exactement lorsque le parallélogramme dégénère en un segment, c’est-à-dire lorsque $u$ et $v$ sont **parallèle**. Pour $u = (2, 1)$ et $v = (4, 2)$, nous avons $v = 2u$, donc les lignes de la matrice sont proportionnelles et
$$
\begin{vmatrix} 2 & 1 \\ 4 & 2 \end{vmatrix} = 4 - 4 = 0 .
$$

::grafico{vettori="0,0,4,2;0,0,2,1" etichette="2.9,1.8,v = (4, 2);1.3,0.3,u = (2, 1)" xmin=-0.5 xmax=4.6 ymin=-0.5 ymax=2.6 uguale=1 titolo="Les vecteurs $u = (2, 1)$ et $v = (4, 2)$ sont situés sur la même droite : le parallélogramme a une surface $0$ et le déterminant est zéro"}

:::

:::definizione{#regola-di-sarrus titolo="Déterminant d’ordre 3 et règle de Sarrus"}
Soit $A = (a_{ij}) \in M_3(\mathbb{R})$. Le **déterminant** de $A$ est
$$
\begin{aligned}
\det A ={}& a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} \\[4pt]
&- a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} .
\end{aligned}
$$
La **règle de Sarrus** est un moyen de se souvenir des six produits : copiez les deux premières colonnes à droite de la matrice,
$$
\left(\begin{array}{ccc|cc}
a_{11} & a_{12} & a_{13} & a_{11} & a_{12} \\
a_{21} & a_{22} & a_{23} & a_{21} & a_{22} \\
a_{31} & a_{32} & a_{33} & a_{31} & a_{32}
\end{array}\right)
$$
puis ajouter les produits des trois diagonales descendant à droite et soustraire les produits des trois diagonales descendant à gauche. Par exemple
$$
\begin{vmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{vmatrix}
= (12 + 0 + 0) - (0 + 2 + 2) = 8 .
$$
:::

:::attenzione
La règle de Sarrus ne s’applique qu’aux matrices de l’ordre $3$. Pour la matrice $J \in M_4(\mathbb{R})$ avec $1$ sur l’antidiagonal et $0$ ailleurs, le schéma analogue avec les trois premières colonnes copiées donne $-1$, tandis *que* l’expansion de Laplace donne $\det J = 1$. Pour commander $n \geq 4$ on utilise l’expansion Laplace et les opérations élémentaires.
:::

## Développement de Laplace<span id="extension-de-laplace"></span>

:::definizione{#complemento-algebrico titolo="Mineur et cofacteur"}
Soit $A = (a_{ij}) \in M_n(\mathbb{R})$ avec $n \geq 2$. Pour chaque paire d’indices $(i, j)$, $A_{ij}$ indique la matrice de l’ordre $n - 1$ obtenue à partir de $A$ en supprimant la ligne $i$ et la colonne $j$ ; son déterminant $\det A_{ij}$ est le **mineure** de la ligne $a_{ij}$. Le **cofacteur** de $a_{ij}$ est
$$
C_{ij} = (-1)^{i+j} \det A_{ij} .
$$
Le signe $(-1)^{i+j}$ vaut $+$ lorsque $i + j$ est pair et $-$ lorsqu’il est impair. Les signes forment un damier avec $+$ en haut à gauche.
$$
\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix} .
$$
Pour $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$, nous avons $C_{12} = -\begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} = -2$.
:::

:::definizione{#determinante titolo="Déterminant de l’ordre n"}
Le déterminant d’une matrice d’ordre $1$ est sa seule entrée : $\det (a_{11}) = a_{11}$. Pour $n \geq 2$ le **déterminant** de $A \in M_n(\mathbb{R})$ est définie en s’étendant le long de la première ligne :
$$
\det A = a_{11} C_{11} + a_{12} C_{12} + \dots + a_{1n} C_{1n} = \sum_{j=1}^{n} a_{1j} C_{1j} .
$$
La définition est récursive : un déterminant de l’ordre $n$ réduit à $n$ les déterminants de l’ordre $n - 1$. Pour $n = 2$ et $n = 3$, la formule renvoie $ad - bc$ et les six produits de la règle Sarrus.
:::

:::teorema{#teorema-di-laplace titolo="Théorème de Laplace"}
Soit $A \in M_n(\mathbb{R})$ avec $n \geq 2$. Pour *chaque* ligne $i$ et *chaque* colonne $j$,
$$
\det A = \sum_{k=1}^{n} a_{ik} C_{ik}
\qquad \text{et} \qquad
\det A = \sum_{k=1}^{n} a_{kj} C_{kj} .
$$
Par conséquent, le déterminant peut être élargi le long de n’importe quelle ligne ou de toute colonne, avec le même résultat. Dans les calculs on choisit la ligne ou la colonne avec le **la plupart des zéros**, car les termes avec $a_{ik} = 0$ n’exigent pas le calcul du cofacteur. La preuve utilise l’expression du déterminant comme somme sur les permutations des indices et est omise.
:::

:::esempio{titolo="Développement d’un déterminant d’ordre 4"}
$$
\det A =
\begin{vmatrix}
1 & 2 & 0 & 3 \\
0 & 1 & 0 & 2 \\
2 & 1 & 3 & 1 \\
0 & 0 & 0 & 2
\end{vmatrix}
= 2 \cdot (-1)^{4+4}
\begin{vmatrix}
1 & 2 & 0 \\
0 & 1 & 0 \\
2 & 1 & 3
\end{vmatrix}
= 2 \cdot 3 \cdot (-1)^{3+3}
\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix}
= 6 .
$$
La quatrième ligne n’a qu’une seule entrée non nulle, par conséquent l’expansion le long de cette ligne laisse un seul déterminant de l’ordre $3$. Dans cette troisième colonne, il n’y a qu’une seule entrée non nulle, et l’expansion le long de la troisième colonne se réduit à un déterminant de l’ordre $2$.
:::

## Propriétés du déterminant

::::teorema{#proprieta-del-determinante titolo="Propriétés du déterminant"}
Soit $A \in M_n(\mathbb{R})$.

- $\det A^T = \det A$ ; par conséquent, chaque propriété indiquée pour les lignes détient également pour les colonnes.
- Si une ligne de $A$ est zéro, alors $\det A = 0$.
- Si une ligne de $A$ est multipliée par $k \in \mathbb{R}$, le déterminant est multiplié par $k$.
- Si une ligne de $A$ est la somme de deux lignes de $r'$ et de $r''$, alors $\det A$ est la somme des déterminants des deux matrices obtenues en remplaçant cette ligne par $r'$ et par $r''$.
- Si deux lignes sont échangées, le signe de changement de déterminant.
- Si $A$ a deux lignes égales ou proportionnelles, alors $\det A = 0$.
- Si un multiple d’une autre ligne est ajouté à une ligne, le déterminant ne change pas.

Les propriétés permettent de calculer un déterminant sans l’étendre et de reconnaître un déterminant zéro en un coup d’oeil. Par exemple $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 5 & 1 & 7 \end{vmatrix} = 0$, puisque la deuxième ligne est deux fois la première.

:::dimostrazione
La première propriété et le swap de ligne découlent de l’expression du déterminant en termes de permutations et sont acceptés sans preuve. Élargir le long d’une ligne nulle, par **Théorème de Laplace** tous les termes sont zéro. L’élargissement de la ligne modifiée $i$, les cofacteurs $C_{i1}, \dots, C_{in}$ ne dépendent pas des entrées de la ligne $i$ ; par conséquent, si la ligne devient $k$ fois la précédente, chaque terme $a_{ij} C_{ij}$ est multiplié par $k$, et si la ligne est $r' + r''$, la somme se divise en deux extensions. Si deux lignes sont égales, l’échange de celles-ci laisse la matrice inchangée tandis que le signe de changement déterminant, donc $\det A = -\det A$, c’est-à-dire $\det A = 0$. Si la ligne $j$ est $k$ fois la ligne $i$, le facteur $k$ peut être retiré et ce qui reste est une matrice avec deux lignes égales, donc le déterminant est zéro. Enfin, si la ligne $i$ devient $r_i + k\, r_j$, par la propriété de la somme, le nouveau déterminant est $\det A$ plus le déterminant d’une matrice dans laquelle la ligne $i$ est $k\, r_j$, proportionnelle à la ligne $j$ ; ce dernier est zéro, de sorte que le déterminant ne change pas.
:::
::::

:::attenzione
Multiplier la matrice entière par $k$ signifie multiplier par $k$ *chacune* des lignes $n$, donc
$$
\det (kA) = k^n \det A .
$$
Pour $A \in M_3(\mathbb{R})$ avec $\det A = 5$, nous obtenons $\det (2A) = 8 \cdot 5 = 40$, et la valeur $2 \cdot 5 = 10$ est fausse. De plus, le déterminant n’est *pas* un additif sur les matrices. Avec $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, nous avons $\det A + \det B = 0$, alors que $\det (A + B) = \det I_2 = 1$.
:::

::::teorema{#determinante-triangolare titolo="Déterminant d’une matrice triangulaire"}
Soit $A \in M_n(\mathbb{R})$ triangulaire, supérieure ou inférieure. Le déterminant est alors le **produit des entrées diagonales** :
$$
\det A = a_{11}\, a_{22} \cdots a_{nn} .
$$
En particulier, $\det I_n = 1$, et une matrice triangulaire a zéro déterminant si et seulement si elle a au moins un zéro sur la diagonale. Le théorème est la base du calcul avec des opérations élémentaires : on réduit la matrice à la forme triangulaire et multiplie les entrées diagonales.

:::dimostrazione
Nous procédons par récurrence sur $n$ ; pour $n = 1$, la réclamation est immédiate. Soit $A$ triangulaire supérieur de l’ordre $n \geq 2$. La seule entrée possiblement non nulle de la première colonne est $a_{11}$, donc par **Théorème de Laplace** l’expansion le long de la première colonne donne $\det A = a_{11} \det A_{11}$. La matrice $A_{11}$ est triangulaire supérieure de l’ordre $n - 1$ avec les entrées diagonales $a_{22}, \dots, a_{nn}$, donc par l’hypothèse de récurrence $\det A_{11} = a_{22} \cdots a_{nn}$, et la revendication suit. Pour $A$ triangulaire inférieure, on se développe le long de la première ligne, ou applique le cas précédent à $A^T$, qui est triangulaire supérieure avec les mêmes entrées diagonales.
:::
::::

## Calcul à l’aide des opérations élémentaires<span id="calcul-avec-opérations-élémentaires"></span>

:::teorema{#operazioni-elementari-e-determinante titolo="Effet des opérations élémentaires"}
Soit $A \in M_n(\mathbb{R})$ et soit $A'$ obtenu à partir de $A$ par une seule opération de ligne élémentaire. Par les propriétés du déterminant :

- si l’opération est $R_i \leftrightarrow R_j$ avec $i \neq j$, alors $\det A' = -\det A$ ;
- si l’opération est $R_i \to k R_i$ avec $k \neq 0$, alors $\det A' = k \det A$ ;
- si l’opération est $R_i \to R_i + k R_j$ avec $i \neq j$, alors $\det A' = \det A$.

Dans chaque cas $\det A' = c \det A$ avec $c \neq 0$, les opérations élémentaires conservent la propriété $\det A \neq 0$. La **Méthode de calcul** consiste à réduire le $A$ à une matrice triangulaire par des opérations élémentaires, à garder une trace des changements et des facteurs de signe et à multiplier les entrées diagonales. Pour l’ordre $n \geq 4$, la méthode nécessite beaucoup moins de calculs que l’extension complète de Laplace.
:::

:::esempio{titolo="Réduction à la forme triangulaire"}
$$
\begin{vmatrix} 0 & 2 & 4 \\ 1 & 3 & 2 \\ 2 & 1 & 1 \end{vmatrix}
\xrightarrow{R_1 \leftrightarrow R_2}
-\begin{vmatrix} 1 & 3 & 2 \\ 0 & 2 & 4 \\ 2 & 1 & 1 \end{vmatrix}
\xrightarrow{R_3 \to R_3 - 2R_1}
-\begin{vmatrix} 1 & 3 & 2 \\ 0 & 2 & 4 \\ 0 & -5 & -3 \end{vmatrix}
$$
$$
= -2\begin{vmatrix} 1 & 3 & 2 \\ 0 & 1 & 2 \\ 0 & -5 & -3 \end{vmatrix}
\xrightarrow{R_3 \to R_3 + 5R_2}
-2\begin{vmatrix} 1 & 3 & 2 \\ 0 & 1 & 2 \\ 0 & 0 & 7 \end{vmatrix}
= -2 \cdot 7 = -14 .
$$
Le swap initial introduit le signe moins ; le facteur $2$ est retiré de la deuxième ligne, par la propriété de multiplier une ligne ; les opérations de la forme $R_i \to R_i + k R_j$ ne changent pas le déterminant. La matrice finale est triangulaire, donc son déterminant est le produit $1 \cdot 1 \cdot 7$.
:::

:::attenzione
L’opération $R_i \to a R_i + b R_j$ avec $a \neq 1$ multiplie le déterminant par $a$. Par exemple, dans $\begin{vmatrix} 2 & 1 \\ 3 & 4 \end{vmatrix} = 5$, l’opération $R_2 \to 2R_2 - 3R_1$ produit $\begin{vmatrix} 2 & 1 \\ 0 & 5 \end{vmatrix} = 10$, qui est le double du déterminant initial.
:::

:::osservazione{#laplace-e-operazioni titolo="Opérations élémentaires et expansion de Laplace ensemble"}
Les deux techniques peuvent être combinées : avec les opérations de la forme $R_i \to R_i + k R_j$ on fait toutes les entrées d’une colonne nulle sauf une, puis s’étend le long de cette colonne. Le déterminant de l’ordre $n$ se réduit ainsi à un seul déterminant de l’ordre $n - 1$, sans changement de valeur. Par les propriétés du déterminant, les mêmes opérations peuvent être effectuées sur des colonnes, par exemple en ajoutant toutes les colonnes à la première lorsque les lignes ont la même somme.
:::

:::esempio{titolo="Développement suivant une colonne contenant des zéros"}
$$
\begin{vmatrix} 2 & 1 & 3 \\ 4 & 3 & 5 \\ -2 & 1 & 1 \end{vmatrix}
\xrightarrow[R_3 \to R_3 + R_1]{R_2 \to R_2 - 2R_1}
\begin{vmatrix} 2 & 1 & 3 \\ 0 & 1 & -1 \\ 0 & 2 & 4 \end{vmatrix}
= 2 \begin{vmatrix} 1 & -1 \\ 2 & 4 \end{vmatrix}
= 2 \cdot 6 = 12 .
$$
Les deux opérations font la première colonne nulle sous la rubrique $a_{11} = 2$ et ne changent pas le déterminant. L’expansion le long de la première colonne a donc un seul terme, avec le signe $(-1)^{1+1} = +1$.
:::

::::teorema{#determinante-matrici-elementari titolo="Déterminant du produit avec une matrice élémentaire"}
Soit $E \in M_n(\mathbb{R})$ une matrice élémentaire et laissez $B \in M_n(\mathbb{R})$. Alors
$$
\det (EB) = \det E \cdot \det B ,
$$
avec $\det E = -1$ pour un swap de ligne, $\det E = k$ pour $R_i \to k R_i$, $\det E = 1$ pour $R_i \to R_i + k R_j$. Dans tous les cas, $\det E \neq 0$. La proposition est le cas particulier de la multiplication du déterminant à partir duquel commence la preuve de l’affaire générale.

:::dimostrazione
Par le théorème sur matrices élémentaires, $EB$ est la matrice obtenue à partir de $B$ par l’opération qui définit $E$, donc par l’effet des opérations élémentaires $\det (EB) = c \det B$, avec $c = -1$, $c = k$ ou $c = 1$ selon le type. Avec $B = I_n$ on obtient $\det E = c \det I_n = c$, donc $\det (EB) = \det E \cdot \det B$.
:::
::::

:::richiamo{titolo="Matrices élémentaires"}
Si $E$ est la matrice élémentaire d’une opération de ligne, alors $EA$ est la matrice obtenue en appliquant cette opération à $A$, et $E$ est inversement réversible.
:::

## Déterminant et inversibilité

::::teorema{#invertibilita-e-determinante titolo="Critère d’inversibilité"}
Soit $A \in M_n(\mathbb{R})$. Alors
$$
A \text{ est inversible} \iff \det A \neq 0 .
$$
Les matrices avec zéro déterminant sont appelées **singulier**. Le critère réduit la question de l’invertibilité au calcul d’un seul nombre, et c’est le point de départ de la formule de l’inverse et de la discussion des matrices avec un paramètre. Par exemple $\begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$ **n’est pas inversible**, puisque son déterminant est $0$.

:::dimostrazione
Réduire la forme de ligne échélon $A$ par des opérations de ligne élémentaire : en dénotant par $E_1, \dots, E_r$ les matrices élémentaires des opérations utilisées, on obtient $R = E_r \cdots E_1 A$. En appliquant $r$ fois la proposition sur le produit avec une matrice élémentaire,
$$
\det R = \det E_r \cdots \det E_1 \cdot \det A ,
$$
et puisque chaque $\det E_i$ est non nul, $\det R \neq 0$ si et seulement si $\det A \neq 0$. Par le **Théorème de Gauss-Jordan**, si $A$ est inversible alors $R = I_n$, donc $\det R = 1 \neq 0$ et donc $\det A \neq 0$. Si $A$ n’est pas inversible, la dernière ligne de $R$ est zéro, donc $\det R = 0$ et donc $\det A = 0$.
:::
::::

:::richiamo{titolo="Théorème de Gauss-Jordan"}
Soit $A \in M_n(\mathbb{R})$ et soit $R$ la matrice échelon de ligne réduite obtenue à partir de $A$ par des opérations sur les lignes élémentaire. Si $A$ est inversible, alors $R = I_n$ ; si $A$ n’est pas inversible, la dernière ligne de $R$ est zéro.
:::

:::osservazione{#righe-dipendenti titolo="Déterminant nul et lignes linéairement dépendantes"}
Par les propriétés du déterminant, si une ligne de $A$ est une combinaison linéaire des autres, alors $\det A = 0$, puisque avec les opérations de la forme $R_i \to R_i + k R_j$ cette ligne devient zéro sans que le déterminant change. L’inverse est également valable, et la formulation complète en termes de rang et d’indépendance linéaire se trouve dans les sujets sur les systèmes linéaires et les espaces vectoriels. Pour $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 2 & 5 & 7 \end{pmatrix}$ la troisième ligne est $2R_1 + R_2$, donc $\det A = 0$ et $A$ **n’est pas inversible**.
:::

## Multiplicativité du déterminant

::::teorema{#teorema-di-binet titolo="Multiplicativité du déterminant"}
Soit $A, B \in M_n(\mathbb{R})$. Alors
$$
\det (AB) = \det A \cdot \det B .
$$
Le théorème permet de calculer le déterminant d’un produit *sans* le réaliser. Deux conséquences fréquemment utilisées suivent : $\det (A^k) = (\det A)^k$ pour chaque entier $k \geq 1$, et $\det (AB) = \det (BA)$ même lorsque $AB \neq BA$. Avec $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ nous avons
$$
AB = \begin{pmatrix} 4 & 3 \\ 10 & 7 \end{pmatrix},
\qquad
BA = \begin{pmatrix} 5 & 8 \\ 4 & 6 \end{pmatrix},
$$
deux matrices différentes, toutes deux avec le déterminant $-2 = \det A \cdot \det B = (-2) \cdot 1$.

:::dimostrazione
Nous distinguons deux cas.

- $A$ **inverse**. Par le théorème Gauss-Jordan il existe des matrices élémentaires avec $E_r \cdots E_1 A = I_n$ ; se multipliant à gauche par les inverses on obtient $A = F_1 F_2 \cdots F_r$, où $F_i = E_i^{-1}$ est à nouveau élémentaire. En appliquant $r$ fois la proposition sur le produit avec une matrice élémentaire,
$$
\det (AB) = \det (F_1 F_2 \cdots F_r B) = \det F_1 \cdots \det F_r \cdot \det B ,
$$
et avec $B = I_n$ la même égalité donne $\det A = \det F_1 \cdots \det F_r$. Substituant, on obtient $\det (AB) = \det A \cdot \det B$.
- $A$ **non réversible**. Par le critère d’invertibilité $\det A = 0$. La matrice $AB$ n’est pas non plus inversible, car si elle l’était, la configuration $C = B\,(AB)^{-1}$ nous aurait $AC = I_n$, et une matrice carrée avec une droite inverse est inversible. Donc $\det (AB) = 0 = \det A \cdot \det B$.
:::
::::

:::richiamo{titolo="Déterminer l’inverse à partir d’une seule égalité"}
Si $A, C \in M_n(\mathbb{R})$ et $AC = I_n$, alors aussi $CA = I_n$, donc $A$ est inversible et $C = A^{-1}$.
:::

:::teorema{#determinante-dell-inversa titolo="Déterminant de l’inverse"}
Soit $A \in M_n(\mathbb{R})$ inversible. Alors
$$
\det (A^{-1}) = \frac{1}{\det A} .
$$
En effet $A A^{-1} = I_n$, donc par **multiplicabilité du déterminant** $\det A \cdot \det (A^{-1}) = \det I_n = 1$. Avec $\det A^T = \det A$ et $\det (kA) = k^n \det A$, la formule permet de calculer le déterminant d’expressions telles que $2 A^T B^{-1}$ ne connaissant que $\det A$ et $\det B$. Pour $A, B \in M_3(\mathbb{R})$ avec $\det A = 3$ et $\det B = -2$, on obtient $\det (2 A^T B^{-1}) = 8 \cdot 3 \cdot \left(-\dfrac{1}{2}\right) = -12$.
:::

:::osservazione{#binet-geometrico titolo="Signification géométrique de la multiplicabilité du déterminant"}
Soit $A \in M_2(\mathbb{R})$. L’application $x \mapsto Ax$ transforme le carré avec les côtés $e_1 = (1, 0)$ et $e_2 = (0, 1)$ en parallélogramme avec les côtés $Ae_1$ et $Ae_2$, qui sont les colonnes de $A$ ; par la signification géométrique du déterminant et par $\det A^T = \det A$, son aire est $|\det A|$. Plus généralement, $|\det A|$ est le facteur par lequel l’application multiplie les zones. Appliquer d’abord $B$ puis $A$ multiplie les zones par $|\det B|$ puis par $|\det A|$, en accord avec la multiplicabilité du déterminant. Pour les applications linéaires, voir le sujet dédié.

::grafico{area="1;0;0;1" vettori="0,0,2,1,Ae₁;0,0,1,2,Ae₂" segmenti="2,1,3,3;1,2,3,3;1,0,1,1;0,1,1,1" etichette="0.25,0.35,1;1.4,1.55,3" xmin=-0.5 xmax=3.5 ymin=-0.5 ymax=3.4 uguale=1 titolo="Avec $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ le carré de la surface $1$ (ombrage) devient le parallélogramme avec les côtés $Ae_1 = (2, 1)$ et $Ae_2 = (1, 2)$, de la surface $\det A = 3$"}

:::

## Calculer l’inverse à l’aide de la comatrice

:::definizione{#matrice-dei-complementi-algebrici titolo="Matrice des cofacteurs"}
Soit $A \in M_n(\mathbb{R})$ avec $n \geq 2$. La **matrice de cofacteur** de $A$ est la matrice $\operatorname{cof} A = (C_{ij})$ qui a en position $(i, j)$ le cofacteur $C_{ij}$ de $a_{ij}$. Sa transposition $(\operatorname{cof} A)^T$, qui a en position $(i, j)$ l’entrée $C_{ji}$, est appelée la **matrice adjuguée** de $A$. Les deux matrices sont les ingrédients de la formule pour l’inverse.
:::

::::teorema{#formula-dell-inversa titolo="Formule pour l’inverse"}
Soit $A \in M_n(\mathbb{R})$ avec $n \geq 2$ et $\det A \neq 0$. Alors
$$
A^{-1} = \frac{1}{\det A}\, (\operatorname{cof} A)^T ,
$$
c’est-à-dire que l’entrée en position $(i, j)$ de $A^{-1}$ est $\dfrac{C_{ji}}{\det A}$. Pour $n = 2$ la formule donne
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1}
= \frac{1}{ad - bc}
\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} .
$$
Dans le cas de l’ordre $2$, on échange donc les entrées de la diagonale principale, on change le signe des deux autres et on divise par le déterminant. Par exemple, $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$ a un déterminant $1$ et un inverse $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.

:::dimostrazione
Soit $P = A\, (\operatorname{cof} A)^T$. L’entrée en position $(i, k)$ de $P$ est le produit de la ligne $i$ de $A$ et de la colonne $k$ de $(\operatorname{cof} A)^T$, c’est-à-dire :
$$
p_{ik} = \sum_{j=1}^{n} a_{ij}\, C_{kj} .
$$
Si $k = i$, la somme est l’expansion de $\det A$ le long de la ligne $i$, donc par **Théorème de Laplace** $p_{ii} = \det A$. Si $k \neq i$, laissez $A'$ être la matrice obtenue à partir de $A$ en remplaçant la ligne $k$ par la ligne $i$. Les cofacteurs $C_{k1}, \dots, C_{kn}$ ne dépendent pas de la ligne $k$, donc ils sont les mêmes pour $A$ et pour $A'$, et la somme est l’expansion de $\det A'$ le long de la ligne $k$. Puisque $A'$ a deux lignes égales, $p_{ik} = \det A' = 0$. Donc $P = \det A \cdot I_n$, et diviser par $\det A \neq 0$ on obtient $A \cdot \dfrac{1}{\det A}(\operatorname{cof} A)^T = I_n$. Par le résultat à l’inverse d’une égalité unique, la matrice $\dfrac{1}{\det A}(\operatorname{cof} A)^T$ est l’inverse de $A$.
:::
::::

:::esempio{titolo="Inverse d’une matrice de l’ordre 3"}
Soit $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$. L’expansion le long de la première ligne donne $\det A = 1 \cdot (1 - 0) - 0 + 1 \cdot (1 - 0) = 2 \neq 0$, donc $A$ est inversible. Les neuf cofacteurs sont :
$$
\begin{aligned}
C_{11} &= +\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1, &
C_{12} &= -\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} = -1, &
C_{13} &= +\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1, \\[6pt]
C_{21} &= -\begin{vmatrix} 0 & 1 \\ 1 & 1 \end{vmatrix} = 1, &
C_{22} &= +\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1, &
C_{23} &= -\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} = -1, \\[6pt]
C_{31} &= +\begin{vmatrix} 0 & 1 \\ 1 & 0 \end{vmatrix} = -1, &
C_{32} &= -\begin{vmatrix} 1 & 1 \\ 1 & 0 \end{vmatrix} = 1, &
C_{33} &= +\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1 .
\end{aligned}
$$
Ils sont disposés en $\operatorname{cof} A$, qui est ensuite transposé et divisé par $\det A = 2$ :
$$
A^{-1} = \frac{1}{2}
\begin{pmatrix} 1 & 1 & -1 \\ -1 & 1 & 1 \\ 1 & -1 & 1 \end{pmatrix} .
$$
Le produit $A A^{-1}$ donne $I_3$, et ce contrôle confirme le résultat.
:::

:::attenzione
La matrice de cofacteur doit être **transposée**. Pour $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, avec $\det A = 2$, nous avons $\operatorname{cof} A = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{pmatrix}$, et la matrice $\dfrac{1}{2}\operatorname{cof} A$ a la première ligne $\left(\dfrac{1}{2}, -\dfrac{1}{2}, \dfrac{1}{2}\right)$ ; le produit de cette ligne et la première colonne de $A$ est égal à $\dfrac{1}{2} - \dfrac{1}{2} + 0 = 0$, alors que dans $I_3$ cette entrée est égal à $1$. Seule la transposition des matrices symétriques laisse $\operatorname{cof} A$ inchangé.
:::

:::osservazione{#elemento-dell-inversa titolo="Un seul coefficient de la matrice inverse"}
Lorsqu’une seule entrée de $A^{-1}$ est nécessaire, la formule pour l’inverse évite le calcul intégral :
$$
(A^{-1})_{ij} = \frac{C_{ji}}{\det A} ,
$$
avec les indices échangés. Pour $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, avec $\det A = 2$, nous obtenons $(A^{-1})_{13} = \dfrac{C_{31}}{2} = -\dfrac{1}{2}$. Pour les matrices de l’ordre $n \geq 4$, l’inverse complet est généralement calculé avec la méthode Gauss-Jordan, décrite dans le sujet sur les matrices, parce que la formule nécessite des déterminants $n^2$ de l’ordre $n - 1$.
:::

## Déterminants dépendant d’un paramètre<span id="déterminants-avec-un-paramètre"></span>

:::osservazione{#determinanti-con-parametro titolo="Matrices avec un paramètre"}
Si les entrées de $A_k$ dépendent d’un paramètre réel $k$, le déterminant $\det A_k$ est un **polynôme** dans $k$. Par le critère d’invertibilité, $A_k$ est inversible pour toutes les valeurs de $k$ qui ne font *pas* disparaître ce polynôme. La méthode est donc la suivante :

- calculer $\det A_k$ en essayant de l’obtenir déjà **pris en compte**, avec des opérations élémentaires qui font ressortir des facteurs communs avant l’expansion ;
- résoudre l’équation $\det A_k = 0$ ;
- conclure que $A_k$ est inversible pour les valeurs de $k$ différentes des racines trouvées.

L’expansion directe produit un polynôme de haut degré à factoriser ; les opérations de la forme $R_i \to R_i + h R_j$ avec $h$ numérique, par contre, ne changent pas le déterminant et font souvent ressortir un facteur commun en une ligne.
:::

:::esempio{titolo="Inversibilité selon les valeurs du paramètre"}
$$
\det A_k =
\begin{vmatrix} 1 & 1 & 1 \\ 1 & k & 1 \\ 1 & 1 & k \end{vmatrix}
\xrightarrow[R_3 \to R_3 - R_1]{R_2 \to R_2 - R_1}
\begin{vmatrix} 1 & 1 & 1 \\ 0 & k - 1 & 0 \\ 0 & 0 & k - 1 \end{vmatrix}
= (k - 1)^2 .
$$
Les deux opérations ne changent pas le déterminant et produisent une matrice triangulaire dont le déterminant est le produit des entrées diagonales. Le déterminant disparaît uniquement pour $k = 1$, donc $A_k$ est **inverse** pour chaque $k \neq 1$.
:::

:::attenzione
Une opération $R_i \to h R_i$ avec $h$ en fonction du paramètre multiplie le déterminant par $h$, et pour les valeurs de $k$ qui font disparaître $h$, l’opération n’est plus inversible. Avec $A_k = \begin{pmatrix} k & 1 \\ 1 & 1 \end{pmatrix}$, l’opération $R_2 \to k R_2 - R_1$ produit $\begin{pmatrix} k & 1 \\ 0 & k - 1 \end{pmatrix}$, avec le déterminant $k(k - 1)$ ; la valeur correcte est $\det A_k = k - 1$, et la racine $k = 0$ a été introduite par l’opération. Les opérations impliquant le paramètre sont utilisées pour suivre le facteur, ou bien remplacées par des opérations avec des coefficients numériques.
:::
