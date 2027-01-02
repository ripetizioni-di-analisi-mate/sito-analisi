---
titolo: "Factorisation, règle de Ruffini et division des polynômes"
sommario: "Définir un polynôme, reconnaître les identités remarquables et les utiliser pour développer une expression. Diviser des polynômes et factoriser un polynôme à l’aide de la règle de Ruffini."
---

## Polynômes et degré

:::definizione{#polinomi titolo="Polynôme et degré"}
Un **monôme** en la variable $x$ est le produit d’un nombre par une puissance de $x$ d’exposant entier naturel, par exemple $-5x^3$, $4x$ ou $7$. Un **polynôme** en la variable $x$ est une somme de monômes. En classant les termes par ordre décroissant des exposants, on obtient
$$
P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0 ,
$$
avec $a_n \neq 0$. Les nombres $a_n, \dots, a_0$ sont les coefficients. Le nombre $a_n$ est le **coefficient dominant**, $a_0$ est le terme constant et $n$ est le **degré**, noté $\deg P$. Le polynôme $P(x) = 2x^3 - 5x + 1$ a pour degré $3$, pour coefficient dominant $2$ et pour terme constant $1$. Le coefficient de $x^2$ vaut $0$.

La notation $P(c)$ désigne le nombre obtenu en remplaçant $c$ dans l’expression à la place de $x$. Un nombre $c$ est une **racine** de $P$ si $P(c) = 0$. Pour le polynôme au-dessus de $P(2) = 2 \cdot 8 - 5 \cdot 2 + 1 = 7$, donc $2$ n’est pas une racine.
:::

:::teorema{#principio-di-identita titolo="Principe d’identité des polynômes"}
Deux polynômes prennent la même valeur pour chaque $x$ réel si et seulement s’ils ont le **même degré** et le terme **mêmes coefficients**. Ce principe permet de déterminer des coefficients inconnus en équivalant aux coefficients des termes du même degré, et il est utilisé pour vérifier les divisions et les factorisations. De l’égalité $x^2 + bx + c = (x - 1)(x - 3) = x^2 - 4x + 3$ il s’ensuit que $b = -4$ et $c = 3$.
:::

:::esempio{titolo="Coefficients indéterminés"}
Nous cherchons $a$ et $b$ de telle sorte que $x^3 - 2x + 1 = (x - 1)(x^2 + ax + b)$ pour chaque $x$. L’expansion du côté droit est
$$
(x - 1)(x^2 + ax + b) = x^3 + (a - 1)\,x^2 + (b - a)\,x - b .
$$
Par le **principe de l’identité** les coefficients des termes du même degré coïncident, par conséquent,
$$
\begin{cases}
a - 1 = 0 \\[2pt]
b - a = -2 \\[2pt]
-b = 1
\end{cases}
$$
La première et la troisième équation donnent $a = 1$ et $b = -1$, et la seconde est également satisfaite, puisque $-1 - 1 = -2$. Donc $x^3 - 2x + 1 = (x - 1)(x^2 + x - 1)$. Le système a trois équations et deux inconnues, donc il peut être incohérent ; cela se produit lorsque $x - 1$ n’est pas un facteur du polynôme.
:::

:::osservazione
Dans le produit de deux polynômes les degrés **additionner**, donc $\deg (PQ) = \deg P + \deg Q$. Pour cette raison, un polynôme de degré $4$ calculé en deux facteurs de degré positif a des facteurs de degrés $1$ et $3$ ou $2$ et $2$.
:::

:::attenzione
Le degré de la somme est au plus le plus grand des degrés des termes, $\deg (P + Q) \leq \max(\deg P, \deg Q)$, et il est plus petit lorsque les termes du plus haut degré annulent. Par exemple, $(x^2 + 3x) + (-x^2 + 1) = 3x + 1$ a un degré $1$, alors que les deux termes de la somme ont un degré $2$.
:::

## Identités remarquables

Les identités suivantes sont utilisées pour toutes les valeurs de $A$ et $B$ et sont utilisées dans les *deux* sens, pour s’étendre et pour prendre des facteurs.

:::teorema{#prodotti-notevoli titolo="Carré et cube d’un binôme"}
$$
\begin{gathered}
(A + B)^2 = A^2 + 2AB + B^2, \qquad (A - B)^2 = A^2 - 2AB + B^2, \\[6pt]
(A + B)^3 = A^3 + 3A^2 B + 3A B^2 + B^3, \\[4pt]
(A - B)^3 = A^3 - 3A^2 B + 3A B^2 - B^3 .
\end{gathered}
$$
Lire de droite à gauche, ils **Facteur** : un trinôme est le **carré d’un binôme** quand deux termes sont carrés et le troisième est **deux fois le produit** des deux bases, et le signe de ce double produit détermine le signe dans le binomial.
:::

:::esempio
$(2x + 3)^2 = 4x^2 + 12x + 9$. Dans la direction opposée, $x^2 - 10x + 25 = (x - 5)^2$, puisque $x^2$ et $25$ sont les carrés de $x$ et $5$ et $-10x$ est le double produit $-2 \cdot x \cdot 5$. Pour le cube, $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.
:::

:::attenzione
Le carré d’une somme est différent de la somme des carrés, parce que l’expansion $(A + B)^2 = A^2 + 2AB + B^2$ contient le produit double ; par conséquent l’égalité $(A + B)^2 = A^2 + B^2$ ne tient que si $2AB = 0$. Avec $A = 1$ et $B = 2$ on a $(1 + 2)^2 = 9$, tandis que $1^2 + 2^2 = 5$ ; la différence $4$ est le double produit $2 \cdot 1 \cdot 2$. De la même manière, $(x + 3)^2 = x^2 + 6x + 9$ contient le terme $6x$, qui est absent dans $x^2 + 9$.
:::

:::esempio{titolo="Reconnaître le cube d’un binôme"}
Le polynomial $x^3 - 6x^2 + 12x - 8$ a quatre termes et les deux extérieurs sont les cubes $x^3$ et $-8 = (-2)^3$, donc nous essayons le cube de $x - 2$. Avec $A = x$ et $B = 2$ les termes intermédiaires de l’expansion de $(A - B)^3$ sont $-3A^2 B = -6x^2$ et $3AB^2 = 12x$, égaux à ceux donnés ; donc $x^3 - 6x^2 + 12x - 8 = (x - 2)^3$, et la seule vraie racine du polynôme est $2$.
:::

:::teorema{#differenza-di-quadrati titolo="Différence de deux carrés"}
$$
A^2 - B^2 = (A - B)(A + B)
$$
C’est la factorisation la plus rapide à reconnaître : deux carrés séparés par un **moins signe**. Il peut également être appliqué *plusieurs fois* dans une rangée, quand l’un des facteurs obtenus est lui-même une différence de carrés.
:::

:::esempio
$9x^2 - 16 = (3x - 4)(3x + 4)$. Avec deux applications successives, $x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$.
:::

:::esempio{titolo="Des polynômes comme bases de puissances"}
Les bases $A$ et $B$ peuvent elles-mêmes être des polynômes. Dans $(x + 1)^2 - 4$ on a $A = x + 1$ et $B = 2$, donc
$$
(x + 1)^2 - 4 = (x + 1 - 2)(x + 1 + 2) = (x - 1)(x + 3) .
$$
L’élargissement du carré donne d’abord $x^2 + 2x - 3$, ce qui nécessite une deuxième étape avec le trinôme du second degré monique ; la différence de carrés donne les facteurs en une seule étape.
:::

:::attenzione
La somme de deux carrés $x^2 + k^2$, avec $k \neq 0$, *ne peut pas* être factorisé en facteurs linéaires avec des coefficients réels. Par exemple $x^2 + 4 \geq 4 > 0$ pour chaque $x$, donc $x^2 + 4$ **n’a pas de racines réelles** et aucun facteur de la forme $x - c$ ne le divise.

::grafico{f="x^2+4;4" xmin=-3 xmax=3 ymin=-1 ymax=10 punti="0,4,pieno" titolo="$y = x^2 + 4$ ne va jamais en dessous de la droite $y = 4$ (en pointillése), qu’il touche au point $(0, 4)$, donc il ne répond pas à l’axe $x$ : $x^2 + 4$ n’a pas de racines réelles"}

:::

::::teorema{#somma-e-differenza-di-cubi titolo="Somme et différence de cubes"}
$$
A^3 + B^3 = (A + B)(A^2 - AB + B^2), \qquad
A^3 - B^3 = (A - B)(A^2 + AB + B^2)
$$
Le second facteur, **un quadratique qui n’est pas un carré parfait**, a un discriminant négatif et **n’a pas de racines réelles**, de sorte que la factorisation ne se poursuit pas ; le critère discriminant se trouve dans le chapitre sur les équations et les inégalités polynômes.

:::dimostrazione
L’idée est d’élargir le côté droit et de vérifier que les termes mixtes annulent :
$$
\begin{aligned}
(A + B)(A^2 - AB + B^2) &= A^3 - A^2 B + A B^2 + A^2 B - A B^2 + B^3 \\[6pt]
&= A^3 + B^3 .
\end{aligned}
$$
La formule de la différence est obtenue en remplaçant $B$ par $-B$. Pour le deuxième facteur, nous complétons le carré :
$$
A^2 - AB + B^2 = \left( A - \frac{B}{2} \right)^2 + \frac{3}{4}\, B^2 .
$$
Si $B \neq 0$, le premier terme est supérieur ou égal à zéro et le second est positif, donc $A^2 - AB + B^2 > 0$ pour chaque valeur de $A$. Par conséquent, lorsque $A$ contient les variables $x$ et $B$ est une constante non nulle, le second facteur **ne s’annule pas** pour tout $x$ réel. Pour $A^2 + AB + B^2$, le calcul est le même avec $A + \dfrac{B}{2}$. Par exemple, avec $A = x$ et $B = 2$, on a $x^2 - 2x + 4 = (x - 1)^2 + 3 \geq 3$.
:::
::::

:::esempio
$x^3 + 8 = (x + 2)(x^2 - 2x + 4)$, avec $A = x$ et $B = 2$. $27x^3 - 1 = (3x - 1)(9x^2 + 3x + 1)$ avec $A = 3x$ et $B = 1$.
:::

## Division de polynômes

:::teorema{#divisione-tra-polinomi titolo="Division euclidienne"}
Compte tenu d’un dividende $A(x)$ et d’un diviseur non nul $B(x)$, il existe un *unique* **quotient** $Q(x)$ et **restant** $R(x)$ de sorte que
$$
\begin{cases}
A(x) = B(x)\, Q(x) + R(x) \\[4pt]
R(x) = 0 \ \text{ ou } \ \deg R < \deg B
\end{cases}
$$
La structure est la même que celle de la division avec le reste entre entiers. Lorsque $R(x) = 0$ la division est **exact** et $B(x)$ divise $A(x)$, c’est-à-dire $B$ est un **Facteur** de $A$ ; pour cette raison, la division est un outil de factorisation.
:::

:::esempio{titolo="L’algorithme de division, étape par étape"}
Division de $A(x) = 2x^3 - 3x^2 + 4x - 5$ par $B(x) = x^2 - x + 1$. Le premier terme du quotient est le rapport des termes de **degré le plus élevé**, $\dfrac{2x^3}{x^2} = 2x$ ; le diviseur est multiplié par $2x$ et le produit est soustrait du dividende :
$$
2x^3 - 3x^2 + 4x - 5 - 2x\,(x^2 - x + 1) = -x^2 + 2x - 5 .
$$
Le reste partiel $-x^2 + 2x - 5$ a le degré $2$, égal au degré du diviseur, de sorte que l’algorithme **continue** sur le reste partiel. Le prochain terme du quotient est $\dfrac{-x^2}{x^2} = -1$ :
$$
-x^2 + 2x - 5 - (-1)(x^2 - x + 1) = x - 4 .
$$
Le nouveau reste partiel $x - 4$ a un degré $1$, inférieur au degré du diviseur, donc l’algorithme **stops**. Le quotient et le reste sont $Q(x) = 2x - 1$ et $R(x) = x - 4$, c’est-à-dire,
$$
2x^3 - 3x^2 + 4x - 5 = (x^2 - x + 1)(2x - 1) + x - 4 .
$$
:::

:::osservazione
Le dividende est écrit avec les degrés en ordre décroissant, et **degrés manquants** sont comptés avec le coefficient $0$. Le contrôle utilise le **principe de l’identité** : expansion $B(x)\,Q(x) + R(x)$ doit rendre $A(x)$, coefficient par coefficient.
:::

:::osservazione
Si $\deg A \geq \deg B$, le degré du quotient est la différence des degrés, $\deg Q = \deg A - \deg B$. En effet $\deg R < \deg B \leq \deg (BQ)$, donc $A = BQ + R$ a le même degré que $BQ$, qui par la règle du produit est $\deg B + \deg Q$. Dans la division de $2x^3 - 3x^2 + 4x - 5$ par $x^2 - x + 1$, le quotient $2x - 1$ a un degré $3 - 2 = 1$, et l’algorithme a exigé deux étapes, une pour chaque terme du quotient.
:::

## Théorème du reste et théorème de Ruffini<span id="théorème-du-reste-et-théorème-de-factorisation"></span>

::::teorema{#teorema-del-resto titolo="Théorème du reste"}
Le reste de la division de $P(x)$ par $x - c$ est $P(c)$. Le reste est donc obtenu par calcul de la valeur *unique* $P(c)$, **sans effectuer la division**. Le reste de $x^3 - 2x + 1$ divisé par $x - 2$ est $P(2) = 8 - 4 + 1 = 5$.

::grafico{f="x^3-2*x+1" xmin=-2.5 xmax=2.6 ymin=-4 ymax=8 punti="2,5,pieno,P(2) = 5" segmenti="2,0,2,5" titolo="$y = x^3 - 2x + 1$ : le reste de la division par $x - 2$ est la $P(2) = 5$-coordonnée en y du point du graphique avec $2$-coordonnée en x"}

:::dimostrazione
Par le **théorème en division avec reste** il existe $Q(x)$ et $R(x)$ de telle sorte que $P(x) = (x - c)\,Q(x) + R(x)$, avec $R(x) = 0$ ou $\deg R < \deg(x - c) = 1$. Dans les deux cas, $R(x)$ est une **constante** $R$. L’évaluation de l’égalité à $x = c$ donne
$$
P(c) = (c - c)\,Q(c) + R = 0 + R = R ,
$$
donc le reste **égale** $P(c)$.
:::
::::

:::esempio{titolo="Diviseur du premier degré de coefficient dominant différent de 1"}
Le reste de la division de $P(x)$ par $2x - 1$ est $P\left( \dfrac{1}{2} \right)$. En effet $2x - 1 = 2\left( x - \dfrac{1}{2} \right)$, et si $P(x) = \left( x - \dfrac{1}{2} \right) Q(x) + R$, alors $P(x) = (2x - 1)\, \dfrac{Q(x)}{2} + R$, avec la même constante restant $R$. Pour $P(x) = 4x^3 - 2x + 3$ on obtient
$$
P\left( \frac{1}{2} \right) = 4 \cdot \frac{1}{8} - 2 \cdot \frac{1}{2} + 3 = \frac{1}{2} - 1 + 3 = \frac{5}{2} ,
$$
donc le reste est $\dfrac{5}{2}$. Par le même raisonnement, le reste de la division par $ax + b$, avec $a \neq 0$, est $P\left( -\dfrac{b}{a} \right)$.
:::

:::teorema{#teorema-di-ruffini titolo="Théorème de factorisation"}
Le binomial $x - c$ divise $P(x)$ *si et seulement si* $P(c) = 0$, c’est-à-dire si et seulement si $c$ est une racine de $P$. L’énoncé suit de la **Autres théorèmes**, puisque la division est exacte si et seulement si le reste de la $P(c)$ est zéro. Le théorème relie les racines à la factorisation : chaque racine trouvée produit un **facteur linéaire**. Pour $P(x) = x^2 - 5x + 6$, nous avons $P(2) = 4 - 10 + 6 = 0$, donc $x - 2$ divise $P$ ; en effet $P(x) = (x - 2)(x - 3)$.

::grafico{f="x^2-5*x+6" xmin=-0.5 xmax=5 ymin=-1 ymax=6 punti="2,0,pieno;3,0,pieno" titolo="Les racines $2$ et $3$ de $P(x) = x^2 - 5x + 6$ sont les coordonnées x des points où le graphique rencontre l’axe $x$"}

:::

:::definizione{#molteplicita-di-una-radice titolo="Multiplicité d’une racine"}
Soit $c$ une racine du polynomial $P$ et que $m \geq 1$ soit un entier. La racine $c$ a **multiplicité** $m$ si
$$
P(x) = (x - c)^m\, Q(x) \qquad \text{avec } Q(c) \neq 0 ,
$$
c’est-à-dire, si $(x - c)^m$ divise $P$ et $(x - c)^{m + 1}$ ne le fait pas. Une racine de multiplicité $1$ est appelée **simple**, de multiplicité $2$ **double**, de multiplicité $3$ triple. La multiplicité se retrouve en divisant par $x - c$ jusqu’à ce que le quotient n’ait plus $c$ comme racine : le nombre de divisions exactes est $m$.

Si $P$ change signe que $x$ passe par $c$, dépend de la multiplicité. Pour $x \neq c$, le facteur $(x - c)^m$ est positif si $m$ est *pair* et du signe de $x - c$ si $m$ est *impair*. Le facteur $Q$ ne s’annule pas à $c$, de sorte que pour les valeurs de $x$ assez proches de $c$, il a le signe de $Q(c)$. Par conséquent, si $m$ est impair, $P$ **changement de signe** à $c$ et le graphique traverse l’axe $x$ ; si $m$ est pair, $P$ **ne change pas de signe** et le graphique touche l’axe $x$ sans le traverser. Dans le chapitre sur les équations et les inégalités polynômes, cette règle indique à quelles racines le signe d’un changement polynôme.
:::

:::esempio
$P(x) = x^3 - 3x^2 + 4 = (x - 2)^2 (x + 1)$. La racine $2$ est **double**, puisque $P(x) = (x - 2)^2\, Q(x)$ avec $Q(x) = x + 1$ et $Q(2) = 3 \neq 0$ ; la racine $-1$ est **simple**, puisque $P(x) = (x + 1)\,(x - 2)^2$ et $(-1 - 2)^2 = 9 \neq 0$. Près de $2$, le polynôme a le signe de $3\,(x - 2)^2$, positif des deux côtés ; en effet $P(1.9) = 0.01 \cdot 2.9 = 0.029$ et $P(2.1) = 0.01 \cdot 3.1 = 0.031$. Près de $-1$ il a le signe de $9\,(x + 1)$, qui change à $-1$ ; en effet $P(-1.1) = 9.61 \cdot (-0.1) = -0.961$ et $P(-0.9) = 8.41 \cdot 0.1 = 0.841$.

::grafico{f="x^3-3*x^2+4" xmin=-1.8 xmax=3.3 ymin=-4 ymax=7 punti="-1,0,pieno;2,0,pieno" titolo="$y = x^3 - 3x^2 + 4 = (x - 2)^2 (x + 1)$ traverse l’axe $x$ à la racine simple $-1$ et la touche sans la traverser à la racine double $2$"}

:::

:::esempio{titolo="Multiplicité par divisions successives"}
Pour $P(x) = x^3 - 3x + 2$, on a $P(1) = 1 - 3 + 2 = 0$. Deux divisions synthétiques successives avec $c = 1$ donnent
$$
\begin{array}{c|ccc|c}
 & 1 & 0 & -3 & 2 \\
1 &  & 1 & 1 & -2 \\ \hline
 & 1 & 1 & -2 & 0
\end{array}
\qquad\qquad
\begin{array}{c|cc|c}
 & 1 & 1 & -2 \\
1 &  & 1 & 2 \\ \hline
 & 1 & 2 & 0
\end{array}
$$
Le premier quotient $x^2 + x - 2$ est égal à $0$ à $x = 1$, donc la deuxième division est exacte ; le deuxième quotient $x + 2$ est égal à $3 \neq 0$ à $x = 1$, donc une troisième division ne serait pas exacte. Il y a deux divisions exactes, donc $1$ est une racine **double** et
$$
x^3 - 3x + 2 = (x - 1)^2 (x + 2) .
$$
:::

## Division synthétique

:::definizione{#ruffini titolo="Division synthétique"}
**Division synthétique** (règle de Ruffini) est le schéma qui effectue la division de $P(x)$ par $x - c$ en utilisant *uniquement* les coefficients.

1. Dans la première rangée, les coefficients de $P$ sont écrits par ordre décroissant, avec $0$ au lieu de degrés manquants ; le nombre $c$ est écrit à gauche.
2. Le premier coefficient est ramené inchangé dans la rangée de résultats.
3. Le dernier nombre inscrit dans la ligne de résultats est multiplié par $c$, le produit est inscrit dans la deuxième ligne sous le coefficient suivant et ajouté dans la colonne ; la somme est descendue dans la ligne de résultats. L’étape est répétée jusqu’à la dernière colonne.
4. Le dernier nombre dans la rangée de résultats est le **restant**, c’est-à-dire $P(c)$ ; les chiffres qui le précèdent sont le **coefficients du quotient**, qui a le degré $\deg P - 1$.
:::

:::esempio{titolo="Le schéma étape par étape"}
Division de $P(x) = x^3 - 2x^2 - 5x + 6$ par $x - 1$. Le diviseur a la forme $x - c$ avec $c = 1$. Dans la première ligne, on écrit les coefficients $1$, $-2$, $-5$, $6$ et à gauche le nombre $c = 1$.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 &  & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
La rangée de résultats, en dessous de la droite, est remplie de gauche à droite, une colonne à la fois.

- Première colonne : le coefficient $1$ est ramené sous la droite.
- Deuxième colonne : le dernier résultat est $1$, donc sous $-2$ on écrit $1 \cdot 1 = 1$ ; la somme dans la colonne est $-2 + 1 = -1$.
- Troisième colonne : le dernier résultat est $-1$, donc sous $-5$ on écrit $-1 \cdot 1 = -1$ ; la somme est $-5 + (-1) = -6$.
- Quatrième colonne : le dernier résultat est $-6$, donc sous $6$ on écrit $-6 \cdot 1 = -6$ ; la somme est $6 + (-6) = 0$.

Les trois premiers nombres en dessous de la droite, $1$, $-1$, $-6$, sont les coefficients du quotient. Le dividende a le degré $3$, donc le quotient a le degré $2$ et est $x^2 - x - 6$. Le dernier numéro, $0$, est le reste, donc $x - 1$ **divise** $P$ et
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6) = (x - 1)(x - 3)(x + 2) ,
$$
où la dernière égalité est vérifiée en élargissant le produit $(x - 3)(x + 2) = x^2 - x - 6$.

::grafico{f="x^3-2*x^2-5*x+6" xmin=-2.6 xmax=3.6 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" titolo="$y = x^3 - 2x^2 - 5x + 6$ répond à l’axe $x$ aux trois racines $-2$, $1$, $3$, un pour chaque facteur linéaire"}

:::

:::attenzione
À gauche du schéma on écrit le numéro $c$ pour lequel le diviseur a la forme $x - c$, c’est-à-dire la racine du diviseur. Pour le diviseur $x + 3 = x - (-3)$ on utilise $c = -3$. Avec $P(x) = x^2 + x - 6$ et $c = -3$, le système est
$$
\begin{array}{c|cc|c}
 & 1 & 1 & -6 \\
-3 &  & -3 & 6 \\ \hline
 & 1 & -2 & 0
\end{array}
$$
où $1 \cdot (-3) = -3$ et $1 + (-3) = -2$, puis $-2 \cdot (-3) = 6$ et $-6 + 6 = 0$. Le quotient est $x - 2$ et le reste est $0$, donc $x^2 + x - 6 = (x + 3)(x - 2)$. Avec $c = 3$, le système calcule le reste de $P(3) = 6$, qui est le reste de la division par $x - 3$.
:::

:::osservazione
La division synthétique s’applique également à un diviseur $ax + b$ avec $a \neq 0$ et $a \neq 1$. Comme $ax + b = a\left( x + \dfrac{b}{a} \right)$, on divise par $x + \dfrac{b}{a}$ puis le quotient par $a$ ; le reste ne change pas. Pour diviser $2x^2 + 3x - 2$ par $2x - 1$, on utilise $c = \dfrac{1}{2}$ :
$$
\begin{array}{c|cc|c}
 & 2 & 3 & -2 \\
\frac{1}{2} &  & 1 & 2 \\ \hline
 & 2 & 4 & 0
\end{array}
$$
Le quotient de la division par $x - \dfrac{1}{2}$ est $2x + 4$, donc le quotient de la division par $2x - 1$ est $\dfrac{2x + 4}{2} = x + 2$, avec le reste $0$, et $2x^2 + 3x - 2 = (2x - 1)(x + 2)$.
:::

## Racines rationnelles

::::teorema{#radici-razionali titolo="Trouver des racines rationnelles"}
Soit $P(x) = a_n x^n + \dots + a_0$ avoir des coefficients entiers, avec $a_0 \neq 0$. Si la fraction $\dfrac{p}{q}$, en termes les plus bas, est une racine de $P$, alors $p$ **divise le terme constant** $a_0$ et $q$ **divise le coefficient de tête** $a_n$. Le théorème fournit une liste de candidats *finie* ; chaque candidat $c$ est testé en calculant $P(c)$, et par le **théorème des facteurs** chaque candidat avec $P(c) = 0$ produit le facteur $x - c$. Lorsque le coefficient de tête est $1$, toutes les racines rationnelles sont des entiers qui divisent le terme constant.

:::dimostrazione
L’idée est de dégager les dénominateurs et de lire l’égalité qui en résulte comme une égalité entre les entiers. Soit $P\left( \dfrac{p}{q} \right) = 0$, avec des entiers de coprime $p$ et $q$, c’est-à-dire sans diviseur commun supérieur à $1$, et $q > 0$. Multiplier l’égalité par $q^n$ donne
$$
a_n p^n + a_{n-1} p^{n-1} q + \dots + a_1 p\, q^{n-1} + a_0 q^n = 0 .
$$
Tous les termes sauf le dernier contiennent le facteur $p$, donc
$$
a_0 q^n = -p \left( a_n p^{n-1} + a_{n-1} p^{n-2} q + \dots + a_1 q^{n-1} \right) ,
$$
et le second facteur de droite est un entier ; donc $p$ divise $a_0 q^n$. Nous utilisons maintenant la propriété des entiers selon laquelle, si un entier divise un produit et est coprime avec l’un des deux facteurs, alors il divise l’autre. Puisque $p$ est coprime avec $q$, il est également coprime avec $q^n$, donc $p$ **divise** $a_0$. De la même manière, tous les termes, sauf le premier, contiennent le facteur $q$, donc $q$ divise $a_n p^n$ ; puisque $q$ est coprime avec $p^n$, le dénominateur $q$ **divise** $a_n$.
:::
::::

:::attenzione
Un polynôme dont les candidats ne sont pas des racines n’a pas de racines *rationnel*, et il peut avoir des racines réelles irrationnelles. Pour $x^2 - 2$, les candidats $\pm 1$, $\pm 2$ donnent les valeurs $-1$ et $2$, qui sont différentes de zéro ; cependant $x^2 - 2 = \left( x - \sqrt{2} \right)\left( x + \sqrt{2} \right)$, comme la différence des carrés de $x$ et de $\sqrt{2}$. La recherche de racines rationnelles ne suffit donc pas à établir qu’un facteur quadratique n’a pas de racines réelles.
:::

:::esempio
$P(x) = 2x^3 + x^2 - 5x + 2$. Les diviseurs du terme constant $2$ sont $\pm 1, \pm 2$ ; les diviseurs positifs du coefficient de tête $2$ sont $1, 2$. Les candidats sont donc $\pm 1$, $\pm 2$, $\pm\dfrac{1}{2}$. Comme $P(1) = 2 + 1 - 5 + 2 = 0$, le nombre $1$ est une **racine** et $x - 1$ divise $P$. Chaque candidat n’est *pas* une racine : $P(-1) = -2 + 1 + 5 + 2 = 6 \neq 0$.

::grafico{f="2*x^3+x^2-5*x+2" xmin=-2.6 xmax=1.8 ymin=-3 ymax=8 punti="1,0,pieno;-1,6,pieno,P(−1) = 6" etichette="1.15,-0.9,P(1) = 0" segmenti="-1,0,-1,6" titolo="$y = 2x^3 + x^2 - 5x + 2$ : le candidat $1$ est une racine, le candidat $-1$ n’est pas, puisque $P(-1) = 6$ ; le graphique rencontre également l’axe $x$ aux candidats $-2$ et $\dfrac{1}{2}$"}

:::

## Stratégie de factorisation

:::definizione{#raccoglimenti titolo="Facteurs communs et facteurs de regroupement"}
**Facteurs communs** extrait un facteur partagé par *tous* les termes :
$$
6x^3 - 4x^2 + 2x = 2x\,(3x^2 - 2x + 1) .
$$
**Factorisation par regroupement** regroupe les termes et les facteurs d’un facteur de chaque groupe ; la méthode est complète lorsque les groupes quittent le même facteur commun, qui est à son tour pris en compte :
$$
x^3 + 2x^2 + 3x + 6 = x^2 (x + 2) + 3\,(x + 2) = (x + 2)(x^2 + 3) .
$$
:::

:::teorema{#trinomio-speciale titolo="Trinôme unitaire du second degré"}
$$
x^2 + (a + b)\,x + ab = (x + a)(x + b)
$$
Le $x^2 + sx + p$ trinôme est calculé avec deux nombres $a$ et $b$ qui satisfont
$$
\begin{cases}
a + b = s \\[2pt]
a \cdot b = p
\end{cases}
$$
Par exemple $x^2 + 5x + 6 = (x + 2)(x + 3)$, puisque $2 + 3 = 5$ et $2 \cdot 3 = 6$ ; de même $x^2 - x - 12 = (x + 3)(x - 4)$, puisque $3 + (-4) = -1$ et $3 \cdot (-4) = -12$.
:::

:::esempio{titolo="Trinôme unitaire du second degré à deux variables"}
Le trinôme $x^2 - 5xy + 6y^2$, lu comme trinôme dans la variable $x$, a la somme $s = -5y$ et le produit $p = 6y^2$. Les deux termes recherchés sont $-2y$ et $-3y$, puisque $-2y + (-3y) = -5y$ et $(-2y)(-3y) = 6y^2$, donc $x^2 - 5xy + 6y^2 = (x - 2y)(x - 3y)$.
:::

:::definizione{#strategia-di-fattorizzazione titolo="Stratégie de factorisation"}
La factorisation d’un polynôme se produit dans l’ordre suivant, et après *chacune* étape **recommence à la première étape** sur les facteurs obtenus.

1. Facteurs communs.
2. Reconnaître les identités algébriques standard : carré et cube d’un binomial, différence de carrés, somme et différence de cubes.
3. Pour les trinômes de la forme $x^2 + sx + p$, le trinôme du second degré monique.
4. Avec quatre termes ou plus, factoring en regroupant.
5. Trouver des racines rationnelles et une division synthétique : chaque racine $c$ trouvée produit le facteur $x - c$ et diminue le degré du quotient par un. Cette étape s’applique également aux trinômes quadratiques $ax^2 + bx + c$ avec des racines rationnelles et $a \neq 1$, qui ne sont pas des trinômes quadratiques moniques.

La factorisation **fin** lorsque chaque facteur a un degré $1$ ou est un facteur quadratique **sans racines réelles** ; comment reconnaître ce dernier avec le discriminant se trouve dans le chapitre sur les équations et les inégalités polynômes.
:::

:::esempio{titolo="Une factorisation complète"}
$$
2x^4 + 2x^3 - 12x^2 = 2x^2\,(x^2 + x - 6) = 2x^2\,(x + 3)(x - 2)
$$
La première étape est **en tenant compte du facteur commun** $2x^2$. Le facteur $x^2 + x - 6$ est un **trinôme du second degré monique**, puisque $3 + (-2) = 1$ et $3 \cdot (-2) = -6$, donc il est un facteur $(x + 3)(x - 2)$. Les facteurs non constants, à savoir $x$ (qui apparaît deux fois), $x + 3$ et $x - 2$, ont tous un degré $1$, donc la factorisation est **terminée**.

::grafico{f="2*x^4+2*x^3-12*x^2" xmin=-3.6 xmax=2.5 ymin=-35 ymax=15 punti="-3,0,pieno;0,0,pieno;2,0,pieno" titolo="$y = 2x^4 + 2x^3 - 12x^2$ : à la racine simple $-3$ et $2$, le graphique traverse l’axe $x$ ; à la racine $0$, double en raison du facteur $x^2$, il touche l’axe sans le traverser"}

:::

:::esempio{titolo="Une somme de carrés de degré quatre"}
Le binomial $x^4 + 4$ est positif pour chaque $x$, donc il n’a pas de racines réelles et aucun facteur linéaire ; il peut néanmoins être pris en compte en deux facteurs quadratiques. Nous ajoutons et soustrayez $4x^2$, qui est le double du produit de $x^2$ et $2$ :
$$
\begin{aligned}
x^4 + 4 &= x^4 + 4x^2 + 4 - 4x^2 \\[6pt]
&= \left( x^2 + 2 \right)^2 - (2x)^2 \\[6pt]
&= \left( x^2 - 2x + 2 \right)\left( x^2 + 2x + 2 \right) .
\end{aligned}
$$
La dernière étape est une différence de carrés avec $A = x^2 + 2$ et $B = 2x$. Les deux facteurs peuvent être écrits comme $(x - 1)^2 + 1$ et $(x + 1)^2 + 1$, donc ils sont positifs pour chaque $x$ et n’ont pas de racines réelles ; d’où la factorisation est **terminée**.
:::
