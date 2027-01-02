---
titolo: "Données et statistique descriptive"
sommario: "Collecte de données, calcul des fréquences et lecture de graphiques et d’histogrammes. Description d’une série statistique par la moyenne, la médiane, le mode et les mesures de dispersion."
---

## Ce qui est observé

:::definizione{#dati titolo="Population, échantillon et variable"}
Une enquête statistique recueille des informations sur un groupe de personnes ou d’objets afin des décrire avec des chiffres. Chaque personne ou objet sur lequel l’information est recueillie est une **unité statistique**.

Le **population** est l’ensemble de toutes les unités de l’enquête. Lorsque seule une partie de la population est observée, les unités observées constituent l’**échantillon**. La **variable**, également appelé le caractère, est la propriété mesurée ou enregistrée pour chaque unité. Ses **valeurs ou catégories** est le résultat que la variable peut prendre. Pour la variable « moyens de transport », les catégories sont, par exemple, la bicyclette, l’autobus et le train.

L’objectif est d’étudier la façon dont les élèves inscrits à une école y voyagent en octobre. La population est composée de tous les étudiants inscrits et l’unité statistique est l’étudiant. Pour chaque étudiant observé, trois variables sont enregistrées :

- les moyens de transport habituels ;
- le nombre de modifications ;
- le temps de déplacement en minutes.

Si les temps sont mesurés chaque matin, le même élève fournit plus d’une observation, une pour chaque voyage. Par conséquent, pour le décompte final, il est précisé s’il s’agit de voyages ou d’étudiants.
:::

:::esempio{titolo="Mesure et enregistrement"}
Les variables sont de deux sortes.

- Une variable **catégorique** (qualitative) a des mots ou des catégories comme ses résultats. C’est **nominal** si les catégories n’ont pas d’ordre et **ordinaux** si elles le font.
- Une variable **quantitatif** a des chiffres comme ses valeurs. C’est **discret** s’il prend des valeurs distinctes, comme les nombres entiers obtenus en comptant. Il est **continu** s’il peut prendre n’importe quelle valeur dans un intervalle, comme une durée ou une longueur.

Dans l’enquête sur les voyages :

- le moyen de transport habituel est **catégorie**, car les vélos, les autobus et les trains sont des catégories sans commande ;
- une cote exprimée en tant que mauvaise, adéquate ou bonne est catégorique, car la mauvaise vient avant que la bonne et adéquate vient avant la bonne ;
- le nombre de modifications est quantitatif discret, car il prend des valeurs entières : $0$, $1$, $2$,... ;
- le temps de déplacement est quantitatif continu, car il peut prendre n’importe quelle valeur positive dans un intervalle, même lorsque le questionnaire l’enregistre à la minute entière la plus proche.

Un temps enregistré en $12$ minutes, arrondi à la minute la plus proche, correspond à une durée allant de $11.5$ minutes, inclusivement, à $12.5$ minutes, exclusive. Demi-minutes sont arrondies, donc $11.5$ devient $12$ et $12.5$ devient $13$.
:::

:::attenzione
Pour enregistrer les données plus rapidement, des codes peuvent être attribués au moyen de transport : $1$ pour vélo, $2$ pour bus, $3$ pour train. Ces numéros sont des étiquettes. Les codes d’échange $1$ et $3$ laissent les trajets inchangés, tandis que la moyenne des codes change. Avec deux voyages à vélo et un en train, la moyenne des codes est
$$
\frac{1+1+3}{3}=\frac53,
$$
et avec les codes échangés, il devient
$$
\frac{3+3+1}{3}=\frac73.
$$
La moyenne des codes dépend donc du codage choisi. Les chiffres ou les proportions de chaque moyen de transport restent significatifs.
:::

## Fréquences et dénominateurs

:::definizione{#frequenze titolo="Fréquences absolues et relatives"}
La **fréquence absolue** d’une valeur ou d’une catégorie est le nombre de fois qu’il se produit dans les données. Il est écrit $n_i$, où l’index $i$ numérote les catégories : $n_1$ pour la première, $n_2$ pour la seconde, et ainsi de suite. Le **Total général** $N$ est le nombre de toutes les observations. La **fréquence relative** $f_i$ est la fréquence absolue divisée par le total $N>0$, c’est-à-dire la partie du total qui a cette valeur ou cette catégorie.

Les catégories sont **disjoint**, ce qui signifie qu’aucune observation n’appartient à deux catégories, et **exhaustive**, ce qui signifie que chaque observation appartient à une catégorie. Avec ces deux conditions, chaque observation est comptée exactement une fois.

Le symbole $\sum$ (sigma majuscule, lettre grecque) indique une somme. L’expression $\sum_i n_i$ est lue « somme de la $n_i$ » et égale $n_1+n_2+\cdots$, jusqu’à la dernière catégorie.

$$
N=\sum_i n_i,\qquad
f_i=\frac{n_i}{N},\qquad
\sum_i f_i=\frac{\sum_i n_i}{N}=1.
$$

Un **Pourcentage** est obtenu par le calcul de $100f_i$ et l’ajout du symbole $\%$. Par exemple, $f_i=0.4$ correspond à $40\%$. Si le total est zéro, aucune fréquence relative ne peut être calculée, car la division par zéro n’est pas définie.

La **fréquence cumulative** d’une valeur est le nombre d’observations inférieur ou égal à cette valeur. Elle est obtenue en ajoutant la fréquence de cette valeur et la fréquence de toutes les valeurs qui la précèdent. Les fréquences cumulatives ont un sens lorsque les valeurs ont un ordre. Nous pouvons demander combien d’élèves ont lu au plus deux livres ou combien d’évaluations étaient au moins adéquates. Les moyens de transport, par contre, n’ont pas de commande, de sorte que la liste des bicyclettes ou des autobus d’abord modifierait arbitrairement les dénombrements cumulatifs.
:::

:::esempio{titolo="Lire un tableau de fréquences"}
Vingt élèves ont enregistré le nombre de livres qu’ils lisent en un mois, donc $N=20$. La rangée de comptage montre que les étudiants de $8$ lisent exactement deux livres. Leur fréquence relative est $\dfrac{8}{20}=0.4=40\%$. La rangée cumulative montre que les élèves de $16$ lisent au plus deux. La proportion correspondante est $\dfrac{16}{20}=80\%$.

| Livres lus | $0$ | $1$ | $2$ | $3$ |
|---|---:|---:|---:|---:|
| Fréquence absolue | $3$ | $5$ | $8$ | $4$ |
| Fréquence relative | $15\%$ | $25\%$ | $40\%$ | $20\%$ |
| Fréquence cumulée absolue | $3$ | $8$ | $16$ | $20$ |

Dans le diagramme à barres, l’axe horizontal indique le nombre $x$ de livres, et la hauteur de chaque barre est le nombre $n$ d’élèves avec cette valeur.

::grafico{assi=0 xmin=-1.2 xmax=4.15 ymin=-1.3 ymax=10 vettori="-0.62,0,3.95,0;-0.62,0,-0.62,9.5" poligoni="-0.19,0 0.19,0 0.19,3 -0.19,3;0.81,0 1.19,0 1.19,5 0.81,5;1.81,0 2.19,0 2.19,8 1.81,8;2.81,0 3.19,0 3.19,4 2.81,4" etichette="-0.10,3.55,3;0.9,5.55,5;1.9,8.55,8;2.9,4.55,4;-0.1,-0.75,0;0.9,-0.75,1;1.9,-0.75,2;2.9,-0.75,3;3.78,-0.75,x;-0.93,9.45,n" titolo="$x$ est le nombre de livres et $n$ le nombre d’étudiants avec cette valeur"}

Le nombre cumulatif augmente en ajoutant le nombre de la colonne suivante à chaque fois :
$$
\begin{aligned}
&\text{jusqu’à } 0: && 3,\\[3pt]
&\text{jusqu’à } 1: && 3+5=8,\\[3pt]
&\text{jusqu’à } 2: && 8+8=16,\\[3pt]
&\text{jusqu’à } 3: && 16+4=20.
\end{aligned}
$$
Le cumul jusqu’à la valeur $x$ est écrit $N(x)$, donc $N(1)=8$ et $N(2)=16$. Si on ne nous donnait que la ligne cumulative, la fréquence pour $2$ serait la différence $N(2)-N(1)=16-8=8$. Le dernier cumul correspond au total $N=20$.

Dans le deuxième graphique, le nombre cumulatif $N(x)$ reste constant entre deux valeurs observées et augmente avec un saut à chacune d’elles. La hauteur du saut est la fréquence de cette valeur. Le point rempli montre la valeur du nombre cumulatif au saut, et le point ouvert la valeur du nombre cumulatif avait juste avant le saut.

::grafico{xmin=-0.55 xmax=4.2 ymin=-0.65 ymax=22 nomi="x,N(x)" linee="-0.48,0 0,0;0,3 1,3;1,8 2,8;2,16 3,16;3,20 3.9,20" punti="0,0,vuoto;0,3,pieno;1,3,vuoto;1,8,pieno;2,8,vuoto;2,16,pieno;3,16,vuoto;3,20,pieno" etichette="0.23,4.3,3;1.25,9.4,8;2.24,17.4,16;3.30,20.7,20" titolo="Le saut à $x=2$ ajoute les élèves qui lisent exactement deux livres"}
:::

:::osservazione
Deux groupes d’étudiants sont comparés :

- dans le premier groupe d’élèves de $9$ du cycle $18$ à l’école ;
- dans le deuxième groupe d’élèves de $12$ du cycle $30$ à l’école.

Le deuxième groupe a plus de cyclistes, parce que $12>9$. Les proportions de cyclistes sont toutefois de
$$
\frac{9}{18}=\frac12=0.5,\qquad \frac{12}{30}=\frac25=0.4,
$$
Ainsi, la proportion est plus élevée dans le premier groupe. Pour comparer la fréquence du cyclisme en deux groupes de tailles différentes, les proportions sont donc comparées, calculées sur le total de son propre groupe.
:::

## Diagrammes en barres, diagrammes circulaires et échelles

:::osservazione{#grafici titolo="Lecture de l’axe vertical"}
Un **Tableau à barres** est un graphique qui dessine une barre séparée pour chaque valeur ou catégorie. Les valeurs ou catégories se situent le long de l’axe horizontal. La hauteur de la barre est la fréquence de cette valeur, absolue (un nombre) ou relative (une proportion), et est lue à partir de l’axe vertical. Avant de lire une hauteur, on vérifie l’étiquette de l’axe vertical, de son unité et de la distance numérique entre deux tiques, c’est-à-dire entre deux marques numérotées sur l’axe. Ce contrôle distingue une valeur de la variable, lue sur l’axe horizontal, de la fréquence avec laquelle elle a été observée, lue sur l’axe vertical.
:::

:::esempio{titolo="Les mêmes données sur deux échelles"}
Une bibliothèque prête des livres $48$ en une semaine et $54$ en une semaine. Dans le premier graphique, $s$ est la semaine, $n$ le nombre de prêts, et l’échelle verticale commence à zéro. La comparaison donne
$$
54-48=6\ \text{plus de prêts},\qquad \frac{54}{48}=\frac{54\div6}{48\div6}=\frac98.
$$

::grafico{xmin=-0.3 xmax=3.3 ymin=0 ymax=60 nomi="s,n" poligoni="0.73,0 1.27,0 1.27,48 0.73,48;1.73,0 2.27,0 2.27,54 1.73,54" etichette="0.87,51,48;1.87,57,54" titolo="Nombre de prêts à la semaine $s$, avec un niveau de référence zéro"}

Dans le deuxième graphique, l’axe vertical commence à $45$. Seules les parties supérieures des deux barres sont visibles :
$$
48-45=3,\qquad 54-45=9.
$$
La deuxième partie visible est $\dfrac93=3$ fois plus élevée que la première, alors que le rapport des nombres est toujours $\dfrac98$. Le deuxième graphique souligne l’écart parce qu’il consacre le même espace vertical à un intervalle de valeurs plus petit.

::grafico{xmin=-0.3 xmax=3.3 ymin=45 ymax=56.5 nomi="s,n" poligoni="0.73,45 1.27,45 1.27,48 0.73,48;1.73,45 2.27,45 2.27,54 1.73,54" etichette="0.87,48.55,48;1.87,54.65,54" titolo="Les mêmes effectifs avec une échelle qui commence à 45 prêts"}
:::

:::esempio{titolo="Du comptage à l’angle"}
Un **graphique circulaire** divise un cercle en secteurs, un pour chaque valeur ou catégorie. Un secteur est la partie du cercle entre deux rayons. L’angle du secteur est écrit $\alpha_i$ (alpha, une lettre grecque) et égale
$$
\alpha_i=360^\circ\cdot f_i,
$$
parce que le tour complet mesure $360^\circ$ et chaque catégorie en prend la même fraction que celle qu’elle a parmi les observations.

Quarante étudiants choisissent une des activités $A$, $B$ et $C$, avec $20$, $10$ et $10$ votes.
$$
\begin{aligned}
A:&\quad f=\frac{20}{40}=\frac12, && \alpha=360^\circ\cdot\frac12=180^\circ,\\[5pt]
B:&\quad f=\frac{10}{40}=\frac14, && \alpha=360^\circ\cdot\frac14=90^\circ,\\[5pt]
C:&\quad f=\frac{10}{40}=\frac14, && \alpha=360^\circ\cdot\frac14=90^\circ.
\end{aligned}
$$
Les trois angles se résument à $180^\circ+90^\circ+90^\circ=360^\circ$, un tour complet. Dans le graphique $A$, on prend la moitié supérieure du cercle, et $B$ et $C$ un quart chacun dans la moitié inférieure.

::grafico{assi=0 uguale=1 xmin=-1.3 xmax=1.3 ymin=-1.22 ymax=1.22 curve="cos(t),sin(t),0,6.2832" poligoni="-1,0 -0.966,0.259 -0.866,0.5 -0.707,0.707 -0.5,0.866 -0.259,0.966 0,1 0.259,0.966 0.5,0.866 0.707,0.707 0.866,0.5 0.966,0.259 1,0" linee="-1,0 1,0;0,0 0,-1" etichette="-0.25,0.43,A 180°;-0.65,-0.45,B 90°;0.18,-0.45,C 90°" titolo="Chaque angle de secteur est proportionnel au nombre de voix"}
:::

## Classes et histogrammes

:::definizione{#istogrammi titolo="Pourquoi l’aire du rectangle est-elle importante ?"}
Une variable continue, telle qu’une durée, prend de nombreuses valeurs différentes. Pour les résumer, ils sont regroupés en **classes**, c’est-à-dire des intervalles de valeurs consécutives. La notation $[a_i,b_i)$ indique les valeurs $x$ avec $a_i\le x<b_i$. Le signe $[$ montre que le paramètre $a_i$ est inclus, et le signe $)$ indique que le paramètre $b_i$ est exclu. Par exemple, la classe $[0,3)$ contient $0$ et $2.9$, tandis que la valeur $3$ appartient à la classe $[3,9)$ suivante. Cette convention attribue chaque valeur limite à une seule classe.

Un **histogramme** représente les classes avec des rectangles adjacents. La base de chaque rectangle est la **largeur** de la classe, c’est-à-dire la différence $h_i=b_i-a_i$ entre ses deux paramètres. Le nombre d’observations $n_i$ dans la classe est représenté par l’**aire** du rectangle. La surface est la hauteur du temps de base, donc la hauteur est la **densité de fréquence absolue** $d_i$, c’est-à-dire le nombre d’observations par unité de largeur.

$$
h_i d_i=n_i,\qquad d_i=\frac{n_i}{h_i}.
$$

Si la largeur est mesurée en minutes, la densité est mesurée en observations par minute. Le produit des minutes et des observations par minute est donc un compte. On peut aussi dessiner un histogramme de densité relative en utilisant $\dfrac{f_i}{h_i}$ comme hauteur. Dans ce cas, l’aire de chaque rectangle est la fréquence relative de la classe, de sorte que les zones se résument à une.
:::

:::esempio{titolo="Le plus haut rectangle et la plus grande classe"}
Nous enregistrons les temps d’attente $30$ en quelques minutes. Un temps de $3$ appartient à la deuxième classe, car la première classe $[0,3)$ exclut $3$.

| Durée (min) | Largeur (min) | Attendez | Densité (attentes/min) |
|---|---:|---:|---:|
| $[0,3)$ | $3$ | $12$ | $4$ |
| $[3,9)$ | $6$ | $18$ | $3$ |

Les hauteurs des rectangles sont les densités, trouvées en divisant les attentes par la largeur :
$$
d_1=\frac{12}{3}=4,\qquad d_2=\frac{18}{6}=3.
$$

::grafico{xmin=-0.8 xmax=10.2 ymin=-0.35 ymax=5.45 nomi="t,d" poligoni="0,0 3,0 3,4 0,4;3,0 9,0 9,3 3,3" linee="0,4 3,4 3,0;3,3 9,3 9,0" etichette="0.74,2.18,12 attendues;4.55,1.48,18 attendues" titolo="$t$ est mesuré en minutes et $d$ en attente par minute"}

Le rectangle à gauche est plus grand mais a une surface $3\cdot4=12$. Celui de droite a l’aire $6\cdot3=18$, donc il représente plus d’attentes. La plus grande classe est la deuxième, même si son rectangle est inférieur.

En utilisant les nombres comme hauteurs, on obtient les zones $3\cdot12=36$ et $6\cdot18=108$. Le rapport visible serait $\dfrac{108}{36}=3$, alors que le rapport d’attente correct est $\dfrac{18}{12}=1.5$. Avec des largeurs égales, comparer des hauteurs ou des zones donnerait le même rapport, car les largeurs égales s’annulent.
:::

:::osservazione{titolo="Seuils aux bornes et à l’intérieur des classes"}
Le tableau montre que $12$ attend exactement moins de trois minutes, car le seuil $3$ coïncide avec la limite entre les deux classes. Le seuil de cinq minutes, en revanche, se trouve dans la deuxième classe $[3,9)$. Le $12$ attend en première classe dure certainement moins de cinq minutes. Du $18$ attend dans la deuxième classe, n’importe où de aucun à tous peuvent durer moins de cinq minutes. Sans les valeurs individuelles, le nombre pourrait donc varier de $12$ à $12+18=30$. L’histogramme regroupe les observations, et chaque rectangle, aussi grand que sa classe, représente la densité de sa classe dans son ensemble.

Le temps d’attente total dépend également des valeurs dans chaque classe. Les listes $1,1,4,4$ et $2,2,8,8$ donneraient le même histogramme en utilisant les deux classes du tableau, car chaque classe contiendrait deux attentes. Leurs moyens seraient toutefois :
$$
\frac{1+1+4+4}{4}=\frac{10}{4},\qquad \frac{2+2+8+8}{4}=\frac{20}{4}
$$
minutes. Si seules les fréquences de classe ont été conservées, la moyenne exacte peut avoir été perdue.
:::


## Moyenne arithmétique et moyenne pondérée

::::teorema{#media titolo="De la somme des valeurs à la moyenne"}
La **moyenne arithmétique** des observations numériques $N>0$ est leur somme divisée par $N$. Les observations sont écrites $x_1,x_2,\ldots,x_N$ et la moyenne $\bar x$, lire « $x$ bar ». Pour les données $3,5,10$, la moyenne est $\bar x=\dfrac{3+5+10}{3}=\dfrac{18}{3}=6$.

Lorsqu’une valeur est répétée, la somme peut être raccourcie avec une multiplication. Pour les données $2,2,2,5$, la somme $2+2+2+5$ est égale à $2\cdot3+5\cdot1=11$. Dans une table de fréquence, chaque valeur $v_i$ est fournie avec sa fréquence $n_i$, et la valeur contribue à la somme du produit $v_i n_i$. Le calcul résultant est appelé une **moyenne pondérée**, car chaque valeur compte autant que sa fréquence, aussi appelée son poids.

$$
\bar x=\frac{x_1+\cdots+x_N}{N}
=\frac{\sum_i v_i n_i}{\sum_i n_i}.
$$

:::dimostrazione
Les **Résumés** sont les nombres ajoutés. Dans la somme $x_1+\cdots+x_N$ la valeur $v_i$ se produit en $n_i$ terme de la sommes.

En regroupant ces montants égaux, la valeur $v_i$ contribue à la somme $v_i n_i$.

L’ajout des contributions de toutes les valeurs distinctes donne le numérateur $\sum_i v_i n_i$.

Chaque observation est comptée en une seule fréquence, de sorte que le nombre de terme de la sommes est $\sum_i n_i=N$.

Le numérateur et le dénominateur sont donc les mêmes que si la liste complète avait été utilisée, de sorte que les deux fractions sont égales.
:::
::::

:::esempio{titolo="La moyenne comme point d’équilibre"}
Les données $1,1,4,4,4,7$ contiennent la valeur $1$ deux fois, la valeur $4$ trois fois, et la valeur $7$ une fois. La moyenne pondérée est la suivante :
$$
\bar x=\frac{1\cdot2+4\cdot3+7\cdot1}{6}=\frac{2+12+7}{6}=\frac{21}{6}=\frac72=3.5.
$$
Le résultat se situe entre le $1$ minimum et le $7$ maximum, bien qu’il ne se produise pas dans les observations.

L’**écart** d’une observation de la moyenne est la différence entre l’observation et la moyenne. Si les valeurs sont des positions sur la droite graduée, les écarts mesurent les distances de $3.5$, avec un signe moins à gauche.

- À gauche de $3.5$, il y a les deux observations égales à $1$, chacune à la distance $2.5$. Leur contribution est $2\cdot2.5=5$.
- À droite, il y a les trois observations égales à $4$, à la distance $0.5$, et l’observation $7$, à la distance $3.5$. Les contributions sont de $3\cdot0.5=1.5$ et $3.5$, avec la somme $5$.

Les deux contributions sont égales, donc la somme des écarts est $-5+5=0$. Dans le graphique, chaque point est une observation et la droite en tirets marque la moyenne.

::grafico{xmin=-0.7 xmax=8.2 ymin=-0.4 ymax=4.2 nomi="x," punti="1,1;1,2;4,1;4,2;4,3;7,1" segmenti="3.5,0,3.5,3.35" etichette="2.55,3.55,3.5" titolo="Chaque point est une observation. Les distances à droite et à gauche de l’équilibre $3.5$."}
:::

:::esempio{titolo="Réunir deux groupes"}
Huit enfants prennent en moyenne $12$ minutes pour atteindre un terrain de sport, et douze autres en moyenne $7$ minutes. Les groupes sont disjoints, ce qui signifie qu’aucun enfant n’appartient aux deux. Le nombre d’enfants dans le groupe qui multiplie chaque moyenne donne le total des temps de déplacement :
$$
\begin{aligned}
\text{premier groupe :}&\quad 8\cdot12=96\ \text{minutes},\\[5pt]
\text{Deuxième groupe :}&\quad 12\cdot7=84\ \text{minutes},\\[5pt]
\text{Tout le monde :}&\quad \frac{96+84}{8+12}=\frac{180}{20}=9\ \text{minutes}.
\end{aligned}
$$
La moyenne simple des deux moyennes, $\dfrac{12+7}{2}=9.5$, donnerait à chaque groupe le même poids, alors que le deuxième groupe contient plus d’observations. C’est pourquoi la moyenne combinée est plus proche de $7$.
:::

:::osservazione
Multiplier les deux côtés de $\bar x=\dfrac{\sum_i x_i}{N}$ par $N$ donne $N\bar x=\sum_i x_i$. Cette égalité est une **identité**, ce qui signifie qu’elle détient pour tout ensemble de données. Avec elle, la somme peut être récupérée de la moyenne quand une valeur est manquante. Si trois valeurs ont la moyenne $10$, leur somme est $3\cdot10=30$. Si deux d’entre eux additionnent jusqu’à $18$, le troisième est $30-18=12$.

L’identité montre également que les écarts par rapport à la moyenne s’additionnent à zéro :
$$
\sum_i (x_i-\bar x)=\sum_i x_i-N\bar x=0.
$$

Si $b$ est ajouté à chaque valeur, chacun des terme de la sommes $N$ augmente de $b$. La somme augmente donc de $Nb$ et la moyenne augmente de $b$. Si chaque valeur est multipliée par $a$, la somme est également multipliée par $a$, et la moyenne en est ainsi. Les données $2,5,11$ ont une moyenne $6$. L’ajout de $3$ à chaque valeur donne $5,8,14$, avec la moyenne $\dfrac{27}{3}=9=6+3$. Le doublement de chaque valeur donne $4,10,22$, avec $\dfrac{36}{3}=12=2\cdot6$ moyen.

Si chaque valeur se situe entre un minimum $m$ et un maximum $M$, chacun des terme de la sommes $N$ se situe entre $m$ et $M$. La somme se situe donc entre $Nm$ et $NM$. La division par $N>0$ donne $m\le \bar x\le M$. La moyenne se situe donc dans l’intervalle de temps parcouru par les données, et un résultat en dehors de cet intervalle signale une erreur de calcul, comme un mauvais dénominateur.
:::

## Médiane et mode

:::definizione{#mediana-moda titolo="Position centrale et fréquence la plus élevée"}
La **médiane** des données numériques est la valeur dans la position centrale lorsque les données sont triées dans l’ordre croissant. Il est écrit $\operatorname{Med}$. Les répétitions sont comptées dans la commande, de sorte que dans les données $4,4,6$ la valeur $4$ occupe les première et deuxième positions. La valeur dans la position $k$ est écrite $x_{(k)}$.

- Si le nombre de données est impair, $N=2k+1$, prendre la valeur à la position $k+1$. Avec les données $5$, $k=2$ et la position centrale est la troisième : les données $3,8,5,1,9$, triées, deviennent $1,3,5,8,9$, et la médiane est $5$.
- Si l’effectif est pair, $N=2k>0$, on prend la moyenne des valeurs de rangs $k$ et $k+1$. Avec les données $6$, $k=3$ et les positions centrales sont les troisième et quatrième.

Une table de fréquence peut localiser ces positions en utilisant des dénombrements cumulatifs. Une valeur avec la fréquence $n$, précédée d’un nombre cumulatif $c$, occupe les positions $c+1$ à $c+n$.

Un **mode** est une valeur ou une catégorie avec une fréquence maximale, c’est-à-dire une valeur qui se produit plus souvent que toute autre. Plusieurs valeurs ou catégories sont des modes s’ils partagent la même fréquence maximale. On peut également trouver un mode pour les variables catégoriques, car il ne nécessite que des comparaisons de nombres : si les étudiants $5$ font du vélo, $8$ prennent le bus et $2$ prennent le train, le mode est le bus.
:::

:::esempio{titolo="Une médiane entre deux valeurs et deux modes"}
Les données $2,2,4,7,7,9$ ont six observations, donc $N=6=2\cdot3$ et les positions centrales sont les troisième et quatrième. Les postes sont lus à partir des dénombrements cumulatifs :

- la valeur $2$ a un nombre cumulatif $2$ et occupe les première et deuxième positions ;
- le nombre cumulatif va de $2$ à $3$ à $4$, donc $4$ est la troisième valeur ;
- la valeur $7$ occupe les positions quatre et cinq, donc la quatrième valeur est $7$ ;
- la valeur $9$ occupe la sixième position.

La médiane est
$$
\operatorname{Med}=\frac{x_{(3)}+x_{(4)}}{2}=\frac{4+7}{2}=5.5.
$$
La fréquence maximale est de deux, atteinte par les valeurs $2$ et $7$, de sorte que les données ont deux modes.

::grafico{xmin=-0.7 xmax=10.2 ymin=-0.4 ymax=3.4 nomi="x," punti="2,1;2,2;4,1;7,1;7,2;9,1" segmenti="5.5,0,5.5,2.2" etichette="4.64,2.43,5.5" titolo="Les deux valeurs centrales sont $4$ et $7$, de chaque côté de la médiane"}

Maintenant la valeur $9$ est remplacée par $21$. La valeur $21$ occupe toujours la sixième position, de sorte que les deux valeurs centrales et les deux fréquences les plus élevées sont inchangées, de même que la médiane et les modes. La somme des données, cependant, augmente de $21-9=12$, de sorte que la moyenne augmente de $\dfrac{21-9}{6}=2$. Une valeur extrême peut donc changer la moyenne beaucoup plus que la médiane lorsque sa position dans l’ordre reste la même.
:::

## Étendue et extrêmes

:::definizione{#dispersione titolo="Ensemble image"}
Le **Étendue** d’un ensemble de données indique la dispersion des valeurs, c’est-à-dire la distance entre elles. L’**ensemble image**, écrit $R$, est le maximum moins le minimum : pour les données $3,8,5$, il est $R=8-3=5$. Il est exprimé dans la même unité que les données, donc pour les temps en minutes il est en minutes.

L’image dépend de deux observations seulement, le minimum et le maximum. Par conséquent, il change immédiatement lorsqu’un extrême se déplace et peut rester le même lorsque les valeurs entre les changements. Les données $3,4,8$ et $3,7,8$ ont toutes les deux $R=8-3=5$.
:::

:::esempio{titolo="Même moyenne, dispersions différentes"}
Les données $6,7,8$ et $2,7,12$ ont toutes deux une moyenne et une médiane $7$. Le premier groupe se trouve dans un intervalle de largeur $8-6=2$, et le second occupe un intervalle de largeur $12-2=10$. Les deux rangées du graphique partagent un axe de valeur unique, de sorte que leurs distances sont comparables, et la droite en tirets marque le centre commun $7$.

::grafico{xmin=-0.8 xmax=13.2 ymin=-0.35 ymax=3.3 nomi="x," punti="6,2;7,2;8,2;2,1;7,1;12,1" linee="6,2 8,2;2,1 12,1" segmenti="7,0,7,2.6" etichette="2.55,2.2,premier;2.55,1.2,deuxième;6.47,2.77,7" titolo="La droite en tirets marque un centre commun pour deux gammes différentes"}

À l’inverse, $2,3,3,3,12$ et $2,7,10,11,12$ ont la même image de $12-2=10$ mais les médianes $3$ et $10$. Un ensemble de données est donc mieux décrit par une valeur centrale ainsi qu’une mesure de la propagation et, si possible, par les données elles-mêmes ou leur tracé.
:::

## Comment les données sont collectées

:::osservazione{#rilevazione titolo="Qui peut faire partie de l’échantillon ?"}
Le lieu où les données sont recueillies décide qui peut entrer dans l’échantillon. Une enquête sur les voyages effectuée seulement à côté du porte-vélos de l’école atteint plus facilement les cyclistes. Si d’autres entrevues sont menées au même endroit, la plupart des personnes interrogées sont toujours cyclistes, de sorte que la préférence dans la sélection reste en place. Pour décrire l’ensemble de l’école, on peut choisir un groupe d’élèves parmi les listes de cours et communiquer avec les élèves qui voyagent d’autres façons.

Le moment de la collecte influe également sur les données. Si le but est d’estimer le nombre d’élèves qui marchent habituellement, un jour de pluie ne décrit que les voyages de ce jour-là. La collecte de données sur plusieurs jours, dans des conditions météorologiques différentes, répond à la question sur le comportement habituel. Enfin, la question d’enquête offre une réponse à chaque élève lorsqu’elle comprend toutes les réponses pertinentes, par exemple lorsqu’elle distingue « bus seulement » de « bus et train ».
:::

:::esempio{titolo="Réponses valides et réponses manquantes"}
Des étudiants de $50$ invités à un sondage, $32$ répond et $50-32=18$ ne le font pas. Le **taux de réponse** est la proportion des invités qui ont répondu, c’est-à-dire $\dfrac{32}{50}=64\%$. Parmi les répondants, $16$ signale avoir marché à l’école. Le $50\%$ est donc la proportion parmi les répondants, car
$$
\frac{16}{32}=\frac12=50\%
$$
a le dénominateur $32$. Pour les non-répondants $18$, le moyen de transport est inconnu, de sorte que parmi toutes les personnes invitées, seulement deux limites sont connues :
$$
\begin{aligned}
\text{pas de promenades non-répondantes :}&\quad \frac{16}{50}=32\%,\\[5pt]
\text{tous les non-répondants marchent :}&\quad \frac{16+18}{50}=\frac{34}{50}=68\%.
\end{aligned}
$$
Dans le graphique, le rectangle représente les invités $50$ : à gauche, les réponses $32$, divisées en $16$ et $16$ par d’autres moyens, à droite, les non-répondants $18$.

::grafico{assi=0 xmin=-1.0 xmax=51.0 ymin=-0.35 ymax=3.65 linee="0,0 50,0 50,2 0,2 0,0;16,0 16,2;32,0 32,2" poligoni="0,0 16,0 16,2 0,2" etichette="3.4,0.95,16 à pied;18.0,0.95,16 par d’autres moyens;34.1,0.97,18 manquants;1.1,2.65,32 réponses;34.1,2.65,non-répondants" titolo="Les étudiants qui ont répondu sont les seuls dont le moyen de transport est connu"}
:::

:::osservazione{#controlli titolo="À quelle question l’indicateur choisi permet-il de répondre ?"}
Le même ensemble de données est résumé de différentes manières selon la question.

- Pour planifier les places dans un bus, ce qui compte, c’est le nombre d’élèves qui le prennent, c’est-à-dire une fréquence absolue.
- Pour comparer la fréquence du bus dans deux écoles avec un nombre d’élèves différent, les proportions sont utilisées, c’est-à-dire les fréquences relatives.
- Pour décrire un temps de trajet typique, la médiane est comparée à la moyenne, et on vérifie si quelques très longs trajets expliquent la différence.

Le dénominateur, l’unité et la façon dont les observations ont été recueillies sont lus parallèlement au résultat.
:::
