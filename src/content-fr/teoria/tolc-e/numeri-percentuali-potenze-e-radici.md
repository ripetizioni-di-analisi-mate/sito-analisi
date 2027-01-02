---
titolo: "Nombres, pourcentages, puissances et racines"
sommario: "Calculer avec des entiers, des rationnels et des réels. Utiliser les fractions, les proportions, les pourcentages et la valeur absolue et appliquer les propriétés des puissances et des racines."
---

## Entiers, rationnels et réels

:::definizione{#insiemi-numerici titolo="Ensembles de nombres"}
Nous utilisons **entiers naturels** pour le comptage. Ils sont $0, 1, 2, 3, \dots$ et forment le jeu $\mathbb{N}$. Ajout de leurs contraires $-1, -2, -3, \dots$ donne le **entiers**, indiqué par $\mathbb{Z}$. Un solde de compte de $-150$ euros est un entier mais n’est pas un nombre naturel.

Un **nombre rationnel** peut être écrit en fraction $\dfrac{a}{b}$, où $a$ et $b$ sont des entiers et $b$ est non nul (en symboles, $b \neq 0$). L’ensemble de nombres rationnels est indiqué par $\mathbb{Q}$. Chaque entier est rationnel parce que $5 = \dfrac{5}{1}$.

Les **nombres réels**, désignés par $\mathbb{R}$, sont tous des nombres avec une expansion décimale finie ou infinie. Un nombre réel qui n’est pas rationnel est **irrationnel**. On peut citer par exemple $\sqrt{2} = 1{,}41421\dots$, le nombre positif dont le carré est $2$ et $\pi = 3{,}14159\dots$, le rapport de la circonférence d’un cercle à son diamètre.

Chaque ensemble contient le précédent. Le symbole $\subset$ signifie « est un sous-ensemble de », donc nous écrivons
$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}.
$$
Cette classification vous aide à décider à quel ensemble de résultats appartient le résultat. Par exemple, $\dfrac{12}{4} = 3$ est un nombre naturel même s’il est écrit en fraction, alors que $\dfrac{12}{5} = 2{,}4$ est rationnel mais n’est pas un entier.
:::

