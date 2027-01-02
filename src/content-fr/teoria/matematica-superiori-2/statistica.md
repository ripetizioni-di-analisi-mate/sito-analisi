---
titolo: "Statistique descriptive"
sommario: "Passer des fréquences à la forme d’une distribution. Calculer la moyenne pondérée, la médiane, les quartiles, les écarts, la variance et l’écart type."
---

## Ce que décrivent les observations

:::definizione{#dati titolo="Unité, variable et groupe de référence"}
**Statistique descriptive** recueille des données et les résume avec des tableaux, des graphiques et quelques chiffres, appelés **mesures sommaires**.

Chaque donnée se réfère à une **unité**, c’est-à-dire à l’objet ou à la personne sur lequel la mesure est effectuée : un voyage en autobus, un étudiant, un test de laboratoire.

- Le **population** est l’ensemble de toutes les unités auxquelles se réfère l’enquête, par exemple tous les trajets d’un trajet en bus en un mois.
- Un **échantillon** fait partie de la population, par exemple vingt voyages choisis au cours de ce mois-là.

La **variable** est la propriété observée sur chaque unité. Les valeurs prises par la variable sont appelées ses **valeurs ou catégories**.

- La variable est **catégorique** si ses valeurs sont des catégories exprimées en mots, comme la route de bus utilisée.
- C’est **quantitatif** si ses valeurs sont des nombres séparés les unes des autres, comme le nombre d’arrêts ($12$ ou $13$, jamais $12.5$).
- C’est **continu quantitatif** si la mesure peut prendre n’importe quelle valeur dans un intervalle, comme le temps de trajet (par exemple $23.4$ minutes).

$N$ indique le nombre de **observations**, c’est-à-dire de données décrites. La même unité peut donner plusieurs observations. Si le temps de trajet du même autobus est mesuré cinq fois, les cinq durées sont cinq observations, donc $N=5$, mais elles proviennent d’un seul véhicule. Pour comparer la ponctualité de deux itinéraires, on indique la période des mesures, l’unité de mesure, l’heure prévue et le critère utilisé pour choisir les trajets, de sorte que les données pour les deux itinéraires soient recueillies de la même manière.
:::

:::osservazione
La moyenne des retards enregistrés à huit heures du matin, c’est-à-dire la somme de ces retards divisé par le nombre de voyages, ne décrit que les voyages de huit heures. Pour tirer des conclusions sur tous les voyages de la journée, les données doivent inclure les autres fois aussi. Un plus grand nombre de données recueillies à huit donne des informations plus détaillées sur cette période seulement.
:::

## Fréquences et groupes de tailles différentes

:::definizione{#frequenze titolo="Effectifs et fréquences"}
La **fréquence absolue** $n_i$ d’une valeur ou d’une catégorie est le nombre d’observations qui l’ont. L’index $i$ écrit ci-dessous distingue les valeurs : $n_1$ est le nombre de la première valeur, $n_2$ le nombre de la seconde, et ainsi de suite.

La **fréquence relative** $f_i$ est la fréquence absolue divisée par le nombre total d’observations $N>0$ :
$$
f_i=\frac{n_i}{N}.
$$
Multipliée par $100$, la fréquence relative donne **pourcentage de fréquence** $100f_i\,\%$. Si les élèves de $6$ du cycle $N=24$ à l’école, la fréquence absolue est $6$, la fréquence relative est $\dfrac{6}{24}=\dfrac14=0.25$ et le pourcentage de fréquence est $25\%$.

Les catégories sont **disjoint** si aucune observation n’a deux catégories à la fois, et **couvrir toutes les observations** si chaque observation en a une. Dans ce cas, chaque observation est comptée exactement une fois, de sorte que :

- les fréquences absolues s’additionnent jusqu’à $N$ ;
- les fréquences relatives s’additionnent à $\dfrac{N}{N}=1$, c’est-à-dire $100\%$.

Si les valeurs sont des nombres énumérés dans l’ordre croissant, la **fréquence cumulative** d’une valeur est le nombre d’observations inférieur ou égal à cette valeur. Il est obtenu en ajoutant la fréquence de cette valeur et les fréquences de toutes les valeurs plus petites. Pour les valeurs $1$, $2$, $5$ avec les fréquences $1$, $4$, $1$ les fréquences cumulatives sont $1$, puis $1+4=5$, puis $5+1=6$.
:::

:::esempio{titolo="Mêmes effectifs, proportions différentes"}
Un laboratoire compte les tests répétés en deux séances disjointes, c’est-à-dire des séances sans personne en commun. Lors de la première session, les essais $8$ sur $20$ sont répétés, dans la deuxième $8$ sur $40$. Les fréquences absolues sont égales, tandis que les fréquences relatives sont différentes :
$$
\frac{8}{20}=\frac{40}{100}=40\%,\qquad \frac{8}{40}=\frac{20}{100}=20\%.
$$
Le nombre de stations à installer pour les répétitions dépend du nombre, donc il est huit dans les deux sessions. Il est fréquent de répéter le test dans chaque session à partir des proportions, car chaque proportion compare le nombre avec le total de sa propre session. Dans le graphique, la hauteur de chaque barre de session est son pourcentage.

::grafico{xmin=-0.35 xmax=3.3 ymin=0 ymax=50 nomi="s,p" poligoni="0.73,0 1.27,0 1.27,40 0.73,40;1.73,0 2.27,0 2.27,20 1.73,20" etichette="0.81,43,40%;1.81,23,20%" titolo="Pour la session $s$, la hauteur donne le pourcentage $p$ des essais répétés de cette session."}

La proportion des deux sessions ensemble est obtenue en ajoutant les chiffres et les totaux :
$$
\frac{8+8}{20+40}=\frac{16}{60}=\frac4{15}\approx26.7\%.
$$
Les deux sessions contribuent huit tests chacun au numérateur. Dans le dénominateur, la deuxième session apporte $40$ personnes, deux fois plus que la première, de sorte que la proportion combinée est plus proche de $20\%$ que de $40\%$. Pour la même raison, la proportion combinée diffère de la moyenne des deux proportions, qui est $\dfrac{40\%+20\%}{2}=30\%$.
:::

## Graphiques, échelles et histogrammes

:::osservazione{#grafici titolo="Ce que représentent la hauteur et l’aire"}
Dans un **Tableau à barres** chaque valeur ou catégorie a sa propre barre, séparée des autres. La hauteur de la barre est le nombre ou la proportion, comme indiqué sur l’axe vertical.

Dans un **graphique circulaire**, le cercle représente le total et chaque catégorie prend une tranche, appelée **secteur**. Un tour complet mesure $360^\circ$, donc une catégorie avec la fréquence relative $f_i$ prend un angle de $360^\circ\cdot f_i$. Par exemple, une catégorie avec $25\%$ des réponses prend $360^\circ\cdot\dfrac14=90^\circ$.

Ces graphiques représentent la répartition d’un total lorsque les catégories sont disjointes et couvrent toutes les réponses. Dans ce cas, les proportions s’additionnent à $100\%$ et les angles des secteurs à $360^\circ$.
:::

:::esempio{titolo="La différence par rapport au rapport visible"}
Deux thermomètres dans un essai de laboratoire ont été obtenus à $21$ et $24$ degrés Celsius. La différence entre les deux lectures est de $24-21=3$ degrés.

- Dans le premier graphique, l’axe vertical commence à $0$. Les barres sont hautes de $21$ et $24$, et la seconde est seulement légèrement plus grande que la première.
- Dans le deuxième graphique, l’axe vertical commence à $20$, c’est-à-dire que le **référence** du graphique est $20$. Les parties visibles des barres sont hautes de $21-20=1$ et $24-20=4$, donc la seconde semble quatre fois la première.

Dans les deux graphiques, les valeurs sont différentes de $3$ degrés. Le rapport visible de $4$ se produit parce que les degrés de $0$ à $20$ sont absents du deuxième dessin. Le rapport des hauteurs visibles est égal au rapport des lectures seulement lorsque l’axe vertical commence à $0$, de sorte que pour comparer deux valeurs dans un graphique on lit l’échelle et la valeur à laquelle l’axe commence.

::grafico{xmin=-0.35 xmax=3.3 ymin=0 ymax=27 nomi="s,T" poligoni="0.72,0 1.28,0 1.28,21 0.72,21;1.72,0 2.28,0 2.28,24 1.72,24" etichette="0.91,22.1,21;1.91,25.1,24" titolo="À partir de la valeur de référence de 0, les valeurs $T$ sont en degrés Celsius pour les deux instruments $s$"}

::grafico{xmin=-0.35 xmax=3.3 ymin=20 ymax=25.5 nomi="s,T" poligoni="0.72,20 1.28,20 1.28,21 0.72,21;1.72,20 2.28,20 2.28,24 1.72,24" etichette="0.91,21.38,21;1.91,24.38,24" titolo="La valeur de référence à 20 augmente visuellement la même différence"}
:::

:::definizione{#istogrammi titolo="Retrouver l’effectif à partir de l’aire"}
Lorsque les mesures, par exemple les durées, sont regroupées en intervalles, les intervalles sont appelés **classes** et le graphique est appelé un **histogramme**. La notation $[2,5)$ signifie les valeurs de $2$ incluses dans $5$ exclues. Le symbole $[$ marque un paramètre qui appartient à la classe, le symbole $)$ un paramètre qui ne le fait pas.

Chaque classe est la base d’un rectangle. La **largeur** $h_i$ de la classe est la longueur de la base, par exemple $[2,5)$ a la largeur $5-2=3$. Si la classe contient des données $n_i$, la hauteur est la **masse volumique**
$$
d_i=\frac{n_i}{h_i},
$$
c’est-à-dire le nombre de données par unité de largeur. Avec ce choix, l’aire du rectangle, base temps hauteur, est $h_i\cdot\dfrac{n_i}{h_i}=n_i$, le nombre de la classe. Si la hauteur est la **densité relative** $\dfrac{f_i}{h_i}$, l’aire est la fréquence relative $f_i$. Les surfaces de tous les rectangles s’additionnent donc à $N$ dans le premier cas et à $1$ dans le second.
:::

:::esempio{titolo="Même hauteur, effectifs différents"}
Dans un ensemble de durées mesurées, les classes $[0,2)$, $[2,5)$ et $[5,9)$ minutes contiennent des observations $6$, $9$ et $8$. Les largeurs sont de $2$, $3$ et $4$ minutes, de sorte que les densités sont
$$
\frac{6}{2}=3,\qquad \frac{9}{3}=3,\qquad \frac{8}{4}=2
$$
observations par minute. Les deux premières barres atteignent toutes les deux la hauteur $3$. La deuxième, cependant, a l’aire $3\cdot3=9$, tandis que la première a l’aire $2\cdot3=6$, parce que la deuxième base est plus large. Une durée de cinq minutes exactement va dans la troisième classe, car $5$ est inclus dans $[5,9)$ et exclu de $[2,5)$.

::grafico{xmin=-0.8 xmax=10.2 ymin=-0.35 ymax=4.35 nomi="t,d" poligoni="0,0 2,0 2,3 0,3;2,0 5,0 5,3 2,3;5,0 9,0 9,2 5,2" linee="0,3 2,3 2,0;2,3 5,3 5,0;5,2 9,2 9,0" etichette="0.68,1.25,6;3.25,1.25,9;6.75,0.89,8" titolo="La densité $d$ est en observation par minute. Les étiquettes à l’intérieur des rectangles donnent leurs zones."}
:::
## Moyenne et écarts algébriques

::::teorema{#media titolo="Fréquences comme coefficients de pondération et somme des écarts"}
Les mesures de $N$ sont indiquées par $x_1,x_2,\ldots,x_N$. Le symbole $\sum$ (sigma majuscule, lettre grecque) indique une somme : $\sum_{j=1}^N x_j$ est lu «somme de la $x_j$ pour $j$ de $1$ à $N$» et signifie $x_1+x_2+\ldots+x_N$.

La **moyenne arithmétique** $\bar x$ (lisez «x bar») des mesures de $N>0$ est la somme des mesures divisée par $N$.

Si les mesures se répètent, $v_i$ indique les valeurs distinctes et $n_i$ leurs fréquences. Une valeur $v_i$ qui se produit $n_i$ fois contribue $n_i v_i$ à la somme. La moyenne calculée de cette façon est appelée la **moyenne pondérée**, et les fréquences sont le **poids**. La division de chaque poids par $N$ donne la même moyenne que les fréquences relatives, $\bar x=\sum_i v_i f_i$.

L’**écart** d’une mesure de la moyenne est la différence signée $x_j-\bar x$. Il est positif pour les mesures supérieures à la moyenne et négative pour celles ci-dessous.

$$
\begin{aligned}
\bar x&=\frac{\sum_{j=1}^N x_j}{N}
=\frac{\sum_i n_i v_i}{\sum_i n_i},\\[5pt]
\sum_{j=1}^N (x_j-\bar x)&=0.
\end{aligned}
$$

:::dimostrazione
Pour la première égalité, les copies $n_i$ de $v_i$ sont ajoutées, donnant $n_i v_i$. Le total ne change pas, et le nombre d’observations est toujours $N=\sum_i n_i$.

Pour la deuxième égalité, ajouter les écarts signifie ajouter toutes les données et soustraire $\bar x$ une fois pour chaque observation, c’est-à-dire $N$ fois :
$$
\sum_{j=1}^N (x_j-\bar x)=\sum_{j=1}^N x_j-N\bar x.
$$
Par la définition de la moyenne, $\sum_j x_j=N\bar x$, donc la différence est zéro.
:::
::::

:::esempio{titolo="Une valeur répétée porte plus de poids"}
Les valeurs $0$, $3$ et $6$ ont des fréquences $1$, $2$ et $3$. La moyenne pondérée est la suivante :
$$
\bar x=\frac{0\cdot1+3\cdot2+6\cdot3}{1+2+3}=\frac{0+6+18}{6}=\frac{24}{6}=4.
$$
Les écarts signés sont $0-4=-4$ une fois, $3-4=-1$ deux fois et $6-4=2$ trois fois. Leur somme est $-4+2\cdot(-1)+3\cdot2=-4-2+6=0$. Les observations à droite de la moyenne ont la distance totale $3\cdot2=6$, égale à la distance totale $4+2\cdot1=6$ des observations à gauche, donc elles équilibrent. Dans le graphique, chaque point est une observation et la droite pointillée marque la moyenne.

::grafico{xmin=-0.65 xmax=7.3 ymin=-0.35 ymax=4.25 nomi="x," punti="0,1;3,1;3,2;6,1;6,2;6,3" segmenti="4,0,4,3.6" etichette="3.53,3.94,4" titolo="Chaque point est une observation. La droite en tirets marque le moyen."}
:::

## Médiane et quartiles

:::definizione{#mediana titolo="Lecture des positions centrales"}
Les données sont triées de la plus petite à la plus grande, y compris les répétitions. Le **rank** d’une observation est sa position dans cette liste triée : dans $2,5,5,9$, la valeur $9$ a rang $4$. L’observation du grade $k$ est également écrite $x_{(k)}$.

La **médiane**, écrite $M_e$, $\operatorname{Med}$ ou $Q_2$, est la valeur au centre de la liste triée.

- Si $N$ est impair, $N=2k+1$, la médiane est l’observation du rang $k+1$. Par exemple, avec $N=5$ on a $k=2$, et dans $2,5,5,9,11$, la médiane est la troisième observation, $5$.
- Si $N$ est pair, $N=2k>0$, la médiane est la moyenne des observations des grades $k$ et $k+1$. Par exemple, avec $N=4$ on a $k=2$, et dans $2,5,7,9$, la médiane est $\dfrac{5+7}{2}=6$.

Lorsque les données sont dans un tableau avec des fréquences cumulatives, l’observation d’un rang donné est la première valeur dont la fréquence cumulative est supérieure ou égale à ce rang.
:::

:::definizione{#quartili titolo="Convention de classement pour les premier et troisième quartiles"}
Les **quartiles** $Q_1$, $Q_2$ et $Q_3$ divisent la liste triée en quatre parties avec à peu près le même nombre d’observations. Ici, le **convention de rang le plus proche** est utilisé.

- Pour $Q_1$ on calcule $\dfrac N4$, pour $Q_3$ on calcule $\dfrac{3N}{4}$.
- Si le résultat n’est pas un nombre entier, il est arrondi au nombre entier suivant, par exemple $2.25$ devient $3$.
- Le quartile est l’observation au rang obtenu.

D’autres conventions existent également et, avec peu de données, elles donnent des valeurs légèrement différentes. Le deuxième quartile $Q_2$ est la médiane et est trouvé avec la règle médiane. La différence $Q_3-Q_1$ est appelée **interquartile** et est la largeur de l’intervalle qui contient approximativement la moitié centrale des données.
:::

:::esempio{titolo="Quartiles et médianes dans une liste avec répétitions"}
Les données triées sont $1,2,2,3,5,7,7,11$, donc $N=8$.

- Pour le premier quartile, on calcule $\dfrac{8}{4}=2$, un nombre entier. L’observation du grade $2$ est $2$, donc $Q_1=2$.
- Pour le troisième quartile, on calcule $\dfrac{3\cdot8}{4}=6$. L’observation du grade $6$ est $7$, donc $Q_3=7$.
- Comme $N=8$ est pair, la médiane est la moyenne des quatrième et cinquième observations, soit $Q_2=\dfrac{3+5}{2}=4$.

L’image interquartile est $Q_3-Q_1=7-2=5$.

::grafico{xmin=-0.3 xmax=9.2 ymin=-0.4 ymax=12.2 nomi="k,xₖ" punti="1,1;2,2;3,2;4,3;5,5;6,7;7,7;8,11" segmenti="2,0,2,2;6,0,6,7" titolo="Les quartiles $Q_1$ et $Q_3$ sont classés $2$ et $6$. La médiane utilise les rangs $4$ et $5$."}

Une seule observation, $1$, est strictement inférieure à $Q_1=2$, alors que les observations inférieures ou égales à $Q_1$ sont trois, à savoir $1,2,2$. Avec des valeurs répétées, les deux quantités diffèrent, de sorte qu’une valeur quartile distingue entre des valeurs égales au seuil et des valeurs strictement inférieures.

L’**ensemble image** est la différence entre la plus grande et la plus petite observation, ici $11-1=10$. Si $11$ est changé à $20$, le maximum devient $20$ et l’image devient $20-1=19$. Les classements $2$, $4$, $5$ et $6$ sont toujours occupés par les mêmes observations, de sorte que les quartiles et la médiane ne changent pas.
:::
:::esempio{titolo="Mêmes extrêmes, dispersions centrales différentes"}
Les listes $A$ : $1,3,4,5,6,8$ et $B$ : $1,2,3,6,7,8$ ont toutes deux une image $8-1=7$. La médiane est également la même, parce que $\dfrac{4+5}{2}=\dfrac{3+6}{2}=4.5$. Avec $N=6$ on a $\dfrac64=1.5$ et $\dfrac{3\cdot6}{4}=4.5$, qui se sont arrondis donnent les rangs des quartiles, le second et le cinquième. Dans $A$, l’image interquartile est $6-3=3$, dans $B$, c’est $7-2=5$, donc dans $B$, les données centrales sont plus éloignées, c’est-à-dire plus **Étendue**.

Le dessin est un **case**. La boîte va de $Q_1$ à $Q_3$, la droite intérieure marque la médiane et les segments extérieurs atteignent le minimum et le maximum.

::grafico{xmin=-0.4 xmax=9.5 ymin=-0.35 ymax=3.05 nomi="x," poligoni="3,1.78 6,1.78 6,2.22 3,2.22;2,0.78 7,0.78 7,1.22 2,1.22" linee="1,2 3,2;6,2 8,2;1,1 2,1;7,1 8,1;1,1.81 1,2.19;8,1.81 8,2.19;1,0.81 1,1.19;8,0.81 8,1.19;4.5,0.78 4.5,1.22;4.5,1.78 4.5,2.22" etichette="0.38,2.15,A;0.38,1.15,B" titolo="Les boîtes ont des largeurs différentes même si elles partagent une médiane et des extrêmes"}
:::

:::esempio{titolo="Repérer les rangs sans dresser la liste complète des données"}
Dans le tableau, le dernier dénombrement cumulatif est $9$, donc il y a neuf observations. Les trois rangs requis sont $\dfrac94=2.25$ arrondis à $3$ pour $Q_1$, le cinquième pour la médiane (avec $N=9=2\cdot4+1$ on prend le rang $4+1$) et $\dfrac{27}{4}=6.75$ arrondis à $7$ pour $Q_3$.

Le nombre cumulatif de la valeur $1$ est $1$ et celui de la valeur $2$ est $5$, donc la valeur $2$ occupe des positions de deux à cinq. Donc $Q_1=Q_2=2$. Le nombre cumulatif de la valeur $5$ est $6$, donc le rang $7$ tombe dans le bloc de la valeur $8$, qui commence juste après. Le troisième quartile est donc $8$.

| Valeur | Fréquence | Nombre cumulé |
|---|---:|---:|
| $1$ | $1$ | $1$ |
| $2$ | $4$ | $5$ |
| $5$ | $1$ | $6$ |
| $8$ | $3$ | $9$ |
:::

## Mode et ce qu’il représente

:::definizione{#moda titolo="La valeur ou la catégorie la plus fréquente"}
Un **mode** est une valeur ou une catégorie de fréquence maximale. Plusieurs valeurs peuvent partager la fréquence maximale, et il y a plus d’un mode. Les lignes de bus $A$, $B$ et $C$ sont utilisées par $5$, $7$ et $7$. Le maximum est $7$ et est atteint par $B$ et par $C$, de sorte que les modes sont $B$ et $C$, et $7$ est la fréquence de chacun. Le mode peut être trouvé aussi pour les catégories sans ordre, comme les itinéraires de bus, parce qu’il ne nécessite que le comptage.
:::

:::osservazione
Lorsque les mesures sont regroupées en classes, on peut nommer la classe ayant le plus grand nombre. Avec des classes de différentes largeurs, la plus haute barre de l’histogramme est celle qui a la plus grande densité, et elle peut appartenir à une classe avec moins d’observations. Dans l’exemple des durées, la classe $[0,2)$ a la même hauteur $3$ que la classe $[2,5)$, mais contient des observations $6$ contre $9$. Sans les valeurs individuelles on ne peut pas dire quelle mesure exacte a été la plus fréquente.
:::

## Variance d’une série statistique

::::teorema{#varianza titolo="Carrés des écarts et fréquences"}
L’**ensemble image** $R$ est le maximum moins le minimum. La **variance descriptive** $\sigma^2$, pour $N>0$, est la moyenne des écarts carrés. Pour le calculer, chaque écart est carré, les carrés sont ajoutés et la somme est divisée par $N$, le nombre d’observations étant décrit. Le symbole $\sigma$ est la lettre grecque en minuscules sigma, et $\sigma^2$ est lu «sigma au carré». Les carrés sont utilisés parce que la somme des écarts signés est toujours zéro, tandis que chaque carré est positif ou zéro. Pour les données regroupées en valeurs égales, le carré de l’écart de $v_i$ est multiplié par sa fréquence $n_i$.

$$
\begin{aligned}
\sigma^2&=\frac{1}{N}\sum_{j=1}^N(x_j-\bar x)^2\\[5pt]
&=\frac{\sum_i n_i(v_i-\bar x)^2}{\sum_i n_i}.
\end{aligned}
$$

:::dimostrazione
Les observations $n_i$ égales à $v_i$ ont toutes le même écart et donc le même carré. Ensemble, ils contribuent $n_i(v_i-\bar x)^2$, ce qui donne la deuxième droite.

Chaque carré est supérieur ou égal à zéro, de sorte que la variance est également supérieure ou égale à zéro. Une somme de nombres non négatifs est zéro seulement si chaque terme (c’est-à-dire chaque nombre ajouté) est zéro. Par conséquent, la variance n’est nulle que si chaque écart est nul, c’est-à-dire si toutes les observations sont égales à la moyenne.
:::

Le diviseur $N$ est également utilisé lorsque les données décrites proviennent d’un échantillon. Le diviseur $N-1$ apparaît dans un autre problème, lorsque les données d’échantillonnage sont utilisées pour estimer la variance de l’ensemble de la population. Les exercices de ce chapitre demandent la variance descriptive, avec le diviseur $N$.
::::

:::esempio{titolo="Même moyenne et même étendue, variances différentes"}
Dans les données $A=(0,0,4,4)$ et $B=(0,2,2,4)$, la moyenne est $2$ et l’image est $4-0=4$. Dans $A$, toutes les observations sont deux unités de la moyenne. Dans $B$ deux observations coïncident avec la moyenne et seulement deux sont à l’extrême. Les écarts sont les suivants :
$$
\sigma_A^2=\frac{(-2)^2+(-2)^2+2^2+2^2}{4}=\frac{16}{4}=4,\qquad
\sigma_B^2=\frac{(-2)^2+0^2+0^2+2^2}{4}=\frac{8}{4}=2.
$$
Deux distributions avec la même moyenne et les mêmes extrêmes peuvent donc avoir des variances différentes, car la variance dépend également du nombre d’observations proches de la moyenne.

::grafico{xmin=-0.7 xmax=5.2 ymin=-0.25 ymax=5.25 nomi="x," punti="0,3;0,4;4,3;4,4;0,0.9;2,0.9;2,1.9;4,0.9" segmenti="2,0,2,4.65" etichette="0.5,4.2,A;0.5,1.85,B;2.25,4.62,2" titolo="Les deux groupes partagent une moyenne. Dans B, deux observations ont une déviation nulle."}
:::

::::teorema{#secondo-momento titolo="Vérification avec la moyenne des carrés"}
La **moyenne des carrés** des données est $\dfrac{\sum_i n_i v_i^2}{N}$. L’élargissement des écarts carrés donne aussi

$$
\sigma^2=\frac{\sum_i n_i v_i^2}{N}-\bar x^2.
$$

La formule est lue «la variance est la moyenne des carrés moins le carré de la moyenne». Il sert à vérifier le calcul effectué avec les écarts, et à trouver la moyenne des carrés lorsque la moyenne et la variance sont connues.

:::dimostrazione
Pour le carré d’une différence, $(v_i-\bar x)^2=v_i^2-2v_i\bar x+\bar x^2$. Chaque droite est multipliée par $n_i$ et résumée sur toutes les valeurs :
$$
\begin{aligned}
\sum_i n_i(v_i-\bar x)^2&=\sum_i n_i v_i^2-2\bar x\sum_i n_i v_i+\bar x^2\sum_i n_i\\[5pt]
&=\sum_i n_i v_i^2-2\bar x\cdot N\bar x+\bar x^2\cdot N\\[5pt]
&=\sum_i n_i v_i^2-N\bar x^2.
\end{aligned}
$$
La deuxième étape utilise $\sum_i n_i v_i=N\bar x$, qui est la définition de la moyenne, et $\sum_i n_i=N$, parce que les fréquences s’additionnent à $N$. La division par $N$ laisse la formule indiquée.
:::
::::

:::esempio{titolo="Vérification de la variance avec un tableau"}
Les valeurs $0$, $2$ et $8$ ont des fréquences $1$, $2$ et $1$. La moyenne est
$$
\bar x=\frac{0\cdot1+2\cdot2+8\cdot1}{4}=\frac{12}{4}=3.
$$
Avec les écarts pondérés, on calcule $1\cdot(0-3)^2=9$, $2\cdot(2-3)^2=2$ et $1\cdot(8-3)^2=25$, comme dans le tableau. La variation est de
$$
\sigma^2=\frac{9+2+25}{4}=\frac{36}{4}=9.
$$
La moyenne des carrés des valeurs est $\dfrac{0^2\cdot1+2^2\cdot2+8^2\cdot1}{4}=\dfrac{0+8+64}{4}=18$. Soustraire le carré de la moyenne, $3^2=9$, donne $18-9=9$, la même variance.

| Valeur $v_i$ | Nombre $n_i$ | $n_i(v_i-3)^2$ |
|---|---:|---:|
| $0$ | $1$ | $9$ |
| $2$ | $2$ | $2$ |
| $8$ | $1$ | $25$ |
:::

:::osservazione
Si toutes les fréquences sont multipliées par le même nombre positif, les fréquences relatives ne changent pas. Le doublement de chaque compte, par exemple, double les numérateurs et les dénominateurs dans la moyenne et dans la variance, de sorte que les résultats restent les mêmes. Avec les fréquences $2$, $4$, $2$ au lieu de $1$, $2$, $1$ dans le tableau précédent, la moyenne est toujours $\dfrac{0\cdot2+2\cdot4+8\cdot2}{8}=\dfrac{24}{8}=3$. Deux groupes de tailles différentes ont donc les mêmes mesures sommaires lorsque les valeurs ont les mêmes fréquences relatives. Pour décider quel groupe est le plus réparti, on compare les proportions des valeurs, car le nombre de données seul ne détermine pas la répartition.
:::

## Écart type et changements d’échelle

::::teorema{#deviazione titolo="Unités et transformations"}
L’**écart type** est la racine carrée de la variance, $\sigma=\sqrt{\sigma^2}$. Si les données sont en centimètres, les écarts sont également en centimètres et leurs carrés en centimètres carrés. Par conséquent, la variance a comme unité le carré de l’unité des données, tandis que l’écart type est exprimé dans la même unité que les données.

Une **transformation linéaire** remplace chaque observation $x_j$ par $y_j=ax_j+b$. Le nombre $a$ multiplie toutes les données, par exemple $a=10$ lorsque l’on passe de centimètres à millimètres. Le nombre $b$ est ajouté à toutes les données, par exemple pour corriger le zéro d’un instrument. La moyenne devient $a\bar x+b$. Le symbole $|a|$ indique la **valeur absolue** de $a$, c’est-à-dire le nombre $a$ pris sans son signe, par exemple $|-2|=2$.

$$
\begin{aligned}
y_j-\bar y&=a(x_j-\bar x),\\[5pt]
\sigma_y^2&=a^2\sigma_x^2,\qquad
\sigma_y=|a|\sigma_x.
\end{aligned}
$$

:::dimostrazione
La somme des nouvelles données est $a\sum_j x_j+Nb$, car chaque observation est multipliée par $a$ et augmentée par $b$. La division par $N$ donne $\bar y=a\bar x+b$.

La constante $b$ apparaît à la fois dans la valeur transformée et dans sa moyenne, donc elle annule dans l’écart :
$$
y_j-\bar y=(ax_j+b)-(a\bar x+b)=a(x_j-\bar x).
$$
Chaque écart est multiplié par $a$, donc son carré est multiplié par $a^2$. La moyenne des écarts carrés est multipliée par le même facteur, soit $\sigma_y^2=a^2\sigma_x^2$. Prendre la racine carrée donne $\sigma_y=\sqrt{a^2}\,\sigma_x=|a|\sigma_x$, parce que la racine carrée d’un nombre est toujours positive ou zéro.
:::

Avec $a>0$ la transformation préserve l’ordre des données, de sorte que les rangs sont toujours occupés par les mêmes observations transformées. La médiane devient $aM_e+b$ et l’image interquartile est multipliée par $a$. Avec $a<0$, l’ordre est inversé, et la médiane devient toujours $aM_e+b$.
::::

:::esempio{titolo="Correction de zéro ou changement d’unité"}
Les longueurs $2,4,6$ centimètres ont des $4$ et des $\dfrac{(-2)^2+0^2+2^2}{3}=\dfrac{8}{3}$ centimètres carrés de variance. En millimètres, chaque longueur est multipliée par $10$, de sorte que les données deviennent $20,40,60$. La moyenne est de $10\cdot4=40$ et la variance est de $10^2\cdot\dfrac83=\dfrac{800}{3}$ millimètres carrés, parce que le changement d’unité a multiplié les distances de la moyenne par dix. Si un calibrage ajoute des millimètres $3$ à chaque mesure, les données deviennent $23,43,63$ et la nouvelle moyenne est $43$. Les écarts sont toujours de $-20$, $0$ et $20$, de sorte que les distances par rapport au centre ne changent pas.

::grafico{xmin=-2 xmax=70 ymin=-0.3 ymax=2.8 nomi="x," punti="20,1;40,1;60,1;23,2;43,2;63,2" linee="20,1 60,1;23,2 63,2" etichette="5,1.17,A;5,2.17,B" titolo="Les mesures A en millimètres et B ajustées de 3 millimètres présentent les mêmes écarts par rapport à leurs moyennes respectives."}
:::

:::attenzione
La règle $\sigma_y^2=a^2\sigma_x^2$ est maintenue lorsque la même transformation est appliquée à toutes les données. Pour $4,4,4,4$, la variance est zéro. Si seule la dernière observation est doublée, on obtient $4,4,4,8$, le nouveau centre est $\dfrac{20}{4}=5$ et la variance devient $\dfrac{1+1+1+9}{4}=3$, différente de $2^2\cdot0=0$. En doublant toutes les observations, on obtient quatre fois $8$, et la variance reste nulle. Avant d’appliquer la règle du facteur carré, on vérifie donc à quelles observations se réfère le changement.
:::

## Information perdue lors du regroupement des valeurs

:::osservazione{#riepilogo titolo="Estimer une valeur à partir des centres de classe"}
Les listes $A$ : $1,2,6,7$ et $B$ : $3,3,5,5$ ont deux observations dans $[0,4)$ et deux dans $[4,8)$. Les classes sont regroupées en classes et donnent donc le même tableau et le même histogramme. Les deux ont la moyenne $4$, alors que leurs variances diffèrent :
$$
\sigma_A^2=\frac{(-3)^2+(-2)^2+2^2+3^2}{4}=\frac{26}{4},\qquad
\sigma_B^2=\frac{(-1)^2+(-1)^2+1^2+1^2}{4}=1.
$$
Les écarts carrés dépendent des valeurs à l’intérieur des classes, que la table ne enregistre pas.

::grafico{xmin=-0.7 xmax=9.0 ymin=-0.35 ymax=5.1 nomi="x," punti="1,3;2,3;6,3;7,3;3,0.9;3,1.9;5,0.9;5,1.9" segmenti="4,0,4,4.7" etichette="0.45,3.5,A;0.45,1.6,B;4.24,4.45,4" titolo="Les deux distributions ont deux observations par classe, avec des distances différentes du centre"}

Si seul le tableau est connu, la **Moyenne** de chaque classe, c’est-à-dire la moyenne de ses deux paramètres, est utilisé comme valeur représentative : $\dfrac{0+4}{2}=2$ pour $[0,4)$ et $\dfrac{4+8}{2}=6$ pour $[4,8)$. Cela revient à calculer les mesures sommaires pour la liste $2,2,6,6$, qui a une moyenne $4$ et une variance $\dfrac{4+4+4+4}{4}=4$. Le résultat est une approximation, car les données individuelles ne peuvent pas être reconstruites à partir du tableau. Le moyen peut changer aussi pendant que l’histogramme reste le même. Par exemple, les mesures $3,3,7,7$ tombent toujours deux fois par classe et ont une moyenne $5$. Les mesures sommaires sont donc exactes lorsque les données sont individuelles ou regroupées en valeurs égales, et approximatives lorsque les données sont collectées en classes.
:::
