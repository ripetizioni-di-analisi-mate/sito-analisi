---
titolo: "Moyennes, tableaux et graphiques"
sommario: "Dénombrer et résumer des données à l’aide des effectifs, des fréquences, de la moyenne, de la médiane, du mode et des indicateurs de dispersion. Étudier l’effet de l’ajout ou du retrait d’une valeur sur la moyenne. Lire des tableaux à double entrée, des diagrammes en barres, des histogrammes, des diagrammes circulaires et des graphiques en courbes."
---

## Données et fréquences

:::definizione{#dati-e-caratteri titolo="Données et variables"}
Une étude statistique recueille des informations sur un groupe de personnes ou d’objets appelés **population**. La caractéristique observée pour chaque membre est appelée **variable**, et la valeur observée est une **valeur observée**, ou une catégorie de données catégorisées. Une variable est *quantitatif* si ses valeurs sont des nombres, comme l’âge ou la taille du ménage, et *qualitative* si ses valeurs sont des étiquettes, comme la couleur préférée ou le niveau d’instruction. Cette distinction a une conséquence pratique. La moyenne ne peut être calculée que pour une variable quantitative, tandis que le mode peut être trouvé pour l’un ou l’autre type.
:::

:::definizione{#frequenza-assoluta titolo="Effectif"}
Le **effectif** d’une valeur est le nombre de fois qu’il se produit. Les fréquences peuvent être enregistrées dans un tableau, et leur somme est le nombre total d’observations $N$. Dans une enquête sur les ménages $20$, le nombre de personnes dans chaque ménage a été enregistré :

| Taille du ménage | $1$ | $2$ | $3$ | $4$ | $5$ | Total général |
|---|---|---|---|---|---|---|
| Ménages | $6$ | $5$ | $4$ | $3$ | $2$ | $20$ |

La fréquence absolue de la valeur $3$ est $4$, ce qui signifie que les ménages $4$ ont trois membres. Comme un chèque, $6 + 5 + 4 + 3 + 2 = 20$.
:::

:::definizione{#frequenza-relativa titolo="Fréquence relative et pourcentage"}
La **fréquence relative** d’une valeur est le rapport de sa fréquence absolue au $N$ total :
$$
f = \frac{\text{effectif}}{N} .
$$
Multiplier ce rapport par $100$ donne la **fréquence en pourcentage**. Les fréquences relatives nous permettent de comparer des groupes de différentes tailles. Dans le tableau des ménages, la valeur $1$ a la fréquence relative $\dfrac{6}{20} = 0.3$ ou $30\%$. La valeur $2$ a la fréquence relative $\dfrac{5}{20} = 0.25$ ou $25\%$. Les fréquences relatives de toutes les valeurs s’additionnent à $1$, et leurs fréquences en pourcentage s’additionnent à $100\%$.
:::

:::definizione{#frequenze-cumulate titolo="Fréquences cumulées"}
Pour une variable quantitative, la **fréquence cumulée** d’une valeur est la somme des fréquences de cette valeur et de toutes les valeurs plus petites. Il répond à des questions telles que « Combien ont *au plus* ce nombre ? » Pour les ménages, les fréquences cumulatives sont
$$
6, \qquad 6 + 5 = 11, \qquad 11 + 4 = 15, \qquad 15 + 3 = 18, \qquad 18 + 2 = 20 .
$$
Ainsi, $15$ des ménages $20$, ou $75\%$, comptent au plus trois membres. Les autres ménages, $20 - 15 = 5$, ont quatre membres *au moins*.

::grafico{linee="0,0 1,0 1,6 2,6 2,11 3,11 3,15 4,15 4,18 5,18 5,20 6,20" punti="1,6,pieno;2,11,pieno;3,15,pieno;4,18,pieno;5,20,pieno" etichette="1.25,7.6,6;2.25,12.6,11;3.25,16.6,15;4.25,19.6,18;5.25,21.6,20" xmin=0 xmax=7 ymin=0 ymax=23 nomi="x,F" legenda=0 titolo="Fréquence cumulée $F$ pour les ménages $20$ en fonction de la taille du ménage $x$. À chaque taille, la fréquence cumulative augmente de la fréquence de cette taille"}

:::

## Moyenne arithmétique et moyenne pondérée

:::definizione{#media-aritmetica titolo="Moyenne arithmétique"}
La **moyenne arithmétique** des numéros $n$ $x_1, x_2, \ldots, x_n$ est leur somme divisée par $n$ :
$$
\bar{x} = \frac{x_1 + x_2 + \cdots + x_n}{n} .
$$
La moyenne est la valeur que chaque observation aurait si elles avaient toutes la même valeur et leur somme est restée la même. Les scores $6$, $7$, $7$, $8$, $9$ et $5$ s’additionnent à $42$, donc leur moyenne est $\dfrac{42}{6} = 7$. Six scores tous égaux à $7$ ont la même somme, $42$. La moyenne se situe toujours entre les valeurs les plus petites et les plus grandes, ce qui permet de vérifier le résultat.

::grafico{poligoni="0.7,0 0.7,6 1.3,6 1.3,0;1.7,0 1.7,7 2.3,7 2.3,0;2.7,0 2.7,7 3.3,7 3.3,0;3.7,0 3.7,8 4.3,8 4.3,0;4.7,0 4.7,9 5.3,9 5.3,0;5.7,0 5.7,5 6.3,5 6.3,0" segmenti="0.4,7,6.6,7" etichette="6.9,7.5,moyenne 7" xmin=0 xmax=7.6 ymin=0 ymax=10 nomi="i,note" legenda=0 titolo="Les six scores $6$, $7$, $7$, $8$, $9$ et $5$ et leur moyenne $\bar{x} = 7$. Les parties des barres au-dessus de la ligne en tirets équilibrent les déficits au-dessous de lui"}

:::

:::definizione{#media-ponderata titolo="Moyenne pondérée"}
Lorsque les valeurs n’ont pas toutes la même importance, assignez à chaque valeur $x_i$ un **poids** $p_i$ et calculez la **moyenne pondérée**
$$
\bar{x} = \frac{x_1 \cdot p_1 + x_2 \cdot p_2 + \cdots + x_n \cdot p_n}{p_1 + p_2 + \cdots + p_n} .
$$
Diviser par la somme des poids plutôt que par le nombre d’observations. Un étudiant a réussi quatre examens avec des notes de $24$, $28$, $30$ et $26$, d’une valeur de $6$, $9$, $6$ et $9$ crédits, respectivement. La moyenne pondérée par le crédit est
$$
\frac{24 \cdot 6 + 28 \cdot 9 + 30 \cdot 6 + 26 \cdot 9}{6 + 9 + 6 + 9} = \frac{810}{30} = 27 .
$$
La moyenne pondérée peut également être utilisée pour les données d’un tableau de fréquence, auquel cas les fréquences sont les poids.
:::

:::esempio{titolo="Calcul de la moyenne à partir d’un tableau de fréquences"}
Dans le tableau des ménages $20$, multipliez chaque taille de ménage par sa fréquence :
$$
\bar{x} = \frac{1 \cdot 6 + 2 \cdot 5 + 3 \cdot 4 + 4 \cdot 3 + 5 \cdot 2}{20} = \frac{50}{20} = 2.5 .
$$
La taille moyenne du ménage est donc de $2.5$. La moyenne d’une variable qui ne prend que des valeurs entières peut être décimale parce qu’elle décrit le groupe dans son ensemble plutôt qu’un ménage individuel.
:::

:::attenzione{#media-di-gruppi}
La moyenne de deux groupes combinés n’est généralement *pas* la moyenne simple de ces deux groupes. Dans une classe d’étudiants de $20$ la moyenne est de $6$, et dans une autre classe d’étudiants de $30$, la moyenne est de $7$. La moyenne pour tous les élèves de $50$ est la moyenne pondérée avec les poids $20$ et $30$ :
$$
\frac{6 \cdot 20 + 7 \cdot 30}{50} = \frac{330}{50} = 6.6 .
$$
Pour ces deux moyens, leur simple moyenne, $6.5$, ne serait correcte que si les groupes étaient de la même taille. La moyenne globale est plus proche de la moyenne du groupe plus large.
:::

## Médiane et mode

:::definizione{#mediana titolo="Médiane"}
La **médiane** d’un ensemble de données numériques est la valeur médiane lorsque les données sont disposées en ordre croissant.

- Si le nombre d’observations $n$ est impair, la médiane est la valeur dans la position médiane $\dfrac{n + 1}{2}$. Dans l’ordre croissant, les valeurs $3$, $8$, $5$, $12$ et $4$ deviennent $3$, $4$, $5$, $8$ et $12$, de sorte que la médiane est $5$.
- Si $n$ est pair, il y a deux valeurs moyennes, et la médiane est leur moyenne. Dans l’ordre croissant, les valeurs $2$, $9$, $4$ et $7$ deviennent $2$, $4$, $7$ et $9$, de sorte que la médiane est $\dfrac{4 + 7}{2} = 5.5$.

La médiane divise les données en deux, en ce sens qu’au moins la moitié des observations sont inférieures ou égales à celles-ci et au moins la moitié est supérieure ou égale à celles-ci. Dans le tableau des ménages $20$, les observations moyennes sont les dixième et onzième. Les fréquences cumulatives $6$ et $11$ montrent que les deux sont égales à $2$, donc la médiane est $2$.
:::

:::definizione{#moda titolo="Mode"}
Le **mode** est la valeur avec la plus haute fréquence. Une variable qualitative peut aussi avoir un mode. Par exemple, si la réponse la plus courante dans une enquête sur le transport est le bus, le mode est « bus ». Dans la table de ménage, le mode est $1$ parce que $6$ est la fréquence la plus élevée. Un ensemble de données peut avoir plus d’un mode si deux ou plusieurs valeurs sont liées pour la fréquence la plus élevée. Le mode est une valeur de données et est distinct de sa fréquence. Dans l’exemple du ménage, le mode est $1$, tandis que $6$ est le nombre de ménages d’une personne.
:::

:::osservazione{#valori-anomali titolo="Effet d’une valeur aberrante sur la moyenne et la médiane"}
La moyenne dépend de chaque observation, y compris une valeur loin des autres. La médiane dépend seulement de la position médiane des valeurs. Dans un petit bureau, les salaires mensuels sont de $1500$, $1600$, $1700$, $1800$ et $9400$ euros. La moyenne est
$$
\frac{1500 + 1600 + 1700 + 1800 + 9400}{5} = \frac{16\,000}{5} = 3200 \text{ euros},
$$
alors que la médiane est de $1700$ euros. Quatre des cinq salaires sont inférieurs à la moyenne, donc dans ce cas la médiane décrit mieux un salaire typique. En comparaison de la moyenne et de la médiane, un aberrant suffisamment grand tire la moyenne au-dessus de la médiane, et un aberrant suffisamment petit la tire au-dessous.

::grafico{poligoni="0.7,0 0.7,1500 1.3,1500 1.3,0;1.7,0 1.7,1600 2.3,1600 2.3,0;2.7,0 2.7,1700 3.3,1700 3.3,0;3.7,0 3.7,1800 4.3,1800 4.3,0;4.7,0 4.7,9400 5.3,9400 5.3,0" segmenti="0.4,3200,5.6,3200;0.4,1700,5.6,1700" etichette="3,3700,moyenne 3200;3,2200,médiane 1700" xmin=0 xmax=6.2 ymin=0 ymax=9600 nomi="i,€" legenda=0 titolo="Les cinq salaires en euros. La valeur $9400$ augmente la moyenne à $3200$, alors que la médiane reste à $1700$"}

:::

## Évolution de la moyenne

:::teorema{#somma-dei-dati titolo="Somme des valeurs et moyenne"}
Si les valeurs de $n$ ont la moyenne de $\bar{x}$, leur somme est
$$
x_1 + x_2 + \cdots + x_n = n \cdot \bar{x} .
$$
La formule suivante est la multiplication des deux côtés de la définition de la moyenne par $n$. Il s’applique chaque fois qu’une valeur est ajoutée, supprimée ou manquante, car ajouter ou supprimer une valeur change la somme de exactement ce montant. Si les colis $8$ ont un poids moyen de $15$ kg, leur poids total est de $8 \cdot 15 = 120$ kg.
:::

:::esempio{#aggiungere-un-dato titolo="Ajout ou retrait d’une valeur"}
Dix observations ont une moyenne de $20$, donc leur somme est de $10 \cdot 20 = 200$. Ajouter la valeur $31$ apporte la somme à $231$ et le nombre d’observations à $11$, donc la nouvelle moyenne est
$$
\frac{231}{11} = 21 .
$$
De même, cinq observations avec la moyenne $12$ ont une somme $60$. L’élimination de $20$ laisse quatre observations avec la somme $40$ et la moyenne $10$. L’ajout d’une valeur au-dessus de la moyenne augmente la moyenne, et l’élimination d’une telle valeur la réduit. Ajouter ou supprimer une valeur égale à la moyenne laisse la moyenne inchangée.
:::

:::esempio{#dato-mancante titolo="Recherche d’une valeur manquante"}
Un étudiant a marqué $5$, $6$ et $7$ aux trois premiers tests et veut une moyenne de $6.5$ sur les quatre. La somme des quatre points doit être
$$
4 \cdot 6.5 = 26 ,
$$
et les trois premiers scores s’additionnent à $18$, donc le quatrième score doit être $26 - 18 = 8$. En général, soustrayez la somme des valeurs connues du total requis, soit le nombre d’observations multiplié par la moyenne cible, pour trouver la valeur manquante.
:::

:::teorema{#trasformazioni-dei-dati titolo="Moyenne après transformation des données"}
Si le même nombre $k$ est ajouté à chaque observation, la moyenne augmente de $k$. Si chaque observation est multipliée par le même nombre $k$, la moyenne est également multipliée par $k$. Dans le premier cas, la somme augmente de $n \cdot k$, de sorte que, après division de $n$, la moyenne augmente de $k$. Dans le second cas, la somme est multipliée par $k$. Les valeurs $5$, $7$, $8$, $9$ et $11$ ont une moyenne $8$. L’ajout de $10$ donne $15$, $17$, $18$, $19$ et $21$, avec la moyenne $18$. Multiplier les valeurs originales par $3$ donne $15$, $21$, $24$, $27$ et $33$, avec la moyenne $24$. Augmenter chaque valeur du même pourcentage revient à multiplier par un facteur commun. Ainsi, si le salaire moyen est de $2000$ euros et que tout le monde reçoit une augmentation de $10\%$, le nouveau salaire est de $2000 \cdot 1.1 = 2200$ euros.
:::

## Indicateurs de dispersion

:::definizione{#campo-di-variazione titolo="Ensemble image"}
Deux ensembles de données peuvent avoir la même moyenne mais diffèrent considérablement. Par exemple, les ensembles $7$, $7$, $7$ et $1$, $7$, $13$ ont tous deux une moyenne de $7$. Les mesures de variabilité décrivent la répartition des données. La plus simple est l’**ensemble image**, la différence entre les plus grandes et les plus petites valeurs. Si les températures quotidiennes élevées en une semaine vont de $9$ °C à $20$ °C, l’image est de $20 - 9 = 11$ °C. Parce que l’image ne dépend que de deux valeurs, un seul aberrant peut le rendre très grand.
:::

:::definizione{#varianza titolo="Variance et écart type"}
La valeur **écart** d’une valeur de la moyenne est la différence $x_i - \bar{x}$. Les écarts s’élèvent toujours à zéro parce que les écarts positifs et négatifs s’annulent. C’est pourquoi nous utilisons leurs carrés. La **variance de la population** est la moyenne des écarts carrés,
$$
\sigma^2 = \frac{(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2 + \cdots + (x_n - \bar{x})^2}{n} ,
$$
et l’**écart type** (le carré moyen des écarts) est sa racine carrée, $\sigma = \sqrt{\sigma^2}$. Il a les mêmes unités que les données. Pour les valeurs $5$, $7$, $8$, $9$ et $11$, avec la moyenne $8$, les écarts sont $-3$, $-1$, $0$, $1$ et $3$, et leurs carrés sont $9$, $1$, $0$, $1$ et $9$. Par conséquent
$$
\sigma^2 = \frac{20}{5} = 4, \qquad \sigma = 2 .
$$
Un petit écart type indique que les données sont regroupées près de la moyenne.

::grafico{punti="1,5,pieno;2,7,pieno;3,8,pieno;4,9,pieno;5,11,pieno" segmenti="0.5,8,5.5,8;1,5,1,8;2,7,2,8;4,9,4,8;5,11,5,8" etichette="5.6,8.6,moyenne 8;1.2,6.5,-3;2.2,7.5,-1;4.2,8.5,1;5.2,9.5,3" xmin=0 xmax=6.8 ymin=0 ymax=12 nomi="i,x" legenda=0 titolo="Les valeurs $5$, $7$, $8$, $9$ et $11$ et leurs écarts par rapport à la moyenne $8$. Les segments verticaux montrent les différences signées $-3$, $-1$, $0$, $1$ et $3$"}

:::

:::osservazione{#variabilita-e-trasformazioni titolo="Dispersion après transformation des données"}
L’ajout du même nombre à chaque observation laisse les écarts par rapport à la moyenne inchangée, de sorte que la variance et l’écart type restent les mêmes. Multiplier toutes les observations par $k > 0$ multiplie leurs écarts par $k$, de sorte que l’écart type est multiplié par $k$ et la variance par $k^2$. Les valeurs $5$, $7$, $8$, $9$ et $11$ augmentent chacune de $10$, et l’écart type reste de $\sigma = 2$. Multiplier les valeurs originales par $3$ donne $\sigma = 6$ et $\sigma^2 = 36$.
:::

## Tableaux à double entrée

:::definizione{#tabella-doppia-entrata titolo="Tableaux à double entrée"}
Un **tableau à double entrée** affiche des fréquences pour deux variables observées ensemble. Les lignes représentent les valeurs d’une variable et les colonnes représentent celles de l’autre. Chaque cellule donne le nombre d’observations avec les deux valeurs. La dernière ligne et la dernière colonne contiennent la **totaux marginaux**. Le tableau suivant indique le sexe et la situation professionnelle des employés de $120$ dans une entreprise :

| | Hommes | Femmes | Total général |
|---|---|---|---|
| Temps plein | $42$ | $48$ | $90$ |
| Temps partiel | $18$ | $12$ | $30$ |
| Total général | $60$ | $60$ | $120$ |

Chaque nombre total de lignes correspond à la somme de ses cellules, et il en est de même pour chaque colonne. Si le total et toutes les cellules sauf une sont connues, soustrayez la somme des cellules connues du total pour trouver la cellule manquante.

::grafico{poligoni="0.6,0 0.6,42 1,42 1,0;1,0 1,48 1.4,48 1.4,0;2,0 2,18 2.4,18 2.4,0;2.4,0 2.4,12 2.8,12 2.8,0" etichette="0.8,45,M;1.2,51,W;2.2,21,M;2.6,15,W;1,-6,à temps plein;2.4,-6,à temps partiel" xmin=0 xmax=3.4 ymin=0 ymax=56 nomi="c,n" legenda=0 titolo="Employés par statut professionnel et par sexe (M pour les hommes, W pour les femmes). Les chiffres à temps plein sont $42$ et $48$, et les chiffres à temps partiel sont $18$ et $12$"}

:::

:::osservazione{#percentuali-di-riga-e-colonna titolo="Pourcentages calculés sur des totaux différents"}
La même cellule donne des pourcentages différents selon le total utilisé comme dénominateur. Dans le tableau des employés, la cellule pour les hommes travaillant à temps partiel contient $18$.

- Par rapport au nombre total d’hommes, la proportion est de $\dfrac{18}{60} = 30\%$, donc $30\%$ des hommes travaillent à temps partiel.
- Par rapport au nombre total d’employés à temps partiel, la proportion est de $\dfrac{18}{30} = 60\%$, de sorte que $60\%$ des employés à temps partiel sont des hommes.
- Par rapport à tous les employés, la proportion est de $\dfrac{18}{120} = 15\%$, de sorte que $15\%$ de tous les employés sont des hommes travaillant à temps partiel.

Des phrases comme « au milieu », « du » ou « hors de tous » identifient le groupe de référence. Dans « le pourcentage d’hommes employés à temps partiel *parmi* », le total de référence est le nombre d’employés à temps partiel, $30$.
:::

## Graphiques statistiques

:::definizione{#diagramma-a-barre titolo="Diagrammes en barres"}
Dans un **diagramme en barres**, chaque valeur est représentée par une barre dont la hauteur est égale à sa fréquence. Les barres ont des largeurs et des écarts égaux entre elles. Les diagrammes à barres sont utilisés pour les variables qualitatives ou quantitatives avec seulement quelques valeurs distinctes. Lire les fréquences sur l’axe vertical. La barre la plus haute identifie le mode.

::grafico{poligoni="0.7,0 0.7,6 1.3,6 1.3,0;1.7,0 1.7,5 2.3,5 2.3,0;2.7,0 2.7,4 3.3,4 3.3,0;3.7,0 3.7,3 4.3,3 4.3,0;4.7,0 4.7,2 5.3,2 5.3,0" xmin=0 xmax=6 ymin=0 ymax=7 nomi="x,n" legenda=0 titolo="Nombre $n$ de ménages avec des membres $x$ sur les ménages $20$. La barre la plus haute identifie le mode, une taille de maison de $1$"}

:::

:::definizione{#istogramma titolo="Histogrammes"}
Lorsqu’une variable quantitative a de nombreuses valeurs, les observations sont regroupées en **classes**, ou des intervalles tels que « age $20$ to $30$ ». Un **histogramme** représente chaque classe avec un rectangle dont la base s’étend sur l’intervalle. Pour les classes de largeur égale, la hauteur représente la fréquence de classe et le toucher rectangle adjacent. L’histogramme montre l’âge des participants $50$ dans un cours de cours $10$ ans. Par convention, chaque classe inclut son paramètre de gauche et exclut son paramètre de droite.

::grafico{poligoni="20,0 20,10 30,10 30,0;30,0 30,16 40,16 40,0;40,0 40,12 50,12 50,0;50,0 50,8 60,8 60,0;60,0 60,4 70,4 70,0" xmin=0 xmax=91 ymin=0 ymax=18 nomi="âge,n" legenda=0 titolo="Nombre de participants $n$ par groupe d’âge, parmi les participants $50$. $10$ est de $20$ à moins de $30$ ans, $16$ de $30$ à moins de $40$, $12$ de $40$ à moins de $50$, $8$ de $50$ à moins de $60$ et $4$ de $60$ à moins de $70$"}

Parmi les personnes âgées de $40$ ou plus, il y a $12 + 8 + 4 = 24$ participants, ou $\dfrac{24}{50} = 48\%$ du total. Les données groupées ne donnent pas une moyenne exacte. Pour l’estimer, utiliser le point médian de chaque classe comme valeur représentative :
$$
\frac{25 \cdot 10 + 35 \cdot 16 + 45 \cdot 12 + 55 \cdot 8 + 65 \cdot 4}{50} = \frac{2050}{50} = 41 .
$$
:::

:::definizione{#diagramma-a-torta titolo="Diagrammes circulaires"}
Dans un **diagramme circulaire** (ou un graphique circulaire), un cercle est divisé en secteurs, un pour chaque valeur, avec des angles proportionnels aux fréquences. Comme un cercle complet mesure $360°$, l’angle de chaque secteur est
$$
\text{angle} = \frac{\text{fréquence}}{\text{Total général}} \cdot 360° .
$$
Chaque point de pourcentage correspond donc à $3.6°$. Pour les ménages $20$, les secteurs mesurent $\dfrac{6}{20} \cdot 360° = 108°$, suivis de $90°$, $72°$, $54°$ et $36°$. Leurs angles se résument à $360°$. La révision du calcul donne la fréquence sous un angle. Un secteur de $72°$ correspond à $\dfrac{72}{360} = \dfrac{1}{5}$, ou $20\%$ du total.

::grafico{assi=0 uguale=1 curve="3*cos(t),3*sin(t),0,6.29" segmenti="0,0,0,3;0,0,2.853,-0.927;0,0,-0.927,-2.853;0,0,-3,0;0,0,-1.763,2.427" etichette="0.81,1.05,x = 1, 108°;0.19,-1.84,x = 2, 90°;-2.28,-1.25,x = 3, 72°;-2.44,0.79,x = 4, 54°;-1.30,1.75,x = 5, 36°" xmin=-3.4 xmax=3.4 ymin=-3.4 ymax=3.4 legenda=0 titolo="Graphique circulaire pour les ménages $20$ selon la taille du ménage $x$. Une valeur avec la fréquence $f$ a un secteur mesurant $\dfrac{f}{20} \cdot 360°$"}

:::

:::definizione{#diagramma-cartesiano titolo="Graphiques en courbes"}
Un **graphique en courbes** représente des valeurs sur un plan de coordonnées cartésiennes pour montrer comment une quantité change au fil du temps. Le temps est tracé sur l’axe horizontal, la quantité sur l’axe vertical et les points consécutifs sont reliés par des segments de ligne. Un segment ascendant indique une augmentation et un segment descendant une diminution. La pente indique la quantité de changement par unité de temps. Le graphique montre les cas traités par un bureau au cours des six premiers mois de l’année.

::grafico{linee="1,80 2,100 3,90 4,120 5,150 6,120" punti="1,80,pieno;2,100,pieno;3,90,pieno;4,120,pieno;5,150,pieno;6,120,pieno" etichette="0.8,87,80;1.8,107,100;2.8,97,90;3.8,127,120;4.8,157,150;5.8,127,120" xmin=0 xmax=7 ymin=0 ymax=200 nomi="t,n" legenda=0 titolo="Nombre de cas $n$ traités au cours du mois $t$, de janvier ($t = 1$) à juin ($t = 6$)"}

De mars à avril et d’avril à mai, l’augmentation est la même, cas $30$. Les variations en pourcentage diffèrent parce qu’elles sont calculées à l’aide de valeurs de départ différentes. L’augmentation est de $\dfrac{30}{90} \cdot 100\% \approx 33.3\%$ de mars à avril et de $\dfrac{30}{120} \cdot 100\% = 25\%$ d’avril à mai. Pour plus de renseignements sur le pourcentage de changement, voir le sujet sur les ratios, les proportions et les pourcentages.
:::

:::attenzione
Sur un graphique linéaire à intervalles de temps égaux, le segment le plus raide montre le plus grand changement de *absolue*, qui n’est pas nécessairement le plus grand changement de pourcentage. Sur le graphique de traitement des cas, les segments de mars à avril et d’avril à mai augmentent tous les deux de $30$. La première augmentation est plus importante en pourcentage parce qu’elle part d’une valeur inférieure. De même, une augmentation de $10$ par rapport à une valeur de départ de $20$ est $50\%$, tandis qu’une augmentation de $30$ par rapport à une valeur de départ de $150$ est $20\%$.
:::

## Raccourcis pour les QCM

:::osservazione{#metodi-rapidi titolo="Calcul rapide des moyennes et des fréquences"}
De nombreuses questions statistiques sur les tests chronométrés peuvent être résolues mentalement.

- **Déterminer un moyen en utilisant une valeur de référence.** Choisissez un nombre proche des données, trouvez la moyenne des écarts par rapport à ce nombre et ajoutez-le à la valeur de référence. Pour $998$, $1003$, $1005$, $994$ et $1010$, les écarts par rapport à $1000$ sont de $-2$, $3$, $5$, $-6$ et $10$, avec la somme $10$ et la moyenne $2$. La moyenne originale est donc $1002$. Cette méthode découle de la règle de la moyenne des données transformées.
- **Travaillez avec des sommes.** Lorsqu’une valeur est ajoutée, supprimée ou manquante, transformer chaque moyenne en une somme en multipliant par le nombre d’observations. Effectuez les calculs avec les sommes et diviser seulement à la fin.
- **Vérifier le résultat.** La moyenne se situe entre les valeurs les plus petites et les plus grandes. La moyenne pondérée de deux valeurs est plus proche de celle avec le poids le plus élevé. Les fréquences relatives se résument à $1$, et les angles dans une somme à diagramme circulaire à $360°$.

Les choix comprennent souvent la somme des observations à la place de leur moyenne, une médiane trouvée sans trier les valeurs, la moyenne simple des moyennes de groupe à la place de la moyenne pondérée, ou un pourcentage calculé avec le mauvais dénominateur. Reconnaître ces valeurs peut vous aider aux éliminer avant de faire le calcul complet.
:::
