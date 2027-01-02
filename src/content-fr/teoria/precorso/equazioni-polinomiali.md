---
titolo: "Équations et inéquations polynomiales et rationnelles"
sommario: "Résoudre des équations du premier et du second degré et réduire le degré d’un polynôme par factorisation. Étudier les conditions de définition des expressions rationnelles. Résoudre des inéquations à l’aide de la parabole, d’un tableau de signes ou d’un système."
---

## Équations du premier degré

:::definizione{#equazioni-primo-grado titolo="Équation du premier degré"}
Pour l’équation $ax + b = 0$, si $a \neq 0$, il existe une *unique* solution
$$
x = -\frac{b}{a} .
$$
Cette forme est atteinte avec le **principes d’équivalence** : ajouter la même quantité aux deux côtés et multiplier les deux côtés par la même quantité *non nul* produisent des équations avec les mêmes solutions. Pour $a = 0$, l’équation se réduit à $b = 0$ et il y a deux cas :

- $b \neq 0$ : pas de solution (équation **Incohérence**) ;
- $b = 0$ : chaque $x$ est une solution (**identité**).

Par exemple, $3(x - 2) + 5 = 2x$ est équivalent à $3x - 6 + 5 = 2x$, c’est-à-dire à $3x - 1 = 2x$. La soustraction de $2x$ des deux côtés et l’ajout de $1$ des deux côtés donne $x = 1$.
:::

:::esempio{titolo="Une équation linéaire avec un paramètre"}
$(k - 2)\,x = k^2 - 4$, où $k$ est un nombre réel donné. Le coefficient de $x$ est de $k - 2$, de sorte que la discussion sépare le cas où elle est non nulle du cas où elle est nulle.

- Pour $k \neq 2$ les deux membres sont divisés par $k - 2$ ; puisque $k^2 - 4 = (k - 2)(k + 2)$, la seule solution est $x = k + 2$.
- Pour $k = 2$, l’équation devient $0 \cdot x = 0$, qui est une **identité**, donc chaque $x$ réel est une solution.

Pour $k = 3$ nous obtenons $x = 5$ ; pour $k = -2$, nous obtenons $x = 0$.
:::

:::attenzione
La division des deux côtés par une expression contenant $x$ suppose que l’expression est non nulle et peut perdre des solutions. De $x^2 = 3x$, en divisant par $x$, nous obtenons $x = 3$ ; la valeur $x = 0$ satisfait à l’équation originale, puisque $0 = 0$, et elle a été perdue. Déplacer tout à gauche donne $x\,(x - 3) = 0$, donc les solutions sont $0$ et $3$.
:::

## Équations du second degré

::::teorema{#equazioni-secondo-grado titolo="Formule de résolution d’une équation du second degré"}
L’équation $ax^2 + bx + c = 0$ avec $a \neq 0$ a **Discriminant** $\Delta = b^2 - 4ac$. Si $\Delta \geq 0$ les solutions sont
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} ;
$$
si $\Delta < 0$ il y a **pas de vraies solutions**. La formule résout *chaque* équation du second degré, donc chaque équation polynôme est considérée comme résolue une fois qu’elle est réduite à des facteurs de degré au plus deux.

:::dimostrazione
Comme $a \neq 0$, le fait de multiplier les deux côtés par $4a$ donne l’équation équivalente $4a^2 x^2 + 4abx + 4ac = 0$. Les deux premiers termes peuvent être **complété à un carré**, puisque $4a^2 x^2 + 4abx = (2ax + b)^2 - b^2$, de sorte que l’équation peut être réécrite comme
$$
(2ax + b)^2 = b^2 - 4ac = \Delta .
$$
Si $\Delta < 0$ no $x$ le satisfait, car un carré n’est *jamais* négatif. Si $\Delta \geq 0$, l’égalité est maintenue lorsque $2ax + b = \pm\sqrt{\Delta}$, donc
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$
:::
::::

:::osservazione
Lorsque le coefficient $b$ est pair, c’est-à-dire $b = 2\beta$, le discriminant est $\Delta = 4\beta^2 - 4ac = 4\left( \beta^2 - ac \right)$, donc $\sqrt{\Delta} = 2\sqrt{\dfrac{\Delta}{4}}$ et l’annulation du facteur $2$ donne la **formule réduite**
$$
x = \frac{-\beta \pm \sqrt{\dfrac{\Delta}{4}}}{a}, \qquad \frac{\Delta}{4} = \beta^2 - ac .
$$
Pour $x^2 - 6x + 7 = 0$ nous avons $\beta = -3$ et $\dfrac{\Delta}{4} = 9 - 7 = 2$, donc $x = 3 \pm \sqrt{2}$. Avec la formule complète, nous aurions $\Delta = 8$ et $x = \dfrac{6 \pm 2\sqrt{2}}{2}$, qui après simplification donne le même résultat.
:::

:::definizione{#discriminante titolo="Discriminant"}
Le signe de $\Delta = b^2 - 4ac$ détermine le nombre de solutions réelles :

- $\Delta > 0$: **deux solutions réelles distinctes** $x_1 \neq x_2$;
- $\Delta = 0$: **une solution double réelle** $x = -\dfrac{b}{2a}$;
- $\Delta < 0$: **pas de solution réelle**.

Pour $x^2 - 2x - 3 = 0$, nous avons $\Delta = 4 + 12 = 16 > 0$ et les solutions sont $x = \dfrac{2 \pm 4}{2}$, c’est-à-dire $3$ et $-1$. Pour $x^2 + 2x + 1 = 0$, nous avons $\Delta = 0$ et $x = -1$ est une double racine. Pour $x^2 + x + 1 = 0$, nous avons $\Delta = -3 < 0$ et aucune solution réelle.

::grafico{f="x^2-2*x-3;x^2+2*x+1;x^2+x+1" xmin=-4 xmax=4 ymin=-5 ymax=8 punti="3,0,pieno;-1,0,pieno" titolo="$y = x^2 - 2x - 3$ ($\Delta > 0$) répond à l’axe $x$ à $-1$ et à $3$ ; $y = x^2 + 2x + 1$ (en pointillés, $\Delta = 0$) ne le touche qu’à $-1$ ; $y = x^2 + x + 1$ (rouge, $\Delta < 0$) ne le rencontre pas"}

:::

:::esempio{titolo="Discriminant d’une équation à paramètre"}
Nous recherchons les valeurs de $k$ pour lesquelles $x^2 - 2kx + k + 2 = 0$ a **deux solutions réelles distinctes**. Le coefficient $b = -2k$ est pair, on utilise donc
$$
\frac{\Delta}{4} = k^2 - (k + 2) = k^2 - k - 2 = (k - 2)(k + 1) .
$$
Il y a deux solutions distinctes lorsque $\dfrac{\Delta}{4} > 0$, qui est une **inégalité quadratique** dans le paramètre $k$. Le produit $(k - 2)(k + 1)$ est positif lorsque les deux facteurs ont le même signe. Ils sont à la fois positifs pour $k > 2$ et négatifs pour $k < -1$, de sorte que la condition est satisfaite pour $k < -1$ ou $k > 2$. Pour $k = -1$ et pour $k = 2$, le discriminant est zéro et l’équation devient $(x + 1)^2 = 0$ ou $(x - 2)^2 = 0$, avec une double solution.
:::

:::definizione{#equazioni-incomplete titolo="Équations incomplètes"}
La formule de résolution du second degré s’applique également aux équations avec $b = 0$ ou $c = 0$ ; ces cas sont résolus directement avec moins de calculs.

- **Équation sans terme constant** $ax^2 + bx = 0$ : la sortie de $x$ donne $x\,(ax + b) = 0$, avec des solutions $x = 0$ et $x = -\dfrac{b}{a}$.
- **Équation sans terme linéaire** $ax^2 + c = 0$ : il est équivalent à $x^2 = -\dfrac{c}{a}$ ; si $-\dfrac{c}{a} > 0$ les solutions sont $x = \pm\sqrt{-\dfrac{c}{a}}$, si $-\dfrac{c}{a} = 0$ la seule solution est $x = 0$, si $-\dfrac{c}{a} < 0$ il n’y a pas de vraies solutions.

Par exemple, $3x^2 - 12 = 0$ est équivalent à $x^2 = 4$, donc $x = \pm 2$.
:::

::::teorema{#somma-e-prodotto titolo="Somme et produit des racines"}
Si $\Delta \geq 0$, les racines $x_1$ et $x_2$ de $ax^2 + bx + c = 0$ (éventuellement coïncidant) satisfont
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a} ,
$$
et les facteurs trinômes
$$
ax^2 + bx + c = a\,(x - x_1)(x - x_2) .
$$
Les deux égalités découlent de la **Formule quadrimatique**, en ajoutant et en multipliant les expressions des racines ; la factorisation est vérifiée en élargissant le $a\,(x - x_1)(x - x_2) = ax^2 - a\,(x_1 + x_2)\,x + a\,x_1 x_2$ et en remplaçant la somme et le produit. On y trouve des racines entières mentalement et des facteurs trinômes : pour $x^2 - 7x + 12$ deux nombres avec la somme $7$ et le produit $12$ sont $3$ et $4$, de sorte que les racines sont $3$ et $4$ et le trinôme est $(x - 3)(x - 4)$. Lorsque les racines sont rationnelles, la même factorisation est également obtenue en trouvant les racines rationnelles et en appliquant la division synthétique, comme dans le chapitre sur la factorisation des polynômes ; la formule de résolution du second degré lui donne aussi quand les racines sont irrationnelles.

:::dimostrazione
Par la formule de résolution du second degré, les racines sont $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$. En somme, les termes avec $\sqrt{\Delta}$ annuler, donc
$$
x_1 + x_2 = \frac{-2b}{2a} = -\frac{b}{a} .
$$
Le produit des numérateurs est le produit de la somme et la différence de $-b$ et $\sqrt{\Delta}$, donc il est égal à $b^2 - \Delta = b^2 - \left( b^2 - 4ac \right) = 4ac$, et
$$
x_1 \cdot x_2 = \frac{4ac}{4a^2} = \frac{c}{a} .
$$
Si $\Delta = 0$ les deux expressions coïncident et les calculs restent valides avec $x_1 = x_2$.
:::
::::

:::osservazione
Le signe des racines peut être lu à partir des coefficients sans résoudre l’équation. Si $\dfrac{c}{a} < 0$, le produit des racines est négatif, de sorte que les racines sont réelles et **d’un signe opposé** ; en effet, le discriminant est positif, parce que $ac < 0$ donne $-4ac > 0$ et donc $\Delta = b^2 - 4ac > 0$. Pour $3x^2 + 5x - 7 = 0$, le produit est égal à $-\dfrac{7}{3}$, donc l’équation a une racine positive et une racine négative ; la formule de résolution du second degré les donne comme $\dfrac{-5 \pm \sqrt{109}}{6}$, c’est-à-dire environ $0.91$ et $-2.57$.
:::

## Équations de degré supérieur

:::teorema{#legge-di-annullamento titolo="Règle du produit nul"}
Un produit est nul *si et seulement si* *au moins un* des facteurs est nul :
$$
A \cdot B = 0 \iff A = 0 \ \text{ ou } \ B = 0 .
$$
La propriété transforme une équation de haut degré en plusieurs équations de bas degré, donc la résolution passe par **factorisation**. De $(x - 1)(x + 4) = 0$ il s’ensuit que $x = 1$ ou $x = -4$.
:::

:::definizione{#grado-superiore titolo="Résoudre par factorisation"}
Une équation polynôme $P(x) = 0$ de degré supérieur à deux est résolue en trois étapes : déplacer chaque terme à gauche, facteur $P$ en utilisant le **stratégie de factorisation** (voir le chapitre sur les polynômes factoring), appliquer la **règle du produit nul** à chaque facteur. Un polynôme de degré $n$ a *au plus* $n$ racines réelles, de sorte que les solutions trouvées avec une factorisation complète sont toutes d’eux.
:::

:::esempio{titolo="Résolution par division synthétique"}
$x^3 - 3x + 2 = 0$. Comme $P(1) = 1 - 3 + 2 = 0$, le binomial $x - 1$ divise $P$ et **Division synthétique** donne
$$
x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = (x - 1)^2 (x + 2) ,
$$
où $x^2 + x - 2 = (x - 1)(x + 2)$ est un **trinôme du second degré monique**. Par la **règle du produit nul** les solutions sont $x = 1$ (double) et $x = -2$.

::grafico{f="x^3-3*x+2" xmin=-2.8 xmax=2.4 ymin=-3 ymax=7 punti="-2,0,pieno;1,0,pieno" titolo="$y = x^3 - 3x + 2 = (x - 1)^2 (x + 2)$ traverse l’axe $x$ à la solution simple $-2$ et la touche à la double solution $1$"}

:::

:::definizione{#biquadratiche titolo="Équations bicarrées"}
Une **équation biquadratique** a la forme $ax^4 + bx^2 + c = 0$. Avec la **substitution** $t = x^2$, il devient l’équation du second degré $at^2 + bt + c = 0$. Pour chaque solution $t_i$ on retourne à la variable $x$ en résolvant $x^2 = t_i$ :

- si $t_i > 0$, les solutions sont $x = \pm\sqrt{t_i}$ ;
- si $t_i = 0$, la seule solution est $x = 0$ ;
- si $t_i < 0$, pas de vrai $x$ le satisfait, car un carré n’est jamais négatif.

Par exemple, $x^4 - 5x^2 + 4 = 0$ devient $t^2 - 5t + 4 = 0$, avec les solutions $t = 1$ et $t = 4$, donc $x = \pm 1$ et $x = \pm 2$.

::grafico{f="x^4-5*x^2+4" xmin=-2.7 xmax=2.7 ymin=-3 ymax=6 punti="-2,0,pieno;-1,0,pieno;1,0,pieno;2,0,pieno" titolo="$y = x^4 - 5x^2 + 4$ est symétrique par rapport à l’axe $y$ et répond à l’axe $x$ aux quatre solutions $-2$, $-1$, $1$, $2$"}

:::

:::esempio{titolo="Une équation trinôme"}
$x^6 - 9x^3 + 8 = 0$. L’équation ne contient que les degrés $6$, $3$ et $0$, et $x^6 = \left( x^3 \right)^2$, de sorte que la substitution $t = x^3$ le transforme en
$$
t^2 - 9t + 8 = 0 ,
$$
avec les solutions $t = 1$ et $t = 8$, car leur somme est $9$ et leur produit est $8$. Contrairement au cas biquadratique, l’équation $x^3 = t$ possède une seule et même solution réelle pour *chaque* $t$, à savoir $x = \sqrt[3]{t}$. Par conséquent, à partir de $x^3 = 1$, il s’ensuit que $x = 1$ et de $x^3 = 8$ il s’ensuit que $x = 2$. L’équation a le degré $6$ et seulement deux solutions réelles ; les autres facteurs $x^2 + x + 1$ et $x^2 + 2x + 4$ ont un caractère discriminant négatif.

::grafico{f="x^6-9*x^3+8" xmin=-0.8 xmax=2.4 ymin=-14 ymax=14 punti="1,0,pieno;2,0,pieno" titolo="$y = x^6 - 9x^3 + 8$ ne répond à l’axe $x$ qu’à $1$ et à $2$"}

:::

## Inéquations du premier degré

:::definizione{#disequazioni-primo-grado titolo="Inéquation du premier degré"}
Une inégalité du type $ax + b > 0$ (ou avec $\geq$, $<$, $\leq$), avec $a \neq 0$, est résolue par l’isolement de $x$ avec deux règles : l’ajout de la même quantité aux deux côtés préserve la direction ; la multiplication des deux côtés par une quantité positive préserve la direction, par une quantité *négative* **inverse**. Les solutions forment un **demi-droite**, c’est-à-dire qu’elles sont tous les nombres inférieurs ou tous les nombres supérieurs à un nombre fixe. De $5 - 2x > 1$ il s’ensuit que $-2x > -4$ et se divisant par $-2$, avec la direction inversée, $x < 2$.
:::

:::osservazione
Si après simplification le coefficient de $x$ est nul, l’inégalité se réduit à une inégalité entre les nombres, et les solutions sont soit *tous* les nombres réels, soit aucune. L’inégalité $2(x + 1) > 2x + 5$ devient $2 > 5$, ce qui est faux, donc **n’a pas de solutions**. L’inégalité $2(x + 1) > 2x - 1$ devient $2 > -1$, ce qui est vrai, donc elle est satisfaite de chaque réel $x$.
:::

## Inéquations du second degré

::::teorema{#segno-della-parabola titolo="Signe d’un trinôme du second degré"}
Soit $y = ax^2 + bx + c$ avec $a > 0$ et $\Delta = b^2 - 4ac$. Le graphique est une parabole s’ouvrant vers le haut, traitée dans le chapitre sur la géométrie analytique, et le trinôme est **positif** où la parabole se trouve **ci-dessus** l’axe $x$.

- $\Delta > 0$, racines $x_1 < x_2$ : le trinôme est positif pour $x < x_1$ ou $x > x_2$, zéro chez les racines, négatif pour $x_1 < x < x_2$.
- $\Delta = 0$, double racine $x_0$ : le trinôme est positif pour chaque $x \neq x_0$ et zéro à $x_0$.
- $\Delta < 0$ : le trinôme est positif pour chaque $x$.

Pour $a < 0$, les signaux sont **opposé** ; les deux membres sont multipliés par $-1$ inversement dans la direction, de manière à réduire le cas $a > 0$.

::grafico{f="x*x-2*x-3" xmin=-4 xmax=6 ymin=-5 ymax=7 punti="-1,0,pieno;3,0,pieno" titolo="$y = x^2 - 2x - 3$ : la parabole se trouve au-dessus de l’axe $x$ pour $x < -1$ et pour $x > 3$, au-dessous de lui entre les racines"}

:::dimostrazione
L’idée est d’écrire le trinôme comme un produit ou comme une somme de termes de signe connu. Nous distinguons les trois cas.

- $\Delta > 0$. Par la factorisation dans le théorème sur la somme et le produit des racines, $ax^2 + bx + c = a\,(x - x_1)(x - x_2)$, et $a > 0$. Pour $x < x_1$ les facteurs $x - x_1$ et $x - x_2$ sont négatifs, donc le produit est positif ; pour $x_1 < x < x_2$, ils ont des signes opposés, donc le produit est négatif ; pour $x > x_2$, ils sont positifs, donc le produit est positif.
- $\Delta = 0$. La factorisation devient $a\,(x - x_0)^2$, ce qui est positif pour $x \neq x_0$, car elle est le produit du nombre positif $a$ et du carré d’un nombre non nul.
- $\Delta < 0$. Compléter le carré comme dans la preuve de la formule de résolution du second degré donne
$$
ax^2 + bx + c = a \left[ \left( x + \frac{b}{2a} \right)^2 - \frac{\Delta}{4a^2} \right] .
$$
Comme $\Delta < 0$, le terme $-\dfrac{\Delta}{4a^2}$ est positif, de sorte que l’expression entre crochets est la somme d’un carré et d’un nombre positif et est positive pour chaque $x$. Multiplié par $a > 0$ il reste positif.
:::
::::

:::esempio
$x^2 - 2x - 3 \geq 0$. Le discriminant est $\Delta = 4 + 12 = 16 > 0$ et les racines sont $-1$ et $3$. Comme $a = 1 > 0$, le trinôme est positif **en dehors de l’intervalle entre les racines** et zéro aux racines, de sorte que les solutions sont $x \leq -1$ ou $x \geq 3$. Pour $x^2 + x + 1 > 0$, le discriminant est $\Delta = -3 < 0$ et $a > 0$, donc *chaque* vrai $x$ est une solution.
:::

:::attenzione
Prendre la racine carrée des deux côtés d’une inégalité perd les solutions négatives. De $x^2 > 4$ il ne s’ensuit *pas* que $x > 2$ : la valeur $x = -3$ satisfait la première inégalité, puisque $9 > 4$, et non la seconde. L’inégalité est équivalente à $(x - 2)(x + 2) > 0$, et le trinôme est positif en dehors de l’intervalle entre les racines, de sorte que les solutions sont $x < -2$ ou $x > 2$.

::grafico{f="x^2;4" xmin=-4 xmax=4 ymin=-1 ymax=10 punti="-2,4,vuoto;2,4,vuoto;-3,9,pieno" etichette="-2.2,9,(−3, 9)" titolo="La parabole $y = x^2$ se trouve au-dessus de la droite $y = 4$ (en pointillése) pour $x < -2$ et pour $x > 2$ ; le point $(-3, 9)$ appartient à la première partie"}

:::

## Inéquations de degré supérieur

:::definizione{#tabella-dei-segni titolo="Tableau des signes"}
Une inégalité $P(x) > 0$ (ou avec $\geq$, $<$, $\leq$) de degré supérieur à deux est étudiée en trois étapes : déplacer chaque terme à gauche, facteur $P$ en facteurs de degré au plus deux, étudier le signe de chaque facteur. Le **tableau des signes** comporte une rangée par facteur et une colonne pour chaque intervalle déterminé par les zéros des facteurs ; le signe du produit sur chaque intervalle est le **produit des signes** dans la colonne. Avec le signe d’inégalité $\geq$ ou $\leq$, les zéros de $P$ *appartenir* à la solution définie, avec le signe d’inégalité $>$ ou $<$, ils sont exclus.
:::

:::esempio{titolo="Un tableau de signes"}
$x^3 - 4x > 0$. La factorisation est $x\,(x - 2)(x + 2)$, avec des zéros $-2$, $0$, $2$. Le facteur $x + 2$ est positif pour $x > -2$, le facteur $x$ pour $x > 0$, le facteur $x - 2$ pour $x > 2$.
$$
\begin{array}{c|cccc}
 & x < -2 & -2 < x < 0 & 0 < x < 2 & x > 2 \\ \hline
x + 2 & - & + & + & + \\
x & - & - & + & + \\
x - 2 & - & - & - & + \\ \hline
x\,(x+2)(x-2) & - & + & - & +
\end{array}
$$
Le produit est positif dans les colonnes avec un nombre **pair** de signes moins, de sorte que les solutions sont $-2 < x < 0$ ou $x > 2$.

::grafico{f="x^3-4*x" xmin=-2.8 xmax=2.8 ymin=-6 ymax=6 area="x^3-4*x;0;-2;0|x^3-4*x;0;2;2.8" punti="-2,0,vuoto;0,0,vuoto;2,0,vuoto" titolo="$y = x^3 - 4x$ se situe au-dessus de l’axe $x$ pour $-2 < x < 0$ et pour $x > 2$, les intervalles ombragés où le produit est positif"}

:::

:::teorema{#segno-e-molteplicita titolo="Signe d’un facteur élevé à une puissance"}
Soit $c$ une racine de $P$ de multiplicité $m$, c’est-à-dire $P(x) = (x - c)^m\, Q(x)$ avec $Q(c) \neq 0$ ; la définition de multiplicité se trouve dans le chapitre sur la factorisation des polynômes. Pour $x \neq c$, le facteur $(x - c)^m$ a un signe :

- positif, si $m = 2k$ est pair, puisque $(x - c)^m = \left( (x - c)^{k} \right)^2$ est le carré d’un nombre non nul ;
- égal à $x - c$, si $m$ est impair, puisque $(x - c)^m = (x - c)^{m - 1}\,(x - c)$ et $(x - c)^{m - 1}$ sont positifs, parce que $m - 1$ est pair.

Dans le tableau de signe, le facteur $(x - c)^m$ prend donc une ligne *unique*, qui change le signe à $c$ *seulement si* $m$ est impair. Les facteurs de $Q$ ne s’annulent pas à $c$, de sorte que leurs lignes ne changent pas de signe à $c$. Ainsi $P$ change de signe aux racines de multiplicité impaire et conserve son signe aux racines de multiplicité paire, où la courbe touche l’axe $x$ sans le traverser. Dans l’inégalité $(x - 1)^2 (x + 3) < 0$ la ligne de $(x - 1)^2$ a seulement plus de signes, donc le signe du produit est celui de $x + 3$ et les solutions sont $x < -3$.
:::

:::attenzione
Avec le signe d’inégalité $\leq$ ou $\geq$, une racine de multiplicité peut être une solution **isolé**, qui ne montre pas les signes dans le seul graphique. Dans l’inégalité $(x - 1)^2 (x + 3) \leq 0$ le produit est négatif pour $x < -3$ et zéro à $-3$ et à $1$. La valeur $x = 1$ satisfait l’inégalité, puisque le côté gauche est égal à $0$, même si elle n’appartient pas à l’intervalle $x \leq -3$. Les solutions sont donc $x \leq -3$ ou $x = 1$.
:::

## Équations rationnelles

:::definizione{#condizioni-di-esistenza titolo="Conditions de définition"}
Une expression avec l’inconnu dans un dénominateur n’est définie qu’aux points où *chaque* dénominateur est non nul. Les **restrictions de domaine** sont les conditions $D(x) \neq 0$ imposées à tous les dénominateurs, et l’ensemble de nombres réels qui les satisfont est l’**ensemble de définition** de l’équation ou de l’inégalité. Les conditions sont dérivées de l’expression originale, car la réduction à un dénominateur commun et la simplification peuvent faire disparaître un dénominateur. Pour $\dfrac{1}{x} + \dfrac{3}{x^2 - 4}$, les restrictions de domaine forment le système
$$
\begin{cases}
x \neq 0 \\[2pt]
x^2 - 4 \neq 0
\end{cases}
$$
et le domaine est l’ensemble de nombres réels différents de $0$, de $2$ et de $-2$.
:::

:::definizione{#equazioni-fratte titolo="Équation rationnelle"}
Une équation est **rationnel** lorsque l’inconnu apparaît dans au moins un dénominateur. Déplacer chaque terme à gauche et réduire à un dénominateur commun, l’équation prend la forme
$$
\frac{N(x)}{D(x)} = 0 ,
$$
avec des polynômes $N$ et $D$. Par exemple $\dfrac{x + 1}{x - 2} = 3$, avec la restriction de domaine $x \neq 2$, devient $\dfrac{x + 1 - 3\,(x - 2)}{x - 2} = 0$, c’est-à-dire $\dfrac{7 - 2x}{x - 2} = 0$.
:::

::::teorema{#annullamento-di-una-frazione titolo="Zéro d’une fraction"}
Soient $N$ et $D$ soient des polynômes. La fraction $\dfrac{N(x)}{D(x)}$ est zéro *si et seulement si* le numérateur est zéro et le dénominateur est non nul :
$$
\frac{N(x)}{D(x)} = 0 \iff
\begin{cases}
N(x) = 0 \\[2pt]
D(x) \neq 0
\end{cases}
$$
Le théorème réduit une équation rationnelle à l’équation polynôme $N(x) = 0$ ; ses solutions sont alors comparées aux restrictions de domaine, et ceux qui font s’annuler un dénominateur sont **rejeté**. Pour $\dfrac{7 - 2x}{x - 2} = 0$, le numérateur s’annule à $x = \dfrac{7}{2}$, ce qui est différent de $2$, donc $x = \dfrac{7}{2}$ est la **solution**.

:::dimostrazione
Si $D(x) = 0$, la fraction n’est pas définie à $x$, alors $x$ n’est pas une solution quelle que soit la valeur de $N(x)$. Maintenant, laissez $D(x) \neq 0$. Si $\dfrac{N(x)}{D(x)} = 0$, en multipliant les deux côtés par le nombre non nul $D(x)$ donne $N(x) = 0$. Inversement, si $N(x) = 0$, la fraction est égale à $\dfrac{0}{D(x)} = 0$. Par conséquent, les solutions sont les nombres qui satisfont $N(x) = 0$ et $D(x) \neq 0$ *ensemble*.
:::
::::

:::esempio{titolo="Une solution à éliminer"}
$\dfrac{x^2}{x - 2} = \dfrac{4}{x - 2}$. La restriction de domaine est $x \neq 2$. Déplacer le côté droit donne
$$
\frac{x^2 - 4}{x - 2} = 0 ,
$$
et le numérateur $x^2 - 4 = (x - 2)(x + 2)$ s’annule à $x = 2$ et à $x = -2$. La valeur $x = 2$ ne satisfait pas à la restriction de domaine, donc elle est **rejeté** ; la seule solution est $x = -2$.

::grafico{f="x^2/(x-2);4/(x-2)" xmin=-5 xmax=6 ymin=-6 ymax=11 asintoti="x=2" punti="-2,-1,pieno" titolo="Les graphiques de $y = \dfrac{x^2}{x - 2}$ et de $y = \dfrac{4}{x - 2}$ (en pointillés) se rencontrent uniquement au point avec $-2$ en coordonnées x ; à $x = 2$ aucune fraction n’est définie"}

:::

:::attenzione
Multiplier les deux côtés par le dénominateur élimine la condition $D(x) \neq 0$ et peut produire des valeurs en dehors du domaine. L’équation $\dfrac{x}{x - 1} = \dfrac{1}{x - 1}$, multipliée par $x - 1$, devient $x = 1$ ; la valeur $1$ fait s’annuler le dénominateur, de sorte que l’équation originale **n’a pas de solutions**.

::grafico{f="x/(x-1);1/(x-1)" xmin=-4 xmax=5 ymin=-6 ymax=7 asintoti="x=1" titolo="Pour $x \neq 1$, nous avons $\dfrac{x}{x - 1} - \dfrac{1}{x - 1} = 1$ : les deux graphiques sont toujours séparés verticalement par $1$ et ne se rencontrent jamais"}

:::

## Inéquations rationnelles

:::definizione{#disequazioni-fratte titolo="Inéquations rationnelles"}
Des **inégalités rationnelles** est apporté à la forme
$$
\frac{N(x)}{D(x)} > 0 \quad (\text{ou avec } \geq,\ <,\ \leq)
$$
en déplaçant *chaque* terme vers la gauche et en réduisant à un dénominateur commun. Le signe du quotient est étudié avec le tableau des signes, avec une ligne pour le signe de $N$ et une pour le signe de $D$ (ou une pour chacun de leurs facteurs), puisque le quotient a le **le même signe que le produit** $N \cdot D$. Les points où le dénominateur s’annule sont exclus des solutions pour chaque signe d’inégalité, parce qu’ils ne satisfont pas aux restrictions de domaine ; avec le signe d’inégalité $\geq$ ou $\leq$ les zéros du numérateur sont inclus.
:::

::::teorema{#segno-del-quoziente titolo="Signe d’un quotient"}
Soient $N$ et $D$ soient des polynômes. Pour chaque $x$ avec $D(x) \neq 0$, le quotient $\dfrac{N(x)}{D(x)}$ a le **même signe** comme produit $N(x)\, D(x)$. Le théorème justifie le tableau de signes d’inégalités rationnelles : les facteurs du numérateur et ceux du dénominateur prennent chacun une rangée, et le signe de la fraction sur chaque intervalle est le **produit des signes** dans la colonne. Par exemple, $\dfrac{x - 3}{x + 1}$ et $(x - 3)(x + 1)$ sont à la fois négatifs pour $-1 < x < 3$ et positifs pour $x < -1$ et pour $x > 3$.

:::dimostrazione
Comme $D(x) \neq 0$, le carré $D(x)^2$ est positif. Le numérateur et le dénominateur multipliés par $D(x)$ donne
$$
\frac{N(x)}{D(x)} = \frac{N(x)\, D(x)}{D(x)^2} ,
$$
qui est le quotient de $N(x)\, D(x)$ par un nombre positif. Par conséquent, la fraction a le signe de $N(x)\, D(x)$.
:::
::::

:::attenzione
Multiplier les deux côtés par le dénominateur suppose son **signe**, qui dépend de $x$. De $\dfrac{1}{x} < 1$ il ne s’ensuit *pas* que $1 < x$ : la valeur $x = -1$ satisfait la première inégalité, puisque $-1 < 1$, et non la seconde. Les solutions correctes sont $x < 0$ ou $x > 1$, et elles sont obtenues à partir du **tableau des signes** de $\dfrac{1 - x}{x}$.

::grafico{f="1/x;1" xmin=-4 xmax=4 ymin=-4 ymax=4 punti="1,1,vuoto" titolo="$y = \dfrac{1}{x}$ se trouve en dessous de la droite $y = 1$ (en pointillése) pour $x < 0$ et $x > 1$"}

:::

:::attenzione
Une inégalité rationnelle n’est *pas* équivalente au système qui exige que le numérateur et le dénominateur soient positifs, car un quotient est positif aussi lorsque le numérateur et le dénominateur sont à la fois négatifs. Pour $\dfrac{x + 2}{x - 1} \geq 0$ le système
$$
\begin{cases}
x + 2 \geq 0 \\[2pt]
x - 1 > 0
\end{cases}
$$
a des solutions $x > 1$. La valeur $x = -3$ ne satisfait pas au système, et pourtant $\dfrac{-3 + 2}{-3 - 1} = \dfrac{1}{4} > 0$. Le tableau de bord couvre les deux cas et donne les solutions $x \leq -2$ ou $x > 1$.
:::

:::esempio
$\dfrac{x + 2}{x - 1} \leq 0$. Le numérateur est positif pour $x > -2$ et zéro pour $-2$ ; le dénominateur est positif pour $x > 1$. Le quotient est négatif lorsque les signes **différent**, c’est-à-dire pour $-2 < x < 1$. L’inégalité indique $\leq$ **comprend** le zéro du numérateur et **exclut** celui du dénominateur, de sorte que les solutions sont $-2 \leq x < 1$.

::grafico{f="(x+2)/(x-1)" xmin=-5 xmax=5 ymin=-6 ymax=6 asintoti="x=1;y=1" area="0;(x+2)/(x-1);-2;0.99" punti="-2,0,pieno" titolo="$y = \dfrac{x + 2}{x - 1}$ se trouve sous l’axe $x$ ou le rencontre pour $-2 \leq x < 1$ ; à $x = 1$, la fraction n’est pas définie (asymptote vertical)"}

:::

:::esempio{titolo="Inéquation rationnelle à quatre facteurs"}
$\dfrac{x}{x + 2} \geq \dfrac{1}{x}$. Les restrictions de domaine sont $x \neq -2$ et $x \neq 0$. Déplacer le côté droit et réduire à un dénominateur commun donne
$$
\frac{x^2 - (x + 2)}{x\,(x + 2)} \geq 0 \quad\Longrightarrow\quad \frac{(x + 1)(x - 2)}{x\,(x + 2)} \geq 0 ,
$$
où le numérateur $x^2 - x - 2$ est un trinôme du second degré monique. Chaque facteur linéaire est négatif avant son zéro et positif après lui.
$$
\begin{array}{c|ccccc}
 & x < -2 & -2 < x < -1 & -1 < x < 0 & 0 < x < 2 & x > 2 \\ \hline
x + 2 & - & + & + & + & + \\
x + 1 & - & - & + & + & + \\
x & - & - & - & + & + \\
x - 2 & - & - & - & - & + \\ \hline
\text{quotient} & + & - & + & - & +
\end{array}
$$
Le quotient est positif dans les colonnes avec un nombre **pair** de signes moins. Le signe d’inégalité $\geq$ comprend les zéros $-1$ et $2$ du numérateur, tandis que $-2$ et $0$ sont exclus par les restrictions de domaine, de sorte que les solutions sont $x < -2$ ou $-1 \leq x < 0$ ou $x \geq 2$.

::grafico{f="x/(x+2);1/x" xmin=-6 xmax=5 ymin=-6 ymax=6 asintoti="x=-2;x=0" punti="-1,-1,pieno;2,0.5,pieno" titolo="Le graphique de $y = \dfrac{x}{x + 2}$ est au-dessus de celui de $y = \dfrac{1}{x}$ (en pointillés) ou le rencontre pour $x < -2$, pour $-1 \leq x < 0$ et pour $x \geq 2$"}

:::

## Systèmes d’inéquations

:::definizione{#sistemi-di-disequazioni titolo="Système d’inéquations"}
Un système recueille des inégalités qui doivent contenir *simultanément*, donc ses solutions sont l’**intersection** des ensembles de solutions des inégalités individuelles. Chaque inégalité est résolue séparément ; les solutions sont alors représentées sur la même droite réelle et les intervalles **commun à tous** sont pris.
:::

:::esempio
$$
\begin{cases}
x^2 - 4 < 0 \\[2pt]
2x + 1 \geq 0
\end{cases}
$$
La première inégalité est équivalente à $x^2 < 4$ et a des solutions $-2 < x < 2$. La deuxième a des solutions $x \geq -\dfrac{1}{2}$. L’**intersection** des deux ensembles est $-\dfrac{1}{2} \leq x < 2$, qui est le ensemble de solutions du système.
:::

:::esempio{titolo="Un système sans solution"}
$$
\begin{cases}
x^2 - 1 < 0 \\[2pt]
x - 3 > 0
\end{cases}
$$
La première inégalité a des solutions $-1 < x < 1$, car le $x^2 - 1$ trinôme a des racines $\pm 1$ et est négatif entre les racines. La deuxième a des solutions $x > 3$. Chaque solution de la première est inférieure à $1$ et chaque solution de la seconde est supérieure à $3$, donc l’intersection est vide et le système **n’a pas de solutions**, même si chaque inégalité a infiniment beaucoup.
:::
