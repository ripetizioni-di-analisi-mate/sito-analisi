---
titolo: "Factorisation et fractions rationnelles"
sommario: "Factoriser à l’aide d’un facteur commun, des identités remarquables ou de la somme et du produit de deux nombres dans le cas d’un trinôme. Déterminer le PGCD et le PPCM de polynômes, simplifier des fractions rationnelles et effectuer des opérations en tenant compte des valeurs interdites."
---

## Que signifie factoriser ?

:::definizione{#scomposizione-in-fattori titolo="Factorisation"}
Factoriser un polynôme signifie l’écrire sous forme de produit, chaque **facteur** étant un polynôme de degré inférieur. Chaque polynôme de ce produit est appelé un **facteur**. Le degré d’un polynôme en $x$ est le plus grand exposant de $x$ présent dans le polynôme, comme on l’a vu au chapitre sur les monômes et les polynômes.

Autrement dit, on transforme une somme en un produit, tout comme on décompose un nombre en facteurs en écrivant $12 = 2^2 \cdot 3$. Par exemple,
$$
x^2 + 3x = x\,(x + 3) .
$$
Le polynôme $x^2 + 3x$ a un degré $2$, tandis que ses facteurs $x$ et $x + 3$ ont un degré $1$. Les deux formes donnent la même valeur pour tout nombre substitué à $x$. Avec $x = 2$, nous avons $4 + 6 = 10$ et aussi $2 \cdot 5 = 10$.

La factorisation est utilisée pour simplifier les expressions rationnelles, c’est-à-dire les fractions contenant des variables, et pour trouver les nombres qui font un zéro polynôme.
:::

:::esempio{titolo="Vérifier une factorisation par développement"}
Pour vérifier que $(x - 2)(x + 5)$ est la factorisation de $x^2 + 3x - 10$, multipliez les deux facteurs :
$$
\begin{aligned}
(x - 2)(x + 5) &= x^2 + 5x - 2x - 10 \\[6pt]
&= x^2 + 3x - 10 .
\end{aligned}
$$
Le produit est égal au polynôme d’origine, donc la factorisation est correcte.
:::

:::definizione{#polinomio-irriducibile titolo="Polynômes irréductibles et factorisation complète"}
Un polynôme qui ne peut pas être écrit comme produit de polynômes de degré inférieur est appelé **irréductible**. Chaque polynôme linéaire, comme $x + 3$ ou $2x - 5$, est irréductible. Une factorisation est **terminée** lorsque tous ses facteurs autres que les nombres sont irréductibles.

Chaque polynôme linéaire est zéro à une valeur exacte de sa variable. Par exemple, $x - 2$ est nul pour $x = 2$, et $2x + 1$ est nul pour $x = -\dfrac{1}{2}$ parce que $2 \cdot \left(-\dfrac{1}{2}\right) + 1 = 0$. Un produit contenant le facteur $x - 2$ est donc nul pour $x = 2$. Le polynôme $x^2 + 4$, cependant, n’est jamais zéro parce que $x^2$ est supérieur ou égal à $0$, donc $x^2 + 4 \geq 4$. Par conséquent, $x^2 + 4$ n’a pas de facteurs linéaires et est irréductible.

::grafico{f="x^2-4;x^2+4" xmin=-4 xmax=4 ymin=-5 ymax=12 punti="-2,0,pieno;2,0,pieno" nomi="x,y" titolo="Le graphique de $y = x^2 - 4$ croise l’axe $x$ à $x = -2$ et $x = 2$, où les facteurs de $(x + 2)(x - 2)$ s’annulent. Le graphique de $y = x^2 + 4$ reste au-dessus de l’axe $x$ et n’a jamais atteint zéro"}
:::

## Mise en facteur commun et factorisation par regroupement<span id="facteurs-communs-et-facteurs-de-regroupement"></span>

:::richiamo{titolo="Distributivité"}
Pour tous les nombres $a$, $b$ et $c$, nous avons
$$
a \cdot (b + c) = a \cdot b + a \cdot c .
$$
:::

:::teorema{#raccoglimento-totale titolo="Facteurs communs"}
Si tous les termes d’une part polynôme un facteur, le polynôme est égal à ce facteur par le nombre de fois le polynôme obtenu en divisant chaque terme par le facteur. Cette méthode est appelée **en tenant compte d’un facteur commun**, ou l’extraction d’un facteur commun.

C’est la propriété distributive lue de droite à gauche. Par exemple,
$$
3x + 6 = 3 \cdot x + 3 \cdot 2 = 3\,(x + 2) .
$$
Avec $x = 1$ le polynôme est égal à $3 + 6 = 9$ et le produit est égal à $3 \cdot 3 = 9$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4" linee="0,0 7,0 7,4 0,4 0,0;4,0 4,4;0,4.6 7,4.6" etichette="1.55,1.9,x²;5.05,1.9,3x;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;2.85,5.05,x + 3" xmin=-1.3 xmax=8 ymin=-1.3 ymax=5.7 titolo="Le rectangle avec des longueurs latérales $x$ et $x + 3$ se compose d’un carré de surface $x^2$ et d’un rectangle de surface $3x$, donc $x^2 + 3x = x\,(x + 3)$"}

:::

:::esempio{titolo="Choisir le facteur commun"}
Le facteur commun est constitué par la DCG des coefficients et des variables présents dans *tous* les termes, chacun étant porté à son plus petit exposant.

Dans le polynôme $6x^3 - 9x^2$, les coefficients sont $6$ et $9$, et $\operatorname{PGCD}(6, 9) = 3$. La variable $x$ apparaît dans les deux termes, avec le plus petit exposant $2$. Le facteur commun est donc $3x^2$. La division des termes donne $\dfrac{6x^3}{3x^2} = 2x$ et $\dfrac{9x^2}{3x^2} = 3$, donc
$$
6x^3 - 9x^2 = 3x^2\,(2x - 3) .
$$
De même, $10x^2 y - 15xy^2 = 5xy\,(2x - 3y)$ parce que $\operatorname{PGCD}(10, 15) = 5$ et les variables $x$ et $y$ apparaissent en deux termes avec le plus petit exposant $1$.
:::

:::attenzione
Lorsqu’un terme est égal au facteur commun, sa place dans le second facteur est prise par $1$ parce que le terme divisé par lui-même donne $1$. Par exemple, $5x^2 + 5x = 5x\,(x + 1)$. L’écriture de $5x \cdot x$ est incorrecte. Pour $x = 1$, le polynôme est égal à $5 + 5 = 10$, alors que $5x \cdot x$ est égal à $5$.
:::

:::osservazione
Le facteur commun peut être un binôme. Dans $3x\,(x - 2) + 5\,(x - 2)$ les deux termes contiennent $x - 2$, donc
$$
3x\,(x - 2) + 5\,(x - 2) = (x - 2)(3x + 5) .
$$
Un nombre négatif peut également être pris en compte. Par exemple, $-2x - 6 = -2\,(x + 3)$ parce que $-2 \cdot x = -2x$ et $-2 \cdot 3 = -6$.
:::

:::teorema{#raccoglimento-parziale titolo="Factorisation par regroupement"}
Lorsqu’aucun facteur n’est commun à tous les termes, nous pouvons les diviser en groupes et en tenir compte dans chaque groupe. Si le même polynôme reste dans les deux groupes, nous le prenons en considération à son tour. Cette méthode s’appelle **factorisation par regroupement**. Par exemple,
$$
\begin{aligned}
ax + ay + 2x + 2y &= a\,(x + y) + 2\,(x + y) \\[6pt]
&= (x + y)(a + 2) .
\end{aligned}
$$
Dans le premier groupe, nous prenons en compte $a$, et dans le second, nous prenons en compte $2$, laissant $x + y$ dans les deux groupes. Avec $a = 1$, $x = 3$ et $y = 4$, le polynôme est égal à $3 + 4 + 6 + 8 = 21$ et le produit est égal à $7 \cdot 3 = 21$.
:::

:::esempio{titolo="Factorisation par regroupement à une variable"}
Dans le polynôme $x^3 - 2x^2 + 3x - 6$, groupez les deux premiers termes ensemble et les deux derniers termes ensemble :
$$
\begin{aligned}
x^3 - 2x^2 + 3x - 6 &= x^2\,(x - 2) + 3\,(x - 2) \\[6pt]
&= (x - 2)(x^2 + 3) .
\end{aligned}
$$
La factorisation est complète car $x - 2$ a un degré $1$ et $x^2 + 3$ n’est jamais égal à zéro, puisque $x^2 + 3 \geq 3$.
:::

:::osservazione
Parfois, nous prenons en compte un nombre négatif d’un groupe pour laisser le même polynôme que dans l’autre groupe. Dans le polynôme $ax - ay - 2x + 2y$, excepter $-2$ des deux derniers termes parce que $-2 \cdot x = -2x$ et $-2 \cdot (-y) = 2y$ :
$$
\begin{aligned}
ax - ay - 2x + 2y &= a\,(x - y) - 2\,(x - y) \\[6pt]
&= (x - y)(a - 2) .
\end{aligned}
$$
:::

## Différence de deux carrés et carré d’un binôme

:::richiamo{titolo="Identités remarquables"}
Pour tous les nombres $a$ et $b$, les identités suivantes sont conservées :
$$
(a + b)(a - b) = a^2 - b^2 ,
$$
$$
(a + b)^2 = a^2 + 2ab + b^2 ,
\qquad
(a - b)^2 = a^2 - 2ab + b^2 .
$$
:::

:::teorema{#differenza-di-quadrati titolo="Différence de deux carrés"}
La **base** d’un carré est le nombre ou le monôme qui, élevé au carré, donne ce carré. Une différence de deux carrés équivaut au produit de la somme des bases et de leur différence :
$$
a^2 - b^2 = (a + b)(a - b) .
$$
Par exemple, la base de $9$ est $3$ et la base de $4x^2$ est $2x$. Par conséquent
$$
x^2 - 9 = (x + 3)(x - 3) ,
\qquad
4x^2 - 25 = (2x + 5)(2x - 5) .
$$
La règle est également utile dans les calculs numériques. Par exemple, $10^2 - 3^2 = 13 \cdot 7 = 91$, et en effet $100 - 9 = 91$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 3,3 3,5 0,5;8,0 13,0 13,3 8,3;13,0 15,0 15,3 13,3" linee="0,0 5,0 5,3 3,3 3,5 0,5 0,0;0,3 3,3;8,0 15,0 15,3 8,3 8,0;13,0 13,3" segmenti="3,5,5,5;5,3,5,5" etichette="2.3,-0.7,a;-0.7,2.4,a;3.8,5.4,b;1.0,4.0,A;2.2,1.3,B;10.3,1.3,B;13.75,1.3,A;10.6,-0.7,a + b;15.3,1.3,a − b;6.1,1.5,→" xmin=-1.2 xmax=17.6 ymin=-1.3 ymax=6 titolo="De la longueur carrée de côté $a$, enlever la longueur carrée de côté $b$. Les pièces restantes $A$ et $B$ forment un rectangle avec des longueurs latérales $a + b$ et $a - b$, donc $a^2 - b^2 = (a + b)(a - b)$"}

:::

:::attenzione
Une somme de deux carrés, comme $x^2 + 9$, diffère de $(x + 3)(x - 3)$ et $(x + 3)^2$. En effet, $(x + 3)(x - 3) = x^2 - 9$ et $(x + 3)^2 = x^2 + 6x + 9$. Pour $x = 1$, le binôme $x^2 + 9$ est égal à $10$, alors que $(x + 3)(x - 3)$ est égal à $-8$ et $(x + 3)^2$ est égal à $16$. Le binôme $x^2 + 9$ est irréductible parce que $x^2 + 9 \geq 9$, donc il n’est jamais égal à zéro.
:::

:::teorema{#quadrato-di-binomio titolo="Trinôme carré parfait"}
Un trinôme dans lequel deux termes sont carrés et le troisième est le double du produit de leurs bases est le carré d’un binôme :
$$
a^2 + 2ab + b^2 = (a + b)^2 ,
\qquad
a^2 - 2ab + b^2 = (a - b)^2 .
$$
Le signe à l’intérieur du binôme est le signe du double du produit. Dans le $x^2 + 6x + 9$ trinôme, les carrés sont $x^2$ et $9 = 3^2$, et le produit des bases est deux fois $2 \cdot x \cdot 3 = 6x$, donc
$$
x^2 + 6x + 9 = (x + 3)^2 .
$$
Dans le $4x^2 - 20x + 25$ trinôme, les bases sont $2x$ et $5$, et $2 \cdot 2x \cdot 5 = 20x$. Deux fois le produit a un signe moins, donc $4x^2 - 20x + 25 = (2x - 5)^2$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4;0,4 4,4 4,7 0,7;4,4 7,4 7,7 4,7" linee="0,0 7,0 7,7 0,7 0,0;4,0 4,7;0,4 7,4" etichette="1.55,1.9,x²;5.05,1.9,3x;1.55,5.35,3x;5.3,5.35,9;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;-0.75,5.35,3" xmin=-1.3 xmax=8 ymin=-1.3 ymax=7.7 titolo="Le carré avec la longueur du côté $x + 3$ se compose d’un carré de la surface $x^2$, deux rectangles de la surface $3x$ et un carré de la surface $9$, donc $(x + 3)^2 = x^2 + 6x + 9$"}

:::

:::attenzione
Le trinôme $x^2 + 2x + 4$ diffère de $(x + 2)^2$. Les termes $x^2$ et $4$ sont carrés avec les bases $x$ et $2$, mais le double du produit des bases est $2 \cdot x \cdot 2 = 4x$, et le terme linéaire du trinôme est $2x$. En effet, $(x + 2)^2 = x^2 + 4x + 4$. Pour $x = 1$, le trinôme est égal à $7$ et $(x + 2)^2$ à $9$.
:::

## Factoriser un trinôme à l’aide d’une somme et d’un produit

:::teorema{#trinomio-somma-prodotto titolo="Facteurs d’un trinôme quadratique utilisant une somme et un produit"}
Considérer un $x^2 + sx + p$ trinôme dans lequel le coefficient de $x^2$ est $1$. Si deux nombres $a$ et $b$ satisfont
$$
\begin{cases}
a + b = s \\
a \cdot b = p
\end{cases}
$$
alors
$$
x^2 + sx + p = (x + a)(x + b) .
$$
En mots, trouvez deux nombres dont *somme* est le coefficient de $x$ et dont *produit* est le terme sans $x$. La règle découle du produit
$$
(x + a)(x + b) = x^2 + bx + ax + ab = x^2 + (a + b)\,x + ab .
$$
Par exemple, $x^2 + 5x + 6 = (x + 2)(x + 3)$ parce que $2 + 3 = 5$ et $2 \cdot 3 = 6$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4;0,4 4,4 4,6 0,6;4,4 7,4 7,6 4,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,4 7,4" etichette="1.55,1.9,x²;5.05,1.9,3x;1.55,4.85,2x;5.3,4.85,6;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;-0.75,4.85,2" xmin=-1.3 xmax=8 ymin=-1.3 ymax=6.7 titolo="Le rectangle avec des longueurs latérales $x + 2$ et $x + 3$ a une surface $x^2 + 3x + 2x + 6 = x^2 + 5x + 6$. Le terme $6$ est le produit $2 \cdot 3$, et le coefficient $5$ est la somme $2 + 3$"}

:::

:::esempio{titolo="Trouver les deux nombres"}
Commencez par le produit parce qu’il y a peu de paires d’entiers avec un produit donné. Choisir leurs signes en utilisant la règle de signe du chapitre sur les nombres relatifs.

Dans le $x^2 - 8x + 15$ trinôme, le produit $15$ est positif, de sorte que les deux nombres ont le même signe. La somme $-8$ est négative, donc les deux nombres sont négatifs. Parmi les paires $(-1, -15)$ et $(-3, -5)$, seule la seconde a la somme $-8$, donc
$$
x^2 - 8x + 15 = (x - 3)(x - 5) .
$$
Dans le trinôme $x^2 - x - 6$ le produit $-6$ est négatif, de sorte que les deux nombres ont des signes opposés. Les nombres $2$ et $-3$ ont le produit $-6$ et la somme $-1$, donc $x^2 - x - 6 = (x + 2)(x - 3)$.

::grafico{f="x^2-8*x+15" xmin=0 xmax=8 ymin=-2 ymax=16 punti="3,0,pieno;5,0,pieno" nomi="x,y" titolo="Le trinôme $x^2 - 8x + 15 = (x - 3)(x - 5)$ est nul pour $x = 3$ et $x = 5$, les valeurs qui font les deux facteurs zéro"}
:::

:::osservazione
Si le coefficient de $x^2$ diffère de $1$ mais divise tous les coefficients, il faut d’abord le calculer. Par exemple,
$$
2x^2 + 10x + 12 = 2\,(x^2 + 5x + 6) = 2\,(x + 2)(x + 3) .
$$
Si aucune paire d’entiers n’a la somme et le produit requis, comme c’est le cas pour $x^2 + x + 1$, cette méthode ne s’applique pas.
:::

## Somme et différence de cubes

:::teorema{#somma-differenza-cubi titolo="Somme et différence de cubes"}
Pour tous les nombres $a$ et $b$, les identités suivantes sont conservées :
$$
a^3 + b^3 = (a + b)(a^2 - ab + b^2) ,
$$
$$
a^3 - b^3 = (a - b)(a^2 + ab + b^2) .
$$
La seconde identité peut être vérifiée en multipliant car les termes intermédiaires annulent en paires :
$$
\begin{aligned}
(a - b)(a^2 + ab + b^2) &= a^3 + a^2 b + ab^2 - a^2 b - ab^2 - b^3 \\[6pt]
&= a^3 - b^3 .
\end{aligned}
$$
La première identité peut être vérifiée de la même manière. Par exemple,
$$
x^3 - 8 = (x - 2)(x^2 + 2x + 4) ,
\qquad
27x^3 + 1 = (3x + 1)(9x^2 - 3x + 1) ,
$$
parce que $8 = 2^3$, $27x^3 = (3x)^3$ et $1 = 1^3$. Numéroté, $3^3 - 1^3 = 27 - 1 = 26$ et $(3 - 1)(9 + 3 + 1) = 2 \cdot 13 = 26$.

::grafico{f="x^3-8" xmin=-3 xmax=4 ymin=-30 ymax=60 punti="2,0,pieno" nomi="x,y" titolo="Le graphique de $y = x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ ne traverse l’axe $x$ qu’à $x = 2$ parce que le deuxième facteur n’est jamais nul"}
:::

:::osservazione{#falso-quadrato titolo="Facteur du second degré dans une somme ou une différence de cubes"}
Le $a^2 + ab + b^2$ trinôme, comme $a^2 - ab + b^2$, est le **facteur quadratique dans une différence ou une somme de cubes**. Il ressemble au carré d’un binôme mais a le terme $ab$ au lieu du double du produit, $2ab$. Un tel facteur quadratique est irréductible. Par exemple, $x^2 + 2x + 4$ peut être écrit comme
$$
x^2 + 2x + 4 = x^2 + 2x + 1 + 3 = (x + 1)^2 + 3 .
$$
Le carré $(x + 1)^2$ est supérieur ou égal à $0$, donc $x^2 + 2x + 4 \geq 3$ pour chaque $x$. Le trinôme n’est jamais zéro et n’a donc aucun facteur linéaire. La factorisation $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ est donc terminée.
:::

:::osservazione{#scomposizione-completa titolo="Dans quel ordre appliquer les méthodes de factorisation ?"}
Pour obtenir une factorisation complète, appliquer les méthodes dans l’ordre suivant.

1. Facteurs communs si l’on est partagé par tous les termes.
2. Pour deux termes, utilisez la différence de carrés ou la somme ou la différence de cubes.
3. Pour trois termes, recherchez un carré binôme ou un facteur trinôme en utilisant une somme et un produit.
4. Pour quatre termes, facteur par regroupement.

Recommencer à partir de la première étape pour chaque facteur résultant jusqu’à ce que tous les facteurs soient irréductibles. Par exemple,
$$
2x^3 - 18x = 2x\,(x^2 - 9) = 2x\,(x + 3)(x - 3) ,
$$
$$
x^4 - 16 = (x^2 + 4)(x^2 - 4) = (x^2 + 4)(x + 2)(x - 2) .
$$
Dans le deuxième exemple $x^4 = (x^2)^2$ et $16 = 4^2$, la différence de carrés s’applique donc deux fois. Le facteur $x^2 + 4$ est irréductible parce que $x^2 + 4 \geq 4$.
:::

## PGCD et PPCM de polynômes

:::richiamo{titolo="Calcul du PGCD et du PPCM par factorisation"}
Une fois les deux nombres décomposés en facteurs premiers, le $\operatorname{PGCD}$ est le produit des facteurs communs affectés de leur plus petit exposant et le $\operatorname{PPCM}$ est le produit de tous les facteurs, communs ou non, affectés de leur plus grand exposant.
:::

:::definizione{#mcd-mcm-polinomi titolo="PGCD et PPCM de polynômes"}
Les **plus grand diviseur commun** et **plus petit commun multiple** de deux polynômes ou plus sont trouvés comme pour les nombres, après avoir pris en compte tous les polynômes.

- Le $\operatorname{PGCD}$ est le produit des facteurs communs à tous les polynômes, chacun élevé à son plus petit exposant.
- Le $\operatorname{PPCM}$ est le produit de tous les facteurs, communs ou non, chacun étant porté à son plus grand exposant.

Pour les nombres $12 = 2^2 \cdot 3$ et $18 = 2 \cdot 3^2$, nous obtenons $\operatorname{PGCD}(12, 18) = 2 \cdot 3 = 6$ et $\operatorname{PPCM}(12, 18) = 2^2 \cdot 3^2 = 36$. Pour les polynômes $x^2 - 4 = (x + 2)(x - 2)$ et $x^2 + 4x + 4 = (x + 2)^2$, nous obtenons
$$
\operatorname{PGCD} = x + 2 ,
\qquad
\operatorname{PPCM} = (x + 2)^2 (x - 2) .
$$
Le $\operatorname{PGCD}$ est utilisé pour simplifier les expressions rationnelles, et le $\operatorname{PPCM}$ fournit le dénominateur commun lors de leur ajout.
:::

:::esempio{titolo="PGCD et PPCM avec un facteur numérique"}
Considérer les $6x^2 + 6x$ et $4x^2 - 4$. Leurs factorisations complètes sont
$$
6x^2 + 6x = 2 \cdot 3 \cdot x\,(x + 1) ,
\qquad
4x^2 - 4 = 2^2 \,(x + 1)(x - 1) .
$$
Les facteurs communs sont $2$ et $x + 1$, chacun avec le plus petit exposant $1$, donc $\operatorname{PGCD} = 2\,(x + 1)$. Le $\operatorname{PPCM}$ comprend $2^2$, $3$, $x$, $x + 1$ et $x - 1$, donc $\operatorname{PPCM} = 12x\,(x + 1)(x - 1)$.
:::

## Fractions rationnelles et valeurs interdites

:::definizione{#frazione-algebrica titolo="Fraction rationnelle"}
Une **expression rationnelle** est un quotient $\dfrac{A}{B}$ dans lequel le numérateur $A$ et le dénominateur $B$ sont des polynômes et $B$ contient la variable. En termes simples, c’est une fraction contenant des variables. Par exemple,
$$
\frac{2x + 1}{x^2 - 4x}
$$
est une expression rationnelle. Substituer un nombre pour $x$ donne une fraction numérique. Avec $x = 2$, nous avons $\dfrac{4 + 1}{4 - 8} = \dfrac{5}{-4} = -\dfrac{5}{4}$.
:::

:::definizione{#condizioni-di-esistenza titolo="Conditions de définition"}
La division par zéro n’est pas définie, donc nous excluons d’une expression rationnelle les nombres qui font le dénominateur zéro. Les **restrictions de domaine** est les conditions que $x$ doit remplir pour que le dénominateur ne soit pas zéro. En termes simples, ils nous disent quels nombres peuvent être substitués à $x$.

Dans la fraction $\dfrac{2x + 1}{x^2 - 4x}$, lorsque $x = 4$ le dénominateur est $16 - 16 = 0$ et le résultat est $\dfrac{9}{0}$, ce qui n’est pas défini. La valeur $x = 4$ est donc exclue.
:::

:::teorema{#legge-annullamento-prodotto titolo="Règle du produit nul"}
Un produit est nul si et seulement si au moins un facteur est nul.

Par exemple, $3 \cdot 0 = 0$, alors qu’un produit de nombres non nuls, comme $2 \cdot (-5) = -10$, est non nul. Cette propriété nous aide à trouver les valeurs exclues parce qu’un dénominateur factorisé est zéro exactement quand l’un de ses facteurs est zéro.

Dans la fraction $\dfrac{2x + 1}{x^2 - 4x}$, facteur le dénominateur en prenant un facteur commun, donnant $x^2 - 4x = x\,(x - 4)$. Le facteur $x$ est zéro pour $x = 0$, et le facteur $x - 4$ est zéro pour $x = 4$ parce que $4 - 4 = 0$. Les deux facteurs doivent être non nuls en même temps, de sorte que les restrictions de domaine sont
$$
\begin{cases}
x \neq 0 \\
x \neq 4
\end{cases}
$$

::grafico{assi=0 uguale=1 linee="-2.5,0 6.5,0;6.3,0.1 6.5,0 6.3,-0.1;-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08;4,-0.08 4,0.08;5,-0.08 5,0.08;6,-0.08 6,0.08" punti="0,0,vuoto;4,0,vuoto" etichette="-2.12,-0.4,−2;-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;3.95,-0.4,4;4.95,-0.4,5;5.95,-0.4,6;6.45,0.25,x" xmin=-2.8 xmax=6.9 ymin=-0.7 ymax=0.5 titolo="Pour la fraction $\dfrac{2x + 1}{x^2 - 4x}$, les valeurs exclues $x = 0$ et $x = 4$ sont marquées par des cercles ouverts. Tous les autres nombres sont autorisés"}

:::

## Simplification de fractions rationnelles

:::richiamo{titolo="Fractions équivalentes"}
La division du numérateur et du dénominateur d’une fraction par le même nombre non nul donne une fraction équivalente.
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Simplifier une fraction rationnelle"}
Pour simplifier une expression rationnelle, facteurr le numérateur et le dénominateur, indiquer les restrictions de domaine, et diviser le numérateur et le dénominateur par leurs facteurs communs, c’est-à-dire par leur $\operatorname{PGCD}$. Par la propriété équivalente des fractions, la fraction résultante est équivalente à l’original pour toutes les valeurs autorisées de $x$. Par exemple,
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x\,(x + 3)} = \frac{x - 3}{x} ,
\qquad
\begin{cases}
x \neq 0 \\
x \neq -3
\end{cases}
$$
Le facteur commun $x + 3$ est non nul pour toutes les valeurs autorisées, donc la division par $x + 3$ est valide. Avec $x = 1$ la fraction originale est égale à $\dfrac{1 - 9}{1 + 3} = \dfrac{-8}{4} = -2$ et la fraction simplifiée est égale à $\dfrac{1 - 3}{1} = -2$.
:::

:::attenzione
Déterminer les restrictions de domaine à partir de la fraction originale avant de simplifier. La fraction $\dfrac{x - 3}{x}$ est définie même pour $x = -3$, mais la fraction $\dfrac{x^2 - 9}{x^2 + 3x}$ avec $x = -3$ devient $\dfrac{0}{0}$, ce qui n’est pas défini. Par conséquent, la condition $x \neq -3$ reste inchangée après simplification.
:::

:::attenzione
Seul *Facteurs* commun au numérateur et au dénominateur peut être annulé, jamais les termes individuels en une somme. La fraction $\dfrac{x + 3}{x + 5}$ diffère de $\dfrac{3}{5}$. Pour $x = 1$, la fraction est égale à $\dfrac{4}{6} = \dfrac{2}{3}$, ce qui diffère de $\dfrac{3}{5}$.
:::

## Opérations sur les fractions rationnelles

:::teorema{#somma-frazioni-algebriche titolo="Somme et différence de fractions rationnelles"}
Deux expressions rationnelles sont ajoutées ou soustraites comme des fractions numériques. Le dénominateur commun est le $\operatorname{PPCM}$ des dénominateurs. Multiplier chaque numérateur par le quotient du dénominateur commun et son propre dénominateur. Pour les chiffres, nous avons
$$
\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6} .
$$
Avec les variables, pour $x \neq 1$ et $x \neq -1$, le dénominateur commun de $\dfrac{1}{x - 1}$ et $\dfrac{2}{x + 1}$ est $(x - 1)(x + 1)$, donc
$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2\,(x - 1)}{(x - 1)(x + 1)} \\[6pt]
&= \frac{x + 1 + 2x - 2}{(x - 1)(x + 1)} \\[6pt]
&= \frac{3x - 1}{(x - 1)(x + 1)} .
\end{aligned}
$$
Pour $x = 2$ la somme originale est $1 + \dfrac{2}{3} = \dfrac{5}{3}$ et le résultat est $\dfrac{6 - 1}{1 \cdot 3} = \dfrac{5}{3}$.
:::

:::teorema{#prodotto-quoziente-frazioni-algebriche titolo="Produit et quotient de fractions rationnelles"}
Le produit de deux expressions rationnelles a le produit de leurs numérateurs comme son numérateur et le produit de leurs dénominateurs comme son dénominateur. Pour diviser, multipliez la première fraction par la **réciproque** de la seconde, la fraction avec son numérateur et son dénominateur échangés. Avant de multiplier, tout noter et annuler les facteurs communs. Par exemple, avec $x \neq -2$ et $x \neq 1$,
$$
\begin{aligned}
\frac{x^2 - 1}{x + 2} \cdot \frac{3x + 6}{x - 1} &= \frac{(x + 1)(x - 1)}{x + 2} \cdot \frac{3\,(x + 2)}{x - 1} \\[6pt]
&= 3\,(x + 1) .
\end{aligned}
$$
En division, le numérateur de la deuxième fraction devient aussi un dénominateur, de sorte que le numérateur doit être non nul aussi. Dans le quotient
$$
\frac{x}{x + 3} : \frac{x^2}{x^2 - 9}
$$
le dénominateur $x^2 - 9 = (x + 3)(x - 3)$ donne les conditions $x \neq -3$ et $x \neq 3$, et le numérateur $x^2$ de la deuxième fraction donne la condition $x \neq 0$. Les restrictions de domaine sont donc
$$
\begin{cases}
x \neq -3 \\
x \neq 3 \\
x \neq 0
\end{cases}
$$
et le quotient est égal
$$
\frac{x}{x + 3} \cdot \frac{(x + 3)(x - 3)}{x^2} = \frac{x - 3}{x} .
$$
Pour $x = 1$, le quotient original est $\dfrac{1}{4} : \left(-\dfrac{1}{8}\right) = \dfrac{1}{4} \cdot (-8) = -2$ et le résultat est $\dfrac{1 - 3}{1} = -2$.
:::
