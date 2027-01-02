---
titolo: "Rapports, proportions et pourcentages"
sommario: "Calculer des rapports et des proportions, reconnaître la proportionnalité directe ou inverse et effectuer un partage proportionnel. Résoudre des problèmes de pourcentages, de remises, de hausses, de TVA et de variations successives."
---

## Rapports

:::definizione{#rapporto titolo="Rapport de deux nombres"}
Le **rapport** de deux nombres $a$ et $b$, avec $b \neq 0$, est le quotient $\dfrac{a}{b}$. Il peut également être écrit $a : b$ et lire « $a$ à $b$ ». Le rapport indique combien de fois $a$ contient $b$, ou quelle fraction de $b$ est représentée par $a$. Multiplier ou diviser les deux termes par le même nombre non nul préserve le rapport, donc il peut être exprimé sous une forme la plus simple. Dans un groupe d’hommes $12$ et de femmes $18$, le rapport hommes/femmes est de
$$
\frac{12}{18} = \frac{2}{3},
$$
Il y a donc $2$ hommes pour chaque femme $3$. Le rapport hommes/nombre total de personnes est de $\dfrac{12}{30} = \dfrac{2}{5}$. Les deux ratios diffèrent, de sorte que la réponse dépend de quelles quantités sont comparées.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,2 0,2" linee="0,0 30,0 30,2 0,2 0,0;12,0 12,2" etichette="6,0.8,12 hommes;21,0.8,18 femmes;15,3.2,30 personnes" xmin=-1 xmax=31 ymin=-1 ymax=4.5 titolo="Dans un groupe de personnes de sexe $30$, le rapport hommes/femmes est de $\dfrac{12}{18} = \dfrac{2}{3}$, et le rapport hommes/hommes/nombre total de personnes de sexe $\dfrac{12}{30} = \dfrac{2}{5}$"}

:::

:::esempio{titolo="Échelle d’une carte"}
L’**échelle** d’une carte est le rapport entre la distance sur la carte et la distance correspondante au sol. Sur une carte avec échelle $1 : 25\,000$, chaque centimètre sur la carte représente $25\,000$ centimètres au sol, ou $250$ mètres. Deux points $4$ cm de distance sur la carte sont donc aussi éloignés au sol.
$$
4 \cdot 25\,000\ \text{cm} = 100\,000\ \text{cm} = 1\ \text{km} .
$$
Pour convertir les centimètres en kilomètres, divisez par $100\,000$ parce que $1$ km $= 1000$ m $= 100\,000$ cm.
:::

## Proportions

::::teorema{#proprieta-fondamentale titolo="Égalité des produits en croix"}
Un **pourcentage** indique que deux ratios sont égaux,
$$
a : b = c : d ,
$$
où $a$ et $d$ sont les **extrêmes** et $b$ et $c$ sont les **signifie**. Dans toutes les proportions, le produit des moyens est égal au produit des extrêmes.
$$
a : b = c : d \iff a \cdot d = b \cdot c .
$$
Cette propriété peut être utilisée pour trouver un terme manquant. Dans la proportion $3 : 4 = 15 : x$, nous avons $3 \cdot x = 4 \cdot 15$, donc
$$
x = \frac{4 \cdot 15}{3} = 20 .
$$
Pour trouver une moyenne manquante, multipliez les extrêmes et divisez par l’autre moyenne. Pour trouver un extrême manquant, multipliez les moyens et divisez par l’autre extrême.

:::dimostrazione
La proportion indique que $\dfrac{a}{b} = \dfrac{c}{d}$. Multiplier les deux côtés par $b \cdot d$, qui est non nul, donne $a \cdot d = c \cdot b$. Inversement, si $a \cdot d = b \cdot c$, diviser les deux côtés par $b \cdot d$ donne $\dfrac{a}{b} = \dfrac{c}{d}$.
:::
::::

:::teorema{#proprieta-del-comporre titolo="Propriété d’addition des proportions"}
Si $a : b = c : d$, où $a$ et $c$ sont non nuls, alors
$$
(a + b) : a = (c + d) : c
\qquad\text{et}\qquad
(a + b) : b = (c + d) : d .
$$
L’élargissement des produits de la croix prouve cette propriété. Il aide quand le rapport de deux quantités et leur somme sont connus. Pour diviser $120$ en deux parts $x$ et $y$ avec $x : y = 3 : 5$, écrire $(x + y) : x = (3 + 5) : 3$ ou $120 : x = 8 : 3$. Cela donne $x = \dfrac{120 \cdot 3}{8} = 45$, donc $y = 120 - 45 = 75$. Compter des parties égales donne le même résultat. Diviser $120$ en $3 + 5 = 8$ des parties égales de $15$ chacune. Le partage $x$ obtient des pièces $3$, et $y$ reçoit $5$.
:::

## Proportionnalité directe et inverse

:::definizione{#grandezze-direttamente-proporzionali titolo="Grandeurs directement proportionnelles"}
Deux quantités sont **directement proportionnel** si leur rapport est constant. Doubler l’un double l’autre, et tripler l’un triple l’autre. Si $x$ et $y$ sont directement proportionnels, alors $y = k\,x$ pour une certaine constante $k$, et le graphique de $y$ en fonction de $x$ est une ligne à travers l’origine. On peut citer par exemple le poids des marchandises et leur prix total à un prix fixe par unité, ainsi que la distance et le temps à une vitesse constante. Si $3$ kg de pommes coûtent $7.50$ euros, un kilogramme coûte $2.50$ euros et $5$ kg coûte $12.50$ euros.

::grafico{f="2.5*x+0*sqrt(x)" punti="3,7.5,pieno;5,12.5,pieno" segmenti="3,0,3,7.5;5,0,5,12.5" xmin=-1 xmax=7 ymin=-2 ymax=18 nomi="kg,€" legenda="y = 2.5\,x" titolo="Prix en fonction du poids à $2.50$ euros par kilogramme. Le graphique est une ligne à travers l’origine parce que les deux quantités sont directement proportionnelles"}

:::

:::definizione{#grandezze-inversamente-proporzionali titolo="Grandeurs inversement proportionnelles"}
Deux quantités sont **inversement proportionnelle** si leur produit est constant. Le doublement l’un fait la moitié de l’autre. Si $x$ et $y$ sont inversement proportionnels, alors $x \cdot y = k$ pour une certaine constante $k$, ou $y = \dfrac{k}{x}$, et le graphique est une branche d’une hyperbole. On peut citer par exemple le nombre de travailleurs et le temps nécessaire pour accomplir un travail fixe au même taux par travailleur, ainsi que la vitesse et le temps de déplacement sur une distance fixe. Si les travailleurs $6$ prennent $10$ jours, l’emploi nécessite $6 \cdot 10 = 60$ jours-travailleurs, donc $4$ travailleurs prennent $\dfrac{60}{4} = 15$ jours.

::grafico{f="60/x+0*sqrt(x)" punti="4,15,pieno;6,10,pieno;10,6,pieno" xmin=-2 xmax=18 ymin=-4 ymax=36 nomi="x,y" legenda="y = \dfrac{60}{x}" titolo="Jours de travail $y$ en fonction du nombre de travailleurs $x$ pour un emploi nécessitant $60$ jours-travail. Le produit des deux quantités est constant"}

:::

:::osservazione{#regola-del-tre titolo="Règle de trois"}
Lorsque deux quantités varient proportionnellement, trois valeurs connues déterminent un quatrième à une proportion. Cette méthode est appelée la **règle de trois**.

- Si les quantités sont directement proportionnelles, les valeurs correspondantes ont le même rapport. Si les ordinateurs portables $5$ coûtent $7.50$ euros, alors les ordinateurs portables $12$ coûtent $x$, où $5 : 7.50 = 12 : x$, donnant $x = 18$ euros.
- Si les quantités sont inversement proportionnelles, fixer les produits à l’égal. Si les robinets identiques $4$ remplissent un réservoir en $6$ heures, alors les robinets $3$ le remplissent en $x$ heures, où $4 \cdot 6 = 3 \cdot x$, donnant $x = 8$ heures.

Avant de calculer, décidez quelle relation s’applique en demandant si l’augmentation d’une quantité augmente ou diminue l’autre. Plus de robinets signifient moins de temps, donc le résultat doit être moins de $6$ heures avec plus de robinets et plus avec moins.
:::

## Partage proportionnel

:::definizione{#ripartizione-diretta titolo="Partage directement proportionnel"}
La division d’une quantité $S$ en actions **directement proportionnel** aux numéros $a$, $b$ et $c$ signifie qu’elle se divise en trois actions $x$, $y$ et $z$ de telle sorte que
$$
x : a = y : b = z : c
\qquad\text{et}\qquad
x + y + z = S .
$$
Diviser $S$ par la somme $a + b + c$ pour trouver la valeur d’une partie. Multiplier par chaque nombre pour obtenir $x = \dfrac{S}{a + b + c} \cdot a$ et utiliser la même méthode pour $y$ et $z$. Pour diviser $900$ euros en proportion de $2$, $3$ et $4$, calculer $\dfrac{900}{9} = 100$. Les actions sont de $200$, $300$ et $400$ euros. Pour vérifier, les actions doivent correspondre à $S$.

::grafico{assi=0 uguale=1 poligoni="2,0 5,0 5,2 2,2" linee="0,0 9,0 9,2 0,2 0,0;2,0 2,2;5,0 5,2" etichette="1,0.8,200 €;3.5,0.8,300 €;7,0.8,400 €;1,2.8,2 parties;3.5,2.8,3 parties;7,2.8,4 parts" xmin=-1 xmax=10 ymin=-1 ymax=4 titolo="$900$ euros divisés en proportion directe de $2$, $3$ et $4$, en utilisant neuf parties égales d’une valeur de $100$ euros chacune"}

:::

:::definizione{#ripartizione-inversa titolo="Partage inversement proportionnel"}
La division de $S$ en actions **inversement proportionnelle** à $a$, $b$ et $c$ signifie la diviser en proportion directe des réciproques $\dfrac{1}{a}$, $\dfrac{1}{b}$ et $\dfrac{1}{c}$. Pour éviter de calculer avec des fractions, écrivez les réciproques avec un dénominateur commun et utilisez leurs numérateurs. Pour diviser $600$ euros en proportion inverse de $2$, $3$ et $6$, écrivez les réciproques avec le dénominateur $6$.
$$
\frac{1}{2} = \frac{3}{6},
\qquad
\frac{1}{3} = \frac{2}{6},
\qquad
\frac{1}{6} = \frac{1}{6},
$$
Les actions sont donc directement proportionnelles à $3$, $2$ et $1$. Comme $\dfrac{600}{6} = 100$, les actions sont $300$, $200$ et $100$ euros. Le plus petit des nombres originaux obtient la plus grande part.

::grafico{assi=0 uguale=1 poligoni="6,0 10,0 10,2 6,2" linee="0,0 12,0 12,2 0,2 0,0;6,0 6,2;10,0 10,2" etichette="3,0.8,300 €;8,0.8,200 €;10.3,0.8,100 €;3,2.6,nombre 2;8,2.6,nombre 3;10.5,2.6,nombre 6" xmin=-1 xmax=13 ymin=-1 ymax=4 titolo="$600$ euros divisé en proportion inverse des $2$, $3$ et $6$. Sur les six parties égales d’une valeur de $100$ euros chacune, trois vont à $2$, deux à $3$, et une à $6$"}

:::

## Pourcentages

:::definizione{#percentuale titolo="Pourcentage"}
Un **pourcentage** est un rapport avec le dénominateur $100$. La notation $p\%$ signifie $\dfrac{p}{100}$. Ainsi $p\%$ d’un nombre $N$ est
$$
\frac{p}{100} \cdot N .
$$
Compte tenu de deux des trois quantités $p$, $N$ et de la partie $P = \dfrac{p}{100} \cdot N$, un problème de pourcentage demande le troisième.

- $15\%$ de $80$ est $\dfrac{15}{100} \cdot 80 = 12$.
- $18$ est $p\%$ de $72$, où $p = \dfrac{18}{72} \cdot 100 = 25$, donnant $25\%$.
- $30$ est $12\%$ de $N = \dfrac{30 \cdot 100}{12} = 250$.

Les trois formules proviennent de la proportion $P : N = p : 100$, résolue pour un inconnu différent chaque fois.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,2 0,2" linee="0,0 80,0 80,2 0,2 0,0" etichette="6,3.2,12;40,0.8,80 (100%);6,-1.2,15%" xmin=-5 xmax=85 ymin=-2.5 ymax=4.5 titolo="$15\%$ de $80$ est la partie ombragée, $\dfrac{15}{100} \cdot 80 = 12$"}

:::

:::osservazione{#percentuali-e-frazioni titolo="Pourcentages et fractions"}
La reconnaissance des fractions simples qui correspondent à des pourcentages communs peut raccourcir de nombreux calculs.
$$
50\% = \frac{1}{2},
\qquad
25\% = \frac{1}{4},
\qquad
20\% = \frac{1}{5},
\qquad
10\% = \frac{1}{10},
\qquad
12.5\% = \frac{1}{8},
\qquad
75\% = \frac{3}{4} .
$$
$25\%$ de $360$ est donc $\dfrac{360}{4} = 90$. Pour trouver $10\%$ d’un nombre, déplacez la décimale un endroit à gauche. Pour $1\%$, déplacez-le deux endroits. Par exemple, $10\%$ de $345$ est $34.5$, et $1\%$ est $3.45$. D’autres pourcentages en découlent. Par exemple, $15\%$ est $10\%$ plus la moitié de plus encore.
:::

## Augmentations, remises et TVA

:::teorema{#aumenti-e-sconti titolo="Augmentations et réductions en pourcentage"}
Une augmentation de $p\%$ multiplie une valeur de $1 + \dfrac{p}{100}$. Une réduction de $p\%$ le multiplie par $1 - \dfrac{p}{100}$.
$$
V_{\text{nouveaux}} = V \cdot \left( 1 + \frac{p}{100} \right),
\qquad
V_{\text{après remise}} = V \cdot \left( 1 - \frac{p}{100} \right) .
$$
Augmenter $V$ de $p\%$ signifie ajouter à $V$ le montant $\dfrac{p}{100} \cdot V$. La mise en facteur de $V$ donne la première formule. Pour une remise, soustrayez ce montant. Un prix de $80$ euros augmenté de $15\%$ devient $80 \cdot 1.15 = 92$ euros. Un prix de $45$ euros actualisé par $20\%$ devient $45 \cdot 0.8 = 36$ euros. Le nombre que vous multipliez par, comme $1.15$ ou $0.8$, est le **coefficient multiplicateur**.

::grafico{f="1.2*x+0*sqrt(x);0.8*x+0*sqrt(x)" punti="50,60,pieno;50,40,pieno" segmenti="50,0,50,60" xmin=-10 xmax=90 ymin=-10 ymax=90 nomi="x,y" legenda="y = 1.2\,x;y = 0.8\,x" titolo="Une augmentation de $20\%$ multiplie le prix $x$ de $1.2$. Une réduction de $20\%$ le multiplie par $0.8$. Un prix de $50$ euros devient $60$ euros ou $40$ euros, respectivement"}

:::

:::esempio{titolo="Ajouter la TVA ou retrouver le prix hors taxe"}
La taxe sur la valeur ajoutée (TVA) est un pourcentage ajouté au prix avant impôt, appelé **montant hors taxe**. Au taux de $22\%$, un montant imposable de $150$ euros devient
$$
150 \cdot 1.22 = 183 \text{ euros} .
$$
Le calcul inverse, **calcul du prix hors taxe**, commence par le prix TVA inclus et se divise par le multiplicateur pour trouver le montant imposable. Un prix de $244$ euros TVA incluse a un montant d’imposition de $\dfrac{244}{1.22} = 200$ euros et de la TVA de $44$ euros. La soustraction de $22\%$ du prix final donnerait le mauvais montant d’imposition parce que le taux $22\%$ s’applique au prix avant impôt. Soustraire $22\%$ de $244$ euros donnerait $190.32$ euros, ce qui est incorrect.

::grafico{assi=0 uguale=1 poligoni="200,0 244,0 244,2 200,2" linee="0,0 244,0 244,2 0,2 0,0;200,0 200,2" etichette="100,0.8,montant hors taxe 200;222,3.2,TVA 44;122,-1.2,prix TTC 244" xmin=-10 xmax=254 ymin=-2.5 ymax=4.5 titolo="Un prix de $244$ euros TVA comprise à $22\%$. Le montant d’imposition est de $\dfrac{244}{1.22} = 200$ euros, et la TVA calculée sur ce montant est de $44$ euros"}

:::

## Variations en pourcentage

:::definizione{#variazione-percentuale titolo="Variation en pourcentage"}
Quand une quantité passe de $V_1 > 0$ à $V_2$, sa **variation en pourcentage** est
$$
\frac{V_2 - V_1}{V_1} \cdot 100\% .
$$
Toujours diviser par la valeur *initiale*. Le pourcentage de variation est positif pour une augmentation et négatif pour une diminution. Un abonnement qui passe de $40$ à $46$ euros augmente de $\dfrac{6}{40} \cdot 100\% = 15\%$. Un prix qui tombe de $64$ à $48$ euros diminue de $\dfrac{16}{64} \cdot 100\% = 25\%$.
:::

:::teorema{#variazioni-successive titolo="Variations successives en pourcentage"}
Lorsqu’une valeur subit deux changements successifs en pourcentage, multipliez par les deux multiplicateurs pour trouver la valeur finale.
$$
V_{\text{finale}} = V \cdot \left( 1 \pm \frac{p}{100} \right) \cdot \left( 1 \pm \frac{q}{100} \right) .
$$
La deuxième modification s’applique à la valeur après la première modification, donc multipliez les facteurs. Ajouter les pourcentages utiliserait la mauvaise base. Les remises successives de $10\%$ et $20\%$ donnent le multiplicateur $0.9 \cdot 0.8 = 0.72$, pour une réduction globale de $28\%$ plutôt que de $30\%$. Une population qui croît de $5\%$ pendant deux années consécutives est multipliée par $1.05^{2} = 1.1025$, de sorte que sa croissance globale est de $10.25\%$.
:::

:::attenzione
Une augmentation et une diminution du même pourcentage ne s’annulent *pas*. Un prix de $100$ euros augmenté de $20\%$ devient $120$ euros. Une diminution ultérieure de $20\%$ l’amène à $120 \cdot 0.8 = 96$ euros parce que la seconde $20\%$ s’applique à $120$ au lieu de $100$. Le multiplicateur global est $1.2 \cdot 0.8 = 0.96$, donc le prix final est $4\%$ en dessous du prix d’origine.

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 120,2 120,3.4 0,3.4;0,0 96,0 96,1.4 0,1.4" etichette="50,4.5,100 euros (prix initial);60,2.5,120 euros (après +20 %);48,0.5,96 euros (après −20 %)" xmin=-5 xmax=130 ymin=-1 ymax=6.5 titolo="Un prix de $100$ euros après une augmentation de $20\%$ suivie d’une diminution de $20\%$ est de $100 \cdot 1.2 \cdot 0.8 = 96$ euros"}

:::

:::osservazione{#punti-percentuali titolo="Points de pourcentage"}
Lorsque la quantité qui change est elle-même un pourcentage, tel qu’un taux d’intérêt ou un taux de chômage, la différence de **points de pourcentage** est distinguée de la variation de pourcentage. Si le taux de chômage passe de $8\%$ à $10\%$, la différence est de $2$ points de pourcentage, tandis que le pourcentage de variation est de $\dfrac{10 - 8}{8} \cdot 100\% = 25\%$. Les questions à choix multiples comprennent souvent les deux chiffres comme choix de réponse.
:::

## Raccourcis pour les QCM

:::osservazione{#metodi-rapidi titolo="Calcul mental de pourcentages"}
Lors de tests chronométrés, trois techniques peuvent vous aider à faire de nombreux calculs mentalement.

- **Diviser le pourcentage en baisse** dans des pièces faciles. Pour trouver $15\%$ de $360$, séparez-le en $10\%$ et $5\%$ du même nombre. Ce sont les $36$ et $18$, qui ajoutent à $54$.
- **Changez les numéros.** La valeur de $p\%$ de $q$ équivaut à $q\%$ de $p$ parce que les deux sont égaux à $\dfrac{p \cdot q}{100}$. $16\%$ de $25$ est donc $25\%$ de $16$, ou $4$.
- **Montant estimatif** avant le calcul. La valeur de $19.8\%$ de $4012$ est proche de $20\%$ de $4000$, ou $800$. Habituellement, une seule réponse est proche de l’estimation. Les autres peuvent être désactivés par un facteur de $10$ ou refléter une erreur courante, comme l’application d’une réduction au mauvais montant.

Vérifier si le résultat change dans la direction prévue. Un prix réduit est inférieur au prix initial, un montant d’imposition est inférieur au prix TVA inclus, et plus de travailleurs ont besoin de moins de temps pour faire le même travail.
:::
