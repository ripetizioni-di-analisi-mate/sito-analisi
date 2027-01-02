---
titolo: "Données, fréquences et graphiques"
sommario: "Recueillir des données sur les unités statistiques, puis interpréter les effectifs et les fréquences, les tableaux, les distributions empiriques et les histogrammes."
---

La statistique permet de tirer des données recueillies des indicateurs qui décrivent un groupe de personnes ou d’objets. Pour les étudiants d’une université, il peut s’agir, par exemple, du temps moyen de trajet pour se rendre en cours ou du pourcentage d’étudiants qui prennent le bus.

La démarche comporte deux volets. Le premier consiste à résumer les données recueillies à l’aide de tableaux, de graphiques et de quelques indicateurs comme la moyenne. C’est la statistique descriptive, étudiée dans ce chapitre et le suivant. Le second tient au fait qu’il serait souvent trop long et trop coûteux de recueillir des données sur l’ensemble de la population. On interroge donc, par exemple, 200 étudiants sur 12 000. À partir des réponses de ces 200 étudiants, on souhaite estimer le pourcentage d’usagers du bus parmi les 12 000 étudiants et évaluer l’erreur possible sur cette estimation. Ce second volet, appelé inférence statistique, fait l’objet des chapitres 8 à 12. Les chapitres 3 à 7 introduisent les probabilités, qui permettent de mesurer cette erreur.

Ce chapitre part des bases : à qui se réfèrent les données, ce qui a été mesuré et comment les nombres collectés sont lus. Il définit la population et l’échantillon, puis les types de données et les calculs qui ont un sens pour chaque type, et enfin les fréquences, tableaux et graphiques utilisés pour résumer les données. Les indices du chapitre 2, comme la moyenne et la variance, sont calculés à partir de ces fréquences, et les tableaux bidirectionnels retournent dans la probabilité conditionnelle du chapitre 4.

## Populations, unités statistiques et échantillons

