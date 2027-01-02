---
titolo: "Polynômes et calcul littéral"
sommario: "Manipuler des expressions littérales et transformer des formules. Calculer avec les monômes, les polynômes et les fractions rationnelles, appliquer les identités remarquables, factoriser et utiliser la méthode de Ruffini pour diviser un polynôme."
---

## Expressions littérales et transformation de formules

:::definizione{#espressioni-letterali titolo="Expression littérale et valeur numérique"}
Une **expression algébrique** combine nombres et lettres en utilisant des opérations arithmétiques. Chaque lettre représente un numéro non spécifié et est appelée une **variable**. Si un billet coûte $12$ euros et que les frais de réservation sont de $3$ euros, le coût total des billets $n$ est de $12n + 3$ euros. Nous omettons le signe de multiplication entre un nombre et une lettre, donc $12n$ signifie $12 \cdot n$.

Pour trouver la **valeur numérique** d’une expression, remplacer chaque lettre par la valeur attribuée et effectuer les opérations. Pour $n = 5$, le coût est de $12 \cdot 5 + 3 = 63$ euros. Placez des nombres négatifs entre parenthèses lors du remplacement. Pour $x = -3$ l’expression $x^2 - 2x$ a la valeur
$$
(-3)^2 - 2 \cdot (-3) = 9 + 6 = 15.
$$
:::

:::esempio{titolo="Traduire un énoncé en expression littérale"}
Certaines questions vous demandent de translater une relation décrite en mots en une expression. L’ordre des mots détermine l’ordre des opérations.

| Phrase | Expression |
|---|---|
| double $a$ augmenté de $3$ | $2a + 3$ |
| deux fois la somme de $a$ et $3$ | $2(a + 3)$ |
| le carré de la différence entre $a$ et $b$ | $(a - b)^2$ |
| la différence entre les carrés de $a$ et $b$ | $a^2 - b^2$ |
| le prix réduit $p$ de $20\%$ | $0{,}80\,p$ |
| la moitié de l’entier suivant $n$ | $\dfrac{n + 1}{2}$ |

Pour $a = 5$ et $b = 2$, la troisième expression est $(5 - 2)^2 = 9$, tandis que la quatrième est $25 - 4 = 21$.
:::

:::teorema{#formule-inverse titolo="Isoler une variable dans une formule"}
Une **formule** est une égalité qui concerne plusieurs quantités. Les expressions à gauche et à droite du signe égal sont ses deux **côtés**. Pour réorganiser une formule pour une variable donnée, isoler cette variable d’un côté. L’ajout ou la soustraction de la même quantité des deux côtés préserve l’égalité. Multiplier ou diviser les deux côtés par la même quantité non nulle préserve également l’égalité.

En vertu d’un intérêt simple, un capital de $C$ investi pour des années $t$ à un taux annuel de $i$ augmente pour atteindre un **montant final** $M$ donné par $M = C(1 + i\,t)$. Pour isoler $t$, en supposant que $C$ et $i$ sont non nul, diviser les deux côtés par $C$, soustraire $1$ et diviser par $i$.
$$
\begin{aligned}
\frac{M}{C} &= 1 + i\,t\\[6pt]
\frac{M}{C} - 1 &= i\,t\\[6pt]
t &= \frac{1}{i}\left(\frac{M}{C} - 1\right) = \frac{M - C}{C\,i}.
\end{aligned}
$$
Avec $C = 2\,000$ euros, $i = 0{,}05$ et $M = 2\,300$ euros, le résultat est de $t = \dfrac{300}{2\,000 \cdot 0{,}05} = \dfrac{300}{100} = 3$ ans. Ces deux règles sont les principes d’équivalence utilisés pour résoudre les équations, comme discuté dans le chapitre sur les équations.
:::

## Monômes

:::definizione{#monomi titolo="Monôme"}
Un **monôme** est un produit d’un nombre et de variables augmentés à des puissances entières non négatives, comme $-5a^2b$. Le nombre est le **coefficient** et les variables avec leurs exposants forment la **partie littérale**. Un coefficient non écrit est égal à $1$, donc $x^3$ a un coefficient $1$ et $-x^3$ a un coefficient $-1$.

Le **degré** d’un monôme est la somme des exposants de ses variables. Le $-5a^2b$ monôme a un degré $2 + 1 = 3$ parce que l’exposant de $b$ est $1$. Une constante non nulle est un monôme de degré $0$.

Deux monômes sont des **termes semblables** lorsque leurs parties littérales sont identiques. Les monômes $3a^2b$ et $-7a^2b$ sont semblables, tandis que $3a^2b$ et $3ab^2$ ont des parties littérales différentes.
:::

:::teorema{#operazioni-monomi titolo="Opérations sur les monômes"}
- **Addition.** Additionner les coefficients des termes semblables sans modifier la partie littérale. Deux termes non semblables ne peuvent pas être réunis en un seul monôme.
- **Multiplication.** Multiplier les coefficients et additionner les exposants de chaque variable.
- **Division.** Diviser les coefficients et soustraire les exposants de chaque variable.
- **Puissances.** Élever le coefficient à la puissance indiquée et multiplier chacun des exposants par l’exposant extérieur.

$$
\begin{aligned}
3a^2b - 7a^2b &= -4a^2b\\[6pt]
\left(-2x^3y\right) \cdot \left(5xy^2\right) &= -10x^4y^3\\[6pt]
12a^5b^2 \div \left(4a^2b\right) &= 3a^3b\\[6pt]
\left(-2a^3b\right)^3 &= -8a^9b^3
\end{aligned}
$$
Ajouter des termes semblables revient à compter. Prendre des copies $3$ de $a^2b$ et soustraire des copies $7$ de $a^2b$ laisse des copies $-4$ de $a^2b$. Les trois autres règles découlent de l’application des lois des exposants à chaque variable, comme expliqué dans le chapitre sur les nombres, les pourcentages, les puissances et les racines. En division, chaque variable du diviseur doit être non nulle.
:::

## Polynômes

:::definizione{#polinomi titolo="Polynôme"}
Un **polynôme** est une somme de monômes appelés **termes**. Un polynôme avec deux termes est un **binôme** et un avec trois est un **trinôme**. La combinaison de termes similaires donne le polynôme dans **forme réduite**. Par exemple, $3x^2 + 5x - x^2 + 2$ simplifie $2x^2 + 5x + 2$.

:::

:::definizione{#grado-di-un-polinomio titolo="Degré, coefficient dominant et terme constant"}
Le **degré** d’un polynôme simplifié est le plus haut degré parmi ses termes. Un polynôme dans une variable $x$ est habituellement écrit dans l’ordre décroissant des puissances.
$$
P(x) = 4x^3 - 2x^2 + 7x - 5.
$$
Nous lisons $P(x)$ comme « $P$ de $x$ ». Ce polynôme a un degré $3$. Le coefficient du terme le plus élevé, ici $4$, est le **coefficient dominant**. Le terme sans variable, ici $-5$, est le **terme constant**. La valeur du polynôme à $x = 2$ est indiquée par $P(2)$ et égale $4 \cdot 8 - 2 \cdot 4 + 7 \cdot 2 - 5 = 33$.
:::

:::teorema{#operazioni-polinomi titolo="Somme et produit de polynômes"}
Pour trouver la **somme** de deux polynômes, combinez les termes comme les termes. Pour une **différence**, le signe moins avant le second polynôme inverse le signe de chacun de ses termes.
$$
\begin{aligned}
\left(3x^2 - 2x + 1\right) - \left(x^2 - 5x + 4\right) &= 3x^2 - 2x + 1 - x^2 + 5x - 4\\[6pt]
&= 2x^2 + 3x - 3.
\end{aligned}
$$
Pour trouver le **produit** de deux polynômes, multipliez chaque terme du premier polynôme par chaque terme du second, puis ajoutez les résultats. Cela applique à plusieurs reprises la loi distributive $a(b + c) = ab + ac$.
$$
\begin{aligned}
(x + 3)(x + 2) &= x \cdot x + x \cdot 2 + 3 \cdot x + 3 \cdot 2\\[6pt]
&= x^2 + 5x + 6
\end{aligned}
$$
Le degré du produit de deux polynômes non nuls équivaut à la somme de leurs degrés parce que le terme principal du produit est le produit des termes principaux. Le produit $\left(2x^3 - 1\right)\left(x^2 + 4\right)$ a le degré $3 + 2 = 5$ et le terme principal $2x^3 \cdot x^2 = 2x^5$.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,2 7,2" etichette="1.8,3.9,x²;5.3,3.9,3x;1.8,0.9,2x;5.4,0.9,6;1.9,6.3,x;5.4,6.3,3;-0.5,3.9,x;-0.5,0.9,2" xmin=-1.2 xmax=8 ymin=-0.6 ymax=7 titolo="Un rectangle avec les côtés $x + 3$ et $x + 2$ se compose de quatre rectangles avec les zones $x^2$, $3x$, $2x$ et $6$. Sa aire totale est de $x^2 + 5x + 6$"}

:::teorema{#principio-di-identita titolo="Principe d’identité des polynômes"}
Une égalité entre deux expressions qui détient pour chaque valeur des variables est une **identité**. Deux polynômes dans la même variable, chacun sous forme standard, conviennent pour chaque valeur de cette variable précisément lorsque les coefficients des puissances correspondantes sont égaux.

Ce principe nous permet de déterminer des coefficients inconnus. Supposons que l’égalité
$$
(a - 1)x^2 + 3x + b = 2x^2 + 3x - 4
$$
tient pour chaque $x$. Les coefficients de $x^2$ doivent être d’accord, de même que les termes constants, de sorte que $a - 1 = 2$ et $b = -4$. D’où $a = 3$ et $b = -4$.
:::

## Identités remarquables

:::teorema{#prodotti-notevoli titolo="Identités remarquables"}
Les produits spéciaux sont des produits polynômes courants qui peuvent être élargis sans multiplier terme par terme. Les lettres $a$, $b$ et $c$ peuvent représenter n’importe quel nombre ou expression.

| Nom | Formule |
|---|---|
| Carré d’une somme | $(a + b)^2 = a^2 + 2ab + b^2$ |
| Carré d’une différence | $(a - b)^2 = a^2 - 2ab + b^2$ |
| Produit d’une somme par une différence | $(a + b)(a - b) = a^2 - b^2$ |
| Cube d’une somme | $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ |
| Cube d’une différence | $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ |
| Carré d’un trinôme | $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ |

Pour dériver chaque identité, étendez le produit. Pour le carré d’une somme, nous obtenons $(a + b)(a + b) = a^2 + ab + ba + b^2$. Les termes $ab$ et $ba$ sont égaux, leur somme est donc $2ab$, **double du produit** des termes. Dans le produit d’une somme et d’une différence, les termes $-ab$ et $+ba$ s’annulent, laissant les deux carrés.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6;4,0 6,0 6,2 4,2" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,2 6,2" etichette="1.8,3.9,a²;4.8,3.9,ab;1.8,0.9,ab;4.8,0.9,b²;1.9,6.3,a;4.9,6.3,b;-0.5,3.9,a;-0.5,0.9,b" xmin=-1.2 xmax=7 ymin=-0.6 ymax=7 titolo="Un carré de côté $a + b$ se compose de carrés de zones $a^2$ et $b^2$ et de deux rectangles de l’aire $ab$ chacun. Sa aire totale est de $a^2 + 2ab + b^2$"}

:::esempio{titolo="Appliquer les identités remarquables"}
Dans les formules, $a$ et $b$ représentent les deux termes du binôme, chacun incluant son coefficient.
$$
\begin{aligned}
(3x - 2)^2 &= (3x)^2 - 2 \cdot 3x \cdot 2 + 2^2 = 9x^2 - 12x + 4\\[6pt]
(2x + 5y)(2x - 5y) &= (2x)^2 - (5y)^2 = 4x^2 - 25y^2\\[6pt]
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 = x^3 + 6x^2 + 12x + 8\\[6pt]
(x - y + 3)^2 &= x^2 + y^2 + 9 - 2xy + 6x - 6y
\end{aligned}
$$
Dans la dernière expansion, les trois termes croisés sont $2 \cdot x \cdot (-y) = -2xy$, $2 \cdot x \cdot 3 = 6x$ et $2 \cdot (-y) \cdot 3 = -6y$.

Ces identités raccourcissent également les calculs numériques. Le produit $47 \cdot 53$ est $(50 - 3)(50 + 3) = 2\,500 - 9 = 2\,491$, et $31^2 = (30 + 1)^2 = 900 + 60 + 1 = 961$.
:::

:::attenzione
Le carré d’une somme diffère de la somme des carrés parce que l’expansion comprend deux fois le produit des termes. Pour $a = 3$ et $b = 4$, nous obtenons $(3 + 4)^2 = 49$, alors que $3^2 + 4^2 = 25$. La différence entre les deux résultats est le double du produit, $2 \cdot 3 \cdot 4 = 24$.
:::

## Factorisation

:::definizione{#scomposizione titolo="Factorisation"}
Pour **facteur** un polynôme est de l’écrire comme un produit de polynômes de degré inférieur. Cela inverse la multiplication. De $(x + 3)(x + 2) = x^2 + 5x + 6$ nous voyons que $x^2 + 5x + 6$ facteurs comme $(x + 3)(x + 2)$. Un polynôme qui ne peut pas être exprimé en tant que produit de polynômes de moindre degré est **irréductible**. Tous les polynômes linéaires, comme $x - 4$, sont irréductibles.

La factorisation nous permet de simplifier les fractions algébriques et de trouver le plus grand diviseur commun et le moins commun multiple de polynômes. Il aide également à résoudre les équations de degré supérieur à une, comme discuté dans le chapitre sur les équations.
:::

:::teorema{#raccoglimento titolo="Mise en facteur et factorisation par regroupement"}
À **facteur le plus commun**, écrivez le polynôme comme produit d’un facteur commun à tous les termes et au polynôme restant. Prendre le plus grand diviseur commun des coefficients et multiplier-le par chaque variable présente en tous termes, chacun élevé à son plus bas exposant.
$$
6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y).
$$
Nous avons divisé chaque terme par $3x^2y$, en utilisant $6x^3y \div 3x^2y = 2x$ et $9x^2y^2 \div 3x^2y = 3y$. L’extension du produit à droite donne le polynôme original.

Utiliser **factorisation par regroupement** quand aucun facteur non trivial n’est commun à tous les termes. Facteur chaque groupe de sorte que le même polynôme apparaît dans chaque groupe, puis facteur hors ce polynôme.
$$
\begin{aligned}
ax + ay + 3x + 3y &= a(x + y) + 3(x + y)\\[6pt]
&= (x + y)(a + 3).
\end{aligned}
$$
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Factoriser à l’aide des identités remarquables"}
La lecture des identités de produits spéciaux de droite à gauche nous permet de factoriser les polynômes qui correspondent à leurs formes étendues.

| Polynôme | Décomposition |
|---|---|
| Différence de carrés | $a^2 - b^2 = (a + b)(a - b)$ |
| Carré d’une somme | $a^2 + 2ab + b^2 = (a + b)^2$ |
| Carré d’une différence | $a^2 - 2ab + b^2 = (a - b)^2$ |
| Somme de deux cubes | $a^3 + b^3 = (a + b)\left(a^2 - ab + b^2\right)$ |
| Différence de deux cubes | $a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)$ |

$$
\begin{aligned}
9x^2 - 16 &= (3x)^2 - 4^2 = (3x + 4)(3x - 4)\\[6pt]
x^2 - 10x + 25 &= x^2 - 2 \cdot x \cdot 5 + 5^2 = (x - 5)^2\\[6pt]
x^3 - 8 &= x^3 - 2^3 = (x - 2)\left(x^2 + 2x + 4\right)
\end{aligned}
$$
Un trinôme est un carré parfait quand deux termes sont carrés et le troisième est le double du produit de leurs racines carrées signées. Dans $x^2 - 10x + 25$, les carrés sont $x^2$ et $5^2$, et $10x = 2 \cdot x \cdot 5$. Vérifier l’identité du cube en élargissant chaque produit. Dans $(a + b)\left(a^2 - ab + b^2\right)$ les termes $-a^2b$ et $+a^2b$ annulent, comme dans $ab^2$ et $-ab^2$, laissant $a^3$ et $b^3$.

Si tous les termes ont un facteur commun, le prendre en considération en premier, comme dans $2x^3 - 18x = 2x\left(x^2 - 9\right) = 2x(x + 3)(x - 3)$.
:::

:::attenzione
La somme de deux carrés ne peut être calculée en utilisant ces identités. Le polynôme $x^2 + 9$ diffère de $(x + 3)^2 = x^2 + 6x + 9$ et $(x + 3)(x - 3) = x^2 - 9$. Pour $x = 1$, les trois polynômes prennent les valeurs $10$, $16$ et $-8$. De plus, $x^2 + 9$ n’est pas un produit de deux polynômes linéaires avec des coefficients réels. Un tel produit disparaît pour un certain $x$, alors que $x^2 + 9$ est au moins $9$ pour chaque $x$.
:::

:::teorema{#trinomio-di-secondo-grado titolo="Trinôme du second degré"}
Le produit $(x + m)(x + n)$ est égal à $x^2 + (m + n)x + mn$. Ainsi, les facteurs trinômes $x^2 + sx + p$ comme $(x + m)(x + n)$ si nous pouvons trouver deux nombres $m$ et $n$ dont la somme est $s$ et dont le produit est $p$.
$$
\begin{cases}
m + n = s\\
m \cdot n = p
\end{cases}
$$
Pour $x^2 - x - 12$ nous avons besoin de deux nombres avec la somme $-1$ et le produit $-12$. Comme leur produit est négatif, les chiffres ont des signes opposés. Parmi les paires avec le produit $-12$, la paire avec la somme $-1$ se compose de $3$ et $-4$, donc
$$
x^2 - x - 12 = (x + 3)(x - 4).
$$
Si le coefficient de $x^2$ est un nombre $a$ autre que $1$, recherchez deux nombres dont la somme est égale au coefficient de $x$ et dont le produit est égal à $a$ fois le terme constant. Utiliser ces nombres pour diviser le terme en $x$, puis factorisez en regroupant. Pour $2x^2 + 7x + 3$, la somme est $7$ et le produit est $2 \cdot 3 = 6$, de sorte que les deux nombres sont $1$ et $6$.
$$
\begin{aligned}
2x^2 + 7x + 3 &= 2x^2 + x + 6x + 3\\[6pt]
&= x(2x + 1) + 3(2x + 1)\\[6pt]
&= (2x + 1)(x + 3).
\end{aligned}
$$
Le chapitre sur les équations explique comment calculer un trinôme en utilisant la formule de résolution du second degré.
:::

## Division de polynômes et méthode de Ruffini

:::teorema{#divisione-con-resto titolo="Division euclidienne"}
La division $17$ par $5$ donne un **quotient** de $3$ et un **reste** de $2$, car $17 = 5 \cdot 3 + 2$ et le reste sont plus petits que le **diviseur**. Un résultat similaire est valable pour les polynômes dans une variable. Avec un $A(x)$ polynomial, le **dividende** et un $B(x)$ polynomial non nul, le **diviseur**, il y a un $Q(x)$ unique et un $R(x)$ unique qui reste.
$$
A(x) = B(x) \cdot Q(x) + R(x),
$$
où le reste est soit le polynôme zéro soit un polynôme de degré inférieur à celui de $B(x)$. Lorsque le reste est zéro, $A(x)$ est **divisible** par $B(x)$. Si le degré de $A(x)$ est au moins celui de $B(x)$, le degré du quotient est égal à la différence entre les deux degrés.

Pour diviser $A(x) = 2x^3 - 3x^2 + 4x - 5$ par $B(x) = x^2 - x + 1$, diviser le terme principal du dividende par le terme principal du diviseur, multiplier le résultat par le diviseur et soustraire ce produit du dividende. Répéter avec le polynôme résultant jusqu’à ce que le reste soit nul ou que son degré soit inférieur à celui du diviseur.
$$
\begin{aligned}
2x^3 \div x^2 &= 2x\\[6pt]
A(x) - 2x \cdot B(x) &= -x^2 + 2x - 5\\[6pt]
-x^2 \div x^2 &= -1\\[6pt]
\left(-x^2 + 2x - 5\right) - (-1) \cdot B(x) &= x - 4
\end{aligned}
$$
Le quotient est $Q(x) = 2x - 1$ et le reste est $R(x) = x - 4$.
:::

:::teorema{#regola-di-ruffini titolo="Méthode de Ruffini"}
**Méthode de Ruffini** utilise seulement les coefficients pour diviser un polynôme par un binôme de la forme $x - a$. Pour diviser $x^3 - 4x^2 + x + 8$ par $x - 2$, écrivez les coefficients $1$, $-4$, $1$ et $8$ du dividende en une rangée et mettez $a = 2$ à gauche de la deuxième rangée.
$$
\begin{array}{c|ccc|c}
 & 1 & -4 & 1 & 8\\
2 & & 2 & -4 & -6\\
\hline
 & 1 & -2 & -3 & 2
\end{array}
$$
Porter le premier coefficient à la troisième ligne. Multiplier chaque entrée dans la troisième ligne par $2$ et écrire le résultat dans la deuxième ligne de la colonne suivante. Ajouter les deux entrées dans cette colonne et écrire leur somme dans la troisième ligne. Les trois premières entrées de la troisième ligne donnent les coefficients du quotient, dont le degré est inférieur à celui du dividende. La dernière entrée est le reste.
$$
x^3 - 4x^2 + x + 8 = (x - 2)\left(x^2 - 2x - 3\right) + 2.
$$
Si une puissance de $x$ est manquante du dividende, insérez le coefficient $0$ à sa place. Lorsque vous divisez par $x + 3$, mettez $a = -3$ à gauche parce que $x + 3 = x - (-3)$.
:::

::::teorema{#teorema-del-resto titolo="Théorème du reste et divisibilité par x − a"}
Le reste lorsqu’on divise un polynôme $P(x)$ par $x - a$ est $P(a)$, la valeur du polynôme à $x = a$. Par conséquent, $P(x)$ est divisible par $x - a$ précisément quand $P(a) = 0$. Un nombre $a$ pour lequel $P(a) = 0$ est un **zéro** du polynôme.

Pour $P(x) = x^3 - 4x^2 + x + 8$, nous obtenons $P(2) = 8 - 16 + 2 + 8 = 2$, le même reste que pour la règle Ruffini. Le théorème donne le reste sans effectuer la division. Le reste lorsque $x^4 - 3x + 1$ est divisé par $x + 1$ est la valeur de $x = -1$, à savoir $1 + 3 + 1 = 5$.

:::dimostrazione
Le diviseur $x - a$ a un degré $1$, donc le reste est un $r$ constant et nous avons $P(x) = (x - a) \cdot Q(x) + r$. Substituer $x = a$ fait le produit $(a - a) \cdot Q(a)$ zéro, donc $P(a) = r$.
:::
::::

:::esempio{titolo="Factoriser à l’aide de la méthode de Ruffini"}
Pour calculer un polynôme de degré $3$ ou plus, trouvez un $a$ zéro et divisez par $x - a$. Si le polynôme a des coefficients entiers, tout nombre entier zéro doit diviser le terme constant. En effet, si $a$ est un nombre entier de zéro, le terme constant est le négatif de la somme des autres termes, tous les multiples de $a$. Pour $P(x) = x^3 - 2x^2 - 5x + 6$, nous testons donc les diviseurs positifs et négatifs de $6$. Comme $P(1) = 1 - 2 - 5 + 6 = 0$, le polynôme est divisible par $x - 1$.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6\\
1 & & 1 & -1 & -6\\
\hline
 & 1 & -1 & -6 & 0
\end{array}
$$
Le quotient est $x^2 - x - 6$. Facteur ce trinôme en utilisant les numéros $2$ et $-3$, dont la somme est $-1$ et dont le produit est $-6$.
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)\left(x^2 - x - 6\right) = (x - 1)(x + 2)(x - 3).
$$
Les zéros du polynôme sont $1$, $-2$ et $3$, un de chaque facteur. Dans le plan cartésien, la courbe $y = P(x)$ correspond à l’axe $x$ aux points avec ces valeurs de $x$.
:::

::grafico{f="x^3-2*x^2-5*x+6" xmin=-3.2 xmax=4.2 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" etichette="-2.95,1,x = −2;1.15,1,x = 1;2.2,1,x = 3" titolo="La courbe $y = x^3 - 2x^2 - 5x + 6$ correspond à l’axe $x$ aux points $x = -2$, $x = 1$ et $x = 3$, les zéros des polynômes"}

## PGCD et PPCM de polynômes

:::definizione{#mcd-e-mcm-polinomi titolo="PGCD et PPCM de polynômes"}
Pour trouver le plus grand diviseur commun ($\mathrm{GCD}$) et le moins commun multiple ($\mathrm{LCM}$) de deux polynômes ou plus, facteurz chaque polynôme en facteurs irréductibles et procédez comme pour les nombres naturels.

- Le $\mathrm{GCD}$ est le produit des facteurs communs, chacun étant porté à son plus bas exposant.
- Le $\mathrm{LCM}$ est le produit de tous les facteurs distincts, chacun élevé à son plus haut exposant.

Pour $x^2 - 4$ et $x^2 - 4x + 4$, les factorisations sont
$$
x^2 - 4 = (x + 2)(x - 2), \qquad x^2 - 4x + 4 = (x - 2)^2.
$$
Le seul facteur commun est $x - 2$, qui a des exposants $1$ et $2$ respectivement, de sorte que
$$
\mathrm{GCD} = x - 2, \qquad \mathrm{LCM} = (x + 2)(x - 2)^2.
$$
Pour les monômes, appliquer la règle aux coefficients et à chaque variable. Pour $6a^2b$ et $4ab^3$, nous obtenons $\mathrm{GCD} = 2ab$ et $\mathrm{LCM} = 12a^2b^3$. Pour simplifier une fraction algébrique, divisez son numérateur et son dénominateur par leur $\mathrm{GCD}$. Le $\mathrm{LCM}$ des dénominateurs donne le dénominateur commun pour l’ajout de fractions algébriques.
:::

## Fractions rationnelles

:::definizione{#frazioni-algebriche titolo="Fractions rationnelles et conditions d’existence"}
Une **fraction rationnelle** est un quotient de deux polynômes, comme $\dfrac{x + 1}{x - 3}$. Une expression formée à partir de fractions algébriques est également appelée expression rationnelle. La division par zéro n’est pas définie, de sorte que les variables peuvent prendre seulement des valeurs qui laissent le dénominateur non nul. Les **conditions d’existence** spécifie ces valeurs.

L’expression $\dfrac{x + 1}{x - 3}$ est définie pour $x \neq 3$. Pour la fraction $\dfrac{5}{x^2 - 4}$, facteur le dénominateur pour obtenir $x^2 - 4 = (x + 2)(x - 2)$. Un produit est zéro précisément quand au moins un de ses facteurs est zéro, donc les restrictions de domaine sont
$$
\begin{cases}
x \neq -2\\
x \neq 2
\end{cases}
$$
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Simplifier une fraction rationnelle"}
Simplifier une fraction algébrique en divisant le numérateur et le dénominateur par un facteur commun, comme avec $\dfrac{6}{8} = \dfrac{3}{4}$. Facteurr le numérateur et le dénominateur, puis annuler les facteurs communs.
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x(x + 3)} = \frac{x - 3}{x}.
$$
Le dénominateur original donne les restrictions $x \neq 0$ et $x \neq -3$. L’égalité est pour toutes les valeurs de $x$ qui les satisfont. À $x = -3$ la fraction originale est indéfinie même si l’expression simplifiée a une valeur.
:::

:::attenzione
Nous pouvons annuler seulement les facteurs partagés par le numérateur et le dénominateur entiers. Nous ne pouvons pas annuler les termes individuels en une somme. Dans $\dfrac{x + 6}{x + 2}$, la variable $x$ est un terme d’une somme et la fraction est déjà en termes les plus bas. Pour $x = 2$, la fraction est égale à $\dfrac{8}{4} = 2$, alors que l’annulation de $x$ donnerait $\dfrac{6}{2} = 3$.
:::

:::teorema{#operazioni-frazioni-algebriche titolo="Opérations sur les fractions rationnelles"}
Les règles sont les mêmes que pour les fractions numériques.

- **Addition et soustraction.** Utiliser un dénominateur commun, le $\mathrm{LCM}$ des dénominateurs, et ajouter ou soustraire les numérateurs.
- **Multiplication.** Multipliez les numérateurs ensemble et les dénominateurs ensemble. Annuler les facteurs partagés par un numérateur et un dénominateur.
- **Division.** Multiplier la première fraction par la réciproque de la seconde, obtenue en échangeant son numérateur et son dénominateur. Les restrictions de domaine doivent également exclure les valeurs qui font le numérateur de la deuxième fraction zéro.

$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2(x - 1)}{(x - 1)(x + 1)} = \frac{3x - 1}{x^2 - 1}\\[6pt]
\frac{x^2 - 1}{x} \cdot \frac{3x}{x + 1} &= \frac{(x + 1)(x - 1) \cdot 3x}{x \cdot (x + 1)} = 3(x - 1)\\[6pt]
\frac{x}{x - 2} \div \frac{x^2}{x^2 - 4} &= \frac{x}{x - 2} \cdot \frac{(x + 2)(x - 2)}{x^2} = \frac{x + 2}{x}
\end{aligned}
$$
Dans la somme, multipliez chaque numérateur par le facteur nécessaire pour amener son dénominateur au dénominateur commun $(x - 1)(x + 1)$. Dans le quotient, les restrictions de domaine sont $x \neq 2$, $x \neq -2$ et $x \neq 0$.
:::

:::esempio{titolo="Coût moyen de production"}
Si la production d’unités $x$ coûte $4x + 500$ euros, le coût moyen par unité est le coût total divisé par le nombre d’unités, avec $x > 0$.
$$
\frac{4x + 500}{x} = \frac{4x}{x} + \frac{500}{x} = 4 + \frac{500}{x}.
$$
Diviser une fraction avec un seul terme dans le dénominateur en une somme de fractions, une pour chaque terme dans le numérateur. Pour les unités $x = 100$, le coût moyen est de $4 + 5 = 9$ euros.
:::

## Méthodes rapides pour les QCM

:::esempio{titolo="Vérifier une identité par substitution"}
Les expressions qui conviennent pour toutes les valeurs des variables sont également d’accord avec n’importe quel nombre choisi. Lorsque les cinq options sont des extensions ou des factorisations, remplacez un nombre pour éliminer toute option dont la valeur diffère de l’expression originale. À $x = 1$, le polynôme $x^2 - x - 12$ est égal à $-12$. L’option $(x - 3)(x + 4)$ est égale à $(-2) \cdot 5 = -10$ et est donc incorrecte, alors que $(x + 3)(x - 4)$ est égale à $4 \cdot (-3) = -12$.

Deux expressions distinctes peuvent être acceptées à un nombre particulier. Vérifier tout candidat restant avec une deuxième valeur ou en travaillant à travers l’algèbre.
:::

:::esempio{titolo="Terme dominant et terme constant d’un produit"}
Dans un produit de polynômes, le terme principal est le produit des termes principaux, et le terme constant est le produit des termes constants. L’expansion de $(2x - 3)(x + 5)(x - 1)$ a un terme de premier plan $2x \cdot x \cdot x = 2x^3$ et un terme de constante $(-3) \cdot 5 \cdot (-1) = 15$. Toute réponse à terme constant $-15$ est donc incorrecte.
:::

:::esempio{titolo="Somme des coefficients"}
La valeur $P(1)$ est égale à la somme des coefficients car chaque puissance de $1$ est égale à $1$. Pour le polynôme $x^3 + 2x^2 - 7x + 4$, les coefficients s’additionnent à $1 + 2 - 7 + 4 = 0$. Ainsi, $P(1) = 0$ et le polynôme sont divisibles par $x - 1$.
:::

:::esempio{titolo="Déterminer le reste et tester la divisibilité sans poser la division"}
Si le diviseur est $x - a$ et que nous n’avons besoin que du reste, utilisez le reste du théorème et substituez-le directement. Cela nous permet également de trouver un coefficient inconnu. Le polynôme $x^3 + kx - 6$ est divisible par $x - 2$ lorsque sa valeur à $x = 2$ est nulle, c’est-à-dire lorsque $8 + 2k - 6 = 0$. Cette équation est valable pour $k = -1$.
:::

:::esempio{titolo="Conditions d’existence et simplification"}
Déterminer les restrictions de domaine d’une fraction algébrique avant de la simplifier. La fraction $\dfrac{x - 2}{x^2 - 2x}$ a le dénominateur $x(x - 2)$, donc elle est définie pour $x \neq 0$ et $x \neq 2$. Après simplification, il devient $\dfrac{1}{x}$, où la restriction $x \neq 2$ n’est plus visible.
:::
