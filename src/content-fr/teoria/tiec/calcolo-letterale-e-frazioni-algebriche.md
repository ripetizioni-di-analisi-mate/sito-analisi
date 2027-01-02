---
titolo: "Calcul littéral et fractions rationnelles"
sommario: "Effectuer des opérations sur les monômes et les polynômes, utiliser les identités remarquables, la division euclidienne des polynômes et la méthode de Ruffini. Factoriser des polynômes, simplifier et additionner des fractions rationnelles dans les QCM du TIEC."
---

## Monômes

:::definizione{#monomio titolo="Monôme"}
Un **monôme** est un nombre multiplié par des variables soulevées à des puissances entières non négatives, comme dans $-5a^2b$ ou $\dfrac{3}{4}x^3$. Le nombre est le **coefficient**, et le produit des variables avec leurs exposants est la **partie littérale**. Le **degré** d’un monôme est la somme des exposants sur ses variables. Par exemple, $-5a^2b$ a un degré $2 + 1 = 3$, alors que son degré dans $a$ seul est $2$. Un nombre non nul est un mono-diale de degré $0$.

Les expressions $\dfrac{2}{x}$ et $\sqrt{x}$ ne sont pas monômes parce que la variable apparaît dans un dénominateur ou sous un radical. Le degré nous aide à commander les termes d’un calcul polynôme et de vérifier, comme l’illustrent les règles suivantes.
:::

:::definizione{#monomi-simili titolo="Termes semblables et somme de termes semblables"}
Deux monômes sont **termes semblables** s’ils ont la même partie variable, comme dans $3x^2y$ et $-7x^2y$. Pour ajouter des termes similaires, gardez leur partie variable et ajoutez leurs coefficients avec leurs signes.
$$
3x^2y - 7x^2y + x^2y = (3 - 7 + 1)\,x^2y = -3x^2y .
$$
Cette règle suit en appliquant la propriété distributive en sens inverse pour tenir compte de la partie variable commune. Deux termes différents, comme $x^2$ et $x^3$, ne peuvent pas être combinés en un seul monôme, leur somme reste donc $x^2 + x^3$.
:::

:::teorema{#operazioni-monomi titolo="Produits, quotients et puissances de monômes"}
Pour chacune de ces opérations, travailler séparément avec les coefficients et les variables. Utiliser les règles $a^m \cdot a^n = a^{m+n}$, $a^m : a^n = a^{m-n}$ et $(a^m)^n = a^{m \cdot n}$, rappelées dans le chapitre sur les puissances, les exponentielles et les logarithmes.

- Pour trouver un **produit**, multipliez les coefficients et ajoutez les exposants de chaque variable, comme dans $(3a^2b) \cdot (-2ab^3) = -6a^3b^4$.
- Pour trouver un **quotient**, diviser les coefficients et soustraire les exposants, avec un diviseur non nul, comme dans $\dfrac{12x^5y^2}{4x^2y} = 3x^3y$. Le résultat est un mono-diagramme seulement si chaque variable du diviseur apparaît dans le dividende avec un exposant au moins aussi grand.
- Pour trouver une **puissance**, augmenter le coefficient à cette puissance et multiplier l’exposant de chaque variable par l’exposant externe, comme dans $(-2a^2b)^3 = (-2)^3a^6b^3 = -8a^6b^3$.

Le degré d’un produit est la somme des degrés de ses facteurs. Par exemple, $3a^2b$ a degré $3$, $-2ab^3$ a degré $4$, et leur produit $-6a^3b^4$ a degré $7$.
:::

:::attenzione
Lorsqu’il élève un monôme à une puissance, l’exposant *aussi* s’applique au coefficient, y compris son signe. Par exemple, $(2x)^3 = 8x^3$, donc $2x^3$ est incorrect. En effet, le choix $x = 1$ donne $2^3 = 8$ plutôt que $2$. De même, $(-3x^2)^2 = 9x^4$ parce que le carré d’un nombre négatif est positif, alors que $-(3x^2)^2 = -9x^4$.
:::

## Polynômes

:::definizione{#polinomio titolo="Polynômes et degré"}
Un **polynôme** est une somme de monômes avec leurs signes. Chaque monôme est un **terme** du polynôme. Simplifier un polynôme en combinant des termes semblables. Le **degré** d’un polynôme simplifié est le plus grand degré de ses termes. Le terme sans variables est le **terme constant**. Dans un polynôme dans une variable, comme
$$
P(x) = 2x^3 - x + 5 ,
$$
le degré est $3$, le **coefficient dominant** (le coefficient du terme le plus élevé) est $2$, et le terme constant est $5$. Le polynôme est **commandé** par des puissances descendantes de $x$ et a un **terme manquant** parce qu’il n’y a pas de terme quadratique.

La **valeur** de $P(x)$ à $x = a$ est indiqué par $P(a)$ et trouvé en remplaçant $a$ par $x$, ce qui donne $P(-1) = -2 + 1 + 5 = 4$. Les valeurs $P(0)$ et $P(1)$ donnent respectivement le terme constant et la somme des coefficients, et fournissent des contrôles rapides. La valeur $P(a)$ apparaîtra à nouveau dans le théorème restant.
:::

:::teorema{#operazioni-polinomi titolo="Addition, soustraction et multiplication de polynômes"}
- Pour **additionner ou soustraire**, écrivez les termes et combinez les termes. Un signe moins avant un polynôme change le signe de *chaque* terme, comme dans $(3x^2 - x + 2) - (x^2 - 4x + 7) = 3x^2 - x + 2 - x^2 + 4x - 7 = 2x^2 + 3x - 5$.
- À **multiplier**, multipliez chaque terme du premier polynôme par chaque terme du second, puis combinez les termes comme. Par exemple,
$$
\begin{aligned}
(2x - 3)(x^2 + x - 1) &= 2x^3 + 2x^2 - 2x - 3x^2 - 3x + 3 \\[6pt]
&= 2x^3 - x^2 - 5x + 3 .
\end{aligned}
$$

Cette règle de multiplication découle de la propriété distributive. Le nombre de produits partiels est le produit des nombres de termes, ici $2 \cdot 3 = 6$, et le degré du produit est la somme des degrés, ici $1 + 2 = 3$.
:::

:::osservazione{#grado-somma titolo="Degré d’une somme"}
Le degré de somme des polynômes est au plus grand de leurs degrés. Il peut être plus petit si les termes de plus haut degré annulent. Par exemple, $(x^2 + 3x) - (x^2 - 1) = 3x + 1$ a un degré $1$, même si les deux polynômes ont un degré $2$. Ainsi, dans les questions demandant le degré d’expression, étendre et simplifier avant de répondre.
:::

## Identités remarquables

::::teorema{#quadrato-binomio titolo="Carré d’un binôme"}
Pour deux numéros $a$ et $b$,
$$
(a + b)^2 = a^2 + 2ab + b^2 ,
\qquad
(a - b)^2 = a^2 - 2ab + b^2 .
$$
Le carré d’un binomial est le carré du premier terme plus **double du produit** des deux termes plus le carré du second terme. Par exemple, $(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$, où $-12xy = 2 \cdot 3x \cdot (-2y)$. La formule nous permet d’étendre sans multiplier terme par terme. Lire en sens inverse, il aide à identifier un carré parfait lors de la factorisation.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="1.5,1.5,a²;4,4,b²;4,1.5,ab;1.5,4,ab;1.5,-0.5,a;4,-0.5,b;-0.5,1.5,a;-0.5,4,b" xmin=-1.2 xmax=6 ymin=-1.2 ymax=5.8 titolo="Le carré avec la longueur du côté $a + b$ se compose d’un carré de la surface $a^2$, un carré de la surface $b^2$ et deux rectangles de la surface $ab$ chacun"}

:::dimostrazione
Multiplier le terme $(a + b)(a + b)$ par terme donne $a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. Substituer $-b$ pour $b$ donne la deuxième formule.
:::
::::

:::teorema{#somma-per-differenza titolo="Produit d’une somme par une différence"}
Pour deux numéros $a$ et $b$,
$$
(a + b)(a - b) = a^2 - b^2 .
$$
Lorsque nous multiplions terme par terme, les produits $-ab$ et $+ba$ sont opposés et annulés. Par exemple, $(2x + 5)(2x - 5) = 4x^2 - 25$. La formule aide également avec l’arithmétique mentale, comme dans $41 \cdot 39 = (40 + 1)(40 - 1) = 1600 - 1 = 1599$.
:::

:::teorema{#quadrato-trinomio titolo="Carré d’un trinôme"}
Pour les trois numéros $a$, $b$ et $c$,
$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
$$
Le carré d’un trinôme est la somme des carrés des trois termes plus le double du produit de chaque paire, chaque produit portant son propre signe. Par exemple,
$$
(x - y + 2)^2 = x^2 + y^2 + 4 - 2xy + 4x - 4y .
$$
Le signe de chaque terme croisé est le produit des signes des deux termes dans la paire, comme dans $2 \cdot x \cdot (-y) = -2xy$ et $2 \cdot (-y) \cdot 2 = -4y$.
:::

:::teorema{#cubo-binomio titolo="Cube d’un binôme"}
Pour deux numéros $a$ et $b$,
$$
(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 ,
\qquad
(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3 .
$$
La formule suit en multipliant $(a + b)^2 = a^2 + 2ab + b^2$ par $a + b$ et en combinant des termes similaires. Les coefficients $1$, $3$, $3$ et $1$ sont les mêmes dans les deux formules. Dans le cube d’une différence, les signes alternent. Par exemple, $(x - 2)^3 = x^3 - 6x^2 + 12x - 8$.
:::

:::esempio{titolo="Augmentations successives"}
Si un prix augmente de $10\%$ pour chacune des deux années consécutives, il est multiplié par $(1 + 0.1)^2$. Utiliser le carré d’un binôme donne
$$
(1 + 0.1)^2 = 1 + 2 \cdot 0.1 + 0.01 = 1.21 ,
$$
donc l’augmentation globale est $21\%$. Le terme $0.01$ est un intérêt sur intérêt, ce qui explique pourquoi deux augmentations successives de $10\%$ donnent plus de $20\%$. Les changements successifs en pourcentage sont abordés dans le chapitre sur les ensembles, les nombres et les pourcentages.
:::

:::attenzione
Le carré d’une somme n’est *pas* la somme des carrés. Pour $a = 3$ et $b = 2$, nous avons $(3 + 2)^2 = 25$, alors que $3^2 + 2^2 = 13$. La différence est le double du produit, $2 \cdot 3 \cdot 2 = 12$. De même, $(a + b)^3$ diffère de $a^3 + b^3$ parce que $(1 + 1)^3 = 8$ et $1^3 + 1^3 = 2$.
:::

## Division euclidienne des polynômes et méthode de Ruffini

:::teorema{#divisione-polinomi titolo="Division de polynômes"}
Étant donné deux polynômes $A(x)$ et $B(x)$, avec $B(x)$ non nul, il existe des polynômes uniques $Q(x)$, les **quotient**, et $R(x)$, les **reste**, de sorte que
$$
A(x) = B(x) \cdot Q(x) + R(x)
$$
et $R(x)$ est nul ou a un degré inférieur à $B(x)$. Nous disons que $A(x)$ est **divisible** par $B(x)$ si le reste est le polynôme zéro. La longue division fonctionne comme avec les nombres, les polynômes étant disposés en puissances descendantes.

- Diviser le terme de premier plan du dividende par le terme de premier plan du diviseur pour obtenir un terme du quotient.
- Multiplier ce terme par le diviseur et soustraire le résultat du dividende.
- Répéter avec le polynôme résultant jusqu’à ce qu’il soit zéro ou son degré est inférieur au degré du diviseur.

Par exemple, lorsque vous divisez $x^3 - 2x^2 + 4x - 5$ par $x^2 + 1$, le premier terme du quotient est $\dfrac{x^3}{x^2} = x$ et le second est $\dfrac{-2x^2}{x^2} = -2$. Comme $(x^2 + 1)(x - 2) = x^3 - 2x^2 + x - 2$, nous obtenons
$$
x^3 - 2x^2 + 4x - 5 = (x^2 + 1)(x - 2) + 3x - 3 ,
$$
donc le quotient est $x - 2$ et le reste est $3x - 3$, de degré inférieur à $2$.
:::

:::teorema{#regola-ruffini titolo="Méthode de Ruffini"}
Lorsque le diviseur est un $x - a$, **division synthétique** binomial (règle Ruffini,) donne le quotient et le reste en utilisant seulement des coefficients. Écrire les coefficients du dividende dans une rangée, insérer $0$ pour les termes manquants, et mettre $a$ à gauche. Baissez le premier coefficient. Puis multipliez chaque nouveau nombre dans la rangée inférieure par $a$, écrivez le produit sous le coefficient suivant, et ajoutez. Pour diviser $2x^3 - 3x^2 + 5$ par $x - 2$, mettre en place le calcul comme suit.
$$
\begin{array}{c|ccc|c}
 & 2 & -3 & 0 & 5 \\
2 & & 4 & 2 & 4 \\ \hline
 & 2 & 1 & 2 & 9
\end{array}
$$
Le dernier numéro est le reste, $R = 9$. Les autres chiffres sont les coefficients du quotient, dont le degré est inférieur au degré du dividende, donnant $Q(x) = 2x^2 + x + 2$. Si le diviseur est $x + a$, écrivez $-a$ à gauche parce que $x + a = x - (-a)$.
:::

:::attenzione
Le $0$ pour chaque terme manquant est essentiel. Lors de la division de $2x^3 - 3x^2 + 5$ par $x - 2$, l’écriture seulement des coefficients $2$, $-3$ et $5$ diviserait plutôt $2x^2 - 3x + 5$, donnant le reste $7$ plutôt que $9$.
:::

::::teorema{#teorema-resto titolo="Théorème du reste"}
Le reste lorsqu’un $P(x)$ polynomial est divisé par $x - a$ est $P(a)$. Le théorème nous permet de trouver le reste sans effectuer la division. Par exemple, le reste lorsque $2x^3 - 3x^2 + 5$ est divisé par $x - 2$ est
$$
P(2) = 16 - 12 + 5 = 9 ,
$$
en accord avec la division synthétique. Pour le diviseur $x + 3$, calculez $P(-3)$.

:::dimostrazione
Le diviseur $x - a$ a un degré $1$, donc tout reste non nul a un degré $0$ et le reste est un $R$ constant. Ainsi $P(x) = (x - a)\,Q(x) + R$ pour chaque $x$. Substituer $x = a$ fait le premier terme zéro et laisse $P(a) = R$.
:::
::::

:::teorema{#teorema-ruffini titolo="Divisibilité par x − a"}
Un $P(x)$ polynôme est divisible par $x - a$ si et seulement si $P(a) = 0$. Cela découle du théorème restant, car le reste de la division par $x - a$ est exactement $P(a)$. Un nombre $a$ pour lequel $P(a) = 0$ est un **zéro** (ou **racine**) du polynôme. Par exemple, $P(x) = x^3 - 2x^2 - 5x + 6$ est zéro à $1$ parce que $1 - 2 - 5 + 6 = 0$, donc il est divisible par $x - 1$. Chaque zéro donne un point où le graphique correspond à l’axe $x$.

::grafico{f="x^3-2*x^2-5*x+6" punti="-2,0,pieno;1,0,pieno;3,0,pieno" xmin=-3.5 xmax=4.5 ymin=-10 ymax=10 nomi="x,y" legenda="y = x^3 - 2x^2 - 5x + 6" titolo="Le graphique de $P(x) = x^3 - 2x^2 - 5x + 6$ correspond à l’axe $x$ aux $-2$, $1$ et $3$, de sorte que $P(x)$ est divisible par $x + 2$, $x - 1$ et $x - 3$"}

:::

:::osservazione{#zeri-razionali titolo="Recherche des racines"}
Si un polynôme a des coefficients entiers, recherchez ses zéros entiers parmi les diviseurs positifs et négatifs du terme constant. Pour $x^3 - 2x^2 - 5x + 6$, les candidats sont $\pm 1$, $\pm 2$, $\pm 3$ et $\pm 6$. Si le coefficient de tête diffère de $1$, les zéros rationnels possibles sont les fractions $\dfrac{p}{q}$, où $p$ divise le terme constant et $q$ divise le coefficient de tête. Par exemple, $2x^2 + x - 1$ est zéro à $\dfrac{1}{2}$ parce que $\dfrac{2}{4} + \dfrac{1}{2} - 1 = 0$.
:::

## Factorisation

:::definizione{#scomposizione titolo="Factorisation"}
Pour **facteur** un polynôme est de l’écrire comme produit de polynômes de degré inférieur. Un polynôme qui ne peut pas être pris en compte de cette façon est **irréductible**. Une factorisation est complète lorsque tous les facteurs sont irréductibles. Par exemple, $x^3 - 4x = x(x - 2)(x + 2)$. La factorisation nous aide à simplifier les expressions rationnelles et à résoudre les équations et les inégalités, comme l’illustre le chapitre sur les équations, les inégalités et les systèmes.
:::

:::teorema{#raccoglimento titolo="Mise en facteur commun et factorisation par regroupement"}
- **Facteurs communs** utilise le bien distributif lorsque chaque terme partage un facteur, comme dans $ab + ac = a(b + c)$. Le facteur le plus commun est le plus grand diviseur commun des coefficients multiplié par les variables communes, chacune étant portée à son plus petit exposant, comme dans $6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y)$.
- **Factorisation par regroupement** commence par organiser des termes de sorte que les termes de chaque groupe partagent un facteur. Puis, il faut tenir compte du polynôme commun aux groupes.
$$
\begin{aligned}
ax + ay + 2x + 2y &= a(x + y) + 2(x + y) \\[6pt]
&= (x + y)(a + 2) .
\end{aligned}
$$

Vérifier le résultat en multipliant les facteurs et en vérifiant qu’ils donnent le polynôme original.
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Factorisation à l’aide des identités remarquables"}
La lecture des formules spéciales de droite à gauche donne les factorisations suivantes.

- Les facteurs **différence de deux carrés** comme $a^2 - b^2 = (a - b)(a + b)$, par exemple $9x^2 - 25 = (3x - 5)(3x + 5)$.
- Un facteur **trinôme carré parfait** comme $a^2 \pm 2ab + b^2 = (a \pm b)^2$, par exemple $4x^2 - 12x + 9 = (2x - 3)^2$.
- Un facteur **cube parfait** comme $a^3 \pm 3a^2b + 3ab^2 \pm b^3 = (a \pm b)^3$.

Un trinôme est le carré d’un binomial seulement si deux termes sont carrés et le troisième est le double du produit de leurs racines carrées signées. Dans $4x^2 - 12x + 9$, nous avons $4x^2 = (2x)^2$, $9 = 3^2$ et $12x = 2 \cdot 2x \cdot 3$. Une différence de carrés peut survenir plus d’une fois, comme dans $x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$.
:::

:::attenzione
La somme de deux carrés $a^2 + b^2$ ne prend pas en compte les facteurs linéaires réels. Par exemple, $x^2 + 4$ est toujours plus grand ou égal à $4$, donc il n’a pas de réel zéro et aucun facteur linéaire. La factorisation proposée $(x + 2)^2$ est incorrecte parce qu’elle équivaut à $x^2 + 4x + 4$.
:::

:::teorema{#somma-differenza-cubi titolo="Somme et différence de cubes"}
Pour deux numéros $a$ et $b$,
$$
a^3 - b^3 = (a - b)(a^2 + ab + b^2) ,
\qquad
a^3 + b^3 = (a + b)(a^2 - ab + b^2) .
$$
Les formules peuvent être vérifiées en multipliant les facteurs à droite. Le deuxième facteur **ressemble à un carré parfait** mais son terme intermédiaire est le produit unique $ab$ plutôt que le double de ce produit. C’est irréductible ici. Par exemple, $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ et $27a^3 + 1 = (3a + 1)(9a^2 - 3a + 1)$.
:::

:::teorema{#trinomio-somma-prodotto titolo="Trinôme du second degré de coefficient dominant 1"}
S’il y a deux numéros $m$ et $n$ avec la somme $s$ et le produit $p$, alors
$$
x^2 + sx + p = (x + m)(x + n) .
$$
La règle est valable parce que $(x + m)(x + n) = x^2 + (m + n)x + mn$. Pour le facteur $x^2 - 7x + 10$, trouvez deux chiffres avec la somme $-7$ et le produit $10$. Ils sont $-2$ et $-5$, donc $x^2 - 7x + 10 = (x - 2)(x - 5)$. Commencez par le produit. Si elle est positive, les deux nombres ont le même signe que leur somme. Si elle est négative, leurs signes sont opposés.
:::

:::teorema{#trinomio-secondo-grado titolo="Trinôme du second degré"}
Soit $ax^2 + bx + c$ un trinôme quadratique avec $a \neq 0$, et soit $\Delta = b^2 - 4ac$ son discriminant.

- Si $\Delta > 0$, l’équation $ax^2 + bx + c = 0$ a des racines $x_1$ et $x_2$, et $ax^2 + bx + c = a(x - x_1)(x - x_2)$.
- Si $\Delta = 0$, les deux racines coïncident et $ax^2 + bx + c = a(x - x_1)^2$.
- Si $\Delta < 0$, le quadratique est irréductible sur les nombres réels.

Les racines peuvent être trouvées en utilisant la formule de résolution du second degré, examinée dans le chapitre sur les équations, les inégalités et les systèmes. Pour $3x^2 - 5x - 2$, nous avons $\Delta = 25 + 24 = 49$, donc $x = \dfrac{5 \pm 7}{6}$, ou $x_1 = 2$ et $x_2 = -\dfrac{1}{3}$. Par conséquent
$$
3x^2 - 5x - 2 = 3(x - 2)\left(x + \frac{1}{3}\right) = (x - 2)(3x + 1) ,
$$
où le coefficient $3$ a été multiplié en deuxième facteur pour effacer la fraction.

::grafico{f="3*x^2-5*x-2" punti="2,0,pieno;-0.3333,0,pieno" xmin=-2 xmax=3.5 ymin=-5 ymax=8 nomi="x,y" legenda="y = 3x^2 - 5x - 2" titolo="La parabole $y = 3x^2 - 5x - 2$ traverse l’axe $x$ aux $-\dfrac{1}{3}$ et $2$, les zéros des facteurs $3x + 1$ et $x - 2$"}

:::

:::teorema{#scomposizione-ruffini titolo="Factorisation par la méthode de Ruffini"}
Si $a$ est un zéro de $P(x)$, alors $P(x) = (x - a)\,Q(x)$, où $Q(x)$ est le quotient obtenu en divisant par $x - a$ en utilisant la division synthétique. Utiliser cette méthode lorsque les autres ne s’appliquent pas. Pour $P(x) = x^3 - 2x^2 - 5x + 6$ la valeur zéro $1$ donne
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 & & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
donc $P(x) = (x - 1)(x^2 - x - 6)$. Pour calculer le $x^2 - x - 6$ quadrimatique, nous avons besoin de deux nombres avec la somme $-1$ et le produit $-6$. Ils sont $-3$ et $2$, donc la factorisation complète est $P(x) = (x - 1)(x - 3)(x + 2)$.
:::

:::osservazione{#ordine-scomposizione titolo="Choisir une méthode de factorisation"}
Lorsque vous considérez un polynôme, cherchez d’abord un facteur commun à tous ses termes. Alors comptez les termes.

- Avec deux termes, recherchez une différence de carrés ou une somme ou une différence de cubes.
- Avec trois termes, recherchez un carré parfait ou un trinôme quadratique.
- Avec quatre termes, essayez de regrouper ou recherchez un cube parfait.
- Dans d’autres cas, essayez la division synthétique.

Vérifier à nouveau chaque facteur parce qu’il peut être plus important, comme dans $2x^3 - 18x = 2x(x^2 - 9) = 2x(x - 3)(x + 3)$.
:::

## PGCD et PPCM de monômes et de polynômes

:::definizione{#mcd-mcm titolo="Plus grand commun diviseur et plus petit commun multiple"}
Facteur tous les monômes ou polynômes donnés.

- Le **plus grand commun diviseur** (PGCD) est le produit des facteurs *commun à tous* les expressions, chacune élevée à son plus petit exposant.
- Le **plus petit commun multiple** (PPCM) est le produit de tous les facteurs qui se produisent dans n’importe quelle expression, chacun inclus *une seule fois* et élevé à son plus grand exposant.

Pour les coefficients numériques, prendre leur PGCD ou PPCM, respectivement. Les monômes $12a^3b$ et $18a^2b^2$ ont PGCD $= 6a^2b$ et PPCM $= 36a^3b^2$. Pour les polynômes
$$
x^2 - x = x(x - 1),
\qquad
x^2 - 1 = (x - 1)(x + 1),
\qquad
2x - 2 = 2(x - 1)
$$
le PGCD est $x - 1$ et le PPCM est $2x(x - 1)(x + 1)$. Le PPCM des dénominateurs donne le dénominateur le moins commun lors de l’ajout d’expressions rationnelles.
:::

## Fractions rationnelles

:::definizione{#frazione-algebrica titolo="Fractions rationnelles et valeurs interdites"}
Une **fraction rationnelle** est un quotient $\dfrac{A(x)}{B(x)}$ de deux polynômes, où $B(x)$ n’est pas le polynôme zéro. Le quotient est défini uniquement pour les valeurs de $x$ qui ne font pas de son dénominateur zéro. Ces exigences sont ses **conditions d’existence**. Pour les trouver, il faut que chaque facteur soit non nul. Par exemple, le dénominateur de $\dfrac{x + 1}{x^2 - 3x}$ est $x(x - 3)$, de sorte que l’expression est définie pour
$$
\begin{cases}
x \neq 0 \\
x \neq 3
\end{cases}
$$
Le numérateur n’affecte pas les restrictions de domaine. À $x = -1$ l’expression est définie et égale $0$.
:::

:::teorema{#semplificazione-frazioni titolo="Simplification"}
La division du numérateur et du dénominateur d’une expression rationnelle par le même facteur non nul conserve sa valeur partout où elle est définie. Pour simplifier, il faut calculer le numérateur et le dénominateur et annuler les facteurs communs. Ecrivez les restrictions de domaine *avant* simplifiant. Ils s’appliquent également après.
$$
\frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1 ,
\qquad
x \neq 1 .
$$
Les deux expressions sont d’accord pour chaque $x \neq 1$. À $x = 1$ la fraction originale n’est pas définie, alors que $x + 1$ est $2$.

::grafico{f="x+1" punti="1,2,vuoto" xmin=-3 xmax=3.5 ymin=-2 ymax=4.5 nomi="x,y" legenda="y = \dfrac{x^2 - 1}{x - 1}" titolo="Le graphique de $y = \dfrac{x^2 - 1}{x - 1}$ est la droite $y = x + 1$ avec le point $(1;2)$ enlevé parce que la fraction n’est pas définie là"}

:::

:::attenzione
Seul *facteurs* peut être annulé, jamais les conditions individuelles d’une somme. Par exemple, $\dfrac{x + 3}{x}$ diffère de $3$ parce qu’à $x = 1$, la fraction est égale à $4$. De même, $\dfrac{x^2 + 4}{x + 2}$ ne peut pas être simplifié car $x^2 + 4$ est irréductible et n’a pas le facteur $x + 2$.
:::

:::teorema{#operazioni-frazioni titolo="Opérations sur les fractions rationnelles"}
Ajouter, multiplier et diviser les expressions rationnelles en utilisant les mêmes règles que pour les fractions numériques, après avoir identifié les restrictions de domaine.

- Pour **additionner ou soustraire**, il faut calculer les dénominateurs et utiliser leur ML comme dénominateur commun. Multiplier chaque numérateur par le PPCM divisé par son dénominateur original. Pour $x \neq \pm 1$, ceci donne
$$
\frac{1}{x - 1} - \frac{2}{x^2 - 1} = \frac{(x + 1) - 2}{(x - 1)(x + 1)} = \frac{x - 1}{(x - 1)(x + 1)} = \frac{1}{x + 1} .
$$
- À **multiplier**, multipliez les numérateurs ensemble et les dénominateurs ensemble, en annulant d’abord les facteurs communs même entre les fractions. Par exemple, $\dfrac{x^2 - 4}{3x} \cdot \dfrac{6}{x + 2} = \dfrac{2(x - 2)}{x}$ pour $x \neq 0$ et $x \neq -2$.
- À **diviser**, multipliez la première fraction par la réciproque de la seconde. Exiger également que le numérateur de la deuxième fraction soit non nul parce qu’il devient un dénominateur.

Simplifier le résultat d’un ajout, comme dans l’exemple, où le numérateur $x - 1$ annule avec le même facteur dans le dénominateur.
:::

## Raccourcis pour les QCM

:::osservazione{#sostituzione-valori titolo="Remplacer une variable par une valeur"}
Une identité entre des expressions algébriques, comme une formule de produit spécial ou une factorisation, tient pour *chaque* valeur admissible des variables. Par conséquent, remplacez un nombre pratique dans l’expression donnée et chaque choix, et éliminez les choix qui donnent une valeur différente. Pour trouver l’équivalent de choix de $x^3 - 8$, procéder comme suit.

- Avec $x = 3$ l’expression donnée est égale à $27 - 8 = 19$.
- Le choix $(x - 2)(x^2 + 2x + 4)$ est égal à $1 \cdot 19 = 19$, alors que $(x - 2)^3$ est égal à $1$ et $(x - 2)(x^2 + 4x + 4)$ est égal à $25$.

Des valeurs telles que $2$ ou $3$ fonctionnent bien car $0$ et $1$ donnent la même valeur pour de nombreuses expressions différentes. Pour les fractions, la valeur doit satisfaire aux restrictions de domaine. Si deux choix donnent le même résultat à une valeur, essayez une deuxième valeur pour les distinguer.
:::

:::osservazione{#controlli-rapidi titolo="Vérification des degrés, des coefficients et des signes"}
De nombreux choix incorrects peuvent être éliminés sans élargir complètement l’expression.

- Vérifier le **terme dominant et terme constant**. Dans un produit, le coefficient de tête est le produit des coefficients de tête des facteurs, et le terme constant est le produit de leurs termes constants. L’extension de $(2x - 3)(x^2 + x - 1)$ commence par $2x^3$ et se termine par $+3$.
- Vérifier la **somme des coefficients**. La valeur $P(1)$ est égale à cette somme et doit convenir de l’expression donnée et du choix correct.
- Vérifier le **reste**. Le reste à la division par $x - a$ est $P(a)$, donc il n’est pas nécessaire de division synthétique. Un polynôme est divisible par $x - a$ si $P(a) = 0$.
- Vérifier les **conditions d’existence**. Lorsque les choix diffèrent uniquement dans leurs restrictions, prendre en compte le dénominateur de l’expression originale avant d’annuler tout facteur.

Les choix ne différant que dans un signe impliquent généralement un terme croisé ou un signe moins devant un polynôme. La vérification du coefficient pertinent est suffisante.
:::
