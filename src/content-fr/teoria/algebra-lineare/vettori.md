---
titolo: "Vecteurs dans le plan et dans l’espace"
sommario: "Décrire un vecteur géométrique par ses composantes. Utiliser le produit scalaire, le produit vectoriel et le produit mixte pour calculer des angles, des aires et des volumes et pour vérifier l’orthogonalité, le parallélisme ou la coplanarité."
---

## Vecteurs géométriques et opérations

:::definizione{#vettore-geometrico titolo="Vecteur géométrique"}
Un segment orienté $AB$ possède une première extrémité $A$ (l’origine) et une seconde extrémité $B$ (la pointe). Deux segments orientés sont dits **équipollents** s’ils ont la même longueur, la même direction (leurs droites supports sont parallèles) et le même sens. Un **vecteur géométrique** est la classe de tous les segments orientés équipollents à un segment donné. On note le vecteur défini par $AB$ à l’aide du symbole $\overrightarrow{AB}$ et un vecteur quelconque à l’aide de $\vec{v}$.

Un vecteur se caractérise donc par sa longueur, sa direction et son sens. On choisit librement son origine. En effet, pour un point $P$ et un vecteur $\vec{v}$ donnés, il existe un unique point $Q$ tel que $\overrightarrow{PQ} = \vec{v}$. On dit alors que $\vec{v}$ est appliqué en $P$. Le **vecteur nul** $\vec{0}$ est représenté par les segments dont les deux extrémités coïncident, $\vec{0} = \overrightarrow{AA}$. Sa longueur est nulle et sa direction n’est pas définie.
:::

:::definizione{#somma-di-vettori titolo="Somme des vecteurs"}
Soient $\vec{v}$ et $\vec{w}$ soient deux vecteurs. Appliquer $\vec{v}$ en un point $A$ pour obtenir $\vec{v} = \overrightarrow{AB}$, puis appliquer $\vec{w}$ à l’extrémité $B$ pour obtenir $\vec{w} = \overrightarrow{BC}$. La **somme** est
$$
\vec{v} + \vec{w} = \overrightarrow{AC} .
$$
C’est la relation de Chasles. Lorsque $\vec{v}$ et $\vec{w}$ sont appliqués au même point et ne sont pas parallèles, $\vec{v} + \vec{w}$ est la diagonale du parallélogramme dont les deux vecteurs forment les côtés (**règle du parallélogramme**). En physique, la somme des vecteurs décrit la composition des déplacements et des forces.

::grafico{vettori="0,0,3,1,u;0,0,1,2,v;0,0,4,3,u + v" segmenti="3,1,4,3;1,2,4,3" xmin=-0.6 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="Règle du parallélogramme : $\vec{u} + \vec{v}$ est la diagonale du parallélogramme avec les côtés $\vec{u}$ et $\vec{v}$"}

:::

:::definizione{#prodotto-per-scalare titolo="Multiplication par un scalaire"}
Soit $\lambda \in \mathbb{R}$ et soit $\vec{v}$ un vecteur. Le vecteur $\lambda \vec{v}$ a une longueur égale à $|\lambda|$ fois la longueur de $\vec{v}$, la même direction que $\vec{v}$, la même orientation si $\lambda > 0$ et l’orientation opposée si $\lambda < 0$ ; si $\lambda = 0$ ou $\vec{v} = \vec{0}$, on définit $\lambda \vec{v} = \vec{0}$. Le vecteur $(-1)\vec{v}$ est indiqué par $-\vec{v}$ et est le **négatif** de $\vec{v}$ ; la **différence** est $\vec{v} - \vec{w} = \vec{v} + (-\vec{w})$. Si $\vec{v} = \overrightarrow{AB}$ et $\vec{w} = \overrightarrow{AC}$, alors $\vec{v} - \vec{w} = \overrightarrow{CB}$, c’est-à-dire la différence est le vecteur passant de la tête de $\vec{w}$ à la tête de $\vec{v}$.

::grafico{vettori="0,0,3,1,v;0,0,1,2,w;1,2,3,1,v − w" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="La différence $\vec{v} - \vec{w}$ va de la tête de $\vec{w}$ à la tête de $\vec{v}$, parce que $\vec{w} + (\vec{v} - \vec{w}) = \vec{v}$"}

:::

:::osservazione{#proprieta-delle-operazioni titolo="Propriétés des opérations"}
Pour chaque triple de vecteurs $\vec{u}, \vec{v}, \vec{w}$ et pour chaque $\lambda, \mu \in \mathbb{R}$ les propriétés suivantes sont maintenues.

- Commutativité et associativité de la somme : $\vec{v} + \vec{w} = \vec{w} + \vec{v}$ et $(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$.
- Élément d’identité et additif inverse : $\vec{v} + \vec{0} = \vec{v}$ et $\vec{v} + (-\vec{v}) = \vec{0}$.
- Distribution : $\lambda(\vec{v} + \vec{w}) = \lambda\vec{v} + \lambda\vec{w}$ et $(\lambda + \mu)\vec{v} = \lambda\vec{v} + \mu\vec{v}$.
- Associativité de la multiplication scalaire et de l’unité scalaire : $\lambda(\mu\vec{v}) = (\lambda\mu)\vec{v}$ et $1\,\vec{v} = \vec{v}$.

Ce sont les mêmes propriétés qui définissent un **espace vectoriel**, et la théorie générale est couverte dans le sujet sur les espaces vectoriels.
:::

## Composantes dans un repère cartésien

:::definizione{#componenti titolo="Composantes d’un vecteur"}
Fixer dans l’espace un système de coordonnées orthogonales cartésiennes $Oxyz$ et indiquer par $\vec{i}$, $\vec{j}$, $\vec{k}$ les vecteurs de longueur $1$ orientés comme les trois axes. Chaque vecteur $\vec{v}$, appliqué à l’origine, a sa tête à exactement un point $P = (v_1, v_2, v_3)$, et
$$
\vec{v} = \overrightarrow{OP} = v_1 \vec{i} + v_2 \vec{j} + v_3 \vec{k} .
$$
Les nombres $v_1, v_2, v_3$ sont les **composantes** de $\vec{v}$, et on écrit $\vec{v} = (v_1, v_2, v_3)$. De cette façon, les vecteurs de l’espace correspondent aux triples de $\mathbb{R}^3$, et les vecteurs du plan, avec un système de coordonnées $Oxy$, aux paires de $\mathbb{R}^2$. En particulier $\vec{i} = (1, 0, 0)$, $\vec{j} = (0, 1, 0)$, $\vec{k} = (0, 0, 1)$ et $\vec{0} = (0, 0, 0)$.

::grafico{vettori="0,0,3,2,v;0,0,1,0,i;0,0,0,1,j" segmenti="3,0,3,2;0,2,3,2" punti="3,2,pieno,P" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="Dans le plan $\vec{v} = \overrightarrow{OP} = 3\,\vec{i} + 2\,\vec{j}$, donc $\vec{v} = (3, 2)$"}

:::

:::teorema{#operazioni-in-componenti titolo="Opérations en composantes"}
Soit $\vec{v} = (v_1, v_2, v_3)$, $\vec{w} = (w_1, w_2, w_3)$ et $\lambda \in \mathbb{R}$. Alors
$$
\vec{v} + \vec{w} = (v_1 + w_1,\ v_2 + w_2,\ v_3 + w_3),
\qquad
\lambda \vec{v} = (\lambda v_1,\ \lambda v_2,\ \lambda v_3) .
$$
La formule suit les propriétés des opérations : ajouter $v_1\vec{i} + v_2\vec{j} + v_3\vec{k}$ et $w_1\vec{i} + w_2\vec{j} + w_3\vec{k}$ et collecter $\vec{i}$, $\vec{j}$, $\vec{k}$ donne les composantes de la somme, et les mêmes tient pour la multiplication par $\lambda$. Les opérations géométriques deviennent donc des calculs avec des nombres ; pour $\vec{v} = (1, 2, -1)$ et $\vec{w} = (3, 0, 2)$, on a $2\vec{v} - \vec{w} = (2 - 3,\ 4 - 0,\ -2 - 2) = (-1, 4, -4)$.
:::

:::teorema{#vettore-tra-due-punti titolo="Vecteur reliant deux points et milieu du segment"}
Soit $A = (a_1, a_2, a_3)$ et $B = (b_1, b_2, b_3)$. Alors
$$
\overrightarrow{AB} = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3),
$$
et le point médian du segment $AB$ est
$$
M = \left( \frac{a_1 + b_1}{2},\ \frac{a_2 + b_2}{2},\ \frac{a_3 + b_3}{2} \right) .
$$
Par la règle $\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$, donc $\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$, qui en composants est la première formule. Le point médian satisfait $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$, donc $\overrightarrow{OM} = \overrightarrow{OA} + \dfrac{1}{2}\left(\overrightarrow{OB} - \overrightarrow{OA}\right) = \dfrac{1}{2}\left(\overrightarrow{OA} + \overrightarrow{OB}\right)$. Par le même raisonnement, le point $P$ de telle sorte que $\overrightarrow{AP} = t\,\overrightarrow{AB}$ ait des coordonnées $A + t\,(B - A)$ ; pour $t \in [0, 1]$, le point $P$ trace le segment $AB$, pour $t \in \mathbb{R}$ la droite $AB$.
:::

:::definizione{#combinazione-lineare titolo="Combinaison linéaire"}
Vu les vecteurs $\vec{v}_1, \dots, \vec{v}_k$ et les nombres réels $\lambda_1, \dots, \lambda_k$, le vecteur
$$
\lambda_1 \vec{v}_1 + \lambda_2 \vec{v}_2 + \dots + \lambda_k \vec{v}_k
$$
est une **combinaison linéaire** de $\vec{v}_1, \dots, \vec{v}_k$ avec des coefficients $\lambda_1, \dots, \lambda_k$. L’écriture d’un vecteur comme combinaison linéaire de vecteurs donnés signifie trouver les coefficients, et l’équation des composantes donne un système linéaire. L’expression $\vec{v} = v_1\vec{i} + v_2\vec{j} + v_3\vec{k}$ est la combinaison linéaire des trois vecteurs unitaires des axes avec des coefficients égaux aux composantes.
:::

:::esempio{titolo="Coefficients d’une combinaison"}
Dans le plan, nous cherchons un moyen d’écrire $\vec{w} = (5, 1)$ comme une combinaison de $\vec{u} = (1, 1)$ et $\vec{v} = (1, -1)$. Le système est le $\alpha\vec{u} + \beta\vec{v} = \vec{w}$ égalitaire, lue composante par composante
$$
\begin{cases}
\alpha + \beta = 5 \\[4pt]
\alpha - \beta = 1
\end{cases}
$$
qui a la solution unique $\alpha = 3$, $\beta = 2$, donc $\vec{w} = 3\vec{u} + 2\vec{v}$.

::grafico{vettori="0,0,1,1,u;0,0,1,-1,v;0,0,3,3,3u;3,3,5,1,2v;0,0,5,1,w" xmin=-0.6 xmax=5.8 ymin=-1.6 ymax=3.6 uguale=1 titolo="$\vec{w} = (5, 1)$ est obtenu par adjonction de $3\vec{u}$ et $2\vec{v}$ avec la règle de la tête à la queue"}

:::

## Norme, distance et vecteurs unitaires

:::definizione{#modulo titolo="Norme d’un vecteur"}
La **norme** (ou norme) de $\vec{v}$ est la longueur de l’un de ses représentants et est indiquée par $\|\vec{v}\|$. Dans les composants, pour $\vec{v} = (v_1, v_2, v_3)$,
$$
\|\vec{v}\| = \sqrt{v_1^2 + v_2^2 + v_3^2} .
$$
La formule suivante est appliquée deux fois par **Théorème de Pythagore** : la projection de $\overrightarrow{OP}$ sur le plan $xy$ a une longueur $\sqrt{v_1^2 + v_2^2}$, et avec le segment vertical de la longueur $|v_3|$, elle forme un triangle droit avec l’hypoténuse $OP$. Dans le plan, la norme est $\sqrt{v_1^2 + v_2^2}$. On a $\|\vec{v}\| \geq 0$, avec égalité *uniquement* pour $\vec{v} = \vec{0}$, et $\|\lambda\vec{v}\| = |\lambda|\,\|\vec{v}\|$ ; par exemple $\|(2, -1, 2)\| = \sqrt{4 + 1 + 4} = 3$.
:::

:::definizione{#distanza-tra-punti titolo="Distance entre deux points"}
La **distance** entre les points $A$ et $B$ est la norme du vecteur $\overrightarrow{AB}$ :
$$
d(A, B) = \|\overrightarrow{AB}\| = \sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2} .
$$
Pour $A = (1, 0, 2)$ et $B = (3, -1, 4)$, on a $\overrightarrow{AB} = (2, -1, 2)$, donc $d(A, B) = 3$.
:::

:::definizione{#versore titolo="Vecteur unitaire"}
Un **vecteur unitaire** est un vecteur de norme $1$. Si $\vec{v} \neq \vec{0}$, le vecteur unitaire de $\vec{v}$ est
$$
\frac{\vec{v}}{\|\vec{v}\|} ,
$$
qui a la même direction et la même orientation que $\vec{v}$, parce que $\dfrac{1}{\|\vec{v}\|} > 0$ et a la norme $\dfrac{\|\vec{v}\|}{\|\vec{v}\|} = 1$. Le vecteur unitaire sépare la direction et l’orientation de la longueur : les vecteurs de norme $r$ parallèles à $\vec{v}$ sont $\pm\, r\,\dfrac{\vec{v}}{\|\vec{v}\|}$. Pour $\vec{v} = (2, -1, 2)$, le vecteur unitaire est $\left( \dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3} \right)$.
:::

## Produit scalaire et angle entre deux vecteurs

:::definizione{#angolo-tra-vettori titolo="Angle entre deux vecteurs"}
Soient $\vec{u}$ et $\vec{v}$ soient des vecteurs non nuls appliqués au même point. L’**angle** entre $\vec{u}$ et $\vec{v}$ est l’angle $\theta \in [0, \pi]$ formé par les deux rayons qui les contiennent. On a $\theta = 0$ lorsque les vecteurs ont la même direction et la même orientation, $\theta = \pi$ lorsqu’ils ont la même direction et les mêmes orientations opposées. L’angle ne dépend pas de la longueur des vecteurs, et le produit scalaire permet du calculer à partir des composantes.
:::

:::definizione{#prodotto-scalare titolo="Produit scalaire"}
Soient $\vec{u}$ et $\vec{v}$ soient des vecteurs non nuls et que $\theta$ soit l’angle entre eux. Le **produit scalaire** est le nombre réel
$$
\vec{u} \cdot \vec{v} = \|\vec{u}\|\, \|\vec{v}\| \cos\theta ;
$$
si l’un des deux vecteurs est zéro, on définit $\vec{u} \cdot \vec{v} = 0$. La notation $\langle \vec{u}, \vec{v} \rangle$ est également utilisée. Le signe du produit scalaire indique si l’angle est aigu ($\vec{u} \cdot \vec{v} > 0$), droit ($\vec{u} \cdot \vec{v} = 0$) ou obtuse ($\vec{u} \cdot \vec{v} < 0$). Pour $\vec{u} = \vec{v}$ on a $\theta = 0$, donc $\vec{v} \cdot \vec{v} = \|\vec{v}\|^2$.
:::

::::teorema{#prodotto-scalare-in-componenti titolo="Expression du produit scalaire en coordonnées"}
Soit $\vec{u} = (u_1, u_2, u_3)$ et $\vec{v} = (v_1, v_2, v_3)$. Alors
$$
\vec{u} \cdot \vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 .
$$
Dans le plan, la formule est $u_1 v_1 + u_2 v_2$. Le théorème rend le produit scalaire calculable sans connaître l’angle, et permet donc de trouver l’angle des composants. Pour $\vec{u} = (1, 2, 2)$ et $\vec{v} = (2, 0, -1)$, on a $\vec{u} \cdot \vec{v} = 2 + 0 - 2 = 0$.

:::dimostrazione
Si l’un des deux vecteurs est zéro, les deux membres sont égaux à $0$. Sinon, appliquer $\vec{u}$ et $\vec{v}$ à l’origine, avec les têtes $U$ et $V$ ; le vecteur $\overrightarrow{VU}$ est $\vec{u} - \vec{v}$. La **loi des cosinus** dans le triangle $OUV$ donne
$$
\|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\|\vec{u}\|\,\|\vec{v}\|\cos\theta ,
$$
et l’égalité tient aussi lorsque le triangle est dégénéré ($\theta = 0$ ou $\theta = \pi$), car dans ce cas il se réduit à $(a - b)^2$ ou $(a + b)^2$ avec $a = \|\vec{u}\|$, $b = \|\vec{v}\|$. Dans les composants, le côté gauche est
$$
\begin{aligned}
\|\vec{u} - \vec{v}\|^2
&= (u_1 - v_1)^2 + (u_2 - v_2)^2 + (u_3 - v_3)^2 \\[6pt]
&= \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,(u_1 v_1 + u_2 v_2 + u_3 v_3) .
\end{aligned}
$$
La comparaison des deux expressions donne $\|\vec{u}\|\,\|\vec{v}\|\cos\theta = u_1 v_1 + u_2 v_2 + u_3 v_3$, qui est la revendication.
:::
::::

:::richiamo{titolo="Loi des cosinus"}
Dans un triangle avec des côtés de longueur $a$, $b$, $c$, si $\gamma$ est l’angle entre les côtés $a$ et $b$, puis $c^2 = a^2 + b^2 - 2ab\cos\gamma$.
:::

:::teorema{#proprieta-del-prodotto-scalare titolo="Propriétés du produit scalaire"}
Pour chaque triple de vecteurs $\vec{u}, \vec{v}, \vec{w}$ et pour chaque $\lambda \in \mathbb{R}$ les propriétés suivantes sont maintenues :

- symétrie : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$ ;
- linéarité : $(\vec{u} + \vec{w}) \cdot \vec{v} = \vec{u} \cdot \vec{v} + \vec{w} \cdot \vec{v}$ et $(\lambda\vec{u}) \cdot \vec{v} = \lambda\,(\vec{u} \cdot \vec{v})$ ;
- positivité : $\vec{v} \cdot \vec{v} = \|\vec{v}\|^2 \geq 0$, avec égalité uniquement pour $\vec{v} = \vec{0}$.

Les trois propriétés découlent de la formule en composantes, puisque $u_1 v_1 + u_2 v_2 + u_3 v_3$ est symétrique et linéaire dans chaque vecteur. Grâce à la linéarité, le produit scalaire s’étend comme un produit de binomiaux ; par exemple $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$.
:::

:::osservazione{#calcolo-dell-angolo titolo="Calcul de l’angle"}
À partir de la définition et de la formule en composantes, pour $\vec{u}, \vec{v}$ non nul
$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|} = \frac{u_1 v_1 + u_2 v_2 + u_3 v_3}{\|\vec{u}\|\,\|\vec{v}\|},
\qquad \theta \in [0, \pi] ,
$$
et puisque le cosinus est inversible sur $[0, \pi]$, l’angle est $\theta = \arccos\left( \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|} \right)$. Les angles d’un triangle $ABC$ sont calculés de la même manière : l’angle à $A$ est celui entre $\overrightarrow{AB}$ et $\overrightarrow{AC}$, les *deux* vecteurs quittant $A$.
:::

:::esempio{titolo="Angle entre deux vecteurs"}
Pour $\vec{u} = (1, 0, 1)$ et $\vec{v} = (0, 1, 1)$, on a $\vec{u} \cdot \vec{v} = 1$ et $\|\vec{u}\| = \|\vec{v}\| = \sqrt{2}$, donc $\cos\theta = \dfrac{1}{2}$ et $\theta = \dfrac{\pi}{3}$.
:::

## Orthogonalité et projection orthogonale

:::definizione{#ortogonalita titolo="Vecteurs orthogonaux"}
Deux vecteurs $\vec{u}$ et $\vec{v}$ sont appelés **orthogonale**, écrit $\vec{u} \perp \vec{v}$, si $\vec{u} \cdot \vec{v} = 0$. Si les vecteurs ne sont pas zéro, ils sont orthogonaux si et seulement s’ils forment un angle droit. En effet $\|\vec{u}\|\,\|\vec{v}\| \neq 0$, donc $\vec{u} \cdot \vec{v} = 0$ est équivalent à $\cos\theta = 0$, et le seul angle dans $[0, \pi]$ avec zéro cosinus est $\theta = \dfrac{\pi}{2}$. Avec cette définition, le vecteur nul est orthogonal pour *chaque* vecteur. Dans les composantes, l’état est une équation ; pour $\vec{u} = (k, 1, 2)$ et $\vec{v} = (1, k, -1)$, on a $\vec{u} \cdot \vec{v} = 2k - 2$, donc les vecteurs sont orthogonaux seulement pour $k = 1$.
:::

:::osservazione{#vettori-ortogonali-nel-piano titolo="Vecteurs orthogonaux dans le plan"}
Dans le plan, si $\vec{v} = (a, b) \neq \vec{0}$, le vecteur $(-b, a)$ est orthogonal à $\vec{v}$, parce que $a(-b) + ba = 0$, et il a la même norme que $\vec{v}$. Les vecteurs orthogonaux à $\vec{v}$ sont *exactement* les multiples $t\,(-b, a)$ avec $t \in \mathbb{R}$, puisque la condition $ax + by = 0$ est une équation en deux inconnues avec des coefficients non à la fois zéro, et ses solutions forment la droite à travers l’origine avec la direction $(-b, a)$.

::grafico{vettori="0,0,3,1,v;0,0,-1,3,w" f="-3*x" punti="0,0,pieno" xmin=-2.2 xmax=3.8 ymin=-1.6 ymax=3.6 uguale=1 titolo="Les vecteurs orthogonaux à $\vec{v} = (3, 1)$ sont les multiples de $\vec{w} = (-1, 3)$ et se trouvent sur la droite $3x + y = 0$"}

:::

::::teorema{#proiezione-ortogonale titolo="Projection orthogonale sur un vecteur"}
Soient $\vec{u} \neq \vec{0}$ et $\vec{v}$ soient deux vecteurs. Il existe une paire unique de vecteurs $\vec{v}_{\parallel}$ et $\vec{v}_{\perp}$ de sorte que
$$
\begin{cases}
\vec{v} = \vec{v}_{\parallel} + \vec{v}_{\perp} \\[4pt]
\vec{v}_{\parallel} = \lambda\,\vec{u} \ \text{ pour certains } \lambda \in \mathbb{R} \\[4pt]
\vec{v}_{\perp} \cdot \vec{u} = 0
\end{cases}
$$
et
$$
\vec{v}_{\parallel} = \operatorname{pr}_{\vec{u}}(\vec{v}) = \frac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2}\, \vec{u},
\qquad
\vec{v}_{\perp} = \vec{v} - \operatorname{pr}_{\vec{u}}(\vec{v}) .
$$
Le vecteur $\operatorname{pr}_{\vec{u}}(\vec{v})$ est la **projection orthogonale** de $\vec{v}$ dans la direction de $\vec{u}$, et le nombre $\dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|} = \|\vec{v}\|\cos\theta$ est la composante de $\vec{v}$ le long de $\vec{u}$, avec signe négatif lorsque l’angle est obtus. La décomposition sert à calculer la hauteur des triangles, des pieds de perpendiculaires et des éléments d’une force dans une direction donnée.

::grafico{vettori="0,0,2,1,u;0,0,3,4,v;0,0,4,2,pr(v);4,2,3,4,v⊥" segmenti="-1,-0.5,5,2.5" xmin=-1 xmax=5 ymin=-0.8 ymax=4.6 uguale=1 titolo="Pour $\vec{v} = (3, 4)$ et $\vec{u} = (2, 1)$, on a $\dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2} = 2$, donc $\operatorname{pr}_{\vec{u}}(\vec{v}) = (4, 2)$ et $\vec{v}_{\perp} = (-1, 2)$"}

:::dimostrazione
Nous cherchons $\vec{v}_{\parallel} = \lambda\vec{u}$ ; alors $\vec{v}_{\perp} = \vec{v} - \lambda\vec{u}$ est déterminé par $\lambda$, et par linéarité du produit scalaire la troisième condition devient
$$
(\vec{v} - \lambda\vec{u}) \cdot \vec{u} = \vec{v} \cdot \vec{u} - \lambda\,\|\vec{u}\|^2 = 0 .
$$
Comme $\vec{u} \neq \vec{0}$, le coefficient $\|\vec{u}\|^2$ est non nul, de sorte que l’équation a la solution unique $\lambda = \dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2}$. Par conséquent, la paire existe et est unique.
:::
::::

:::esempio{titolo="Décomposition d’un vecteur"}
Pour $\vec{v} = (3, 1, 2)$ et $\vec{u} = (1, 1, 0)$, on a $\vec{v} \cdot \vec{u} = 4$ et $\|\vec{u}\|^2 = 2$, donc $\vec{v}_{\parallel} = 2\vec{u} = (2, 2, 0)$ et $\vec{v}_{\perp} = (1, -1, 2)$. La vérification $\vec{v}_{\perp} \cdot \vec{u} = 1 - 1 + 0 = 0$ confirme le résultat.
:::

## Produit vectoriel

:::definizione{#prodotto-vettoriale titolo="Produit vectoriel"}
Soient $\vec{u} = (u_1, u_2, u_3)$ et $\vec{v} = (v_1, v_2, v_3)$ vecteurs dans l’espace. Le **produit vectoriel** est le vecteur
$$
\vec{u} \times \vec{v} = \left( u_2 v_3 - u_3 v_2,\ \ u_3 v_1 - u_1 v_3,\ \ u_1 v_2 - u_2 v_1 \right) .
$$
Pour se souvenir de la formule, on l’écrit comme un déterminant symbolique étendu le long de la première ligne :
$$
\vec{u} \times \vec{v} =
\begin{vmatrix}
\vec{i} & \vec{j} & \vec{k} \\
u_1 & u_2 & u_3 \\
v_1 & v_2 & v_3
\end{vmatrix}
= \begin{vmatrix} u_2 & u_3 \\ v_2 & v_3 \end{vmatrix} \vec{i}
- \begin{vmatrix} u_1 & u_3 \\ v_1 & v_3 \end{vmatrix} \vec{j}
+ \begin{vmatrix} u_1 & u_2 \\ v_1 & v_2 \end{vmatrix} \vec{k} ,
$$
où $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$ ; le signe moins devant le deuxième composant fait partie de la règle. Le produit vectoriel est défini uniquement pour les vecteurs dans l’espace, et le résultat est un vecteur, alors que le produit scalaire est un nombre.
:::

:::esempio{titolo="Calcul d’un produit vectoriel"}
Pour $\vec{u} = (1, 0, -1)$ et $\vec{v} = (2, 2, -1)$ on a
$$
\vec{u} \times \vec{v} = \big( 0 \cdot (-1) - (-1) \cdot 2,\ \ (-1) \cdot 2 - 1 \cdot (-1),\ \ 1 \cdot 2 - 0 \cdot 2 \big) = (2, -1, 2) .
$$
Le résultat est orthogonal pour les deux facteurs, puisque $(2, -1, 2) \cdot (1, 0, -1) = 0$ et $(2, -1, 2) \cdot (2, 2, -1) = 4 - 2 - 2 = 0$.
:::

:::teorema{#proprieta-algebriche-del-prodotto-vettoriale titolo="Propriétés algébriques du produit vectoriel"}
Pour chaque triple de vecteurs $\vec{u}, \vec{v}, \vec{w}$ dans l’espace et pour chaque $\lambda \in \mathbb{R}$ les propriétés suivantes tiennent :

- anticommutativité : $\vec{v} \times \vec{u} = -\,\vec{u} \times \vec{v}$, et en particulier $\vec{u} \times \vec{u} = \vec{0}$ ;
- linéarité : $(\vec{u} + \vec{w}) \times \vec{v} = \vec{u} \times \vec{v} + \vec{w} \times \vec{v}$ et $(\lambda\vec{u}) \times \vec{v} = \lambda\,(\vec{u} \times \vec{v})$ ;
- produits des vecteurs unitaires : $\vec{i} \times \vec{j} = \vec{k}$, $\vec{j} \times \vec{k} = \vec{i}$, $\vec{k} \times \vec{i} = \vec{j}$.

Tous les éléments sont issus de la formule en composants, car l’échange de $\vec{u}$ et $\vec{v}$ modifie le signe de chaque composant et chaque composant est linéaire en $\vec{u}$. Par l’anticommutativité l’ordre des facteurs importe, et inverse l’orientation du résultat.
:::

:::attenzione
Le produit vectoriel n’est *pas* associatif. Avec les vecteurs unitaires des axes on a
$$
\vec{i} \times (\vec{i} \times \vec{j}) = \vec{i} \times \vec{k} = -\vec{j},
\qquad
(\vec{i} \times \vec{i}) \times \vec{j} = \vec{0} \times \vec{j} = \vec{0} ,
$$
Par conséquent, dans un produit composé de trois vecteurs, il faut toujours indiquer le produit qui est exécuté en premier.
:::

::::teorema{#proprieta-geometriche-del-prodotto-vettoriale titolo="Interprétation géométrique du produit vectoriel"}
Soient $\vec{u}$ et $\vec{v}$ soient des vecteurs non nuls dans l’espace et que $\theta \in [0, \pi]$ soit l’angle entre eux. Alors :

- $\vec{u} \times \vec{v}$ est orthogonale pour $\vec{u}$ et $\vec{v}$ ;
- $\|\vec{u} \times \vec{v}\| = \|\vec{u}\|\,\|\vec{v}\|\sin\theta$;
- Si $\vec{u} \times \vec{v} \neq \vec{0}$, l’orientation de $\vec{u} \times \vec{v}$ est donnée par la règle de droite : avec le pouce le long de $\vec{u}$ et l’index le long de $\vec{v}$, les points du doigt moyen le long de $\vec{u} \times \vec{v}$.

La première propriété fournit un vecteur orthogonal à deux vecteurs donnés avec un seul calcul. Si $\vec{u}$ et $\vec{v}$ ne sont pas parallèles, les vecteurs orthogonaux aux deux sont *exactement* les multiples de $\vec{u} \times \vec{v}$, puisqu’ils sont orthogonaux au plan déterminé par $\vec{u}$ et $\vec{v}$ et ont donc la direction de la droite perpendiculaire à ce plan. La deuxième propriété est la base des formules de aire. La règle d’orientation est conforme au cas $\vec{i} \times \vec{j} = \vec{k}$, et sa justification générale est omise.

:::dimostrazione
Pour la première propriété on calcule
$$
\begin{aligned}
\vec{u} \cdot (\vec{u} \times \vec{v})
&= u_1 (u_2 v_3 - u_3 v_2) + u_2 (u_3 v_1 - u_1 v_3) + u_3 (u_1 v_2 - u_2 v_1) \\[6pt]
&= u_1 u_2 v_3 - u_1 u_3 v_2 + u_2 u_3 v_1 - u_1 u_2 v_3 + u_1 u_3 v_2 - u_2 u_3 v_1 \\[6pt]
&= 0 ,
\end{aligned}
$$
et de la même façon $\vec{v} \cdot (\vec{u} \times \vec{v}) = 0$. Pour le second prouve **L’identité de Lagrange**
$$
\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2 - (\vec{u} \cdot \vec{v})^2 .
$$
En élargissant le côté droit, les termes $u_i^2 v_i^2$ annulent et ce qui reste, pour chaque paire d’indices $i < j$, sont les termes $u_i^2 v_j^2 + u_j^2 v_i^2 - 2\,u_i v_i u_j v_j = (u_i v_j - u_j v_i)^2$ ; la somme de ces trois carrés est exactement $\|\vec{u} \times \vec{v}\|^2$. Comme $\vec{u} \cdot \vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos\theta$, l’identité donne
$$
\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2\,(1 - \cos^2\theta) = \|\vec{u}\|^2\,\|\vec{v}\|^2 \sin^2\theta ,
$$
et puisque $\sin\theta \geq 0$ pour $\theta \in [0, \pi]$, prendre la racine carrée donne la revendication.
:::
::::

::::teorema{#area-del-parallelogramma titolo="Aires du parallélogramme et du triangle"}
Soient $\vec{u}$ et $\vec{v}$ soient des vecteurs dans l’espace appliqué au même point. La surface du parallélogramme ayant $\vec{u}$ et $\vec{v}$ en côtés est
$$
\mathcal{A} = \|\vec{u} \times \vec{v}\| ,
$$
et l’aire du triangle avec les sommets $A$, $B$, $C$ est
$$
\mathcal{A}_{ABC} = \frac{1}{2}\, \left\| \overrightarrow{AB} \times \overrightarrow{AC} \right\| .
$$
Avec la même formule, divisée par la longueur d’un côté, on obtient la hauteur par rapport à ce côté : $h_C = \dfrac{2\,\mathcal{A}_{ABC}}{\|\overrightarrow{AB}\|}$.

::grafico{vettori="0,0,4,0,u;0,0,1,2,v" segmenti="1,2,5,2;4,0,5,2;1,0,1,2" etichette="1.15,0.9,h;0.45,0.25,θ" xmin=-0.6 xmax=5.6 ymin=-0.6 ymax=2.8 uguale=1 titolo="Le parallélogramme avec les côtés $\vec{u}$ et $\vec{v}$ a la base $\|\vec{u}\|$ et la hauteur $h = \|\vec{v}\| \sin\theta$, donc la surface $\|\vec{u}\|\,\|\vec{v}\| \sin\theta = \|\vec{u} \times \vec{v}\|$"}

:::dimostrazione
Si l’un des deux vecteurs est zéro, le parallélogramme est dégénéré et les deux membres sont égaux à $0$. Sinon, prenez $\vec{u}$ comme base ; la hauteur correspondante est la distance de la tête de $\vec{v}$ par rapport à la droite de $\vec{u}$, qui est égale à $\|\vec{v}\|\sin\theta$. Par conséquent, l’aire est $\|\vec{u}\|\,\|\vec{v}\|\sin\theta$, qui par le **sens géométrique du produit vectoriel** coïncide avec $\|\vec{u} \times \vec{v}\|$. Le triangle $ABC$ est la moitié du parallélogramme avec les côtés $\overrightarrow{AB}$ et $\overrightarrow{AC}$, ce qui donne la deuxième formule.
:::
::::

:::osservazione{#area-nel-piano titolo="Aires dans le plan"}
Pour deux vecteurs dans le plan $\vec{u} = (u_1, u_2)$ et $\vec{v} = (v_1, v_2)$, considérer les vecteurs dans l’espace $(u_1, u_2, 0)$ et $(v_1, v_2, 0)$, dont le produit vectoriel est $(0, 0, u_1 v_2 - u_2 v_1)$. Par conséquent, la surface du parallélogramme avec les côtés $\vec{u}$ et $\vec{v}$ est
$$
\mathcal{A} = \left| \begin{vmatrix} u_1 & u_2 \\ v_1 & v_2 \end{vmatrix} \right| = |u_1 v_2 - u_2 v_1| ,
$$
et celui du triangle en est la moitié. Pour $A = (0, 0)$, $B = (4, 1)$, $C = (1, 3)$ on obtient $\mathcal{A}_{ABC} = \dfrac{1}{2}\,|4 \cdot 3 - 1 \cdot 1| = \dfrac{11}{2}$.

::grafico{area="3*x;x/4;0;1|(11-2*x)/3;x/4;1;4" vettori="0,0,4,1;0,0,1,3" segmenti="4,1,1,3;4,1,5,4;1,3,5,4" punti="0,0,pieno,A;4,1,pieno,B;1,3,pieno,C" xmin=-0.6 xmax=5.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Le triangle avec les sommets $A = (0, 0)$, $B = (4, 1)$, $C = (1, 3)$ est la moitié du parallélogramme avec les côtés $\overrightarrow{AB}$ et $\overrightarrow{AC}$, qui a la surface $11$"}

:::

## Parallélisme et alignement de points

:::definizione{#vettori-paralleli titolo="Vecteurs parallèles"}
Deux vecteurs non nul $\vec{u}$ et $\vec{v}$ sont appelés **parallèle**, écrit $\vec{u} \parallel \vec{v}$, s’ils ont la même direction, c’est-à-dire, s’il existe $\lambda \in \mathbb{R}$, nécessairement non nul, de sorte que $\vec{v} = \lambda\vec{u}$. L’orientation est la même pour $\lambda > 0$ et l’orientation opposée pour $\lambda < 0$. Dans les composantes, la condition indique que les composantes de $\vec{v}$ sont proportionnels à ceux de $\vec{u}$ ; par exemple $(2, -4, 6) = 2\,(1, -2, 3)$, par conséquent les deux vecteurs sont parallèles avec la même orientation.
:::

::::teorema{#criterio-di-parallelismo titolo="Critère de parallélisme"}
Soient $\vec{u}$ et $\vec{v}$ soient des vecteurs non nuls dans l’espace. Alors
$$
\vec{u} \parallel \vec{v}
\quad\Longleftrightarrow\quad
\vec{u} \times \vec{v} = \vec{0} .
$$
Dans le plan, pour les $\vec{u} = (u_1, u_2)$ et $\vec{v} = (v_1, v_2)$ non nul, la condition devient $u_1 v_2 - u_2 v_1 = 0$. Le critère transforme le parallélisme en équations dans les composantes et ne nécessite aucune division, donc il s’applique même lorsque certains composantes sont zéro ; lorsque les vecteurs dépendent de paramètres, on exige que les trois composantes de $\vec{u} \times \vec{v}$ soient zéro *simultanément*.

:::dimostrazione
Si $\vec{v} = \lambda\vec{u}$, par linéarité et anti-commutativité $\vec{u} \times \vec{v} = \lambda\,(\vec{u} \times \vec{u}) = \vec{0}$. Inversement, laissez $\vec{u} \times \vec{v} = \vec{0}$. Par **L’identité de Lagrange** $(\vec{u} \cdot \vec{v})^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2$. Se décomposer en $\vec{v} = \vec{v}_{\parallel} + \vec{v}_{\perp}$ par rapport à $\vec{u}$, avec $\vec{v}_{\parallel} = \lambda\vec{u}$ et $\lambda = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|^2}$. Comme $\vec{v}_{\parallel} \cdot \vec{v}_{\perp} = 0$, l’extension de $\|\vec{v}\|^2 = \|\vec{v}_{\parallel} + \vec{v}_{\perp}\|^2$ donne
$$
\begin{aligned}
\|\vec{v}_{\perp}\|^2 &= \|\vec{v}\|^2 - \lambda^2 \|\vec{u}\|^2 \\[6pt]
&= \|\vec{v}\|^2 - \frac{(\vec{u} \cdot \vec{v})^2}{\|\vec{u}\|^2} \\[6pt]
&= \|\vec{v}\|^2 - \|\vec{v}\|^2 = 0 ,
\end{aligned}
$$
donc $\vec{v}_{\perp} = \vec{0}$ et $\vec{v} = \lambda\vec{u}$. Le cas du plan suit en considérant les vecteurs dans l’espace avec le troisième composant zéro, dont le produit vectoriel est $(0, 0, u_1 v_2 - u_2 v_1)$.
:::
::::

:::richiamo{titolo="L’identité de Lagrange"}
Pour chaque paire de vecteurs $\vec{u}$, $\vec{v}$ dans l’espace, $\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2 - (\vec{u} \cdot \vec{v})^2$.
:::

:::teorema{#punti-allineati titolo="Points alignés"}
Trois points distincts $A$, $B$, $C$ sont **collinéaire** si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont parallèles, c’est-à-dire si et seulement si
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \vec{0} .
$$
Les trois points se trouvent sur la même droite exactement lorsque les segments $AB$ et $AC$ qui partagent le paramètre $A$ ont la même direction ; la condition suit alors celle du **critère de parallélisme**. En termes de zones, les points sont collinéaires lorsque le triangle $ABC$ est dégénéré, c’est-à-dire qu’il a une aire zéro. Pour $A = (1, 0, 2)$, $B = (2, 1, 1)$, $C = (4, 3, -1)$ on a $\overrightarrow{AB} = (1, 1, -1)$ et $\overrightarrow{AC} = (3, 3, -3) = 3\,\overrightarrow{AB}$, donc les points sont collinéaires.
:::

## Produit mixte, volumes et coplanarité

:::definizione{#prodotto-misto titolo="Produit mixte"}
Soit $\vec{u}$, $\vec{v}$, $\vec{w}$ être vecteurs dans l’espace. Le **scalaire triple produit** est le nombre réel $\vec{u} \cdot (\vec{v} \times \vec{w})$. En composants, par la formule pour le produit vectoriel,
$$
\vec{u} \cdot (\vec{v} \times \vec{w}) =
\begin{vmatrix}
u_1 & u_2 & u_3 \\
v_1 & v_2 & v_3 \\
w_1 & w_2 & w_3
\end{vmatrix} ,
$$
c’est-à-dire le déterminant de la matrice dont les lignes sont les composantes des trois vecteurs, étendu le long de la première ligne :
$$
\begin{aligned}
\vec{u} \cdot (\vec{v} \times \vec{w})
&= u_1 (v_2 w_3 - v_3 w_2) - u_2 (v_1 w_3 - v_3 w_1) \\[6pt]
&\quad + u_3 (v_1 w_2 - v_2 w_1) .
\end{aligned}
$$
D’après les propriétés des déterminants, qui sont abordés dans le sujet sur les déterminants, il s’ensuit que le produit scalaire triple ne change pas sous les permutations cycliques des trois vecteurs et que les changements signent si deux d’entre eux sont échangés : $\vec{u} \cdot (\vec{v} \times \vec{w}) = \vec{v} \cdot (\vec{w} \times \vec{u}) = -\,\vec{v} \cdot (\vec{u} \times \vec{w})$.
:::

:::esempio{titolo="Calcul d’un produit mixte"}
Pour $\vec{u} = (1, 0, 2)$, $\vec{v} = (0, 1, 1)$, $\vec{w} = (1, 1, 0)$ on a $\vec{v} \times \vec{w} = (1 \cdot 0 - 1 \cdot 1,\ 1 \cdot 1 - 0 \cdot 0,\ 0 \cdot 1 - 1 \cdot 1) = (-1, 1, -1)$, donc
$$
\vec{u} \cdot (\vec{v} \times \vec{w}) = -1 + 0 - 2 = -3 .
$$
L’élargissement du déterminant donne la même valeur, $1\,(0 - 1) - 0 + 2\,(0 - 1) = -3$.
:::

::::teorema{#volume-del-parallelepipedo titolo="Volume du parallélépipéd et du tétraèdre"}
Soit $\vec{u}$, $\vec{v}$, $\vec{w}$ être vecteurs dans l’espace appliqué au même point. Le volume du parallélépipéd ayant les trois vecteurs comme bords est
$$
V = \left| \vec{u} \cdot (\vec{v} \times \vec{w}) \right| ,
$$
et le volume du tétraèdre avec les verticilles $A$, $B$, $C$, $D$ est
$$
V_{ABCD} = \frac{1}{6}\, \left| \overrightarrow{AB} \cdot \left( \overrightarrow{AC} \times \overrightarrow{AD} \right) \right| .
$$
La valeur absolue est nécessaire parce que le produit scalaire triple peut être négatif ; son signe indique l’orientation du triple et n’a aucune signification pour le volume.

:::dimostrazione
Si $\vec{v} \times \vec{w} = \vec{0}$, les vecteurs $\vec{v}$ et $\vec{w}$ sont parallèles ou l’un d’eux est zéro, de sorte que le parallélépipéd est dégénéré et les deux membres sont égaux à $0$. Sinon, prendre comme base le parallélogramme avec les côtés $\vec{v}$ et $\vec{w}$, qui a la surface $\|\vec{v} \times \vec{w}\|$. Le vecteur $\vec{n} = \vec{v} \times \vec{w}$ est orthogonal à $\vec{v}$ et à $\vec{w}$, d’où le plan de la base, et la hauteur $h$ est la norme de la **projection orthogonale** de $\vec{u}$ dans la direction de $\vec{n}$ :
$$
h = \left\| \frac{\vec{u} \cdot \vec{n}}{\|\vec{n}\|^2}\, \vec{n} \right\| = \frac{|\vec{u} \cdot \vec{n}|}{\|\vec{n}\|} .
$$
Le volume est la surface de base multipliée par la hauteur, c’est-à-dire $\|\vec{n}\| \cdot \dfrac{|\vec{u} \cdot \vec{n}|}{\|\vec{n}\|} = |\vec{u} \cdot (\vec{v} \times \vec{w})|$. Le tétraèdre $ABCD$ a comme base la moitié de la base du parallélépipéd construit sur $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$, et la même hauteur ; puisque le volume d’une pyramide est un tiers de la surface de base multiplié par la hauteur, son volume est $\dfrac{1}{3} \cdot \dfrac{1}{2} = \dfrac{1}{6}$ du volume du parallélépipéd.
:::
::::

:::definizione{#vettori-complanari titolo="Vecteurs coplanaires"}
Trois vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ sont appelés **coplanaire** si, lorsqu’ils sont appliqués au même point, ils sont situés dans un plan. Quatre points sont appelés coplanaires s’il existe un plan contenant tous ces points. Trois vecteurs coplanaires forment un parallélépipède dégénéré, aplati sur un plan, et donc de volume zéro ; cette observation est la base du critère suivant.
:::

::::teorema{#criterio-di-complanarita titolo="Critère de coplanarité"}
Soit $\vec{u}$, $\vec{v}$, $\vec{w}$ être vecteurs dans l’espace. Alors
$$
\vec{u}, \vec{v}, \vec{w} \ \text{coplanaire}
\quad\Longleftrightarrow\quad
\vec{u} \cdot (\vec{v} \times \vec{w}) = 0 .
$$
Par conséquent, quatre points $A$, $B$, $C$, $D$ sont coplanaires si et seulement si $\overrightarrow{AB} \cdot \left( \overrightarrow{AC} \times \overrightarrow{AD} \right) = 0$. Le critère réduit la coplanarité au calcul d’un déterminant ; avec un paramètre, on obtient une équation dans le paramètre.

:::dimostrazione
Si $\vec{v} \times \vec{w} = \vec{0}$, les vecteurs $\vec{v}$ et $\vec{w}$ sont parallèles ou l’un d’eux est **nul**, ils sont donc couchés sur une droite et avec $\vec{u}$ ils sont dans un plan ; le produit triple scalaire est également zéro, donc l’équivalence tient. Si $\vec{n} = \vec{v} \times \vec{w} \neq \vec{0}$, les vecteurs $\vec{v}$ et $\vec{w}$ ne sont pas parallèles et déterminent un plan unique $\pi$ par le point d’application ; puisque $\vec{n}$ est orthogonal à $\vec{v}$ et à $\vec{w}$, le plan $\pi$ est composé des vecteurs orthogonaux à $\vec{n}$. $\vec{u}$ se trouve donc dans $\pi$ si et seulement si $\vec{u} \cdot \vec{n} = 0$, c’est-à-dire si et seulement si le produit triple scalaire est zéro.
:::
::::

:::esempio{titolo="Coplanarité avec un paramètre"}
Les vecteurs $\vec{u} = (1, 1, 0)$, $\vec{v} = (0, 1, 1)$, $\vec{w} = (1, k, 2)$ ont un triple produit scalaire
$$
\begin{vmatrix}
1 & 1 & 0 \\
0 & 1 & 1 \\
1 & k & 2
\end{vmatrix}
= 1\,(2 - k) - 1\,(0 - 1) + 0 = 3 - k ,
$$
donc ils sont **coplanaire** si et seulement si $k = 3$. En effet, pour $k = 3$ on vérifie que $\vec{w} = (1, 3, 2) = \vec{u} + 2\vec{v}$.
:::
