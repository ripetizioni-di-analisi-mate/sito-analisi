---
titolo: "Équations, inéquations et systèmes"
sommario: "Résoudre des équations et des inéquations du premier et du second degré, y compris lorsque l’inconnue figure au dénominateur. Étudier les systèmes d’équations et d’inéquations, mettre des problèmes en équation et appliquer des méthodes rapides aux questions du TIEC."
---

## Équations du premier degré

:::definizione{#equazione titolo="Équations et solutions"}
Une **équation** indique que deux expressions impliquant un inconnu, généralement $x$, sont égales. Une **solution** est un nombre qui rend l’équation vraie lorsqu’elle est substituée à $x$. Résoudre une équation signifie trouver toutes ses solutions. Le numéro $3$ est une solution de $2x + 1 = 7$ car $2 \cdot 3 + 1 = 7$. Le nombre $2$ n’est pas une solution car $2 \cdot 2 + 1 = 5$. La substitution vous permet également de vérifier un choix de réponses en quelques secondes.
:::

:::teorema{#principi-di-equivalenza titolo="Propriétés de l’égalité"}
Deux équations sont **équivalent** si elles ont les mêmes solutions. Il y a deux façons d’obtenir une équation équivalente.
- Ajouter la même expression des deux côtés ou la soustraire des deux côtés.
- Multiplier ou diviser les deux côtés par le même nombre non nul.

Les deux règles tiennent parce que la même opération des deux côtés préserve l’égalité. La première règle nous permet de **déplacer un terme sur le signe égal** en changeant son signe. Dans $3x - 2 = x + 4$, déplacez $x$ à gauche et $-2$ à droite pour obtenir $2x = 6$. La division par $2$ donne $x = 3$.

::grafico{f="3*x-2;x+4" punti="3,7,pieno" segmenti="3,0,3,7" xmin=-2 xmax=6 ymin=-4 ymax=12 legenda="y = 3x - 2;y = x + 4" titolo="Les deux côtés de $3x - 2 = x + 4$ ont la même valeur où les droites se croisent, à $x = 3$, où les deux sont égales à $7$"}

:::

:::teorema{#equazione-primo-grado titolo="Équation du premier degré ax = b"}
Les propriétés de l’égalité réduisent toute équation linéaire à la forme $ax = b$.
- Si $a \neq 0$, l’équation a une **solution unique**, $x = \dfrac{b}{a}$.
- Si $a = 0$ et $b \neq 0$, l’équation a **pas de solution** parce que $0 \cdot x$ est égal à $0$ pour chaque $x$.
- Si $a = 0$ et $b = 0$, l’équation est une **identité**, donc chaque nombre réel est une solution.

L’équation $2(x - 1) = 2x + 3$ devient $0 \cdot x = 5$, donc elle n’a pas de solution. L’équation $3(x + 2) = 3x + 6$ devient $0 \cdot x = 0$, donc elle tient pour chaque nombre réel.
:::

:::definizione{#equazioni-fratte titolo="Équations rationnelles et valeurs interdites"}
Une équation est appelée **équation rationnelle** lorsque l’inconnu apparaît dans un dénominateur. Comme la division par zéro n’est pas définie, indiquez d’abord les **conditions d’existence** en exigeant que chaque dénominateur soit non nul. Puis multipliez les deux côtés par le dénominateur commun, résolvez l’équation polynôme résultante, et rejetez toute solution qui viole les restrictions. Pour $\dfrac{2}{x} = \dfrac{3}{x + 1}$, les restrictions sont
$$
\begin{cases}
x \neq 0 \\
x \neq -1
\end{cases}
$$
et le multiplier par $x(x + 1)$ donne $2(x + 1) = 3x$. Cela donne $x = 2$, qui satisfait les restrictions et est donc la solution.
:::

:::attenzione
L’omission des restrictions de domaine peut conduire à des solutions étrangères. Dans $\dfrac{x + 2}{x - 1} = \dfrac{3}{x - 1}$, les dénominateurs de compensation donnent $x + 2 = 3$, ou $x = 1$. Cependant, les deux dénominateurs sont zéro à $x = 1$, donc $x = 1$ doit être éliminé et l’équation a **pas de solution**.
:::

## Équations du second degré

:::definizione{#discriminante titolo="Équations du second degré et discriminant"}
Une équation du second degré sous forme standard est $ax^2 + bx + c = 0$, où $a \neq 0$. Le numéro
$$
\Delta = b^2 - 4ac
$$
est appelé le **Discriminant** et détermine combien de vraies solutions l’équation a.
- Si $\Delta > 0$, il y a deux solutions réelles distinctes.
- Si $\Delta = 0$, les deux racines coïncident, donnant une vraie solution appelée une double racine.
- Si $\Delta < 0$, il n’y a pas de vraies solutions.

Les solutions sont les coordonnées horizontales des points où la parabole $y = ax^2 + bx + c$ rencontre l’axe $x$. Pour $x^2 - 2x + 3 = 0$, nous obtenons $\Delta = 4 - 12 = -8 < 0$, donc l’équation n’a pas de vraies solutions et la parabole ne répond pas à l’axe $x$.

::grafico{f="x^2-2*x-3;x^2-2*x+1;x^2-2*x+3" punti="-1,0,pieno;3,0,pieno;1,0,pieno" xmin=-3 xmax=5 ymin=-5 ymax=10 legenda="y = x^2 - 2x - 3;y = x^2 - 2x + 1;y = x^2 - 2x + 3" titolo="Pour $x^2 - 2x - 3$, nous avons $\Delta = 16$, donc la parabole traverse l’axe $x$ aux $-1$ et $3$. Pour $x^2 - 2x + 1$, nous avons $\Delta = 0$, donc la parabole touche l’axe à $1$. Pour $x^2 - 2x + 3$, nous avons $\Delta = -8$, donc la parabole ne correspond pas à l’axe"}

:::

::::teorema{#formula-risolutiva titolo="Formule de résolution d’une équation du second degré"}
Si $a \neq 0$ et $\Delta = b^2 - 4ac \geq 0$, les solutions de $ax^2 + bx + c = 0$ sont
$$
x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$
Pour $2x^2 - 3x - 2 = 0$, nous obtenons $\Delta = 9 + 16 = 25$, donc $x = \dfrac{3 \pm 5}{4}$, donnant $x_1 = -\dfrac{1}{2}$ et $x_2 = 2$.

:::dimostrazione
L’idée est de compléter la place sur la gauche. Multiplier par $4a$ donne $4a^2x^2 + 4abx + 4ac = 0$. L’ajout de $b^2$ des deux côtés et le déplacement de $4ac$ à droite donne $(2ax + b)^2 = b^2 - 4ac$. Si $\Delta \geq 0$, alors $2ax + b = \pm\sqrt{\Delta}$. Le fait de se résoudre à $x$ donne la formule.
:::
::::

:::teorema{#formula-ridotta titolo="Formule réduite lorsque le coefficient du terme du premier degré est pair"}
Si le coefficient $b$ est pair, on peut aussi calculer les solutions à l’aide de
$$
x_{1,2} = \frac{-\frac{b}{2} \pm \sqrt{\frac{\Delta}{4}}}{a},
\qquad
\frac{\Delta}{4} = \left(\frac{b}{2}\right)^2 - ac .
$$
Cette formule suit en divisant le numérateur et le dénominateur de la formule de résolution du second degré par $2$, ce qui permet de réduire les nombres. Pour $x^2 - 6x + 7 = 0$, nous avons $\dfrac{\Delta}{4} = 9 - 7 = 2$, donc $x = 3 \pm \sqrt{2}$.
:::

:::teorema{#somma-e-prodotto titolo="Somme et produit des racines"}
Si $ax^2 + bx + c = 0$ a de vraies racines $x_1$ et $x_2$, qui peuvent coïncider, alors
$$
x_1 + x_2 = -\frac{b}{a},
\qquad
x_1 \cdot x_2 = \frac{c}{a} .
$$
Ces relations suivent en ajoutant et en multipliant les deux expressions dans la formule de résolution du second degré. Quand $a = 1$, ils peuvent être utilisés pour trouver les racines mentalement. Pour $x^2 - 7x + 10 = 0$, recherchez deux numéros avec la somme $7$ et le produit $10$, à savoir $2$ et $5$. Les relations répondent également aux questions qui demandent la somme ou le produit sans exiger les racines individuelles. Pour $3x^2 - 12x + 5 = 0$, nous avons $\Delta = 144 - 60 > 0$, donc la somme des racines est $4$ et leur produit est $\dfrac{5}{3}$.
:::

:::attenzione
Avant d’utiliser ces relations pour trouver de vraies racines, vérifiez que l’équation a de vraies solutions. L’équation $x^2 + 2x + 5 = 0$ a $\Delta = 4 - 20 < 0$, donc elle n’a pas de racines réelles, même si le nombre $-\dfrac{b}{a} = -2$ peut être calculé.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Équations du second degré incomplètes"}
Lorsque l’un des coefficients est zéro, la formule de résolution du second degré est inutile.
- **Pas de terme constant** ($c = 0$). Les facteurs de l’équation $ax^2 + bx = 0$ comme $x(ax + b) = 0$. Un produit est zéro si et seulement si au moins un facteur est zéro (le **Biens à produit nul**), donc $x = 0$ ou $x = -\dfrac{b}{a}$. Pour $3x^2 - 6x = 0$, les solutions sont $0$ et $2$.
- **Pas de terme linéaire** ($b = 0$). L’équation $ax^2 + c = 0$ devient $x^2 = -\dfrac{c}{a}$. Si $-\dfrac{c}{a} > 0$, les solutions sont $x = \pm\sqrt{-\dfrac{c}{a}}$. Si $-\dfrac{c}{a} < 0$, il n’y a pas de vraies solutions. Pour $2x^2 - 18 = 0$, nous obtenons $x^2 = 9$, donc $x = \pm 3$. L’équation $x^2 + 4 = 0$ n’a pas de vraies solutions.
:::

:::attenzione
Lorsqu’il n’y a pas de terme constant, évitez de diviser les deux côtés par $x$ car la division est valide uniquement pour $x \neq 0$ et perdrait la solution $x = 0$. La division $3x^2 = 6x$ par $x$ ne donne que $x = 2$.
:::

## Équations rationnelles menant au second degré

:::teorema{#fratte-secondo-grado titolo="Équations rationnelles se ramenant au second degré"}
Suivez les mêmes étapes que pour les équations rationnelles qui se réduisent à une équation linéaire. Indiquer les restrictions de domaine, effacer le dénominateur commun, résoudre l’équation polynôme résultante, et vérifier les solutions par rapport aux restrictions. Souvent, l’équation polynôme est quadratique et une racine fait un dénominateur zéro. Pour trouver le dénominateur commun, il faut prendre en compte les dénominateurs, comme dans $x^2 - 4 = (x - 2)(x + 2)$. La factorisation est couvert dans le chapitre sur les expressions algébriques et rationnelles.
:::

:::esempio{titolo="Une solution admissible et une solution à écarter"}
Résoudre
$$
\frac{x}{x - 1} - \frac{2}{x + 1} = \frac{4}{x^2 - 1} .
$$
Comme $x^2 - 1 = (x - 1)(x + 1)$, les restrictions de domaine sont
$$
\begin{cases}
x \neq 1 \\
x \neq -1
\end{cases}
$$
Multiplier les deux côtés par $(x - 1)(x + 1)$ donne
$$
x(x + 1) - 2(x - 1) = 4 ,
$$
ou $x^2 - x - 2 = 0$, avec les solutions $x = 2$ et $x = -1$. La solution $x = -1$ viole les restrictions de domaine, de sorte que l’équation originale a la **solution unique** $x = 2$.
:::

## Inéquations du premier degré

:::definizione{#disequazione titolo="Inéquations et ensembles de solutions"}
Une **inégalité** compare deux expressions impliquant un inconnu en utilisant $<$, $\leq$, $>$ ou $\geq$. Il a généralement infiniment de solutions, formant un intervalle ou une union d’intervalles. Les solutions de $x - 2 > 0$ sont les nombres supérieurs à $2$, écrits $x > 2$ ou $(2, +\infty)$. Dans la notation par intervalles, $($ ou $)$ indique un paramètre exclu, et $[$ ou $]$ indique un paramètre inclus. Ainsi $x \leq 5$ est écrit $(-\infty, 5]$.
:::

:::teorema{#principi-disequazioni titolo="Propriétés des inégalités"}
- Ajouter la même expression aux deux côtés ou la soustraire des deux côtés préserve les solutions.
- Multiplier ou diviser les deux côtés par un nombre positif préserve la direction de l’inégalité.
- Multiplier ou diviser les deux côtés par un nombre négatif **inverses** la direction de l’inégalité.

La dernière règle tient parce que les signes changeants inversent l’ordre des nombres. Par exemple, $2 < 5$, alors que $-2 > -5$. Pour $6 - 3x \geq 0$, nous obtenons $-3x \geq -6$. La division par $-3$ inverse l’inégalité, donc $x \leq 2$.

::grafico{f="6-3*x" area="6-3*x;0;-1;2" punti="2,0,pieno" xmin=-2 xmax=5 ymin=-6 ymax=10 legenda="y = 6 - 3x" titolo="La droite $y = 6 - 3x$ se situe sur ou au-dessus de l’axe $x$ pour $x \leq 2$, les solutions de $6 - 3x \geq 0$"}

:::

:::attenzione
La division par un nombre négatif sans inverser l’inégalité donne la mauvaise solution. De $-2x < 8$ nous obtenons $x > -4$. Le résultat proposé $x < -4$ est incorrect car chez $x = -5$, nous avons $-2 \cdot (-5) = 10$, ce qui n’est pas moins de $8$. La substitution d’un numéro de l’ensemble de solutions proposé permet de vérifier rapidement.
:::

## Inéquations du second degré

:::teorema{#segno-trinomio titolo="Signe d’un trinôme du second degré"}
Le signe de $ax^2 + bx + c$ avec $a > 0$ peut être lu à partir du graphique de la parabole d’ouverture vers le haut $y = ax^2 + bx + c$.
- Si $\Delta > 0$ et $x_1 < x_2$ sont les racines de l’équation correspondante, le quadratique est positif pour $x < x_1 \;\vee\; x > x_2$ (**extérieur** les racines) et négatif pour $x_1 < x < x_2$ (**entre** les racines).
- Si $\Delta = 0$ et $x_1$ sont la double racine, le quadratique est positif pour chaque $x \neq x_1$ et égal à zéro à $x_1$.
- Si $\Delta < 0$, le quadratique est positif pour chaque réel $x$.

Lorsque $a < 0$, multipliez les deux côtés par $-1$ et inversez l’inégalité pour revenir au cas $a > 0$. Ainsi, pour résoudre une inégalité quadratique, trouvez les racines de l’équation correspondante et sélectionnez les valeurs entre elles ou en dehors de celles-ci selon le cas.
:::

:::esempio{titolo="Les trois cas"}
- $x^2 - x - 6 > 0$. L’équation correspondante a des racines $-2$ et $3$. Nous avons besoin des valeurs pour lesquelles le quadratique est positif, donc $x < -2 \;\vee\; x > 3$. L’inégalité $x^2 - x - 6 \leq 0$ a plutôt des solutions $-2 \leq x \leq 3$.
- $-x^2 + 4x - 4 < 0$. Multiplier par $-1$ donne $x^2 - 4x + 4 > 0$, ou $(x - 2)^2 > 0$, qui est vrai pour chaque $x \neq 2$.
- $x^2 + x + 1 > 0$. Nous avons $\Delta = 1 - 4 < 0$, donc l’inégalité tient pour chaque réel $x$, alors que $x^2 + x + 1 \leq 0$ n’a pas de solutions.

::grafico{f="x^2-x-6" area="x^2-x-6;0;-4;-2|x^2-x-6;0;3;5" punti="-2,0,vuoto;3,0,vuoto" xmin=-4 xmax=5 ymin=-8 ymax=14 legenda="y = x^2 - x - 6" titolo="La parabole $y = x^2 - x - 6$ se situe au-dessus de l’axe $x$ pour $x < -2$ et $x > 3$, les solutions de $x^2 - x - 6 > 0$"}

:::

:::attenzione
L’inégalité $x^2 > 9$ a des solutions $x < -3 \;\vee\; x > 3$. L’écriture de $x > 3$ seulement omettreait les valeurs négatives. En effet, en remplaçant $x = -4$ donne $16 > 9$, donc $-4$ est aussi une solution.
:::

## Inéquations faisant intervenir des produits ou des quotients

:::teorema{#disequazioni-prodotto titolo="Inéquations produits et tableaux de signes"}
Une inégalité telle que $A(x) \cdot B(x) > 0$ compare un produit de facteurs à zéro. Pour le résoudre, utilisez un **tableau de signes**. Déterminer le signe de chaque facteur, enregistrez les signes dans un graphique divisé en intervalles par les zéros des facteurs, et utiliser la règle de signe pour la multiplication dans chaque colonne. Cela fonctionne parce que le signe d’un produit dépend uniquement des signes de ses facteurs. Pour $x(x - 2)(x + 1) \geq 0$, les zéros sont $-1$, $0$ et $2$.
$$
\begin{array}{c|cccc}
x & (-\infty, -1) & (-1, 0) & (0, 2) & (2, +\infty) \\ \hline
x & - & - & + & + \\
x - 2 & - & - & - & + \\
x + 1 & - & + & + & + \\ \hline
x(x - 2)(x + 1) & - & + & - & +
\end{array}
$$
Comme l’inégalité est non-stricte, les zéros sont inclus et les solutions sont $[-1, 0] \cup [2, +\infty)$.
:::

:::teorema{#disequazioni-fratte titolo="Inéquations rationnelles"}
Une inégalité $\dfrac{N(x)}{D(x)} > 0$ peut être résolue avec le même tableau de signe parce qu’un quotient a le même signe que le produit $N(x) \cdot D(x)$ où le quotient est défini. Toujours exclure les zéros du dénominateur. N’incluez les zéros du numérateur que si l’inégalité utilise $\geq$ ou $\leq$. Pour $\dfrac{x - 3}{x + 1} \geq 0$, le numérateur est positif pour $x > 3$ et le dénominateur est positif pour $x > -1$. Le quotient est positif ou nul pour $x < -1 \;\vee\; x \geq 3$, avec $-1$ exclu et $3$ inclus.

::grafico{f="(x-3)/(x+1)" asintoti="x=-1;y=1" punti="3,0,pieno" xmin=-6 xmax=8 ymin=-6 ymax=7 legenda="y = \dfrac{x - 3}{x + 1}" titolo="Le quotient $\dfrac{x - 3}{x + 1}$ est positif ou zéro pour $x < -1$ et $x \geq 3$. Il n’est pas défini à $x = -1$"}

:::

:::attenzione
Avant de vérifier les panneaux, déplacez tout à gauche, donc le côté droit est zéro. Gardez le dénominateur en place parce que son signe change avec $x$, il n’est donc pas clair si l’on peut inverser l’inégalité. Multiplier $\dfrac{1}{x} > 1$ par $x$ donnerait $x < 1$. Cela comprend $x = -1$, pour lequel $\dfrac{1}{-1} = -1$ n’est pas supérieur à $1$. La procédure correcte donne $\dfrac{1 - x}{x} > 0$, avec les solutions $0 < x < 1$.
:::

## Systèmes

:::definizione{#sistema-lineare titolo="Systèmes de deux équations linéaires"}
Un **système** est un ensemble d’équations qui doivent toutes être maintenues en même temps. Une bague regroupe les équations. Une solution d’un système d’inconnues $x$ et $y$ est un couple $(x;y)$ qui vérifie toutes ses équations. Chaque équation linéaire en $x$ et $y$ représente une ligne, de sorte que les solutions sont les points communs aux deux lignes.
- Les droites d’interconnexion offrent une solution unique. Le système est *compatible et déterminé*.
- Les droites parallèles distinctes n’ont pas de point commun. Le système est *incompatible*.
- Les droites coïncidables offrent infiniment de nombreuses solutions. Le système est *indéterminé*.

Le système
$$
\begin{cases}
x + y = 7 \\
2x - y = 2
\end{cases}
$$
a la solution unique $(3;4)$, le point où les deux droites se croisent.

::grafico{f="7-x;2*x-2" punti="3,4,pieno" segmenti="3,0,3,4;0,4,3,4" xmin=-1 xmax=8 ymin=-3 ymax=9 legenda="x + y = 7;2x - y = 2" titolo="Les droites $x + y = 7$ et $2x - y = 2$ se croisent à $(3;4)$, la solution du système"}

:::

:::teorema{#metodo-sostituzione titolo="Substitution"}
Résoudre une équation pour une variable et substituez l’expression résultante à l’autre équation, laissant une équation dans une seule variable. Dans le système précédent, la première équation donne $y = 7 - x$. Substituer dans la seconde donne $2x - (7 - x) = 2$, ou $3x = 9$, donc $x = 3$ et $y = 7 - 3 = 4$. Cette méthode est pratique lorsqu’une variable a un coefficient $1$ ou $-1$.
:::

:::teorema{#metodo-riduzione titolo="Élimination"}
Ajouter ou soustraire les côtés correspondants des équations, en multipliant d’abord par des nombres appropriés si nécessaire, de sorte qu’une variable annule. Cela fonctionne parce qu’ajouter de vraies équations donne une autre vraie équation. Dans le système
$$
\begin{cases}
3x + 2y = 12 \\
5x - 2y = 4
\end{cases}
$$
l’ajout des côtés correspondants donne $8x = 16$, donc $x = 2$. Substituer dans la première équation donne $6 + 2y = 12$, donc $y = 3$.
:::

:::teorema{#regola-di-cramer titolo="Règle de Cramer"}
Pour le système
$$
\begin{cases}
ax + by = c \\
a'x + b'y = c'
\end{cases}
$$
calculer $D = ab' - a'b$, appelé le déterminant du système. Si $D \neq 0$, le système a une solution unique donnée par
$$
x = \frac{cb' - c'b}{D},
\qquad
y = \frac{ac' - a'c}{D} .
$$
Si $D = 0$, les deux droites sont soit parallèles et distinctes ou coïncidables, donc le système n’a aucune solution ou infiniment de solutions. Les formules suivent en appliquant l’élimination avec les coefficients écrits comme variables. Ils sont utiles pour les questions qui impliquent un paramètre. Dans le système avec les équations $kx + 2y = 1$ et $3x + y = 5$, le calcul du déterminant donne $D = k - 6$, donc le système a une solution unique pour $k \neq 6$. Pour $k = 6$, la première équation devient $6x + 2y = 1$, alors que le doublement de la seconde donne $6x + 2y = 10$, donc le système n’a pas de solution.
:::

:::teorema{#sistemi-secondo-grado titolo="Systèmes contenant une équation du second degré"}
Pour résoudre un système composé d’une équation du second degré et d’une équation linéaire, utiliser la substitution. Résoudre l’équation linéaire pour une variable et remplacer pour obtenir une équation du second degré dans une variable. Son discriminant nous indique combien de solutions le système a, ou de points de la droite et de la courbe ont en commun. Dans le système
$$
\begin{cases}
y = x^2 \\
y = x + 2
\end{cases}
$$
La substitution donne $x^2 = x + 2$ ou $x^2 - x - 2 = 0$ avec les racines $x = -1$ et $x = 2$. Les solutions du système sont $(-1;1)$ et $(2;4)$.

::grafico{f="x^2;x+2" punti="-1,1,pieno;2,4,pieno" xmin=-3 xmax=4 ymin=-1 ymax=8 legenda="y = x^2;y = x + 2" titolo="La parabole $y = x^2$ et la droite $y = x + 2$ se croisent aux points $(-1;1)$ et $(2;4)$"}

:::

:::esempio{titolo="Somme et produit donnés"}
Le système
$$
\begin{cases}
x + y = 5 \\
xy = 6
\end{cases}
$$
demande deux numéros avec la somme $5$ et le produit $6$. Par la relation entre les racines et les coefficients, ces nombres sont les racines de $t^2 - 5t + 6 = 0$, à savoir $2$ et $3$, donc le système a des solutions $(2;3)$ et $(3;2)$.
:::

:::teorema{#sistemi-disequazioni titolo="Systèmes d’inéquations"}
Les solutions d’un système d’inégalités sont les nombres qui satisfont *toutes* les inégalités. Ils forment l’intersection des ensembles de solutions individuels. Dans le système
$$
\begin{cases}
2x - 4 > 0 \\
x^2 - 9 \leq 0
\end{cases}
$$
la première inégalité a des solutions $x > 2$ et la seconde des solutions $-3 \leq x \leq 3$. Les nombres communs aux deux ensembles satisfont à $2 < x \leq 3$, de sorte que les solutions du système forment l’intervalle $(2, 3]$.

::grafico{assi=0 linee="-5,2 7,2;-5,0 7,0;-5,-2 7,-2;2,2.6 2,-2.6;-3,0.6 -3,-0.6;3,0.6 3,-2.6" poligoni="2,1.8 7,1.8 7,2.2 2,2.2;-3,-0.2 3,-0.2 3,0.2 -3,0.2;2,-2.2 3,-2.2 3,-1.8 2,-1.8" etichette="-3,-1,-3;2,-3.2,2;3,-3.2,3;6.2,2.7,x > 2;-1.5,0.7,−3 ≤ x ≤ 3;5,-1.5,2 < x ≤ 3" uguale=1 xmin=-6 xmax=8 ymin=-4 ymax=3.5 titolo="Les ensembles de solutions de $2x - 4 > 0$ (haut) et de $x^2 - 9 \leq 0$ (moyen) se croisent dans l’intervalle $(2, 3]$ (bas)"}

:::

## Problèmes à mettre en équation

:::teorema{#problemi-equazioni titolo="De l’énoncé à l’équation"}
Résoudre un problème de mots en quatre étapes. Choisir une variable et indiquer ce qu’elle représente, y compris son unité. Écrire des formules pour les relations dans le problème. Résoudre l’équation, l’inégalité ou le système. Enfin, vérifiez que la solution a un sens dans son contexte. Par exemple, un prix est positif et un nombre d’articles est un nombre entier. Si le prix après une réduction $20\%$ est de $64$ euros, le prix original $x$ satisfait $0.8\,x = 64$, donc $x = 80$ euros.
:::

:::esempio{titolo="Recettes et coûts"}
Une entreprise a des coûts fixes de $1200$ euros, dépense $8$ euros pour produire chaque article, et vend chaque article pour $14$ euros. Pour les postes $q$, les revenus sont $14q$ et les coûts sont $1200 + 8q$. Le **seuil de rentabilité**, où les revenus sont égaux au coût, est la solution de
$$
14q = 1200 + 8q ,
$$
ou $6q = 1200$, donc $q = 200$. Le bénéfice $14q - (1200 + 8q)$ est positif lorsque $6q > 1200$, c’est-à-dire lorsque $q > 200$. La configuration est la même, avec une inégalité remplaçant l’équation.
:::

:::esempio{titolo="Deux inconnues"}
Un cinéma vend des billets $120$, en payant $9$ euros pour un billet plein prix et $6$ euros pour un billet à prix réduit, et prend en $930$ euros. Soit $x$ soit le nombre de billets à prix plein et $y$ le nombre de billets à prix réduit. Alors
$$
\begin{cases}
x + y = 120 \\
9x + 6y = 930
\end{cases}
$$
Substituer $y = 120 - x$ à la deuxième équation donne $9x + 720 - 6x = 930$, ou $3x = 210$, donc $x = 70$ et $y = 50$.
:::

:::esempio{titolo="Problème conduisant à une équation du second degré"}
Un rectangle a un périmètre $26$ cm et une aire $40$ cm². Si l’un des côtés a une longueur $x$, l’autre a une longueur $13 - x$ parce que la somme de deux côtés adjacents est la moitié du périmètre. L’aire donne l’équation $x(13 - x) = 40$ ou $x^2 - 13x + 40 = 0$ avec les racines $5$ et $8$. Les côtés mesurent donc $5$ cm et $8$ cm.
:::

## Raccourcis pour les QCM

:::osservazione{#metodi-rapidi titolo="Substitution et élimination de réponses"}
Avec quatre choix et environ une minute par question, il est souvent plus rapide de commencer par les réponses.
- **Substitution** vous permet de tester une solution proposée dans l’équation originale. Pour une inégalité, choisissez un nombre pratique qui appartient à certains des ensembles proposés, mais pas tous, comme $0$, $1$ ou $-1$. Vérifier si elle satisfait l’inégalité. Chaque test exclut un ou plusieurs choix.
- Une inégalité stricte exclut **extrémités** où l’égalité est maintenue, et des zéros d’un dénominateur sont toujours exclus. Un choix avec le mauvais paramètre peut être exclu sans autre calcul.
- **Conditions de définition** vient en premier dans une équation rationnelle parce que tout choix qui fait un dénominateur zéro est incorrect.
:::

:::osservazione{#controlli-rapidi titolo="Vérifications rapides"}
- Si $a > 0$ et $\Delta < 0$, le $ax^2 + bx + c$ quadratique est toujours positif. $ax^2 + bx + c > 0$ est donc maintenu pour chaque $x$, et $ax^2 + bx + c < 0$ n’a pas de solution.
- La somme $-\dfrac{b}{a}$ et le produit $\dfrac{c}{a}$ des racines permettent de vérifier rapidement une paire de racines proposée. Pour $x^2 + 4x - 21 = 0$, les nombres $3$ et $-7$ ont la somme $-4$ et le produit $-21$, de sorte que la paire est correcte.
- En un mot, vérifiez le résultat par rapport aux conditions de la question. Un prix de liste dépasse le prix réduit, et un nombre de billets est un nombre entier qui ne peut pas dépasser le total.
:::
