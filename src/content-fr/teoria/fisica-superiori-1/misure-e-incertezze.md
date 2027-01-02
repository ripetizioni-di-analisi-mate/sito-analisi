---
titolo: "Mesures, instruments et incertitudes"
sommario: "Lire les graduations d’un instrument, exploiter des mesures répétées et exprimer les résultats sous forme d’intervalles. Appliquer les règles de propagation des incertitudes précisées dans l’énoncé."
---

Le résultat d’une mesure comporte une valeur numérique, une incertitude et une unité. Ainsi, $l=(12.0\pm0.2)\,\mathrm{cm}$ indique une longueur comprise entre $11.8$ et $12.2$ centimètres. Ce chapitre explique comment lire un instrument, évaluer l’incertitude à partir d’une ou de plusieurs lectures et calculer l’incertitude sur une somme, un produit ou un quotient de mesures.

## Instruments et résolution

:::definizione{#strumenti titolo="Étendue de mesure, graduations et lecture"}
Une grandeur est une propriété que l’on exprime à l’aide d’un nombre et d’une unité. Il peut s’agir d’une longueur de $12\,\mathrm{cm}$ (le centimètre a pour symbole $\mathrm{cm}$), d’une masse ou d’une force. La valeur lue sur l’instrument est appelée **lecture**.

De nombreux instruments comportent une échelle graduée, c’est-à-dire une série de petits traits, appelés graduations, dont certains sont numérotés. Un repère mobile, par exemple une aiguille, indique la position sur l’échelle. Un instrument à échelle graduée, comme une règle, est dit analogique. On appelle aussi cadran la partie sur laquelle figure l’échelle. Un instrument qui affiche des chiffres sur un écran est dit numérique.

- L’**étendue de mesure** correspond à l’ensemble des valeurs que l’instrument peut mesurer. Si l’échelle commence à zéro, on indique la plus grande valeur mesurable. Une règle graduée de $0$ à $30\,\mathrm{cm}$ a ainsi une étendue de mesure de $30\,\mathrm{cm}$.
- La valeur d’une **division**, aussi appelée pas de l’échelle, est l’écart entre deux graduations consécutives.
- La **Résolution** est la plus petite variation de la grandeur que l’instrument permet de distinguer. Sur une échelle analogique, elle correspond généralement à une division.

Un dynamomètre sert à mesurer les forces, dont l’unité est le newton (symbole $\mathrm N$). Sur l’échelle d’un dynamomètre, huit intervalles égaux séparent les graduations $2\,\mathrm N$ et $6\,\mathrm N$. Chaque intervalle vaut donc
$$
\frac{6\,\mathrm N-2\,\mathrm N}{8}=\frac{4\,\mathrm N}{8}=0.5\,\mathrm N.
$$
La division et, par conséquent, la résolution valent $0.5\,\mathrm N$. On compte les intervalles entre les graduations. Il y a un intervalle de moins que de graduations. Ainsi, neuf graduations délimitent huit intervalles.
:::

:::osservazione{#criterio-lettura titolo="Résolution et incertitude attribuée"}
L’aiguille se situe généralement entre deux graduations. Comme on estime sa position à l’œil, la lecture est approximative. L’**incertitude** d’une mesure indique jusqu’où se situe au plus la valeur de la quantité de la lecture. La partie due à l’instrument est appelée **incertitude instrumentale**, ou incertitude de lecture.

La résolution est une propriété de l’instrument. L’incertitude instrumentale dépend également de la règle choisie pour l’expérience ; l’ensemble de ces règles est appelé le **Protocole**. Trois règles sont les plus courantes.

- **Une demi-division**, la règle habituelle à l’école pour les échelles analogiques. Sur l’échelle de la figure, qui a des divisions de $0.5\,\mathrm N$, l’incertitude est $\dfrac{0.5\,\mathrm N}{2}=0.25\,\mathrm N$.
- **Une division complète.** Sur la même échelle, l’incertitude est $0.5\,\mathrm N$.
- **La valeur indiquée par le constructeur** dans les instructions de l’instrument. Elle comprend également les causes d’incertitude autres que la lecture de l’échelle.

Pour un instrument numérique, la résolution est une unité du dernier chiffre de l’écran. Un chronomètre qui montre le centième de seconde (le deuxième a le symbole $\mathrm s$) change sa lecture en étapes de $0.01\,\mathrm s$, donc sa résolution est $0.01\,\mathrm s$. La distance entre la valeur de lecture et la valeur de référence est un élément d’information différent. Si le constructeur déclare une incertitude de $0.03\,\mathrm s$, l’incertitude de la lecture est de $0.03\,\mathrm s$.

Les calculs utilisent la règle énoncée pour l’expérience.
:::

::grafico{assi=0 xmin=1.6 xmax=6.4 ymin=-0.8 ymax=1.1 linee="2,0 6,0;2,-0.12 2,0.12;2.5,-0.08 2.5,0.08;3,-0.12 3,0.12;3.5,-0.08 3.5,0.08;4,-0.12 4,0.12;4.5,-0.08 4.5,0.08;5,-0.12 5,0.12;5.5,-0.08 5.5,0.08;6,-0.12 6,0.12" etichette="2,0.35,2 N;4,0.35,4 N;6,0.35,6 N;2.25,-0.31,0.5 N" titolo="Huit intervalles égaux séparent 2 N et 6 N"}

:::esempio{titolo="Lecture sans déplacement du zéro"}
La longueur d’un segment est la différence entre les positions de ses paramètres sur la règle, donc elle est mesurée à partir de n’importe quelle marque. Si le point de départ est à la marque $1.2\,\mathrm{cm}$ et le point d’arrêt à la marque $5.8\,\mathrm{cm}$, la longueur est
$$
5.8\,\mathrm{cm}-1.2\,\mathrm{cm}=4.6\,\mathrm{cm}.
$$
Supposons maintenant que le zéro de la règle soit déplacé : chaque position lue dépasse la vraie par le même montant, par exemple $0.1\,\mathrm{cm}$. Un décalage qui est le même pour toutes les lectures est appelé un **décaissé**. Les positions réelles des deux paramètres sont alors $1.1$ et $5.7\,\mathrm{cm}$, et leur différence est toujours $5.7-1.1=4.6\,\mathrm{cm}$. Le décalage est le même dans les deux lectures, donc il annule dans la différence. Cela se maintient lorsque les deux paramètres sont lus sur la même règle, gardés entre les deux lectures.
:::

:::esempio{#scelta-strumento titolo="Choisir un instrument avant de lire"}
On mesure une force qui devrait être comprise entre $8$ et $12\,\mathrm N$, avec une incertitude de lecture au plus $0.25\,\mathrm N$. Le protocole attribue une demi-division. Deux compteurs de force sont disponibles.

| Compteur de force | Étendue de mesure | Division | Incertitude (une demi-division) |
| --- | ---: | ---: | ---: |
| Premier | $10\,\mathrm N$ | $0.2\,\mathrm N$ | $0.1\,\mathrm N$ |
| Deuxième | $20\,\mathrm N$ | $0.5\,\mathrm N$ | $0.25\,\mathrm N$ |

Les deux exigences, sur la plage et sur l’incertitude, sont indépendantes. La portée est vérifiée d’abord. Le premier compteur de force mesure jusqu’à $10\,\mathrm N$, de sorte que les forces entre $10$ et $12\,\mathrm N$ sont hors de son échelle, même si son incertitude est la plus petite. La deuxième mesure jusqu’à $20\,\mathrm N$ et couvre toutes les valeurs entre $8$ et $12\,\mathrm N$, comme le montre la figure.

L’incertitude est alors comparée à la limite requise. Le deuxième compteur de force a une incertitude de $0.25\,\mathrm N$, égale à la limite, de sorte que l’exigence est satisfaite. L’instrument approprié est le **deuxième**.

::grafico{assi=0 xmin=-1 xmax=23 ymin=-0.7 ymax=3.2 linee="8,2.5 12,2.5;0,1.5 10,1.5;0,.5 20,.5" punti="8,2.5,pieno;12,2.5,pieno;10,1.5,pieno;20,.5,pieno" etichette="10,2.95,Valeurs attendues de 8 à 12 N;5,1.95,Échelle 1 jusqu’à 10 N;10,.95,Échelle 2 jusqu’à 20 N" titolo="Seule la deuxième échelle couvre l’intervalle entier de 8 à 12 N"}
:::

## Mesures répétées

:::definizione{#ripetute titolo="Moyenne et demi-étendue"}
Lorsque la même quantité est mesurée plusieurs fois avec le même instrument de la même manière, les lectures diffèrent généralement légèrement. Considérer trois lectures d’une longueur, $9.8$, $10.0$ et $10.2\,\mathrm{cm}$.

La **moyenne arithmétique** est la somme des lectures divisée par leur nombre :
$$
\frac{9.8+10.0+10.2}{3}\,\mathrm{cm}=\frac{30.0}{3}\,\mathrm{cm}=10.0\,\mathrm{cm}.
$$
Le **demi-fourchette** est la moitié de la différence entre la plus grande lecture et la plus petite :
$$
\frac{10.2-9.8}{2}\,\mathrm{cm}=\frac{0.4}{2}\,\mathrm{cm}=0.2\,\mathrm{cm}.
$$
La moyenne est prise comme résultat de la série. La demi-échelle est utilisée comme incertitude ; seules les deux lectures extrêmes entrent dans son calcul.

En lettres, les lectures $n$ sont écrites $x_1,x_2,\ldots,x_n$ : l’index, le numéro écrit ci-dessous, indique la place de la lecture dans la série. La moyenne est écrite $\bar x$, lire « x bar ». Les plus grandes et les plus petites lectures sont écrites $x_{\max}$ et $x_{\min}$, et la moitié de la gamme $s$ :
$$
\bar x=\frac{x_1+\cdots+x_n}{n},\qquad s=\frac{x_{\max}-x_{\min}}2.
$$
:::

:::esempio{titolo="La moyenne et le milieu des extrêmes"}
Les valeurs d’une longueur sont $8$, $8$ et $14\,\mathrm{cm}$. La moyenne est
$$
\frac{8+8+14}{3}\,\mathrm{cm}=\frac{30}{3}\,\mathrm{cm}=10\,\mathrm{cm}.
$$
La valeur **Moyenne** des extrêmes est la valeur à mi-chemin entre la plus petite lecture et la plus grande :
$$
\frac{8+14}{2}\,\mathrm{cm}=11\,\mathrm{cm}.
$$
En moyenne, la lecture $8$ apparaît deux fois et la lecture $14$ une fois. La moyenne est donc plus proche de $8$ que le point médian. La demi-intervalle est $\dfrac{14-8}{2}\,\mathrm{cm}=3\,\mathrm{cm}$.

Un **intervalle** est l’ensemble de toutes les valeurs entre deux nombres, appelés ses paramètres. La notation $[7;13]$ représente les valeurs de $7$ à $13$, les paramètres inclus. La valeur au milieu de l’intervalle est son centre, et la moitié de sa largeur est son **rayon**. L’intervalle avec le centre, la moyenne, $10\,\mathrm{cm}$, et le rayon de la demi-intervalle, $3\,\mathrm{cm}$, est
$$
[10-3;\,10+3]\,\mathrm{cm}=[7;13]\,\mathrm{cm}
$$
et la lecture $14\,\mathrm{cm}$ est à l’extérieur. Cela se produit lorsque les lectures sont asymétriques à propos de la moyenne. L’intervalle contenant toutes les lectures est celui entre les deux extrêmes, $[8;14]\,\mathrm{cm}$. La figure marque le milieu des extrêmes.
:::

::grafico{assi=0 xmin=6.5 xmax=15 ymin=-0.8 ymax=2 linee="8,0 14,0" punti="8,0,pieno;10,0,pieno;11,0,pieno;14,0,pieno" etichette="8,0.34,8 deux fois;10,-0.34,moyenne 10;11,0.60,milieu 11;14,0.34,14" titolo="Moyenne et point médian des extrêmes en centimètres"}

:::osservazione{#dispersione-strumentale titolo="Lorsque les relevés coïncident"}
Si toutes les lectures d’une série sont égales, la plus grande et la plus petite coïncident et la demi-intervalle est zéro. La mesure présente encore une incertitude, car l’instrument ne distingue que des changements au moins aussi importants que sa résolution. De nombreux protocoles retiennent donc la **plus grande** de l’incertitude instrumentale et de la demi-étendue. Les deux valeurs sont comparées dans la même unité.

Une série a une demi-intervalle de $0.05\,\mathrm{cm}$ et l’incertitude de lecture est $1\,\mathrm{mm}$. Le symbole $\mathrm{mm}$ représente le millimètre et $1\,\mathrm{cm}=10\,\mathrm{mm}$, donc
$$
0.05\,\mathrm{cm}=0.05\cdot10\,\mathrm{mm}=0.5\,\mathrm{mm}.
$$
Comme $0.5\,\mathrm{mm}<1\,\mathrm{mm}$, l’incertitude attribuée est $1\,\mathrm{mm}$. La plus grande de deux valeurs est écrite $\max$ et la plus petite $\min$ : ici $\max(0.5\,\mathrm{mm};\,1\,\mathrm{mm})=1\,\mathrm{mm}$.
:::

:::osservazione{#intervallo-osservato titolo="Décrire les mesures et les encadrer par un intervalle"}
Une série de lectures est résumée de deux façons, selon la question.

- La position moyenne des lectures est donnée par la moyenne, qui utilise toutes les lectures.
- Le plus petit intervalle qui renferme toutes les lectures ne nécessite que les deux lectures extrêmes.

Considérer les lectures $3$, $4$, $5$ et $10\,\mathrm{mm}$. Un intervalle contenant toutes les lectures contient $3$ et $10$, d’où chaque valeur entre $3$ et $10\,\mathrm{mm}$. Le plus petit est $[3;10]\,\mathrm{mm}$, dont le centre et le rayon sont
$$
\frac{3+10}{2}\,\mathrm{mm}=6.5\,\mathrm{mm},\qquad \frac{10-3}{2}\,\mathrm{mm}=3.5\,\mathrm{mm}.
$$
La moyenne de la série est
$$
\frac{3+4+5+10}{4}\,\mathrm{mm}=\frac{22}{4}\,\mathrm{mm}=5.5\,\mathrm{mm}.
$$
Un intervalle centré sur la moyenne contient toutes les lectures une fois qu’elle atteint la plus éloignée. La lecture $10$ est $10-5.5=4.5\,\mathrm{mm}$ de la moyenne et la lecture $3$ est $5.5-3=2.5\,\mathrm{mm}$ de celle-ci, donc un rayon de $4.5\,\mathrm{mm}$ est nécessaire, plus grand que $3.5\,\mathrm{mm}$. Le point médian des extrêmes donne donc l’intervalle le plus étroit.

La **médiane** d’une série avec un nombre impair de lectures est la lecture dans la place centrale, une fois les lectures sont ordonnées de plus petite à plus grande. Les séries A et B du tableau contiennent cinq masses en grammes (le gramme a le symbole $\mathrm g$), déjà en ordre, et ne diffèrent que dans la dernière lecture.

| Lecture | A (g) | B (g) |
| --- | ---: | ---: |
| 1 | 4 | 4 |
| 2 | 4 | 4 |
| 3 | 5 | 5 |
| 4 | 11 | 11 |
| 5 | 16 | 36 |

Les moyens sont
$$
\frac{4+4+5+11+16}{5}\,\mathrm g=\frac{40}{5}\,\mathrm g=8\,\mathrm g,\qquad
\frac{4+4+5+11+36}{5}\,\mathrm g=\frac{60}{5}\,\mathrm g=12\,\mathrm g.
$$
La dernière lecture de B dépasse celle de A par $20\,\mathrm g$. La somme augmente donc de $20\,\mathrm g$ et la moyenne augmente de $\dfrac{20}{5}\,\mathrm g=4\,\mathrm g$. Dans les deux séries, la lecture en troisième place, la lecture centrale, est $5\,\mathrm g$, donc la médiane est $5\,\mathrm g$ pour les deux. Une lecture extrême très différente des autres déplace la moyenne et laisse la médiane inchangée. La figure montre les deux séries.

Les chiffres seuls ne permettent pas de déterminer si la lecture $36\,\mathrm g$ est utilisable. Le choix exige les conditions dans lesquelles il a été obtenu.

::grafico{linee="1,4 2,4 3,5 4,11 5,16;1,4 2,4 3,5 4,11 5,36" xmin=0 xmax=6 ymin=0 ymax=40 punti="3,5,pieno;5,16,pieno;5,36,pieno" nomi="ordre,m (g)" etichette="3.9,6,5 g;5,19,16 g;4.3,36,36 g" titolo="Changer la valeur finale de lecture ordonnée laisse la troisième valeur à 5 g"}
:::

## Présenter un résultat et son intervalle d’incertitude

:::definizione{#intervalli titolo="Valeur centrale et incertitude absolue"}
Le résultat d’une mesure est écrit avec deux nombres et une unité, par exemple $l=(12.0\pm0.2)\,\mathrm{cm}$. Le symbole $\pm$ est libellé comme suit : « plus ou moins ».

- $12.0\,\mathrm{cm}$ est la **Valeur centrale** : la lecture, ou la moyenne de plusieurs lectures.
- $0.2\,\mathrm{cm}$ est l’**incertitude absolue**, également appelé l’erreur absolue : l’incertitude exprimée dans la même unité que la mesure.

La notation correspond à l’intervalle obtenu en soustrayant et en ajoutant l’incertitude :
$$
12.0-0.2=11.8\,\mathrm{cm},\qquad 12.0+0.2=12.2\,\mathrm{cm}.
$$
L’intervalle est symétrique à propos de la valeur centrale. Sa largeur est de $12.2-11.8=0.4\,\mathrm{cm}$, deux fois l’incertitude. L’incertitude absolue est donc le rayon de l’intervalle, et le symbole $\pm$ combine la valeur centrale avec les deux paramètres.

Dans les lettres, le résultat est écrit $x=(x_m\pm\Delta x)$. Le symbole $x_m$ représente la valeur centrale. La lettre grecque $\Delta$ (le delta du capital) écrite avant $x$ forme un seul symbole, $\Delta x$, lire « delta x » : l’incertitude absolue de $x$. Elle satisfait à $\Delta x\geq 0$, où $\geq$ est lue « plus grande que ou plus grande que ». La valeur centrale et l’incertitude ont la même unité.

Pour que l’intervalle soit statistiquement significatif, comme la probabilité que la valeur y tombe, il faut connaître la méthode utilisée pour attribuer l’incertitude.
:::

:::osservazione{#compatibilita titolo="Évaluer la compatibilité par recouvrement des intervalles"}
Deux mesures de la même quantité sont vérifiées pour être concordantes en comparant leurs intervalles. Sous la **règle de chevauchement**, deux mesures sont **compatible** si leurs intervalles ont au moins une valeur en commun.

La mesure A est $(12.0\pm0.2)\,\mathrm{cm}$ et son intervalle est $[11.8;12.2]\,\mathrm{cm}$. La mesure B est $(12.3\pm0.2)\,\mathrm{cm}$ et son intervalle est $[12.1;12.5]\,\mathrm{cm}$. Les valeurs entre $12.1$ et $12.2\,\mathrm{cm}$ appartiennent aux deux intervalles, comme le montre la figure. Les mesures A et B sont donc compatibles.

Les intervalles comprennent leurs paramètres : ils sont des intervalles fermés. Deux intervalles qui touchent un point d’arrêt, comme $[11.8;12.2]$ et $[12.2;12.6]$, ont la valeur $12.2$ en commun. Ces mesures sont également compatibles avec la règle.

Deux mesures compatibles, avec leurs incertitudes, permettent une seule et même valeur de la quantité. L’évaluation de la qualité de la méthode nécessite également des informations sur la lecture et l’étalonnage de l’instrument, son contrôle par rapport aux objets de valeur connue.
:::

::grafico{assi=0 xmin=11.7 xmax=12.6 ymin=-0.3 ymax=1.5 linee="11.8,0.83 12.2,0.83;12.1,0.38 12.5,0.38" punti="11.8,0.83;12.2,0.83;12.1,0.38;12.5,0.38" segmenti="12.1,0.25,12.1,0.95;12.2,0.25,12.2,0.95" etichette="11.94,1.05,mesure A;12.36,0.15,mesure B" titolo="Les intervalles en centimètres se répartissent entre le segment de 12.1 à 12.2"}

:::esempio{#intervallo-tolleranza titolo="Vérification d’une limite d’acceptation"}
Une partie est acceptée si sa longueur est comprise entre $49$ et $53\,\mathrm{mm}$. L’intervalle des valeurs acceptées est appelé l’intervalle **spécification** ou l’intervalle de tolérance. La mesure de la pièce est $(50\pm2)\,\mathrm{mm}$ et son intervalle est $[48;52]\,\mathrm{mm}$.

Une règle est appelée **conservateur** lorsqu’elle considère le cas le moins favorable. Ici, la règle conservatrice traite chaque valeur dans l’intervalle de mesure comme possible.

- Le critère d’évaluation supérieur, $52\,\mathrm{mm}$, est inférieur à $53\,\mathrm{mm}$, donc il est autorisé.
- Le paramètre inférieur de la mesure, $48\,\mathrm{mm}$, est inférieur à $49\,\mathrm{mm}$, donc il est inférieur au seuil.

Les deux intervalles partagent les valeurs de $49$ à $52\,\mathrm{mm}$, de sorte que la mesure est compatible avec la spécification. Pour que la partie puisse la respecter à chaque valeur de l’intervalle de mesure, il faudrait permettre les deux paramètres. Ici, les valeurs entre $48$ et $49\,\mathrm{mm}$ se trouvent à l’extérieur, comme le montre la figure.

Avec la même valeur centrale de $50\,\mathrm{mm}$, la marge est $50-49=1\,\mathrm{mm}$ vers le bas et la marge vers le haut est $53-50=3\,\mathrm{mm}$. La même incertitude est soustraite et ajoutée, donc elle est au plus la plus petite marge :
$$
\Delta_{\max}=\min(1\,\mathrm{mm};\,3\,\mathrm{mm})=1\,\mathrm{mm}.
$$

::grafico{assi=0 xmin=46.8 xmax=54.2 ymin=-0.1 ymax=2.65 linee="49,1.8 53,1.8;48,.7 52,.7" punti="49,1.8,pieno;53,1.8,pieno;48,.7,pieno;52,.7,pieno" segmenti="49,.55,49,1.93;52,.55,52,1.93" etichette="51,2.15,Spécifications de 49 à 53 mm;50,.28,Lecture de 48 à 52 mm" titolo="Une partie de la mesure chevauche la spécification, et son point de départ de 48 mm se trouve à l’extérieur"}
:::

## Incertitude relative et incertitude en pourcentage

:::definizione{#relativa titolo="Comparaison de l’incertitude avec la mesure"}
Une incertitude de $1\,\mathrm g$ est faible pour une masse de $1000\,\mathrm g$ et grande pour une masse de $5\,\mathrm g$. L’**incertitude relative** est le rapport (le quotient) de l’incertitude absolue à la valeur centrale. Il est écrit avec la lettre grecque $\varepsilon$ (epsilon) et est défini pour une valeur centrale positive :
$$
\varepsilon=\frac{\Delta x}{x_m}.
$$
Pour la masse $m=(50\pm1)\,\mathrm g$, ceci donne
$$
\varepsilon=\frac{1\,\mathrm g}{50\,\mathrm g}=0.02.
$$
Le numérateur et le dénominateur sont dans la même unité, de sorte que l’unité annule et le résultat est un nombre sans unité. Un tel nombre s’appelle **sans dimension**. Si les unités diffèrent, elles sont amenées à la même unité avant de se diviser.

Le **Pourcentage d’incertitude** est l’incertitude relative multipliée par cent, $100\,\varepsilon$, avec le symbole $\%$, lire «pour cent». Pour la masse dans l’exemple, c’est $0.02\cdot100=2\%$.

Inversement, l’incertitude absolue est le pourcentage divisé par cent et multiplié par la valeur centrale. Pour une masse de $50\,\mathrm g$ avec une incertitude de $2\%$, cela donne
$$
\Delta m=\frac{2}{100}\cdot50\,\mathrm g=1\,\mathrm g.
$$
:::

:::esempio{titolo="Comparaison des résolutions relatives"}
Deux instruments mesurent les longueurs $(10\pm1)\,\mathrm{mm}$ et $(100\pm1)\,\mathrm{mm}$. L’incertitude absolue est la même et les intervalles, $[9;11]$ et $[99;101]\,\mathrm{mm}$, ont tous deux une largeur de $2\,\mathrm{mm}$. Les incertitudes relatives sont :
$$
\frac{1\,\mathrm{mm}}{10\,\mathrm{mm}}=0.1=10\%,\qquad
\frac{1\,\mathrm{mm}}{100\,\mathrm{mm}}=0.01=1\%.
$$
Parmi deux mesures, plus **précise** est celle avec la plus petite incertitude relative, ici la seconde.

Si la valeur centrale est zéro, la division $\dfrac{\Delta x}{0}$ n’a pas de sens et l’incertitude relative n’est pas définie. La mesure est toujours écrite avec son incertitude absolue, par exemple $(0.0\pm0.1)\,\mathrm{mm}$.
:::

## Propagation de l’incertitude

::::teorema{#propagazione titolo="Estimations majorantes et approximations linéaires"}
Une quantité calculée à partir de quantités mesurées présente également une incertitude. Le calcul à partir des incertitudes des données, également appelées entrées, est appelé **propagation de l’incertitude**.

Les règles qui suivent sont conservatrices. Chaque entrée a un intervalle symétrique, $a=(a_m\pm\Delta a)$ et $b=(b_m\pm\Delta b)$, et est libre de prendre n’importe quelle valeur dans son propre intervalle, quelle que soit la valeur de l’autre. La plus grande distance du résultat par rapport à sa valeur centrale est recherchée.

- **Somme et différence.** L’incertitude absolue de $a+b$ et de $a-b$ est la somme des incertitudes absolues, $\Delta a+\Delta b$. Pour $a=(12.0\pm0.2)\,\mathrm{cm}$ et $b=(5.0\pm0.1)\,\mathrm{cm}$, la somme est $(17.0\pm0.3)\,\mathrm{cm}$ et la différence est $(7.0\pm0.3)\,\mathrm{cm}$.
- **Produit et quotient** de quantités positives avec de faibles incertitudes relatives. L’incertitude relative du résultat est approximativement la somme des incertitudes relatives, $\varepsilon\simeq\varepsilon_a+\varepsilon_b$. Le symbole $\simeq$ est «environ égal à». Si la base d’un rectangle a une incertitude de $2\%$ et la hauteur de $3\%$, la zone a une incertitude d’environ $5\%$.
- **Puissance.** pour $z=x^n$ avec $x>0$, $\varepsilon_z\simeq\lvert n\rvert\,\varepsilon_x$. La notation $\lvert n\rvert$ représente la valeur absolue de $n$ : $n$ sans son signe. Pour la surface d’un carré, qui est le côté relevé à la seconde puissance, $n=2$.

Les règles pour le produit, le quotient et la puissance sont des approximations **premier ordre**, également appelées linéaires, parce qu’elles négligent les produits de deux incertitudes relatives : avec $0.02$ et $0.03$, le terme négligé est $0.02\cdot0.03=0.0006$.

:::dimostrazione
*Somme.* La somme est la plus élevée lorsque les deux entrées se situent au point culminant de leur propre intervalle :
$$
(a_m+\Delta a)+(b_m+\Delta b)=(a_m+b_m)+(\Delta a+\Delta b).
$$
Il est plus petit quand les deux sont au point final inférieur, et équivaut à $(a_m+b_m)-(\Delta a+\Delta b)$. Dans les deux cas, la distance par rapport à la valeur centrale $a_m+b_m$ est $\Delta a+\Delta b$.

*Différence.* La différence est la plus importante lorsque $a$ est à son point culminant et $b$ à son point final inférieur :
$$
(a_m+\Delta a)-(b_m-\Delta b)=(a_m-b_m)+(\Delta a+\Delta b).
$$
Ici aussi, la distance par rapport à la valeur centrale est $\Delta a+\Delta b$.

*Produit.* Selon la définition de $\varepsilon_a=\dfrac{\Delta a}{a_m}$, il s’ensuit que $\Delta a=\varepsilon_a\,a_m$, de sorte que le critère d’évaluation supérieur de $a$ est $a_m+\varepsilon_a a_m=a_m(1+\varepsilon_a)$. De la même façon, le critère d’évaluation supérieur de $b$ est $b_m(1+\varepsilon_b)$. Le produit des deux paramètres supérieurs est
$$
a_m(1+\varepsilon_a)\cdot b_m(1+\varepsilon_b)=a_mb_m\,(1+\varepsilon_a+\varepsilon_b+\varepsilon_a\varepsilon_b).
$$
L’augmentation relative par rapport à la valeur centrale $a_mb_m$ est $\varepsilon_a+\varepsilon_b+\varepsilon_a\varepsilon_b$. L’approximation du premier ordre conserve les deux termes linéaires $\varepsilon_a+\varepsilon_b$ et néglige le produit $\varepsilon_a\varepsilon_b$.

*Quotient.* Le quotient est le plus grand avec le plus grand numérateur et le plus petit dénominateur :
$$
\frac{a_m(1+\varepsilon_a)}{b_m(1-\varepsilon_b)}.
$$
Si $\varepsilon_b$ est petit, la réciproque de $1-\varepsilon_b$ est d’environ $1+\varepsilon_b$. En effet, $(1-\varepsilon_b)(1+\varepsilon_b)=1-\varepsilon_b^2$, qui diffère de $1$ seulement par le terme $\varepsilon_b^2$, négligeable à premier ordre. Le plus grand quotient est donc d’environ $\dfrac{a_m}{b_m}(1+\varepsilon_a)(1+\varepsilon_b)$ et, comme pour le produit, l’augmentation relative est d’environ $\varepsilon_a+\varepsilon_b$.

*Puissance.* Le carré $x^2$ est le produit $x\cdot x$, donc par la règle du produit son incertitude relative est environ $\varepsilon_x+\varepsilon_x=2\varepsilon_x$. Avec des facteurs $n$ égaux, le résultat est $n\,\varepsilon_x$. Pour un exposant négatif, comme dans $x^{-1}=\dfrac1x$, la règle du quotient s’applique, et pour cette raison $\lvert n\rvert$ apparaît dans la formule.
:::
::::

:::esempio{#limiti-esatti titolo="Bornes exactes à partir des intervalles des données"}
Le côté d’un carré est $l=(10\pm1)\,\mathrm{cm}$. La valeur $10\,\mathrm{cm}$ est la valeur **nominal** : la valeur centrale indiquée. Le côté est situé entre $9$ et $11\,\mathrm{cm}$. La zone est le carré du côté et augmente avec lui, de sorte que ses paramètres viennent des paramètres du côté :
$$
9^2=81\,\mathrm{cm}^2,\qquad 11^2=121\,\mathrm{cm}^2.
$$
Le symbole $\mathrm{cm}^2$ représente le centimètre carré, une unité de surface. La valeur nominale de la zone est $10^2=100\,\mathrm{cm}^2$.

L’estimation linéaire utilise la règle de puissance. L’incertitude relative du côté est $\dfrac{1}{10}=10\%$, donc celle de la zone est d’environ $2\cdot10\%=20\%$. L’incertitude absolue de la zone est alors $\dfrac{20}{100}\cdot100\,\mathrm{cm}^2=20\,\mathrm{cm}^2$ et l’intervalle approximatif va de $80$ à $120\,\mathrm{cm}^2$.

Les paramètres exacts dépassent ceux de l’estimation linéaire par $1\,\mathrm{cm}^2$. La différence est le terme quadratique négligé :
$$
(10+1)^2=10^2+2\cdot10\cdot1+1^2=100+20+1.
$$
Le terme $20$ est linéaire et le terme $1$ est quadratique. Lorsqu’une borne supérieure garantie par les intervalles des données est nécessaire, l’exacte, $121\,\mathrm{cm}^2$, est utilisée.
:::

:::attenzione{titolo="Dépendance entre les grandeurs d’entrée"}
La somme des incertitudes absolues tient pour les intrants qui sont chacun libres de s’écarter de leur propre chef. Lorsque la même lecture apparaît deux fois dans une formule, ses deux déviations sont les mêmes. Pour $a=(5.0\pm0.1)\,\mathrm{cm}$, la différence $a-a$ est égale à $0$ quelle que soit la valeur de $a$, de sorte que son incertitude est nulle. La règle de la somme donnerait plutôt $0.1+0.1=0.2\,\mathrm{cm}$, car elle traite deux déviations opposées comme possible. La règle est donc choisie à partir de ce qui est connu au sujet des intrants.

Pour un quotient, l’intervalle du dénominateur doit également rester éloigné de zéro. Avec un dénominateur de $(1\pm1)\,\mathrm{cm}$ l’intervalle s’étend de $0$ à $2\,\mathrm{cm}$ et contient zéro, pour laquelle la division n’a pas de sens.
:::

:::esempio{#rapporto-asimmetrico titolo="Un quotient avec des écarts différents de part et d’autre"}
La **masse volumique** d’un corps est le rapport de sa masse à son volume. Il est écrit avec la lettre grecque $\rho$ (rho) : $\rho=\dfrac mV$. On mesure une masse $m=(50\pm2)\,\mathrm g$ et un volume $V=(10\pm1)\,\mathrm{cm}^3$ où $\mathrm{cm}^3$ est le centimètre cube, une unité de volume. Toutes les combinaisons de valeurs des deux intervalles sont prises comme il est permis. La masse volumique nominale est
$$
\rho=\frac{50\,\mathrm g}{10\,\mathrm{cm}^3}=5\,\mathrm{g/cm^3},
$$
lire «cinq grammes par centimètre cube».

À volume fixe, la masse volumique augmente avec la masse. À masse fixe, il diminue à mesure que le volume augmente, car le volume est dans le dénominateur. La plus petite masse volumique est donc obtenue avec la plus petite masse, $48\,\mathrm g$, et le plus grand volume, $11\,\mathrm{cm}^3$. La plus grande est obtenue avec la paire opposée, $52\,\mathrm g$ et $9\,\mathrm{cm}^3$.
$$
\rho_{\min}=\dfrac{48}{11}\,\mathrm{g/cm^3}\simeq4.36\,\mathrm{g/cm^3},
\qquad
\rho_{\max}=\dfrac{52}{9}\,\mathrm{g/cm^3}\simeq5.78\,\mathrm{g/cm^3}.
$$
L’écart est la différence par rapport à la valeur nominale. En bas, il est $5-4.36=0.64\,\mathrm{g/cm^3}$ et vers le haut $5.78-5=0.78\,\mathrm{g/cm^3}$.

L’estimation linéaire ajoute les incertitudes relatives :
$$
\varepsilon_m=\frac{2}{50}=4\%,\qquad \varepsilon_V=\frac{1}{10}=10\%,\qquad \varepsilon_\rho\simeq4\%+10\%=14\%.
$$
L’écart correspondant est de $\dfrac{14}{100}\cdot5\,\mathrm{g/cm^3}=0.70\,\mathrm{g/cm^3}$, la même sur les deux côtés, et l’intervalle approximatif court de $4.30$ à $5.70\,\mathrm{g/cm^3}$. Cette estimation est rapide à calculer, et son paramètre supérieur est plus petit que le critère exact. Si le résultat doit contenir chaque valeur autorisée par les intervalles des données, la borne supérieure exacte, $5.78\,\mathrm{g/cm^3}$, est conservée.
:::

:::esempio{#ingressi-vincolati titolo="Une contrainte entre les mesures change les extrêmes"}
Un rectangle a des côtés $a$ et $b$ liés par la relation $a+b=10\,\mathrm{cm}$. Une relation qui relie deux quantités est appelée une **contrainte**. De la contrainte il s’ensuit que $b=10-a$. Si $a$ est entre $4$ et $6\,\mathrm{cm}$, il en est de même pour $b$, mais comme l’un des côtés augmente, l’autre rétrécit : pour $a=4$, le résultat est $b=6$, et pour $a=6$, il est $b=4$.

La zone est le produit des côtés. En utilisant les valeurs numériques en centimètres, il est écrit
$$
A=a(10-a)=25-(a-5)^2.
$$
La deuxième égalité est vérifiée en élargissant le carré : $25-(a-5)^2=25-(a^2-10a+25)=10a-a^2$, qui est exactement $a(10-a)$. Le carré $(a-5)^2$ est positif ou zéro, et il est zéro seulement pour $a=5$. La superficie maximale est donc $25\,\mathrm{cm}^2$, atteinte pour $a=b=5\,\mathrm{cm}$. Aux points de départ $a=4$ et $a=6$, la zone est $25-1=24\,\mathrm{cm}^2$, comme le montre la figure.

Deux côtés de $6\,\mathrm{cm}$ auraient une somme de $12\,\mathrm{cm}$, contre la contrainte. Si les deux mesures étaient indépendantes et avaient le même intervalle, la paire $(6;6)$ serait autorisée et donnerait la surface maximale $6\cdot6=36\,\mathrm{cm}^2$. Avant de rechercher les paramètres d’un résultat, on détermine donc quelles combinaisons des données sont physiquement possibles.

::grafico{f="25-(x-5)^2" xmin=4 xmax=6 ymin=23 ymax=26 punti="4,24,pieno;5,25,pieno;6,24,pieno" nomi="a (cm),A (cm²)" titolo="À somme des côtés fixée, la courbe atteint 25 cm² au milieu de l’intervalle"}
:::

## Arrondir sans surestimer la précision

:::osservazione{#cifre titolo="Chiffres utiles dans le résultat"}
**Arrondi** un nombre signifie le remplacer par le nombre le plus proche qui a moins de chiffres. En conséquence, la valeur centrale et l’incertitude sont écrites à la même décimale, car les chiffres de la valeur centrale inférieure à l’incertitude ne contiennent aucune information.

Si l’incertitude finale est $0.2\,\mathrm{cm}$, qui descend à dixièmes, et que le calcul donne la valeur centrale $12.347\,\mathrm{cm}$, la valeur centrale est arrondie au dixième le plus proche. Le nombre $12.347$ se situe entre $12.3$ et $12.4$ et se rapproche de $12.3$. Le résultat est écrit $(12.3\pm0.2)\,\mathrm{cm}$.

Les chiffres supplémentaires sont conservés à travers les étapes intermédiaires, parce que les erreurs d’arrondi intermédiaire s’additionnent ou sont amplifiées dans les calculs ultérieurs.

Lorsque l’incertitude est une contrainte qui doit rester conservatrice, le protocole exige parfois de l’arrondir vers le haut. Une incertitude de $0.23\,\mathrm{cm}$ devient alors $0.3\,\mathrm{cm}$.
:::

:::esempio{titolo="Arrondir au dixième"}
L’arrondi à un dixième signifie garder un seul chiffre après la décimale. Le premier chiffre jeté, celui au centième lieu, est examiné.

- Dans $12.44$ le centième chiffre est quatre. Le nombre est plus proche de $12.4$ que de $12.5$, donc le résultat est $12.4$.
- Dans $12.45$ le centième chiffre est cinq. Le nombre est $0.05$ à mi-chemin entre les deux $12.4$ et $12.5$. Cette affaire est appelée une cravate. Avec la convention qui tourne une égalité vers le haut, le résultat est $12.5$.

Certains protocoles gèrent les liens d’une manière différente, de sorte que la règle utilisée est indiquée avec le résultat.
:::

:::esempio{#arrotondamento-intervallo titolo="Arrondir en conservant la couverture de l’intervalle"}
Une estimation donne pour une longueur l’intervalle de $3.17$ à $3.57\,\mathrm{cm}$. Le centre et le rayon exacts sont
$$
\frac{3.17+3.57}{2}\,\mathrm{cm}=3.37\,\mathrm{cm},\qquad
\frac{3.57-3.17}{2}\,\mathrm{cm}=0.20\,\mathrm{cm}.
$$
Le protocole prévoit une forme symétrique, le rayon $\pm$ central, avec des nombres au dixième près, qui contient l’intervalle entier de l’estimation. Cette propriété s’appelle la couverture.

Le centre arrondi à un dixième est $3.4\,\mathrm{cm}$. Du nouveau centre, les distances jusqu’aux deux paramètres de l’estimation sont calculées :
$$
3.40-3.17=0.23\,\mathrm{cm},\qquad 3.57-3.40=0.17\,\mathrm{cm}.
$$
Pour préserver la couverture, le rayon est au moins le plus grand des deux distances, $0.23\,\mathrm{cm}$. Avec un rayon de $0.2\,\mathrm{cm}$, l’intervalle serait de $[3.2;3.6]\,\mathrm{cm}$ et les valeurs entre $3.17$ et $3.2\,\mathrm{cm}$ seraient à l’extérieur. Le plus petit rayon en dixièmes qui est au moins $0.23\,\mathrm{cm}$ est $0.3\,\mathrm{cm}$, ce qui donne l’intervalle $[3.1;3.7]\,\mathrm{cm}$. Le résultat est écrit $(3.4\pm0.3)\,\mathrm{cm}$.

::grafico{assi=0 xmin=3.02 xmax=3.76 ymin=0 ymax=3.1 linee="3.17,2.3 3.57,2.3;3.2,1.4 3.6,1.4;3.1,.5 3.7,.5" punti="3.17,2.3,pieno;3.57,2.3,pieno;3.2,1.4,pieno;3.6,1.4,pieno;3.1,.5,pieno;3.7,.5,pieno" segmenti="3.17,.35,3.17,2.45" etichette="3.37,2.7,Estimation initiale;3.42,1.79,Rayon de 0,2 cm;3.42,.91,Rayon de 0,3 cm" titolo="Un rayon de 0,2 cm manque le critère initial à 3,17 cm"}
:::

## Erreurs aléatoires et systématiques

:::definizione{#errori titolo="Dispersion et étalonnage"}
**Erreurs aléatoires** change d’une lecture à l’autre, parfois vers le haut et parfois vers le bas. Ils apparaissent comme des différences entre les lectures répétées du même objet : la propagation.

Une erreur systématique ou **contrebalance systématique**, déplace toutes les lectures dans la même direction et se répète sans changement à chaque lecture du même objet. L’**écart** d’une lecture est la différence entre la lecture et la valeur de référence. Un équilibre qui, sur la plage de masse utilisée, montre toujours trop $3\,\mathrm g$ a un décalage systématique positif de $3\,\mathrm g$ : pour une masse de $6\,\mathrm g$, il lit $9\,\mathrm g$, comme le montrent les points A et B dans la figure.

Un **échantillon de référence** est un objet dont la valeur est déjà connue, par exemple une masse $100\,\mathrm g$ garantie par le fabricant. La répétition de la mesure sur le même objet décrit la propagation. Pour identifier un décalage systématique, il faut plutôt comparer avec un échantillon de référence, car toutes les lectures sont déplacées ensemble. Une comparaison avec plusieurs échantillons de référence de valeurs différentes montre si l’offset est constant le long de l’échelle ou si les changements avec la valeur mesurée. La vérification d’un instrument par rapport à des échantillons de référence connus est appelée **étalonnage**.

Sur les instruments analogiques, une déviation fréquente est celle de **Parallaxe**. Le pointeur est légèrement assis devant le plan de l’échelle, ainsi vu du côté il semble déplacé contre les marques. L’écart est réduit en lisant directement l’œil devant le pointeur, le long de la direction perpendiculaire au plan de l’échelle, celui qui est à angle droit.
:::

::grafico{f="x;x+3" xmin=0 xmax=12 ymin=0 ymax=15 nomi="masse de référence (g),lecture (g)" legenda="\text{lecture idéale};\text{lecture avec décalage}" punti="6,6,pieno,A;6,9,pieno,B" titolo="Un décalage de 3 g donne une droite parallèle à la lecture idéale"}

:::esempio{titolo="Mesures proches entre elles mais éloignées de la valeur de référence"}
Sur un échantillon de référence $100\,\mathrm g$, un solde se lit comme suit : $105.0$, $104.9$ et $105.1\,\mathrm g$. La moyenne et la demi-étendue valent
$$
\frac{105.0+104.9+105.1}{3}\,\mathrm g=105.0\,\mathrm g,\qquad
\frac{105.1-104.9}{2}\,\mathrm g=0.1\,\mathrm g.
$$
Les lectures sont rapprochées, de sorte que les erreurs aléatoires sont petites. La moyenne est de $105.0-100=5.0\,\mathrm g$ à l’écart de la valeur de l’échantillon, de sorte que le solde a un décalage systématique d’environ $5\,\mathrm g$.

Avec plus de lectures, la moyenne devient plus stable et le décalage est estimé mieux. Le décalage reste même lorsque l’effet des fluctuations aléatoires est réduit, car il est présent dans chaque lecture. La correction de $5\,\mathrm g$ n’est étendue à d’autres masses qu’après vérification, avec d’autres échantillons de référence, que le décalage est également le même sur leur plage.
:::

:::esempio{#taratura-due-punti titolo="Étalonner la sensibilité et régler le zéro"}
Dans la plage d’essai, la lecture $r$ d’un bilan est liée à la masse $m$ de l’échantillon de référence par la relation $r=am+b$, avec $r$ et $m$ en grammes.

- Le nombre $b$ est le décalage : la lecture pour $m=0$, l’écart du zéro.
- Le nombre $a$ est le **sensibilité** : il indique par combien de grammes la lecture augmente lorsque la masse augmente d’un gramme. Pour un solde sans écarts, $a=1$ et $b=0$.

Le solde indique $52\,\mathrm g$ pour un échantillon $50\,\mathrm g$ et $154\,\mathrm g$ pour un échantillon $150\,\mathrm g$. Les deux conditions sont réunies :
$$
\begin{cases}
52=a\cdot50+b\\
154=a\cdot150+b
\end{cases}
$$
En soustrayant la première égalité de la seconde, on élimine le décalage $b$ et on laisse $154-52=a\,(150-50)$, à partir de qui
$$
a=\frac{154-52}{150-50}=\frac{102}{100}=1.02.
$$
Substituer $a$ à la première égalité donne $b=52-1.02\cdot50=52-51=1\,\mathrm g$.

Pour corriger une lecture, $m$ est obtenu de $r=am+b$ : $b$ est soustrait, puis on divise par $a$. Une lecture de $r=103\,\mathrm g$ correspond donc à
$$
m=\dfrac{r-b}{a}=\dfrac{103-1}{1.02}\,\mathrm g=100\,\mathrm g.
$$
L’écart $r-m=0.02\,m+1$ grandit avec la masse, car $a$ est différent d’un : il est $2\,\mathrm g$ pour $m=50\,\mathrm g$ et $4\,\mathrm g$ pour $m=150\,\mathrm g$. Dans la figure, l’écart est une droite en pente, alors qu’un décalage constant donnerait une droite horizontale. Si l’on soustrait à chaque lecture le $2\,\mathrm g$ observé à $50\,\mathrm g$, on ne corrigera que cet échantillon : pour l’échantillon $150\,\mathrm g$, il donnera $154-2=152\,\mathrm g$.

Un troisième échantillon de référence dans la plage de travail vérifie si la relation reconstituée est adéquate.

::grafico{f=".02*x+1;2" xmin=0 xmax=160 ymin=0 ymax=5 punti="50,2,pieno;150,4,pieno" nomi="m (g),r−m (g)" legenda="\text{écart observé};\text{décalage constant}" titolo="L’écart passe de 2 g à 4 g. Un décalage constant donnerait une droite horizontale"}
:::