:::definizione{#popolazione titolo="Population et échantillon"}
Supposons que l’on veuille savoir combien de temps les étudiants d’une université prennent pour se rendre au campus pendant un semestre donné. Les étudiants inscrits à ce semestre forment le **population** de l’enquête. La population est donc l’ensemble des membres auxquels la question se réfère, et chacun de ces membres est une **unité statistique**. Dans l’exemple, l’unité statistique est un étudiant inscrit.

Pour définir la population, un État qui lui appartient, où et à quelle période. Il se compose ici des étudiants inscrits à cette université au cours du semestre considéré. Lorsque la population est finie, le nombre de ses unités est indiqué par $N$ ; dans l’exemple, $N$ est le nombre d’étudiants inscrits, qui peut être lu à partir de la liste du registraire.

On appelle le recensement le fait d’observer chaque unité. Un recensement coûte du temps et de l’argent, donc généralement seulement certaines unités sont observées. Les unités sélectionnées pour l’observation de l’**échantillon** et le nombre de ses unités, appelé la taille de l’échantillon, sont indiqués par $n$. Si 200 étudiants sont interviewés dans une université avec 12000 étudiants inscrits, alors $N=12000$ et $n=200$.
:::

:::esempio{titolo="Une unité avec plusieurs mesures"}
Une entreprise produit un lot de 300 tuiles et veut vérifier leur masse et leur épaisseur. Il sélectionne 25 tuiles ; pour chacune, il mesure la masse et l’épaisseur en trois points différents. La population est le lot, l’unité statistique est une tuile individuelle, et l’échantillon se compose des 25 tuiles sélectionnées, donc $N=300$ et $n=25$.

Les données sont enregistrées dans un tableau comportant une ligne pour chaque unité et une colonne pour chaque mesure. Il y a ici 25 rangées et quatre colonnes de mesure, à savoir la masse et les trois épaisseurs.

Il y a des mesures d’épaisseur $25\cdot3=75$, mais il n’y a encore que 25 unités, car chaque tuile apparaît avec trois mesures. Pour comparer les tuiles les unes avec les autres, l’une d’entre elles calcule l’épaisseur moyenne de chaque tuile, c’est-à-dire la moyenne de ses trois épaisseurs ; la comparaison utilise donc 25 valeurs, une par tuile. Pour voir combien l’épaisseur varie à l’intérieur d’une seule tuile, on utilise plutôt les trois valeurs de cette tuile.
:::

:::definizione{#parametro-statistica titolo="Paramètre et statistique"}
Dans le lot de 300 tuiles, certaines ont une épaisseur en dehors des limites autorisées par l’entreprise ; ces tuiles sont dites être de tolérance extérieure. La proportion de tuiles en dehors de la tolérance parmi les 300 est un nombre fixe du lot, même si personne ne le sait jusqu’à ce que chaque tuile ait été mesurée. Un **paramètre** est un nombre de ce genre, c’est-à-dire une quantité qui décrit toute la population. À partir du chapitre 5, la population sera également représentée par une formule qui donne la probabilité de chaque valeur possible, appelée modèle. Les nombres qui apparaissent dans cette formule, comme la probabilité $0.03$ qu’une tuile soit une tolérance extérieure, seront également appelés paramètres.

La proportion de tuiles en dehors de la tolérance entre les 25 tuiles sélectionnées, par contre, est calculée à partir des seules données de l’échantillon. Un nombre calculé à partir des observations de l’échantillon est appelé **statistique de l’échantillon** ; en termes mathématiques, il est une fonction des observations de l’échantillon.

Si un autre groupe de 25 tuiles est sélectionné dans le même lot, le paramètre reste le même, car le lot n’a pas changé. La statistique, cependant, peut prendre une valeur différente, parce que différentes tuiles ont été sélectionnées. Par exemple, si 3 carreaux sont à l’extérieur de la tolérance dans le premier échantillon et 1 dans le second, la statistique est égale à $\dfrac{3}{25}=0.12$ dans le premier cas et à $\dfrac{1}{25}=0.04$ dans le second.

Le paramètre est généralement le nombre d’intérêts, mais il est inconnu ; la statistique est connue, parce qu’elle est calculée à partir des données collectées. Une grande partie des cours étudie comment utiliser une statistique d’échantillon pour dire quelque chose de fiable sur le paramètre : c’est le sujet des chapitres sur l’estimation, les intervalles de confiance, et les tests.
:::

:::osservazione
Chaque unité a un identifiant, par exemple le numéro imprimé au dos de la tuile. L’identificateur indique quelles mesures appartiennent à la même unité. La masse et l’épaisseur mesurées sur le carrelage numéro 7, par exemple, forment une paire de données.

Si la colonne de masses et, séparément, la colonne d’épaisseurs sont triées de la plus petite à la plus grande, chaque colonne contient toujours les mêmes valeurs, mais les paires ne correspondent plus aux tuiles. Pour étudier la relation entre deux caractéristiques mesurées sur les mêmes unités, telles que la masse et l’épaisseur, on trie donc des rangées complètes du tableau, de sorte que les paires restent ensemble.
:::

## Variables et échelles de mesure

:::definizione{#caratteri titolo="Variables qualitatives et quantitatives"}
Plusieurs informations peuvent être enregistrées pour chaque étudiant dans le sondage de trajets domiciletravail, par exemple le moyen de transport, la cote donnée au service de transport, le nombre d’absences au cours du semestre et le temps de déplacement. Chacune de ces caractéristiques est une **variable**. La valeur que la variable prend sur une unité particulière, par exemple « bus » ou « 35 minutes », est appelée **valeur** de la variable ; pour une variable catégorique, les valeurs sont également appelées catégories.

Les variables se répartissent en quatre types.

- Une variable est nominalement catégorisée lorsque ses valeurs sont des catégories sans ordre. Le moyen de transport est de ce type, parce que vélo, bus, voiture, et la marche sont des catégories différentes et aucun vient avant les autres.
- Une variable est ordinale par catégorie lorsque ses valeurs sont classées par catégorie. La cote médiocre, adéquate ou excellente est de ce type. L’ordre des niveaux est clair, alors que la distance entre deux niveaux est indéfinie, on ne peut donc pas dire si la distance entre le pauvre et le adéquat est la même que la distance entre le adéquat et l’excellent.
- Une variable est quantitative discrète lorsque ses valeurs sont des nombres qui peuvent être listés l’un après l’autre. Le nombre d’absences est de ce type, car il prend les valeurs entières $0,1,2,\ldots$. L’ensemble de valeurs possibles est fini, ou infini mais listable comme les nombres naturels ; un ensemble infini qui peut être listé de cette façon est appelé comptable.
- Une variable est quantitative continue lorsque ses valeurs sont des nombres et, en principe, chaque valeur dans un intervalle est possible. Le temps de déplacement est de ce type, car un voyage peut durer $31$, $31.5$ ou $31.47$ minutes. La variable reste continue même si, pour plus de commodité, les durées sont enregistrées arrondies à la minute la plus proche.

Le type de variable détermine quels calculs sont significatifs. Pour les moyens de transport, on compte les élèves qui utilisent chaque moyen. Pour la cote, on peut aussi compter combien d’élèves ont donné au moins « adéquat », parce que les valeurs sont commandées. Pour le temps de déplacement, on peut calculer la différence en minutes entre deux voyages, car les valeurs sont des nombres.
:::

:::definizione{#scale-di-misura titolo="Échelles d’intervalle et de rapport"}
Considérons deux températures, $10\,^\circ\mathrm{C}$ et $20\,^\circ\mathrm{C}$. En degrés Celsius leur rapport est $\dfrac{20}{10}=2$, et il est tentant de dire que la deuxième température est deux fois la première. Les mêmes températures en kelvins sont toutefois $283.15\,\mathrm{K}$ et $293.15\,\mathrm{K}$, et leur rapport est $\dfrac{293.15}{283.15}\approx1.04$. Le « double » dépend donc de l’unité choisie, donc il ne décrit pas les températures. Cela se produit parce que le zéro de l’échelle Celsius est fixé par convention à la température à laquelle la glace fond, et $0\,^\circ\mathrm{C}$ est une température comme n’importe quelle autre.

La différence entre les deux températures, par contre, est de $20-10=10$ degrés Celsius et $293.15-283.15=10$ kelvins, donc il reste la même dans les deux unités.

Une variable telle que la température en degrés Celsius est mesurée sur une **échelle d’intervalle**. Sur une échelle d’intervalle, le zéro est choisi par convention, de sorte que les différences entre les valeurs sont significatives et leurs rapports ne le sont pas. La raison peut être vue avec un calcul. Un changement d’unité ou de zéro a la forme $y=ax+b$ avec $a>0$ ; de Celsius à kelvins, par exemple, $a=1$ et $b=273.15$. La différence de deux valeurs devient

$$
y_2-y_1=(ax_2+b)-(ax_1+b)=a(x_2-x_1),
$$

parce que le terme $b$ s’annule. Le rapport $\dfrac{y_2}{y_1}=\dfrac{ax_2+b}{ax_1+b}$ contient toujours $b$, donc il change lorsque le zéro change.

Avec des durées, la situation est différente. Un voyage de $30\,\mathrm{min}$ dure deux fois plus longtemps que celui de $15\,\mathrm{min}$, et en secondes les deux durées deviennent $1800\,\mathrm{s}$ et $900\,\mathrm{s}$, dont le rapport est toujours $\dfrac{1800}{900}=2$. Ici, le zéro n’est pas une convention, car une durée de $0\,\mathrm{min}$ signifie l’absence de durée. Une variable telle que la durée est mesurée sur un **Taux d’échelle**. Sur une échelle de ratio, le zéro indique l’absence de la quantité mesurée, et un changement d’unité a la forme $y=ax$ avec $a>0$ ; de minutes en secondes, par exemple, $a=60$. Si $x_1\ne0$, le ratio reste le même, car

$$
\frac{y_2}{y_1}=\frac{ax_2}{ax_1}=\frac{x_2}{x_1}.
$$

Par conséquent, sur une échelle de ratio, les différences et les ratios sont significatifs. Les échelles d’intervalle et les échelles de ratio sont deux types d’échelle de mesure, c’est-à-dire deux façons d’attribuer des nombres à une variable quantitative.
:::

:::attenzione
Pour traiter les données, les chiffres sont parfois attribués aux catégories d’une variable catégorisée, par exemple 1 à bicyclette et 2 à autobus. Ces numéros ne sont que des étiquettes. Avec une réponse « vélo » et une réponse « bus », le codage $(1,2)$ donne la moyenne $\dfrac{1+2}{2}=1.5$, tandis que le codage $(10,20)$ donne la moyenne $\dfrac{10+20}{2}=15$, même si les réponses sont les mêmes. La moyenne d’une variable nominale dépend donc du codage choisi. Les données catégoriques sont décrites par le nombre de réponses dans chaque catégorie.
:::

## Effectifs et fréquences

:::definizione{#frequenze titolo="Distribution des fréquences"}
Quarante étudiants sont invités à choisir l’une des trois catégories, intitulées A, B et C. Treize élèves choisissent A, 17 choisissent B et 10 choisissent C.

Le nombre d’observations d’une valeur est appelé son **effectif** ; pour la catégorie A, il est 13. La proportion d’observations d’une valeur est appelée **fréquence relative** et est obtenue en divisant la fréquence absolue par le nombre total d’observations ; pour la catégorie A, elle est $\dfrac{13}{40}=0.325$. Le multipliage par 100 donne la fréquence de pourcentage, qui pour A est $32.5\%$.

Dans les symboles, laissez $x_1,\ldots,x_k$ être les valeurs $k$ de la variable et supposez que les observations $n>0$ sont disponibles. La fréquence absolue de la valeur $x_i$ est indiquée par $n_i$, la fréquence relative par $f_i$, et le pourcentage de fréquence est $100 f_i\,\%$. Alors

$$
f_i=\frac{n_i}{n}.
$$

La liste des valeurs avec leurs fréquences est appelée la distribution de fréquence de la variable. Si les valeurs ne se chevauchent pas et couvrent tous les cas, chaque observation apparaît exactement une fois dans les comptes. Par conséquent, la somme des fréquences absolues est le nombre total d’observations et la somme des fréquences relatives est 1:

$$
\sum_{i=1}^k n_i=n,\qquad
\sum_{i=1}^k f_i=\frac{\sum_{i=1}^k n_i}{n}=1.
$$

Dans l’exemple, $13+17+10=40$ et $\dfrac{13}{40}+\dfrac{17}{40}+\dfrac{10}{40}=1$. La somme des nombres peut également être utilisée pour trouver une fréquence absolue manquante. Si seuls les dénombrements de A et B sont connus, le nombre de C est $40-13-17=10$.

Deux pourcentages de fréquences peuvent être comparés de deux façons. Si la proportion d’étudiants qui prennent l’autobus tombe de $25\%$ en un an à $20\%$ l’année suivante, la différence $25-20=5$ est appelée une diminution de 5 **Pourcentage**. La variation relative divise plutôt la différence par la valeur de départ, et équivaut à $\dfrac{25-20}{25}=0.20$, c’est-à-dire $20\%$ de la valeur initiale.

La figure montre les trois chiffres d’un graphique à barres, dans lequel chaque catégorie a une barre aussi haute que son nombre.

::grafico{assi=0 xmin=-0.08 xmax=3.95 ymin=-2.2 ymax=19.5 poligoni="0.69,0 1.31,0 1.31,13 0.69,13;1.69,0 2.31,0 2.31,17 1.69,17;2.69,0 3.31,0 3.31,10 2.69,10" vettori="0.33,0,3.7,0;0.33,0,0.33,18.1" etichette="0.41,18.65,Nombre;0.94,13.55,13;1.94,17.55,17;2.94,10.55,10;0.94,-1.23,A;1.94,-1.23,B;2.94,-1.23,C" titolo="Tableau à barres pour les trois catégories. Les écarts entre A, B et C distinguent les catégories. Les hauteurs représentent les comptes."}
:::

::::teorema{#frequenze-aggregate titolo="Fréquence après regroupement de plusieurs groupes"}
Lorsque plusieurs groupes sont regroupés, la fréquence relative d’une valeur dans le total est obtenue à partir des fréquences relatives des groupes individuels, pondérées par la taille de chaque groupe.

Considérer les groupes disjoints $g$, c’est-à-dire les groupes sans unités en commun, de tailles $m_1,\ldots,m_g$, tous positifs. La même variable, avec les mêmes valeurs, est observée dans chaque groupe. Si $q_r$ est la fréquence relative d’une valeur dans le groupe $r$, alors la fréquence relative de cette valeur dans les groupes regroupés est

$$
f=\sum_{r=1}^g w_rq_r,\qquad
w_r=\frac{m_r}{\sum_{j=1}^g m_j}.
$$

Le poids $w_r$ est la proportion d’unités appartenant au groupe $r$, de sorte que la somme des poids est de 1. La formule donne la fréquence globale des proportions de groupe et leurs dimensions seules.

:::dimostrazione
Puisque $q_r$ est le rapport entre le nombre de la valeur dans le groupe $r$ et la taille $m_r$, le nombre dans le groupe $r$ est $m_rq_r$. Chaque unité appartient à un groupe exactement, donc le nombre global est $\sum_{r=1}^g m_rq_r$. La différence entre la taille totale $\sum_{j=1}^g m_j$ et la somme pondérée. Lorsque tous les groupes ont la même taille, $w_r=\dfrac1g$ pour chaque $r$, et la somme pondérée correspond à la moyenne arithmétique des proportions.
:::
::::

:::esempio{titolo="Comparaison de groupes de différentes tailles"}
Sur les 40 étudiants de la première session, 14 se rendent au campus en bus. Sur les 60 étudiants de la deuxième session, 18 prennent le bus. La deuxième session a $18-14=4$ plus de coureurs de bus, tandis que la première session a la proportion plus élevée, puisque $\dfrac{14}{40}=0.35$ et $\dfrac{18}{60}=0.30$. Les deux comparaisons répondent à des questions différentes. Le compte indique combien de sièges d’autobus sont nécessaires. La proportion indique comment les voyages en bus sont courants dans chaque session.

Combinant les deux sessions, les conducteurs de bus $14+18=32$ sont sur les étudiants $40+60=100$, donc la fréquence relative globale est $\dfrac{32}{100}=0.32$. Le théorème donne la même valeur. La première séance contient 40 des 100 étudiants et la seconde 60, donc les poids sont $w_1=0.40$ et $w_2=0.60$, et

$$
f=0.40\cdot0.35+0.60\cdot0.30=0.14+0.18=0.32.
$$

La moyenne simple des deux proportions, $\dfrac{0.35+0.30}{2}=0.325$, donne une valeur différente, car elle attribue le même poids à deux sessions de tailles différentes.
:::

:::osservazione
Les pourcentages publiés sont généralement arrondis à des nombres entiers. Dans un groupe de 200 unités, une catégorie déclarée $33\%$ peut avoir 65 ou 66 unités, si les moitiés sont arrondies. En effet, $\dfrac{65}{200}$ correspond à $32.5\%$, qui tourne à $33\%$, et $\dfrac{66}{200}$ correspond exactement à $33\%$. Chaque catégorie d’un tableau est arrondie séparément, de sorte que la somme des pourcentages arrondis peut venir à $99\%$ ou $101\%$ même lorsque le tableau est complet.
:::

## Fréquences cumulées et distribution empirique

:::definizione{#cumulate titolo="Fréquences cumulées"}
Vingt étudiants sont invités à évaluer le service de transport. Quatre réponses sont pauvres, 10 sont adéquates et 6 sont excellentes. Les élèves qui donnent au plus «suffisant», c’est-à-dire pauvre ou adéquat, le nombre $4+10=14$, et leur proportion est $\dfrac{14}{20}=0.70$. Un compte de ce genre, qui ajoute les observations d’une valeur et de toutes les valeurs qui la précèdent, est appelé une fréquence cumulative. Il est calculé lorsque les valeurs ont un ordre, parce qu’il faut savoir quelles valeurs viennent en premier.

Dans les symboles, supposons que les valeurs soient ordonnées, $x_1<\cdots<x_k$. Le **effectif cumulé** $N_i$ compte les observations au plus égal à $x_i$. La **fréquence relative cumulée** $F_i$ exprime la même information qu’une proportion :

$$
N_i=\sum_{j=1}^i n_j,\qquad F_i=\frac{N_i}{n}.
$$

Dans l’exemple, $N_1=4$, $N_2=14$, $N_3=20$, et donc $F_1=0.20$, $F_2=0.70$, $F_3=1$.

Par convention, $N_0=F_0=0$. Comme $N_i=N_{i-1}+n_i$, la fréquence d’une seule valeur est la différence de deux fréquences cumulatives consécutives, $n_i=N_i-N_{i-1}$. De même, $f_i=F_i-F_{i-1}$. Dans l’exemple, les élèves qui répondent adéquatement au numéro $n_2=N_2-N_1=14-4=10$.

Pour une variable nominale, telle que la couleur préférée, l’ordre des valeurs est choisi par celui qui écrit la table, par exemple l’ordre alphabétique. Modifier cet ordre modifierait les fréquences cumulatives, de sorte que pour une variable nominale, les fréquences cumulatives n’ont aucune signification statistique.
:::

:::definizione{#ripartizione-empirica titolo="Fonction de répartition empirique"}
Avec les données numériques, la fréquence cumulative peut être calculée pour n’importe quel seuil, même pour une valeur que personne n’a observée. Pour les cinq observations $1,2,2,4,6$, trois observations sont inférieures ou égales à $3$, leur proportion étant donc de $\dfrac35$.

Soit $x_1^{\mathrm{obs}},\ldots,x_n^{\mathrm{obs}}$ les observations numériques individuelles, y compris les répétitions. La **fonction de distribution empirique** $F_n(x)$ est la proportion d’observations inférieure ou égale au seuil $x$, pour chaque nombre réel $x$. L’sous-titre $n$ rappelle le nombre d’observations. Dans une formule,

$$
F_n(x)=\frac{1}{n}\sum_{j=1}^n
\mathbf{1}_{\{x_j^{\mathrm{obs}}\le x\}}.
$$

Le symbole $\mathbf{1}_{\{x_j^{\mathrm{obs}}\le x\}}$ est appelé indicateur et égal à 1 lorsque l’observation $x_j^{\mathrm{obs}}$ satisfait à l’inégalité et 0 autrement. La somme compte donc les observations qui ne dépassent pas le seuil. Évalué à une valeur observée $x_i$, la fonction donne la fréquence relative cumulative, c’est-à-dire $F_n(x_i)=F_i$.

Entre deux valeurs observées consécutives, la fonction est constante, car déplacer le seuil dans ce stretch n’ajoute aucune observation. À chaque valeur observée, la fonction augmente avec un saut, et la taille du saut est la fréquence relative de cette valeur. Au point de saut, la fonction prend déjà la valeur la plus élevée, parce que l’inégalité $x_j^{\mathrm{obs}}\le x$ inclut l’égalité ; pour cette raison, la fonction est dite droite-continue. La valeur que la fonction a juste avant le saut à un point $x$ est indiquée par $F_n(x^-)$ et est la proportion d’observations strictement inférieure à $x$.
:::

:::esempio{titolo="Interpréter un saut et un intervalle"}
Pour les données $1,2,2,4,6$, trois observations sont comptées jusqu’au seuil $2$, donc $F_n(2)=\dfrac35$. Pour chaque seuil de l’intervalle $[2,4)$, les mêmes trois observations sont comptées. À $4$ une quatrième observation est ajoutée, donc $F_n(4)=\dfrac45$.

::grafico{xmin=-1.1 xmax=7.1 ymin=-0.1 ymax=1.16 nomi="x,F_n(x)" linee="-0.5,0 1,0;1,0.2 2,0.2;2,0.6 4,0.6;4,0.8 6,0.8;6,1 6.8,1" punti="1,0,vuoto;1,0.2,pieno;2,0.2,vuoto;2,0.6,pieno;4,0.6,vuoto;4,0.8,pieno;6,0.8,vuoto;6,1,pieno" etichette="-0.63,0.18,0.2;-0.63,0.58,0.6;-0.63,0.78,0.8" titolo="Fonction de distribution empirique pour les cinq observations"}

À chaque saut du graphique, le point solide, au début de l’étape supérieure, montre la valeur de la fonction à ce point. Le point ouvert, à la fin de l’étape inférieure, montre la valeur juste avant le saut, que la fonction ne prend pas.

Pour compter les observations dans $(2,4]$, on commence par celles qui sont inférieures ou égales à $4$ et on enlève celles qui sont inférieures ou égales à $2$. Cela donne $F_n(4)-F_n(2)=\dfrac45-\dfrac35=\dfrac15$. Pour compter ceux dans $[2,4]$, on supprime plutôt seulement les observations strictement inférieures à $2$. La valeur juste avant le saut à $2$ est $F_n(2^-)=\dfrac15$, car la seule observation inférieure à $2$ est $1$. La fréquence relative de l’intervalle fermé est donc $\dfrac45-\dfrac15=\dfrac35$.
:::

## Grouper les données en classes

:::definizione{#classi titolo="Classes, amplitudes et centres"}
Lorsqu’une variable numérique prend plusieurs valeurs différentes, comme les temps de déplacement de 200 étudiants, une table avec une ligne par valeur devient trop longue. Les valeurs sont ensuite regroupées en intervalles disjoints, appelés **classes**, et pour chaque classe, on compte le nombre d’observations qu’il contient.

La classe $[a_i,b_i)$ comprend le paramètre de gauche $a_i$ et exclut le paramètre de droite $b_i$. Cette convention assigne à chaque observation qui tombe exactement sur une limite à une classe précise. Si le dernier intervalle inclut son bon point d’arrêt, le tableau indique explicitement cela. La **largeur** de la classe est $h_i=b_i-a_i$ et la **Moyenne** est

$$
c_i=\frac{a_i+b_i}{2}.
$$

Pour les classes de durée $[0,5)$, $[5,10)$ et $[10,20]$ mesurées en minutes, une durée de $5\,\mathrm{min}$ exactement appartient à la deuxième classe et une durée de $20\,\mathrm{min}$ appartient à la dernière. Les largeurs sont $5$, $5$ et $10\,\mathrm{min}$, et les points médians sont $2.5$, $7.5$ et $15\,\mathrm{min}$.
:::

:::esempio{titolo="Ce qu’indique un tableau de données regroupées"}
Supposons que les classes $[0,5)$, $[5,10)$ et $[10,20]$ contiennent 8, 12 et 5 temps d’attente. Dans le tableau, il suit exactement que les attentes $8+12=20$ sont strictement plus courtes que $10\,\mathrm{min}$. Un seuil de $8\,\mathrm{min}$, cependant, entre dans la deuxième classe. Les huit attente de la première classe sont en dessous du seuil et les cinq de la dernière classe sont au-dessus, tandis que pour les douze attente de la deuxième classe on ne sait pas de quel côté ils sont couchés. Le nombre d’attentes strictement plus court que $8\,\mathrm{min}$ est donc entre 8, si aucune attente de la deuxième classe n’est en dessous du seuil, et $8+12=20$, si toutes les attente sont. Une estimation plus précise nécessite des informations sur la manière dont les valeurs sont réparties dans la deuxième classe.

::grafico{assi=0 xmin=-1.5 xmax=22.5 ymin=-1.3 ymax=2.3 vettori="-0.5,0,21.8,0" poligoni="0,0.3 5,0.3 5,1.2 0,1.2;5,0.3 10,0.3 10,1.2 5,1.2;10,0.3 20,0.3 20,1.2 10,1.2" linee="0,0.12 0,-0.12;5,0.12 5,-0.12;10,0.12 10,-0.12;20,0.12 20,-0.12" segmenti="8,-0.1,8,1.75" etichette="-0.2,-0.55,0;4.8,-0.55,5;9.6,-0.55,10;19.6,-0.55,20;21.3,-0.6,t;2.2,0.65,8;6.0,0.65,12;14.8,0.65,5;7.3,2.0,seuil 8" titolo="Cours d’attente avec 8, 12 et 5 observations. Le seuil de 8 minutes se situe à l’intérieur de $[5,10)$, de sorte que les 12 attentes de cette classe peuvent tomber de chaque côté."}
:::

:::osservazione
Le point médian représente toutes les observations de la classe avec une seule valeur. Par exemple, l’attribution de $7.5\,\mathrm{min}$ aux douze attentes de la classe $[5,10)$ donne une moyenne approximative, comme le montre le chapitre sur les indices descriptifs. La moyenne réelle des douze attentes peut différer de $7.5\,\mathrm{min}$ si le groupe d’attentes se situe près de l’un des deux paramètres. Une classe ouverte comme $[20,+\infty)$ n’a pas de point final fini de droite, donc son point médian n’est pas déterminé.
:::

## Graphiques et densité de fréquence

:::definizione{#istogramma titolo="Histogramme des densités de fréquence"}
Lorsque les classes ont des largeurs différentes, une classe large peut contenir plus d’observations simplement parce qu’elle couvre plus de valeurs. Pour comparer correctement les classes, on lit dans un histogramme la proportion d’une classe à partir de la zone de son rectangle.

Un **histogramme** représente chaque classe d’une variable quantitative par un rectangle dont la base est l’intervalle de classe. Dans un histogramme de densité de fréquence relative, la zone du rectangle est la fréquence relative $f_i$ de la classe. La hauteur $d_i$ est donc la fréquence relative divisée par la largeur $h_i>0$, c’est-à-dire la proportion d’observations par unité de largeur, et est appelée fréquence relative **masse volumique** :

$$
d_i=\frac{f_i}{h_i},\qquad d_i h_i=f_i.
$$

Si les classes couvrent toutes les observations, les zones se résument à 1, car elles sont la somme des fréquences relatives. Avec des minutes sur l’axe horizontal, la hauteur est mesurée en fréquence relative par minute, c’est-à-dire en $\mathrm{min}^{-1}$. Si la densité de fréquence absolue $\dfrac{n_i}{h_i}$ est utilisée, mesurée en observations par minute, les zones se résument à $n$.
:::

:::esempio{titolo="Le plus haut rectangle et la classe la plus fréquente"}
Sur 20 attentes, 8 tombent en $[0,2)$ minutes et 12 en $[2,8)$ minutes. Les fréquences relatives sont $\dfrac{8}{20}=0.40$ et $\dfrac{12}{20}=0.60$. La division par les largeurs, qui sont $2$ et $6\,\mathrm{min}$, donne les densités $d_1=\dfrac{0.40}{2}=0.20\,\mathrm{min}^{-1}$ et $d_2=\dfrac{0.60}{6}=0.10\,\mathrm{min}^{-1}$. Le premier rectangle est plus grand, car ses attentes sont plus concentrées par minute. La seconde a trois fois la base et une plus grande surface, donc sa classe contient plus d’observations.

::grafico{xmin=-0.99 xmax=8.99 ymin=-0.023 ymax=0.253 nomi="t,d_i" poligoni="0,0 2,0 2,0.2 0,0.2;2,0 8,0 8,0.1 2,0.1" linee="0,0.2 2,0.2 2,0 8,0 8,0.1 2,0.1" etichette="-0.78,0.19,0.20;-0.78,0.09,0.10;0.62,0.12,0.40;4.64,0.055,0.60" titolo="Fréquence relative représentée par la zone de chaque classe"}
:::

:::attenzione
Avec des classes de différentes largeurs, les hauteurs proportionnelles aux dénombrements donnent aux classes larges trop de surface. Considérer 30 attentes dans les classes $[0,5)$, $[5,10)$ et $[10,20)$ minutes, avec 8, 12 et 10 observations. Si toutes les hauteurs sont obtenues en divisant le nombre par la même largeur $5\,\mathrm{min}$, le dernier rectangle a une hauteur $\dfrac{10}{5}=2$ observations par minute et par la surface $2\cdot10=20$, c’est-à-dire deux fois les 10 observations qu’il contient. Les densités de fréquence absolues correctes sont obtenues en divisant chaque nombre par la largeur de sa propre classe, et sont des observations $\dfrac{8}{5}=1.6$, $\dfrac{12}{5}=2.4$ et $\dfrac{10}{10}=1$ par minute. Avec ces hauteurs, chaque zone correspond au nombre de la classe, et les zones sont de $8+12+10=30$.

::grafico{assi=0 xmin=-2.6 xmax=22.8 ymin=-0.45 ymax=3.05 vettori="-0.6,0,22,0;-0.6,0,-0.6,2.85" poligoni="0,0 5,0 5,1.6 0,1.6;5,0 10,0 10,2.4 5,2.4;10,0 20,0 20,1 10,1" linee="0,1.6 5,1.6 5,0;5,2.4 10,2.4 10,0;10,1 20,1 20,0;-0.75,1 -0.45,1;-0.75,2 -0.45,2" segmenti="10,1,10,2;10,2,20,2;20,2,20,1" etichette="-1.9,0.95,1;-1.9,1.95,2;-0.4,2.95,masse volumique;-0.2,-0.22,0;4.8,-0.22,5;9.6,-0.22,10;19.6,-0.22,20;21.4,-0.25,t;2.2,0.75,8;7.2,1.15,12;14.6,0.45,10;13.4,2.18,aire 20" titolo="Densités de fréquence absolues pour les trois classes. Le contour en tirets montre le rectangle de hauteur $\dfrac{10}{5}$. Sa zone de 20 ne correspond pas aux 10 observations de $[10,20)$."}
:::

:::osservazione
Dans un **Tableau à barres**, les rectangles sont séparés et la hauteur représente le nombre ou la proportion d’une catégorie ; la largeur des barres est un choix de conception. Dans un histogramme, par contre, la base mesure la largeur de la classe sur l’axe des valeurs. Dans un **graphique circulaire**, la proportion $f_i$ est représentée par un secteur circulaire avec angle $360^\circ f_i$ ; un secteur de $90^\circ$, par exemple, correspond à un quart du total. Dans les trois graphiques, l’étiquette de l’axe ou de la légende indique si les nombres, les proportions ou les densités sont lus.
:::

:::esempio{titolo="Angles dans un diagramme circulaire"}
Trois catégories A, B et C représentent 13, 17 et 10 des 40 observations. Les angles de secteur sont $360^\circ\cdot\dfrac{13}{40}=117^\circ$, $360^\circ\cdot\dfrac{17}{40}=153^\circ$ et $360^\circ\cdot\dfrac{10}{40}=90^\circ$. Leur somme est de $360^\circ$, car les fréquences relatives sont de 1. La catégorie C occupe un quart du cercle, car $\dfrac{10}{40}=\dfrac14$. Le rapport de deux angles est égal au rapport des nombres, par exemple $\dfrac{153}{117}=\dfrac{17}{13}$, de sorte que le graphique préserve les comparaisons entre les catégories.

::grafico{assi=0 uguale=1 xmin=-1.35 xmax=1.35 ymin=-1.25 ymax=1.25 curve="cos(t),sin(t),0,6.2832" poligoni="0,0 0,-1 0.174,-0.985 0.342,-0.940 0.500,-0.866 0.643,-0.766 0.766,-0.643 0.866,-0.500 0.940,-0.342 0.985,-0.174 1,0" linee="0,0 1,0;0,0 -0.454,0.891;0,0 0,-1" etichette="0.22,0.47,A 117°;-0.72,-0.13,B 153°;0.30,-0.40,C 90°" titolo="Secteurs avec angles $360^\circ\cdot\dfrac{n_i}{40}$ pour les trois catégories"}
:::

## Tableaux à double entrée

:::definizione{#tabelle titolo="Fréquences conjointes, marginales et conditionnelles"}
Lorsque deux variables sont enregistrées sur chaque unité, par exemple la séance à laquelle on a assisté et le résultat d’un test, les dénombrements sont recueillis dans un tableau bidirectionnel. Le tableau comporte une ligne pour chaque valeur de la première variable et une colonne pour chaque valeur de la seconde. La cellule de la ligne $i$ et de la colonne $j$ contient $n_{ij}$, le nombre d’unités qui ont à la fois la valeur $i$ de la première variable et la valeur $j$ de la seconde.

Les totaux de la ligne et de la colonne sont appelés **fréquences marginales**, parce qu’ils sont écrits dans les marges de la table. Ils sont obtenus en additionnant le long d’une rangée ou en descendant une colonne :

$$
n_{i\cdot}=\sum_j n_{ij},\qquad
n_{\cdot j}=\sum_i n_{ij}.
$$

Un point en lieu et place d’un indice indique que la somme a été reprise sur cet indice. Ainsi, $n_{i\cdot}$ est le total des lignes $i$ et $n_{\cdot j}$ est le total de la colonne $j$.

Trois fréquences relatives sont obtenues à partir d’une même cellule, et elles diffèrent dans leur dénominateur.

- La **fréquence relative conjointe** est $\dfrac{n_{ij}}{n}$, c’est-à-dire la proportion de la cellule entre toutes les unités.
- Dans la ligne $i$, la fréquence relative de la colonne $j$ est $\dfrac{n_{ij}}{n_{i\cdot}}$, définie lorsque $n_{i\cdot}>0$. Il est appelé la **fréquence conditionnelle** de la colonne $j$ donnée ligne $i$.
- Dans la colonne $j$, la fréquence relative de la ligne $i$ est $\dfrac{n_{ij}}{n_{\cdot j}}$, définie lorsque $n_{\cdot j}>0$. C’est la fréquence conditionnelle de la ligne $i$ donnée par la colonne $j$.

Le choix du dénominateur indique le groupe de référence : toutes les unités, seulement les unités de la ligne $i$, ou seulement les unités de la colonne $j$.
:::

:::esempio{titolo="Trois questions sur une même case"}
Un cours a une session de jour et une session de soir. Le tableau résume les résultats des tests de 80 élèves.

| Séance | Passé | Ne pas avoir réussi | Total général |
| --- | ---: | ---: | ---: |
| Jour | 30 | 20 | 50 |
| Bonsoir | 21 | 9 | 30 |
| Total général | 51 | 29 | 80 |

La proportion d’élèves qui assistent à la séance du soir et qui passent, sur le total, est la fréquence conjointe $\dfrac{21}{80}=0.2625$. Parmi les élèves du soir, la proportion de réussites est la fréquence conditionnelle $\dfrac{21}{30}=0.70$. Parmi les étudiants qui ont réussi, la proportion d’étudiants du soir est de $\dfrac{21}{51}=\dfrac7{17}\approx0.41$. Les trois numérateurs coïncident parce qu’ils comptent la même cellule. Le dénominateur change parce que les trois questions concernent respectivement tous les étudiants, la séance du soir seulement, et seulement ceux qui sont passés.

Pour comparer les taux de réussite des deux sessions, une se divise par le total des deux lignes, obtenant $\dfrac{30}{50}=0.60$ pour la session de jour et $\dfrac{21}{30}=0.70$ pour la session de soir. Plus d’étudiants de jour sont passés que les étudiants du soir, 30 contre 21, car la séance de jour compte 50 étudiants contre 30. Les comptes répondent donc à une question sur le nombre d’étudiants qui ont réussi, tout en comparant les proportions prend en compte la taille des séances.

::grafico{assi=0 xmin=-0.7 xmax=4.4 ymin=-16 ymax=112 vettori="0,0,4.1,0;0,0,0,108" poligoni="0.7,0 1.5,0 1.5,60 0.7,60;2.4,0 3.2,0 3.2,70 2.4,70" linee="0.7,60 0.7,100 1.5,100 1.5,60;2.4,70 2.4,100 3.2,100 3.2,70;-0.08,50 0.08,50;-0.08,100 0.08,100" etichette="-0.5,48,50;-0.6,98,100;0.1,108,part (%);0.82,28,60 admissibles;0.82,78,40 non admissibles;2.52,33,70 admissibles;2.52,83,30 non admissibles;0.85,-8,Diurne;2.6,-8,Du soir" titolo="Fréquences relatives des résultats au cours de chaque session. Chaque barre utilise son propre total de rangée comme dénominateur dans $\dfrac{n_{ij}}{n_{i\cdot}}$."}
:::

## Sélection et données manquantes

:::definizione{#campionamento titolo="Échantillonnage aléatoire simple, stratifié et pratique"}
On obtient un **échantillon aléatoire simple** de taille $n$ en tirant au hasard $n$ unités distinctes de la population de sorte que chaque groupe de $n$ unités ait la même probabilité d’être choisi. Par exemple, on numérote les 2000 inscrits d’une université et on tire 100 numéros sans remettre en jeu les numéros déjà tirés. Il s’agit d’un tirage sans remise. Le calcul de ces probabilités est présenté au chapitre sur les probabilités et la combinatoire.

Dans **échantillonnage stratifié**, la population est divisée, avant la sélection, en groupes disjoints appelés strates, et les unités sont tirées à l’intérieur de chaque strate. Si les strates sont les écoles d’une université, le nombre d’étudiants à prélever dans chaque école peut être fixé à l’avance.

Si, au contraire, les personnes interrogées sont celles qui passent devant une seule classe, l’échantillon dépend de qui se trouve à ce moment-là. Un échantillon de ce genre est appelé un échantillon de commodité.

Une fréquence calculée sur les répondants décrit le groupe qui a répondu. Pour l’utiliser comme estimation de la fréquence dans l’ensemble de la population, il faut savoir comment les unités ont été sélectionnées et lesquelles d’entre elles ont répondu. Le chapitre sur l’échantillonnage montre comment, avec la sélection aléatoire, la précision d’une estimation est mesurée par une quantité appelée erreur type.
:::

:::attenzione
Un grand échantillon peut bien décrire une partie de la population et en manquer une autre. Pour estimer le temps de déplacement de tous les étudiants, 800 entrevues recueillies à l’extérieur du hall de résidence universitaire décrivent les étudiants qui passent par ce lieu. Les étudiants en transport, qui ne fréquentent pas cette région, ont peu de chances d’être interviewés. La répétition des entrevues au même endroit augmente le nombre d’entrevues, mais laisse ce mécanisme de sélection inchangé.
:::

:::esempio{titolo="Taux de réponse et pourcentage parmi les réponses valides"}
Sur 120 étudiants invités, 90 répondent à la question sur le transport. De ces 27 personnes, elles ont déclaré marcher. Le taux de réponse, c’est-à-dire la proportion d’invités qui ont répondu, est de $\dfrac{90}{120}=0.75$. La proportion de personnes qui marchent parmi les réponses valides est $\dfrac{27}{90}=0.30$. La proportion d’invités connus pour marcher est $\dfrac{27}{120}=0.225$.

Si la quantité d’intérêt est la proportion réelle parmi les 120 invités et que rien n’est connu des 30 qui n’ont pas répondu, une fourchette peut être donnée. Le nombre minimum est de 27 si les 30 utilisent d’autres moyens de transport. Le maximum est $27+30=57$, s’ils marchent tous. Les proportions extrêmes sont donc $\dfrac{27}{120}=0.225$ et $\dfrac{57}{120}=0.475$. La proportion réelle parmi les 120 invités se situe donc entre $0.225$ et $0.475$, quel que soit le moyen de transport utilisé par les 30 non-répondants.

::grafico{assi=0 xmin=-4 xmax=124 ymin=-0.32 ymax=1.32 uguale=1 poligoni="0,0 27,0 27,1 0,1" linee="0,0 120,0 120,1 0,1 0,0;27,0 27,1;90,0 90,1" etichette="4,0.46,27 à pied;49,0.46,63 par d’autres moyens;95,0.60,30 sans;96.2,0.32,Réponse" titolo="Sur les 120 invités, 90 ont répondu et 30 ne l’ont pas fait. La proportion réelle de marche dépend des réponses manquantes."}
:::
