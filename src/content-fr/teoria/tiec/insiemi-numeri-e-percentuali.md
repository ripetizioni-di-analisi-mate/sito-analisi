---
titolo: "Ensembles, nombres et pourcentages"
sommario: "Utiliser les opérations sur les ensembles et les diagrammes de Venn pour dénombrer. Revoir les ensembles de nombres, les écritures décimales finies ou périodiques, les comparaisons de réels, les inégalités, la valeur absolue, le PGCD, le PPCM et les pourcentages pour répondre rapidement aux questions du TIEC."
---

## Ensembles et opérations sur les ensembles

:::definizione{#insieme titolo="Ensembles, appartenance et ensemble vide"}
Un **ensemble** est une collection d’objets, appelés éléments, pour laquelle il est possible de déterminer sans ambiguïté si un objet donné appartient à la collection. Si $x$ est un élément de l’ensemble $A$, on écrit $x \in A$, ce qui se lit « $x$ appartient à $A$ ». Dans le cas contraire, on écrit $x \notin A$. Il y a deux façons de décrire un ensemble.

- Énumérez ses éléments dans les appareils, comme dans $A = \{1, 2, 3, 6\}$.
- Spécifiez la propriété qui caractérise ses éléments, comme dans $A = \{x \in \mathbb{N} : x \text{ est un diviseur de } 6\}$.

Les deux expressions indiquent le même ensemble. Le jeu sans éléments est appelé **ensemble vide** et est désigné par $\varnothing$. Par exemple, l’ensemble de nombres naturels inférieurs à $0$ est vide. Le nombre d’éléments d’un ensemble fini $A$ est indiqué par $|A|$. Pour l’ensemble des diviseurs de $6$, nous avons $|A| = 4$.
:::

:::definizione{#sottoinsieme titolo="Sous-ensembles"}
Un jeu $B$ est un **sous-ensemble** de $A$, écrit $B \subseteq A$, si chaque élément de $B$ appartient également à $A$. Par exemple, $\{2, 6\} \subseteq \{1, 2, 3, 6\}$, alors que $\{2, 4\}$ n’est pas un sous-ensemble de $\{1, 2, 3, 6\}$ parce que $4$ n’est pas un diviseur de $6$. Le jeu vide et $A$ lui-même sont des sous-ensembles de $A$. Cette relation nous permet de comparer les ensembles décrits de différentes façons. Par exemple, l’ensemble de multiples de $4$ est un sous-ensemble de l’ensemble de nombres pairs parce que chaque multiple de $4$ est pair.
:::

:::definizione{#unione-intersezione titolo="Réunion et intersection"}
Compte tenu de deux ensembles $A$ et $B$, nous définissons les opérations suivantes.

- La **réunion** $A \cup B$ est l’ensemble des éléments qui appartiennent à $A$ ou à $B$ (ou aux deux).
- L’**intersection** $A \cap B$ est l’ensemble d’éléments appartenant à la fois à $A$ et à $B$.

Pour $A = \{1, 2, 3, 6\}$ et $B = \{2, 4, 6, 8\}$, nous avons $A \cup B = \{1, 2, 3, 4, 6, 8\}$ et $A \cap B = \{2, 6\}$. Chaque élément n’est listé qu’une seule fois dans l’union, même s’il appartient aux deux ensembles. Si $A \cap B = \varnothing$, les ensembles sont appelés **disjoints**.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:1,3;ab:2,6;b:4,8" titolo="Toute la région ombragée est l’union $A \cup B$. Les nombres $2$ et $6$ dans le chevauchement forment l’intersection $A \cap B$."}

:::

:::definizione{#differenza-complementare titolo="Différence de deux ensembles et complémentaire"}
La **différence de deux ensembles** $A \setminus B$ est l’ensemble d’éléments de $A$ qui n’appartiennent *pas* à $B$. Pour les ensembles de l’exemple précédent, $A \setminus B = \{1, 3\}$ et $B \setminus A = \{4, 8\}$, donc en général $A \setminus B$ et $B \setminus A$ sont des ensembles différents.

Supposons que tous les ensembles considérés soient des sous-ensembles d’un ensemble fixe $U$ appelé **ensemble de référence**. Le complément de $A$ est le jeu $\overline{A} = U \setminus A$ d’éléments de $U$ qui n’appartiennent pas à $A$. Pour $U = \{1, 2, \dots, 8\}$ et $A = \{1, 2, 3, 6\}$, le complément est $\overline{A} = \{4, 5, 7, 8\}$. Le complément d’un syndicat est l’intersection des compléments :
$$
\overline{A \cup B} = \overline{A} \cap \overline{B},
\qquad
\overline{A \cap B} = \overline{A} \cup \overline{B} .
$$
La première égalité tient parce qu’un élément se trouve en dehors de l’union exactement quand il n’appartient ni à $A$ ni à $B$. La deuxième égalité peut être lue de la même manière.

::venn{zone="b,u" nomi="A,B" universo=1 titolo="Le complément $\overline{A}$ est la partie de l’ensemble universel $U$ à l’extérieur de $A$, montrée ombrée dans la figure."}

:::

## Dénombrement à l’aide de diagrammes de Venn

::::teorema{#cardinalita-unione titolo="Nombre d’éléments d’une réunion"}
Si $A$ et $B$ sont des ensembles finis, alors
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Cette formule est utile pour compter les personnes d’un groupe ayant deux caractéristiques. Dans une classe d’étudiants de $28$, $16$ joue au soccer, $10$ joue au volleyball et $5$ jouent les deux sports. Il y a des étudiants $16 + 10 - 5 = 21$ qui jouent au moins un des deux sports, donc $28 - 21 = 7$ ne jouent pas non plus.

:::dimostrazione
Dans la somme $|A| + |B|$, chaque élément de $A \cap B$ est compté deux fois, une fois comme élément de $A$ et une fois comme élément de $B$. Chaque autre élément est compté une fois. Soustraire $|A \cap B|$ laisse chaque élément de l’union compté exactement une fois.
:::
::::

:::esempio{titolo="Les quatre régions du diagramme"}
Un diagramme Venn avec deux ensembles à l’intérieur d’un ensemble universel $U$ a quatre régions. Les éléments de $A$ seulement forment $A \setminus B$. Le chevauchement est $A \cap B$. Les éléments de $B$ seulement forment $B \setminus A$, et les éléments extérieurs aux deux ensembles forment $\overline{A \cup B}$. En répondant à une question, il aide à remplir l’intersection d’abord. Pour la classe des étudiants de $28$, les chiffres sont les suivants.

- Il y a des étudiants $5$ à l’intersection.
- Les étudiants $16 - 5 = 11$ jouent uniquement au soccer.
- Les étudiants $10 - 5 = 5$ ne jouent que du volleyball.
- Les élèves de $28 - 11 - 5 - 5 = 7$ ne jouent ni le sport.

Pour vérifier, les chiffres dans les quatre régions doivent correspondre à $28$.

::venn{zone="a,ab,b" nomi="C,P" universo=1 elementi="a:11;ab:5;b:5;u:7" titolo="Dans une classe d’étudiants de $28$, $C$ est le jeu de joueurs de soccer et $P$ le jeu de joueurs de volleyball. Parmi les étudiants, $11$ joue uniquement au soccer, $5$ joue à la fois au sport, $5$ joue uniquement au volleyball et $7$ ne joue pas non plus."}

:::

:::attenzione
Le nombre d’éléments dans le syndicat n’est *pas* la somme $|A| + |B|$ à moins que les ensembles ne soient disjoints. Si les étudiants de $16$ jouent au soccer et au volleyball de $10$, le total est de $26$ seulement si personne ne joue les deux. Si les étudiants $5$ jouent les deux, alors les étudiants $21$ jouent au moins un sport.
:::

## Ensembles de nombres et droite réelle

:::definizione{#insiemi-numerici titolo="Ensembles de nombres"}
Le test utilise quatre séries de nombres, chacune contenue dans le suivant.
$$
\mathbb{N} \subseteq \mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R} .
$$

- $\mathbb{N} = \{0, 1, 2, 3, \dots\}$ est le jeu de **entiers naturels**.
- $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$ est l’ensemble de **entiers relatifs**, qui comprend les entiers positifs et négatifs et zéro.
- $\mathbb{Q}$ est le jeu de nombres **nombres rationnels**, qui peuvent être écrits en fraction $\dfrac{m}{n}$ avec $m \in \mathbb{Z}$ et $n \in \mathbb{Z}$, $n \neq 0$.
- $\mathbb{R}$ est le jeu de **nombres réels**. Il contient les nombres rationnels ainsi que les nombres irrationnels, tels que $\sqrt{2}$ et $\pi$, qui ne peuvent pas être écrits en fractions d’entiers.

Le passage à un ensemble plus grand permet d’effectuer une opération dont le résultat n’a pas besoin d’être inclus dans le précédent ensemble. La soustraction $3 - 5$ n’a pas de résultat en $\mathbb{N}$, mais en a une dans $\mathbb{Z}$. La division $3 : 5$ n’a pas de résultat dans $\mathbb{Z}$, mais son résultat dans $\mathbb{Q}$ est $\dfrac{3}{5}$.
:::

:::definizione{#retta-reale-intervalli titolo="Droite réelle et intervalles"}
Sur une droite, choisissez un point pour représenter $0$, une direction positive, et un segment de longueur unitaire. Chaque nombre réel correspond alors à un point sur la droite et chaque point sur un nombre réel, de sorte que cette droite orientée est appelée la **droite réelle**. De deux nombres, celui plus loin à gauche est plus petit.

Les ensembles de nombres réels entre deux paramètres sont appelés **intervalles**. Un carré comprend le paramètre et une entre parenthèses l’exclut :
$$
[2, 5] = \{x \in \mathbb{R} : 2 \leq x \leq 5\},
\qquad
(2, 5] = \{x \in \mathbb{R} : 2 < x \leq 5\},
\qquad
[0, +\infty) = \{x \in \mathbb{R} : x \geq 0\} .
$$
Les intervalles sont couramment utilisés pour écrire les solutions d’une inégalité. Les solutions de $x - 1 > 2$ sont les nombres dans l’intervalle $(3, +\infty)$.

::grafico{assi=0 uguale=1 linee="-3.5,0 4.6,0;4.35,0.15 4.6,0 4.35,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1" punti="-2,0,pieno;0.5,0,pieno;1.414,0,pieno;3.1416,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;-2.2,0.35,−2;0.3,0.35,½;1.25,0.35,√2;3,0.35,π" xmin=-3.8 xmax=4.9 ymin=-0.9 ymax=0.8 titolo="L’entier $-2$, le nombre rationnel $\dfrac{1}{2}$, et les nombres irrationnels $\sqrt{2} \approx 1.41$ et $\pi \approx 3.14$ sur la droite graduée réel."}

:::

## Écritures décimales finies et périodiques<span id="écritures-décimales-et-développements-décimaux-périodiques"></span>

:::definizione{#numeri-decimali titolo="Écritures décimales finies et périodiques"}
La division du numérateur d’une fraction par son dénominateur donne une décimale qui peut prendre l’une des deux formes.

- **Décimal de la fin**. La division se termine, comme dans $\dfrac{3}{8} = 0.375$.
- **Décimité répétée**. À partir d’un moment donné, un bloc de chiffres appelé **période** répète indéfiniment, comme dans $\dfrac{4}{11} = 0.363636\ldots = 0.\overline{36}$. Les chiffres qui précèdent le bloc répétitif forment la partie non répétitive. Dans $\dfrac{1}{6} = 0.1\overline{6}$, la partie non répétitive est $1$ et le bloc répétitif est $6$.

Une fraction en termes les plus bas a une expansion décimale terminale si et seulement si son dénominateur n’a pas de facteurs principaux autres que $2$ et $5$. Cela tient parce qu’une décimale de fin est une fraction avec le dénominateur $10$, $100$, $1000$, et ainsi de suite, et ces puissances de $10$ ont seulement les facteurs principaux $2$ et $5$. Par exemple, $\dfrac{7}{40}$ est une décimale de fin parce que $40 = 2^3 \cdot 5$, alors que $\dfrac{7}{30}$ est une décimale de répétition parce que $30$ contient le facteur $3$.
:::

::::teorema{#frazione-generatrice titolo="Passer d’une écriture décimale périodique à une fraction"}
Chaque décimale répétée est rationnelle. La fraction qu’elle représente se trouve comme suit.

- Pour le numérateur, écrivez le nombre sans le point décimal ou la barre au-dessus du bloc répétitif, puis soustrayez le nombre formé par les chiffres qui précèdent le bloc.
- Pour le dénominateur, écrivez un $9$ pour chaque chiffre dans le bloc répétitif, suivi d’un $0$ pour chaque chiffre dans la partie non répétitive après la décimale.

Par exemple,
$$
0.\overline{36} = \frac{36}{99} = \frac{4}{11},
\qquad
1.2\overline{3} = \frac{123 - 12}{90} = \frac{111}{90} = \frac{37}{30} .
$$
Cette règle nous permet de calculer avec des décimales répétées et des comparer avec des fractions. Un cas particulier est $0.\overline{9} = \dfrac{9}{9} = 1$.

:::dimostrazione
Soit $x = 0.\overline{36} = 0.3636\ldots$. Multiplier par $100$ déplace la décimale deux places et donne $100x = 36.3636\ldots$. En soustrayant la première équation de la seconde, on élimine les deux parties décimales identiques. Il vient $99x = 36$ et $x = \dfrac{36}{99}$. Si une partie non répétitive est présente après la décimale, multipliez d’abord par $10$ une fois pour chaque chiffre de cette partie. Cela explique les zéros dans le dénominateur.
:::
::::

:::attenzione
Une décimale répétée n’est *pas* égale à la décimale finale obtenue en coupant les chiffres répétés. Par exemple, $0.\overline{3} = \dfrac{1}{3}$, alors que $0.33 = \dfrac{33}{100}$. La différence est petite, mais les deux formes conduisent à des réponses différentes lorsque les choix sont écrits en fractions.
:::

## Ordre des nombres et inégalités

:::teorema{#confronto-frazioni titolo="Comparaison de fractions"}
Si $b > 0$ et $d > 0$, alors
$$
\frac{a}{b} < \frac{c}{d} \iff a \cdot d < b \cdot c .
$$
Pour obtenir la règle, écrivez les deux fractions avec le dénominateur commun $b \cdot d$. Ils deviennent $\dfrac{a \cdot d}{b \cdot d}$ et $\dfrac{b \cdot c}{b \cdot d}$, et lorsque deux fractions ont le même dénominateur positif, celle avec le numérateur plus petit est plus petite. Pour comparer $\dfrac{5}{7}$ et $\dfrac{3}{4}$, calculez $5 \cdot 4 = 20$ et $7 \cdot 3 = 21$. Comme $20 < 21$, nous avons $\dfrac{5}{7} < \dfrac{3}{4}$. Ou bien, écrivez chaque fraction comme une décimale à deux ou trois places, en donnant $\dfrac{5}{7} \approx 0.714$ et $\dfrac{3}{4} = 0.75$.
:::

:::teorema{#confronto-radici-potenze titolo="Comparaison de racines et de puissances"}
Deux règles s’appliquent aux nombres positifs.

- Les racines carrées préservent l’ordre. Si $0 \leq a < b$, alors $\sqrt{a} < \sqrt{b}$. Pour comparer $2\sqrt{3}$ et $3\sqrt{2}$, apportez les facteurs à l’intérieur des radicaux pour obtenir $2\sqrt{3} = \sqrt{4 \cdot 3} = \sqrt{12}$ et $3\sqrt{2} = \sqrt{18}$. Ainsi, $2\sqrt{3} < 3\sqrt{2}$.
- L’élévation de bases positives au même exposant positif préserve leur ordre. Si $0 < a < b$ et $n$ sont des entiers positifs, alors $a^n < b^n$. Pour comparer $2^{30}$ et $3^{20}$, écrivez-les avec le même exposant que $2^{30} = (2^3)^{10} = 8^{10}$ et $3^{20} = (3^2)^{10} = 9^{10}$. Comme $8 < 9$, il s’ensuit que $2^{30} < 3^{20}$.

Les deux règles tiennent parce que, pour les nombres positifs, une base plus grande donne aussi un produit plus grand quand il est utilisé à plusieurs reprises comme facteur. Le chapitre sur les puissances, les exponentielles et les logarithmes revient sur la comparaison des puissances.
:::

:::teorema{#proprieta-disuguaglianze titolo="Propriétés des inégalités"}
Soit les $a$, $b$ et $c$ être des nombres réels avec $a < b$.

- L’ajout du même nombre aux deux côtés préserve la direction de l’inégalité, donc $a + c < b + c$.
- Multiplier par un nombre positif préserve la direction de l’inégalité. Si $c > 0$, alors $a c < b c$.
- Le fait de multiplier par un nombre négatif inverse la direction de l’inégalité. Si $c < 0$, alors $a c > b c$.
- Si $a$ et $b$ sont positifs, leurs réciproques sont dans l’ordre inverse, $\dfrac{1}{a} > \dfrac{1}{b}$, et leurs carrés sont dans le même ordre, $a^2 < b^2$.

La troisième propriété tient parce que le nombre de nombres négatif inverse les positions des nombres par rapport à zéro sur la droite graduée. Par exemple, $2 < 5$ donne $-2 > -5$. Les mêmes règles s’appliquent à la division parce que la division équivaut à la multiplication par la réciprocité. Ces propriétés sont utilisées pour résoudre les inégalités, comme on l’a vu dans le chapitre sur les équations, les inégalités et les systèmes.
:::

:::attenzione
Sans l’hypothèse que les chiffres sont positifs, la dernière propriété ne tient *pas* en général. Par exemple, $-3 < 2$, mais $(-3)^2 = 9 > 4 = 2^2$. De même, $-2 < 1$, mais $\dfrac{1}{-2} < 1$ parce que les deux réciproques ont des signes différents.
:::

## Valeur absolue

:::definizione{#valore-assoluto titolo="Valeur absolue"}
La **valeur absolue** d’un nombre réel $x$ est
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\
-x & \text{si } x < 0
\end{cases}
$$
et représente la distance entre $x$ et $0$ sur la droite graduée réel. Par exemple, $|5| = 5$ et $|-5| = -(-5) = 5$ parce que les deux nombres sont la même distance que $0$. La valeur absolue n’est jamais négative et n’égale $0$ que lorsque $x = 0$. Nous avons également $|a \cdot b| = |a| \cdot |b|$ et $\sqrt{x^2} = |x|$.

Plus généralement, $|x - a|$ est la **distance** entre $x$ et $a$. Cela donne deux règles qui tiennent pour $r > 0$ :
$$
|x - a| < r \iff a - r < x < a + r,
\qquad
|x - a| > r \iff x < a - r \;\vee\; x > a + r .
$$
La première indique que les nombres dont la distance de $a$ est inférieure à $r$ forment l’intervalle centré sur $a$ qui étend les unités $r$ dans chaque direction. La deuxième décrit les nombres en dehors de cet intervalle. Par exemple, $|x - 3| < 2$ est équivalent à $1 < x < 5$.

::grafico{assi=0 uguale=1 poligoni="1,-0.07 5,-0.07 5,0.07 1,0.07" linee="-0.5,0 7.6,0;7.35,0.15 7.6,0 7.35,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" punti="1,0,vuoto;5,0,vuoto;3,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;1.75,0.4,2;3.85,0.4,2" xmin=-0.8 xmax=7.9 ymin=-0.9 ymax=0.8 titolo="Les nombres correspondant à $|x - 3| < 2$ sont inférieurs à $2$ unités de $3$. Ils forment l’intervalle $(1, 5)$, qui exclut ses paramètres."}

:::

:::esempio{titolo="Intervalle de prix acceptables"}
Une entreprise considère le prix $p$ d’une matière première acceptable si elle diffère de $50$ euros par au plus $3$ euros, c’est-à-dire, si $|p - 50| \leq 3$. La distance entre $p$ et $50$ est au maximum de $3$, de sorte que les prix acceptables satisfont $47 \leq p \leq 53$. Un prix de $46.50$ euros est hors de la gamme parce que $|46.50 - 50| = 3.50 > 3$.
:::

## Décomposition en facteurs premiers, PGCD et PPCM

:::teorema{#fattori-primi titolo="Décomposition en facteurs premiers"}
Un nombre naturel supérieur à $1$ est **premier** si ses seuls diviseurs positifs sont $1$ et lui-même. Les exemples sont $2$, $3$, $5$, $7$, $11$, $13$, et ainsi de suite. Chaque nombre naturel supérieur à $1$ peut être écrit de façon unique, jusqu’à l’ordre des facteurs, comme produit de prime. Pour trouver sa factorisation, diviser par des premiers dans l’ordre croissant jusqu’à ce que le quotient soit $1$ :
$$
360 = 2 \cdot 180 = 2^2 \cdot 90 = 2^3 \cdot 45 = 2^3 \cdot 3^2 \cdot 5 .
$$
Les tests de divisibilité raccourcissent le processus. Un nombre est divisible par $2$ si son dernier chiffre est pair, par $3$ si la somme de ses chiffres est divisible par $3$ et par $5$ si son dernier chiffre est $0$ ou $5$. La décomposition en facteurs premiers est utilisée pour trouver le PGCD et le PPCM et pour réduire les fractions.
:::

:::definizione{#mcd-mcm titolo="Plus grand commun diviseur et plus petit commun multiple"}
Le **plus grand commun diviseur** (PGCD), indiqué par $\mathrm{PGCD}(a, b)$ dans les formules, est le plus grand nombre qui divise à la fois $a$ et $b$. Le **plus petit commun multiple** (PPCM), indiqué par $\mathrm{PPCM}(a, b)$ dans les formules, est le plus petit multiple positif de $a$ et de $b$. Les deux peuvent être trouvés à partir des factorisations principales.

- Le PGCD est le produit des facteurs *fréquent*, chacun élevé à l’exposant plus petit.
- Le PPCM est le produit de *tous* les facteurs principaux qui se produisent, chacun élevé à l’exposant plus grand.

Avec $84 = 2^2 \cdot 3 \cdot 7$ et $120 = 2^3 \cdot 3 \cdot 5$, nous obtenons
$$
\mathrm{PGCD}(84, 120) = 2^2 \cdot 3 = 12,
\qquad
\mathrm{PPCM}(84, 120) = 2^3 \cdot 3 \cdot 5 \cdot 7 = 840 .
$$
L’identité $\mathrm{PGCD}(a, b) \cdot \mathrm{PPCM}(a, b) = a \cdot b$ tient toujours. En effet, $12 \cdot 840 = 10\,080 = 84 \cdot 120$. Cela donne un moyen rapide de vérifier le résultat.
:::

:::osservazione{#problemi-mcd-mcm titolo="Quand utiliser le PGCD et quand utiliser le PPCM ?"}
Le libellé d’un problème indique le nombre nécessaire.

- Le **LCM** répond aux questions sur les événements récurrents. Si deux produits sont réapprovisionnés tous les $12$ et $18$ jours, respectivement, et que les deux sont réapprovisionnés aujourd’hui, ils seront ensuite réapprovisionnés ensemble en $\mathrm{PPCM}(12, 18) = 36$ jours.
- Le **GCD** répond aux questions qui posent le plus grand nombre possible de groupes égaux. Par exemple, les stylos $48$ et les crayons $36$ peuvent être distribués sans restes dans au plus des emballages identiques $\mathrm{PGCD}(48, 36) = 12$, chacun contenant des stylos $4$ et des crayons $3$.

Le PPCM de deux dénominateurs est également le dénominateur le moins commun pour l’ajout de deux fractions.
:::

## Pourcentages

:::definizione{#percentuale titolo="Pourcentage"}
Un **pourcentage** est une fraction avec le dénominateur $100$. L’expression $p\%$ signifie $\dfrac{p}{100}$. Par conséquent, $p\%$ d’un nombre $N$ est
$$
\frac{p}{100} \cdot N .
$$
Une question donne deux des trois quantités, $p$, $N$, et la partie $P = \dfrac{p}{100} \cdot N$, et demande la troisième.

- $15\%$ de $240$ est $\dfrac{15}{100} \cdot 240 = 36$.
- $18$ est $p\%$ de $72$, où $p = \dfrac{18}{72} \cdot 100 = 25$.
- $30$ est $12\%$ de $N = \dfrac{30 \cdot 100}{12} = 250$.

Certains pourcentages correspondent à des fractions simples, comme $50\% = \dfrac{1}{2}$, $25\% = \dfrac{1}{4}$, $20\% = \dfrac{1}{5}$ et $10\% = \dfrac{1}{10}$. La reconnaissance de ces facteurs facilite l’arithmétique mentale. Par exemple, $25\%$ de $360$ est un quart de $360$ ou $90$.
:::

:::teorema{#aumenti-e-sconti titolo="Utiliser un coefficient multiplicateur pour les hausses et les remises"}
Augmenter une valeur $V$ par $p\%$ signifie la multiplier par $1 + \dfrac{p}{100}$. La réduire par $p\%$ signifie la multiplier par $1 - \dfrac{p}{100}$. Le nombre utilisé comme facteur est appelé **coefficient multiplicateur**. Pour voir pourquoi la règle est retenue, ajoutez le montant $\dfrac{p}{100} \cdot V$ à la valeur $V$ ou soustrayez-le, puis calculez $V$ pour obtenir $V \cdot \left(1 \pm \dfrac{p}{100}\right)$.

Un prix de $160$ euros tombe à $160 \cdot 0.65 = 104$ euros après une réduction $35\%$. Un coût de $250$ euros s’élève à $250 \cdot 1.08 = 270$ euros après une augmentation de $8\%$. Le multiplicateur donne la valeur finale en une seula multiplication.
:::

:::definizione{#variazione-percentuale titolo="Variation en pourcentage"}
Quand une quantité passe de $V_1 > 0$ à $V_2$, son **taux de variation** est
$$
\frac{V_2 - V_1}{V_1} \cdot 100 .
$$
Toujours diviser par la valeur *initiale*. Le changement est positif pour une augmentation et négatif pour une diminution. Si le chiffre d’affaires passe de $80\,000$ à $92\,000$ euros, la hausse est de $\dfrac{12\,000}{80\,000} \cdot 100 = 15\%$. Si un prix tombe de $64$ à $48$ euros, la diminution est de $\dfrac{16}{64} \cdot 100 = 25\%$.
:::

:::teorema{#variazioni-successive titolo="Variations successives en pourcentage"}
Si une valeur subit deux changements successifs en pourcentage, multipliez par les deux multiplicateurs pour obtenir la valeur finale. La deuxième modification s’applique à la valeur après la première modification, de sorte que les multiplicateurs doivent être multipliés et que les pourcentages ne peuvent pas être ajoutés. Les remises successives de $20\%$ et $10\%$ donnent un multiplicateur de $0.8 \cdot 0.9 = 0.72$, pour une réduction globale de $28\%$ plutôt que de $30\%$.

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 80,2 80,3.4 0,3.4;0,0 72,0 72,1.4 0,1.4" etichette="30,4.5,100 euros (prix initial);25,2.5,80 euros (après −20 %);22,0.5,72 euros (après −10 %)" xmin=-5 xmax=110 ymin=-1 ymax=6.5 titolo="Un prix de $100$ euros reçoit une réduction $20\%$ suivie d’une réduction $10\%$. Le prix final est de $100 \cdot 0.8 \cdot 0.9 = 72$ euros, une remise globale de $28\%$."}

:::

:::attenzione
Une augmentation et une diminution du même pourcentage ne s’annulent *pas*. Un prix de $100$ euros augmente à $120$ euros après une augmentation de $20\%$ puis tombe à $120 \cdot 0.8 = 96$ euros après une diminution de $20\%$ parce que le second $20\%$ s’applique à $120$. Une augmentation de $25\%$ et une diminution de $20\%$ s’annulent parce que $1.25 \cdot 0.8 = 1$.
:::

:::teorema{#valore-iniziale titolo="Retrouver la valeur initiale"}
Supposons qu’une valeur finale $V_f$ soit obtenue à partir d’une valeur initiale $V$ avec le multiplicateur $k$, de sorte que $V_f = V \cdot k$. Alors
$$
V = \frac{V_f}{k} .
$$
Diviser par le multiplicateur parce que la division annule la multiplication. Si une réduction $20\%$ porte le prix à $72$ euros, le prix initial était de $\dfrac{72}{0.8} = 90$ euros. Ajouter $20\%$ à $72$ euros donnerait $86.40$ euros, ce qui est incorrect parce que la réduction appliquée à $90$ euros, pas à $72$.
:::

:::osservazione{#punti-percentuali titolo="Points de pourcentage"}
Lorsqu’une quantité qui change est elle-même un pourcentage, comme un taux d’intérêt ou une part de marché, la différence de **points de pourcentage** est distincte de la variation de pourcentage. Si un taux d’intérêt passe de $2.5\%$ à $3\%$, la différence est de $0.5$ points de pourcentage, alors que le pourcentage de variation est de $\dfrac{3 - 2.5}{2.5} \cdot 100 = 20\%$. Les deux réponses figurent souvent parmi les choix.
:::

## Méthodes rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Méthodes rapides"}
Chaque question du CGI a quatre choix, et le temps moyen disponible est d’environ une minute. On peut répondre à de nombreuses questions dans ce chapitre sans faire le calcul complet.

- **Montant estimatif**. Par exemple, $19.8\%$ de $4012$ est approximativement $20\%$ de $4000$ ou $800$. Habituellement, un seul choix est proche de l’estimation.
- **Éliminer les choix**. Un prix réduit est inférieur au prix initial, le nombre d’éléments de $A \cap B$ ne peut pas dépasser $|A|$ ou $|B|$, le PGCD divise les deux nombres, et le PPCM est un multiple des deux. Les choix qui violent ces conditions peuvent être éliminés immédiatement.
- **Valeurs de substitution**. Pour une question sur la valeur absolue ou une inégalité, essayez un nombre pratique dans les choix de réponse. Pour $|x + 1| \geq 3$, la valeur $x = 0$ n’est pas une solution car $|0 + 1| = 1 < 3$, donc éliminez les choix qui contiennent $x = 0$.
- **Vérifier la décimale**. Pour vérifier la forme fractionnelle d’une décimale répétée, diviser mentalement. Par exemple, $\dfrac{4}{11} = 0.3636\ldots$ confirme $0.\overline{36}$.
- **Vérifier l’ordre de grandeur**. Pour comparer les puissances, utilisez $2^{10} = 1024 \approx 10^3$, donc $2^{30} \approx 10^9$.

Pour les pourcentages, le **coefficient multiplicateur** réduit les augmentations, les rabais et les changements successifs à un seul produit. La division par le même multiplicateur récupère la valeur initiale.
:::
