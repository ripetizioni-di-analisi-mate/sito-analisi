---
titolo: "Inéquations du premier degré"
sommario: "Distinguer une inégalité numérique d’une inéquation, représenter les solutions sur une droite graduée et les écrire sous forme d’intervalles. Résoudre des inéquations du premier degré, des systèmes, des inéquations produits ou quotients et des problèmes de recherche d’un minimum."
---

## Les inégalités et leurs propriétés

:::definizione{#disuguaglianza titolo="Inégalité numérique"}
Une **inégalité** compare deux nombres et indique lequel est le plus petit. Quatre symboles sont utilisés :

- $a < b$ se lit « $a$ est strictement inférieur à $b$ »,
- $a > b$ se lit « $a$ est strictement supérieur à $b$ »,
- $a \leq b$ se lit « $a$ est inférieur ou égal à $b$ », c’est-à-dire $a < b$ ou $a = b$,
- $a \geq b$ se lit « $a$ est supérieur ou égal à $b$ », c’est-à-dire $a > b$ ou $a = b$.

La fin pointue du symbole fait face au nombre plus petit. L’orientation du symbole est appelée **sens** de l’inégalité. Par exemple, $3 < 7$ et $7 > 3$ disent la même chose. L’énoncé $4 \leq 4$ est vrai parce que $4 = 4$, alors que $4 < 4$ est faux.

Le nombre $a$ est inférieur à $b$ exactement lorsque la différence $b - a$ est positive. Par exemple, $2 < 5$ parce que $5 - 2 = 3$ est positif, et $-5 < -2$ parce que $-2 - (-5) = -2 + 5 = 3$ est positif. Cette interprétation en termes de différence nous permet de justifier les propriétés des inégalités.
:::

:::osservazione{#retta-orientata-ordine titolo="Ordre sur la droite graduée"}
Sur la droite graduée introduite dans le chapitre sur les entiers, la flèche pointe de gauche à droite. De deux nombres, le **plus** est celui plus loin à droite. Par conséquent, chaque nombre négatif est inférieur à chaque nombre positif, et sur deux nombres négatifs, le plus grand est proche de zéro. Par exemple, $-2 > -5$, tout comme une température de $-2$ degrés est supérieure à un de $-5$ degrés.

::grafico{assi=0 uguale=1 linee="-6.2,0 6.2,0;5.9,0.15 6.2,0 5.9,-0.15;-6,-0.1 -6,0.1;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-5,0,pieno;-2,0,pieno;2,0,pieno;5,0,pieno" etichette="-6.16,-0.5,−6;-5.16,-0.5,−5;-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-6.6 xmax=6.6 ymin=-0.8 ymax=0.6 titolo="Sur la droite graduée, le nombre plus loin à droite est plus grand, donc $-5 < -2 < 2 < 5$"}

:::

:::richiamo{titolo="Règle des signes"}
Le produit de deux nombres non nuls est positif si les nombres ont le même signe et négatif s’ils ont des signes différents. Il en va de même pour le quotient.
:::

::::teorema{#proprieta-disuguaglianze titolo="Propriétés des inégalités"}
Soient $a$ et $b$ soient deux nombres avec $a < b$, et que $c$ soit n’importe quel nombre.

- L’ajout d’$c$ aux deux nombres ou la soustraction des deux laisse la direction inchangée : $a + c < b + c$ et $a - c < b - c$. Par exemple, à partir de $2 < 5$, nous obtenons $2 + 10 < 5 + 10$, c’est-à-dire $12 < 15$.
- Si $c$ est *positif*, le fait de multiplier ou de diviser les deux nombres par $c$ laisse la direction inchangée : $a \cdot c < b \cdot c$. Par exemple, à partir de $2 < 5$ et en multipliant par $3$ donne $6 < 15$.
- Si $c$ est *négatif*, multiplier ou diviser les deux nombres par $c$ **inverses** la direction : $a \cdot c > b \cdot c$. Par exemple, à partir de $2 < 5$ et en multipliant par $-3$ donne $-6 > -15$.

Les mêmes propriétés sont les mêmes pour les symboles $>$, $\leq$ et $\geq$. Le renversement de la direction signifie l’interchange entre $<$ et $>$ et $\leq$ avec $\geq$. Tous les calculs avec inégalités sont basés sur ces propriétés.

:::dimostrazione
L’idée est d’examiner la différence entre le plus grand nombre et le plus petit. Comme $a < b$, la différence $b - a$ est positive.

Pour plus de détails, nous calculons $(b + c) - (a + c) = b - a$. La différence est positive, donc $a + c < b + c$. En utilisant des nombres, $(5 + 10) - (2 + 10) = 15 - 12 = 3$, qui est précisément $5 - 2$.

Pour la multiplication, nous calculons $b \cdot c - a \cdot c = c \cdot (b - a)$, en calculant $c$ par la propriété distributive. Le facteur $b - a$ est positif.

- Si $c$ est positif, le produit $c \cdot (b - a)$ a deux facteurs positifs et est positif par la règle des signes. Par conséquent, $a \cdot c < b \cdot c$. Avec $a = 2$, $b = 5$ et $c = 3$, nous avons $15 - 6 = 9 = 3 \cdot 3$, ce qui est positif.
- Si $c$ est négatif, le produit $c \cdot (b - a)$ a un facteur négatif et un facteur positif, donc il est négatif par la règle de signe. La différence $b \cdot c - a \cdot c$ est donc négative, donc $b \cdot c < a \cdot c$, c’est-à-dire $a \cdot c > b \cdot c$. Avec $a = 2$, $b = 5$ et $c = -3$, nous avons $-15 - (-6) = -9 = -3 \cdot 3$, ce qui est négatif.

La division par $c$ équivaut à la multiplication par son $\dfrac{1}{c}$ réciproque, qui a le même signe que $c$, de sorte que les mêmes conclusions s’appliquent à la division.
:::
::::

:::attenzione
La multiplication par un nombre négatif nous oblige à inverser l’inégalité. En commençant par $2 < 5$ et en multipliant par $-1$ sans inverser, il donnerait $-2 < -5$, ce qui est faux. En effet, sur la droite graduée $-2$ est à droite de $-5$, donc $-2 > -5$.
:::

## Inéquations et intervalles

:::definizione{#disequazione titolo="Inéquations à une inconnue et solutions"}
Une **inégalité dans un inconnu** compare deux expressions impliquant un nombre inconnu, indiqué par $x$. Comme dans une équation, l’expression à gauche du symbole est appelée le côté gauche et l’expression à droite est appelée le côté droit. Une **solution** de l’inégalité est un nombre qui rend l’inégalité vraie lorsqu’il est substitué à $x$. Pour **résoudre** une inégalité est de trouver toutes ses solutions.

Par exemple, considérez plusieurs valeurs dans $2x - 1 > 5$.

- Lorsque $x = 4$, nous obtenons $2 \cdot 4 - 1 = 7$, et $7 > 5$ est vrai, donc $4$ est une solution.
- Lorsque $x = 3$, nous obtenons $2 \cdot 3 - 1 = 5$, et $5 > 5$ est faux, donc $3$ est exclu.
- Lorsque $x = 0$, nous obtenons $-1$, et $-1 > 5$ est faux.

Les solutions sont toutes des nombres supérieurs à $3$, y compris des décimales telles que $3.1$ ou $3.001$. Nous écrivons les solutions sous la forme de $x > 3$. Contrairement à une équation linéaire, qui n’a généralement qu’une seule solution, une inégalité a généralement infiniment de solutions.
:::

:::definizione{#intervalli titolo="Intervalles"}
La solution d’une inégalité est généralement un **intervalle**, c’est-à-dire une partie de la droite graduée. Un intervalle est indiqué par ses deux paramètres, écrits entre parenthèses ou entre parenthèses.

- Un *entre crochets* indique que le paramètre de référence appartient à l’intervalle (un paramètre inclus). On dessine un point sur la droite graduée.
- Un *entre parenthèses* indique que le paramètre est exclu. Nous dessinons un cercle ouvert sur la droite graduée.
- Le symbole $+\infty$, lu comme « l’infini positif », indique que l’intervalle s’étend indéfiniment à la droite. Le symbole $-\infty$, « l’infini négatif », indique qu’il s’étend à gauche. Ces symboles indiquent des directions et ne sont pas des nombres, donc ils prennent toujours entre parenthèses.

| inégalité | intervalle |
| --- | --- |
| $x > a$ | $(a, +\infty)$ |
| $x \geq a$ | $[a, +\infty)$ |
| $x < a$ | $(-\infty, a)$ |
| $x \leq a$ | $(-\infty, a]$ |
| $a < x < b$ | $(a, b)$ |
| $a \leq x \leq b$ | $[a, b]$ |
| $a < x \leq b$ | $(a, b]$ |

Par exemple, les solutions de $2x - 1 > 5$ sont $x > 3$, c’est-à-dire l’intervalle $(3, +\infty)$. La notation $-1 < x \leq 3$ est appelée double inégalité et indique les nombres qui sont à la fois plus grands que $-1$ et inférieurs ou égaux à $3$.
:::

:::esempio{titolo="Représenter des intervalles sur la droite graduée"}
Les solutions $x > 2$ forment l’intervalle $(2, +\infty)$. Nous assombrons la partie de la droite à droite de $2$ et marquons $2$ avec un cercle ouvert parce que $2 > 2$ est faux.

::grafico{assi=0 uguale=1 linee="-4.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" area="0.18;0;2;6.5" punti="2,0,vuoto" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-5 xmax=7 ymin=-0.8 ymax=0.6 titolo="Les solutions de $x > 2$ forment l’intervalle $(2, +\infty)$. Le cercle ouvert indique que $2$ est exclu"}

La double inégalité $-1 < x \leq 3$ correspond à l’intervalle $(-1, 3]$. Le nombre $-1$ est exclu et $3$ est inclus. Par exemple, $0$ et $2.5$ appartiennent à l’intervalle, alors que $-1$ et $4$ sont à l’extérieur.

::grafico{assi=0 uguale=1 linee="-4.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" area="0.18;0;-1;3" punti="-1,0,vuoto;3,0,pieno" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-5 xmax=7 ymin=-0.8 ymax=0.6 titolo="L’intervalle $(-1, 3]$ contient les nombres entre $-1$, exclus, et $3$, inclus"}

:::

## Principes d’équivalence

:::definizione{#disequazioni-equivalenti titolo="Inéquations équivalentes"}
Deux inégalités sont **équivalent** si elles ont les mêmes solutions. Par exemple, $2x > 6$ et $x > 3$ sont équivalents. Pour résoudre une inégalité, nous la transformons en une séquence d’inégalités équivalentes plus simples jusqu’à ce que nous atteignions une forme telle que $x > 3$, à partir de laquelle nous pouvons lire les solutions.
:::

:::richiamo{titolo="Principes d’équivalence pour les équations"}
L’ajout ou la soustraction du même nombre ou de la même expression des deux côtés d’une équation donne une équation équivalente. Multiplier ou diviser les deux côtés par le même nombre non nul donne une équation équivalente.
:::

:::teorema{#principi-equivalenza titolo="Principes d’équivalence des inéquations"}
- **Premier principe.** L’ajout ou la soustraction du même nombre ou de la même expression des deux côtés donne une inégalité équivalente avec la même direction. Il s’ensuit que nous pouvons *transposer* un terme d’un côté à l’autre en changeant son signe.
- **Deuxième principe.** Multiplier ou diviser les deux côtés par le même nombre *positif* donne une inégalité équivalente avec la même direction. Multiplier ou diviser par le même nombre *négatif* donne une inégalité équivalente avec la direction inversée.

Les deux principes découlent des propriétés des inégalités numériques parce que, pour chaque valeur de $x$, les deux membres sont des nombres. La seule différence par rapport aux principes des équations concerne le signe du multiplicateur.

Par exemple, dans $x + 7 < 3$, nous déplaçons $7$ à droite pour obtenir $x < 3 - 7$, c’est-à-dire $x < -4$. Dans $-2x < 8$, nous divisons les deux côtés par $-2$, ce qui est négatif, de sorte que l’inégalité se inverse et nous obtenons $x > -4$.
:::

:::esempio{titolo="Vérification numérique"}
Les solutions de $-2x < 8$ sont $x > -4$, c’est-à-dire l’intervalle $(-4, +\infty)$. Le nombre $0$ appartient à l’intervalle, et en effet $-2 \cdot 0 = 0$ et $0 < 8$ est vrai. Le nombre $-5$ se trouve en dehors de l’intervalle, et en effet $-2 \cdot (-5) = 10$ et $10 < 8$ est faux. Tester un nombre à l’intérieur de l’intervalle et un à l’extérieur est un moyen rapide de vérifier la direction.
:::

:::attenzione
Diviser $-2x < 8$ par $-2$ sans inverser l’inégalité donnerait $x < -4$, ce qui est incorrect. Le nombre $-5$ satisfait $x < -4$, mais lorsque $x = -5$ l’inégalité originale devient $10 < 8$, ce qui est faux.
:::

## Inéquations polynomiales du premier degré

:::definizione{#disequazione-primo-grado titolo="Inéquation polynomiale du premier degré"}
Une inégalité est **polynôme** ici si l’inconnu n’apparaît dans aucun dénominateur. C’est **linéaire** si, après avoir simplifié et déplacé les termes, nous pouvons l’écrire dans la forme
$$
a x > b ,
$$
ou avec $<$, $\geq$ ou $\leq$, où $a$ et $b$ sont des nombres et $a$ est non nul. Le nombre $a$ est appelé le **coefficient** de $x$. Par exemple, $3x - 5 < x + 1$ devient $2x < 6$, avec $a = 2$ et $b = 6$, et ses solutions sont $x < 3$.
:::

:::osservazione{#metodo-risoluzione titolo="Résoudre une inéquation du premier degré"}
Nous résolvons une inégalité polynôme linéaire dans les étapes suivantes, qui donnent chacune une inégalité équivalente.

1. Élargir les produits en utilisant la propriété distributive et les identités de produits spéciales.
2. S’il y a des fractions avec des dénominateurs numériques, multipliez les deux côtés par le plus petit commun multiple des dénominateurs. Ce nombre est positif, donc la direction reste la même.
3. Déplacez les termes contenant $x$ vers la gauche et les chiffres vers la droite, en changeant leurs signes.
4. Combiner des termes semblables pour obtenir $a x > b$.
5. Diviser les deux côtés par $a$. Si $a$ est positif, la direction reste la même. Si $a$ est négatif, la direction s’inverse.

Enfin, écrivez les solutions comme une inégalité et dans la notation inter-intervalle.
:::

:::esempio{titolo="Deux inéquations comportant des produits"}
Nous résolvons $3(x - 1) > x + 5$. L’extension du produit donne $3x - 3 > x + 5$. Le déplacement de $x$ vers la gauche et de $-3$ vers la droite donne $3x - x > 5 + 3$, c’est-à-dire $2x > 8$. Le coefficient $2$ est positif, donc diviser par $2$ préserve la direction, et les solutions sont $x > 4$, c’est-à-dire $(4, +\infty)$.

Nous résolvons $5 - 3x \geq x - 7$. Déplacement des termes donne $-3x - x \geq -7 - 5$, c’est-à-dire $-4x \geq -12$. Le coefficient $-4$ est négatif, donc diviser par $-4$ inverse l’inégalité :
$$
x \leq \frac{-12}{-4} , \qquad \text{c’est-à-dire} \qquad x \leq 3 .
$$
Les solutions sont $x \leq 3$, c’est-à-dire l’intervalle $(-\infty, 3]$. Comme un contrôle, lorsque $x = 3$ les deux membres sont égaux $5 - 9 = -4$ et $3 - 7 = -4$, et $-4 \geq -4$ est vrai.
:::

:::esempio{#disequazioni-con-frazioni titolo="Une inéquation avec des fractions"}
Nous résolvons
$$
\frac{x}{3} - \frac{x - 1}{2} < \frac{1}{6} .
$$
Le plus petit commun multiple des dénominateurs $3$, $2$ et $6$ est $6$. Nous multiplions les deux côtés par $6$, ce qui est positif, de sorte que la direction reste la même :
$$
\begin{aligned}
6 \cdot \frac{x}{3} - 6 \cdot \frac{x - 1}{2} &< 6 \cdot \frac{1}{6} \\[6pt]
2x - 3(x - 1) &< 1 \\[6pt]
2x - 3x + 3 &< 1 \\[6pt]
-x &< -2 .
\end{aligned}
$$
Multiplier par $-1$ inverse l’inégalité, de sorte que les solutions sont $x > 2$, c’est-à-dire $(2, +\infty)$.
:::

:::attenzione
Un signe moins avant une fraction change le signe de *chaque* terme dans son numérateur. Dans l’exemple, $-3(x - 1)$ est égal à $-3x + 3$. L’écriture de $-3x - 3$ donnerait $-x < 4$, c’est-à-dire $x > -4$, ce qui est incorrect. En effet, $0$ satisfait $x > -4$, mais lorsque $x = 0$ le côté gauche de l’inégalité originale est égal à $0 - \dfrac{-1}{2} = \dfrac{1}{2}$, et $\dfrac{1}{2} < \dfrac{1}{6}$ est faux.
:::

## Inéquations toujours vraies ou sans solution

:::teorema{#sempre-mai-verificate titolo="Inéquations à coefficient nul"}
Parfois, les termes contenant $x$ annulent et l’inégalité devient $0 \cdot x > b$, ou l’inégalité correspondante avec $<$, $\geq$ ou $\leq$. Le côté gauche est égal à $0$ pour chaque valeur de $x$, ce qui laisse une comparaison entre deux nombres.

- Si la comparaison est vraie, chaque nombre est une solution. L’inégalité est **toujours vrai**, et ses solutions sont toutes des nombres réels, c’est-à-dire le ensemble $\mathbb{R}$.
- Si la comparaison est fausse, aucun nombre n’est une solution. L’inégalité est **jamais vrai**, et sa solution est la solution vide, indiquée par $\emptyset$.

Par exemple, $0 \cdot x > -5$ est toujours vrai parce que $0 > -5$ est vrai. L’inégalité $0 \cdot x < -5$ n’est jamais vraie car $0 < -5$ est faux. Ces cas correspondent aux identités et aux équations incohérentes du chapitre sur les équations linéaires.
:::

:::esempio{titolo="Comparaison de trois cas"}
Dans $2(x + 3) > 2x + 1$, l’extension du produit donne $2x + 6 > 2x + 1$. Déplacement des termes donne $2x - 2x > 1 - 6$, c’est-à-dire $0 \cdot x > -5$. La comparaison $0 > -5$ est vraie, donc l’inégalité est **toujours vrai**. En effet, le côté gauche dépasse la droite par $5$ pour chaque $x$.

Dans $3x - 2(x - 1) \geq x + 2$, le côté gauche devient $3x - 2x + 2 = x + 2$, donc l’inégalité est $x + 2 \geq x + 2$, c’est-à-dire $0 \cdot x \geq 0$. La comparaison $0 \geq 0$ est vraie, donc l’inégalité est toujours vraie.

Avec le symbole $>$ à la place de $\geq$, l’inégalité $3x - 2(x - 1) > x + 2$ devient $0 \cdot x > 0$. La comparaison $0 > 0$ est fausse, donc l’inégalité est **jamais vrai** et son ensemble de solution est $\emptyset$.
:::

## Systèmes d’inéquations

:::definizione{#sistema-disequazioni titolo="Système d’inéquations"}
Un **système d’inégalités** consiste en deux ou plusieurs inégalités dans le même inconnu qui doivent être satisfaites *simultanément*. Il est écrit avec un appareil :
$$
\begin{cases}
x - 2 > 0 \\
2x \leq 10
\end{cases}
$$
Les solutions du système sont les nombres qui satisfont *toutes* les inégalités. Par exemple, $3$ est une solution car $3 - 2 = 1 > 0$ et $2 \cdot 3 = 6 \leq 10$. Le nombre $7$ satisfait la première inégalité et fait faux la seconde parce que $14 \leq 10$ est faux, donc il est exclu. Les systèmes sont utiles lorsqu’un problème impose plusieurs conditions à la fois, par exemple lorsque les dépenses doivent dépasser un certain montant et rester dans un budget.
:::

:::osservazione{#schema-sistema titolo="Représentation graphique d’un système"}
Pour résoudre un système, nous résolvons chaque inégalité séparément et trouvons ensuite les nombres que les solutions ont en commun. Dans le système précédent, la première inégalité donne $x > 2$, et la seconde division par $2$ donne $x \leq 5$. Au-dessus de la droite graduée, nous dessinons une droite pour chaque inégalité sur sa solution. Les solutions du système sont la partie où *toutes* les droites se chevauchent, donc $2 < x \leq 5$, c’est-à-dire l’intervalle $(2, 5]$.

::grafico{assi=0 uguale=1 linee="-5.6,0 7.6,0;7.3,0.15 7.6,0 7.3,-0.15;2,0.5 7.6,0.5;-3,0.9 5,0.9;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" area="1.1;0;2;5" segmenti="2,0,2,0.5;5,0,5,0.9" punti="2,0.5,vuoto;5,0.9,pieno;2,0,vuoto;5,0,pieno" etichette="-5.6,0.42,x > 2;-5.6,0.82,x ≤ 5;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7" xmin=-6 xmax=8 ymin=-0.8 ymax=1.4 titolo="Le graphique du système montre que les solutions de $x > 2$ et celles de $x \leq 5$ ont l’intervalle $(2, 5]$ en commun"}

:::

:::esempio{titolo="Un système sans solution"}
Dans le système
$$
\begin{cases}
x > 4 \\
x < 2
\end{cases}
$$
les solutions de la première inégalité sont les nombres à droite de $4$, et ceux de la seconde sont les nombres à gauche de $2$. Les deux droites ne se chevauchent pas sur le graphique, donc le système n’a pas de solutions et son ensemble de solutions est $\emptyset$.

::grafico{assi=0 uguale=1 linee="-5.6,0 7.6,0;7.3,0.15 7.6,0 7.3,-0.15;4,0.5 7.6,0.5;-3,0.9 2,0.9;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" segmenti="4,0,4,0.5;2,0,2,0.9" punti="4,0.5,vuoto;2,0.9,vuoto" etichette="-5.6,0.42,x > 4;-5.6,0.82,x < 2;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7" xmin=-6 xmax=8 ymin=-0.8 ymax=1.4 titolo="Les solutions de $x > 4$ et celles de $x < 2$ n’ont pas de nombres en commun, donc le système n’a pas de solutions"}

Il en va de même lorsqu’une inégalité n’est jamais vraie. Si une inégalité est toujours vraie, chaque nombre la satisfait, de sorte que les solutions du système sont celles des inégalités restantes.
:::

## Signe d’un produit et inéquations rationnelles

:::teorema{#segno-primo-grado titolo="Signe d’une expression du premier degré"}
Une expression comme $2x - 6$ change de signe à un seul point, où elle est nul. Les chiffres pour lesquels il est positif résolvent l’inégalité $2x - 6 > 0$, c’est-à-dire $x > 3$. $2x - 6$ est donc :

- positif pour $x > 3$, par exemple, quand $x = 4$ il est égal à $2$ ;
- zéro pour $x = 3$ ;
- négatif pour $x < 3$, par exemple, quand $x = 0$ il est égal à $-6$.

::grafico{assi=0 uguale=1 linee="-2.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="3,0,pieno" etichette="-1.3,0.35,−   −   −   −;4.1,0.35,+   +   +;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-3 xmax=7 ymin=-0.8 ymax=0.7 titolo="Signe de $2x - 6$ : négatif à gauche de $3$ et positif à droite. À $3$ l’expression est nul"}

De même, $4 - 2x > 0$ donne $-2x > -4$, c’est-à-dire $x < 2$, donc $4 - 2x$ est positif pour $x < 2$ et négatif pour $x > 2$. Lorsque le coefficient de $x$ est négatif, l’expression est positive à gauche de son zéro.
:::

:::teorema{#segno-prodotto titolo="Signe d’un produit de deux facteurs"}
Par la règle des signes, le produit de deux facteurs est :

- positif lorsque les deux facteurs ont le même signe ;
- négatif lorsque les deux facteurs présentent des signes différents ;
- zéro lorsque l’un au moins des deux facteurs est nul.

Cette règle nous permet de résoudre des inégalités comme $(x - 1)(x + 3) > 0$ sans étendre le produit. Par exemple, lorsque $x = 2$, les facteurs sont $1$ et $5$, à la fois positifs, et le produit $5$ positif. Lorsque $x = 0$, les facteurs sont $-1$ et $3$, et le produit $-3$ est négatif.
:::

:::definizione{#schema-dei-segni titolo="Tableau de signes"}
Un **tableau des signes** est un tableau indiquant le signe de chaque facteur et du produit. Nous trouvons les nombres où chaque facteur est zéro. Ces nombres divisent la droite graduée en intervalles. Le tableau comporte une ligne pour chaque facteur et une colonne pour chaque intervalle. La dernière ligne indique le signe du produit obtenu en utilisant la règle du signe.

Pour $(x - 1)(x + 3) > 0$, le facteur $x - 1$ est positif pour $x > 1$ et le facteur $x + 3$ est positif pour $x > -3$. Les nombres $-3$ et $1$ divisent la droite graduée en trois intervalles :
$$
\begin{array}{c|ccc}
 & x < -3 & -3 < x < 1 & x > 1 \\ \hline
x - 1 & - & - & + \\
x + 3 & - & + & + \\ \hline
(x - 1)(x + 3) & + & - & +
\end{array}
$$
Le produit est positif aux premier et troisième intervalles, de sorte que les solutions sont $x < -3$ ou $x > 1$. Le symbole est $>$, donc les nombres $-3$ et $1$, où le produit est zéro, sont exclus. Avec le symbole $\geq$, ils seraient inclus.

::grafico{assi=0 uguale=1 linee="-5.6,0 4.6,0;4.3,0.15 4.6,0 4.3,-0.15;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1" area="0.18;0;-5.6;-3|0.18;0;1;4.5" punti="-3,0,vuoto;1,0,vuoto" etichette="-5.16,-0.5,−5;-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4" xmin=-6 xmax=5 ymin=-0.8 ymax=0.6 titolo="Les solutions de $(x - 1)(x + 3) > 0$ sont $x < -3$ ou $x > 1$. Les nombres $-3$ et $1$ sont exclus"}

:::

:::definizione{#disequazioni-fratte titolo="Inéquation rationnelle"}
Une inégalité est **rationnel** ici si l’inconnu apparaît dans le dénominateur, comme dans
$$
\frac{x - 2}{x + 1} \geq 0 .
$$
Une fraction n’est définie que si son dénominateur est non nul. La **restriction de domaine** est donc $x + 1 \neq 0$, c’est-à-dire $x \neq -1$. Le signe d’un quotient suit la même règle que le signe d’un produit, donc nous utilisons un tableau de signe avec une ligne pour le numérateur et une pour le dénominateur.

Le numérateur $x - 2$ est positif pour $x > 2$ et le dénominateur $x + 1$ est positif pour $x > -1$ :
$$
\begin{array}{c|ccc}
 & x < -1 & -1 < x < 2 & x > 2 \\ \hline
x - 2 & - & - & + \\
x + 1 & - & + & + \\ \hline
\dfrac{x - 2}{x + 1} & + & - & +
\end{array}
$$
Le quotient est positif pour $x < -1$ et pour $x > 2$. Il est zéro à $x = 2$, qui est inclus parce que le symbole est $\geq$. Le nombre $-1$ est exclu par la restriction de domaine. Les solutions sont donc $x < -1$ ou $x \geq 2$.

::grafico{assi=0 uguale=1 linee="-4.6,0 5.6,0;5.3,0.15 5.6,0 5.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1" area="0.18;0;-4.6;-1|0.18;0;2;5.5" punti="-1,0,vuoto;2,0,pieno" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5" xmin=-5 xmax=6 ymin=-0.8 ymax=0.6 titolo="Les solutions de $\dfrac{x - 2}{x + 1} \geq 0$ sont $x < -1$ ou $x \geq 2$. Le nombre $-1$ est exclu parce qu’il fait le dénominateur zéro"}

:::

:::attenzione
Dans une inégalité rationnelle, nous ne pouvons pas simplement multiplier les deux côtés par le dénominateur parce que son signe varie avec $x$, donc nous ne savons pas si inverser l’inégalité. Multiplier $\dfrac{x - 2}{x + 1} \geq 0$ par $x + 1$ donnerait $x - 2 \geq 0$, c’est-à-dire $x \geq 2$, et certaines solutions seraient perdues. Par exemple, lorsque $x = -3$, le quotient est $\dfrac{-5}{-2} = \dfrac{5}{2}$, ce qui est supérieur à zéro, donc $-3$ est une solution même si $-3 \geq 2$ est faux.
:::

## Résoudre des problèmes à l’aide d’inéquations

:::osservazione{#problemi-disequazioni titolo="De l’énoncé à l’inéquation"}
Beaucoup de problèmes demandent un nombre minimum ou une limite supérieure, ou utilisent des phrases comme « au moins » et « au plus ». Nous choisissons l’inconnu, écrivons l’inégalité, et résolvons-le. Les expressions les plus courantes se traduisent comme suit :

| libellé | symbole |
| --- | --- |
| supérieur à, supérieur à | $>$ |
| inférieur à | $<$ |
| au moins, pas moins de | $\geq$ |
| au plus, pas plus que | $\leq$ |

Enfin, nous vérifions que la réponse est logique. Si l’inconnu compte des objets ou des personnes, seuls les entiers dans l’intervalle résultant sont des solutions.
:::

:::esempio{titolo="Payer chaque lessive ou acheter une carte de lavage ?"}
Dans une laverie, chaque lavage coûte $4.50$ euros. Sinon, les clients peuvent acheter une carte pour $10$ euros et payer $3$ euros par lavage. Nous cherchons le nombre minimum de lavages pour lesquels la carte coûte moins cher.

Soit $x$ le nombre de lavages. Sans la carte, le coût est de $4.5\,x$ euros, et avec la carte, il est de $10 + 3x$ euros. La carte coûte moins cher si
$$
10 + 3x < 4.5\,x .
$$
Déplacement des termes donne $3x - 4.5\,x < -10$, c’est-à-dire $-1.5\,x < -10$. La division par $-1.5$ inverse l’inégalité, et le quotient $\dfrac{-10}{-1.5}$ est positif parce que les deux nombres sont négatifs. Comme $\dfrac{10}{1.5} = \dfrac{100}{15} = \dfrac{20}{3}$, nous obtenons
$$
x > \frac{20}{3} .
$$
Le nombre $\dfrac{20}{3}$ se situe entre $6$ et $7$ car $6 \cdot 3 = 18$ et $7 \cdot 3 = 21$. Le nombre de lavages est un entier, donc la carte **coûts moins** pour les lavages $7$ ou plus. En guise de vérification, pour $7$ lave le coût est de $31.50$ euros sans la carte et $31$ euros avec elle. Pour les lavages $6$ il est de $27$ euros sans la carte et $28$ euros avec elle.

Le graphique montre le coût en euros en fonction du nombre de lavages $x$. Les droites se croisent lorsque $x = \dfrac{20}{3}$, où les deux coûts sont de $10 + 3 \cdot \dfrac{20}{3} = 30$ euros. À droite de ce point, la droite de la carte se trouve sous l’autre droite.

::grafico{f="4.5*x;10+3*x" xmin=0 xmax=10 ymin=0 ymax=45 nomi="x,euro" punti="6.667,30,pieno" segmenti="6.667,0,6.667,30" legenda="\text{sans carte de membre : } 4.5\,x;\text{avec carte de membre : } 10 + 3x" titolo="Le coût avec la carte est plus bas pour $x > \dfrac{20}{3}$, c’est-à-dire pour les lavages $7$ ou plus"}

:::

:::esempio{titolo="Un problème avec deux conditions"}
Nous cherchons les nombres pour lesquels la soustraction de $4$ de trois fois le nombre donne plus de $11$ et deux fois le nombre ne dépasse pas $16$. Les deux conditions s’appliquent immédiatement, donc nous écrivons un système :
$$
\begin{cases}
3x - 4 > 11 \\
2x \leq 16
\end{cases}
$$
La première inégalité donne $3x > 15$, c’est-à-dire $x > 5$. La seconde donne $x \leq 8$. Les solutions sont $5 < x \leq 8$, c’est-à-dire l’intervalle $(5, 8]$. Si nous ne cherchons que des entiers, les solutions sont $6$, $7$ et $8$.

::grafico{assi=0 uguale=1 linee="2.4,0 10.6,0;10.3,0.15 10.6,0 10.3,-0.15;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;8,-0.1 8,0.1;9,-0.1 9,0.1;10,-0.1 10,0.1" area="0.18;0;5;8" punti="5,0,vuoto;6,0,pieno;7,0,pieno;8,0,pieno" etichette="2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7;7.92,-0.5,8;8.92,-0.5,9;9.82,-0.5,10" xmin=2 xmax=11 ymin=-0.8 ymax=0.6 titolo="Les solutions du système forment l’intervalle $(5, 8]$. Les entiers dans cet intervalle sont $6$, $7$ et $8$"}

:::
