---
titolo: "Nombres, fractions et calcul numérique"
sommario: "Calculer avec des entiers, des fractions et des nombres décimaux. Déterminer le PGCD et le PPCM et utiliser les puissances, les racines, la notation scientifique et les arrondis dans des QCM."
---

## Ensembles de nombres

:::definizione{#numeri-naturali-e-interi titolo="Entiers naturels et entiers relatifs"}
Les **entiers naturels** sont les nombres utilisés pour le comptage, à savoir $0, 1, 2, 3, \ldots$, et leur ensemble est indiqué par $\mathbb{N}$. La somme et le produit de deux nombres naturels sont également des nombres naturels, mais leur différence n’a pas besoin d’être. Par exemple, $3 - 5$ n’est pas un nombre naturel. C’est pourquoi nous introduisons le **entiers relatifs** $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$, dont le ensemble est indiqué par $\mathbb{Z}$. Un entier a un signe et une **valeur absolue**, sa norme sans le signe. La valeur absolue de $-7$ est $7$, écrit $|-7| = 7$. Les entiers décrivent les quantités qui peuvent aller dans les deux sens, comme un solde bancaire. Un compte de $120$ euros qui est facturé $150$ euros a un solde de $120 - 150 = -30$ euros.
:::

:::definizione{#numeri-razionali titolo="Nombres rationnels"}
Un **nombre rationnel** est un nombre qui peut être écrit en fraction $\dfrac{a}{b}$, où $a$ et $b$ sont des entiers et $b \neq 0$. L’ensemble de nombres rationnels est indiqué par $\mathbb{Q}$. Chaque entier est rationnel, comme l’illustre $5 = \dfrac{5}{1}$, et chaque nombre avec finiement beaucoup de chiffres après la décimale est rationnel, comme l’illustre $0.75 = \dfrac{75}{100} = \dfrac{3}{4}$. Chaque nombre rationnel occupe un point sur la droite graduée. De deux chiffres, celui qui se trouve plus loin à droite est plus grand.

::grafico{assi=0 uguale=1 curve="1.2*cos(t),1.2*sin(t),0,6.2832;2.4*cos(t),2.4*sin(t),0,6.2832;3.6*cos(t),3.6*sin(t),0,6.2832" etichette="-0.3,0,ℕ;-0.4,1.8,ℤ;-0.4,3,ℚ;0.4,0.3,0;0.7,-0.6,5;-1.9,-0.6,−3;1.5,-2.9,0.75" punti="0.4,0,pieno;0.6,-0.5,pieno;-1.3,-0.9,pieno;1.4,-2.6,pieno" xmin=-4.2 xmax=4.2 ymin=-4 ymax=4 titolo="Les nombres sont imbriqués : $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$"}

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0;3.3,0.1 3.5,0 3.3,-0.1;-3,-0.08 -3,0.08;-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08" punti="-2,0,pieno;-0.5,0,pieno;0.75,0,pieno;2,0,pieno" etichette="-3.12,-0.4,−3;-2.12,-0.4,−2;-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;-0.82,0.25,−0.5;0.5,0.25,0.75" xmin=-3.8 xmax=3.8 ymin=-0.7 ymax=0.6 titolo="Sur la droite graduée, le nombre plus loin à droite est plus grand, donc $-2 < -0.5 < 0.75 < 2$"}

:::

:::attenzione
Parmi deux nombres négatifs, celui avec la valeur absolue plus petite est plus grand. Par exemple, $-2 > -5$ même si $2 < 5$, parce que $-2$ se trouve à droite de $-5$ sur la droite graduée. Une température allant de $-2$ °C à $-5$ °C a donc diminué.
:::

## Opérations, signes et expressions

:::teorema{#regole-dei-segni titolo="Règle des signes"}
Pour le produit ou le quotient de deux entiers non nuls, le signe du résultat dépend uniquement des signes des deux nombres. Un produit avec un facteur zéro est zéro. Zéro divisé par un nombre non nul est zéro, et la division par zéro est non définie.

- Si les deux nombres ont le même signe, le résultat est positif, comme dans $(-3) \cdot (-4) = 12$ et $\dfrac{-12}{-4} = 3$.
- Si les deux nombres ont des signes différents, le résultat est négatif, comme dans $(-3) \cdot 4 = -12$ et $\dfrac{12}{-4} = -3$.

Multiplier par $-1$ amène chaque nombre à sa réflexion à travers zéro. L’opération renvoie deux fois à sa valeur de départ, c’est pourquoi $(-1) \cdot (-1) = 1$ et pourquoi le produit de deux nombres négatifs est positif. Dans un produit de facteurs non nuls, le résultat est négatif s’il y a un nombre impair de facteurs négatifs, donc $(-1) \cdot (-2) \cdot (-3) = -6$. Pour ajouter deux nombres avec des signes différents, soustrayez leurs valeurs absolues. Si les valeurs absolues sont égales, la somme est zéro. Sinon, le résultat a le signe du nombre avec la plus grande valeur absolue, comme dans $-7 + 3 = -4$. Un signe moins devant une expression inverse le signe de chaque terme, donc $10 - (3 - 8) = 10 - 3 + 8 = 15$.

::grafico{assi=0 uguale=1 linee="-8.5,0 3.5,0;3.3,0.15 3.5,0 3.3,-0.15;-8,-0.1 -8,0.1;-7,-0.1 -7,0.1;-6,-0.1 -6,0.1;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" vettori="0,0.9,-7,0.9,−7;-7,1.8,-4,1.8,+3" segmenti="-7,0,-7,1.8;-4,0,-4,1.8" punti="-4,0,pieno" etichette="-7.2,-0.5,−7;-4.2,-0.5,−4;-0.05,-0.5,0" xmin=-9 xmax=4 ymin=-1 ymax=2.4 titolo="La somme $-7 + 3$ sur la droite graduée. Commencez par $0$, déplacez les unités $7$ à gauche puis $3$ à droite pour atteindre $-4$"}
:::

:::teorema{#ordine-operazioni titolo="Priorités opératoires"}
Dans une expression, évaluez d’abord les puissances, puis la multiplication et la division dans l’ordre où ils apparaissent de gauche à droite, et enfin l’addition et la soustraction, aussi de gauche à droite. Lorsque les symboles de regroupement sont imbriqués, travailler du groupe le plus intérieur vers l’extérieur. Dans l’arrangement habituel, les parenthèses sont entre crochets, qui sont des accessoires intérieurs. Cette convention donne à chaque expression une valeur unique. Par exemple,
$$
20 - 4 \cdot 3 = 20 - 12 = 8 ,
$$
considérant que $(20 - 4) \cdot 3 = 48$.
:::

:::esempio{#espressioni-numeriche titolo="Expression contenant des parenthèses, des crochets et des accolades"}
Évaluer une expression avec entre parenthèses et entre crochets :
$$
\begin{aligned}
30 - 2 \cdot [\,4 + 3 \cdot (5 - 7)\,] &= 30 - 2 \cdot [\,4 + 3 \cdot (-2)\,] \\[6pt]
&= 30 - 2 \cdot [\,4 - 6\,] \\[6pt]
&= 30 - 2 \cdot (-2) \\[6pt]
&= 30 + 4 = 34 .
\end{aligned}
$$
Dans l’expression $4 + 3 \cdot (-2)$, la multiplication intervient avant l’ajout, et le produit $-2 \cdot (-2)$ est positif par les règles des signes. Effectuer la soustraction $30 - 2$ donne d’abord le résultat incorrect $28 \cdot (-2) = -56$.
:::

## Divisibilité, PGCD et PPCM

:::definizione{#multipli-e-divisori titolo="Multiples et diviseurs"}
Un nombre naturel $a$ est **divisible** par un nombre naturel $b \neq 0$ si le fait de diviser $a$ par $b$ laisse un reste de zéro. Dans ce cas, $b$ est un **diviseur** de $a$ et $a$ est un **multiples** de $b$. Le nombre $36$ est divisible par $4$ parce que $36 = 4 \cdot 9$. Il n’est pas divisible par $5$ parce que $36 = 5 \cdot 7 + 1$ et le reste est $1$. Les diviseurs de $36$ sont $1, 2, 3, 4, 6, 9, 12, 18, 36$, alors qu’il y a infiniment plusieurs de $4$.
:::

:::teorema{#criteri-divisibilita titolo="Critères de divisibilité"}
Un nombre naturel est divisible

- par $2$ si son dernier chiffre est pair, c’est-à-dire $0$, $2$, $4$, $6$ ou $8$,
- par $3$ si la somme de ses chiffres est divisible par $3$ ;
- par $4$ si le nombre formé par ses deux derniers chiffres est divisible par $4$ ;
- par $5$ si son dernier chiffre est $0$ ou $5$ ;
- par $9$ si la somme de ses chiffres est divisible par $9$ ;
- par $10$, $100$ ou $1000$ si elle se termine dans au moins un, deux ou trois zéros, respectivement ;
- par $11$ si la différence entre la somme des chiffres en positions impaires et la somme des chiffres en positions paires est un multiple de $11$, y compris zéro.

Ces essais permettent de déterminer si une division laisse un reste de zéro sans effectuer la division. Les tests pour $3$ et $9$ fonctionnent parce que $10$, $100$, $1000$,... sont chacun $1$ plus qu’un multiple de $9$. Par conséquent, un nombre et la somme de ses chiffres ont le même reste lorsqu’ils sont divisés par $9$ et le même reste lorsqu’ils sont divisés par $3$. Les chiffres de $5\,742$ s’additionnent à $18$, donc il est divisible par $9$ et $3$. Ses deux derniers chiffres forment $42$, qui n’est pas un multiple de $4$, donc $5\,742$ n’est pas divisible par $4$.
:::

:::definizione{#numeri-primi titolo="Nombres premiers"}
Un nombre naturel supérieur à $1$ est **premier** si ses seuls diviseurs sont $1$ et le nombre lui-même. Sinon, c’est **composé**. Les nombres premiers inférieurs à $50$ sont
$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 .
$$
Pour déterminer si un nombre $n$ est prime, essayez du diviser par chaque nombre primaire dont le carré est au plus $n$. Le test s’arrête là car si $n = a \cdot b$ avec $a \leq b$, alors $a \cdot a \leq n$. Pour $97$, essayez $2$, $3$, $5$ et $7$, puisque $11^2 = 121 > 97$. Aucune de ces divisions ne laisse un reste de zéro, donc $97$ est premier. En revanche, $91$ est composite parce que $91 = 7 \cdot 13$.
:::

:::teorema{#scomposizione titolo="Décomposition en facteurs premiers"}
Chaque nombre naturel supérieur à $1$ peut être écrit exactement d’une manière, jusqu’à l’ordre des facteurs, comme produit de prime. Pour trouver la factorisation, divisez le nombre par le plus petit primaire qui le divise et répétez avec le quotient jusqu’à ce qu’il atteigne $1$. Écrire des facteurs répétés comme des puissances, comme dans $2 \cdot 2 \cdot 2 = 2^3$ :
$$
360 = 2 \cdot 180 = 2^2 \cdot 90 = 2^3 \cdot 45 = 2^3 \cdot 3 \cdot 15 = 2^3 \cdot 3^2 \cdot 5 .
$$
La décomposition en facteurs premiers est utilisée pour trouver le PGCD et le PPCM, réduire les fractions et compter les diviseurs d’un nombre.
:::

:::osservazione{#numero-divisori titolo="Nombre de diviseurs"}
Si un nombre de facteurs comme $p^a \cdot q^b \cdot r^c$, où $p$, $q$ et $r$ sont des premiers, il a des diviseurs $(a + 1) \cdot (b + 1) \cdot (c + 1)$. En effet, chaque diviseur est formé en choisissant le nombre de fois que le facteur $p$ se produit, de zéro à $a$ fois, en donnant des choix $a + 1$, et en faisant de même pour $q$ et $r$. Comme $360 = 2^3 \cdot 3^2 \cdot 5$, les diviseurs de $360$ sont $4 \cdot 3 \cdot 2 = 24$.
:::

:::definizione{#mcd titolo="Plus grand commun diviseur"}
Le **plus grand commun diviseur** (PGCD) de deux ou plusieurs nombres, désignés ici par $\operatorname{PGCD}$, est le plus grand nombre qui les divise tous. Pour le trouver, il faut considérer les nombres en nombres premiers et multiplier les facteurs *fréquent*, chacun élevé à son exposant *plus petit*. Pour $90 = 2 \cdot 3^2 \cdot 5$ et $126 = 2 \cdot 3^2 \cdot 7$, les facteurs communs sont $2$ et $3^2$, donc
$$
\operatorname{PGCD}(90, 126) = 2 \cdot 3^2 = 18 .
$$
Deux numéros dont le PGCD est $1$ sont **premiers entre eux**, comme $8$ et $15$.
:::

:::definizione{#mcm titolo="Plus petit commun multiple"}
Le **plus petit commun multiple** (PPCM) de deux ou plusieurs nombres, désignés ici par $\operatorname{PPCM}$, est le plus petit nombre non nul qui est un multiple de tous. Pour le trouver, multipliez *tous les facteurs principaux qui se produisent dans l’un des nombres*, chacun élevé à son exposant *plus grand*. Pour les mêmes nombres, nous obtenons
$$
\operatorname{PPCM}(90, 126) = 2 \cdot 3^2 \cdot 5 \cdot 7 = 630 .
$$
Pour deux chiffres, la relation $\operatorname{PGCD}(a, b) \cdot \operatorname{PPCM}(a, b) = a \cdot b$ fournit un moyen de vérifier le calcul. Nous avons $18 \cdot 630 = 11\,340$ et aussi $90 \cdot 126 = 11\,340$. Le PPCM des dénominateurs est également le dénominateur commun utilisé pour ajouter des fractions.
:::

:::osservazione{#problemi-mcd-mcm titolo="Problèmes portant sur le PGCD et le PPCM"}
En un mot, la question indique lequel des deux chiffres à trouver.

- Utiliser le **LCM** pour les événements qui se répètent à intervalles réguliers lorsque la question demande combien de temps il faut pour qu’ils coïncident à nouveau. Deux messagers visitent un bureau aujourd’hui. Une visite tous les $6$ jours et l’autre tous les $8$ jours, donc ils reviendront ensemble après $\operatorname{PPCM}(6, 8) = 24$ jours.
- Utiliser le **GCD** lorsque différentes quantités sont divisées en parties égales les plus grandes possibles, sans rien laisser. Deux rubans de mesure $90$ cm et $126$ cm sont découpés en morceaux égaux de longueur $\operatorname{PGCD}(90, 126) = 18$ cm, ce qui donne des morceaux $5 + 7 = 12$ au total.

Le ML est au moins aussi grand que chacun des nombres, et le MCG est au plus aussi grand que chacun. Ce contrôle exclut donc les choix qui confondent les deux.

::grafico{assi=0 uguale=1 linee="0,0 26,0;25.4,0.3 26,0 25.4,-0.3;0,2.5 26,2.5;25.4,2.8 26,2.5 25.4,2.2" punti="0,2.5,pieno;6,2.5,pieno;12,2.5,pieno;18,2.5,pieno;24,2.5,pieno;0,0,pieno;8,0,pieno;16,0,pieno;24,0,pieno" segmenti="24,0,24,2.5;0,0,0,2.5" etichette="-0.3,1.6,0;5.6,1.6,6;11.4,1.6,12;17.4,1.6,18;23.4,1.6,24;-0.3,-0.9,0;7.6,-0.9,8;15.4,-0.9,16;23.4,-0.9,24;-7.5,2.3,tous les 6 jours;-7.5,-0.2,tous les 8 jours" xmin=-8 xmax=27 ymin=-1.6 ymax=3.4 titolo="Les visites des deux messagers coïncident le jour $0$ et le jour $24 = \operatorname{PPCM}(6, 8)$"}

:::

## Fractions

:::definizione{#frazione titolo="Fraction"}
Une **fraction** $\dfrac{a}{b}$, avec $b \neq 0$, indique qu’un tout a été divisé en parties égales de $b$ et que $a$ d’entre eux sont pris. Le nombre $a$ est le numérateur et $b$ le dénominateur. Une fraction est *propre* si $a < b$, auquel cas elle est inférieure à $1$, comme dans $\dfrac{3}{5}$. C’est *impropre* si $a > b$, comme dans $\dfrac{7}{4} = 1 + \dfrac{3}{4}$. C’est une *fraction égale à un entier* si $a$ est un multiple de $b$, comme dans $\dfrac{12}{4} = 3$, auquel cas il représente un entier. Une fraction est également le résultat de la division de $a$ par $b$, donc $\dfrac{3}{4} = 0.75$.
:::

:::teorema{#frazioni-equivalenti titolo="Fractions équivalentes"}
Le fait de multiplier ou de diviser le numérateur et le dénominateur d’une fraction par le même nombre non nul donne une fraction **équivalent**, une avec la même valeur, comme dans $\dfrac{3}{4} = \dfrac{6}{8} = \dfrac{75}{100}$. Cela fonctionne parce que si nous double le nombre de pièces, chaque partie est de moitié plus grande, et nous prenons deux fois plus de pièces pour obtenir la même quantité. La fraction du numérateur et du dénominateur par leur PGCD **Simplifie** ou la réduit aux termes les plus bas. Comme $\operatorname{PGCD}(36, 48) = 12$, nous avons
$$
\frac{36}{48} = \frac{3 \cdot 12}{4 \cdot 12} = \frac{3}{4} .
$$

::grafico{assi=0 uguale=1 poligoni="0,1.6 3,1.6 3,2.6 0,2.6;0,0 3,0 3,1 0,1" linee="0,1.6 4,1.6 4,2.6 0,2.6 0,1.6;1,1.6 1,2.6;2,1.6 2,2.6;3,1.6 3,2.6;0,0 4,0 4,1 0,1 0,0;0.5,0 0.5,1;1,0 1,1;1.5,0 1.5,1;2,0 2,1;2.5,0 2.5,1;3,0 3,1;3.5,0 3.5,1" etichette="4.3,2.0,3 parts sur 4;4.3,0.4,6 parts sur 8" xmin=-0.4 xmax=7 ymin=-0.4 ymax=3 titolo="La même partie du rectangle est $\dfrac{3}{4}$ et aussi $\dfrac{6}{8}$, de sorte que les deux fractions sont équivalentes"}

:::

:::teorema{#confronto-frazioni titolo="Comparaison de fractions"}
Parmi les deux fractions ayant le même dénominateur positif, celle avec le numérateur le plus grand est plus grande. Par exemple, $\dfrac{5}{7} > \dfrac{3}{7}$. Si les dénominateurs diffèrent, écrivez-les d’abord comme dénominateurs positifs, puis utilisez leur PPCM comme dénominateur commun et comparez les numérateurs. Pour comparer $\dfrac{5}{6}$ et $\dfrac{7}{9}$, utiliser le dénominateur $\operatorname{PPCM}(6, 9) = 18$ :
$$
\frac{5}{6} = \frac{15}{18},
\qquad
\frac{7}{9} = \frac{14}{18},
$$
donc $\dfrac{5}{6} > \dfrac{7}{9}$. Pour les dénominateurs positifs, nous pouvons aussi comparer **produits en croix** : $\dfrac{a}{b} > \dfrac{c}{d}$ si et seulement si $a \cdot d > b \cdot c$, comme nous le voyons en multipliant les deux côtés par $b \cdot d$. Dans l’exemple, $5 \cdot 9 = 45$ est plus grand que $6 \cdot 7 = 42$.
:::

:::teorema{#operazioni-frazioni titolo="Opérations sur les fractions"}
- Pour ajouter ou soustraire des fractions, réécrire avec le plus petit dénominateur commun et ajouter ou soustraire les numérateurs, comme dans $\dfrac{3}{4} + \dfrac{5}{6} = \dfrac{9}{12} + \dfrac{10}{12} = \dfrac{19}{12}$.
- Pour multiplier les fractions, multipliez les numérateurs ensemble et les dénominateurs ensemble, annulant d’abord les facteurs communs entre un numérateur et un dénominateur, autant que possible, comme dans $\dfrac{4}{9} \cdot \dfrac{15}{8} = \dfrac{1 \cdot 5}{3 \cdot 2} = \dfrac{5}{6}$.
- Pour diviser les fractions, multipliez la première fraction par la **inverse** de la seconde, obtenue en modifiant son numérateur et son dénominateur. Le quotient de $\dfrac{2}{3}$ divisé par $\dfrac{4}{9}$ est donc $\dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{3}{2}$.

L’addition nécessite un dénominateur commun car seules des parties de même taille peuvent être ajoutées. La multiplication vérifie la règle de division parce que $\dfrac{3}{2} \cdot \dfrac{4}{9} = \dfrac{2}{3}$.
:::

:::attenzione
La somme de deux fractions n’est *pas* trouvée en ajoutant les numérateurs et les dénominateurs séparément. Par exemple, $\dfrac{1}{2} + \dfrac{1}{2} = 1$, alors que l’ajout des numérateurs et des dénominateurs séparément donnerait $\dfrac{2}{4} = \dfrac{1}{2}$.
:::

## Fraction d’un nombre

:::definizione{#frazione-di-un-numero titolo="Fraction d’un nombre"}
La fraction $\dfrac{a}{b}$ d’un nombre $N$ est le produit $\dfrac{a}{b} \cdot N$. Dans la pratique, diviser $N$ par le dénominateur pour obtenir la valeur d’une partie, et multiplier le résultat par le numérateur. Prendre $\dfrac{3}{5}$ de $350$ euros donne
$$
\frac{350}{5} \cdot 3 = 70 \cdot 3 = 210 \text{ euros} .
$$
Une fraction propre d’un nombre positif est plus petite que le nombre, donc dans un quiz nous pouvons exclure des choix plus grands que le nombre original.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1 0,1" linee="0,0 5,0 5,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1" etichette="0.3,0.4,70;1.3,0.4,70;2.3,0.4,70;3.3,0.4,70;4.3,0.4,70;1.2,1.4,210 euros;5.3,0.4,350 euros" xmin=-0.5 xmax=7.5 ymin=-0.4 ymax=2 titolo="Prise de $\dfrac{3}{5}$ de $350$ euros. Diviser l’ensemble en pièces $5$ d’une valeur de $70$ euros chacune et prendre $3$ d’entre eux"}
:::

:::teorema{#problemi-inversi titolo="Retrouver le tout à partir d’une partie"}
Si la partie est connue et que la question demande l’ensemble, inverser le calcul. Diviser la partie donnée par le numérateur pour obtenir la valeur d’une part égale, et multiplier par le dénominateur. Si $\dfrac{3}{8}$ d’un nombre équivaut à $45$, une action vaut $\dfrac{45}{3} = 15$, donc le nombre est
$$
15 \cdot 8 = 120 .
$$
La division de la partie donnée par la fraction donne le même résultat, à savoir $45 \cdot \dfrac{8}{3} = 120$.
:::

:::esempio{#frazione-del-resto titolo="Fractions successives"}
Lorsqu’une fraction s’applique à ce qui reste après une dépense initiale, les deux fractions se réfèrent à des entiers différents, et nous multiplions les fractions restantes. Un employé dépense $\dfrac{1}{4}$ d’une paye sur le loyer et $\dfrac{2}{3}$ du reste sur d’autres dépenses, laissant $400$ euros. Après le loyer, $\dfrac{3}{4}$ de la paye reste, et les autres dépenses congé $\dfrac{1}{3}$ de cela, de sorte que l’employé a
$$
\frac{1}{3} \cdot \frac{3}{4} = \frac{1}{4}
$$
de la paye gauche. Puisque $\dfrac{1}{4}$ de la paye est de $400$ euros, la paye est de $1\,600$ euros. L’ajout de $\dfrac{1}{4} + \dfrac{2}{3} = \dfrac{11}{12}$ donnerait plutôt une fraction restante de $\dfrac{1}{12}$ et une paie de $4\,800$ euros, ce qui est incorrect.
:::

## Nombres décimaux et arrondis

:::definizione{#numeri-decimali titolo="Écritures décimales finies et périodiques"}
En décimale, les chiffres après la décimale représentent les dixièmes, centièmes, millièmes, et ainsi de suite. La division du numérateur d’une fraction par son dénominateur donne une décimale de l’un des deux types.

- Une décimale **fini** a un nombre fini de chiffres après la décimale, comme dans $\dfrac{3}{8} = 0.375$. Cela se produit lorsque les seuls facteurs principaux possibles du dénominateur en termes les plus bas sont $2$ et $5$.
- Une décimale **périodique** a un groupe de chiffres qui se répète indéfiniment, comme dans $\dfrac{1}{3} = 0.333\ldots$, écrit $0.\overline{3}$ ou $\dfrac{7}{6} = 1.1666\ldots = 1.1\overline{6}$.

Pour comparer deux décimales, comparez leurs parties entières et ensuite les chiffres après la décimale un à la fois de la gauche. Par exemple, $0.7 > 0.69$ parce que les dixièmes sont respectivement $7$ et $6$, même si $0.69$ a plus de chiffres.
:::

:::teorema{#frazione-generatrice titolo="Écrire un nombre à développement décimal périodique sous forme de fraction"}
Dans une décimale répétée, le groupe de chiffres qui répète est la **période**, et les chiffres entre le point décimal et le bloc forment la partie non répétitive. Dans $1.1\overline{6}$, le bloc répétitif est $6$ et la partie non répétitive est $1$. Chaque décimale répétée équivaut à une fraction. Cette **fraction équivalente** se trouve comme suit.

- Pour le numérateur, écrivez les chiffres sans la décimale à la fin du premier bloc répétitif, puis soustrayez le nombre formé par les chiffres qui précèdent ce bloc.
- Pour le dénominateur, écrivez un $9$ pour chaque chiffre dans le bloc répétitif, suivi d’un $0$ pour chaque chiffre dans la partie non répétitive.

$$
0.\overline{45} = \frac{45}{99} = \frac{5}{11},
\qquad
2.1\overline{6} = \frac{216 - 21}{90} = \frac{195}{90} = \frac{13}{6} .
$$
La règle tient parce que si $x = 0.\overline{45}$, alors $100\,x = 45.\overline{45}$. La soustraction de $x$ annule les chiffres décimaux, donc $99\,x = 45$.
:::

:::osservazione{#arrotondamento titolo="Arrondi et troncature"}
Pour **arrondir** un nombre à un endroit donné, regardez le chiffre suivant. Si c’est $0$, $1$, $2$, $3$ ou $4$, le dernier chiffre retenu reste le même. Si c’est $5$, $6$, $7$, $8$ ou $9$, augmentez le dernier chiffre retenu de $1$. Supprimer les chiffres restants. arrondi au dixième le plus proche, $3.47$ devient $3.5$ parce que son centième chiffre est $7$. Arrondi au centième le plus proche, $12.834$ devient $12.83$. **Troncature** tombe les chiffres restants sans changer le dernier chiffre retenu, donc $3.47$ tronqué à dixièmes devient $3.4$. L’arrondi donne la valeur la plus proche avec le nombre de décimales demandé.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.25 0,0.25;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.2 5,0.2;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.25 10,0.25" punti="7,0,pieno" segmenti="7,0.6,10,0.6;0,1.2,7,1.2" etichette="-0.6,-0.8,3.40;4.4,-0.8,3.45;9.4,-0.8,3.50;6.5,-0.8,3.47;7.9,0.8,0.03;2.9,1.4,0.07" xmin=-1 xmax=11 ymin=-1.3 ymax=2 titolo="Le numéro $3.47$ est $0.03$ loin de $3.5$ et $0.07$ loin de $3.4$, donc il tourne à $3.5$ au dixième le plus proche"}

:::

## Puissances et notation scientifique

:::definizione{#potenze titolo="Puissance"}
La **puissance** $a^n$, où $n$ est un nombre naturel supérieur à $1$, est le produit de facteurs $n$ égaux à $a$. Le nombre $a$ est la **base** et $n$ est l’exposant. Nous définissons également $a^1 = a$. Par exemple, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ et $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$. D’après la règle des signes, une puissance de base négative est positive si l’exposant est pair et négative s’il est impair. Ainsi, $(-2)^4 = 16$ et $(-2)^3 = -8$. La puissance $10^n$ est écrite comme le chiffre $1$ suivi de zéros $n$, comme dans $10^6 = 1\,000\,000$.
:::

:::teorema{#proprieta-potenze titolo="Propriétés des puissances"}
Pour les $a$ et $b$ non nul et les exposants $m$ et $n$, les identités suivantes sont conservées :
$$
a^m \cdot a^n = a^{m+n},
\qquad
\frac{a^m}{a^n} = a^{m-n},
\qquad
(a^m)^n = a^{m \cdot n},
\qquad
a^n \cdot b^n = (a \cdot b)^n .
$$
Ces propriétés découlent de la définition en comptant les facteurs. Par exemple, $2^3 \cdot 2^2$ est le produit de facteurs $3 + 2 = 5$ égaux à $2$. Ils nous permettent d’évaluer une expression sans étendre les produits en écrivant d’abord les bases comme des puissances du même nombre :
$$
\frac{4^3 \cdot 2^5}{8^3} = \frac{2^6 \cdot 2^5}{2^9} = 2^{6 + 5 - 9} = 2^2 = 4 .
$$
:::

:::definizione{#esponente-negativo titolo="Exposants nuls et négatifs"}
Pour $a \neq 0$ et un nombre naturel $n$, définir
$$
a^0 = 1,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Les deux définitions sont choisies de sorte que la règle du quotient soit valable pour chaque paire d’exposants. Par exemple, $\dfrac{a^3}{a^3} = 1$, et la règle donne $\dfrac{a^3}{a^3} = a^0$, donc $a^0 = 1$. Pour évaluer une puissance avec un exposant négatif, prenez la réciproque de la base, donnant $2^{-3} = \dfrac{1}{8}$ et $\left(\dfrac{3}{5}\right)^{-2} = \left(\dfrac{5}{3}\right)^2 = \dfrac{25}{9}$. Les puissances négatifs de $10$ sont utilisés pour écrire de petits nombres comme $10^{-3} = \dfrac{1}{1000} = 0.001$.

::grafico{f="2^x" punti="-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;3,8,pieno" xmin=-3 xmax=4 ymin=0 ymax=18 etichette="-2.9,2.2,2⁻² = 0.25;-2.9,4.2,2⁻¹ = 0.5;1.6,10.5,2³ = 8" titolo="Le graphique de $2^x$ est toujours au-dessus de l’axe $x$. Nous avons $2^0 = 1$, et $2^{-n} = \dfrac{1}{2^n}$ est positif, mais devient plus petit et plus petit"}
:::

:::attenzione
- Dans l’expression $-3^2$, l’exposant ne s’applique qu’à $3$, donc $-3^2 = -9$, alors que $(-3)^2 = 9$.
- Le puissance d’une somme n’est *pas* la somme des puissances : $(2 + 3)^2 = 25$, alors que $2^2 + 3^2 = 13$.
- La somme de deux puissances avec la même base n’est *pas* trouvée en ajoutant les exposants : $2^3 + 2^3 = 2 \cdot 2^3 = 2^4 = 16$, alors que $2^6 = 64$.
- Un exposant négatif ne rend *pas* le résultat négatif : $2^{-3} = \dfrac{1}{8}$ est positif.
:::

:::definizione{#notazione-scientifica titolo="Notation scientifique"}
Un nombre positif est écrit en **notation scientifique** lorsqu’il a la forme $a \cdot 10^n$, où $1 \leq a < 10$ et $n$ est un entier. Cette notation est utilisée pour écrire et comparer des nombres très grands ou très petits :
$$
45\,000\,000 = 4.5 \cdot 10^7,
\qquad
0.000\,32 = 3.2 \cdot 10^{-4} .
$$
L’exposant donne le nombre de places que le point décimal déplace pour obtenir $a$. Il est positif si le point se déplace à gauche, comme il le fait pour les grands nombres, et négatif s’il se déplace à droite, comme il le fait pour les nombres inférieurs à $1$. Pour les produits et les quotients, travailler séparément avec les coefficients $a$ et les puissances de $10$, puis remettre le résultat sous la forme de $1 \leq a < 10$ :
$$
(3 \cdot 10^5) \cdot (4 \cdot 10^{-2}) = 12 \cdot 10^3 = 1.2 \cdot 10^4 .
$$
:::

:::osservazione{#ordine-di-grandezza titolo="Ordre de grandeur"}
L’**ordre de grandeur** d’un nombre est la puissance de $10$ qui l’approxime. Une fois le nombre écrit comme $a \cdot 10^n$, une convention de manuel commun attribue l’ordre de magnitude $10^n$ si $a < 5$ et $10^{n+1}$ si $a \geq 5$. Par exemple, $2.5 \cdot 10^{-4}$ a un ordre de grandeur $10^{-4}$, tandis que $7.8 \cdot 10^5$ a un ordre de grandeur $10^6$. Certains textes utilisent $\sqrt{10} \approx 3.16$ comme limite au lieu de $5$, de sorte que les deux conventions donnent des résultats différents pour $a$ entre $3.16$ et $5$. L’ordre de grandeur permet d’estimer un résultat et d’éliminer les choix qui diffèrent de celui-ci par un facteur de $10$ ou $100$.
:::

## Racines carrées et cubiques

:::definizione{#radici titolo="Racine carrée et racine cubique"}
La **racine carrée** d’un nombre $a \geq 0$ est le nombre $\sqrt{a} \geq 0$ dont le carré est $a$. Par exemple, $\sqrt{49} = 7$ parce que $7^2 = 49$. Le numéro $a$ sous le signe radical est le radicande. La racine carrée d’un nombre négatif n’est pas définie dans les nombres réels parce que chaque carré est au moins zéro. La **racine cubique** $\sqrt[3]{a}$ est le nombre dont le cube est $a$ et est défini pour chaque $a$. Nous avons $\sqrt[3]{64} = 4$ et $\sqrt[3]{-8} = -2$ parce que $(-2)^3 = -8$. Connaître les carrés $1, 4, 9, \ldots, 196, 225$ des nombres de $1$ à $15$ et les cubes $1, 8, 27, 64, 125, 216, 343, 512, 729, 1000$ des nombres de $1$ à $10$ rend beaucoup de racines faciles à calculer mentalement. Le nombre $\sqrt{2} = 1.4142\ldots$ a infiniment beaucoup de chiffres décimals non répétitifs et n’est donc pas rationnel.
:::

:::teorema{#proprieta-radici titolo="Propriétés des racines"}
Pour $a \geq 0$ et $b > 0$, les identités suivantes sont détenues :
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b},
\qquad
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} .
$$
Ils tiennent parce que les deux membres sont des nombres non négatifs avec le même carré. Utiliser-les pour **simplifier** un radical en prenant des facteurs carrés parfaits en dehors du signe radical :
$$
\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2},
\qquad
\sqrt{0.0009} = \sqrt{\frac{9}{10\,000}} = \frac{3}{100} = 0.03 .
$$
Des radicaux avec le même radicande peuvent être ajoutés en ajoutant leurs coefficients, donc $\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$. Pour enlever un radical du dénominateur, multipliez le numérateur et le dénominateur par ce radical, comme dans $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.
:::

:::attenzione
La racine carrée d’une somme n’est *pas* la somme des racines carrées. Par exemple, $\sqrt{9 + 16} = \sqrt{25} = 5$, alors que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::esempio{#stima-radici titolo="Estimer une racine carrée"}
Si le radican n’est pas un carré parfait, les carrés parfaits à proximité localisent sa racine carrée entre deux entiers consécutifs. Comme $9 < 12 < 16$, nous avons $3 < \sqrt{12} < 4$. Puisque $3.5^2 = 12.25$ est également plus grand que $12$, nous avons $\sqrt{12} < 3.5$. La valeur est $\sqrt{12} \approx 3.46$.

::grafico{f="sqrt(x)" punti="4,2,pieno;9,3,pieno;16,4,pieno;12,3.4641,pieno" segmenti="12,0,12,3.4641;0,3.4641,12,3.4641;9,0,9,3;16,0,16,4" xmin=-2 xmax=18 ymin=-1 ymax=5 titolo="Comme $\sqrt{9} = 3$ et $\sqrt{16} = 4$, la valeur $\sqrt{12} \approx 3.46$ se situe entre $3$ et $4$"}

:::

## Méthodes rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Vérification rapide d’un résultat"}
Les erreurs courantes sont généralement le résultat de choix erronés dans les questions arithmétiques. Quelques vérifications peuvent les identifier sans avoir à effectuer le calcul complet.

- **Estimation** : Tourner les chiffres et calculer mentalement. Par exemple, $\dfrac{4.02 \cdot 59.7}{0.298}$ est environ $\dfrac{4 \cdot 60}{0.3} = 800$, donc nous pouvons exclure les choix qui diffèrent de $800$ par un facteur de $10$.
- **Chiffre des unités** : Le dernier chiffre d’un produit dépend uniquement des derniers chiffres de ses facteurs. Le produit $37 \cdot 48$ se termine en $6$ parce que $7 \cdot 8 = 56$, donc des choix $1\,774$, $1\,776$ et $1\,778$, le bon est $1\,776$.
- **Signe et ordre de grandeur** : Un produit de trois nombres négatifs est négatif, une fraction propre d’un nombre positif est plus petite que ce nombre, le ML n’est pas plus petit que les nombres donnés, et le MCG n’est pas plus grand.

Les tests de divisibilité permettent de vérifier une fois de plus. Le produit $27 \cdot 43$ est un multiple de $9$, donc la somme des chiffres du résultat $1\,161$ doit être aussi bien, et en effet la somme est $9$.
:::

:::osservazione{#frazioni-e-decimali-noti titolo="Fractions usuelles et écritures décimales"}
Certaines fractions apparaissent fréquemment dans les questions à choix multiples. La reconnaissance de leurs équivalents décimaux permet des comparer et des ajouter mentalement :
$$
\frac{1}{2} = 0.5,
\qquad
\frac{1}{4} = 0.25,
\qquad
\frac{1}{5} = 0.2,
\qquad
\frac{1}{8} = 0.125,
\qquad
\frac{1}{3} = 0.\overline{3},
\qquad
\frac{1}{6} = 0.1\overline{6},
\qquad
\frac{1}{9} = 0.\overline{1} .
$$
Pour comparer $\dfrac{5}{8}$ et $\dfrac{2}{3}$, notez que $\dfrac{5}{8} = 0.625$ et $\dfrac{2}{3} = 0.\overline{6}$, donc $\dfrac{2}{3}$ est plus grand.
:::
