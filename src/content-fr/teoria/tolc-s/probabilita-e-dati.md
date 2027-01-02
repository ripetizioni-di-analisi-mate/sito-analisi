---
titolo: "Probabilités et analyse de données pour le TOLC-S"
sommario: "Décrire l’univers d’une expérience aléatoire, dénombrer les résultats possibles et étudier les événements, les échantillons et les fréquences. Interpréter des tableaux et des graphiques."
---

## Ensembles et issues

:::definizione{#insiemi-ed-esiti titolo="Expérience aléatoire, issue et événement"}
Une **expérience aléatoire** est une expérience dont on ne connaît pas le résultat à l’avance, comme le lancer d’un dé. Chaque résultat possible est une **issue**. L’ensemble de toutes les issues s’appelle l’**univers** et se note $\Omega$, la lettre grecque oméga majuscule. Pour le lancer d’un dé à six faces,
$$
\Omega=\{1,2,3,4,5,6\}.
$$

Un **événement** est un ensemble d’issues, donc un sous-ensemble de $\Omega$, que l’on note par une lettre majuscule. L’événement « obtenir un nombre pair » est $A=\{2,4,6\}$. Un événement *se réalise* lorsque le résultat de l’expérience est l’une de ses issues. Si l’on obtient 4, $A$ se réalise. Si l’on obtient 3, il ne se réalise pas.

L’**événement certain** contient toutes les issues et coïncide donc avec $\Omega$. Pour le dé, « obtenir un nombre inférieur à 7 » est certain. L’**événement impossible** ne contient aucune issue et correspond à l’ensemble vide, noté $\varnothing$. Pour le dé, « obtenir un 7 » est impossible.

La **probabilité** d’un événement $A$ est un nombre compris entre 0 et 1 qui mesure la quantité de $A$ attendue. Il est écrit $P(A)$, « probabilité de $A$ ». L’événement a la probabilité $P(\Omega)=1$ et l’événement impossible a la probabilité $P(\varnothing)=0$. Un résultat négatif, ou un résultat supérieur à 1, signale donc une erreur dans le calcul.
:::

:::teorema{#equiprobabilita titolo="Quand peut-on dénombrer les issues ?"}
Les issues d’une expérience sont **équiprobables** lorsqu’elles ont toutes la même probabilité. Avec un dé **équilibré**, c’est-à-dire non truqué, chacune des six faces a pour probabilité $\dfrac{1}{6}$.

Si $\Omega$ est composé de résultats à la fin, beaucoup de résultats également probables, la probabilité d’un événement $A$ est
$$
P(A)=\frac{|A|}{|\Omega|}.
$$
Le symbole $|A|$ désigne le nombre d’issues de $A$, les *cas favorables*. Le symbole $|\Omega|$ désigne le nombre de toutes les issues, les *cas possibles*. Lorsqu’on lance un dé équilibré, l’événement « obtenir un nombre pair », $A=\{2,4,6\}$, comporte 3 cas favorables sur 6 cas possibles, donc
$$
P(A)=\frac{3}{6}=\frac{1}{2}.
$$
La formule suppose que les issues sont équiprobables. Avec un dé truqué, le même événement comporte toujours 3 faces sur 6, mais sa probabilité est la somme des probabilités des trois faces et dépend de la manière dont le dé est truqué.

On lance deux pièces équilibrées. La lettre $H$ représente face (de l’anglais *head*) et la lettre $T$ représente pile (*tail*). Chaque issue est un couple ordonné de lettres, une par pièce. Ainsi, $HT$ et $TH$ sont deux issues différentes. Il y a quatre issues possibles,
$$
\Omega=\{HH,HT,TH,TT\},
$$
toutes équiprobables, donc chacune a pour probabilité $\dfrac{1}{4}$. L’événement « obtenir exactement une fois face » est $\{HT,TH\}$. On compte 2 cas favorables sur 4. La probabilité est donc $\dfrac{2}{4}=\dfrac{1}{2}$.
:::

:::attenzione
Quand on lance deux pièces, « jamais face », « une fois face » et « deux fois face » sont trois résultats possibles. Leurs probabilités respectives $\dfrac{1}{4}$, $\dfrac{1}{2}$ et $\dfrac{1}{4}$ montrent qu’ils ne sont pas équiprobables. Les compter comme trois cas équiprobables donnerait à tort la probabilité $\dfrac{1}{3}$ pour « une fois face ».
:::

## Dénombrement tenant compte de l’ordre

:::teorema{#conteggi titolo="Choix successifs et principe multiplicatif"}
Le **principe multiplicatif** compte les cas sans les énumérer, même dans les problèmes où rien n’est choisi au hasard. Si un choix est fait en deux étapes, avec des possibilités $m$ dans la première et $n$ dans la seconde, quel que soit le premier choix, il y a des choix $m\cdot n$ dans l’ensemble. Avec 3 T-shirts et 2 paires de pantalons, chaque T-shirt accompagne chaque paire de pantalons, il y a donc des tenues $3\cdot2=6$. Avec plus de deux étapes, les possibilités de toutes les étapes sont multipliées.

Un code de 3 lettres est formé à partir des 4 lettres $A,B,C,D$. L’ordre est important, car $ABC$ et $CBA$ sont des codes différents.

- **Lettres toutes différentes.** La première position a 4 possibilités. Une lettre a été utilisée, donc la deuxième a 3 et la troisième a 2. Il y a des codes $4\cdot3\cdot2=24$. Les séquences ordonnées de différents objets $k$ choisis à partir de $n$ s’appellent **des dispositions sans répétition**.
- **Répétition des lettres autorisée.** Chaque position a 4 possibilités, il y a donc des codes $4\cdot4\cdot4=4^3=64$. Les séquences ordonnées dans lesquelles des objets peuvent être répétés sont appelées **arrangements avec répétition** ; avec les objets $n$ et les positions $k$ il y a $n^k$.

Une restriction sur une position réduit ses possibilités. Dans un numéro à trois chiffres, le premier chiffre n’est pas 0, donc il a 9 possibilités, et les deux autres ont chacun 10 points. Il y a des nombres à trois chiffres $9\cdot10\cdot10=900$.
:::

:::definizione{#permutazioni titolo="Ordre et permutations"}
Un **permutation** d’objets distincts de $n$ est une façon des mettre tous en ligne. Trois livres $A,B,C$ peuvent être placés sur une étagère de 6 façons :
$$
ABC,\quad ACB,\quad BAC,\quad BCA,\quad CAB,\quad CBA.
$$
En effet, la première place a 3 possibilités, la seconde 2 et la troisième 1, et $3\cdot2\cdot1=6$.

Le produit de tous les entiers de 1 à $n$ est appelé la **factorielle** de $n$. On le note $n!$ et on lit « factorielle de $n$ ».
$$
n!=n\cdot(n-1)\cdot(n-2)\cdots2\cdot1.
$$
Par exemple, $4!=4\cdot3\cdot2\cdot1=24$ et $5!=5\cdot4!=120$ ; par convention $0!=1$. Il y a des permutations $n!$ d’objets $n$ distincts.

Si certains objets sont identiques, il y a moins d’ordres distinctifs $n!$. Le mot « mamma » a 3 lettres $M$ et 2 lettres $A$. Si les 5 lettres étaient toutes différentes, elles auraient des ordres $5!=120$. Le fait de partager les 3 lettres $M$ entre elles, de façon $3!=6$, ne change pas le mot, et il en va de même pour les échanges $2!=2$ des lettres $A$. Chaque mot est donc compté $6\cdot2=12$ fois, et le nombre d’anagrammes, c’est-à-dire de différentes séquences des 5 lettres, est
$$
\frac{5!}{3!\cdot2!}=\frac{120}{12}=10.
$$

Par le **principe additif**, si un choix est fait de l’une des deux façons qui ne partagent aucun cas, les possibilités des deux façons sont ajoutées. Un menu propose 2 entrées et 4 cours principaux. Commander un plat unique signifie choisir un départ *ou* un plat principal, il y a donc des possibilités $2+4=6$. Commande d’un départ *et* un cours principal signifie deux choix successifs, il y a donc des possibilités $2\cdot4=8$. Si un seul plat et une paire de plats sont autorisés, les deux caisses ne partagent pas de choix et il y a des possibilités $6+8=14$.
:::

:::esempio{titolo="Deux personnes côte à côte dans une file d’attente"}
Cinq personnes se tiennent dans une file d’attente, et Ada et Bruno sont à côté. La paire est traitée comme un bloc unique. Il y a ensuite des objets 4 à commander, à savoir le bloc et les autres personnes 3, et ils ont des ordres $4!=24$. A l’intérieur du bloc il y a 2 ordres, parce qu’Ada se tient devant Bruno ou derrière lui. Par la règle de produit, il y a des files d’attente $2\cdot24=48$.
:::

## Choix sans tenir compte de l’ordre

:::definizione{#combinazioni titolo="Combinaisons et dénombrements multiples"}
Une **combinaison** est un groupe d’objets $k$ choisis parmi des objets distincts de $n$, dans lesquels l’ordre n’a pas d’importance.

De 4 personnes $A,B,C,D$, 2 représentants sont choisis. Il y a des paires de $4\cdot3=12$ commandées. Dans cette liste, chaque paire apparaît deux fois, par exemple sous $AB$ et $BA$, donc il y a des paires $\dfrac{12}{2}=6$ non ordonnées :
$$
AB,\quad AC,\quad AD,\quad BC,\quad BD,\quad CD.
$$
Le fait de compter le même groupe plusieurs fois s’appelle **comptage multiple**, et du diviser par 2 le supprime. En général, chaque groupe d’objets $k$ apparaît $k!$ fois parmi les séquences ordonnées, car ses éléments ont des ordres $k!$. Le nombre de groupes est écrit comme **coefficient binomial** $\dbinom{n}{k}$, lire « $n$ choisissez $k$ » et égal
$$
\binom nk=\frac{n!}{k!(n-k)!},\qquad 0\le k\le n.
$$
Un comité de 2 personnes choisi parmi 7 est un groupe sans ordre, donc le nombre de comités est
$$
\binom72=\frac{7!}{2!\cdot5!}=\frac{7\cdot6\cdot5!}{2\cdot5!}=\frac{42}{2}=21.
$$
Un président et un secrétaire choisis parmi 7 personnes ont des rôles différents, donc l’ordre compte et il y a des choix $7\cdot6=42$.

Les combinaisons sont également utilisées pour compter les choix de postes. Un chemin de grille de 3 marches à droite et 2 marches à la hausse est déterminé par les 2 positions, parmi les 5 marches vers le haut. Il y a donc des chemins $\dbinom{5}{2}=\dfrac{5!}{2!\cdot3!}=\dfrac{120}{12}=10$.
:::

:::esempio{titolo="Exactement deux éléments d’une même catégorie"}
Une urne contient 3 boules rouges et 3 boules bleues, toutes numérotées pour pouvoir les distinguer. On tire simultanément trois boules à l’aveugle. L’ordre ne compte donc pas et les groupes de 3 boules sont équiprobables. On cherche la probabilité d’obtenir exactement 2 boules rouges.

Les cas possibles sont les groupes de 3 boules choisies parmi 6, soit $\dbinom{6}{3}=\dfrac{6!}{3!\cdot3!}=\dfrac{720}{36}=20$. Pour former un groupe comportant exactement 2 boules rouges, on choisit 2 rouges parmi 3 de $\dbinom{3}{2}=3$ façons et 1 bleue parmi 3 de $\dbinom{3}{1}=3$ façons. D’après le principe multiplicatif, le nombre de cas favorables est
$$
N=\binom32\binom31=3\cdot3=9.
$$
La probabilité requise est $\dfrac{9}{20}$.

Le mot « exactement » exclut les groupes contenant 1 boule rouge et le groupe qui en contient 3. Avec « au moins 2 rouges », on ajoute l’unique groupe formé des 3 rouges. Le nombre de cas favorables passe donc à $9+1=10$ et la probabilité à $\dfrac{10}{20}=\dfrac{1}{2}$.
:::

## Réunion et complémentaire

:::definizione{#unione-e-complemento titolo="Opérations sur les événements"}
On lance un dé et on considère deux événements, $A=\{2,4,6\}$, « obtenir un nombre pair », et $B=\{4,5,6\}$, « obtenir un nombre supérieur à 3 ». Trois opérations permettent de construire de nouveaux événements à partir de ces deux événements.

- La **réunion** $A\cup B$, lu « $A$ union $B$ », se compose des résultats d’au moins un des deux événements. Cela signifie « $A$ ou $B$ ». Ici $A\cup B=\{2,4,5,6\}$.
- L’**intersection** $A\cap B$, lu « $A$ intersection $B$ », se compose des résultats des deux événements. Cela signifie « $A$ et $B$ ». Ici $A\cap B=\{4,6\}$.
- Le **complémentaire** de $A$ se note $A^c$ et se lit « complémentaire de $A$ ». Il contient les issues de $\Omega$ qui n’appartiennent pas à $A$. Il signifie « non $A$ ». Ici, $A^c=\{1,3,5\}$, c’est-à-dire « obtenir un nombre impair ».

Dans les questions, « $A$ ou $B$ » comprend également le cas où les deux se produisent. L’expression « exactement l’un des deux » désigne plutôt l’union sans l’intersection, c’est-à-dire $\{2,5\}$.

Deux événements sont **disjoints**, ou incompatibles, lorsqu’ils n’ont aucune issue en commun, c’est-à-dire lorsque $A\cap B=\varnothing$. Les événements « obtenir un 1 » et « obtenir un 2 » sont disjoints. En revanche, $A$ et $B$ ne le sont pas car ils ont en commun les issues 4 et 6.

Dans la figure, les deux cercles représentent $A$ et $B$, et la région surlignée est l’intersection $A\cap B$.

::venn{tipo="due" zone="ab" titolo="L’intersection contient uniquement les issues communes aux deux événements."}
:::

:::teorema{#regole-eventi titolo="Probabilité d’une réunion et d’un événement contraire"}
Pour chaque paire d’événements $A$ et $B$ deux règles tiennent :
$$
P(A^c)=1-P(A),\qquad
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$
**Probabilité de l’événement contraire.** Les événements $A$ et $A^c$ n’ont aucune issue commune et leur réunion est $\Omega$. La somme de leurs probabilités vaut donc 1. Avec un dé équilibré, « obtenir un 6 » a pour probabilité $\dfrac{1}{6}$, donc « ne pas obtenir de 6 » a pour probabilité $1-\dfrac{1}{6}=\dfrac{5}{6}$.

Le contraire d’« au moins un » est « aucun ». Lorsqu’on lance deux pièces équilibrées, « ne jamais obtenir face » correspond à l’unique issue $TT$, de probabilité $\dfrac{1}{4}$. La probabilité d’obtenir au moins une fois face est donc $1-\dfrac{1}{4}=\dfrac{3}{4}$.

**Probabilité d’une réunion.** Dans la somme $P(A)+P(B)$ les résultats communs sont comptés deux fois, et soustrayant $P(A\cap B)$ les laisse comptés une fois. Pour $A=\{2,4,6\}$ et $B=\{4,5,6\}$, nous avons $P(A)=\dfrac{3}{6}$, $P(B)=\dfrac{3}{6}$ et $P(A\cap B)=\dfrac{2}{6}$, donc
$$
P(A\cup B)=\frac{3}{6}+\frac{3}{6}-\frac{2}{6}=\frac{4}{6}=\frac{2}{3}.
$$
En effet, $A\cup B=\{2,4,5,6\}$ a 4 résultats sur 6. Sans la soustraction, les événements « obtenir un nombre supérieur à 1 » et « obtenir un nombre pair » donneraient $\dfrac{5}{6}+\dfrac{3}{6}=\dfrac{8}{6}$, une valeur supérieure à 1. Si $A$ et $B$ sont disjoints, alors $P(A\cap B)=0$ et la règle se réduit à $P(A\cup B)=P(A)+P(B)$.

Pour « exactement l’un des deux » l’intersection est retirée des deux événements, donc elle est soustraite deux fois : $P(A)+P(B)-2P(A\cap B)=\dfrac{3}{6}+\dfrac{3}{6}-\dfrac{4}{6}=\dfrac{1}{3}$, c’est-à-dire 2 résultats sur 6.

La notation $A\subseteq B$ se lit « $A$ est inclus dans $B$ ». Elle signifie que toute issue de $A$ appartient aussi à $B$. Dans ce cas, $P(A)\le P(B)$, car $B$ contient toutes les issues de $A$. Par exemple, « obtenir un 6 » est inclus dans « obtenir un nombre pair ». On a bien $\dfrac{1}{6}\le\dfrac{3}{6}$.
:::

## Indépendance et conditionnement

:::definizione{#indipendenza-e-condizionamento titolo="Restreindre la population de référence"}
On lance un dé équilibré. On apprend que le résultat est pair, sans savoir lequel. Il reste trois issues équiprobables, 2, 4 et 6. La probabilité d’avoir obtenu 6 vaut donc $\dfrac{1}{3}$, alors qu’avant de disposer de cette information elle valait $\dfrac{1}{6}$.

La **probabilité conditionnelle** de $A$ $B$ est la probabilité de $A$ calculée en sachant que $B$ est survenu. Il est écrit $P(A\mid B)$ et lu « probabilité de $A$ donnée $B$ ». À gauche de la barre verticale se trouve l’événement dont la probabilité est requise, à droite est l’information connue. Si $P(B)>0$, il est défini par
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
L’information réduit l’espace de résultat à l’événement $B$ seul, c’est pourquoi $P(B)$ est le dénominateur. Ce qui reste de $A$ est la partie contenue dans $B$, c’est-à-dire $A\cap B$, qui est le numérateur. La condition $P(B)>0$ évite la division par zéro.

Pour le dé, avec $A=\{6\}$ et $B=\{2,4,6\}$, on a $A\cap B=\{6\}$, $P(A\cap B)=\dfrac{1}{6}$ et $P(B)=\dfrac{3}{6}=\dfrac{1}{2}$. La formule donne
$$
P(A\mid B)=\frac{\frac{1}{6}}{\frac{1}{2}}=\frac{1}{6}\cdot2=\frac{2}{6}=\frac{1}{3},
$$
la même valeur en comptant les résultats restants. Dans les questions la probabilité conditionnelle est introduite par « étant donné que », « sachant que », « parmi ceux qui ».
:::

:::attenzione
$P(A\mid B)$ et $P(B\mid A)$ sont deux probabilités différentes, car l’information connue est différente. La probabilité d’avoir obtenu 6 sachant que le résultat est pair est $\dfrac{1}{3}$. La probabilité que le nombre soit même donné que 6 soit monté est 1, parce que 6 est pair.
:::

:::definizione{#indipendenza titolo="Indépendance et incompatibilité"}
On lance deux fois une pièce équilibrée. Savoir qu’on a obtenu face au premier lancer ne change pas la probabilité d’obtenir face au second, qui reste égale à $\dfrac{1}{2}$.

Deux événements $A$ et $B$ sont **indépendants** lorsque la probabilité de leur réalisation simultanée est égale au produit de leurs probabilités.
$$
P(A\cap B)=P(A)P(B).
$$
Si $P(B)>0$, on divise les deux membres par $P(B)$, d’où $\dfrac{P(A\cap B)}{P(B)}=P(A)$, c’est-à-dire $P(A\mid B)=P(A)$. Savoir que $B$ s’est réalisé ne modifie donc pas la probabilité de $A$.

Pour les deux lancers, l’événement $A$ « obtenir face au premier lancer » est $\{HH,HT\}$ et a pour probabilité $\dfrac{2}{4}=\dfrac{1}{2}$. L’événement $B$ « obtenir face au second lancer » est $\{HH,TH\}$ et a pour probabilité $\dfrac{1}{2}$. L’intersection est $\{HH\}$ et a pour probabilité $\dfrac{1}{4}$. Comme $\dfrac{1}{2}\cdot\dfrac{1}{2}=\dfrac{1}{4}$, l’égalité est vérifiée et les deux événements sont **indépendants**. Même après plusieurs résultats « face » de suite, la probabilité d’obtenir face au lancer suivant reste donc $\dfrac{1}{2}$.

Deux événements de même probabilité ne sont pas nécessairement indépendants. Pour un dé équilibré, les événements $A=\{2,4,6\}$ et $B=\{4,5,6\}$ ont chacun pour probabilité $\dfrac{1}{2}$. Le produit de leurs probabilités vaut $\dfrac{1}{4}$, tandis que leur intersection $\{4,6\}$ a pour probabilité $\dfrac{2}{6}=\dfrac{1}{3}$. Ils sont donc **non indépendants**.

Deux événements **incompatibles**, c’est-à-dire disjoints, de probabilités strictement positives ne sont pas indépendants. En effet, leur intersection a pour probabilité 0 alors que le produit $P(A)P(B)$ est strictement positif. Avec un dé équilibré, « obtenir un 1 » et « obtenir un 2 » sont incompatibles. Le produit de leurs probabilités est $\dfrac{1}{6}\cdot\dfrac{1}{6}=\dfrac{1}{36}$, différent de 0. Si l’on sait qu’on a obtenu un 1, il est impossible d’avoir obtenu un 2.

Une information supplémentaire peut faire perdre leur indépendance à deux événements. Pour les deux lancers, sachant qu’on a obtenu au moins une fois face, il reste les trois issues $HH,HT,TH$, équiprobables. Dans ce nouvel univers, $A$ et $B$ ont chacun pour probabilité $\dfrac{2}{3}$ et l’intersection $\{HH\}$ a pour probabilité $\dfrac{1}{3}$. Comme $\dfrac{2}{3}\cdot\dfrac{2}{3}=\dfrac{4}{9}\ne\dfrac{1}{3}$, les événements $A$ et $B$ ne sont plus indépendants compte tenu de cette information.

L’indépendance est précisée dans l’énoncé (« lancers indépendants », « tirages avec remise », où l’on remet l’objet tiré avant le tirage suivant) ou se vérifie par la formule du produit. Si $A$ et $B$ sont indépendants, leurs complémentaires $A^c$ et $B^c$ le sont aussi.
:::

:::esempio{titolo="Au moins un des deux appareils"}
Deux appareils fonctionnent indépendamment, le premier avec la probabilité $\dfrac{4}{5}$ et le second avec la probabilité $\dfrac{3}{4}$. Nous voulons la probabilité qu’au moins un fonctionne ; son complément est «ni fonctionne». La première ne fonctionne pas avec la probabilité $1-\dfrac{4}{5}=\dfrac{1}{5}$ et la seconde avec la probabilité $1-\dfrac{3}{4}=\dfrac{1}{4}$. Les compléments sont également indépendants, de sorte que ni l’un ni l’autre ne fonctionne avec la probabilité $\dfrac{1}{5}\cdot\dfrac{1}{4}=\dfrac{1}{20}$. La probabilité requise est $1-\dfrac{1}{20}=\dfrac{19}{20}$. Si les deux dispositifs avaient une cause commune de défaillance, comme la même alimentation, les défaillances ne seraient pas indépendantes et le produit ne s’appliquerait pas.
:::

:::esempio{titolo="Exactement trois fois face en quatre lancers"}
On effectue 4 lancers indépendants d’une pièce équilibrée. Chaque suite de 4 résultats a pour probabilité $\dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{1}{2}=\dfrac{1}{16}$. Il existe 4 suites comportant exactement 3 fois face, une pour chacune des positions possibles de l’unique résultat « pile », soit $HHHT,HHTH,HTHH,THHH$. La probabilité d’obtenir exactement 3 fois face est donc $4\cdot\dfrac{1}{16}=\dfrac{1}{4}$.

Si la pièce est biaisée et donne face avec une probabilité $p$ à chaque lancer, les suites qui n’ont pas le même nombre de faces ne sont plus équiprobables. Chaque suite comportant 3 fois face et 1 fois pile a pour probabilité $p\cdot p\cdot p\cdot(1-p)=p^3(1-p)$. La probabilité d’obtenir exactement 3 fois face est $4p^3(1-p)$. Le même raisonnement vaut pour 4 épreuves indépendantes de même probabilité de succès $p$.
:::

## Tirages et arbres de probabilités<span id="échantillonnage-et-arbres-de-probabilités"></span>

:::teorema{#estrazioni-e-diagrammi-ad-albero titolo="Probabilité d’un chemin"}
De la définition $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, multipliant les deux côtés par $P(A)$, on obtient le **principe de multiplication**, qui se maintient lorsque $P(A)>0$ :
$$
P(A\cap B)=P(A)P(B\mid A).
$$
La probabilité que $A$ et $B$ se produisent est la probabilité de $A$ fois la probabilité de $B$ donnée $A$. La règle est également valable lorsque $A$ et $B$ ne se suivent pas dans le temps.

Dans une urne contenant 3 boules rouges et 2 boules bleues, on tire deux boules successivement. On cherche la probabilité qu’elles soient toutes les deux rouges. L’événement $A$ est « la première boule est rouge » et l’événement $B$ est « la seconde boule est rouge ».

- **Sans remise**, on ne remet pas la première boule dans l’urne. Il y a 3 boules rouges sur 5, donc $P(A)=\dfrac{3}{5}$. Après une boule rouge, il reste 4 boules, dont 2 rouges, donc $P(B\mid A)=\dfrac{2}{4}$. La probabilité cherchée vaut $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}=\dfrac{3}{10}$.
- **Avec remise**, on remet la première boule dans l’urne. L’urne retrouve sa composition initiale, donc $P(B\mid A)=\dfrac{3}{5}$ et les deux tirages sont indépendants. La probabilité cherchée vaut $\dfrac{3}{5}\cdot\dfrac{3}{5}=\dfrac{9}{25}$.

Un **arbre de probabilités** représente une expérience en plusieurs étapes. À partir d’un point de départ, il y a une branche pour chaque résultat de la première étape, et à partir de la fin de chaque branche, commencer les branches de la deuxième étape. Chaque branche porte la probabilité de ce résultat, sous réserve des branches avant elle. Un **chemin** est une succession de branches depuis le point de départ jusqu’à la dernière étape.

- Les probabilités des branches à partir du même point s’additionnent jusqu’à 1.
- La probabilité d’un chemin est le produit des probabilités de ses branches, par la règle de multiplication.
- La probabilité d’un événement est la somme des probabilités des chemins qui le produisent, parce que différents chemins sont des événements disjoints.
:::

:::esempio{titolo="Arbre de deux tirages sans remise"}
L’arbre des deux tirages sans remise dans une urne contenant 3 boules rouges et 2 boules bleues comporte quatre chemins.

| Chemin | Produit des deux branches |
| --- | :---: |
| rouge, rouge | $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}$ |
| rouge, bleu | $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}$ |
| bleu, rouge | $\dfrac{2}{5}\cdot\dfrac{3}{4}=\dfrac{6}{20}$ |
| bleu, bleu | $\dfrac{2}{5}\cdot\dfrac{1}{4}=\dfrac{2}{20}$ |

Après une rouge, il reste 2 rouges et 2 bleues. Après une bleue, il reste 3 rouges et 1 bleue. La probabilité d’obtenir une rouge au deuxième tirage vaut donc $\dfrac{2}{4}$ ou $\dfrac{3}{4}$ selon la couleur de la première boule. Les deux tirages sans remise ne sont donc pas indépendants. L’événement « obtenir deux boules de couleurs différentes » correspond aux chemins « rouge, bleue » et « bleue, rouge » et a pour probabilité $\dfrac{6}{20}+\dfrac{6}{20}=\dfrac{12}{20}=\dfrac{3}{5}$.
:::

:::esempio{#probabilita-totale titolo="Additionner les probabilités des chemins et inverser le conditionnement"}
On choisit une des deux urnes à pile ou face avec une pièce équilibrée. Chaque urne a donc pour probabilité $\dfrac{1}{2}$. L’urne $U_1$ contient 3 boules rouges et 1 bleue, l’urne $U_2$ contient 1 rouge et 3 bleues. On tire une boule dans l’urne choisie et on note $R$ l’événement « la boule est rouge ».

**Probabilité d’obtenir une boule rouge.** Deux chemins de l’arbre se terminent par une boule rouge, un par urne.
$$
P(U_1\cap R)=\frac12\cdot\frac34=\frac38,\qquad
P(U_2\cap R)=\frac12\cdot\frac14=\frac18.
$$
Leur somme est $P(R)=\dfrac{3}{8}+\dfrac{1}{8}=\dfrac{4}{8}=\dfrac{1}{2}$.

**Inversion du conditionnement.** La boule tirée est rouge et on cherche la probabilité qu’elle provienne de $U_1$, c’est-à-dire $P(U_1\mid R)$. D’après la définition de la probabilité conditionnelle,
$$
P(U_1\mid R)=\frac{P(U_1\cap R)}{P(R)}=\frac{\frac{3}{8}}{\frac{1}{2}}=\frac{3}{8}\cdot2=\frac{6}{8}=\frac{3}{4}.
$$
Le numérateur est la probabilité du chemin qui passe par $U_1$. Le dénominateur est la somme des probabilités des chemins qui se terminent par une boule rouge. Une boule rouge peut provenir des deux urnes, mais en tirer une fait passer la probabilité de $U_1$ de $\dfrac{1}{2}$ à $\dfrac{3}{4}$ car $U_1$ contient plus de boules rouges que $U_2$.
:::

## Variables et fréquences

:::definizione{#variabili titolo="Définir ce qu’on observe"}
Une enquête statistique recueille des données sur des personnes ou des objets, appelés **unités**.

- Le **population** est l’ensemble des unités concernées par l’enquête, par exemple les élèves d’une école.
- L’**échantillon** est la partie de la population observée, par exemple les 50 étudiants interviewés.
- Une **variable** est la caractéristique enregistrée pour chaque unité, par exemple la couleur ou la hauteur des yeux.

Il existe deux types de variables.

- Une variable **qualitative** a des catégories comme ses valeurs, telles que la couleur des yeux ou l’espèce d’une plante.
- Une variable **quantitative** a des chiffres comme ses valeurs. C’est **discrète** quand les valeurs viennent du comptage, comme le nombre de livres empruntés. Il est **continu** lorsque les valeurs proviennent de la mesure et sont des nombres dans un intervalle, comme une masse ou une durée.

Une masse reste continue même lorsque les balances la montrent arrondie à $2.3\,\mathrm{kg}$. Une variable qualitative reste qualitative même lorsque les catégories ont des codes numériques : si trois espèces sont étiquetées 1, 2 et 3, la moyenne des codes n’a pas de sens, car la moyenne n’est calculée que pour les variables quantitatives.
:::

:::definizione{#frequenze titolo="Effectifs, fréquences relatives et fréquences cumulées"}
Seize étudiants sont invités à se renseigner sur le nombre de livres qu’ils ont empruntés en un mois. Le tableau résume les réponses et $N=16$ représente le nombre total d’observations.

| Livres | Effectif | Fréquence relative | Fréquence cumulée |
| :---: | :---: | :---: | :---: |
| 0 | 5 | $\dfrac{5}{16}$ | 5 |
| 1 | 7 | $\dfrac{7}{16}$ | 12 |
| 2 | 3 | $\dfrac{3}{16}$ | 15 |
| 3 | 1 | $\dfrac{1}{16}$ | 16 |

- Le **effectif** d’une valeur est le nombre de fois qu’il se produit. Il est écrit $n_i$, où l’index $i$ numérote les valeurs : $n_1=5$, $n_2=7$ et ainsi de suite. Les fréquences absolues s’additionnent à $N$, en effet $5+7+3+1=16$.
- La **fréquence relative** d’une valeur est la fraction des données avec cette valeur, c’est-à-dire $f_i=\dfrac{n_i}{N}$. La valeur 1 a la fréquence relative $\dfrac{7}{16}=0.4375$, c’est-à-dire $43.75\%$ des données. Les fréquences relatives s’additionnent jusqu’à 1.
- La **fréquence cumulée** jusqu’à une valeur est le nombre d’observations inférieur ou égal à cette valeur. Il est obtenu en ajoutant les fréquences absolues de la première ligne vers le bas à la ligne de la valeur : $5$, puis $5+7=12$, puis $12+3=15$, puis $15+1=16$. La fréquence cumulative ne diminue jamais, et la dernière correspond à $N$.

La différence entre deux fréquences cumulatives consécutives est une fréquence absolue. Les fréquences cumulatives jusqu’à 2 et jusqu’à 1 sont de 15 et 12, donc la valeur 2 est $15-12=3$ fois.

Les fréquences cumulatives indiquent quelle valeur occupe chaque place dans la liste des données dans l’ordre croissant. Par la fréquence cumulative 5, les endroits 1 à 5 contiennent la valeur 0. Par la fréquence cumulative 12, les places 6 à 12 contiennent la valeur 1. Les deux places centrales sur 16, le huitième et le neuvième, contiennent donc toutes deux 1. La valeur dans la place centrale est appelée la médiane, et ici elle est 1.

Une fréquence absolue est interprétée en même temps que le total auquel elle se réfère : 12 élèves sur 30 sont $40\%$, alors que 12 élèves sur 60 sont $20\%$.

Si un questionnaire permet plusieurs réponses, la même personne est comptée en plusieurs catégories et la somme des fréquences dépasse le nombre de personnes. Sur 10 personnes, 7 choisissent le cinéma et 6 choisissent le sport, avec la somme $7+6=13$.
:::

## Moyenne, médiane et variables

:::definizione{#media-mediana-e-variabili titolo="Moyenne et coefficients de pondération"}
La **moyenne arithmétique** des données numériques $N$ est leur somme divisée par $N$. Il est écrit $\bar x$, lire « $x$ bar ». Les quatre points $6,7,8,7$ ont la moyenne
$$
\bar x=\frac{6+7+8+7}{4}=\frac{28}{4}=7.
$$
Lorsque les données sont résumées dans une table de fréquence, la valeur $x_i$ se produit $n_i$ fois, donc elle contribue au produit $n_ix_i$ à la somme. La moyenne est alors
$$
\bar x=\frac{\sum_i n_ix_i}{\sum_i n_i}.
$$
Le symbole $\sum$, la lettre majuscule grecque sigma, est lu « somme ». Le numérateur est la somme des produits $n_ix_i$ sur toutes les valeurs, et le dénominateur est la somme des fréquences, c’est-à-dire $N$. Pour les livres des 16 étudiants, avec des valeurs $0,1,2,3$ et des fréquences $5,7,3,1$, cela donne
$$
\bar x=\frac{5\cdot0+7\cdot1+3\cdot2+1\cdot3}{16}=\frac{0+7+6+3}{16}=\frac{16}{16}=1.
$$
Dans cette formule, les fréquences sont également appelées **poids**, et la moyenne est appelée **moyenne pondérée**.

La moyenne a la même unité que les données et se situe entre la plus petite et la plus grande valeur. D’après la moyenne et le nombre d’observations, on obtient la somme des données, $N\cdot\bar x$ : quatre points avec la moyenne 7 ont la somme $4\cdot7=28$. Les données individuelles et la médiane, c’est-à-dire la valeur centrale des données commandées, ne peuvent être obtenues. Les données $4,4,4,16$ ont également la somme 28 et la moyenne 7, mais leur valeur centrale est 4, alors que celle des marques ordonnées $6,7,7,8$ est 7.
:::

:::esempio{titolo="Moyenne de deux groupes réunis"}
Un groupe de 10 étudiants a une moyenne de 18 et un groupe de 30 étudiants a une moyenne de 26. La somme des scores du premier groupe est $10\cdot18=180$ et celle du second est $30\cdot26=780$. La moyenne des 40 étudiants est
$$
\bar x=\frac{180+780}{40}=\frac{960}{40}=24.
$$
Le résultat est plus proche de 26 que de 18, car le deuxième groupe est plus grand. La moyenne des deux moyennes, $\dfrac{18+26}{2}=22$, est différente de 24. Les deux valeurs ne coïncident que pour les groupes ayant le même nombre d’observations, ou avec des moyens égaux.
:::

:::definizione{#mediana-moda titolo="Position centrale et dispersion"}
La **médiane** est la valeur dans le lieu central lorsque les données sont écrites dans un ordre croissant, y compris les répétitions.

- Si le nombre de données $N$ est impair, la place centrale est le nombre $\dfrac{N+1}{2}$. Pour les 5 valeurs $3,5,5,8,9$, il s’agit du lieu $\dfrac{5+1}{2}=3$, et la médiane est la troisième valeur, c’est-à-dire 5.
- Si $N$ est pair, les deux rangs centraux sont $\dfrac{N}{2}$ et $\dfrac{N}{2}+1$. La médiane est la moyenne des deux valeurs qui occupent ces rangs. Pour les 4 valeurs $3,5,6,8$, elles sont les deuxième et troisième places, et la médiane est $\dfrac{5+6}{2}=5.5$.

Au moins la moitié des données sont inférieures ou égales à la médiane et au moins la moitié est supérieure ou égale à celle-ci. La médiane ne nécessite que la commande des données, il existe donc aussi pour les catégories ordonnées telles que « faible », « moyen », « élevé ».

Pour les livres des 16 étudiants, les places centrales sont $\dfrac{16}{2}=8$ et $\dfrac{16}{2}+1=9$. Par les fréquences cumulatives 5 et 12, les deux contiennent la valeur 1, donc la médiane est $\dfrac{1+1}{2}=1$.

La médiane des deux groupes combinés est calculée sur la liste complète des données, car les deux médianes ne suffisent pas aux déterminer. Les groupes $1,2,9$ et $3,4,5$ ont des médianes 2 et 4 et combinés avec des médianes $\dfrac{3+4}{2}=3.5$. Les groupes $2,2,2$ et $4,4,4$ ont également des médianes 2 et 4, mais combinés, ils ont des médianes $\dfrac{2+4}{2}=3$.

Le **mode** est la valeur avec la plus haute fréquence. Dans les données $3,5,5,8,9$, le mode est 5. Si plusieurs valeurs ont la même fréquence, il y a plus d’un mode : dans les données $1,1,2,2,3$, les modes sont 1 et 2.

L’**ensemble image** est la différence entre la plus grande et la plus petite valeur et mesure le **dispersion**, c’est-à-dire la distance entre les données. Pour les données $3,5,5,8,9$, c’est $9-3=6$.
:::

:::esempio{titolo="Une valeur très éloignée des autres"}
Les données $1,2,3,4,100$ ont la médiane 3 et la moyenne $\dfrac{1+2+3+4+100}{5}=\dfrac{110}{5}=22$. Remplacer 100 par 200, la médiane reste 3 et la moyenne devient $\dfrac{210}{5}=42$. Une valeur loin des autres déplace la moyenne et laisse la médiane inchangée, car la moyenne dépend de la somme de toutes les données et la médiane seulement de la valeur centrale.

L’ajout de 10 à chaque valeur donne $11,12,13,14,110$. La médiane passe de 3 à 13 et la moyenne de 22 à 32, c’est-à-dire les deux augmentent de 10, alors que la plage reste de $110-11=99$.
:::

## Tableaux et pourcentages

:::esempio{#tabelle-e-percentuali titolo="Case, marge et dénominateur"}
Un **tableau à double entrée** classe les mêmes unités par deux variables, une sur les lignes et une sur les colonnes. Ici, les 40 étudiants inscrits à deux cours, A et B, sont classés par fréquentation à une leçon.

| Cours | Présents | Absents | Total |
| --- | ---: | ---: | ---: |
| Un | 12 | 8 | 20 |
| B | 9 | 11 | 20 |
| Total | 21 | 19 | 40 |

Chaque **cellule** interne compte les unités avec la caractéristique de la rangée et la caractéristique de la colonne : 9 étudiants bien sûr B sont présents. Le **totaux marginaux**, dans la dernière rangée et dans la dernière colonne, compte les unités avec une seule caractéristique : 21 étudiants sont présents et 20 sont inscrits au cours B.

Un étudiant est choisi au hasard, avec la même probabilité pour tous. Trois questions utilisent la même cellule avec trois dénominateurs différents.

- La probabilité que l’étudiant soit dans le cours B *et* est $\dfrac{9}{40}$. Le dénominateur est le total, car aucune information n’est disponible.
- La probabilité que l’étudiant soit dans le cours B *sachant que* l’étudiant est présent est $\dfrac{9}{21}=\dfrac{3}{7}$. Le dénominateur est le total de ceux qui sont présents, parce que les informations limitent le choix au 21 présent.
- La probabilité que l’étudiant soit présent *sachant que* l’étudiant est dans le cours B est $\dfrac{9}{20}$. Le dénominateur est le total des 20 étudiants inscrits au cours B.
:::

:::osservazione{#percentuali-dati titolo="Pourcentages, points de pourcentage et arrondis"}
Un **pourcentage** est une fréquence relative multipliée par 100. Le symbole $\%$ est lu « pour cent » et indique le centième. Neuf étudiants sur 20 inscrits sont $\dfrac{9}{20}=0.45$, c’est-à-dire $45\%$.

Le changement d’un pourcentage est exprimé de deux façons. Supposons qu’une part passe de $20\%$ à $25\%$.

- La différence $25-20=5$ est mesurée en **points de pourcentage** : la part a augmenté de 5 points de pourcentage.
- La **variation relative** compare la différence avec la valeur de départ. Il est $\dfrac{25-20}{20}=\dfrac{5}{20}=0.25$, donc la part a augmenté de $25\%$.

Pour combiner deux groupes, les chiffres sont ajoutés puis divisés par le total global. Avec 18 passes sur 20 dans une classe ($90\%$) et 15 sur 30 dans une autre ($50\%$), les deux classes ensemble ont $18+15=33$ passe sur 50, c’est-à-dire $66\%$, et non le $70\%$ obtenu comme moyenne des deux pourcentages.

Les pourcentages publiés sont arrondis, par exemple au nombre entier le plus proche. Dix personnes sur 30 sont $\dfrac{10}{30}=0.333\ldots$, c’est-à-dire $33.\overline3\%$, où la barre au-dessus du chiffre 3 signifie qu’elle se répète sans fin. arrondi, le pourcentage devient $33\%$. C’est pourquoi $30\cdot0.33=9.9$ n’est pas un entier. Le nombre est de 10, le seul entier qui donne $33\%$ sur 30 personnes après arrondi.
:::

## Graphiques et interprétation

:::definizione{#grafici titolo="Barres, secteurs et histogrammes"}
Un graphique statistique représente les fréquences par hauteur, angle ou zone.

- Un **diagramme en barres** a une barre par catégorie ou valeur, avec une hauteur égale à la fréquence, qui est lue sur l’axe vertical. Les hauteurs sont proportionnelles aux fréquences lorsque l’axe vertical commence à 0. Si l’axe commence à 40, deux barres avec les fréquences 50 et 60 sont tirées avec les hauteurs 10 et 20, de sorte que la seconde semble deux fois plus haute que la première, alors que le rapport des fréquences est $\dfrac{60}{50}=1.2$.
- Un diagramme de **diagramme circulaire**, ou de secteur, divise un cercle en secteurs, un par catégorie, l’angle étant proportionnel à la fréquence. Le cercle entier mesure $360^\circ$, donc un secteur de $\theta$ degrés (la lettre grecque $\theta$ est lue « theta ») représente la fraction $\dfrac{\theta}{360}$ du total. Un secteur de $90^\circ$ représente $\dfrac{90}{360}=\dfrac{1}{4}$ du total, soit $25\%$.
- Un **histogramme** représente une variable quantitative dont les valeurs sont regroupées en intervalles, appelé **classes**. Chaque classe est un rectangle dont la base est l’intervalle de classe, et la fréquence de classe est l’**aire** du rectangle.

La hauteur d’un rectangle de l’histogramme est appelée **densité de fréquence** et la fréquence est divisée par la largeur de classe, c’est-à-dire par la longueur de son intervalle. Si toutes les classes ont la même largeur, les hauteurs sont proportionnelles aux fréquences.

Chaque valeur appartient à une seule classe. Dans la notation $[0,2)$, le symbole $[$ signifie que le point d’arrivée 0 appartient à la classe et le symbole $)$ que le point d’arrivée 2 est exclu. Avec les classes $[0,2)$ et $[2,5)$, la valeur 2 n’appartient qu’à la seconde.

Dans la figure, l’axe horizontal indique la variable $x$ et l’axe vertical la densité $d$. La classe de 0 à 2 a la largeur 2 et la hauteur 6, donc sa fréquence est $2\cdot6=12$. La classe de 2 à 5 a la largeur 3 et la hauteur 4, donc sa fréquence est $3\cdot4=12$. Les deux classes contiennent le même nombre d’observations, même si le premier rectangle est plus grand. La somme des zones est le nombre total d’observations, $12+12=24$ ; si les zones représentent des fréquences relatives, la somme est 1. Un histogramme montre combien d’observations tombent dans chaque classe et ne conservent pas les valeurs individuelles, de sorte que leur moyenne exacte nécessite la liste complète.

::grafico{poligoni="0,0 2,0 2,6 0,6;2,0 5,0 5,4 2,4" xmin=-0.5 xmax=5.5 ymin=-0.5 ymax=7 nomi="x,d" titolo="Classes d’amplitudes deux et trois. Les aires sont égales malgré des hauteurs différentes."}
:::

:::osservazione{#campioni titolo="Quelles conclusions peut-on tirer des données ?"}
Les calculs sur un tableau ou un graphique décrivent les données recueillies. Les conclusions qui vont plus loin dépendent de la façon dont les données ont été obtenues.

- **Fréquence observée et probabilité.** Supposons qu’en lançant une pièce 10 fois, on obtienne 7 fois face. La fréquence relative observée de face vaut $\dfrac{7}{10}$. La probabilité d’obtenir face au prochain lancer reste égale à $\dfrac{1}{2}$ car la pièce est équilibrée et les lancers sont indépendants. La fréquence observée décrit les 10 lancers effectués.
- **Choix de l’échantillon.** Le résultat d’un échantillon est utilisé comme estimation pour la population lorsque l’échantillon est choisi au hasard, c’est-à-dire lorsque chaque unité a la même probabilité d’y être. Une enquête sportive ouverte à tous est principalement répondue par des personnes intéressées, de sorte que la part de personnes qui font du sport est plus élevée dans l’échantillon que dans la population, même avec de nombreuses réponses.
- **Absence de réponse.** Supposons que sur 100 personnes interrogées, 80 réponses et 50 sont en faveur. Si les 20 qui ne répondaient pas étaient tous contre, ceux qui étaient en faveur seraient 50 sur 100. S’ils étaient tous en faveur, il y aurait $50+20=70$ sur 100. La part de ceux qui sont en faveur parmi les 100 personnes est donc entre $50\%$ et $70\%$.
- **Association et causalité.** Supposons qu’en mois avec des ventes de glaces plus élevées, plus de cas de coups de soleil sont enregistrés. Les deux variables augmentent ensemble parce que les deux dépendent d’un troisième, le nombre de jours ensoleillés. Une relation entre deux variables ne prouve pas en soi que l’une cause l’autre.
- **Totaux et sous-groupes.** Une comparaison entre deux pourcentages peut se retourner lorsque des sous-groupes de tailles très différentes sont combinés, car le total dépend également de leur taille.
:::

:::esempio{titolo="Une comparaison qui s’inverse lorsqu’on regroupe les données"}
Deux méthodes d’étude, A et B, sont essayées sur des questions faciles et difficiles. Chaque cellule montre les questions résolues par rapport à celles qui ont été tentées (données d’exercice).

| Questions | Méthode A | Méthode B |
| --- | :---: | :---: |
| Faciles | 9 sur 10 ($90\%$) | 80 sur 100 ($80\%$) |
| Difficiles | 30 sur 100 ($30\%$) | 2 sur 10 ($20\%$) |
| Total | 39 sur 110 (environ $35\%$) | 82 sur 110 (environ $75\%$) |

La méthode A a le pourcentage le plus élevé sur les questions faciles et difficiles, tandis que B prévaut dans le total. La comparaison se retourne parce que avec B presque seulement des questions faciles ont été tentées et avec A presque seulement des questions difficiles.
:::
