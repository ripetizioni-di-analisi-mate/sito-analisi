---
titolo: "Dénombrement, probabilités et statistique"
sommario: "Choisir une méthode de dénombrement, calculer des probabilités conditionnelles et appliquer le théorème de Bayes. Étudier les fréquences et les indicateurs de statistique descriptive."
---

## Dénombrement par cas et par étapes

:::definizione{#conteggio titolo="Principes d’addition et de multiplication"}
Un problème de comptage commence par une description du résultat. Par exemple, une route peut être identifiée par ses deux côtés de l’angle droit dans l’ordre. Une façon de classer les itinéraires est des regrouper par le mode de transport sur la première étape.

Le **principe d’addition** s’applique lorsque les cas sont disjoints et épuisent toutes les possibilités. Le total est la somme du nombre d’objets dans chaque cas. Si deux cas partagent des objets, les objets comptés deux fois peuvent être soustraits.

Le **principe de multiplication** s’applique aux choix effectués par étapes. Si la première étape a des possibilités $n_1$ et la seconde a des possibilités $n_2$ pour chaque résultat de la première étape, le total est $n_1n_2$. Le nombre de possibilités peut varier d’une étape à l’autre. À un stade donné, le nombre de choix doit être le même pour chaque séquence de choix déjà fait.
:::

:::esempio{titolo="Deux branches offrant des nombres de choix différents"}
Chaque matin, une navette arrive au centre-ville à partir de trois arrêts. À partir de l’un des deux premiers arrêts, il peut être jumelé à l’un des quatre trains régionaux. Depuis le troisième arrêt, il y a deux trains directs à choisir. Chaque résultat est constitué d’un arrêt et d’un train.

Les deux premiers arrêts donnent des paires de $2\cdot4=8$. Le troisième donne $1\cdot2=2$. Comme une paire donnée appartient exactement à l’un des deux cas, le total est $8+2=10$. Le produit $3\cdot4$ comprendrait deux paires non disponibles.
:::

:::osservazione{titolo="Dénombrer en passant au complémentaire"}
Si le nombre total de résultats est connu, il suffit parfois de compter les résultats qui échouent à la condition. Pour un code à cinq chiffres, par exemple, *au moins un zéro* se produit dans des cas $10^5-9^5$. Le total permet chaque chiffre dans chaque position. Chaque code exclu a neuf choix dans chaque position, car zéro est exclu dans tous les.
:::

## Permutations et arrangements

:::definizione{#permutazioni titolo="Choix ordonnés"}
Dans un **choix ordonné** d’objets $k$, l’ordre fait partie du résultat. S’il y a des objets $n$ distincts et que chacun peut apparaître au plus une fois, les premières positions $k$ ont des choix possibles $n,n-1,\ldots,n-k+1$ respectivement. Pour $0\le k\le n$ ceci donne
$$
D_{n,k}=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.
$$
Ici $n!$ est le produit des premiers entiers positifs $n$ et $0!=1$. Pour $k=0$, il y a un résultat, la séquence vide. Avec $k=n$, ce sont les **permutations** de tous les objets $n$, et il y en a $n!$.

Si la répétition est autorisée, chacune des positions $k$ a de nouveau des choix possibles $n$, donnant des séquences $n^k$. La répétition affecte les choix disponibles. Order détermine si deux séquences comptent comme objets distincts.
:::

:::esempio{titolo="Contrainte sur le premier chiffre"}
Considérer les trois chiffres à partir de chiffres distincts dans $0,2,4,7,9$. Le premier chiffre a quatre possibilités, car un zéro de tête donnerait un nombre à deux chiffres. Une fois le premier chiffre fixé, il reste quatre chiffres, dont zéro. Le deuxième chiffre étant également fixé, il y a trois possibilités pour le dernier chiffre. Le total est $4\cdot4\cdot3=48$. Si les mêmes symboles forment un code qui peut commencer par zéro, les résultats changent et le total devient $5\cdot4\cdot3=60$.
:::

:::definizione{titolo="Permutations avec répétition"}
Si les positions $n$ sont remplies par des copies $r_1$ d’un symbole, $r_2$ copies d’un deuxième symbole, et ainsi de suite, avec $r_1+r_2+\cdots=n$, le nombre de séquences distinctes est
$$
\frac{n!}{r_1!\,r_2!\cdots}.
$$
L’étiquetage temporaire de toutes les copies donne des permutations $n!$. Une fois les étiquettes retirées, chaque séquence a été comptée exactement $r_1!\,r_2!\cdots$ fois, car les étiquettes sur des symboles identiques peuvent être échangées dans n’importe quel ordre. Les lettres de MAMMA donnent ainsi des séquences distinctes de $\dfrac{5!}{3!\,2!}=10$.
:::

## Combinaisons et groupes

:::definizione{#combinazioni titolo="Choix sans tenir compte de l’ordre"}
Une **combinaison** est un sous-ensemble d’éléments $k$ choisis parmi les éléments distincts de $n$. Tout groupe d’éléments $k$ peut être commandé de manière $k!$. Comme tous ces ordres décrivent le même groupe, le nombre de combinaisons est
$$
\binom nk=\frac{D_{n,k}}{k!}
         =\frac{n!}{k!(n-k)!},
\qquad 0\le k\le n.
$$
L’expression $\binom nk$ se lit comme suit : « $n$ choisissez $k$ ». L’identité $\binom nk=\binom n{n-k}$ suit parce qu’il faut spécifier qui rejoint le groupe pour déterminer qui est exclu.
:::

:::esempio{titolo="Membres et rôles"}
Sur sept candidats, des comités $\binom73=35$ de trois peuvent être formés. Si les trois membres ont trois rôles différents, chaque comité leur attribue des mandats $3!=6$. Cela produit des résultats $35\cdot6=210$, la même valeur que $D_{7,3}$. L’attribution d’un rôle uniquement au président donnerait plutôt des résultats de $35\cdot3=105$.
:::

:::esempio{titolo="Nombre exact et nombre minimal"}
Un laboratoire possède cinq tubes de type $A$ et quatre de type $B$, tous distinguables. Pour sélectionner quatre tubes avec *exactement* deux du type $A$, choisissez un groupe de chaque type. Cela donne des sélections $\binom52\binom42=10\cdot6=60$.

Pour choisir *au moins* deux tubes de type $A$, les cas possibles ont deux, trois ou quatre tubes de ce type. Ces cas sont disjoints. Le total devient
$$
\binom52\binom42+\binom53\binom41+\binom54\binom40
=60+40+5=105.
$$
:::

:::osservazione{titolo="Cas d’un diviseur constant"}
La division par $k!$ est justifiée parce que chaque groupe d’éléments distincts de $k$ a le même nombre d’ordres. Avec des symboles répétés, cette propriété doit être vérifiée. Par exemple, les lettres $A$ et $B$ produisent les séquences $AA,AB,BA,BB$. Si l’ordre est ignoré, $AB$ et $BA$ deviennent un résultat. Les trois résultats non ordonnés sont représentés par une ou deux séquences.
:::

## Événements, réunion et événement contraire

:::definizione{#eventi titolo="Univers et événements"}
Le **univers** $\Omega$ est l’ensemble des résultats d’une expérience. Un **événement** $A$ est un sous-ensemble de $\Omega$. L’événement se produit lorsque le résultat appartient à $A$. Si $\Omega$ est fini et que tous ses résultats ont la même probabilité,
$$
P(A)=\frac{|A|}{|\Omega|}.
$$
Si les issues ont des probabilités différentes, on additionne les probabilités des issues favorables. Par exemple, lorsqu’on lance deux dés, les couples ordonnés sont équiprobables. Les sommes de $2$ à $12$ n’ont pas toutes la même probabilité car elles correspondent à des nombres de couples différents.
:::

:::definizione{titolo="Opérations sur les événements"}
L’**intersection** $A\cap B$ se produit lorsque les deux événements se produisent. La **réunion** $A\cup B$ se produit lorsqu’au moins un se produit, y compris lorsque les deux se produisent. Le complément $A^c$ contient des résultats pour lesquels $A$ ne se produit pas. On a les formules suivantes.
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B),
\qquad P(A^c)=1-P(A).
$$
L’intersection est soustraite parce qu’elle a été incluse une fois avec $A$ et une fois avec $B$. Pour les événements disjoints, l’intersection est vide, donc la formule se réduit à la somme des probabilités.
:::

:::esempio{titolo="Élèves participant à deux activités"}
Des élèves de $30$ dans une classe, $12$ chanter dans une chorale, $14$ travailler dans un journal, et $5$ font les deux. Soit $A$ l’événement « chante dans la chorale » et $B$ l’événement « travaille au journal ». Les élèves qui participent à une seule activité se répartissent en deux régions disjointes de $12-5=7$ et $14-5=9$ élèves.

::venn{tipo="due" universo=1 ambiente="Ω" zone="a,ab,b" elementi="a:7;ab:5;b:9;u:9" titolo="Effectifs des quatre zones du diagramme. Les trois zones de la réunion comptent respectivement 7, 5 et 9 élèves."}

Pour un étudiant choisi uniformément au hasard, la probabilité d’au moins une activité est $\dfrac{12+14-5}{30}=\dfrac{21}{30}$. La probabilité d’en être exactement un est $\dfrac{7+9}{30}=\dfrac{16}{30}$, tandis que neuf étudiants ne participent à aucune activité.
:::

## Conditionnement et indépendance

:::definizione{#condizionata titolo="Probabilité conditionnelle"}
Si $B$ est connu et $P(B)>0$, la **probabilité de $A$ donnée $B$** est
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
Le dénominateur se réfère à la population conforme aux renseignements $B$. Le numérateur compte la partie de cette population pour laquelle $A$ se trouve également. Multiplier par $P(B)$ donne la règle de multiplication pour les événements :
$$
P(A\cap B)=P(B)P(A\mid B).
$$
La règle s’applique quand même si le résultat du premier choix change les probabilités du second.
:::

:::esempio{titolo="Deux tirages sans remise"}
Un sac contient quatre jetons bleus et trois verts. Pour le bleu suivi du vert, la première probabilité est $\dfrac47$. Après avoir tiré un jeton bleu, il reste six jetons, dont trois verts. Par conséquent
$$
P(\text{bleu, puis vert})=\frac47\cdot\frac36=\frac27.
$$
Si un seul jeton de chaque couleur est requis, ajoutez le cas du vert suivi du bleu, avec la probabilité $\dfrac37\cdot\dfrac46=\dfrac27$. Le total est $\dfrac47$.
:::

:::definizione{titolo="Indépendance"}
Deux événements $A$ et $B$ sont **indépendants** si $P(A\cap B)=P(A)P(B)$. Lorsque $P(B)>0$, cela équivaut à $P(A\mid B)=P(A)$. Savoir que $B$ s’est réalisé ne change donc pas la probabilité de $A$. Par exemple, lors de deux lancers indépendants d’un dé équilibré, même si l’on obtient un $6$ au premier lancer, la probabilité d’obtenir un $6$ au second reste égale à $\dfrac16$.
:::

:::attenzione
Deux événements sont *incompatibles* si leur intersection est vide. Ils sont *indépendants* si la probabilité de leur intersection est le produit de leurs probabilités. Lors du lancer d’une pièce équilibrée, si $A$ signifie « obtenir face » et $B$ « obtenir pile », la probabilité de l’intersection vaut $0$ alors que $P(A)P(B)=\dfrac14$. Ces deux événements incompatibles sont dépendants.
:::

## Formule des probabilités totales et théorème de Bayes

:::definizione{#bayes titolo="Partitions et probabilités totales"}
Les événements $B_1,\ldots,B_m$ forment une **partition** quand ils sont disjoints et leur union est $\Omega$. Si chaque $B_i$ a une probabilité positive, la probabilité de chaque partie de $A$ peut être exprimée en utilisant $P(A\mid B_i)$. Cela donne
$$
P(A)=\sum_{i=1}^{m} P(B_i)P(A\mid B_i).
$$
Chaque terme est la probabilité d’une branche complète. Comme les branches sont disjointes, les probabilités de celles se terminant en $A$ sont ajoutées. Le poids d’un groupe est sa probabilité dans la population. Une moyenne simple des probabilités du groupe ne convient donc que lorsque les poids sont égaux, sauf pour les coïncidences numériques.
:::

:::esempio{titolo="Deux chaînes de contrôle"}
La ligne $B_1$ produit $70\%$ des pièces et en rejette $2\%$. La ligne $B_2$ produit les $30\%$ restants et en rejette $5\%$. Soit $A$ l’événement « la pièce est rejetée ». Les effectifs attendus sur $1000$ pièces permettent de visualiser les pondérations.

| Ligne | Pièces | Pièces rejetées |
|---|---:|---:|
| $B_1$ | $700$ | $14$ |
| $B_2$ | $300$ | $15$ |
| Total | $1000$ | $29$ |

Comme une partie rejetée vient d’une des deux droites, $P(A)=\dfrac{29}{1000}$. Le calcul est équivalent à la somme $0.70\cdot0.02+0.30\cdot0.05$.
:::

:::teorema{titolo="Théorème de Bayes"}
Pour la même partition, si $P(A)>0$, **Théorème de Bayes** est
$$
P(B_j\mid A)=
\frac{P(B_j)P(A\mid B_j)}
     {\displaystyle\sum_{i=1}^{m}P(B_i)P(A\mid B_i)}.
$$
Appliquer la définition de la probabilité conditionnelle. Le numérateur est $P(B_j\cap A)$, soit la contribution de la branche $B_j$. Le dénominateur est la probabilité totale de $A$. Dans l’exemple du contrôle, sur $15$ pièces rejetées, $29$ proviennent de la deuxième ligne. On a donc $P(B_2\mid A)=\dfrac{15}{29}$, alors que $P(A\mid B_2)=\dfrac{5}{100}$.
:::

## Fréquences, tableaux et graphiques

:::definizione{#frequenze titolo="Effectifs, fréquences relatives et conditionnelles"}
L’**effectif** désigne le nombre d’observations qui satisfont à une condition. On obtient la fréquence relative en divisant cet effectif par l’effectif total du groupe considéré. Une fréquence relative peut s’exprimer sous forme d’une fraction, d’un nombre décimal ou d’un pourcentage.

Lorsqu’on étudie deux variables, la **fréquence conjointe** correspond à la proportion d’observations qui présentent simultanément les deux valeurs associées à une case. Une **fréquence marginale** correspond à la proportion d’observations pour lesquelles l’une des variables prend une valeur donnée, quelle que soit la valeur de l’autre variable. Elle se lit à partir du total d’une ligne ou d’une colonne. On calcule une **fréquence relative conditionnelle** au sein de la ligne ou de la colonne déterminée par la condition. L’effectif total du groupe considéré doit être strictement positif.
:::

:::esempio{titolo="Quel dénominateur choisir ?"}
Un cours indique comment les étudiants se sont inscrits et s’ils ont assisté à la première séance.

| Inscription | Présence | Absence | Total |
|---|---:|---:|---:|
| Individuelle | $18$ | $6$ | $24$ |
| En groupe | $12$ | $4$ | $16$ |
| Total | $30$ | $10$ | $40$ |

L’effectif des personnes inscrites individuellement et présentes est $18$. La fréquence relative conjointe vaut $\dfrac{18}{40}$. La fréquence relative marginale de la présence vaut $\dfrac{30}{40}$. Parmi les personnes inscrites individuellement, la proportion de personnes présentes est $\dfrac{18}{24}$. Parmi les personnes présentes, la proportion de personnes inscrites individuellement est $\dfrac{18}{30}$. Une même case peut donc servir à répondre à plusieurs questions selon le groupe de référence choisi.
:::

:::osservazione{titolo="Lire les axes et les unités"}
Dans un diagramme à barres avec une échelle linéaire, la valeur de chaque catégorie est lue à partir de la hauteur de sa barre sur l’échelle indiquée. L’axe vertical peut indiquer des nombres ou des pourcentages. Les pourcentages égaux dans les groupes de différentes tailles correspondent à des dénombrements différents, de sorte que le total du groupe est nécessaire pour récupérer le dénombrement. Dans un diagramme circulaire, l’angle d’un secteur est sa fréquence relative multipliée par $360^\circ$. Un secteur $54^\circ$ représente $\dfrac{54}{360}=\dfrac{3}{20}=15\%$ du total.
:::

## Indicateurs de position et de dispersion

:::definizione{#sintesi-statistica titolo="Moyenne, médiane et mode"}
Pour les observations numériques $N>0$ $x_1,\ldots,x_N$, la **moyenne arithmétique** est $\bar x=\dfrac{x_1+\cdots+x_N}{N}$. Si chaque valeur $v_j$ se produit $f_j$ fois, la même moyenne peut être calculée comme suit :
$$
\bar x=\frac{\sum_j f_jv_j}{\sum_j f_j}.
$$
Pour trouver la **médiane**, triez les observations. Si $N$ est impair, prendre la valeur de rang $\dfrac{N+1}{2}$. Si $N$ est pair, faire la moyenne des valeurs de rangs $\dfrac N2$ et $\dfrac N2+1$. Dans un tableau d’effectifs, les effectifs cumulés permettent de repérer ces rangs. Un **mode** est une valeur dont l’effectif est maximal. Plusieurs valeurs peuvent avoir le même effectif maximal.
:::

:::esempio{titolo="Repérer le rang central dans un tableau d’effectifs"}
Les heures en minutes sont $2,2,4,4,4,10$. À partir des valeurs et de leurs effectifs,
$$
\bar x=\frac{2\cdot2+4\cdot3+10\cdot1}{6}=\frac{26}{6}=\frac{13}{3}.
$$
Les troisième et quatrième observations sont toutes deux de $4$, donc la médiane est de $4$. Le mode est également $4$, puisqu’il se produit trois fois. Si $10$ est changé en $16$, la moyenne augmente de $\dfrac66=1$. La médiane reste $4$ parce que l’ordre des observations moyennes est inchangé.
:::

:::definizione{titolo="Étendue, variance et écart type"}
L’**étendue** est la différence entre le maximum et le minimum. La **variance descriptive** $\sigma^2$ est la moyenne des carrés des écarts à la moyenne. L’**écart type** $\sigma$ en est la racine carrée. Pour des données regroupées par valeur,
$$
\sigma^2=\frac{\sum_j f_j(v_j-\bar x)^2}{\sum_j f_j}
        =\frac{\sum_j f_jv_j^2}{\sum_j f_j}-\bar x^2,
\qquad
\sigma=\sqrt{\sigma^2}.
$$
La seconde formule s’obtient en développant le carré et en utilisant $\sum_j f_jv_j=N\bar x$. Si les mesures sont exprimées en minutes, la variance s’exprime en minutes carrées et l’écart type en minutes. Si l’on demande explicitement la variance corrigée de l’échantillon, on divise la somme des carrés des écarts à la moyenne par $N-1$ pour $N\ge2$.
:::

:::esempio{titolo="Même moyenne, dispersions différentes"}
Les séries de mesures $2,4,6$ et $3,4,5$ ont toutes les deux pour moyenne $4$. Leurs étendues respectives sont $4$ et $2$. Leurs variances descriptives valent $\dfrac{4+0+4}{3}=\dfrac83$ et $\dfrac{1+0+1}{3}=\dfrac23$. Dans la première série, les valeurs sont plus éloignées de la moyenne et l’écart type est donc plus grand.
:::

:::osservazione{titolo="Données agrégées et changements d’échelle"}
Pour combiner des groupes de tailles $n_1,n_2$ et des moyennes $\bar x_1,\bar x_2$, les sommes de leurs valeurs sont $n_1\bar x_1$ et $n_2\bar x_2$. La moyenne combinée est donc $\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$. Les coefficients de pondération sont les effectifs des groupes.

Ajouter la même constante à chaque mesure déplace la moyenne par la même quantité. Les écarts par rapport à la moyenne restent les mêmes, de sorte que la variance et l’écart type sont inchangés. Multiplier chaque observation par $a$ multiplie chaque déviation par $a$. Ainsi, la variance est multipliée par $a^2$ et l’écart type par $|a|$.
:::
