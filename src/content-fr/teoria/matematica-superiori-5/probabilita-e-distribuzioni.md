---
titolo: "Probabilités et lois de probabilité"
sommario: "Dénombrer les issues et calculer la probabilité d’un événement à l’aide des règles d’addition et de multiplication, des probabilités conditionnelles et du théorème de Bayes. Définir l’espérance et la variance de variables aléatoires discrètes et continues. Utiliser les lois binomiale, de Poisson, uniforme, exponentielle et normale."
---

## Rappels sur les méthodes de dénombrement

:::definizione{#disposizioni-permutazioni titolo="Arrangements et permutations"}
Supposons que nous ayons des objets $n$ distincts et un nombre naturel $k \leq n$. Une **sélection ordonnée sans remplacement** de taille $k$ est une suite ordonnée d’objets $k$ choisis parmi les objets $n$, sans répétition. Deux sélections diffèrent si elles contiennent des objets différents ou les mêmes objets dans un ordre différent. Il y a des choix $n$ pour le premier objet, des choix $n - 1$ restants pour le second, et ainsi de suite jusqu’à l’objet $k$, donc le nombre de sélections ordonnées sans remplacement est
$$
D_{n,k} = n\,(n - 1)\,(n - 2) \cdots (n - k + 1) .
$$
Si des objets peuvent être répétés, il y a des choix $n$ pour chaque position, en donnant **sélections commandées avec remplacement**, dont il y a $D'_{n,k} = n^k$. Les objets **permutations** de $n$ sont les sélections ordonnées sans remplacement de la taille $n$, c’est-à-dire toutes les façons d’organiser tous les objets dans une droite. Leur nombre est $P_n = n!$, où $n! = n\,(n - 1) \cdots 2 \cdot 1$ est lu comme « $n$ factorielle ». Nous définissons également $0! = 1$.

Par exemple, dans une course avec des athlètes $8$, il y a des podiums possibles $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$. Le nombre de codes avec des chiffres $3$, permettant des répétitions, est $D'_{10,3} = 10^3 = 1000$, et le nombre de façons d’organiser les personnes $5$ dans une droite est $P_5 = 5! = 120$.
:::

:::definizione{#combinazioni titolo="Combinaisons et coefficient binomial"}
Vu les objets $n$, une **combinaison sans répétition** de taille $k$ est un groupe d’objets $k$ choisis parmi les objets $n$, sans répétitions et indépendamment de l’ordre. Les objets $k$ d’une combinaison peuvent être disposés de manière $k!$, de sorte que chaque combinaison correspond aux sélections ordonnées par $k!$. Par conséquent, le nombre de combinaisons est
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
Le numéro $\dbinom{n}{k}$ est appelé **coefficient binomial** et est lu comme « $n$ choisissez $k$ ». Nous avons $\dbinom{n}{0} = \dbinom{n}{n} = 1$ et $\dbinom{n}{k} = \dbinom{n}{n - k}$. Par exemple, le nombre de façons de choisir les étudiants $3$ de $10$ pour un examen oral est
$$
\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3!} = \frac{720}{6} = 120 .
$$
Les coefficients binômes sont aussi les coefficients dans l’expansion d’une puissance d’un binôme et apparaissent dans la distribution binôme.
:::

:::esempio{titolo="Trois façons de compter les paires de lettres"}
Les paires de formulaires des lettres $A$, $B$, $C$ et $D$.

- Si l’ordre et les lettres doivent être différentes, $AB$ et $BA$ sont des paires différentes, et le nombre de paires est $D_{4,2} = 4 \cdot 3 = 12$.
- Si l’ordre et les lettres peuvent se répéter, inclure $AA$, $BB$, $CC$ et $DD$, en donnant des paires de $D'_{4,2} = 4^2 = 16$.
- Si l’ordre n’a pas d’importance, $AB$ et $BA$ sont le même groupe, et le nombre de groupes est $\dbinom{4}{2} = \dfrac{12}{2} = 6$.
:::

## Événements et probabilité classique

:::definizione{#eventi titolo="Univers et événements"}
Une **expérience aléatoire** est une expérience dont on ne peut pas prévoir le résultat avec certitude, comme lancer un dé ou tirer une carte. L’ensemble de toutes les issues possibles s’appelle l’**univers** et se note $\Omega$. Un **événement** est un sous-ensemble de $\Omega$. Il se réalise si l’issue de l’expérience appartient à ce sous-ensemble. L’univers $\Omega$ est l’événement certain et l’ensemble vide est l’événement impossible.

Les opérations sur les événements sont les mêmes que les opérations sur les ensembles.

- L’**Union européenne** $A \cup B$ se produit lorsque l’un au moins des deux événements se produit.
- L’**intersection** $A \cap B$ se produit lorsque les deux événements se produisent.
- L’**événement contraire** $\overline{E}$ est le complémentaire de $E$ dans $\Omega$. Il se réalise lorsque $E$ ne se réalise pas.

Deux événements sont **mutuellement exclusifs** si $A \cap B = \emptyset$, ce qui signifie qu’ils ne peuvent pas se produire ensemble. Pour un lancer de dé, $\Omega = \{1, 2, 3, 4, 5, 6\}$. Les événements « le nombre obtenu est pair » et « le nombre obtenu est supérieur à $3$ » sont $A = \{2, 4, 6\}$ et $B = \{4, 5, 6\}$. On en déduit $A \cup B = \{2, 4, 5, 6\}$, $A \cap B = \{4, 6\}$ et $\overline{A} = \{1, 3, 5\}$.
:::

:::definizione{#probabilita-classica titolo="Probabilité classique"}
Soit $\Omega$ un ensemble fini de résultats **également probable**, ce qui signifie qu’ils ont tous la même chance d’arriver. La **probabilité** d’un événement $E$ est le rapport entre le nombre de résultats favorables, c’est-à-dire les éléments de $E$, et le nombre de résultats possibles, c’est-à-dire les éléments de $\Omega$ :
$$
P(E) = \frac{\text{nombre de résultats favorables}}{\text{Nombre de résultats possibles}} .
$$
Le nombre de cas favorables ne dépasse pas le nombre de cas possibles, donc $0 \leq P(E) \leq 1$. De plus, $P(\Omega) = 1$ et $P(\emptyset) = 0$. Lorsqu’on lance un dé, la probabilité d’obtenir un nombre pair est $\dfrac{3}{6} = \dfrac{1}{2}$. Lorsqu’on lance deux dés, les issues possibles sont les couples ordonnés de résultats, soit $D'_{6,2} = 36$ possibilités. On obtient une somme de $7$ dans $6$ cas, à savoir $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ et $(6, 1)$. La probabilité cherchée vaut donc $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

:::osservazione{#altre-definizioni titolo="Probabilité empirique et subjective"}
Lorsque les issues ne sont pas équiprobables, on utilise d’autres définitions. Selon la définition **fréquentiste**, la probabilité d’un événement est estimée par sa fréquence relative $\dfrac{m}{n}$ sur un grand nombre $n$ d’essais réalisés dans les mêmes conditions. Si, sur $1000$ pièces contrôlées, $23$ sont défectueuses, on estime la probabilité qu’une pièce soit défectueuse à $0.023$. Selon la définition **subjective**, la probabilité est la somme qu’une personne aux jugements cohérents est prête à payer pour recevoir $1$ si l’événement se réalise. Les théorèmes suivants s’appliquent à toutes ces définitions.
:::

:::teorema{#evento-contrario titolo="Probabilité de l’événement contraire"}
Pour chaque événement $E$, nous avons
$$
P\big( \overline{E} \big) = 1 - P(E) .
$$
Dans le modèle classique, les cas favorables à $\overline{E}$ sont tous les cas possibles sauf ceux qui sont favorables à $E$, d’où la formule. Cette règle est utile pour les événements du type « au moins un », dont le contraire est souvent plus simple à étudier. Par exemple, lorsqu’on lance trois pièces, le contraire d’« obtenir au moins une fois face » est « obtenir trois fois pile ». Sa probabilité est $\dfrac{1}{8}$ car il y a $2^3 = 8$ issues possibles. La probabilité d’obtenir au moins une fois face vaut donc $1 - \dfrac{1}{8} = \dfrac{7}{8}$.
:::

:::esempio{titolo="Calcul de la probabilité avec les combinaisons"}
Une urne contient $6$ boules rouges et $4$ boules blanches. On tire $3$ boules simultanément. L’ordre ne compte pas, il y a donc $\dbinom{10}{3} = 120$ tirages possibles. Il existe $\dbinom{6}{3} = 20$ façons de tirer trois boules rouges, donc
$$
P(\text{trois rouges}) = \frac{20}{120} = \frac{1}{6} .
$$
Pour obtenir exactement deux rouges, on choisit $2$ rouges parmi $6$ et $1$ blanche parmi $4$, soit $\dbinom{6}{2} \cdot \dbinom{4}{1} = 15 \cdot 4 = 60$ possibilités. La probabilité vaut donc $\dfrac{60}{120} = \dfrac{1}{2}$.
:::

## Règles d’addition et de multiplication

:::teorema{#teorema-somma titolo="Règle d’addition"}
Pour deux événements $A$ et $B$, nous avons
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
Si $A$ et $B$ sont mutuellement exclusifs, alors $P(A \cap B) = 0$ et la formule devient $P(A \cup B) = P(A) + P(B)$. En probabilité classique, la formule suit en comptant les résultats favorables. Ajouter les résultats dans $A$ à ceux dans $B$ compte les résultats dans $A \cap B$ deux fois, donc nous les soustrayez une fois.

Pour un lancer de dé, avec $A = \{2, 4, 6\}$ et $B = \{4, 5, 6\}$, on a
$$
P(A \cup B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6} = \frac{2}{3} ,
$$
en accord avec un nombre de $A \cup B = \{2, 4, 5, 6\}$.

::venn{zone="a,ab,b" nomi="A,B" ambiente="Ω" elementi="a:2;ab:4,6;b:5;u:1,3" titolo="Pour un lancer de dé, $A \cup B = \{2, 4, 5, 6\}$. Les résultats $4$ et $6$ appartiennent à la fois à $A$ et $B$, donc la somme $P(A) + P(B)$ les compte deux fois"}

:::

:::definizione{#probabilita-condizionata titolo="Probabilité conditionnelle"}
Soient $A$ et $B$ deux événements avec $P(B) > 0$. La **probabilité de $A$ donnée $B$** est la probabilité que $A$ se produise, sachant que $B$ est arrivé. Il est donné par
$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} .
$$
Si l’on sait que $B$ s’est réalisé, les issues possibles se limitent à celles de $B$. Parmi elles, les issues favorables sont celles de $A \cap B$. En cas d’équiprobabilité, $P(A \mid B)$ est donc le nombre d’éléments de $A \cap B$ divisé par celui de $B$. Lorsqu’on lance un dé, sachant que le résultat est supérieur à $3$, la probabilité d’obtenir un nombre pair est
$$
P(A \mid B) = \frac{P(\{4, 6\})}{P(\{4, 5, 6\})} = \frac{\dfrac{2}{6}}{\dfrac{3}{6}} = \frac{2}{3} ,
$$
alors que sans cette information, la probabilité d’un nombre pair est $\dfrac{1}{2}$.

::venn{zone="ab" nomi="A,B" ambiente="Ω" elementi="a:2;ab:4,6;b:5;u:1,3" titolo="Étant donné que $B = \{4, 5, 6\}$ est arrivé, il y a $3$ résultats possibles, et ceux qui sont favorables à $A$ sont les résultats dans $A \cap B = \{4, 6\}$, donc $P(A \mid B) = \dfrac{2}{3}$"}

:::

:::teorema{#teorema-prodotto titolo="Règle de multiplication"}
Pour deux événements $A$ et $B$ avec probabilités positives, nous avons
$$
P(A \cap B) = P(A) \cdot P(B \mid A) = P(B) \cdot P(A \mid B) .
$$
La formule suit en multipliant la définition de la probabilité conditionnelle par son dénominateur. Il s’applique aux tirages successifs lorsque la probabilité de chaque tirage est connue compte tenu des résultats des tirages précédents. Par exemple, dessinez deux cartes d’un jeu de cartes $40$ sans remplacer la première. La probabilité que la première carte soit un as est $\dfrac{4}{40}$. Si le premier est un as, $3$ as reste parmi les cartes $39$, donc
$$
P(\text{deux as}) = \frac{4}{40} \cdot \frac{3}{39} = \frac{12}{1560} = \frac{1}{130} .
$$
:::

:::definizione{#eventi-indipendenti titolo="Événements indépendants"}
Deux événements $A$ et $B$ avec probabilités positives sont **indépendant** si $P(A \mid B) = P(A)$, ce qui signifie que savoir que $B$ est arrivé ne modifie pas la probabilité de $A$. Par la règle de multiplication, cette condition est équivalente à
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Pour plusieurs événements indépendants, la probabilité qu’ils se réalisent tous est le produit de leurs probabilités. Des tirages successifs avec remise ou des lancers successifs d’un dé ou d’une pièce donnent des résultats indépendants. Lorsqu’on lance deux dés, la probabilité d’obtenir $6$ sur le premier et un nombre pair sur le second vaut $\dfrac{1}{6} \cdot \dfrac{1}{2} = \dfrac{1}{12}$. On peut le vérifier par dénombrement direct. Les couples favorables sont $(6, 2)$, $(6, 4)$ et $(6, 6)$, soit $3$ cas sur $36$.
:::

:::attenzione
Deux événements incompatibles de probabilités strictement positives ne sont *jamais* indépendants. Lors d’un lancer de dé, les événements $A = \{1, 2\}$ et $B = \{3, 4\}$ sont incompatibles, donc $P(A \cap B) = 0$. Or $P(A) \cdot P(B) = \dfrac{1}{3} \cdot \dfrac{1}{3} = \dfrac{1}{9}$, donc $A$ et $B$ ne sont pas indépendants. En effet, si l’on sait que $B$ s’est réalisé, la probabilité de $A$ est égale à $0$.
:::

## Théorème de Bayes

:::teorema{#disintegrazione titolo="Décomposition d’une probabilité"}
Soit $B_1, B_2, \dots, B_n$ des événements incompatibles par paire avec des probabilités positives dont l’union est $\Omega$. Ils forment une **partition** de $\Omega$. Alors pour chaque événement $A$, nous avons
$$
P(A) = P(B_1) \cdot P(A \mid B_1) + P(B_2) \cdot P(A \mid B_2) + \dots + P(B_n) \cdot P(A \mid B_n) .
$$
L’événement $A$ est l’union des événements incompatibles $A \cap B_1, \dots, A \cap B_n$, de sorte que sa probabilité est la somme de leurs probabilités, et par la règle de multiplication $P(A \cap B_i) = P(B_i) \cdot P(A \mid B_i)$. La formule est aussi appelée loi de probabilité totale.

Par exemple, l’urne $U_1$ contient $2$ boules blanches et $3$ boules noires. L’urne $U_2$ en contient $4$ blanches et $1$ noire. On choisit une urne à pile ou face et on y tire une boule. Les événements $U_1$ et $U_2$ forment une partition, donc
$$
P(\text{blanc}) = \frac{1}{2} \cdot \frac{2}{5} + \frac{1}{2} \cdot \frac{4}{5} = \frac{1}{5} + \frac{2}{5} = \frac{3}{5} .
$$
:::

:::teorema{#teorema-bayes titolo="Théorème de Bayes"}
Soit $B_1, \dots, B_n$ une partition de $\Omega$, et que $A$ soit un événement avec $P(A) > 0$. Ensuite, pour chaque $k$, nous avons
$$
P(B_k \mid A) = \frac{P(B_k) \cdot P(A \mid B_k)}{P(B_1) \cdot P(A \mid B_1) + \dots + P(B_n) \cdot P(A \mid B_n)} .
$$
Par définition de la probabilité conditionnelle, $P(B_k \mid A) = \dfrac{P(B_k \cap A)}{P(A)}$. En appliquant la règle du produit au numérateur et la formule des probabilités totales au dénominateur, on obtient la formule cherchée. Ce théorème permet de remonter de l’effet observé, l’événement $A$, à la probabilité de chaque cause $B_k$. Dans l’exemple des deux urnes, sachant que la boule tirée est blanche, la probabilité qu’elle provienne de $U_2$ est
$$
P(U_2 \mid \text{blanc}) = \frac{\dfrac{1}{2} \cdot \dfrac{4}{5}}{\dfrac{3}{5}} = \frac{\dfrac{2}{5}}{\dfrac{3}{5}} = \frac{2}{3} .
$$
:::

:::esempio{titolo="Un test de diagnostic"}
Une maladie affecte $1\%$ de la population. Un test donne un résultat positif chez $90\%$ des personnes atteintes de la maladie et chez $5\%$ des personnes qui ne l’ont pas. Les événements $M$, « la personne a la maladie », et $S$, « la personne n’a pas la maladie », forment une partition, avec $P(M) = 0.01$ et $P(S) = 0.99$. Selon la loi de la probabilité totale, la probabilité d’un test positif est
$$
P(+) = 0.01 \cdot 0.9 + 0.99 \cdot 0.05 = 0.009 + 0.0495 = 0.0585 .
$$
Par le théorème Bayes, la probabilité qu’une personne qui teste positif a la maladie est
$$
P(M \mid +) = \frac{0.009}{0.0585} \approx 0.154 .
$$
La valeur est environ $15\%$ parce que les personnes sans la maladie sont beaucoup plus nombreux que celles qui l’ont avec, il y a donc plus de faux positifs que de vrais positifs.
:::

## Variables aléatoires discrètes

:::definizione{#variabile-aleatoria-discreta titolo="Variable aléatoire discrète"}
Une **variable aléatoire** $X$ attribue un nombre à chaque résultat d’une expérience aléatoire. C’est **discret** s’il prend un nombre fini de valeurs $x_1, x_2, \dots, x_n$ ou une suite de valeurs. La **distribution de probabilité** de $X$ énumère les valeurs et leurs probabilités $p_i = P(X = x_i)$. Les événements $X = x_i$ sont mutuellement exclusifs et leur union est $\Omega$, donc
$$
p_1 + p_2 + \dots + p_n = 1 .
$$
Par exemple, on lance trois pièces et on note $X$ le nombre de fois où l’on obtient face. Il y a $8$ issues possibles. Une seule suite donne $0$ fois face, trois suites donnent $1$ fois face, à savoir $TCC$, $CTC$ et $CCT$, trois donnent $2$ fois face et une donne $3$ fois face. La loi de probabilité est

| $x_i$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $p_i$ | $\dfrac{1}{8}$ | $\dfrac{3}{8}$ | $\dfrac{3}{8}$ | $\dfrac{1}{8}$ |

et la somme des probabilités est $1$. Le graphique de la distribution, appelé un histogramme, a, au-dessus de chaque valeur $x_i$, un rectangle de hauteur $p_i$.

::grafico{poligoni="-0.35,0 -0.35,0.1250 0.35,0.1250 0.35,0;0.65,0 0.65,0.3750 1.35,0.3750 1.35,0;1.65,0 1.65,0.3750 2.35,0.3750 2.35,0;2.65,0 2.65,0.1250 3.35,0.1250 3.35,0" linee="-0.06,0.125 0.06,0.125;-0.06,0.375 0.06,0.375" etichette="-0.75,0.125,0.125;-0.75,0.375,0.375" xmin=-1 xmax=4 ymin=-0.05 ymax=0.45 nomi="x,p" legenda=0 titolo="Loi du nombre de faces obtenues en trois lancers d’une pièce. Les valeurs $0$ et $3$ ont la probabilité $\dfrac{1}{8}$, et $1$ et $2$ ont la probabilité $\dfrac{3}{8}$"}

:::

:::definizione{#valore-medio titolo="Moyenne"}
La valeur **moyenne**, ou l’espérance, d’une variable aléatoire discrète $X$ est la somme de ses valeurs, chacune multipliée par sa probabilité :
$$
M(X) = x_1 p_1 + x_2 p_2 + \dots + x_n p_n .
$$
On la note aussi $\mu$. Lorsqu’on répète l’expérience un grand nombre de fois, la moyenne des valeurs observées de $X$ est proche de $M(X)$. Pour le nombre de faces obtenues en trois lancers, on trouve
$$
M(X) = 0 \cdot \frac{1}{8} + 1 \cdot \frac{3}{8} + 2 \cdot \frac{3}{8} + 3 \cdot \frac{1}{8} = \frac{12}{8} = \frac{3}{2} .
$$
La moyenne n’est pas nécessairement une des valeurs possibles de la variable, comme le montre cet exemple.
:::

:::osservazione{#gioco-equo titolo="Jeu équitable"}
Dans un jeu, le gain net $G$ du joueur est une variable aléatoire. Le jeu est **équitable** si $M(G) = 0$. Par exemple, le joueur paie $1$ euro pour lancer un dé et reçoit $4$ euros s’il obtient un $6$. Le gain net vaut $3$ avec la probabilité $\dfrac{1}{6}$ et $-1$ avec la probabilité $\dfrac{5}{6}$, donc
$$
M(G) = 3 \cdot \frac{1}{6} - 1 \cdot \frac{5}{6} = -\frac{2}{6} = -\frac{1}{3} ,
$$
et le jeu est défavorable au joueur. Si obtenir un $6$ rapporte $6$ euros, le gain net vaut $5$ avec la probabilité $\dfrac{1}{6}$ et $M(G) = \dfrac{5}{6} - \dfrac{5}{6} = 0$. Le jeu est alors équitable.
:::

:::definizione{#varianza titolo="Variance et écart type"}
Soit $\mu = M(X)$. La **variance** de $X$ est la moyenne des distances carrées de ses valeurs de $\mu$ :
$$
\operatorname{var}(X) = (x_1 - \mu)^2 p_1 + (x_2 - \mu)^2 p_2 + \dots + (x_n - \mu)^2 p_n .
$$
L’**écart type** est $\sigma = \sqrt{\operatorname{var}(X)}$ et s’exprime dans la même unité que $X$. Ces deux grandeurs mesurent la dispersion des valeurs de $X$ autour de la moyenne. On écrit aussi $\operatorname{var}(X) = \sigma^2$. Pour le nombre de faces obtenues en trois lancers, avec $\mu = \dfrac{3}{2}$, on a
$$
\operatorname{var}(X) = \frac{9}{4} \cdot \frac{1}{8} + \frac{1}{4} \cdot \frac{3}{8} + \frac{1}{4} \cdot \frac{3}{8} + \frac{9}{4} \cdot \frac{1}{8} = \frac{24}{32} = \frac{3}{4} ,
$$
donc $\sigma = \dfrac{\sqrt{3}}{2} \approx 0.87$.
:::

:::teorema{#calcolo-varianza titolo="Une formule pour calculer la variance"}
La variance est égale à la moyenne du carré moins le carré de la moyenne :
$$
\operatorname{var}(X) = M\big( X^2 \big) - \big[ M(X) \big]^2 ,
\qquad
\text{où } M\big( X^2 \big) = x_1^2 p_1 + \dots + x_n^2 p_n .
$$
Développer $(x_i - \mu)^2 = x_i^2 - 2\mu x_i + \mu^2$ dans chaque terme de la définition et additionner. On obtient $M\big( X^2 \big) - 2\mu \cdot \mu + \mu^2 \cdot 1$ car la somme des termes $x_i p_i$ vaut $\mu$ et celle des termes $p_i$ vaut $1$. Le résultat est $M\big( X^2 \big) - \mu^2$. Cette formule évite de calculer les écarts $x_i - \mu$, souvent fractionnaires. Pour le nombre de faces obtenues, $M\big( X^2 \big) = \dfrac{0 + 3 + 12 + 9}{8} = 3$, donc $\operatorname{var}(X) = 3 - \dfrac{9}{4} = \dfrac{3}{4}$, comme avec la définition.
:::

:::osservazione{#trasformazione-lineare titolo="Espérance et variance de aX + b"}
Soit les $a$ et $b$ être des nombres réels. La variable $aX + b$ prend les valeurs $a x_i + b$ avec les mêmes probabilités $p_i$, donc les définitions donnent
$$
M(aX + b) = a\,M(X) + b ,
\qquad
\operatorname{var}(aX + b) = a^2 \operatorname{var}(X) .
$$
Ajouter une constante à toutes les valeurs décale la moyenne sans modifier la dispersion. Pour le nombre de faces obtenues $X$ et la variable $Y = 2X + 1$, on a $M(Y) = 2 \cdot \dfrac{3}{2} + 1 = 4$ et $\operatorname{var}(Y) = 4 \cdot \dfrac{3}{4} = 3$.
:::

## Loi binomiale

:::definizione{#distribuzione-binomiale titolo="Loi binomiale"}
Un essai a seulement deux résultats, succès avec probabilité $p$ et échec avec probabilité $q = 1 - p$. Répéter l’essai $n$ de façon indépendante et laisser $X$ indiquer le nombre de réussites. Alors pour $k = 0, 1, \dots, n$, nous avons
$$
P(X = k) = \binom{n}{k}\,p^k\,q^{\,n - k} .
$$
Nous disons que $X$ a une **distribution binôme** avec les paramètres $n$ et $p$. Une suite particulière avec succès $k$ et échecs $n - k$ a la probabilité $p^k q^{\,n - k}$ par la règle de multiplication pour les événements indépendants. Les positions des succès des essais $k$ parmi les essais $n$ peuvent être choisies de la manière $\dbinom{n}{k}$. Ces suites sont mutuellement exclusives, donc leurs probabilités s’ajoutent.

Par exemple, on lance un dé $4$ fois et on note $X$ le nombre de fois où l’on obtient un $6$, avec $p = \dfrac{1}{6}$ et $q = \dfrac{5}{6}$. Alors
$$
P(X = 2) = \binom{4}{2} \left( \frac{1}{6} \right)^2 \left( \frac{5}{6} \right)^2 = 6 \cdot \frac{25}{1296} = \frac{25}{216} \approx 0.116 .
$$

::grafico{poligoni="-0.35,0 -0.35,0.0878 0.35,0.0878 0.35,0;0.65,0 0.65,0.2634 1.35,0.2634 1.35,0;1.65,0 1.65,0.3292 2.35,0.3292 2.35,0;2.65,0 2.65,0.2195 3.35,0.2195 3.35,0;3.65,0 3.65,0.0823 4.35,0.0823 4.35,0;4.65,0 4.65,0.0165 5.35,0.0165 5.35,0;5.65,0 5.65,0.0014 6.35,0.0014 6.35,0" linee="-0.08,0.1 0.08,0.1;-0.08,0.2 0.08,0.2;-0.08,0.3 0.08,0.3" etichette="-0.75,0.1,0.1;-0.75,0.2,0.2;-0.75,0.3,0.3" xmin=-1 xmax=7 ymin=-0.04 ymax=0.38 nomi="k,p" legenda=0 titolo="Distribution binôme avec $n = 6$ et $p = \dfrac{1}{3}$. La valeur la plus probable est $k = 2$, avec probabilité $\dfrac{80}{243} \approx 0.33$"}

:::

:::teorema{#media-varianza-binomiale titolo="Espérance et variance de la loi binomiale"}
Si $X$ a une loi binomiale avec les paramètres $n$ et $p$, alors
$$
M(X) = n p ,
\qquad
\operatorname{var}(X) = n p q ,
\qquad
\sigma = \sqrt{n p q} .
$$
Pour $n = 1$, la variable vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $q$, donc $M(X) = p$, $M\big( X^2 \big) = p$ et $\operatorname{var}(X) = p - p^2 = pq$. La démonstration pour $n$ quelconque est étudiée à l’université. Par exemple, sur $600$ lancers d’un dé, le nombre de $6$ obtenus a pour espérance $600 \cdot \dfrac{1}{6} = 100$ et pour variance $600 \cdot \dfrac{1}{6} \cdot \dfrac{5}{6} = \dfrac{250}{3}$, donc $\sigma \approx 9.13$.
:::

## Loi de Poisson

:::definizione{#distribuzione-poisson titolo="Loi de Poisson"}
Soit $\lambda$ un nombre positif. Une variable aléatoire $X$ prenant les valeurs $0, 1, 2, \dots$ a une **Loi de Poisson** avec le paramètre $\lambda$ si
$$
P(X = k) = \frac{\lambda^k}{k!}\,e^{-\lambda} .
$$
Cette distribution décrit le nombre d’événements rares se produisant dans un intervalle de temps ou une région d’espace lorsque les événements sont indépendants et leur nombre moyen est de $\lambda$. On peut citer par exemple le nombre d’appels à un standard en une minute, le nombre de désintégrations d’une source radioactive en une seconde et le nombre de défauts dans un mètre de tissu. La somme de toutes les probabilités est $1$. La vérification de cette exigence nécessite des séries, qui sont étudiées à l’université.

Par exemple, si un standard reçoit en moyenne des appels $2$ par minute, la probabilité de ne pas avoir d’appels en une minute est $P(X = 0) = e^{-2} \approx 0.135$, et la probabilité d’appels $3$ exactement est
$$
P(X = 3) = \frac{2^3}{3!}\,e^{-2} = \frac{4}{3}\,e^{-2} \approx 0.180 .
$$

::grafico{poligoni="-0.35,0 -0.35,0.1353 0.35,0.1353 0.35,0;0.65,0 0.65,0.2707 1.35,0.2707 1.35,0;1.65,0 1.65,0.2707 2.35,0.2707 2.35,0;2.65,0 2.65,0.1804 3.35,0.1804 3.35,0;3.65,0 3.65,0.0902 4.35,0.0902 4.35,0;4.65,0 4.65,0.0361 5.35,0.0361 5.35,0;5.65,0 5.65,0.0120 6.35,0.0120 6.35,0;6.65,0 6.65,0.0034 7.35,0.0034 7.35,0" linee="-0.08,0.1 0.08,0.1;-0.08,0.2 0.08,0.2" etichette="-0.8,0.1,0.1;-0.8,0.2,0.2" xmin=-1 xmax=8 ymin=-0.03 ymax=0.32 nomi="k,p" legenda=0 titolo="Loi de Poisson avec $\lambda = 2$. Les valeurs $k = 1$ et $k = 2$ ont la même probabilité $2e^{-2} \approx 0.27$, et pour les grandes $k$ les probabilités deviennent très petites"}

:::

:::teorema{#media-varianza-poisson titolo="Espérance et variance de la loi de Poisson"}
Si $X$ suit une loi de Poisson de paramètre $\lambda$, alors
$$
M(X) = \lambda ,
\qquad
\operatorname{var}(X) = \lambda ,
\qquad
\sigma = \sqrt{\lambda} .
$$
Le paramètre $\lambda$ est donc le nombre moyen d’événements. On peut le déterminer à partir des données de l’énoncé. La preuve est couverte à l’université. Dans l’exemple de tableau de bord, le nombre d’appels en une minute a la moyenne $2$ et l’écart type $\sqrt{2} \approx 1.41$, et le nombre d’appels en $5$ minutes a une loi de Poisson avec $\lambda = 10$.
:::

:::osservazione{#approssimazione-poisson titolo="Approximation de la loi binomiale par la loi de Poisson"}
Si $n$ est grand et $p$ petit, les probabilités données par la loi binomiale de paramètres $n$ et $p$ sont proches de celles données par la loi de Poisson de paramètre $\lambda = n p$. La formule de Poisson se calcule plus facilement car elle ne fait pas intervenir de coefficients binomiaux avec un grand $n$. Par exemple, si $0.4\%$ des pièces produites par une machine sont défectueuses, alors, pour un lot de $500$ pièces, on a $\lambda = 500 \cdot 0.004 = 2$. La probabilité que le lot ne contienne aucune pièce défectueuse vaut $0.996^{500} \approx 0.1348$ avec la loi binomiale et $e^{-2} \approx 0.1353$ avec la loi de Poisson.
:::

## Variables aléatoires continues

:::definizione{#densita-probabilita titolo="Variables aléatoires continues et densités de probabilité"}
Une variable aléatoire est **continue** si elle peut prendre n’importe quelle valeur dans un intervalle, comme avec un temps d’attente ou une longueur. Sa distribution est décrite par une **densité de probabilité**, une fonction $f$ telle que
$$
\begin{cases}
f(x) \geq 0 \quad \text{pour tout } x , \\[4pt]
\displaystyle\int_{-\infty}^{+\infty} f(x)\,dx = 1 .
\end{cases}
$$
La probabilité que $X$ se situe entre $a$ et $b$ est l’aire sous le graphique de $f$ sur $[a, b]$ :
$$
P(a \leq X \leq b) = \int_a^b f(x)\,dx .
$$
Les intégrales sur les intervalles non limites sont des intégrales inappropriées, comme on l’a vu dans le chapitre sur les intégrales, les zones et les volumes définis. Par exemple, la fonction qui équivaut à $\dfrac{x}{2}$ pour $0 \leq x \leq 2$ et $0$ ailleurs est une densité car elle n’est jamais négative et $\displaystyle\int_0^2 \frac{x}{2}\,dx = \left[ \frac{x^2}{4} \right]_0^2 = 1$. Pour cette densité,
$$
P(1 \leq X \leq 2) = \int_1^2 \frac{x}{2}\,dx = \left[ \frac{x^2}{4} \right]_1^2 = 1 - \frac{1}{4} = \frac{3}{4} .
$$

::grafico{f="x<0||x>2?0:x/2" area="x/2;0;1;2" segmenti="2,0,2,1" xmin=-1 xmax=3 ymin=-0.2 ymax=1.4 legenda="y = f(x)" titolo="La densité est égale à $\dfrac{x}{2}$ sur $[0, 2]$ et $0$ ailleurs. L’aire ombragée entre $x = 1$ et $x = 2$ est $P(1 \leq X \leq 2) = \dfrac{3}{4}$, et la surface totale est $1$"}

:::

:::attenzione
Pour une variable aléatoire continue, la probabilité de n’importe quelle valeur unique est zéro parce que $P(X = a) = \displaystyle\int_a^a f(x)\,dx = 0$. Par conséquent, $P(a \leq X \leq b) = P(a < X < b)$, et l’inclusion ou l’exclusion des paramètres ne modifie *pas* le résultat. De plus, la valeur $f(x)$ n’est pas une probabilité et peut dépasser $1$. Par exemple, la fonction qui correspond à $2$ sur $\left[ 0, \dfrac{1}{2} \right]$ et $0$ ailleurs est une densité parce que l’aire du rectangle est $2 \cdot \dfrac{1}{2} = 1$.
:::

:::definizione{#funzione-ripartizione titolo="Fonction de répartition"}
La **fonction de répartition** d’une variable aléatoire continue $X$ avec densité $f$ est
$$
F(x) = P(X \leq x) = \int_{-\infty}^{x} f(t)\,dt .
$$
Il est défini par une intégrale, donc par le théorème fondamental du calcul, $F'(x) = f(x)$ où que $f$ soit continu. La fonction de répartition donne $P(a \leq X \leq b) = F(b) - F(a)$. Pour la densité $\dfrac{x}{2}$ sur $[0, 2]$, nous obtenons $F(x) = 0$ pour $x < 0$, $F(x) = \dfrac{x^2}{4}$ pour $0 \leq x \leq 2$, et $F(x) = 1$ pour $x > 2$. Par exemple, $P(X \leq 1) = F(1) = \dfrac{1}{4}$.
:::

:::definizione{#media-varianza-continua titolo="Espérance et variance d’une variable aléatoire continue"}
Pour une variable aléatoire continue avec densité $f$, la moyenne et la variance sont définies comme dans le cas discret, avec une intégrale en lieu et place de la somme :
$$
M(X) = \int_{-\infty}^{+\infty} x\,f(x)\,dx ,
\qquad
\operatorname{var}(X) = \int_{-\infty}^{+\infty} (x - \mu)^2 f(x)\,dx = \int_{-\infty}^{+\infty} x^2 f(x)\,dx - \mu^2 .
$$
La deuxième expression de la variance suit de la même manière que la formule correspondante dans le cas discret. Pour la densité $\dfrac{x}{2}$ sur $[0, 2]$, nous avons
$$
M(X) = \int_0^2 \frac{x^2}{2}\,dx = \frac{8}{6} = \frac{4}{3} ,
\qquad
\int_0^2 \frac{x^3}{2}\,dx = \frac{16}{8} = 2 ,
$$
donc $\operatorname{var}(X) = 2 - \dfrac{16}{9} = \dfrac{2}{9}$ et $\sigma = \dfrac{\sqrt{2}}{3} \approx 0.47$.
:::

## Lois uniforme et exponentielle

:::definizione{#distribuzione-uniforme titolo="Loi uniforme"}
Une variable aléatoire a une **loi uniforme** sur l’intervalle $[a, b]$ si sa densité est égale à $\dfrac{1}{b - a}$ sur $[a, b]$ et $0$ ailleurs. La densité est constante, donc les intervalles de la même longueur contenus dans $[a, b]$ ont la même probabilité, et pour $a \leq c \leq d \leq b$ nous avons
$$
P(c \leq X \leq d) = \frac{d - c}{b - a} .
$$
Les formules pour la moyenne et la variance d’une variable aléatoire continue donnent
$$
M(X) = \frac{a + b}{2} ,
\qquad
\operatorname{var}(X) = \frac{(b - a)^2}{12} .
$$
Par exemple, un train de métro passe toutes les $8$ minutes et un passager arrive à la gare au hasard. Le temps d’attente $X$, en minutes, est uniformément distribué sur $[0, 8]$. La probabilité d’attendre au plus $3$ minutes est $\dfrac{3}{8}$, la moyenne d’attente est $4$ minutes, et l’écart type est $\sqrt{\dfrac{64}{12}} = \dfrac{4}{\sqrt{3}} \approx 2.31$ minutes.

::grafico{f="x<0||x>8?0:1/8" area="1/8;0;0;3" segmenti="0,0,0,0.125;8,0,8,0.125" xmin=-2 xmax=10 ymin=-0.03 ymax=0.2 nomi="x,y" legenda="y = f(x)" titolo="Densité uniforme sur $[0, 8]$ avec hauteur $\dfrac{1}{8}$. L’aire ombragée est $P(0 \leq X \leq 3) = \dfrac{3}{8}$"}

:::

:::definizione{#distribuzione-esponenziale titolo="Loi exponentielle"}
Soit $\lambda$ un nombre positif. Une variable aléatoire a une **loi exponentielle** avec le paramètre $\lambda$ si sa densité est égale à $\lambda\,e^{-\lambda x}$ pour $x \geq 0$ et $0$ pour $x < 0$. Il décrit les temps d’attente et les durées de vie, comme le temps jusqu’à ce qu’un composant échoue ou qu’un noyau se désintègre. Pour $t \geq 0$, le calcul de l’intégrale impropre donne
$$
P(X > t) = \int_t^{+\infty} \lambda\,e^{-\lambda x}\,dx = \lim_{c \to +\infty} \Big[ -e^{-\lambda x} \Big]_t^c = e^{-\lambda t} ,
$$
Ainsi, la fonction de répartition est $F(t) = 1 - e^{-\lambda t}$. La moyenne et la variance sont
$$
M(X) = \frac{1}{\lambda} ,
\qquad
\operatorname{var}(X) = \frac{1}{\lambda^2} ,
$$
et sont calculées par intégration par parties. Par exemple, si la durée d’un appel téléphonique en minutes a une loi exponentielle avec une moyenne de $1$ minutes, alors $\lambda = 1$. La probabilité qu’un appel dure plus de $2$ minutes est $e^{-2} \approx 0.135$, et la probabilité qu’il dure au plus $1$ minutes est $1 - e^{-1} \approx 0.632$.

::grafico{f="x<0?0:exp(-x)" area="exp(-x);0;0;1" xmin=-1 xmax=5 ymin=-0.2 ymax=1.3 legenda="y = f(x)" titolo="Densité exponentielle avec $\lambda = 1$. L’aire ombragée est $P(X \leq 1) = 1 - e^{-1} \approx 0.632$"}

:::

:::osservazione{#assenza-memoria titolo="Propriété d’absence de mémoire"}
Pour une variable répartie de façon exponentielle et $s, t \geq 0$, nous avons
$$
P(X > s + t \mid X > s) = \frac{P(X > s + t)}{P(X > s)} = \frac{e^{-\lambda (s + t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(X > t) ,
$$
où nous avons utilisé le fait que l’événement $X > s + t$ est contenu dans l’événement $X > s$. En termes, un composant qui a déjà fonctionné pendant un temps $s$ a la même probabilité d’opérer pendant un autre temps $t$ comme un nouveau composant. Dans l’exemple d’appel téléphonique, la probabilité qu’un appel dure déjà $3$ minutes continue au-delà de $5$ minutes est $e^{-2}$, la même que la probabilité qu’un nouvel appel dure plus de $2$ minutes.
:::

## Loi normale

:::definizione{#distribuzione-normale titolo="Loi normale"}
Soit $\mu$ un nombre réel et $\sigma$ un nombre positif. Une variable aléatoire a une **loi normale**, également appelée distribution gaussienne, avec les paramètres $\mu$ et $\sigma$ si sa densité est
$$
f(x) = \frac{1}{\sigma \sqrt{2\pi}}\,e^{-\frac{(x - \mu)^2}{2\sigma^2}} .
$$
Sa moyenne est $\mu$ et son écart type est $\sigma$. L’analyse de cette fonction donne un graphique en forme de cloche avec les propriétés suivantes.

- Le graphique est symétrique à propos de la droite $x = \mu$.
- Le maximum se produit à $x = \mu$ et équivaut à $\dfrac{1}{\sigma \sqrt{2\pi}}$.
- Les points d’inflexion se produisent aux points $x = \mu - \sigma$ et $x = \mu + \sigma$.
- L’axe $x$ est un asymptote horizontal sous la forme de $x \to \pm\infty$.

Avec l’augmentation de $\sigma$, la cloche devient plus basse et plus large parce que l’aire sous le graphique reste $1$. De nombreuses quantités mesurées, telles que les hauteurs ou les erreurs de mesure, ont une distribution approximativement normale.

::grafico{f="exp(-x^2/2)/sqrt(2*pi);exp(-x^2/8)/(2*sqrt(2*pi))" punti="-1,0.242,pieno;1,0.242,pieno" xmin=-6 xmax=6 ymin=-0.05 ymax=0.5 legenda="\mu = 0,\ \sigma = 1;\mu = 0,\ \sigma = 2" titolo="Densités normales avec $\mu = 0$. Pour $\sigma = 2$, la cloche est plus basse et plus large que pour $\sigma = 1$. Les points marqués sont les points d’inflexion $x = \pm 1$ de la courbe avec $\sigma = 1$"}

:::

:::definizione{#normale-standard titolo="Loi normale centrée réduite et lecture des tables"}
La loi normale avec $\mu = 0$ et $\sigma = 1$ est appelée **loi normale centrée réduite**, et sa variable est indiquée par $Z$. Sa fonction de répartition est écrite comme suit :
$$
\Phi(z) = P(Z \leq z) = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}}\,e^{-\frac{t^2}{2}}\,dt .
$$
La fonction $e^{-\frac{t^2}{2}}$ n’a pas d’expression primitive en termes de fonctions élémentaires, de sorte que les valeurs de $\Phi$ sont lues à partir d’une table. Certaines valeurs sont

| $z$ | $0$ | $0.5$ | $1$ | $1.5$ | $1.645$ | $1.96$ | $2$ | $2.5$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\Phi(z)$ | $0.5000$ | $0.6915$ | $0.8413$ | $0.9332$ | $0.9500$ | $0.9750$ | $0.9772$ | $0.9938$ | $0.9987$ |

Le tableau ne énumère que les valeurs non négatives de $z$. Le graphique de densité est symétrique autour de l’axe $y$, de sorte que l’aire à gauche de $-z$ est égale à l’aire à droite de $z$. Par conséquent
$$
\Phi(-z) = 1 - \Phi(z) ,
\qquad
P(a \leq Z \leq b) = \Phi(b) - \Phi(a) .
$$
Par exemple, $P(Z \leq -1) = 1 - 0.8413 = 0.1587$ et $P(-1 \leq Z \leq 2) = 0.9772 - 0.1587 = 0.8185$.
:::

:::teorema{#standardizzazione titolo="Centrage et réduction"}
Si $X$ a une loi normale avec les paramètres $\mu$ et $\sigma$, alors la variable
$$
Z = \frac{X - \mu}{\sigma}
$$
a une loi normale centrée réduite. Par conséquent, pour chaque $x$, nous avons
$$
P(X \leq x) = \Phi\left( \frac{x - \mu}{\sigma} \right) .
$$
Le nombre $z = \dfrac{x - \mu}{\sigma}$ indique le nombre d’écarts-types que la valeur $x$ est supérieure ou inférieure à la moyenne. La normalisation permet d’utiliser une seule table pour toutes les lois normales. La preuve est couverte à l’université. Par exemple, les hauteurs des élèves dans une école sont normalement distribuées avec $\mu = 170\,\mathrm{cm}$ et $\sigma = 8\,\mathrm{cm}$. Alors
$$
P(X \leq 178) = \Phi\left( \frac{178 - 170}{8} \right) = \Phi(1) = 0.8413 ,
$$
$$
P(162 \leq X \leq 186) = \Phi(2) - \Phi(-1) = 0.9772 - 0.1587 = 0.8185 .
$$

::grafico{f="exp(-x^2/2)/sqrt(2*pi)" area="exp(-x^2/2)/sqrt(2*pi);0;-1;2" xmin=-4 xmax=4 ymin=-0.05 ymax=0.5 nomi="z,y" legenda="y = \frac{1}{\sqrt{2\pi}}\,e^{-\frac{z^2}{2}}" titolo="Sous la norme $z = \dfrac{x - 170}{8}$, les hauteurs $162$ et $186$ deviennent $z = -1$ et $z = 2$. La surface ombragée sous la densité normale standard est $\Phi(2) - \Phi(-1) = 0.8185$"}

:::

:::esempio{titolo="Trouver une valeur à partir d’une probabilité"}
La table résout également le problème inverse. Dans l’exemple de hauteur, nous cherchons la hauteur $h$ dépassée par seulement $5\%$ des étudiants, c’est-à-dire la hauteur satisfaisant $P(X \leq h) = 0.95$. Dans la table, $\Phi(1.645) = 0.9500$, donc
$$
\frac{h - 170}{8} = 1.645 ,
\qquad
h = 170 + 1.645 \cdot 8 \approx 183.2\,\mathrm{cm} .
$$
:::

:::osservazione{#regola-tre-sigma titolo="Règle des trois sigma"}
La normalisation et le tableau indiquent les probabilités qu’une variable normalement répartie se situe à l’intérieur d’un, deux ou trois écarts types de la moyenne :
$$
\begin{aligned}
P(\mu - \sigma \leq X \leq \mu + \sigma) &= 2\,\Phi(1) - 1 \approx 0.683 , \\[4pt]
P(\mu - 2\sigma \leq X \leq \mu + 2\sigma) &= 2\,\Phi(2) - 1 \approx 0.954 , \\[4pt]
P(\mu - 3\sigma \leq X \leq \mu + 3\sigma) &= 2\,\Phi(3) - 1 \approx 0.997 .
\end{aligned}
$$
En effet, par symétrie, $P(-z \leq Z \leq z) = \Phi(z) - \big( 1 - \Phi(z) \big) = 2\,\Phi(z) - 1$. Dans l’exemple de hauteur, environ $68\%$ des élèves ont des hauteurs entre $162$ et $178\,\mathrm{cm}$, et presque tous ont des hauteurs entre $146$ et $194\,\mathrm{cm}$.
:::
