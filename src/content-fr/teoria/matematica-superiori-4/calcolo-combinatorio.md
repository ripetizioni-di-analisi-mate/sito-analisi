---
titolo: "Dénombrement"
sommario: "Compter les choix possibles sans les énumérer à l’aide du principe multiplicatif et des arbres de dénombrement. Distinguer arrangements, permutations et combinaisons. Utiliser les coefficients binomiaux, le triangle de Pascal et le binôme de Newton pour compter des anagrammes, des comités, des codes et des poignées de main."
---

## Le principe multiplicatif

:::teorema{#principio-fondamentale titolo="Le principe multiplicatif"}
Combinatorics compte les moyens de faire un choix sans énumérer toutes les possibilités. De nombreux choix consistent en étapes successives, comme le choix d’une chemise et ensuite d’une paire de pantalons. Le principe fondamental du comptage explique comment combiner le nombre de choix aux différentes étapes.

Supposons qu’un choix ait des étapes successives $k$. Il existe des façons $n_1$ de terminer la première étape et $n_2$ de terminer la seconde, peu importe le résultat de la première. Cela se poursuit à l’étape $k$ qui peut être terminée de façon $n_k$ indépendamment des résultats des étapes précédentes. Le choix complet peut donc être fait en
$$
n_1 \cdot n_2 \cdot \ldots \cdot n_k
$$
Oui. Par exemple, les chemises $3$ et les paires de pantalons $2$ font des tenues $3 \cdot 2 = 6$, puisque chacune des chemises $3$ peut être portée avec l’une ou l’autre paire de pantalons.
:::

:::definizione{#diagramma-albero titolo="Arbre de dénombrement"}
Un **diagramme de l’arbre** représente un choix fait par étapes. À partir d’un point de départ appelé *racine*, une branche s’étend pour chaque voie pour terminer la première étape. À la fin de chacune de ces branches, une branche s’étend pour chaque voie pour terminer la deuxième étape, et ainsi de suite. Chaque chemin de la racine vers un point final, appelé un *feuille*, correspond à un choix complet, de sorte que le nombre de choix équivaut au nombre de feuilles.

Pour les chemises $M_1$, $M_2$, $M_3$ et les paires de pantalons $P_1$, $P_2$, il y a des branches $3$ de la racine et $2$ de chacune de ces branches. Il y a donc des feuilles $3 \cdot 2 = 6$, comme le prédit le principe fondamental du comptage.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,2;0,0 3,0;0,0 3,-2;3,2 6,2.6;3,2 6,1.4;3,0 6,0.6;3,0 6,-0.6;3,-2 6,-1.4;3,-2 6,-2.6" punti="0,0,pieno;3,2,pieno;3,0,pieno;3,-2,pieno;6,2.6,pieno;6,1.4,pieno;6,0.6,pieno;6,-0.6,pieno;6,-1.4,pieno;6,-2.6,pieno" etichette="2.8,2.45,M₁;2.8,0.45,M₂;2.8,-1.55,M₃;7,2.6,M₁ P₁;7,1.4,M₁ P₂;7,0.6,M₂ P₁;7,-0.6,M₂ P₂;7,-1.4,M₃ P₁;7,-2.6,M₃ P₂" xmin=-0.5 xmax=8 ymin=-3.2 ymax=3.2 titolo="Diagramme des tenues formées de chemises $3$ et de pantalons $2$. Chaque chemise a des branches $2$, donnant des feuilles $3 \cdot 2 = 6$"}

Un arbre peut également être utilisé lorsque le nombre de branches varie d’un noeud à l’autre. Dans ce cas, les feuilles sont comptées branche par branche.
:::

:::esempio{titolo="Choisir un repas en trois étapes"}
Un restaurant propose des premiers plats $4$, des plats $5$ et des desserts $3$. Un repas consiste en un premier plat, un plat principal et un dessert. A chaque étape, le nombre de choix est le même, indépendamment des choix précédents, donc par le principe de comptage fondamental le nombre de repas est
$$
4 \cdot 5 \cdot 3 = 60 .
$$
Si le dessert est facultatif, la troisième étape a des résultats $4$, soit l’un des trois desserts ou pas de dessert. Le nombre de repas est alors $4 \cdot 5 \cdot 4 = 80$.
:::

:::teorema{#principio-somma titolo="Le principe d’addition"}
Parfois, les possibilités se retrouvent dans des groupes qui n’ont pas de cas communs. Le nombre total de cas correspond alors à la somme des cas dans les différents groupes. Dans les symboles, $|A|$ indique le nombre d’éléments d’un ensemble fini $A$. Si $A$ et $B$ sont des ensembles finis *disjoint*, ce qui signifie que $A \cap B = \varnothing$, alors
$$
|A \cup B| = |A| + |B| .
$$
Par exemple, il y a des trains directs $3$ et des bus $2$ d’une ville à l’autre. Un voyageur qui choisit un seul moyen de transport a des options $3 + 2 = 5$, car le même voyage ne peut pas être à la fois un voyage en train et un voyage en bus.
:::

:::esempio{titolo="Addition et multiplication dans un même problème"}
Considérer les codes constitués d’une, deux ou trois lettres choisies parmi $A$, $B$, $C$, avec répétition autorisée. Les codes de différentes longueurs forment des groupes disjoints, nous les comptabilisons séparément et nous ajoutons ensuite. Pour chaque longueur, chaque poste peut être rempli de façon $3$. Par le principe fondamental du comptage, il y a donc des codes à une lettre $3$, des codes à deux lettres $3 \cdot 3 = 9$ et des codes à trois lettres $3 \cdot 3 \cdot 3 = 27$. Par principe d’addition, le nombre total de codes est
$$
3 + 9 + 27 = 39 .
$$
:::

:::attenzione
Le principe multiplicatif s’applique lorsque le nombre d’issues à chaque étape ne dépend pas des résultats précédents. Lancer une pièce. Si elle tombe sur face ($T$), lancer un dé. Si elle tombe sur pile ($C$), la lancer une deuxième fois. La deuxième étape comporte $6$ issues après « face » et $2$ après « pile ». Le produit $2 \cdot 6$ ne donne donc pas le bon résultat. En comptant les feuilles de l’arbre branche par branche, on trouve $6 + 2 = 8$ issues.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,1.5;0,0 3,-2.2;3,1.5 6,3.5;3,1.5 6,2.7;3,1.5 6,1.9;3,1.5 6,1.1;3,1.5 6,0.3;3,1.5 6,-0.5;3,-2.2 6,-1.7;3,-2.2 6,-2.7" punti="0,0,pieno;3,1.5,pieno;3,-2.2,pieno;6,3.5,pieno;6,2.7,pieno;6,1.9,pieno;6,1.1,pieno;6,0.3,pieno;6,-0.5,pieno;6,-1.7,pieno;6,-2.7,pieno" etichette="2.8,1.95,T;2.8,-1.75,C;6.4,3.5,1;6.4,2.7,2;6.4,1.9,3;6.4,1.1,4;6.4,0.3,5;6.4,-0.5,6;6.4,-1.7,T;6.4,-2.7,C" xmin=-0.5 xmax=7.2 ymin=-3.2 ymax=4 titolo="On compte $6$ branches après « face » et $2$ après « pile », soit $6 + 2 = 8$ issues"}

:::

:::osservazione{#insiemi-non-disgiunti titolo="Groupes où les cas se chevauchent"}
Si les deux groupes ont des cas en commun, la somme $|A| + |B|$ compte les éléments de $A \cap B$ deux fois. Pour corriger le nombre, soustrayez le nombre de ces éléments une fois :
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Parmi les nombres de $1$ à $30$, le nombre divisible par $2$ est $15$, le nombre divisible par $3$ est $10$, et le nombre divisible par les deux, c’est-à-dire par $6$, est $5$. Par conséquent, le nombre divisible par $2$ ou $3$ est $15 + 10 - 5 = 20$.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:10;ab:5;b:5" titolo="Nombres de $1$ à $30$. Le ensemble $A$ contient les multiples $15$ de $2$ et le ensemble $B$ contient les multiples $10$ de $3$. Les multiples $5$ de $6$ se trouvent dans $A \cap B$, donc $|A \cup B| = 10 + 5 + 5 = 20$"}

:::

## Arrangements sans répétition

:::definizione{#disposizioni-semplici titolo="Arrangements sans répétition"}
De nombreux problèmes impliquent de choisir certains objets et des organiser dans l’ordre, comme lors de l’enregistrement des trois premiers finalistes dans une course. Supposons qu’il y ait des objets $n$ distincts et un nombre naturel $k$ avec $1 \leq k \leq n$. Pour les objets $n$ et une taille de sélection de $k$, une **sélection ordonnée sans répétition** est une séquence d’objets $k$ choisis parmi les objets $n$, tous distincts. Deux sélections sont différentes si elles contiennent des objets différents ou si elles contiennent les mêmes objets dans un ordre différent. Le nombre de sélections ordonnées sans répétition est indiqué par $D_{n,k}$.

En utilisant les lettres $A$, $B$ et $C$ avec $k = 2$, les sélections ordonnées sans répétition sont
$$
AB, \quad AC, \quad BA, \quad BC, \quad CA, \quad CB ,
$$
donc $D_{3,2} = 6$. Les séquences $AB$ et $BA$ sont distinctes, puisqu’elles contiennent les mêmes lettres dans un ordre différent.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,2.2;0,0 3,0;0,0 3,-2.2;3,2.2 6,2.7;3,2.2 6,1.7;3,0 6,0.5;3,0 6,-0.5;3,-2.2 6,-1.7;3,-2.2 6,-2.7" punti="0,0,pieno;3,2.2,pieno;3,0,pieno;3,-2.2,pieno;6,2.7,pieno;6,1.7,pieno;6,0.5,pieno;6,-0.5,pieno;6,-1.7,pieno;6,-2.7,pieno" etichette="2.8,2.65,A;2.8,0.45,B;2.8,-1.75,C;6.6,2.7,AB;6.6,1.7,AC;6.6,0.5,BA;6.6,-0.5,BC;6.6,-1.7,CA;6.6,-2.7,CB" xmin=-0.5 xmax=7.5 ymin=-3.2 ymax=3.2 titolo="Arbre de sélections ordonnées sans répétition de $A$, $B$, $C$, prenant $2$ à la fois. La première lettre peut être choisie de la manière $3$ et la seconde parmi les lettres $2$ qui restent, donc $D_{3,2} = 3 \cdot 2 = 6$"}

:::

::::teorema{#numero-disposizioni-semplici titolo="Dénombrer les arrangements sans répétition"}
Pour $1 \leq k \leq n$, le nombre de sélections ordonnées à partir d’objets $n$ pris $k$ à la fois sans répétition est le produit de nombres naturels consécutifs $k$ en ordre décroissant, commençant par $n$ :
$$
D_{n,k} = n \cdot (n - 1) \cdot (n - 2) \cdot \ldots \cdot (n - k + 1) .
$$
Par exemple, dans une course avec des athlètes $10$, le nombre de podiums possibles, c’est-à-dire des triples d’or, d’argent et de bronze, est $D_{10,3} = 10 \cdot 9 \cdot 8 = 720$. Le dernier facteur est $n - k + 1 = 10 - 3 + 1 = 8$.

:::dimostrazione
Remplissez les positions $k$ dans la séquence une à la fois et appliquer le principe de comptage fondamental. La première position peut être remplie avec n’importe quel objet $n$, il y a donc des choix $n$. Les objets doivent être différents, de sorte que les objets $n - 1$ restent pour la deuxième position, quel que soit l’objet choisi en premier. Pour la troisième position, il reste $n - 2$, et ainsi de suite. Avant de remplir la position $k$ème, des objets $k - 1$ ont déjà été utilisés, donc $n - (k - 1) = n - k + 1$ reste. Le nombre de résultats à chaque étape est indépendant des choix précédents, de sorte que par le principe de comptage fondamental le nombre de séquences est $n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)$.
:::
::::

:::esempio{titolo="Nombres à trois chiffres distincts"}
Comptez les nombres naturels à trois chiffres dont les chiffres sont tous différents. Les centaines de chiffres doivent être différents de $0$, sinon le nombre n’aurait que deux chiffres, donc il peut être choisi de manière $9$. Le chiffre des dizaines diffère des centaines de chiffres et peut être $0$, donc il y a des choix $9$. Le chiffre des unités diffère des deux chiffres déjà utilisés, il y a donc des choix $8$. Par le principe fondamental de comptage, le total est
$$
9 \cdot 9 \cdot 8 = 648 .
$$
Ce nombre est en accord avec $D_{10,3} - D_{9,2} = 720 - 72 = 648$, puisque dans les séquences $720$ de trois chiffres distincts nous soustravons le $72$ qui commence par $0$.
:::

## Arrangements avec répétition

:::definizione{#disposizioni-ripetizione titolo="Arrangements avec répétition"}
Un chiffre peut apparaître plus d’une fois dans un NIP. Supposons qu’il y ait des objets $n$ distincts et un nombre naturel $k \geq 1$. Pour les objets $n$ et une taille de sélection de $k$, une **sélection ordonnée avec répétition** est une séquence d’objets $k$ choisis parmi les objets $n$, dans laquelle chaque objet peut apparaître plus d’une fois. Le nombre de sélections ordonnées avec répétition est indiqué par $D'_{n,k}$. Puisque les objets peuvent répéter, la taille de la sélection $k$ peut dépasser $n$.

En utilisant les lettres $A$ et $B$ avec $k = 3$, les sélections ordonnées avec répétition sont
$$
AAA, \quad AAB, \quad ABA, \quad ABB, \quad BAA, \quad BAB, \quad BBA, \quad BBB ,
$$
donc $D'_{2,3} = 8$.
:::

::::teorema{#numero-disposizioni-ripetizione titolo="Dénombrer les arrangements avec répétition"}
Pour chaque $n \geq 1$ et $k \geq 1$,
$$
D'_{n,k} = n^k .
$$
Par exemple, le nombre de codes PIN à $4$ chiffres, en autorisant le $0$ en première position, est $D'_{10,4} = 10^4 = 10\,000$. Le nombre de suites de résultats de $3$ lancers d’un dé est $D'_{6,3} = 6^3 = 216$.

:::dimostrazione
Remplissez les positions $k$ une à la fois. Chaque objet peut répéter, de sorte que chaque position peut être remplie de manière $n$ indépendamment des objets des positions précédentes. Par le principe fondamental de comptage, le nombre de séquences est $n \cdot n \cdot \ldots \cdot n$, avec des facteurs $k$, ou $n^k$.
:::
::::

:::attenzione
Dans la formule $n^k$, la base est le nombre d’issues possibles pour *chaque* position et l’exposant est le nombre de positions. Lorsqu’on lance un dé $4$ fois, chaque lancer a $6$ issues possibles et le nombre de suites vaut donc $6^4 = 1296$. En revanche, $4^6 = 4096$ compte les suites de $6$ positions ayant chacune $4$ issues possibles.
:::

:::esempio{titolo="Codes avec lettres et chiffres"}
Un mot de passe se compose de lettres $3$ choisies à partir d’un alphabet de lettres $26$ suivi de chiffres $2$. Les lettres et les chiffres peuvent se répéter. Les lettres forment une sélection ordonnée avec répétition d’objets $26$ pris $3$ à la fois, et les chiffres forment une sélection ordonnée avec répétition d’objets $10$ pris $2$ à la fois. Par le principe fondamental de comptage, le nombre de mots de passe est
$$
26^3 \cdot 10^2 = 17\,576 \cdot 100 = 1\,757\,600 .
$$
Si les lettres $3$ doivent être différentes, la partie lettre devient une sélection ordonnée sans répétition, et le nombre de mots de passe est $D_{26,3} \cdot 10^2 = 26 \cdot 25 \cdot 24 \cdot 100 = 1\,560\,000$.
:::

:::osservazione{#numero-sottoinsiemi titolo="Nombre de sous-ensembles d’un ensemble"}
Soit $S$ un ensemble avec des éléments $n$. Un sous-ensemble de $S$ est déterminé en répondant à la question « Cet élément appartient-il au sous-ensemble ? » avec oui ou non pour chacun des éléments $n$. Les séquences de réponses $n$ sont des sélections ordonnées avec répétition d’objets $2$ prises $n$ à la fois, de sorte que le nombre de sous-ensembles de $S$, y compris le ensemble vide et $S$ lui-même, est
$$
D'_{2,n} = 2^n .
$$
Pour $S = \{a, b, c\}$, il y a des sous-ensembles $2^3 = 8$ : $\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a, b\}$, $\{a, c\}$, $\{b, c\}$, $\{a, b, c\}$. Le théorème binôme donne le même nombre.
:::

## Permutations d’objets distincts et factorielles

:::definizione{#permutazioni-semplici titolo="Permutations d’objets distincts"}
Lorsque *tous* les objets disponibles sont disposés en ordre, comme les livres $5$ sur une étagère, la séquence contient chaque objet exactement une fois. Un **permutation** d’objets distincts de $n$ est une sélection ordonnée sans répétition d’objets $n$ pris $n$ à la fois, c’est-à-dire une commande de tous les objets $n$. Le nombre de permutations d’objets distincts est indiqué par $P_n$. Les permutations des lettres $A$, $B$, $C$ sont
$$
ABC, \quad ACB, \quad BAC, \quad BCA, \quad CAB, \quad CBA ,
$$
donc $P_3 = 6$.
:::

:::definizione{#fattoriale titolo="Factorielle"}
Pour un nombre naturel $n \geq 1$, la **factorielle** de $n$, lire « $n$ factorielle », est le produit des nombres naturels de $1$ à $n$ :
$$
n! = n \cdot (n - 1) \cdot \ldots \cdot 2 \cdot 1 .
$$
Nous définissons également $0! = 1$. La raison de ce choix apparaît dans la formule factorielle pour les sélections ordonnées. Les premières valeurs sont :
$$
1! = 1, \quad 2! = 2, \quad 3! = 6, \quad 4! = 24, \quad 5! = 120, \quad 6! = 720, \quad 7! = 5040 ,
$$
et les facteurs de croissance très rapidement ; par exemple, $10! = 3\,628\,800$. La définition donne la relation $n! = n \cdot (n - 1)!$ pour $n \geq 1$, qui peut être utilisée pour simplifier les quotients. Par exemple,
$$
\frac{8!}{6!} = \frac{8 \cdot 7 \cdot 6!}{6!} = 8 \cdot 7 = 56 ,
\qquad
\frac{(n + 1)!}{(n - 1)!} = (n + 1) \cdot n \quad \text{pour } n \geq 1 .
$$
:::

::::teorema{#numero-permutazioni titolo="Dénombrer les permutations d’objets distincts"}
Pour chaque $n \geq 1$, le nombre de permutations d’objets $n$ distincts est
$$
P_n = n! .
$$
Par exemple, les différents livres $5$ peuvent être disposés sur une étagère de manière $5! = 120$ et les personnes $7$ peuvent se aligner de manière $7! = 5040$.

:::dimostrazione
Une permutation est une sélection ordonnée sans répétition de la taille $n$. Dans le théorème qui compte les sélections ordonnées sans répétition, définissez $k = n$. Le dernier facteur est $n - n + 1 = 1$, donc
$$
P_n = D_{n,n} = n \cdot (n - 1) \cdot \ldots \cdot 2 \cdot 1 = n! .
$$
:::
::::

::::teorema{#disposizioni-fattoriali titolo="Compter les sélections ordonnées sans répétition en utilisant des facteurs"}
Pour $1 \leq k \leq n$,
$$
D_{n,k} = \frac{n!}{(n - k)!} .
$$
Cette forme est pratique dans les équations avec $n$ inconnu et dans les épreuves. Par exemple, $D_{7,3} = \dfrac{7!}{4!} = 7 \cdot 6 \cdot 5 = 210$. Avec $k = n$, la formule donne $D_{n,n} = \dfrac{n!}{0!}$, et cette valeur est égale à $P_n = n!$ précisément parce que nous définissons $0! = 1$.

:::dimostrazione
L’idée est d’étendre le produit $n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)$ pour obtenir $1$. Multiplier et diviser par $(n - k)! = (n - k) \cdot (n - k - 1) \cdot \ldots \cdot 1$ :
$$
\begin{aligned}
D_{n,k} &= \frac{n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1) \cdot (n - k) \cdot \ldots \cdot 1}{(n - k) \cdot \ldots \cdot 1} \\[6pt]
&= \frac{n!}{(n - k)!} .
\end{aligned}
$$
Le numérateur contient tous les nombres naturels de $n$ à $1$, donc il est égal à $n!$.
:::
::::

:::osservazione{#permutazioni-circolari titolo="Permutations circulaires"}
Assise $n$ personnes autour d’une table ronde. Deux arrangements différents par rotation sont considérés comme les mêmes, puisque chaque personne a les mêmes voisins à droite et à gauche. Fixez un siège pour une personne. Les autres personnes $n - 1$ peuvent être disposées de la manière $(n - 1)!$ et chaque arrangement autour de la table est obtenu exactement une fois de cette façon. Le nombre d’objets **permutations circulaires** de $n$ est donc
$$
(n - 1)! = \frac{n!}{n} .
$$
Pour les personnes $4$, le nombre est $3! = 6$. Les arrangements linéaires $4! = 24$ se répartissent en groupes de $4$. Chaque groupe a des dispositions $4$ car toutes les rotations $4$ donnent la même place autour de la table.

::grafico{assi=0 uguale=1 legenda=0 curve="1.5*cos(t),1.5*sin(t),0,6.29;5+1.5*cos(t),1.5*sin(t),0,6.29" punti="0,1.5,pieno;-1.5,0,pieno;0,-1.5,pieno;1.5,0,pieno;5,1.5,pieno;3.5,0,pieno;5,-1.5,pieno;6.5,0,pieno" etichette="0,1.95,A;-1.95,0,B;0,-1.95,C;1.95,0,D;5,1.95,D;3.05,0,A;5,-1.95,B;6.95,0,C" xmin=-2.5 xmax=7.5 ymin=-2.5 ymax=2.5 titolo="Les deux arrangements diffèrent par une rotation. Se déplaçant dans le sens antihoraire, soit $A$, $B$, $C$, $D$, ils représentent la même permutation circulaire"}

:::

## Permutations avec éléments répétés

::::teorema{#permutazioni-ripetute titolo="Permutations avec éléments répétés"}
Un mot contenant des lettres répétées a moins d’anagrammes $n!$, car l’échange de deux lettres identiques ne produit pas de nouveau mot. Supposons que les objets $n$ soient divisés en groupes $r$. Les objets du même groupe sont identiques et les objets de différents groupes sont distincts. Le premier groupe contient des objets $n_1$, le second $n_2$, et ainsi de suite, avec $n_1 + n_2 + \ldots + n_r = n$. Le nombre de **permutations avec éléments répétés** est
$$
P_n^{(n_1, n_2, \ldots, n_r)} = \frac{n!}{n_1! \cdot n_2! \cdot \ldots \cdot n_r!} .
$$
Par exemple, le mot $ANNA$ a des lettres $4$, avec des occurrences $2$ de $A$ et $2$ de $N$, donc il a des anagrammes $\dfrac{4!}{2! \cdot 2!} = \dfrac{24}{4} = 6$ :
$$
AANN, \quad ANAN, \quad ANNA, \quad NAAN, \quad NANA, \quad NNAA .
$$

:::dimostrazione
Pour distinguer les objets identiques et compter la fréquence de chaque séquence, numéroter les objets dans chaque groupe, par exemple $A_1$, $A_2$, $N_1$, $N_2$. Les objets $n$ sont désormais tous distincts et ont des permutations $n!$. Correction d’une permutation avec des éléments répétés, par exemple $ANNA$. Les permutations des objets numérotés qui donnent cette séquence lorsque les nombres sont effacés sont obtenues en permutant les objets $n_1$ dans le premier groupe de manière $n_1!$, les objets $n_2$ dans le second groupe de manière $n_2!$, etc. Par conséquent, selon le principe fondamental du comptage, chaque permutation avec des éléments répétés correspond aux permutations $n_1! \cdot n_2! \cdot \ldots \cdot n_r!$ des objets numérotés. Ainsi, le nombre requis $P$ satisfait
$$
P \cdot n_1! \cdot n_2! \cdot \ldots \cdot n_r! = n! ,
$$
et la division donne la formule.
:::
::::

:::esempio{titolo="Anagrammes de MATEMATICA"}
Le mot $MATEMATICA$ comporte des lettres $10$ : occurrences $3$ de $A$, occurrences $2$ de $M$, occurrences $2$ de $T$, et une occurrence de $E$, $I$, $C$. Les lettres qui ne se produisent qu’une seule fois les facteurs de contribution de $1! = 1$ au dénominateur, donc le nombre d’anagrammes est
$$
\frac{10!}{3! \cdot 2! \cdot 2!} = \frac{3\,628\,800}{6 \cdot 2 \cdot 2} = \frac{3\,628\,800}{24} = 151\,200 .
$$
:::

:::esempio{titolo="Chemins sur une grille"}
Sur une grille de rue, prenez la route de l’intersection $O$ à l’intersection $P$, qui est des blocs $4$ à droite et $3$ en haut, en se déplaçant seulement à droite ($D$) ou en haut ($A$). Chaque chemin le plus court est une séquence de étapes $7$, composée de étapes $4$ marquées $D$ et $3$ marquées $A$. Par exemple, le chemin dans la figure est $DDADAAD$. Inversement, chaque séquence avec des occurrences $4$ de $D$ et $3$ de $A$ décrit un chemin de $O$ à $P$. Les chemins sont donc les permutations de ces lettres $7$ avec des éléments répétés :
$$
\frac{7!}{4! \cdot 3!} = \frac{5040}{24 \cdot 6} = 35 .
$$

::grafico{assi=0 uguale=1 legenda=0 unicolore=1 linee="0,0 0,3;1,0 1,3;2,0 2,3;3,0 3,3;4,0 4,3;0,0 4,0;0,1 4,1;0,2 4,2;0,3 4,3" vettori="0,0,1,0;1,0,2,0;2,0,2,1;2,1,3,1;3,1,3,2;3,2,3,3;3,3,4,3" punti="0,0,pieno,O;4,3,pieno,P" xmin=-0.8 xmax=4.8 ymin=-0.6 ymax=3.6 titolo="Le chemin $DDADAAD$ de $O$ à $P$. Chaque chemin le plus court a des marches $4$ à droite et $3$ vers le haut, donc le nombre de chemins est $\dfrac{7!}{4! \cdot 3!} = 35$"}

:::

## Combinaisons sans répétition

:::definizione{#combinazioni-semplici titolo="Combinaisons sans répétition"}
Pour un comité de personnes $3$, seules ses questions de membres ; l’ordre dans lequel les personnes ont été choisies est hors de propos. Supposons qu’il y ait des objets $n$ distincts et un nombre naturel $k$ avec $1 \leq k \leq n$. Pour les objets $n$ et une taille de sélection de $k$, une **combinaison sans répétition** est un groupe d’objets $k$ distincts choisis parmi les objets $n$, sans tenir compte de l’ordre. En d’autres termes, c’est un sous-ensemble d’éléments $k$ de l’ensemble d’objets $n$. Deux combinaisons sont différentes si elles diffèrent dans au moins un objet. Le nombre de combinaisons sans répétition est indiqué par $C_{n,k}$.

En utilisant les lettres $A$, $B$ et $C$ avec $k = 2$, les combinaisons sans répétition sont $\{A, B\}$, $\{A, C\}$, $\{B, C\}$, donc $C_{3,2} = 3$. Il existe des sélections de même taille, deux fois plus nombreuses, que celles de $D_{3,2} = 6$, car chaque paire de lettres peut être écrite dans les ordres $2$.
:::

::::teorema{#numero-combinazioni titolo="Dénombrer les combinaisons sans répétition"}
Pour $1 \leq k \leq n$,
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)}{k!} = \frac{n!}{k! \, (n - k)!} .
$$
Par exemple, le nombre de comités de $3$ choisis parmi $8$ est
$$
C_{8,3} = \frac{8 \cdot 7 \cdot 6}{3!} = \frac{336}{6} = 56 .
$$

:::dimostrazione
Comptez les sélections ordonnées de deux façons. Chaque sélection ordonnée sans répétition de la taille $k$ se forme en deux étapes. Choisir d’abord un groupe d’objets $k$, une combinaison, de manière $C_{n,k}$. Ensuite, organisez les objets choisis $k$ dans l’ordre, de manière $P_k = k!$ indépendamment du groupe. Par le principe fondamental du comptage,
$$
D_{n,k} = C_{n,k} \cdot k! ,
$$
donc $C_{n,k} = \dfrac{D_{n,k}}{k!}$. La substitution de $D_{n,k} = \dfrac{n!}{(n - k)!}$ donne la forme finale de la formule.
:::
::::

:::attenzione
Le modèle de comptage change lorsque les objets sélectionnés ont des rôles différents. Parmi les personnes de $8$ le nombre de comités avec $3$ membres est $C_{8,3} = 56$. Si un président, un vice-président et un secrétaire sont élus, il faut ordonner les choses et le nombre de choix est de $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$, ou $56 \cdot 3!$, puisque les rôles peuvent être attribués de la façon $3! = 6$ au sein de chaque comité.
:::

:::esempio{titolo="Poignées de main et diagonales"}
Dans un groupe de $n$, chaque personne serre la main avec chaque autre personne exactement une fois. Chaque poignée de main est déterminée par la paire de personnes impliquées, et leur ordre n’a pas d’importance. Le nombre de poignées de main est donc
$$
C_{n,2} = \frac{n \, (n - 1)}{2} .
$$
Avec les personnes $5$ il y a des poignées de main $\dfrac{5 \cdot 4}{2} = 10$. Si les gens sont représentés par les sommets d’un pentagone, chaque poignée de main est un segment qui relie deux sommets, d’où un côté ou une diagonale.

::grafico{assi=0 uguale=1 legenda=0 linee="0,2 -1.902,0.618 -1.176,-1.618 1.176,-1.618 1.902,0.618 0,2;0,2 -1.176,-1.618;0,2 1.176,-1.618;-1.902,0.618 1.176,-1.618;-1.902,0.618 1.902,0.618;-1.176,-1.618 1.902,0.618" punti="0,2,pieno;-1.902,0.618,pieno;-1.176,-1.618,pieno;1.176,-1.618,pieno;1.902,0.618,pieno" etichette="0,2.4,A;-2.3,0.7,B;-1.4,-2,C;1.4,-2,D;2.3,0.7,E" xmin=-3 xmax=3 ymin=-2.5 ymax=2.8 titolo="Les poignées de main parmi les personnes $5$ correspondent aux segments qui rejoignent les sommets $5$. Il y a des côtés $5$ et des diagonales $5$, ce qui donne des segments $\dfrac{5 \cdot 4}{2} = 10$ au total"}

Les diagonales d’un polygone avec les côtés $n$ sont les segments joignant des paires de sommets non adjacents, il y a donc des diagonales $\dfrac{n \, (n - 1)}{2} - n = \dfrac{n \, (n - 3)}{2}$. Un décagone a des diagonales $\dfrac{10 \cdot 7}{2} = 35$.
:::

:::esempio{titolo="Comités issus de deux groupes"}
Une classe a des garçons $5$ et des filles $4$. Un comité est formé avec les garçons $2$ et les filles $2$. Les garçons peuvent être choisis de la manière $C_{5,2} = 10$ et les filles de la manière $C_{4,2} = 6$ indépendamment de quels garçons sont choisis. Selon le principe fondamental du comptage, le nombre de comités est de $10 \cdot 6 = 60$.
:::

:::teorema{#combinazioni-ripetizione titolo="Combinaisons avec répétition"}
Dans une **combinaison avec répétition** à partir d’objets $n$ pris $k$ à la fois, nous choisissons des objets $k$ de types $n$. Chaque type peut être choisi plus d’une fois, et l’ordre n’a pas d’importance. Le nombre de ces combinaisons est
$$
C'_{n,k} = \binom{n + k - 1}{k} = \frac{(n + k - 1)!}{k! \, (n - 1)!} ,
$$
où le symbole $\dbinom{n + k - 1}{k}$ indique le coefficient binomial, égal à $C_{n + k - 1, k}$. Par exemple, une tasse avec des boules de crème glacée $4$ choisies parmi les saveurs $3$, avec répétition autorisée, peut être remplie de manière $\dbinom{6}{4} = 15$. Pour obtenir la formule, représentez chaque choix avec des points $k$ et des barres $n - 1$ séparant les types. Un choix de scoops $2$ de la première saveur, aucune de la seconde, et $2$ de la troisième est écrit comme $\bullet\bullet\,|\,|\,\bullet\bullet$. Un choix correspond donc à une façon de choisir les positions $k$ pour les points entre les positions $n + k - 1$.
:::

## Coefficients binomiaux et leurs propriétés<span id="coefficients-binomiaux-et-propriétés"></span>

:::definizione{#coefficiente-binomiale titolo="Coefficient binomial"}
Le nombre de combinaisons se produit dans de nombreuses formules, donc il a sa propre notation. Pour les nombres naturels $n$ et $k$ avec $0 \leq k \leq n$, le **coefficient binomial** « $n$ choisissez $k$ » est
$$
\binom{n}{k} = \frac{n!}{k! \, (n - k)!} .
$$
Pour $k \geq 1$, il est égal à $C_{n,k}$, donc il compte les sous-ensembles d’éléments $k$ d’un ensemble avec des éléments $n$. Nous avons aussi
$$
\binom{n}{0} = \binom{n}{n} = 1 ,
\qquad
\binom{n}{1} = n ,
$$
et la valeur $\dbinom{n}{0} = 1$ compte le sous-ensemble unique avec les éléments $0$, le ensemble vide. Dans les calculs, le facteur $(n - k)!$ peut être annulé avant de se multiplier. Par exemple,
$$
\binom{6}{2} = \frac{6 \cdot 5}{2 \cdot 1} = 15 ,
\qquad
\binom{9}{4} = \frac{9 \cdot 8 \cdot 7 \cdot 6}{4 \cdot 3 \cdot 2 \cdot 1} = 126 .
$$
:::

::::teorema{#binomiali-complementari titolo="Symétrie des coefficients binomiaux"}
Pour $0 \leq k \leq n$,
$$
\binom{n}{k} = \binom{n}{n - k} .
$$
Cette propriété simplifie le calcul lorsque $k$ est proche de $n$. Par exemple,
$$
\binom{20}{18} = \binom{20}{2} = \frac{20 \cdot 19}{2} = 190 .
$$

:::dimostrazione
Appliquer la définition à droite. Comme $n - (n - k) = k$, nous obtenons
$$
\binom{n}{n - k} = \frac{n!}{(n - k)! \, \big( n - (n - k) \big)!} = \frac{n!}{(n - k)! \, k!} = \binom{n}{k} .
$$
L’identité a également une interprétation de comptage. Choisir les éléments $k$ qui appartiennent à un sous-ensemble équivaut à choisir les éléments $n - k$ laissés de côté, il y a donc autant de sous-ensembles avec des éléments $k$ qu’avec des éléments $n - k$.
:::
::::

::::teorema{#legge-stifel titolo="L’identité de Pascal"}
Pour $1 \leq k \leq n - 1$,
$$
\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k} .
$$
Cette identité calcule les coefficients binômes avec l’indice supérieur $n$ de ceux avec l’indice supérieur $n - 1$ en utilisant l’addition seule. Par exemple,
$$
\binom{5}{2} = \binom{4}{1} + \binom{4}{2} = 4 + 6 = 10 .
$$

:::dimostrazione
Ecrivez les deux termes à droite avec un dénominateur commun. Par définition,
$$
\binom{n - 1}{k - 1} = \frac{(n - 1)!}{(k - 1)! \, (n - k)!} ,
\qquad
\binom{n - 1}{k} = \frac{(n - 1)!}{k! \, (n - 1 - k)!} .
$$
Comme $k! = k \cdot (k - 1)!$ et $(n - k)! = (n - k) \cdot (n - k - 1)!$, le dénominateur commun est $k! \, (n - k)!$. Multiplier le numérateur et le dénominateur de la première fraction par $k$ et ceux de la seconde par $n - k$ :
$$
\begin{aligned}
\binom{n - 1}{k - 1} + \binom{n - 1}{k} &= \frac{k \cdot (n - 1)!}{k! \, (n - k)!} + \frac{(n - k) \cdot (n - 1)!}{k! \, (n - k)!} \\[6pt]
&= \frac{(k + n - k) \cdot (n - 1)!}{k! \, (n - k)!} \\[6pt]
&= \frac{n \cdot (n - 1)!}{k! \, (n - k)!} = \frac{n!}{k! \, (n - k)!} = \binom{n}{k} .
\end{aligned}
$$
:::
::::

:::osservazione{#stifel-significato titolo="Une interprétation de l’identité de Pascal"}
Correction d’un des éléments $n$, par exemple $a$. Les sous-ensembles contenant des éléments $k$ se divisent en deux groupes disjoints, ceux contenant $a$ et ceux qui ne le font pas. Un sous-ensemble contenant $a$ est déterminé par ses autres éléments $k - 1$, choisis parmi les éléments $n - 1$ différents de $a$, donc il y a $\dbinom{n - 1}{k - 1}$ de tels sous-ensembles. Un sous-ensemble qui ne contient pas $a$ a tous les éléments $k$ de ses éléments parmi les éléments $n - 1$ différents de $a$, donc il y a $\dbinom{n - 1}{k}$ de tels sous-ensembles. Le principe d’addition donne maintenant l’identité de Pascal. Pour $n = 5$, $k = 2$ et les éléments $a$, $b$, $c$, $d$, $e$, les paires contenant $a$ sont $4$ et celles qui ne contiennent pas $\dbinom{4}{2} = 6$.
:::

## Triangle de Pascal

:::definizione{#triangolo-tartaglia titolo="Triangle de Pascal"}
**Triangle de Pascal** est la matrice triangulaire des coefficients binomiaux. La ligne $n$, qui compte à partir de $n = 0$, contient les numéros suivants dans l’ordre :
$$
\binom{n}{0}, \quad \binom{n}{1}, \quad \ldots, \quad \binom{n}{n} .
$$
Chaque ligne commence et se termine avec $1$, puisque $\dbinom{n}{0} = \dbinom{n}{n} = 1$. Par l’identité de Pascal, chaque autre entrée est la somme des deux entrées de la ligne précédente immédiatement au-dessus de celle-ci à gauche et à droite. Par exemple, à la ligne $5$, la valeur de l’entrée $10$ est la somme de $4$ et $6$ de la ligne $4$.

::grafico{assi=0 uguale=1 legenda=0 etichette="0,0,1;-0.55,-0.9,1;0.55,-0.9,1;-1.1,-1.8,1;0,-1.8,2;1.1,-1.8,1;-1.65,-2.7,1;-0.55,-2.7,3;0.55,-2.7,3;1.65,-2.7,1;-2.2,-3.6,1;-1.1,-3.6,4;0,-3.6,6;1.1,-3.6,4;2.2,-3.6,1;-2.75,-4.5,1;-1.65,-4.5,5;-0.55,-4.5,10;0.55,-4.5,10;1.65,-4.5,5;2.75,-4.5,1;-3.3,-5.4,1;-2.2,-5.4,6;-1.1,-5.4,15;0,-5.4,20;1.1,-5.4,15;2.2,-5.4,6;3.3,-5.4,1;-4.6,0,n = 0;-4.6,-0.9,n = 1;-4.6,-1.8,n = 2;-4.6,-2.7,n = 3;-4.6,-3.6,n = 4;-4.6,-4.5,n = 5;-4.6,-5.4,n = 6" segmenti="-1,-3.85,-0.65,-4.25;-0.1,-3.85,-0.45,-4.25" xmin=-5.5 xmax=4 ymin=-6 ymax=0.5 titolo="Lignes $n = 0$ à $n = 6$ du triangle Pascal. Par l’identité Pascal, chaque entrée intérieure est la somme des deux entrées au-dessus, comme dans $4 + 6 = 10$"}

:::

:::esempio{titolo="Construction de la ligne 7"}
La ligne $6$ est $1, \ 6, \ 15, \ 20, \ 15, \ 6, \ 1$. L’ajout d’entrées adjacentes donne les entrées intérieures de la ligne $7$ :
$$
1 + 6 = 7, \quad 6 + 15 = 21, \quad 15 + 20 = 35, \quad 20 + 15 = 35, \quad 15 + 6 = 21, \quad 6 + 1 = 7 .
$$
L’ajout de $1$ au début et à la fin donne la ligne $7$ comme $1, \ 7, \ 21, \ 35, \ 35, \ 21, \ 7, \ 1$. La définition peut être utilisée pour vérifier une valeur : $\dbinom{7}{3} = \dfrac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = 35$.
:::

:::osservazione{#proprieta-tartaglia titolo="Symétrie et sommes des termes d’une ligne"}
Chaque rangée du triangle est symétrique autour de son centre, puisque $\dbinom{n}{k} = \dbinom{n}{n - k}$ par la symétrie des coefficients binomiaux. La somme des entrées de la ligne $n$ est $2^n$. Par exemple, $1 + 4 + 6 + 4 + 1 = 16 = 2^4$ et $1 + 6 + 15 + 20 + 15 + 6 + 1 = 64 = 2^6$. Cette propriété fait suite au théorème binôme.
:::

## Formule du binôme de Newton

::::teorema{#binomio-newton titolo="Formule du binôme de Newton"}
Les coefficients des lignes $(a + b)^2 = a^2 + 2ab + b^2$ et $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$ forment $2$ et $3$ du triangle Pascal. Le théorème binôme affirme qu’il en va de même pour chaque exposant. Pour chaque nombre naturel $n$ et chaque paire de nombres réels $a$, $b$,
$$
(a + b)^n = \binom{n}{0} a^n + \binom{n}{1} a^{n - 1} b + \binom{n}{2} a^{n - 2} b^2 + \ldots + \binom{n}{n} b^n ,
$$
qui, en utilisant le symbole de sommation $\sum$, est écrit comme suit :
$$
(a + b)^n = \sum_{k = 0}^{n} \binom{n}{k} a^{n - k} b^k .
$$
Le symbole $\sum$ indique la somme des termes obtenus en laissant $k$ prendre les valeurs $0, 1, \ldots, n$. Pour chaque terme, la somme des exposants de $a$ et $b$ est égale à $n$. La ligne $4$ du triangle donne
$$
(a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4ab^3 + b^4 .
$$

:::dimostrazione
Compter les façons d’obtenir chaque terme lors de la multiplication des facteurs $n$. La puissance $(a + b)^n$ est le produit de facteurs $n$ égaux à $a + b$. Par la propriété distributive, le produit est la somme de toutes les conditions obtenues en choisissant $a$ ou $b$ dans chaque facteur et en multipliant les lettres choisies. Le choix de $b$ dans les facteurs $k$ et $a$ dans le $n - k$ restant donne le terme $a^{n - k} b^k$. Il se produit une fois pour chaque façon de choisir les facteurs $k$ à partir desquels prendre $b$, soit $\dbinom{n}{k}$ fois. Le résumé sur $k = 0, 1, \ldots, n$ donne la formule. Pour $n = 3$, le terme $a b^2$ est obtenu en choisissant $b$ dans les premier et deuxième facteurs, dans les premier et troisième, ou dans les deuxième et troisième, donc il se produit $\dbinom{3}{2} = 3$ fois.
:::
::::

:::esempio{titolo="Développer une puissance d’un binôme comportant un terme négatif"}
Expand $(2x - 1)^4$ avec $a = 2x$ et $b = -1$. Les coefficients de la ligne $4$ sont $1, 4, 6, 4, 1$, donc
$$
\begin{aligned}
(2x - 1)^4 &= (2x)^4 + 4 \, (2x)^3 (-1) + 6 \, (2x)^2 (-1)^2 + 4 \, (2x) (-1)^3 + (-1)^4 \\[6pt]
&= 16x^4 - 32x^3 + 24x^2 - 8x + 1 .
\end{aligned}
$$
Comme $b = -1$, le terme contenant $b^k$ a le signe de $(-1)^k$, de sorte que les panneaux alternent.
:::

:::attenzione
Dans les puissances de $b$ et $a$, l’exposant s’applique au signe et au coefficient. Dans l’extension de $(2x - 1)^4$ le second terme est $4 \, (2x)^3 (-1) = -32x^3$. L’écriture de $4 \cdot 2x^3$ à la place de $4 \, (2x)^3$ donnerait $8x^3$, puisque l’exposant $3$ ne s’appliquerait alors qu’à $x$ et non au coefficient $2$.
:::

:::teorema{#termine-generale titolo="Terme général du développement"}
On peut trouver un terme individuel d’une expansion sans écrire les autres. Dans l’expansion de $(a + b)^n$ en puissances descendantes de $a$, le terme en position $k + 1$ est
$$
T_{k + 1} = \binom{n}{k} a^{n - k} b^k ,
\qquad
0 \leq k \leq n .
$$
La valeur de $k$ est l’exposant de $b$. Par exemple, le coefficient de $x^3$ dans l’expansion de $(x + 2)^5$ est obtenu lorsque l’exposant de $x$ est $5 - k = 3$, c’est-à-dire pour $k = 2$, et est égal à
$$
\binom{5}{2} \cdot 2^2 = 10 \cdot 4 = 40 .
$$
Le terme est donc $40x^3$, le troisième terme de l’expansion.
:::

:::esempio{titolo="Terme indépendant de x"}
Déterminer le terme indépendant de $x$ dans l’extension de $\left( x^2 + \dfrac{2}{x} \right)^6$, pour $x \neq 0$. Avec $a = x^2$ et $b = \dfrac{2}{x} = 2x^{-1}$, le terme général est
$$
T_{k + 1} = \binom{6}{k} \left( x^2 \right)^{6 - k} \left( 2x^{-1} \right)^k = \binom{6}{k} \, 2^k \, x^{12 - 2k - k} = \binom{6}{k} \, 2^k \, x^{12 - 3k} .
$$
Le terme est indépendant de $x$ lorsque l’exposant est zéro, c’est-à-dire $12 - 3k = 0$, donc $k = 4$. La durée requise est :
$$
T_5 = \binom{6}{4} \cdot 2^4 = 15 \cdot 16 = 240 .
$$
:::

::::teorema{#somma-binomiali titolo="Somme des coefficients binomiaux"}
Pour chaque nombre naturel $n$,
$$
\binom{n}{0} + \binom{n}{1} + \ldots + \binom{n}{n} = 2^n ,
$$
et pour $n \geq 1$ nous avons aussi
$$
\binom{n}{0} - \binom{n}{1} + \binom{n}{2} - \ldots + (-1)^n \binom{n}{n} = 0 .
$$
La première identité indique que la somme de la ligne $n$ du triangle Pascal est $2^n$. Puisque $\dbinom{n}{k}$ compte des sous-ensembles d’éléments $k$, la même identité compte tous les sous-ensembles d’un ensemble avec des éléments $n$, en accord avec le nombre de sous-ensembles obtenu à partir de sélections ordonnées avec répétition. Pour $n = 4$, nous avons $1 - 4 + 6 - 4 + 1 = 0$.

:::dimostrazione
Appliquer le théorème binôme pour des valeurs particulières de $a$ et $b$. Avec $a = b = 1$, chaque puissance de $a$ et de $b$ égale $1$, donc
$$
2^n = (1 + 1)^n = \sum_{k = 0}^{n} \binom{n}{k} .
$$
Avec $a = 1$ et $b = -1$, le terme en position $k + 1$ est égal à $\dbinom{n}{k} (-1)^k$, donc
$$
0 = 0^n = (1 - 1)^n = \sum_{k = 0}^{n} (-1)^k \binom{n}{k} ,
$$
où $0^n = 0$ puisque $n \geq 1$.
:::
::::

## Problèmes de dénombrement

:::osservazione{#scelta-modello titolo="Choisir le modèle de dénombrement"}
Le modèle de comptage dépend des réponses à trois questions sur le problème. L’ordre des objets choisis est-il important ? Les objets peuvent-ils se répéter ? Tous les objets disponibles sont-ils utilisés ?

| L’ordre compte | Répétition autorisée | Modèle | Nombre |
| --- | --- | --- | --- |
| Oui | Non | Arrangements sans répétition | $D_{n,k} = \dfrac{n!}{(n - k)!}$ |
| Oui | Oui | Arrangements avec répétition | $D'_{n,k} = n^k$ |
| Oui, tous les objets sont utilisés | Non | Permutations | $P_n = n!$ |
| Non | Non | Combinaisons sans répétition | $C_{n,k} = \dbinom{n}{k}$ |
| Non | Oui | Combinaisons avec répétition | $C'_{n,k} = \dbinom{n + k - 1}{k}$ |

Par exemple, une sélection sur le podium est une sélection ordonnée sans répétition, un NIP est une sélection ordonnée avec répétition, et une équipe de soccer à cinq faces est une sélection non ordonnée sans répétition. Un problème lié aux contraintes est souvent réparti en étapes ou cas, en utilisant le modèle approprié pour chaque partie.
:::

:::esempio{titolo="Anagrammes avec contraintes"}
Le mot $LIBRO$ a des lettres distinctes de $5$, donc il a des anagrammes de $5! = 120$. Comptez les anagrammes qui commencent et finissent par un consonne en trois étapes. Choisir la première lettre des consonnes $L$, $B$, $R$ de manière $3$ et la dernière parmi les consonnes restantes de $2$. Les lettres centrales $3$ peuvent être disposées de manière $3! = 6$. Le nombre d’anagrammes est donc $3 \cdot 2 \cdot 6 = 36$.

Pour compter les anagrammes avec les voyelles $I$, $O$ à côté les unes des autres, traitez la paire de voyelles comme un seul bloc. Les objets à organiser sont le bloc et les consonnes $3$, donnant des objets $4$ qui peuvent être disposés de manière $4! = 24$. Dans le bloc, les voyelles peuvent être disposées de façon $2! = 2$ ($IO$ ou $OI$). Il y a des anagrammes $24 \cdot 2 = 48$ de ce genre, et le nombre avec les voyelles séparées est $120 - 48 = 72$.
:::

:::esempio{titolo="Comités avec au moins un membre d’un groupe donné"}
De $6$ garçons et filles $4$, choisissez un comité de $3$ personnes avec au moins une fille. Le cas inverse, aucune fille, est plus facile à décrire, donc compter tous les comités et soustraire ceux qui sont entièrement composés de garçons :
$$
\binom{10}{3} - \binom{6}{3} = 120 - 20 = 100 .
$$
On obtient le même nombre en divisant les comités en cas de dissociation selon le nombre de filles et en appliquant le principe de l’addition :
$$
\binom{4}{1} \binom{6}{2} + \binom{4}{2} \binom{6}{1} + \binom{4}{3} \binom{6}{0} = 4 \cdot 15 + 6 \cdot 6 + 4 \cdot 1 = 100 .
$$
:::

:::esempio{titolo="Serpents : trouver le nombre de personnes du total"}
Lors d’un rassemblement, tout le monde s’est serré la main avec les autres personnes, et il y avait des poignées de main $28$. Le nombre de personnes $n$ satisfait
$$
\binom{n}{2} = \frac{n \, (n - 1)}{2} = 28 ,
\qquad
\text{C’est-à-dire,}
\qquad
n^2 - n - 56 = 0 .
$$
Les solutions de l’équation sont $n = 8$ et $n = -7$. Le nombre de personnes est un nombre naturel supérieur ou égal à $2$, donc il y a des personnes $8$.
:::