:::definizione{#numeri-decimali titolo="Écriture décimale d’un nombre"}
La division du numérateur par le dénominateur donne l’expansion décimale d’une fraction. Il y a deux possibilités.

- La division se termine, donnant un **écriture décimale finie** comme $\dfrac{3}{8} = 0{,}375$.
- La division continue et un groupe de chiffres, appelé **période**, se répète indéfiniment. Cela donne un **écriture décimale périodique** comme $\dfrac{1}{3} = 0{,}333\dots$, écrit $0{,}\overline{3}$ avec une barre au-dessus du bloc répétitif.

Les nombres rationnels sont précisément ceux qui ont terminé ou répété les expansions décimales. Un nombre irrationnel a infiniment de nombres décimales qui ne se règlent jamais dans un motif répétitif. Une expression comme $\sqrt{2} \approx 1{,}41$ ne donne donc qu’une approximation. Le symbole $\approx$ signifie « approximativement égal à ».
:::

:::teorema{#frazione-generatrice titolo="Passer d’une écriture décimale à une fraction"}
Pour écrire une décimale de fin en fraction, utilisez une puissance de $10$ comme dénominateur, avec autant de zéros qu’il y a de décimales. Réduire ensuite la fraction.
$$
0{,}125 = \frac{125}{1000} = \frac{1}{8}.
$$
Pour une décimale répétée comme $x = 0{,}\overline{27} = 0{,}272727\dots$, multipliez par $100$ parce que le bloc répétitif contient deux chiffres. Soustraire le numéro original pour annuler les chiffres après la décimale.
$$
\begin{aligned}
100x &= 27{,}2727\dots\\[6pt]
100x - x &= 27{,}2727\dots - 0{,}2727\dots = 27\\[6pt]
x &= \frac{27}{99} = \frac{3}{11}.
\end{aligned}
$$
:::

:::definizione{#retta-reale titolo="Droite réelle et ordre"}
La **droite réelle** représente chaque nombre réel par un point. Choisir le point correspondant à $0$, une unité de longueur et une direction positive. Un nombre $a$ est **inférieur à** un nombre $b$, écrit $a < b$, lorsque $a$ se trouve à gauche de $b$. Le symbole $\leq$ signifie « inférieur ou égal à ». De même, $b > a$ est lu comme « $b$ est supérieur à $a$ » et $\geq$ signifie « supérieur ou égal à ».

Parmi deux nombres négatifs, celui qui est plus éloigné de zéro est plus petit. Puisque $-0{,}6$ se trouve à gauche de $-0{,}55$, nous avons $-0{,}6 < -0{,}55$.
:::

::grafico{assi=0 uguale=1 linee="-3.6,0 3.7,0;3.45,0.15 3.7,0 3.45,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" punti="-2.5,0,pieno;0.75,0,pieno;2.236,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;-2.57,0.35,a;0.68,0.35,b;2.17,0.35,c" xmin=-3.9 xmax=4 ymin=-0.9 ymax=0.8 titolo="Points $a = -\dfrac{5}{2}$, $b = \dfrac{3}{4}$ et $c = \sqrt{5}$ sur la droite graduée réel. Les nombres augmentent de gauche à droite, donc $a < b < c$"}

## Divisibilité, nombres premiers, PGCD et PPCM

:::definizione{#divisori-e-multipli titolo="Diviseurs, multiples et nombres premiers"}
Un entier $a$ est **divisible** par un entier $b \neq 0$ si le fait de diviser $a$ par $b$ laisse un reste de zéro. Dans ce cas, $b$ est un **diviseur** de $a$ et $a$ est un **multiple** de $b$. Par exemple, $91$ est divisible par $7$ parce que $91 = 7 \cdot 13$.

Un **nombre premier** est un entier naturel strictement supérieur à $1$ dont les seuls diviseurs positifs sont $1$ et lui-même. Les premiers nombres premiers sont $2, 3, 5, 7, 11, 13, 17, 19$. Tout entier naturel composé supérieur à $1$ se décompose de manière unique en produit de nombres premiers, à l’ordre des facteurs près. Cette écriture est appelée sa **décomposition en facteurs premiers**.
$$
60 = 2^2 \cdot 3 \cdot 5, \qquad 72 = 2^3 \cdot 3^2.
$$
:::

:::teorema{#criteri-di-divisibilita titolo="Critères de divisibilité"}
Un nombre naturel est divisible

- par $2$ si son dernier chiffre est pair,
- par $3$ si la somme de ses chiffres est divisible par $3$, et par $9$ si la somme de ses chiffres est divisible par $9$,
- par $5$ si son dernier chiffre est $0$ ou $5$.

Les chiffres de $6291$ s’additionnent à $6 + 2 + 9 + 1 = 18$, qui est divisible par $9$. $6291$ est donc divisible par $9$.

Pour tester si $n$ est premier, il suffit d’essayer les diviseurs premiers dont le carré ne dépasse pas $n$. Dans un produit $n = a \cdot b$ avec $a \leq b$, le facteur le plus petit satisfait $a^2 \leq n$. Pour $n = 101$, nous testons $2$, $3$, $5$ et $7$ parce que $11^2 = 121 > 101$. Aucune de ces divisions ne donne un reste nul. Le nombre $101$ est donc premier.
:::

:::definizione{#mcd-e-mcm titolo="Plus grand commun diviseur et plus petit commun multiple"}
Le **plus grand commun diviseur** de deux ou plusieurs nombres naturels, désignés par $\mathrm{GCD}$, est le plus grand nombre qui les divise tous. Le **plus petit commun multiple**, indiqué par $\mathrm{LCM}$, est le plus petit entier positif qui est un multiple de tous. On lit les deux sur les décompositions en facteurs premiers.

- Le $\mathrm{GCD}$ est le produit des facteurs premiers *commun*, chacun élevé à l’exposant minimal auquel il apparaît.
- Le $\mathrm{LCM}$ est le produit de *tous* les facteurs premiers, communs ou non, chacun élevé à l’exposant maximal auquel il apparaît.

Pour $60 = 2^2 \cdot 3 \cdot 5$ et $72 = 2^3 \cdot 3^2$, les principaux facteurs sont $2$ et $3$, donc
$$
\mathrm{GCD}(60, 72) = 2^2 \cdot 3 = 12, \qquad \mathrm{LCM}(60, 72) = 2^3 \cdot 3^2 \cdot 5 = 360.
$$
Le $\mathrm{GCD}$ réduit une fraction au niveau le plus bas en une seule étape, comme dans $\dfrac{60}{72} = \dfrac{60 \div 12}{72 \div 12} = \dfrac{5}{6}$. Le $\mathrm{LCM}$ des dénominateurs est le dénominateur le moins commun lors de l’ajout de deux fractions. Le $\mathrm{LCM}$ nous indique également combien de temps il faut pour que deux événements se reproduisent à intervalles réguliers pour coïncider à nouveau.
:::

## Fractions et priorités opératoires

:::definizione{#frazioni-equivalenti titolo="Fractions équivalentes et comparaisons"}
Dans une fraction $\dfrac{a}{b}$, le nombre $a$ est **numérateur** et $b$ est **dénominateur**. Le dénominateur nous indique combien de parties égales composent un tout, et le numérateur nous indique combien de ces parties nous prenons. Multiplier ou diviser les deux par le même nombre non nul donne une fraction **équivalentes** représentant le même nombre.
$$
\frac{3}{5} = \frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}.
$$
Une fraction est en termes les plus bas lorsque le $\mathrm{GCD}$ de son numérateur et de son dénominateur est $1$.

Pour les fractions ayant le même dénominateur positif, comparez les numérateurs. Pour comparer $\dfrac{4}{7}$ et $\dfrac{5}{9}$, utilisez le dénominateur commun $63$.
$$
\frac{4}{7} = \frac{36}{63}, \qquad \frac{5}{9} = \frac{35}{63}.
$$
Comme $36 > 35$, nous avons $\dfrac{4}{7} > \dfrac{5}{9}$. La comparaison des expansions décimales donne le même résultat, avec $\dfrac{4}{7} = 0{,}571\dots$ et $\dfrac{5}{9} = 0{,}555\dots$.
:::

:::teorema{#operazioni-frazioni titolo="Opérations sur les fractions"}
- **Addition et soustraction.** Écrire les deux fractions avec un dénominateur commun et ajouter ou soustraire les numérateurs.
- **Multiplication.** Multipliez les numérateurs ensemble et les dénominateurs ensemble.
- **Division.** Échanger le numérateur et le dénominateur d’une fraction non nulle pour obtenir sa réciproque. La division par une fraction équivaut à la multiplication par sa réciproque.

$$
\begin{aligned}
\frac{3}{4} + \frac{1}{6} &= \frac{9}{12} + \frac{2}{12} = \frac{11}{12}\\[6pt]
\frac{4}{9} \cdot \frac{3}{8} &= \frac{12}{72} = \frac{1}{6}\\[6pt]
\frac{2}{3} \div \frac{4}{5} &= \frac{2}{3} \cdot \frac{5}{4} = \frac{10}{12} = \frac{5}{6}
\end{aligned}
$$
En somme, le dénominateur commun $12$ est le $\mathrm{LCM}$ de $4$ et $6$. Pour voir pourquoi la règle de division fonctionne, rappelez-vous que diviser $\dfrac{2}{3}$ par $\dfrac{4}{5}$ signifie trouver un nombre qui, lorsqu’il est multiplié par $\dfrac{4}{5}$, donne $\dfrac{2}{3}$. Notre quotient répond à cette exigence parce que $\dfrac{5}{6} \cdot \dfrac{4}{5} = \dfrac{20}{30} = \dfrac{2}{3}$.

Multiplier pour trouver une fraction d’une quantité. Par exemple, $\dfrac{3}{8}$ de $240$ euros est de $\dfrac{3}{8} \cdot 240 = 90$ euros.
:::

:::teorema{#ordine-delle-operazioni titolo="Priorités opératoires"}
Commencez par toutes les opérations entre parenthèses. Évaluer d’abord les puissances, puis la multiplication et la division de gauche à droite, puis l’addition et la soustraction de gauche à droite.
$$
\begin{aligned}
1 - \frac{2}{3} \cdot \left(\frac{1}{4} + \frac{1}{2}\right) &= 1 - \frac{2}{3} \cdot \frac{3}{4}\\[6pt]
&= 1 - \frac{1}{2}\\[6pt]
&= \frac{1}{2}
\end{aligned}
$$
Calculer le produit $\dfrac{2}{3} \cdot \dfrac{3}{4}$ avant de soustraire parce que la multiplication a priorité. Effectuer la soustraction $1 - \dfrac{2}{3}$ donnerait d’abord une valeur différente, $\dfrac{1}{3} \cdot \dfrac{3}{4} = \dfrac{1}{4}$.
:::

## Proportions et pourcentages

:::definizione{#rapporti-e-proporzioni titolo="Rapports et proportions"}
Le **rapport** de deux nombres $a$ et $b$, où $b \neq 0$, est le quotient $\dfrac{a}{b}$, a également écrit $a : b$. Si une entreprise emploie des employés de bureau $12$ et des travailleurs de production $30$, le rapport entre les employés de bureau et les travailleurs de production est de $\dfrac{12}{30} = \dfrac{2}{5}$. Il y a des employés de bureau $2$ pour chaque employé de production $5$.

Une **proportion** indique que deux ratios sont égaux, $a : b = c : d$. Nous appelons $a$ et $d$ les extrêmes, et $b$ et $c$ les moyens. Dans toute proportion, le produit des moyens est égal au produit des extrêmes.
$$
\frac{a}{b} = \frac{c}{d} \quad\Longrightarrow\quad a \cdot d = b \cdot c.
$$
La flèche $\Longrightarrow$ signifie « implique ». Le fait de multiplier les deux côtés de la proportion par $b \cdot d$ donne l’égalité sur le droit. Cela nous permet de trouver un terme inconnu. De $x : 12 = 5 : 8$ nous obtenons $8x = 60$, donc $x = \dfrac{15}{2} = 7{,}5$.
:::

:::definizione{#proporzionalita titolo="Proportionnalité directe et inverse"}
Deux quantités sont **directement proportionnels** lorsque leur rapport reste constant. Si l’un double, l’autre double. Le coût des marchandises vendues en poids est directement proportionnel à la quantité achetée. Si $4\,\mathrm{kg}$ coûte $10$ euros, le prix de $1\,\mathrm{kg}$ est de $\dfrac{10}{4} = 2{,}5$ euros, donc $6\,\mathrm{kg}$ coûte $6 \cdot 2{,}5 = 15$ euros.

Deux quantités sont **inversement proportionnels** lorsque leur produit reste constant. Si l’un double, l’autre moitié. Pour les personnes travaillant au même rythme, le temps nécessaire pour terminer un travail est inversement proportionnel au nombre de personnes qui le font. Si les personnes $4$ prennent $9$ heures, le travail nécessite $4 \cdot 9 = 36$ heures-personne, donc $6$ personnes prennent $\dfrac{36}{6} = 6$ heures.

Pour diviser une quantité en proportion de plusieurs nombres, diviser la quantité par leur somme et multiplier le résultat par chaque nombre. Pour diviser $600$ euros en proportion de $1$, $2$ et $3$, d’abord trouver la valeur d’une partie, $\dfrac{600}{1 + 2 + 3} = 100$ euros. Les trois actions sont $100$, $200$ et $300$ euros.
:::

:::definizione{#percentuale titolo="Pourcentage"}
Le symbole $\%$ signifie « pour cent » et représente une fraction avec le dénominateur $100$, comme dans $p\% = \dfrac{p}{100}$. Ainsi, $35\% = \dfrac{35}{100} = 0{,}35$. Les problèmes de pourcentage concernent trois quantités, le total, la partie et le pourcentage, liés par l’équation suivante.
$$
\text{partie} = \frac{p}{100} \cdot \text{total}.
$$
Connaître deux quantités nous permet de trouver le troisième.

- $15\%$ de $240$ est $0{,}15 \cdot 240 = 36$.
- Si $18$ des étudiants de $60$ étudient ailleurs, le pourcentage est $\dfrac{18}{60} = 0{,}30 = 30\%$.
- Si $40\%$ d’un nombre est $26$, le nombre est $\dfrac{26}{0{,}40} = 65$.
:::

:::teorema{#variazioni-percentuali titolo="Augmentations et réductions en pourcentage"}
Augmenter une quantité $Q$ par $p\%$ signifie ajouter à $Q$ une quantité égale à $\dfrac{p}{100}$ de la quantité originale. La valeur finale est
$$
Q + \frac{p}{100}\,Q = Q \cdot \left(1 + \frac{p}{100}\right).
$$
La diminution de $Q$ par $p\%$ donne $Q \cdot \left(1 - \dfrac{p}{100}\right)$. Le nombre par lequel nous multiplions $Q$ est le **coefficient multiplicateur**. Une augmentation de $12\%$ donne un facteur de $1{,}12$, et une réduction de $30\%$ donne un facteur de $0{,}70$.

Une télévision au prix de $450$ euros avec une réduction de $30\%$ coûte $450 \cdot 0{,}70 = 315$ euros. Pour récupérer le prix initial, divisez le prix réduit par le facteur. Un prix de $315$ euros après une réduction de $30\%$ signifie que le prix d’origine était de $\dfrac{315}{0{,}70} = 450$ euros.

Le **taux de variation** d’une valeur initiale à une valeur finale compare la différence entre les deux valeurs avec la valeur initiale.
$$
\frac{\text{valeur finale} - \text{valeur initiale}}{\text{valeur initiale}}.
$$
Lorsque le loyer passe de $500$ à $540$ euros, l’augmentation en pourcentage est de $\dfrac{540 - 500}{500} = \dfrac{40}{500} = 0{,}08 = 8\%$.
:::

:::teorema{#variazioni-successive titolo="Variations successives en pourcentage"}
Pour deux variations successives en pourcentage, la deuxième s’applique à la valeur obtenue après la première. Nous multiplions donc les facteurs de changement. Un prix de $100$ euros qui augmente de $10\%$ puis tombe de $20\%$ devient
$$
100 \cdot 1{,}10 \cdot 0{,}80 = 88 \text{ euro}.
$$
Le facteur global est $1{,}10 \cdot 0{,}80 = 0{,}88$, ce qui correspond à une diminution de $12\%$.
:::

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 110,2 110,3.4 0,3.4;0,0 88,0 88,1.4 0,1.4" etichette="26,4.5,100 euros (prix initial);28,2.5,110 euros (après +10 %);20,0.5,88 euros (après −20 %)" xmin=-5 xmax=120 ymin=-1 ymax=6.5 titolo="Un prix de $100$ euros augmente de $10\%$ puis tombe de $20\%$. La diminution est calculée sur $110$ euros et s’élève à $22$ euros"}

:::attenzione
Les changements successifs en pourcentage ne peuvent pas être simplement ajoutés. Une augmentation de $10\%$ suivie d’une diminution de $10\%$ ne restaure pas la valeur initiale. Un montant de $100$ euros devient $110$ euros puis $110 \cdot 0{,}90 = 99$ euros, puisque le second $10\%$ s’applique à $110$ euros et équivaut à $11$ euros.
:::

## Valeur absolue

:::definizione{#valore-assoluto titolo="Valeur absolue"}
La **valeur absolue** d’un nombre réel $a$, écrit $|a|$, est le nombre lui-même si $a$ est positif ou zéro, et son opposé si $a$ est négatif.
$$
|a| = \begin{cases} a & \text{si } a \geq 0\\ -a & \text{si } a < 0 \end{cases}
$$
Lorsque $a$ est négatif, $-a$ est positif. Par exemple, si $a = -7$, alors $|-7| = -(-7) = 7$. Sur la droite graduée réel, $|a|$ est la distance de $a$ à zéro. Une valeur absolue est donc non négative et égale zéro seulement pour $a = 0$.
:::

:::teorema{#distanza titolo="Distance entre deux points d’une droite"}
La distance entre les points représentant $a$ et $b$ est $|a - b|$, ce qui équivaut également à $|b - a|$. La distance entre $-3$ et $5$ est
$$
|5 - (-3)| = |8| = 8.
$$
Soustraire avant de prendre la valeur absolue. L’expression $|5 - (-3)|$ est égale à $8$, alors que $|5| - |-3|$ est égale à $2$.
:::

::grafico{assi=0 uguale=1 poligoni="-3,-0.07 5,-0.07 5,0.07 -3,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-3,0,pieno;5,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;0.1,0.45,distance 8" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="Le segment de ligne reliant $-3$ et $5$ a une longueur $|5 - (-3)| = 8$"}

:::teorema{#proprieta-valore-assoluto titolo="Propriétés de la valeur absolue"}
Pour tous les nombres réels $a$ et $b$, les identités suivantes sont retenues.
$$
|a \cdot b| = |a| \cdot |b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|} \quad (b \neq 0), \qquad |-a| = |a|.
$$
Pour une somme, nous avons l’inégalité $|a + b| \leq |a| + |b|$. L’égalité est garantie lorsque $a$ et $b$ ont le même signe. Pour $a = 6$ et $b = -2$, nous obtenons $|a + b| = 4$, alors que $|a| + |b| = 8$.

Pour supprimer les barres de valeur absolues d’une expression variable, déterminez d’abord le signe de l’expression à l’intérieur. Si $x < 2$, la différence $x - 2$ est négative, donc $|x - 2| = -(x - 2) = 2 - x$.
:::

## Puissances

:::definizione{#potenze titolo="Puissance d’exposant entier naturel"}
Pour un nombre réel $a$ et un nombre naturel $n \geq 1$, la **puissance** $a^n$ est le produit de facteurs $n$, chacun égal à $a$. Nous appelons $a$ les **base** et $n$ les **exposant**.
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32.
$$
Une puissance de base négative est positive si l’exposant est pair et négative s’il est impair, car le produit de deux facteurs négatifs est positif. Par exemple, $(-3)^2 = 9$ et $(-3)^3 = -27$. Par contre, $-3^2$ indique l’opposé de $3^2$, à savoir $-9$, parce que l’exposant ne s’applique qu’à $3$.
:::

:::teorema{#proprieta-potenze titolo="Propriétés des puissances"}
Les règles suivantes sont valables pour des bases non nulles $a$ et $b$ et des exposants entiers naturels $m$ et $n$. Dans le quotient de puissances ayant la même base, nous supposons que $m$ est plus grand que $n$.

| Opération | Règle | Exemple |
|---|---|---|
| Produit de puissances de même base | $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^4 = 2^7$ |
| Quotient de puissances de même base | $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^6}{5^2} = 5^4$ |
| Puissance d’une puissance | $\left(a^m\right)^n = a^{m \cdot n}$ | $\left(3^2\right)^4 = 3^8$ |
| Produit avec le même exposant | $a^n \cdot b^n = (a \cdot b)^n$ | $2^3 \cdot 5^3 = 10^3$ |
| Quotient de puissances avec le même exposant | $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$ | $\dfrac{6^4}{3^4} = 2^4$ |

La première règle suit par les facteurs de comptage. Le produit $2^3 \cdot 2^4$ se compose de facteurs $3 + 4 = 7$ égaux à $2$. Les règles s’appliquent aux produits et aux quotients. Il n’existe pas de règle analogue pour les sommes de puissances, puisque $2^3 + 2^4 = 8 + 16 = 24$ diffère de $2^7 = 128$.
:::

:::definizione{#esponente-zero-negativo titolo="Exposants nuls et négatifs"}
Pour $a \neq 0$ et un nombre naturel $n$, définir
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}.
$$
Ces définitions préservent la règle du quotient pour tous les exposants entiers. Les lois des exposants tiennent maintenant pour positifs, négatifs et zéro exposants. En effet, $\dfrac{a^3}{a^3}$ est égal à $1$, et la règle donne $a^{3-3} = a^0$. De même, $\dfrac{a^2}{a^5} = \dfrac{1}{a^3}$ et la règle donne $a^{2-5} = a^{-3}$.

Un exposant négatif indique donc une réciproque, comme dans $2^{-3} = \dfrac{1}{8}$ et $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$.
:::

:::definizione{#notazione-scientifica titolo="Notation scientifique"}
Un nombre positif est en **notation scientifique** lorsqu’il a la forme $a \cdot 10^k$ avec $1 \leq a < 10$ et un entier $k$. L’exposant $k$ indique combien de lieux pour déplacer la décimale. Il est positif pour les nombres supérieurs ou égaux à $10$ et négatif pour les nombres inférieurs à $1$.
$$
4\,700\,000 = 4{,}7 \cdot 10^6, \qquad 0{,}00032 = 3{,}2 \cdot 10^{-4}.
$$
Cette notation est utile pour les calculs portant sur des nombres très importants ou très faibles, comme les postes dans un budget gouvernemental. Dans les produits et les quotients, travailler séparément avec les facteurs décimals et les puissances de $10$.
$$
\frac{8{,}4 \cdot 10^9}{2 \cdot 10^4} = \frac{8{,}4}{2} \cdot 10^{9-4} = 4{,}2 \cdot 10^5.
$$
:::

:::teorema{#confronto-potenze titolo="Comparaison de puissances"}
Pour comparer deux puissances, réécrivez-les avec la même base ou le même exposant.

- Pour une base commune supérieure à $1$, la puissance avec le plus grand exposant est plus grande, comme dans $2^{10} < 2^{12}$. Si la base est entre $0$ et $1$, chaque facteur supplémentaire réduit le produit, donc l’ordre s’inverse. Par exemple, $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$ est plus grand que $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$.
- Pour un exposant positif commun et des bases positives, la puissance avec la base plus grande est plus grande, comme dans $7^5 < 8^5$.

Pour comparer $4^{15}$ et $8^{9}$, utilisez la base commune $2$. Nous avons $4^{15} = \left(2^2\right)^{15} = 2^{30}$ et $8^9 = \left(2^3\right)^9 = 2^{27}$, donc $4^{15} > 8^9$. Pour comparer $2^{15}$ et $3^{10}$, utilisez l’exposant commun $5$. Nous avons $2^{15} = \left(2^3\right)^5 = 8^5$ et $3^{10} = \left(3^2\right)^5 = 9^5$, donc $2^{15} < 3^{10}$.
:::

## Racines et puissances à exposants rationnels

:::definizione{#radice titolo="Racine n-ième"}
Soit $a \geq 0$ et soit $n$ un nombre naturel supérieur ou égal à $2$. Le **$n$-ème racine** de $a$, indiqué par $\sqrt[n]{a}$, est le nombre non négatif qui, lorsqu’il est porté à la puissance $n$, donne $a$. Nous appelons $a$ les **radicande** et $n$ les **indice**. Pour $n = 2$, nous omettons l’index et parlons de **racine carrée**. Pour $n = 3$, nous parlons de la racine du cube.
$$
\sqrt{49} = 7 \ \text{ car } \ 7^2 = 49, \qquad \sqrt[3]{8} = 2 \ \text{ car } \ 2^3 = 8.
$$
Bien que $(-7)^2$ soit également $49$, le symbole $\sqrt{49}$ ne représente que la valeur positive $7$.

L’index détermine quels radicandes ont une vraie racine.

- Pour une racine d’indice **pair**, le radicande doit être positif ou nul, car une puissance paire n’est jamais strictement négative. L’expression $\sqrt{-4}$ ne représente pas un nombre réel.
- Pour une racine d’indice **impair**, les radicandes négatifs ont également une racine réelle. Par exemple, $\sqrt[3]{-27} = -3$ parce que $(-3)^3 = -27$.
:::

:::teorema{#radice-di-un-quadrato titolo="Racine carrée d’un carré"}
Pour chaque nombre réel $a$ que nous avons
$$
\sqrt{a^2} = |a|.
$$
Par définition, la racine carrée est non négative, donc pour $a = -5$ nous obtenons $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$. Lorsque des variables sont impliquées, nous pouvons supprimer la valeur absolue une fois que le signe est connu. Si $x \geq 0$, alors $\sqrt{x^2} = x$. Si $x < 0$, alors $\sqrt{x^2} = -x$.
:::

:::teorema{#proprieta-radici titolo="Propriétés des racines"}
Pour $a \geq 0$ et $b \geq 0$ nous avons
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}, \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad (b > 0).
$$
La première règle nous permet de faire **prendre des facteurs carrés parfaits en dehors du radical**.
$$
\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}.
$$
Pour ajouter des radicaux, ajoutez leurs coefficients, tout comme dans $6x + 3x = 9x$. Ainsi, $6\sqrt{2} + 3\sqrt{2} = 9\sqrt{2}$. Si les radicandes diffèrent, prenez d’abord des facteurs carrés parfaits en dehors des radicaux.
$$
\sqrt{12} + \sqrt{75} = \sqrt{4 \cdot 3} + \sqrt{25 \cdot 3} = 2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}.
$$
:::

:::attenzione
En général, la racine carrée d’une somme diffère de la somme des racines carrées. Pour $a = 9$ et $b = 16$, nous avons $\sqrt{9 + 16} = \sqrt{25} = 5$, alors que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::teorema{#razionalizzazione titolo="Rendre le dénominateur rationnel"}
Pour **rationaliser** une fraction, écrivez une fraction équivalente sans radical dans le dénominateur. Multiplier le numérateur et le dénominateur par le même facteur, choisi pour rendre le nouveau dénominateur rationnel.

Si le dénominateur est $\sqrt{a}$, utilisez le facteur $\sqrt{a}$ parce que $\sqrt{a} \cdot \sqrt{a} = a$.
$$
\frac{6}{\sqrt{3}} = \frac{6 \cdot \sqrt{3}}{\sqrt{3} \cdot \sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}.
$$
Si le dénominateur est $\sqrt{a} - \sqrt{b}$, utilisez le facteur $\sqrt{a} + \sqrt{b}$. Le produit d’une différence et la somme correspondante est une différence de carrés, donc $\left(\sqrt{a} - \sqrt{b}\right)\left(\sqrt{a} + \sqrt{b}\right) = a - b$. Pour un dénominateur de $\sqrt{a} + \sqrt{b}$, utilisez $\sqrt{a} - \sqrt{b}$.
$$
\frac{4}{\sqrt{7} - \sqrt{3}} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{\left(\sqrt{7} - \sqrt{3}\right)\left(\sqrt{7} + \sqrt{3}\right)} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{7 - 3} = \sqrt{7} + \sqrt{3}.
$$
:::

:::definizione{#esponente-razionale titolo="Puissance d’exposant rationnel"}
Pour $a > 0$ et une fraction $\dfrac{m}{n}$ avec $n \geq 2$, nous définissons
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m.
$$
Le dénominateur de l’exposant donne l’index de la racine, et le numérateur donne la puissance. En particulier, $a^{\frac{1}{2}} = \sqrt{a}$. Cette définition étend les lois des exposants aux exposants rationnels. Par exemple, $a^{\frac{1}{2}} \cdot a^{\frac{1}{2}} = a^{\frac{1}{2} + \frac{1}{2}} = a$, en accord avec $\sqrt{a} \cdot \sqrt{a} = a$.

Prendre la racine avant de relever le résultat à une puissance maintient les nombres intermédiaires petits.
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad 25^{-\frac{3}{2}} = \frac{1}{25^{\frac{3}{2}}} = \frac{1}{\left(\sqrt{25}\right)^3} = \frac{1}{125}.
$$
:::

:::esempio{titolo="Comparer des radicaux"}
Les nombres positifs ont le même ordre que leurs carrés. Pour comparer $3\sqrt{2}$ et $2\sqrt{5}$, calculer leurs carrés, $\left(3\sqrt{2}\right)^2 = 9 \cdot 2 = 18$ et $\left(2\sqrt{5}\right)^2 = 4 \cdot 5 = 20$. Comme $18 < 20$, nous avons $3\sqrt{2} < 2\sqrt{5}$.
:::

## Méthodes rapides pour les QCM

:::osservazione
La section mathématiques de la TOLC-E vous donne des questions $13$ en $30$ minutes, un peu plus de deux minutes par question en moyenne. Chaque question a cinq options et une seule réponse correcte. Une bonne réponse rapporte $1$ point, une question non répondue gagne $0$ points et une réponse incorrecte coûte $0{,}25$ points.
:::

:::esempio{titolo="Estimer l’ordre de grandeur"}
Le fait d’arrondir les chiffres donne une estimation. Lorsque les options sont très éloignées, l’estimation peut identifier la réponse. Par exemple, $19\%$ de $412$ est proche de $20\%$ de $400$ ou $80$. Parmi les options $7{,}83$, $78{,}28$, $216{,}8$ et $782{,}8$, seule la valeur $78{,}28$ est proche de cette estimation.
:::

:::esempio{titolo="Vérifier les réponses par substitution"}
Lorsqu’une question demande un nombre satisfaisant à une condition, essayez chaque option directement. Pour la question « $24\%$ de quel nombre correspond $60$ ? », vérifiez la réponse $250$ en calculant $0{,}24 \cdot 250 = 60$.
:::

:::esempio{titolo="Vérifier le signe"}
Le signe d’un résultat peut exclure certaines réponses avant de calculer. Une valeur absolue et une racine carrée sont toutes deux non négatives, donc une réponse négative est impossible pour l’un ou l’autre. Une base négative élevée à une puissance impaire donne un résultat négatif. Pour $(-2)^7$, on peut donc écarter les réponses positives.
:::

:::esempio{titolo="Calculer des variations en pourcentage à partir de 100"}
Lorsqu’une question sur les variations successives en pourcentage ne donne pas de valeur initiale, la variation globale en pourcentage est indépendante de cette valeur. En commençant par $100$, la valeur finale est facile à interpréter. Après une augmentation de $50\%$ et une diminution de $50\%$, nous obtenons $100 \cdot 1{,}5 \cdot 0{,}5 = 75$, donc le changement global est une diminution de $25\%$.
:::
