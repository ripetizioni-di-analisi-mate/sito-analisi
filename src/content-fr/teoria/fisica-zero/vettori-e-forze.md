---
titolo: "Vecteurs et forces usuelles"
sommario: "Distinguer les grandeurs scalaires des grandeurs vectorielles et calculer des sommes et des composantes de vecteurs. Mesurer une force, calculer un poids et déterminer la force de rappel d’un ressort."
---

## Grandeurs scalaires et vectorielles

:::definizione{#scalari-e-vettori titolo="Scalaires et vecteurs"}
Une valeur et son unité suffisent pour décrire la masse d’un objet, par exemple $2\,\mathrm{kg}$. Pour décrire un déplacement, il faut aussi préciser sa direction et son sens dans cette direction. Un déplacement de $3\,\mathrm{m}$ vers l’est ne conduit pas au même point qu’un déplacement de $3\,\mathrm{m}$ vers l’ouest.

Une grandeur **scalaire** se décrit par un nombre et son unité de mesure. La masse, la durée et la température sont des grandeurs scalaires. Une grandeur **vectorielle** se caractérise par une norme, une direction et un sens. Elle obéit aux règles de l’addition vectorielle. Le déplacement et la force sont des grandeurs vectorielles.

Cette distinction détermine quelles informations sont nécessaires pour décrire une situation. Dire qu’une corde exerce une force de $10\,\mathrm{N}$ précise l’intensité de la force. Pour compléter la description, il faut dire comment la corde est orientée et de quelle façon elle tire.
:::

:::definizione{#modulo-direzione-verso titolo="Norme, direction et sens"}
Une flèche représente un **vectorielle**. La droite sur laquelle la flèche se trouve donne sa direction, et la pointe de la flèche montre son sens. La **norme** est la valeur non négative de la grandeur, exprimée avec son unité.

Le symbole $\vec{A}$ indique le vecteur et $A$ indique sa norme. Une flèche horizontale pointant à droite et une flèche pointant à gauche ont la même direction et les sens opposés. Une flèche verticale a une direction différente.

Pour dessiner le vecteur, nous choisissons une échelle. Si $1\,\mathrm{cm}$ représente $2\,\mathrm{N}$, alors une force de $6\,\mathrm{N}$ est tirée comme une flèche $3\,\mathrm{cm}$ longue. La longueur de la page représente donc une force, et la force elle-même est mesurée en newtons.

::grafico{vettori="0,1,3,1,A;3,-1,0,-1,B" assi=0 uguale=1 xmin=-1 xmax=5 ymin=-2 ymax=3 titolo="Deux vecteurs horizontaux de même norme pointant dans des sens opposés."}
:::

## Vecteurs de même direction

:::definizione{#componente-su-un-asse titolo="Composante suivant un axe"}
Pour travailler avec des vecteurs parallèles, nous choisissons un axe, c’est-à-dire une droite avec une origine et une direction positive. La **composante** $A_x$ est le numéro signé qui décrit le vecteur le long de cet axe et qui a la même unité que le vecteur.

Si la direction positive est à droite, un vecteur de norme $5\,\mathrm{m}$ pointant à droite a $A_x=+5\,\mathrm{m}$. Un vecteur de norme $5\,\mathrm{m}$ pointant vers la gauche a $A_x=-5\,\mathrm{m}$. Dans les deux cas, la norme est de $5\,\mathrm{m}$. Le signe de la composante nous indique de quelle façon le vecteur pointe.

Le **vecteur opposé** de $\vec{A}$, indiqué par $-\vec{A}$, a la même norme et la même direction et le même sens opposé. Si $A_x=-5\,\mathrm{m}$, la composante du vecteur opposé est $+5\,\mathrm{m}$.
:::

:::teorema{#somma-collineare titolo="Somme des vecteurs colinéaires"}
Deux vecteurs sont **collinéaire** lorsque les deux sont parallèles à la même droite. Si nous choisissons un axe parallèle à eux, la composante de leur somme équivaut à la somme de leurs composantes signées :
$$
R_x=A_x+B_x.
$$
Le symbole $\vec{R}$ indique la somme vectorielle. Sa norme est $R=|R_x|$, où la valeur absolue supprime tout signe négatif. Le signe de $R_x$ nous indique de quelle façon le vecteur pointe.

Deux déplacements de $4\,\mathrm{m}$ et $3\,\mathrm{m}$, tous deux à droite, donnent $R_x=4+3=7\,\mathrm{m}$. Si le deuxième déplacement est à gauche, le résultat est $R_x=4-3=1\,\mathrm{m}$. Dans le second cas, le dernier point se trouve à $1\,\mathrm{m}$ à droite du point de départ.
:::

:::attenzione{titolo="Norme et composante"}
La norme d’un vecteur est non négative. Pour deux forces de $2\,\mathrm{N}$ à droite et de $7\,\mathrm{N}$ à gauche, prendre la direction positive de l’axe pour être à droite donne
$$
R_x=2\,\mathrm{N}-7\,\mathrm{N}=-5\,\mathrm{N}.
$$
Le résultat a donc la norme $5\,\mathrm{N}$ et les points restants. La valeur $-5\,\mathrm{N}$ est sa composante, alors que sa norme est positive.
:::

## Addition de vecteurs dans le plan

:::definizione{#somma-punta-coda titolo="Règle du bout à bout"}
Deux déplacements successifs peuvent avoir des directions différentes. Pour obtenir le déplacement global, dessinez le deuxième vecteur en commençant à l’extrémité du premier. La **somme vectorielle** est la flèche de la queue du premier vecteur à l’extrémité du second.

Cette construction s’appelle la **règle de pointe à queue**. Déplacer un vecteur pour construire la somme préserve sa norme, sa direction et son sens. La même règle peut être utilisée pour ajouter trois vecteurs ou plus en les plaçant l’un après l’autre.

Un sentier qui longe $3\,\mathrm{m}$ est et puis $4\,\mathrm{m}$ nord se termine au nord-est du point de départ. La distance parcourue est de $7\,\mathrm{m}$, tandis que la longueur de la flèche du début à la fin est de $5\,\mathrm{m}$. Les deux grandeurs décrivent différents aspects du chemin.

::grafico{vettori="0,0,3,0,A;3,0,3,4,B;0,0,3,4,R" uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=6 nomi="est,nord" titolo="Somme d’un déplacement de $3\,\mathrm{m}$ vers l’est et d’un déplacement de $4\,\mathrm{m}$ vers le nord. Chaque unité sur les axes représente $1\,\mathrm{m}$."}
:::

::::teorema{#somma-perpendicolare titolo="Somme des vecteurs perpendiculaires"}
Si deux vecteurs sont perpendiculaires, ce qui signifie qu’ils forment un angle droit, la norme de leur somme est donnée par
$$
R=\sqrt{A^2+B^2}.
$$
La racine carrée principale d’un nombre non négatif est le nombre non négatif qui, lorsqu’il est multiplié par lui-même, donne le nombre original. Par exemple, $\sqrt{25}=5$ parce que $5\cdot5=25$.

Cette relation donne la norme de la somme à partir des normes des deux vecteurs perpendiculaires. Pour $A=6\,\mathrm{m}$ et $B=8\,\mathrm{m}$, il donne $R=10\,\mathrm{m}$.

:::dimostrazione
Appliquer le théorème Pythagore au triangle formé en utilisant la règle de pointe à queue. Les deux vecteurs perpendiculaires sont les jambes, et la somme du vecteur est l’hypoténuse. Par conséquent
$$
R^2=A^2+B^2.
$$
Comme la norme est non négative, prendre la racine carrée donne la relation indiquée.
:::
::::

## Les composantes d’un vecteur

:::definizione{#componenti-nel-piano titolo="Composantes cartésiennes"}
Dans le plan, choisir deux axes perpendiculaires, $x$ et $y$. La flèche représentant un vecteur peut être construite en ajoutant une flèche parallèle à l’axe $x$ et une flèche parallèle à l’axe $y$. Leurs composantes signés respectifs sont désignés par $A_x$ et $A_y$.

Si $\vec{A}$ fonctionne de l’origine au point avec les coordonnées $(3\,\mathrm{m},4\,\mathrm{m})$, ses composantes sont $A_x=3\,\mathrm{m}$ et $A_y=4\,\mathrm{m}$. Par le théorème pythagorien, sa norme est $5\,\mathrm{m}$. Si le paramètre a une coordonnée horizontale négative, $A_x$ est également négatif.

Les composantes décrivent la façon dont le vecteur pointe sans nécessiter de mesure d’angle. Par exemple, $A_x=-3\,\mathrm{m}$ et $A_y=4\,\mathrm{m}$ indiquent une flèche pointant vers le haut et vers la gauche.

::grafico{vettori="0,0,-3,4,A;0,0,-3,0,Ax;0,0,0,4,Ay" segmenti="-3,0,-3,4;0,4,-3,4" uguale=1 xmin=-5 xmax=2 ymin=-1 ymax=6 titolo="Un vecteur avec les composantes $A_x=-3\,\mathrm{m}$ et $A_y=4\,\mathrm{m}$. Les projections montrent les deux composantes."}
:::

:::teorema{#somma-per-componenti titolo="Addition de vecteurs à l’aide de leurs composantes"}
Pour ajouter deux vecteurs dans le plan, ajoutez leurs composantes séparément sur chaque axe :
$$
R_x=A_x+B_x,
\qquad
R_y=A_y+B_y.
$$
La norme de la somme est donc
$$
R=\sqrt{R_x^2+R_y^2}.
$$
Les paires de composantes de $(2,1)$ et $(1,3)$, en mètres, donnent $(3,4)$, donc la norme de la somme est $5\,\mathrm{m}$. Chaque ajout implique des composantes le long d’un même axe et de la même grandeur physique.
:::

## Forces et méthodes de mesure

:::definizione{#forza titolo="Force"}
Une **force** décrit une interaction entre les corps qui peut changer leur mouvement ou les déformer. Une main exerce une force sur un ressort qu’elle étire. La Terre exerce une force sur un objet même sans le toucher.

La force est une grandeur vectorielle. Son unité dans le Système international d’unités est le nouveauton, avec le symbole $\mathrm{N}$. Pour décrire une force, précisez sa norme, sa direction, son sens et le corps sur lequel elle agit. Lorsque la taille du corps compte, préciser également le point d’application. Une poussée près d’une charnière de porte a un effet différent sur la rotation de la porte que la même poussée au manche.

Dans le modèle **point matériel**, les dimensions du corps sont négligées pour le problème à l’étude. Les forces sur la particule ajoutent comme vecteurs, et leur somme est appelée la **résultante**. Deux forces agissant au même point, l’une de $8\,\mathrm{N}$ à droite et l’autre de $3\,\mathrm{N}$ à gauche, ont un résultat de $5\,\mathrm{N}$ à droite.
:::

:::definizione{#dinamometro titolo="Dynamomètre"}
Un **manomètre de force** est un instrument qui mesure la norme d’une force. Un dynamomètre à ressort associe la déformation d’un ressort à une échelle graduée en newtons. L’instrument est étalonné en comparant ses lectures avec des forces connues.

S’il y a cinq intervalles égaux entre $2\,\mathrm{N}$ et $3\,\mathrm{N}$, chaque intervalle représente $0.2\,\mathrm{N}$. Un pointeur sur la deuxième marque au-delà de $2\,\mathrm{N}$ lit donc $2.4\,\mathrm{N}$. La lecture est toujours une mesure avec incertitude, comme il est indiqué dans le chapitre sur les mesures.

L’échelle a une capacité, la valeur maximale qu’elle peut mesurer. Un dynamomètre d’une capacité de $5\,\mathrm{N}$ donne des lectures dans cette plage. Une force plus importante nécessite un instrument de plus grande capacité.
:::

## Masse et poids

:::definizione{#massa-e-peso titolo="Masse et poids"}
La **masse** $m$ est une propriété d’un corps et est mesurée en kilogrammes. Le **poids** $\vec{P}$ est la force gravitationnelle que la Terre exerce sur le corps. Près de la surface de la Terre, il agit verticalement vers le bas.

La norme du poids est donnée par
$$
P=mg,
$$
où $g$ est l’accélération locale due à la gravité. Près de la surface de la Terre, nous utilisons $g=9.81\,\mathrm{m/s^2}$, équivalent à $9.81\,\mathrm{N/kg}$ pour calculer le poids. La signification de l’accélération est discutée dans le chapitre sur l’accélération et la chute libre.

Pour une masse de $2\,\mathrm{kg}$, cela donne $P=19.62\,\mathrm{N}$. La relation donne également la masse d’un poids connu en divisant par $g$. Pour la même masse, une valeur différente de $g$ à un autre endroit donne un poids différent.
:::

:::esempio{titolo="La même masse à deux endroits"}
Un corps a une masse de $5\,\mathrm{kg}$. À un endroit où $g=10\,\mathrm{N/kg}$, son poids est $50\,\mathrm{N}$. Dans un autre endroit, où $g=2\,\mathrm{N/kg}$, son poids est $10\,\mathrm{N}$. Sa masse reste $5\,\mathrm{kg}$. La force gravitationnelle sur le corps change parce que la valeur de $g$ change.
:::

## Force de rappel d’un ressort

:::definizione{#allungamento titolo="Allongement d’un ressort"}
La **longueur naturelle** $\ell_0$ est la longueur du ressort non déformé. Si sa longueur change à $\ell$, son extension est
$$
\Delta\ell=\ell-\ell_0.
$$
Le symbole $\Delta$, lu comme delta, indique un changement. Un ressort d’une longueur naturelle de $12\,\mathrm{cm}$ qui est étiré à $15\,\mathrm{cm}$ a une extension de $3\,\mathrm{cm}$ ou $0.03\,\mathrm{m}$. La longueur finale et l’extension sont deux mesures différentes.
:::

:::teorema{#legge-di-hooke titolo="Loi de Hooke"}
Pour un ressort qui obéit à **Loi de Hooke**, dans la plage où la déformation est élastique et proportionnelle à la force, l’intensité de la force du ressort est
$$
F_e=k\,\Delta\ell
$$
quand le ressort est tendu. La **constante du ressort** $k$ est positif et est mesuré en $\mathrm{N/m}$. La force exercée par le ressort tend à rétablir sa longueur naturelle. Par conséquent, si l’extrémité libre d’un ressort fixé à gauche est déplacée à droite, étirant le ressort, la force du ressort sur cet extrémité pointe à gauche.

La loi est basée sur des expériences et se situe dans la gamme décrite. Pour $k=100\,\mathrm{N/m}$ et $\Delta\ell=0.02\,\mathrm{m}$, la norme est $2\,\mathrm{N}$. Le fait de doubler l’extension à $0.04\,\mathrm{m}$ augmente la force à $4\,\mathrm{N}$, à condition que la loi soit toujours en vigueur.

::grafico{f="0.1*x" xmin=0 xmax=60 ymin=0 ymax=7 nomi="Δℓ,F" legenda=0 titolo="Un ressort avec $k=100\,\mathrm{N/m}$. L’extension est en millimètres et la force en newtons. Une extension de $20\,\mathrm{mm}$ correspond à une force de $2\,\mathrm{N}$."}
:::

:::osservazione{#formule-inverse-hooke titolo="Raideur et allongement d’un ressort"}
La même loi peut être utilisée pour trouver une grandeur autre que la force. Diviser les deux côtés par $k$ donne
$$
\Delta\ell=\frac{F_e}{k}.
$$
Si une extension positive est connue, la division par elle donne
$$
k=\frac{F_e}{\Delta\ell}.
$$
Une force de ressort de norme $3\,\mathrm{N}$ à une extension de $0.015\,\mathrm{m}$ correspond à $k=200\,\mathrm{N/m}$. Pour la même extension, un ressort avec une plus grande constante de ressort exerce une force plus grande. Cette comparaison s’applique lorsque les deux ressorts se situent dans la fourchette où la loi est en vigueur.
:::
