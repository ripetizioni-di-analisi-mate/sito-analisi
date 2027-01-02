---
titolo: "Dénombrement"
sommario: "Compter les choix et les arrangements possibles sans les énumérer un à un. Reconnaître les questions qui se résolvent à l’aide du principe multiplicatif, des permutations, des arrangements ou des combinaisons."
---

## Le principe multiplicatif

:::teorema{#principio-moltiplicazione titolo="Principe multiplicatif"}
La combinatoire étudie comment compter les façons de sélectionner ou d’arranger des objets sans les énumérer un par un. Son outil de base est le **principe multiplicatif**, également appelé le principe de comptage fondamental. Supposons qu’un choix ait deux étapes successives. Si la première étape est terminée par $m$ et que pour chacune d’entre elles, la deuxième étape est terminée par $n$, le nombre de façons des terminer est
$$
m \cdot n
$$
car chacun des choix $m$ dans la première étape peut être jumelé avec les choix $n$ dans la seconde. Les choix complets forment donc des groupes $m$ de choix $n$ chacun. Le principe s’étend à plus d’étapes. Un restaurant propose des plats $3$, des plats $4$ et des desserts $2$, de sorte qu’un repas composé d’un de chacun peut être choisi de manière $3 \cdot 4 \cdot 2 = 24$.
:::

:::esempio{#diagramma-ad-albero titolo="Arbres de dénombrement"}
Un **arbre de dénombrement** montre les choix à chaque étape. Dessiner une branche du point de départ pour chaque choix possible à la première étape. À la fin de chaque branche, dessinez une branche pour chaque choix possible à la deuxième étape et continuez de la même façon. Chaque chemin du point de départ à un point de départ représente un choix complet, donc compter les points de départ compte les choix. Avec les premiers plats $2$, les pâtes et le riz, et les plats principaux $3$, la viande, le poisson et les légumes, l’arbre a des branches $2$ à la première étape et $3$ branches de chacun de ces. Il y a des choix complets $2 \cdot 3 = 6$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=12 ymin=-0.8 ymax=5.8 linee="0,2.5 3,4;0,2.5 3,1;3,4 6,5;3,4 6,4;3,4 6,3;3,1 6,2;3,1 6,1;3,1 6,0" punti="0,2.5,pieno;3,4,pieno;3,1,pieno;6,5,pieno;6,4,pieno;6,3,pieno;6,2,pieno;6,1,pieno;6,0,pieno" etichette="1.9,4.3,pâtes;2.1,0.35,riz;6.4,4.85,pâtes et viande;6.4,3.85,pâtes et poisson;6.4,2.85,pâtes et légumes;6.4,1.85,riz et viande;6.4,0.85,riz et poisson;6.4,-0.15,riz et légumes" titolo="Diagramme d’arbre pour les cours $2$ et les cours principaux $3$. Il y a des chemins $2 \cdot 3 = 6$, un pour chaque repas."}

Un diagramme d’arbre aide également lorsque le nombre de choix à une étape dépend du choix fait à l’étape précédente. Dans ce cas, le principe de la multiplication ne s’applique pas directement. Comptez plutôt les paramètres de l’arbre.
:::

:::teorema{#principio-somma titolo="Principe additif"}
Supposons que les choix possibles se divisent en deux groupes non chevauchants, avec des choix $m$ dans le premier et $n$ dans le second. Le nombre total de choix est
$$
m + n .
$$
Le principe d’ajout s’applique lorsque l’on fait un choix *un seul* parmi différentes solutions de rechange. Le principe de la multiplication s’applique lorsqu’il s’agit de faire plusieurs choix successifs. Quelqu’un voyageant de Rome à Milan peut prendre un des trains $5$ matin ou un des vols $3$, donnant des possibilités $5 + 3 = 8$. Quelqu’un prenant un train de Rome à Milan puis un bus de Milan à Côme, avec des bus $4$, a des possibilités $5 \cdot 4 = 20$.
:::

## Factorielles et permutations

:::definizione{#fattoriale titolo="Factorielles"}
La **factorielle** d’un nombre naturel $n \geq 1$ est le produit de tous les nombres naturels de $1$ à $n$. Il est écrit $n!$.
$$
n! = n \cdot (n - 1) \cdot (n - 2) \cdots 2 \cdot 1 .
$$
Par convention, $0! = 1$. Les premières valeurs sont $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$ et $7! = 5040$. Les factoriaux croissent rapidement, mais nous pouvons simplifier un quotient sans évaluer tous les factoriaux en entier parce que $n! = n \cdot (n - 1)!$. Par exemple,
$$
\frac{8!}{6!} = \frac{8 \cdot 7 \cdot 6!}{6!} = 8 \cdot 7 = 56 .
$$
:::

:::definizione{#permutazioni-semplici titolo="Permutations d’objets distincts"}
Un **permutation** d’objets distincts de $n$ est un moyen des organiser tous en une rangée, c’est-à-dire des mettre en ordre. Le nombre de permutations des objets $n$ est
$$
P_n = n! .
$$
La formule découle du principe de multiplication. Il y a des choix $n$ pour la première position, des objets $n - 1$ pour la seconde, $n - 2$ pour la troisième, et ainsi de suite jusqu’à ce qu’un seul objet reste pour la dernière position. Les permutations comptent les façons d’organiser les gens en ligne, les livres sur une étagère, ou les examens sur un horaire. Cinq personnes peuvent se mettre en ligne à un comptoir de service de différentes façons $P_5 = 5! = 120$.
:::

:::esempio{titolo="Permutations de trois lettres"}
Il y a des permutations $3! = 6$ des lettres $A$, $B$ et $C$.
$$
ABC, \quad ACB, \quad BAC, \quad BCA, \quad CAB, \quad CBA .
$$
Les deux premiers commencent avec $A$, les deux suivants avec $B$, et les deux derniers avec $C$. Une fois la première lettre fixée, les deux autres peuvent être disposés de manière $2! = 2$, donnant des permutations $3 \cdot 2 = 6$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=10 ymin=0 ymax=7 linee="0,3.5 3,5.5;3,5.5 6,6;3,5.5 6,5;0,3.5 3,3.5;3,3.5 6,4;3,3.5 6,3;0,3.5 3,1.5;3,1.5 6,2;3,1.5 6,1" punti="0,3.5,pieno;3,5.5,pieno;6,6,pieno;6,5,pieno;3,3.5,pieno;6,4,pieno;6,3,pieno;3,1.5,pieno;6,2,pieno;6,1,pieno" etichette="6.4,5.85,ABC;6.4,4.85,ACB;1.9,5.75,A;6.4,3.85,BAC;6.4,2.85,BCA;1.9,3.8,B;6.4,1.85,CAB;6.4,0.85,CBA;1.9,0.6,C" titolo="Permutations de $A$, $B$ et $C$. Il y a des branches $3$ pour la première lettre, $2$ pour la seconde et $1$ pour la troisième, donnant des chemins $3 \cdot 2 \cdot 1 = 6$."}

:::

:::osservazione{#vincoli-di-posizione titolo="Permutations sous contraintes"}
Lorsque certains objets doivent être à côté les uns des autres, traitez-les comme un seul bloc. Supposons qu’Anna et Bruno se tiennent à côté l’un de l’autre dans une file de $5$. Leur bloc et les autres personnes $3$ font des éléments $4$ qui peuvent être disposés de manière $4!$. Dans le bloc, Anna et Bruno peuvent se tenir dans les ordres $2!$. Par le principe de la multiplication, le nombre de lignes est
$$
4! \cdot 2! = 24 \cdot 2 = 48 .
$$
Quand un objet a une position fixe, il faut seulement organiser les autres. Si Anna doit se tenir en premier, il y a des gammes $4! = 24$.
:::

:::osservazione{#tavolo-rotondo titolo="Placement de personnes autour d’une table ronde"}
Sur une table ronde, les sièges qui diffèrent uniquement par une rotation peuvent être considérés comme identiques. Chaque personne a le même voisin à droite et le même voisin à gauche dans les deux sièges. Avec cette convention, fixer un siège d’une personne et organiser les autres personnes $n - 1$, en donnant des sièges $(n - 1)!$. Six amis peuvent s’asseoir autour d’une table ronde de manière $5! = 120$. Si les rotations sont considérées comme différentes, par exemple parce que les sièges sont numérotés, il y a des sièges $6! = 720$.
:::

## Permutations avec répétition

:::teorema{#permutazioni-con-ripetizione titolo="Permutations avec répétition"}
Disposer les objets $n$ dans une rangée. Supposons que $k_1$ soit identique les uns aux autres, que $k_2$ soit identique les uns aux autres, et ainsi de suite à travers un groupe final d’objets identiques $k_r$, avec $k_1 + k_2 + \dots + k_r = n$. Le nombre de dispositions distinctes est
$$
P_n^{(k_1, k_2, \dots, k_r)} = \frac{n!}{k_1! \cdot k_2! \cdots k_r!} .
$$
Si les objets étaient tous distincts, il y aurait des arrangements $n!$. La réorganisation des objets identiques $k_1$ du premier groupe laisse la ligne inchangée, et il y a des façons $k_1!$ des réorganiser. Le même raisonnement s’applique à chacun des autres groupes. Ainsi, $n!$ compte chaque arrangement $k_1! \cdot k_2! \cdots k_r!$ séparément fois. La division par ce produit donne le nombre de dispositions distinctes. Avec les drapeaux rouges $3$ et bleu $2$, identiques dans chaque couleur, il y a
$$
\frac{5!}{3! \cdot 2!} = \frac{120}{12} = 10
$$
arrangements distincts.
:::

:::esempio{#anagrammi titolo="Anagrammes"}
Un **anagramme** d’un mot est tout arrangement de ses lettres, même celui qui ne forme pas un mot. Si toutes les lettres sont différentes, les anagrammes sont les permutations de lettres distinctes. Si certaines lettres se répètent, compter les permutations avec des lettres répétées.

- Le mot italien ROMA a des lettres distinctes de $4$ et donc des anagrammes de $4! = 24$.
- Le mot italien CAMERA a des lettres $6$. La lettre A se produit $2$ fois, il y a donc des anagrammes $\dfrac{6!}{2!} = 360$.
- Le mot BANANA a des lettres $6$. A se produit $3$ fois et N se produit $2$ fois, il y a donc des anagrammes $\dfrac{6!}{3! \cdot 2!} = \dfrac{720}{12} = 60$.

Une lettre qui n’est produite qu’une seule fois contribuerait au dénominateur du facteur $1! = 1$, de sorte qu’elle peut être omise du dénominateur.
:::

## Arrangements sans répétition

:::definizione{#disposizioni-semplici titolo="Arrangements sans répétition"}
Pour faire une **sélection ordonnée sans répétition** à partir d’objets distincts de $n$, choisissez $k$ d’entre eux et assignez-les à des positions $k$, avec $k \leq n$. Le résultat est une ligne d’objets différents $k$ choisis à partir du $n$ disponible. Deux sélections sont différentes si elles contiennent des objets différents ou les mêmes objets dans un ordre différent. Le nombre de sélections ordonnées sans répétition est
$$
D_{n,k} = n \cdot (n - 1) \cdot (n - 2) \cdots (n - k + 1) = \frac{n!}{(n - k)!} ,
$$
le produit des entiers consécutifs $k$ en ordre décroissant commençant par $n$. Cette formule découle également du principe de la multiplication. Il y a des choix $n$ pour la première position, $n - 1$ pour la seconde, et ainsi de suite pour les positions $k$. Les sélections ordonnées comptent les classements, les podiums et les affectations de différents bureaux à différentes personnes. Dans une course avec des athlètes $8$, il y a des podiums possibles $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-0.6 ymax=2.8 poligoni="0,0 2,0 2,1.5 0,1.5;3.5,0 5.5,0 5.5,1.5 3.5,1.5;7,0 9,0 9,1.5 7,1.5" etichette="0.75,0.55,8;4.25,0.55,7;7.75,0.55,6;2.6,0.55,·;6.1,0.55,·;0.45,1.95,1re place;3.95,1.95,2e place;7.45,1.95,3e place" titolo="Les choix pour les trois podiums avec les athlètes $8$ donnent $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$."}

:::

:::osservazione{#permutazioni-come-disposizioni titolo="Permutations et arrangements"}
Lorsque $k = n$, chaque sélection ordonnée utilise tous les objets et est donc une permutation. En effet, $D_{n,n} = n! = P_n$. La formule factorielle donne le même résultat par la convention $0! = 1$, puisque $\dfrac{n!}{0!} = n!$.
:::

:::esempio{#cifre-diverse titolo="Nombres dont les chiffres sont distincts"}
Les chiffres $1$, $2$, $3$, $4$ et $5$ peuvent former des numéros $D_{5,3} = 5 \cdot 4 \cdot 3 = 60$ de chiffres $3$ distincts. L’ordre est important ($123$ et $321$ sont des nombres différents), et aucun chiffre n’est répété. Si $0$ est disponible, il y a un choix de moins pour la première position car un nombre à trois chiffres ne peut pas commencer par $0$. Avec les chiffres de $0$ à $9$, il y a des choix de $9$ de $1$ à $9$ pour le premier chiffre, $9$ autres chiffres, y compris $0$ pour le second, et $8$ autres chiffres pour le troisième. Le nombre de chiffres à chiffres $3$ avec des chiffres distincts est donc $9 \cdot 9 \cdot 8 = 648$.
:::

## Arrangements avec répétition

:::definizione{#disposizioni-con-ripetizione titolo="Arrangements avec répétition"}
Dans une **sélection ordonnée avec répétition** à partir d’objets $n$, faites des choix $k$ et enregistrez-les dans des positions $k$. Chacune des positions $k$ contient un des objets $n$, et le même objet peut apparaître plus d’une fois. Ici $k$ peut même dépasser $n$. Le nombre de sélections ordonnées avec répétition est
$$
D'_{n,k} = n^k ,
$$
car chacune des fonctions $k$ peut être remplie de façon $n$ indépendamment des autres. Par le principe de multiplication, multipliez les facteurs $k$ égaux à $n$. Sélections ordonnées avec codes de comptage de répétition, NIP et mots de passe dans lesquels un symbole peut répéter. Il y a des NIP $10^4 = 10\,000$ avec des chiffres $4$, chacun de $0$ à $9$.
:::

:::esempio{#codici-e-totocalcio titolo="Codes et grilles de pronostics de football"}
Lorsque les postes ont un nombre de choix différent, appliquer le principe de multiplication directement. Un code se compose de lettres $2$ choisies parmi les lettres $21$ de l’alphabet italien, suivies de chiffres $3$. Les lettres et les chiffres peuvent se répéter. Le code peut être formé en
$$
21^2 \cdot 10^3 = 441 \cdot 1000 = 441\,000
$$
Oui. En Italie, la piscine de football Totocalcio, une entrée attribue l’un des trois symboles $1$, $X$ ou $2$ à chaque match. Pour les matches $14$, il y a des entrées possibles $3^{14} = 4\,782\,969$.
:::

:::attenzione
Pour les tirages ordonnés avec répétition, la base de la puissance est le nombre de symboles disponibles et l’exposant est le nombre de positions. Le nombre de suites de $3$ lancers d’une pièce, en notant T pour face et C pour pile, est $2^3 = 8$, et *non* $3^2 = 9$.
$$
TTT, \quad TTC, \quad TCT, \quad TCC, \quad CTT, \quad CTC, \quad CCT, \quad CCC .
$$

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-0.8 ymax=7.8 linee="0,3.5 3,5.5;0,3.5 3,1.5;3,5.5 6,6.5;3,5.5 6,4.5;3,1.5 6,2.5;3,1.5 6,0.5;6,6.5 9,7;6,6.5 9,6;6,4.5 9,5;6,4.5 9,4;6,2.5 9,3;6,2.5 9,2;6,0.5 9,1;6,0.5 9,0" punti="0,3.5,pieno;3,5.5,pieno;3,1.5,pieno;6,6.5,pieno;6,4.5,pieno;6,2.5,pieno;6,0.5,pieno;9,7,pieno;9,6,pieno;9,5,pieno;9,4,pieno;9,3,pieno;9,2,pieno;9,1,pieno;9,0,pieno" etichette="2.6,5.85,T;2.6,0.75,C;5.6,6.85,T;5.6,4.85,C;5.6,2.85,T;5.6,0.85,C;9.3,6.85,TTT;9.3,5.85,TTC;9.3,4.85,TCT;9.3,3.85,TCC;9.3,2.85,CTT;9.3,1.85,CTC;9.3,0.85,CCT;9.3,-0.15,CCC" titolo="Trois lancers d’une pièce. Chacun des $3$ lancers offre $2$ possibilités, soit $2^3 = 8$ suites."}

:::

## Combinaisons et coefficients binomiaux

:::definizione{#combinazioni-semplici titolo="Combinaisons sans répétition"}
Pour former une **combinaison sans répétition** à partir d’objets distincts de $n$, prenez $k$ d’entre eux pour faire un groupe de taille $k$, avec $k \leq n$. Le groupe contient des objets différents $k$ choisis parmi les $n$ disponibles, sans égard à la commande. Deux combinaisons ne diffèrent que si elles contiennent des objets différents. Le nombre de combinaisons sans répétition est
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n!}{k! \, (n - k)!} .
$$
Diviser par $k!$ car chaque groupe d’objets $k$ apparaît parmi les sélections ordonnées dans toutes les commandes possibles de $k!$, mais juste une fois parmi les combinaisons. Les combinaisons comptent les comités, les équipes, les mains de cartes et les groupes de questions choisis dans une liste. Une délégation de $2$ peut être choisie parmi les $6$ personnes
$$
C_{6,2} = \frac{6 \cdot 5}{2 \cdot 1} = 15
$$
Oui.
:::

:::definizione{#coefficiente-binomiale titolo="Coefficient binomial"}
Le numéro $C_{n,k}$ peut également être écrit $\dbinom{n}{k}$. Ceci est lu « $n$ choisissez $k$ » et s’appelle un **coefficient binomial**.
$$
\binom{n}{k} = \frac{n!}{k! \, (n - k)!} = \frac{n \cdot (n - 1) \cdots (n - k + 1)}{k!} .
$$
Pour le calcul à la main, le deuxième formulaire est le plus rapide. Utiliser des facteurs de descente $k$ à partir de $n$ dans le numérateur et $k!$ dans le dénominateur. Par exemple,
$$
\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = \frac{720}{6} = 120 .
$$
:::

:::teorema{#proprieta-binomiale titolo="Propriétés des coefficients binomiaux"}
Les trois égalités suivantes tiennent pour chaque nombre naturel $n \geq 1$ et chaque $k$ de telle sorte que $0 \leq k \leq n$.

- $\dbinom{n}{0} = \dbinom{n}{n} = 1$, car il n’y a qu’une seule façon de choisir aucun objet et une seule façon de choisir tous ces objets.
- $\dbinom{n}{1} = n$, parce que choisir un objet signifie spécifier lequel.
- $\dbinom{n}{k} = \dbinom{n}{n - k}$, parce que choisir les objets $k$ à prendre est équivalent à choisir les objets $n - k$ à laisser derrière.

La troisième propriété s’appelle **symétrie**. Il nous permet de remplacer $k$ par $n - k$ lorsque $n - k$ est plus petit. Par exemple, $\dbinom{20}{18} = \dbinom{20}{2} = \dfrac{20 \cdot 19}{2} = 190$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-1.6 ymax=5 poligoni="0,0 1.1,0 1.1,0.2 0,0.2;1.5,0 2.6,0 2.6,1.2 1.5,1.2;3,0 4.1,0 4.1,3 3,3;4.5,0 5.6,0 5.6,4 4.5,4;6,0 7.1,0 7.1,3 6,3;7.5,0 8.6,0 8.6,1.2 7.5,1.2;9,0 10.1,0 10.1,0.2 9,0.2" etichette="0.3,0.55,1;0.45,-0.5,0;1.8,1.55,6;1.95,-0.5,1;3.3,3.35,15;3.45,-0.5,2;4.8,4.35,20;4.95,-0.5,3;6.3,3.35,15;6.45,-0.5,4;7.8,1.55,6;7.95,-0.5,5;9.3,0.55,1;9.45,-0.5,6;9.4,-1.2,k" titolo="Les coefficients $\dbinom{6}{k}$ pour $k = 0, 1, \dots, 6$. Les valeurs $1$, $6$, $15$, $20$, $15$, $6$ et $1$ lisent la même chose dans les deux sens parce que $\dbinom{6}{k} = \dbinom{6}{6 - k}$."}

:::

:::esempio{#strette-di-mano titolo="Poignées de main et tournois toutes rondes"}
Si chacune des personnes $n$ se serre la main une fois avec chaque autre personne, chaque poignée de main correspond à une paire de personnes et l’ordre au sein d’une paire n’a pas d’importance. Le nombre de poignées de main est donc
$$
\binom{n}{2} = \frac{n \, (n - 1)}{2} .
$$
Avec les personnes $4$, il y a des poignées de main $\dbinom{4}{2} = 6$. Avec les personnes $10$, il y a $\dfrac{10 \cdot 9}{2} = 45$. Le même calcul compte les matchs dans un tournoi de tournoi à la ronde, dans lequel chaque équipe joue une fois toutes les autres équipes. Dans un tournoi à domicile, chaque équipe joue deux fois, une fois à chaque équipe. Order puis importe et il y a des jeux $D_{n,2} = n \, (n - 1)$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=4 ymin=-0.8 ymax=3.8 linee="0,0 3,0 3,3 0,3 0,0;0,0 3,3;3,0 0,3" punti="0,0,pieno;3,0,pieno;3,3,pieno;0,3,pieno" etichette="-0.45,-0.45,A;3.15,-0.45,B;3.15,3.2,C;-0.45,3.2,D" titolo="Quatre personnes $A$, $B$, $C$ et $D$. Chaque segment de ligne représente une poignée de main, et il y a des segments $\dbinom{4}{2} = 6$."}

:::

:::esempio{#diagonali-di-un-poligono titolo="Diagonales d’un polygone"}
Une **diagonale** d’un polygone est un segment qui relie deux sommets non consécutifs. Dans un polygone avec des sommets $n$, les segments $\dbinom{n}{2}$ rejoignent des paires de sommets, et $n$ de ces segments sont des côtés. Le nombre de diagonales est donc
$$
\binom{n}{2} - n = \frac{n \, (n - 1)}{2} - n = \frac{n \, (n - 3)}{2} .
$$
Une autre façon d’obtenir le même résultat est de compter les diagonales $n - 3$ de chaque sommet, une à chaque sommet autre que lui-même ou l’un de ses voisins. Le produit $n \, (n - 3)$ compte chaque diagonale deux fois, une fois par point de départ, donc diviser par $2$. Un pentagone a des diagonales $\dfrac{5 \cdot 2}{2} = 5$, un hexagone a $\dfrac{6 \cdot 3}{2} = 9$, et un décagone a $\dfrac{10 \cdot 7}{2} = 35$.

::grafico{assi=0 uguale=1 xmin=-3 xmax=3 ymin=-2.4 ymax=2.6 poligoni="0,2 -1.902,0.618 -1.176,-1.618 1.176,-1.618 1.902,0.618" linee="0,2 -1.176,-1.618;0,2 1.176,-1.618;-1.902,0.618 1.902,0.618;-1.902,0.618 1.176,-1.618;1.902,0.618 -1.176,-1.618" punti="0,2,pieno;-1.902,0.618,pieno;-1.176,-1.618,pieno;1.176,-1.618,pieno;1.902,0.618,pieno" titolo="Un pentagone a des diagonales $\dfrac{5 \cdot (5 - 3)}{2} = 5$. Il y a $2$ de chaque sommet, et chaque diagonale a deux paramètres."}

:::

## Choisir une méthode de dénombrement

:::osservazione{#scelta-del-modello titolo="L’ordre compte ? Les répétitions sont-elles permises ?"}
Deux questions permettent de choisir la méthode de dénombrement.

- Premièrement, *l’ordre compte-t-il* ? Si on échange deux des objets choisis, obtient-on un résultat différent ? Sur un podium, l’ordre compte, car la première place et la deuxième sont distinctes. Dans un comité où tous les membres ont le même rôle, l’ordre ne compte pas.
- Deuxièmement, *les répétitions sont-elles autorisées* ? Peut-on choisir plusieurs fois un même objet ? Dans un code confidentiel, un même chiffre peut apparaître plusieurs fois. Sur un podium, un athlète occupe une seule place.

Si l’ordre n’est pas autorisé, comptez les sélections ordonnées sans répétition, $D_{n,k}$. Lorsque tous les objets sont utilisés, ce sont les permutations $P_n$. Si l’ordre est autorisé, comptez les sélections avec répétition, $D'_{n,k} = n^k$. Si l’ordre n’a pas d’importance et que les répétitions ne sont pas autorisées, comptez les combinaisons, $C_{n,k}$.
:::

:::esempio{titolo="Trois façons de compter les choix de deux personnes parmi cinq"}
Considérer trois façons de choisir deux personnes dans un groupe de $5$.

- Un président et un secrétaire occupent différentes fonctions, donc l’ordre est important et il y a des façons $D_{5,2} = 5 \cdot 4 = 20$ des élire.
- Lorsque vous choisissez des représentants $2$ qui auront le même rôle, l’ordre n’a pas d’importance et il y a des façons $C_{5,2} = \dfrac{5 \cdot 4}{2} = 10$.
- Lors de l’attribution d’un prix de janvier et d’un prix de février qui peuvent tous deux aller à la même personne, les questions de commande et les répétitions sont permises. Il y a des façons de faire $D'_{5,2} = 5^2 = 25$.
:::

:::osservazione{#scelte-composte titolo="Choix successifs et cas distincts"}
Lorsqu’une sélection implique plusieurs choix indépendants, compter chacun en utilisant la méthode appropriée et multiplier les résultats par le principe de multiplication. Un comité de $2$ hommes choisis parmi les femmes $5$ et $3$ choisies parmi $6$ peut être formé en
$$
\binom{5}{2} \cdot \binom{6}{3} = 10 \cdot 20 = 200
$$
Oui. Lorsqu’une question permet plusieurs cas alternatifs, tels que « exactement $2$ hommes ou exactement $3$ hommes », compter chaque cas séparément et ajouter les résultats par le principe d’addition.
:::

## Dénombrement par passage au complémentaire

:::teorema{#conteggio-per-complementare titolo="Dénombrer le complémentaire"}
Supposons qu’il y ait des résultats possibles de $N$ et que $M$ d’entre eux n’ait *pas* une propriété spécifiée. Le numéro qui possède la propriété est
$$
N - M .
$$
Chaque résultat a la propriété ou manque. Les cas sont mutuellement exclusifs, donc selon le principe d’addition, $N$ est la somme des deux chefs d’accusation. Cette méthode est la plus rapide pour les questions demandant « *au moins un* ». Pour compter les résultats avec au moins un élément d’un certain type, soustraire les résultats sans *aucun* élément de ce type du total. Il existe des codes $10^3 = 1000$ avec des chiffres $3$ de $0$ à $9$ lorsque la répétition est autorisée. Le nombre sans le chiffre $7$ est $9^3 = 729$ car chaque position a des choix $9$. Le nombre de codes ayant au moins un $7$ est donc
$$
1000 - 729 = 271 .
$$
:::

:::esempio{#almeno-una-donna titolo="Comités comprenant au moins une femme"}
Un comité de $3$ est choisi parmi les hommes de $4$ et les femmes de $3$. Il existe des comités $\dbinom{7}{3} = 35$ dans tous les cas, dont $\dbinom{4}{3} = 4$ ne sont que des hommes. Le nombre de comités comptant au moins une femme est donc de $35 - 4 = 31$. Un décompte direct porte sur trois cas, avec une, deux ou trois femmes, et donne le même résultat.
$$
\binom{3}{1} \binom{4}{2} + \binom{3}{2} \binom{4}{1} + \binom{3}{3} \binom{4}{0} = 18 + 12 + 1 = 31 .
$$

::venn{tipo="incluso" zone="a" nomi="comités,hommes uniquement" elementi="a:31;ab:4" titolo="Parmi les comités possibles de l’$\dbinom{7}{3} = 35$, l’$4$ ne comprend que des hommes et l’$35 - 4 = 31$ comprend au moins une femme."}

:::

:::attenzione
Choisir une femme d’abord et choisir les deux autres personnes parmi tous ceux qui restent compte plusieurs comités plus d’une fois. Avec les nombres dans cet exemple, cela donne $3 \cdot \dbinom{6}{2} = 3 \cdot 15 = 45$, qui dépasse $31$. Un comité composé de deux femmes et d’un homme, par exemple, apparaît deux fois parce que l’une ou l’autre peut être choisie en premier.
:::

## Méthodes rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Vérifier rapidement un résultat"}
Lors d’un examen chronométré, les vérifications suivantes aident à vérifier un décompte.

- **Identifier la méthode de comptage** avant de calculer en demandant l’ordre et la répétition. Les options de quiz incluent souvent les résultats des autres méthodes. Si la réponse correcte est $C_{8,3} = 56$, les options peuvent également inclure $D_{8,3} = 336$ et $8^3 = 512$.
- **Comparer les tailles des résultats**. Pour les mêmes $n$ et $k$, nous avons $C_{n,k} \leq D_{n,k} \leq n^k$. Les combinaisons ignorent l’ordre, et tout arrangement sans répétition est encore possible lorsque la répétition est autorisée. Une option qui viole ces inégalités utilise la mauvaise méthode.
- **Facteurs d’annulation** avant de se multiplier. Par exemple, $\dfrac{10!}{7! \cdot 3!} = \dfrac{10 \cdot 9 \cdot 8}{6} = 120$ sans calculer $10!$.
- **Essayez de petits numéros**. Si la bonne formule n’est pas claire, résolvez le même problème avec les objets $3$ ou $4$ en listant les résultats à la main, puis comparez le résultat avec les formules.
- **Essaie les options**. Pour une question inverse comme « Combien de côtés a un polygone avec les diagonales $20$ ? », remplacez les options dans la formule. Avec $n = 8$, le résultat est $\dfrac{8 \cdot 5}{2} = 20$.

La direction du changement donne un autre contrôle. Une restriction supplémentaire, comme l’obligation pour deux personnes de se tenir ensemble ou d’interdire un chiffre, ne peut pas augmenter le nombre de résultats. Laisser la répétition ne peut pas la diminuer.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=11 ymin=-1 ymax=6.2 poligoni="0,0 2.6,0 2.6,0.56 0,0.56;3.6,0 6.2,0 6.2,3.36 3.6,3.36;7.2,0 9.8,0 9.8,5.12 7.2,5.12" etichette="0.1,0.96,C₈,₃ = 56;0.1,-0.5,combinaisons;3.7,3.76,D₈,₃ = 336;3.7,-0.5,arrangements;7.3,5.52,8³ = 512;7.3,-0.5,avec répétition" titolo="Pour $n = 8$ et $k = 3$, les trois chiffres correspondent à $C_{8,3} \leq D_{8,3} \leq 8^3$, comme le montre $56 \leq 336 \leq 512$."}
:::
