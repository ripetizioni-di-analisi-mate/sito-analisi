---
titolo: "Probabilités et dénombrement"
sommario: "Décrire les événements, appliquer les axiomes des probabilités et dénombrer les issues sous contraintes. Étudier l’échantillonnage dans une population finie."
---

Ce chapitre explique comment calculer la probabilité d’un résultat avant de l’observer lorsque les résultats possibles sont en nombre fini. Par exemple, un lot contient huit articles, dont trois sont défectueux. On tire trois articles au hasard. Les méthodes de ce chapitre montrent que la probabilité d’obtenir exactement un article défectueux parmi les trois vaut $\dfrac{15}{28}$, soit environ $0.54$. Celle d’en obtenir au moins un vaut $\dfrac{23}{28}$, soit environ $0.82$.

On énumère les issues possibles, on attribue une probabilité à chacune et l’on additionne les probabilités des issues qui nous intéressent. Lorsque les issues sont équiprobables, la probabilité d’un événement est le rapport du nombre de cas favorables au nombre de cas possibles. Le problème se ramène donc à un dénombrement. Il existe $56$ échantillons de trois articles parmi huit, mais environ dix-sept mille milliards d’échantillons de dix articles parmi cent. La seconde partie du chapitre présente donc la combinatoire, c’est-à-dire les formules qui permettent de dénombrer les cas sans les énumérer.

Les chapitres 1 et 2 résument des données déjà recueillies, par exemple à l’aide des fréquences relatives. Une probabilité est attribuée avant d’observer le résultat. Ce chapitre ouvre la partie consacrée aux probabilités (chapitres 3 à 7), qui servent à évaluer l’erreur commise lorsqu’on passe d’un échantillon à l’ensemble de la population. On calcule ici les probabilités associées à l’échantillon aléatoire simple tiré sans remise au chapitre 1. Le chapitre 4 étudie comment une probabilité change lorsqu’on connaît déjà une partie du résultat et introduit l’indépendance. Le chapitre 5 utilise les comptes de ce chapitre pour construire les lois binomiales et hypergéométriques, qui reviennent dans l’inférence statistique des chapitres 8 à 12.

## Issues, événements et opérations

:::definizione{#eventi titolo="Univers et événements"}
On lance deux fois une pièce et on note le résultat de chaque lancer, avec $T$ pour face et $C$ pour pile. Les lettres T et C viennent de l’italien testa et croce. Avant les lancers, on sait que l’on obtiendra l’une des quatre suites $(T,T)$, $(T,C)$, $(C,T)$, $(C,C)$, mais on ignore laquelle. Une expérience dont les issues possibles sont connues sans que l’on sache laquelle se réalisera est une **expérience aléatoire**. Lancer un dé ou tirer un objet au hasard dans un lot pour le contrôler sont aussi des expériences aléatoires.

Chaque résultat possible de l’expérience est une issue, ou issue élémentaire, notée $\omega$, qui se lit « oméga ». L’ensemble de toutes les issues s’appelle l’**univers des possibles** et se note $\Omega$, qui se lit « oméga majuscule ».

$$
\Omega=\{(T,T),(T,C),(C,T),(C,C)\}.
$$

L’issue $(T,C)$ signifie face au premier lancer et pile au second. Elle est donc différente de l’issue $(C,T)$.

Une question sur le résultat, comme « a-t-on obtenu exactement une fois face ? », permet de distinguer les issues pour lesquelles la réponse est oui. Un sous-ensemble $A$ de l’univers, c’est-à-dire un ensemble $A\subseteq\Omega$, s’appelle un **événement**. Dans ce chapitre, l’univers est toujours fini et chacun de ses sous-ensembles est un événement. L’événement « obtenir exactement une fois face » est

$$
A=\{(T,C),(C,T)\}.
$$

L’événement $A$ se produit lorsque le résultat observé appartient à $A$. Avec le résultat $(T,C)$ l’événement $A$ se produit ; avec le résultat $(C,C)$, il ne le fait pas.
:::

:::definizione{#operazioni-eventi titolo="Réunion, intersection et différence"}
Les opérations de mise en place produisent de nouveaux événements. Soit les événements $A$ et $B$ être définis sur le même espace échantillon.

- L’intersection $A\cap B$ contient les résultats communs aux deux événements, donc cela signifie « $A$ et $B$ se produisent ».
- L’union $A\cup B$ contient les résultats qui appartiennent à au moins un des deux événements, donc cela signifie « $A$ ou $B$ se produit, ou les deux ».
- La différence $A\setminus B$ contient les résultats de $A$ qui n’appartiennent pas à $B$, donc elle signifie « $A$ se produit et $B$ ne le fait pas ».
- Le complément $A^c=\Omega\setminus A$ contient tous les résultats pour lesquels $A$ ne se produit pas.

Le symbole $\varnothing$ indique le jeu vide. En tant qu’événement, il est appelé l’événement impossible, parce qu’il ne contient aucun résultat et donc ne se produit jamais ; l’événement $\Omega$ se produit toujours et est appelé le certain événement.

Les événements $A$ et $B$ sont **mutuellement exclusifs** si $A\cap B=\varnothing$, c’est-à-dire s’ils ne peuvent pas se produire ensemble. Lorsqu’on lance un dé, les événements « obtenir $1$ » et « obtenir un nombre pair » sont incompatibles. Les événements incompatibles sont également appelés disjoints, qui est le nom des ensembles sans éléments en commun. Plusieurs événements $A_1,\ldots,A_m$ sont mutuellement exclusifs par paire si chaque paire d’événements différents parmi eux est mutuellement exclusive, donc aucun résultat n’appartient à deux d’entre eux.

La notation $A\subseteq B$ signifie que chaque résultat de $A$ appartient à $B$, de sorte que l’occurrence de $A$ implique l’occurrence de $B$.
:::

:::esempio{titolo="Événements associés à un lancer de dé"}
Lors du lancer d’un dé à six faces, soit $A=\{2,4,6\}$ l’événement « le résultat est pair » et $B=\{4,5,6\}$ l’événement « le résultat est au moins égal à $4$ ». L’issue $6$ satisfait les deux conditions, $5$ seulement la seconde et $2$ seulement la première, tandis que $1$ et $3$ n’appartiennent à aucun des deux événements.

$$
A\cap B=\{4,6\},\qquad A\cup B=\{2,4,5,6\}.
$$

De même, $A\setminus B=\{2\}$, $B\setminus A=\{5\}$ et $A^c=\{1,3,5\}$, qui est l’événement que le nombre est impair.

Le diagramme met en évidence les résultats qui répondent aux deux conditions ; la réunion inclut également les deux régions de chaque côté.

::venn{zone="ab" nomi="A,B" elementi="a:2;ab:4,6;b:5;u:1,3" universo=1 ambiente="Ω" titolo="Obtenir un nombre pair au moins égal à quatre"}

:::

:::osservazione
On peut décrire une même expérience à l’aide de différents univers. En lançant trois fois une pièce, on peut relever les suites de résultats, au nombre de huit.

$$
TTT,\quad TTC,\quad TCT,\quad CTT,\quad TCC,\quad CTC,\quad CCT,\quad CCC.
$$

On peut aussi relever uniquement le nombre de faces obtenues. L’univers est alors $\{0,1,2,3\}$. Ce second univers ne précise pas quels lancers ont donné face.

Une pièce est dite équilibrée si pile et face ont la même probabilité, $\dfrac12$. De même, un dé est équilibré si chacune de ses six faces a pour probabilité $\dfrac16$. Des lancers sont indépendants si le résultat de l’un ne change pas les probabilités des résultats des autres. La définition précise de l’indépendance est donnée au chapitre 4. On en utilise ici une conséquence. Lors de lancers indépendants d’une pièce ou d’un dé équilibrés, toutes les suites de résultats ont la même probabilité, autrement dit elles sont équiprobables. Il en va de même pour toute série d’épreuves indépendantes dont les issues sont équiprobables à chaque épreuve.

Pour trois lancers indépendants d’une pièce équilibrée, chacune des huit suites a donc pour probabilité $\dfrac18$. On obtient $1$ fois face avec les trois suites $TCC$, $CTC$, $CCT$, et $2$ fois face avec les trois suites $TTC$, $TCT$, $CTT$. Les valeurs $0$ et $3$ correspondent chacune à une seule suite. Les nombres de faces $0,1,2,3$ ont donc pour probabilités respectives $\dfrac{1}{8}$, $\dfrac{3}{8}$, $\dfrac{3}{8}$ et $\dfrac{1}{8}$.

Dans l’espace $\{0,1,2,3\}$, les quatre résultats ne sont donc pas aussi probables, et leurs probabilités sont obtenues à partir de l’espace des séquences. Le même nombre de séquences donne la loi binomiale du chapitre 5.

::grafico{xmin=-0.6 xmax=3.8 ymin=-0.04 ymax=0.48 nomi="k,p" linee="0,0 0,0.125;1,0 1,0.375;2,0 2,0.375;3,0 3,0.125" punti="0,0.125;1,0.375;2,0.375;3,0.125" etichette="0,0.17,0.125;1,0.42,0.375;2,0.42,0.375;3,0.17,0.125" titolo="Probabilité d’obtenir $k$ fois face en trois lancers. Chacune des valeurs $1$ et $2$ correspond à trois séquences."}
:::

## Axiomes et attribution des probabilités

:::definizione{#assiomi titolo="Axiomes de probabilité"}
Lorsqu’on lance un dé équilibré, chaque face a pour probabilité $\dfrac16$. L’événement « obtenir un nombre pair », qui comprend trois faces, a pour probabilité $\dfrac16+\dfrac16+\dfrac16=\dfrac12$. L’événement certain $\Omega$, qui comprend les six faces, a pour probabilité $1$. Si l’on lance le dé un grand nombre de fois, la fréquence relative des nombres pairs, définie au chapitre 1, se rapproche de $\dfrac12$, conformément à la loi des grands nombres étudiée au chapitre 8.

Sur l’espace d’échantillonnage fini $\Omega$, une **mesure de probabilité** $P$ est une règle qui assigne à chaque événement $A$ un nombre réel $P(A)$, lu « probabilité de $A$ », de telle sorte que les trois propriétés suivantes, appelées axiomes de probabilité, tiennent.

- $P(A)\ge 0$ pour chaque événement $A$.
- $P(\Omega)=1$.
- Si $A_1,\ldots,A_m$ sont des événements incompatibles par paire, alors
  $$
  P\left(\bigcup_{i=1}^{m} A_i\right)=\sum_{i=1}^{m}P(A_i).
  $$

La troisième propriété est l’additivité. Le membre de gauche est la probabilité de l’événement « l’un des $A_i$ se réalise » et celui de droite est la somme de leurs probabilités. Pour le dé, « obtenir un $1$ » et « obtenir un nombre pair » sont incompatibles. Ainsi, l’événement « obtenir un $1$ ou un nombre pair » a pour probabilité $\dfrac16+\dfrac12=\dfrac23$.

Sur un espace infini, comme pour les variables aléatoires continues du chapitre 6, on précise également quels sous-ensembles sont des événements et exige une additivité pour un nombre infini d’événements incompatibles énumérés comme les nombres naturels ; dans ce chapitre, l’espace est toujours fini. Toutes les formules du chapitre, comme la règle de complément et la formule d’inclusion-exclusion, découlent des trois axiomes.
:::

::::teorema{#masse-elementari titolo="Probabilités des issues élémentaires"}
Pour un dé équilibré, la probabilité d’obtenir un nombre pair est la somme des probabilités des faces $2$, $4$ et $6$. Le théorème affirme que sur un espace fini, chaque mesure de probabilité est calculée de cette façon.

Soit $\Omega=\{\omega_1,\ldots,\omega_N\}$ un espace avec des résultats $N\ge 1$. Assigner à chaque résultat $\omega_i$ un nombre $p_i\ge 0$, appelé le poids du résultat, de sorte que la somme des poids à $1$, c’est-à-dire $\sum_{i=1}^N p_i=1$. Alors la règle

$$
P(A)=\sum_{\omega_i\in A}p_i,
$$

qui attribue à chaque événement $A$ la somme des poids de ses résultats, définit une mesure de probabilité sur $\Omega$. Inversement, chaque mesure de probabilité sur cet espace se produit de cette façon, en définissant $p_i=P(\{\omega_i\})$, où $\{\omega_i\}$ est l’événement consistant en un seul résultat $\omega_i$. Pour calculer la probabilité d’un événement, il suffit donc de connaître les probabilités des résultats individuels.

:::dimostrazione
L’idée est de diviser chaque événement en ses résultats. Premièrement, les trois axiomes sont vérifiés pour la règle définie par la somme. Les poids sont non négatifs, donc leurs sommes sont non négatives aussi. L’événement $\Omega$ contient tous les résultats, donc $P(\Omega)=\sum_{i=1}^N p_i=1$. Si les événements $A_1,\ldots,A_m$ sont mutuellement exclusifs, chaque résultat de leur union appartient exactement à l’un d’eux, de sorte que la somme des poids sur la réunion se divise en sommes des poids sur chaque événement.

Inversement, laissez $P$ être une mesure de probabilité. Chaque événement $A$ est l’union des événements $\{\omega_i\}$ formés par ses résultats individuels, et ces événements sont mutuellement exclusifs. Par additivité, $P(A)$ est donc la somme des probabilités $p_i=P(\{\omega_i\})$. Les nombres $p_i$ sont non négatifs par le premier axiome et ont la somme $P(\Omega)=1$ par le second.
:::
::::

:::esempio{titolo="Trois issues de probabilités différentes"}
Une roue a trois secteurs $R,S,T$ avec des probabilités $\dfrac{1}{2}$, $\dfrac{1}{3}$ et $\dfrac{1}{6}$, respectivement. Les poids sont de $1$, parce que $\dfrac36+\dfrac26+\dfrac16=1$. L’événement $A=\{R,T\}$ a une probabilité

$$
P(A)=\frac{1}{2}+\frac{1}{6}=\frac{2}{3}.
$$

L’événement $A$ contient deux des trois résultats, et la valeur $\dfrac23$ coïncide avec la part des résultats uniquement par hasard. L’événement $\{S,T\}$ contient également deux résultats, mais sa probabilité est $\dfrac13+\dfrac16=\dfrac{1}{2}$.
:::

::::teorema{#complementare titolo="Événements contraires et monotonie"}
Avec un dé équilibré, la probabilité de ne pas obtenir $6$ est $1-\dfrac16=\dfrac56$. De plus, « obtenir un $6$ » est inclus dans « obtenir un nombre pair ». On a bien $\dfrac16\le\dfrac12$. Ces deux règles sont valables en général.

Pour chaque événement $A$,

$$
P(A^c)=1-P(A).
$$

Si $A\subseteq B$, alors $P(A)\le P(B)$ ; cette propriété est appelée monotonicity. En particulier, $P(\varnothing)=0$ et $0\le P(A)\le 1$ pour chaque événement $A$.

La règle de l’événement contraire est utile lorsque celui-ci comporte moins d’issues que l’événement cherché, comme « ne jamais obtenir face » par rapport à « obtenir au moins une fois face ».

:::dimostrazione
L’événement $A$ et son complément sont mutuellement exclusifs, et leur réunion est $\Omega$. Par additivité, $P(A)+P(A^c)=P(\Omega)=1$, dont la formule suit.

Si $A\subseteq B$, les événements $A$ et $B\setminus A$ sont mutuellement exclusifs et leur union est $B$. Par additivité, $P(B)=P(A)+P(B\setminus A)$, et $P(B\setminus A)\ge0$ par le premier axiome, donc $P(B)\ge P(A)$.

Enfin, $\varnothing=\Omega^c$, donc $P(\varnothing)=1-P(\Omega)=0$. Chaque événement est contenu dans $\Omega$, donc $P(A)\le P(\Omega)=1$ par monotonicité, tandis que $P(A)\ge0$ par le premier axiome.

::venn{tipo="incluso" nomi="B,A" zone="a" universo=1 ambiente="Ω" titolo="Si $A\subseteq B$, l’événement $B$ est l’union des événements disjoints $A$ et $B\setminus A$. Ce dernier est ombragé."}
:::
::::

:::esempio{titolo="Au moins un résultat favorable"}
On effectue quatre lancers indépendants d’une pièce équilibrée. Chaque lancer a deux issues possibles. Il existe donc $2\cdot2\cdot2\cdot2=2^4=16$ suites équiprobables. La seule suite sans aucun résultat « face » est $(C,C,C,C)$, de probabilité $\dfrac{1}{16}$. L’événement « obtenir au moins une fois face » est son contraire. Sa probabilité est donc

$$
1-\frac{1}{16}=\frac{15}{16}.
$$
:::

:::definizione{#partizione titolo="Partition de l’univers"}
Lors d’un lancer de dé, les trois événements « obtenir $1$ ou $2$ », « obtenir $3$ ou $4$ » et « obtenir $5$ ou $6$ » n’ont aucune issue en commun et couvrent à eux trois les six faces. Quel que soit le résultat, un et un seul de ces trois événements se réalise.

Une **partition** de $\Omega$ est une famille d’événements non vides, à deux paires, mutuellement exclusifs dont l’union est $\Omega$. Chaque résultat appartient donc exactement à un événement dans la famille ; les événements de la partition sont également appelés parties ou cellules. Si les probabilités des parties sont connues, la probabilité d’un événement composé de certaines parties entières est obtenue, par additivité, comme la somme de leurs probabilités.

Les partitions sont utilisées dans le chapitre sur la probabilité conditionnelle pour distinguer les sources possibles du même résultat. Par exemple, si un article défectueux peut provenir de trois machines, les événements « fabriqué par la machine $1$ », « fabriqué par la machine $2$ » et « fabriqué par la machine $3$ » forment une partition.
:::

:::esempio{titolo="Catégories d’issues mutuellement exclusives"}
Un lot peut être accepté, envoyé pour réinspection ou rejeté. Si la procédure attribue exactement un de ces résultats à chaque lot, les trois catégories forment une partition. Si la probabilité de réinspection est $0.12$ et la probabilité de rejet est $0.08$, la probabilité que le lot ne soit pas accepté lors de la première inspection est $0.12+0.08=0.20$. La somme est justifiée par l’additivité, car aucun lot n’est classé dans les deux catégories à la fois. L’acceptation est le complément de « non accepté », donc sa probabilité est $1-0.20=0.80$.

::grafico{assi=0 uguale=1 xmin=-0.3 xmax=10.3 ymin=-1.1 ymax=4.2 poligoni="8,0 9.2,0 9.2,3 8,3;9.2,0 10,0 10,3 9.2,3" linee="0,0 10,0 10,3 0,3 0,0;8,0 8,3;9.2,0 9.2,3" segmenti="8.6,3,8.6,3.45;9.6,0,9.6,-0.45" etichette="2.6,1.5,Accepté 0,80;6.4,3.75,Réexamen 0,12;8.1,-0.8,Refusé 0,08" titolo="Les trois catégories forment une partition de Ω. La partie ombragée est l’événement « non accepté », avec probabilité $0.12+0.08=0.20$."}
:::

:::osservazione
Pour $n$ lancers indépendants d’une pièce équilibrée, il existe $2^n$ suites équiprobables et une seule ne comporte aucun résultat « face ». D’après la règle de l’événement contraire,

$$
P(\text{au moins une fois face})=1-\frac{1}{2^n}.
$$

Le même schéma s’applique aux essais répétés de $n$ avec deux résultats possibles, appelés succès et échec, lorsque chaque essai réussit avec la même probabilité $p$ et que les essais sont indépendants. Le chapitre 4 prouve que, dans ce cas, la probabilité de ne pas réussir est le produit des probabilités de défaillance $n$, c’est-à-dire $(1-p)^n$. En prenant le complément donne donc

$$
P(\text{au moins un succès})=1-(1-p)^n.
$$

Avec trois épreuves et $p=0.2$, par exemple, on obtient $1-0.8^3=1-0.512=0.488$. Pour $p=\dfrac12$, on retrouve la formule de la pièce car $\left(1-\dfrac12\right)^n=\dfrac{1}{2^n}$.
:::

## Réunions d’événements non disjoints

::::teorema{#inclusione-esclusione titolo="Formule d’inclusion–exclusion"}
Lorsqu’on lance un dé équilibré, soit $A=\{2,4,6\}$ l’événement « obtenir un nombre pair » et $B=\{4,5,6\}$ l’événement « obtenir au moins $4$ ». La somme $P(A)+P(B)=\dfrac36+\dfrac36=1$ diffère de $P(A\cup B)=\dfrac46$ car les issues $4$ et $6$, communes aux deux événements, ont été comptées deux fois. En soustrayant une fois leur probabilité, $P(A\cap B)=\dfrac26$, on obtient $1-\dfrac26=\dfrac46$, la valeur correcte.

Pour deux événements $A,B$ sur le même espace échantillon, en général,

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

La formule est également utilisée en sens inverse, lorsque la probabilité de l’union est connue et que la probabilité de l’intersection est requise.

:::dimostrazione
L’idée est de séparer la partie partagée. Les événements $A\setminus B$, $A\cap B$ et $B\setminus A$ sont mutuellement exclusifs. Par additivité,

$$
\begin{aligned}
P(A)&=P(A\setminus B)+P(A\cap B),\\[6pt]
P(B)&=P(B\setminus A)+P(A\cap B),\\[6pt]
P(A\cup B)&=P(A\setminus B)+P(A\cap B)+P(B\setminus A),
\end{aligned}
$$

parce que $A$ est l’union des deux premiers événements, $B$ est l’union des deux derniers, et $A\cup B$ est l’union des trois. En ajoutant les deux premières égalités, $P(A)+P(B)$ contient les probabilités des deux régions extérieures une fois et la probabilité de l’intersection deux fois. Soustraire $P(A\cap B)$ une fois donne donc la troisième ligne, c’est-à-dire $P(A\cup B)$.
:::
::::

:::esempio{titolo="Deux contrôles sur le même composant"}
Un composant est sélectionné dans un lot. La probabilité qu’elle dépasse la limite de masse est $0.08$, la probabilité qu’elle dépasse la limite de diamètre est $0.10$, et la probabilité qu’elle dépasse les deux est $0.03$. Au-delà d’une limite au moins est l’union des deux événements, donc sa probabilité est

$$
0.08+0.10-0.03=0.15.
$$

La probabilité de dépasser exactement une limite est $0.15-0.03=0.12$, puisque l’union comprend également des composants dépassant les deux. La probabilité de rester dans les deux limites est la probabilité du complément de l’union, $1-0.15=0.85$.
:::

:::osservazione
Pour trois événements $A,B,C$ la formule devient

$$
\begin{aligned}
P(A\cup B\cup C)={}&P(A)+P(B)+P(C)\\[6pt]
&-P(A\cap B)-P(A\cap C)-P(B\cap C)\\[6pt]
&+P(A\cap B\cap C).
\end{aligned}
$$

Un résultat commun aux trois événements apparaît dans les trois probabilités individuelles et dans les trois intersections appariées, qui sont soustraites ; avec le terme final, il est compté $3-3+1=1$ temps. Un résultat commun à exactement deux événements apparaît dans deux probabilités individuelles et dans une intersection par paire, donc il est compté $2-1=1$ temps.

La même décomposition s’applique aux comptages. Le nombre d’éléments d’un ensemble fini $A$ est appelé la cardinalité de $A$ et est indiqué par $|A|$. Parmi $40$ étudiants, $18$ suivent des travaux pratiques, $13$ un séminaire et $9$ un cours complémentaire. Les intersections, à savoir les laboratoires et les séminaires, les laboratoires et les cours, ainsi que les séminaires et les cours, comprennent respectivement les étudiants $5$, $4$ et $3$, et les étudiants $2$ participent aux trois activités. Le nombre d’élèves qui suivent au moins une activité est alors $18+13+9-5-4-3+2=30$, et le nombre de participants qui n’y participent pas est $40-30=10$.

::venn{tipo="tre" zone="a,b,c,ab,ac,bc,abc" nomi="L,S,C" elementi="a:11;b:7;c:4;ab:3;ac:2;bc:1;abc:2;u:10" universo=1 ambiente="Ω" titolo="Les régions de la réunion comptent 30 étudiants qui prennent le laboratoire, le séminaire ou le cours. Chaque numéro fait référence à une région séparée et disjointe."}
:::

## Équiprobabilité et choix de l’univers des issues<span id="résultats-tout-aussi-probables-et-choix-de-lespace-déchantillonnage"></span>

:::definizione{#equiprobabilita titolo="Modèle fini avec issues équiprobables"}
Pour un dé équilibré, l’événement « obtenir un nombre pair » comprend trois des six faces. On obtient sa probabilité $\dfrac36$ en comptant les faces.

Les résultats d’un espace fini sont appelés **également probable** si tous ont la même probabilité. Soit $\Omega$ un espace avec des résultats $N\ge 1$ tout aussi probables. Les probabilités des résultats $N$ sont égales et s’élèvent à $1$, de sorte que chaque résultat a une probabilité $\dfrac{1}{N}$. Par le théorème sur les probabilités des résultats élémentaires, $P(A)$ est la somme de termes $|A|$ égal à $\dfrac1N$, où $|A|$ est la cardinalité de $A$, c’est-à-dire le nombre de ses résultats. Cela donne

$$
P(A)=\frac{|A|}{|\Omega|},
$$

c’est-à-dire le nombre de cas favorables divisé par le nombre de cas possibles.

Le numérateur et le dénominateur doivent être calculés dans le même univers, avec les mêmes conventions pour l’ordre et la répétition. Si les issues du lancer de deux dés sont des couples ordonnés, comme $(2,5)$ et $(5,2)$, les issues favorables doivent aussi être comptées comme des couples ordonnés. Le calcul d’une probabilité se ramène donc à deux dénombrements, qui relèvent de la combinatoire.
:::

:::esempio{titolo="Somme des résultats de deux dés"}
On lance deux dés indépendamment. Une issue est un couple ordonné $(i,j)$, avec $i$ sur le premier dé et $j$ sur le second. Les $6\cdot6=36$ couples sont équiprobables. Les six couples $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ donnent une somme de $7$, donc sa probabilité vaut $\dfrac{6}{36}=\dfrac{1}{6}$. Pour une somme de $11$, les couples possibles sont $(5,6)$ et $(6,5)$, donc la probabilité vaut $\dfrac{2}{36}=\dfrac{1}{18}$.
:::

:::attenzione{titolo="Issues regroupées de poids différents"}
Les onze sommes possibles de deux dés équilibrés ne sont pas équiprobables. La somme $2$ correspond à un seul couple, $(1,1)$, alors que la somme $3$ correspond à deux couples, $(1,2)$ et $(2,1)$. Si l’on relève directement les sommes, il faut attribuer à chacune la probabilité totale des couples qui la produisent. Il en va de même si l’on regroupe les couples sans tenir compte de l’ordre. La paire de valeurs distinctes $\{2,5\}$ correspond à deux couples ordonnés, $(2,5)$ et $(5,2)$, alors que le double $2$ correspond au seul couple $(2,2)$.

Soit $S$ la somme des deux dés et $P(S=s)$ la probabilité que cette somme soit égale à $s$. Une grandeur comme $S$, qui prend une valeur numérique pour chaque issue, est une variable aléatoire. On l’étudiera au chapitre 5. Pour $s$ compris entre $2$ et $12$, le nombre de couples ordonnés de somme $s$ vaut $6-|s-7|$. Pour $s=7$, par exemple, il vaut $6-0=6$. Les probabilités des sommes augmentent donc de $\dfrac{1}{36}$ à $\dfrac{6}{36}$ puis diminuent symétriquement.

::grafico{xmin=0.6 xmax=12.8 ymin=-0.4 ymax=7 nomi="s,N" linee="2,0 2,1;3,0 3,2;4,0 4,3;5,0 5,4;6,0 6,5;7,0 7,6;8,0 8,5;9,0 9,4;10,0 10,3;11,0 11,2;12,0 12,1" punti="2,1;3,2;4,3;5,4;6,5;7,6;8,5;9,4;10,3;11,2;12,1" titolo="Nombre $N$ de paires ordonnées avec la somme $s$. La division par $36$ donne $P(S=s)$, qui est $\dfrac{6}{36}=\dfrac{1}{6}$ pour $s=7$ et $\dfrac{1}{36}$ pour $s=2$."}
:::

:::osservazione
On tire une boule dans une urne contenant trois boules rouges et une bleue après les avoir mélangées afin que chacune ait la même probabilité d’être tirée. Un tirage dans lequel chaque objet a la même probabilité d’être choisi est dit **uniforme**. On dit aussi qu’on tire uniformément au hasard.

Il y a deux couleurs possibles, mais les deux couleurs ne sont pas également probables. Étiquetant chaque boule, $R_1$, $R_2$, $R_3$ pour les rouges et $B$ pour le bleu, l’espace échantillon est $\{R_1,R_2,R_3,B\}$ et ses quatre résultats sont également probables. L’événement « une balle rouge est tirée » est $\{R_1,R_2,R_3\}$, donc sa probabilité est $\dfrac{3}{4}$, et la balle bleue a la probabilité $\dfrac14$.

La probabilité est donc égale sur les objets individuels, qui sont indiqués sur les étiquettes même lorsque seule la couleur est observée. Le même dispositif est utilisé pour les permutations avec des objets indistinguables et pour les tirages d’un lot.
:::

## Choix par étapes et permutations

::::teorema{#principio-prodotto titolo="Principe multiplicatif"}
Un résultat est construit par des choix successifs de $k$. Le premier choix peut être fait de manière $a_1$. Quel que soit le premier choix, le second peut être fait de manière $a_2$, et ainsi de suite par le choix $k$-th, qui peut être fait de manière $a_k$. Ensuite, le nombre de résultats complets est

$$
a_1a_2\cdots a_k.
$$

Les options disponibles à une étape peuvent dépendre des choix précédents, à condition que leur *Numéro* reste le même. Les séquences de deux lettres différentes sont formées par les lettres $A$, $B$, $C$. Si la première lettre est $A$, la seconde est $B$ ou $C$ ; si la première est $B$, la seconde est $A$ ou $C$. Les lettres autorisées dans la deuxième position changent, mais il y en a toujours deux, il y a donc des séquences $3\cdot2=6$. Les formules pour les permutations, les sélections ordonnées et les combinaisons découlent du principe de multiplication.

:::dimostrazione
Après le premier choix, il y a des séquences partielles $a_1$, une pour chaque premier choix. Chacun est étendu par le second choix de manière $a_2$, donc après deux choix il y a des séquences partielles $a_1a_2$. Chaque séquence de deux choix est étendue de manière $a_3$, donc après trois choix il y a des séquences $a_1a_2a_3$. Répéter l’argument par le choix $k$ donne le produit indiqué.
:::

Les résultats peuvent être représentés par un arbre de choix. À partir du point de départ, les branches $a_1$ partent, et chaque branche se divise à tour de rôle en branches $a_2$. Chaque niveau de l’arbre correspond à un choix, et chaque point de fin, appelé feuille, correspond à un résultat complet. Avec $a_1=2$ et $a_2=3$, chacune des deux branches de premier niveau se divise en trois, il y a donc des feuilles $2\cdot3=6$.

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=7.4 ymin=0 ymax=6 linee="0,3 3,4.5;0,3 3,1.5;3,4.5 6,5.5;3,4.5 6,4.5;3,4.5 6,3.5;3,1.5 6,2.5;3,1.5 6,1.5;3,1.5 6,0.5" punti="0,3;3,4.5;3,1.5;6,5.5;6,4.5;6,3.5;6,2.5;6,1.5;6,0.5" etichette="3,5,a;3,1,b;6.6,5.5,a1;6.6,4.5,a2;6.6,3.5,a3;6.6,2.5,b1;6.6,1.5,b2;6.6,0.5,b3" titolo="Arbre de choix avec $a_1=2$ et $a_2=3$. Les six feuilles sont les résultats complets."}
::::

:::esempio{titolo="Un code à chiffres distincts"}
Un code se compose de trois chiffres distincts, et le premier doit être non nul. Il existe des choix $9$ pour la première position, les chiffres de $1$ à $9$. Zéro est autorisé dans la deuxième position, mais le chiffre déjà choisi est exclu, il y a donc encore des choix $9$. Pour la troisième position, les deux chiffres déjà utilisés sont exclus, laissant les chiffres $8$. Le total est $9\cdot9\cdot8=648$. Les chiffres disponibles dans la deuxième position changent avec le premier chiffre, mais leur nombre est toujours $9$, donc le principe de multiplication s’applique.
:::

:::definizione{#permutazioni titolo="Permutations d’objets distincts"}
Trois livres $A$, $B$, $C$ peuvent être alignés sur une étagère de six façons :

$$
ABC,\quad ACB,\quad BAC,\quad BCA,\quad CAB,\quad CBA.
$$

Un **permutation** d’objets distincts $n$ est un ordre qui utilise chaque objet exactement une fois. La première position peut être remplie avec n’importe quel objet $n$, la seconde avec l’un des objets $n-1$, et ainsi de suite à travers le dernier objet, qui reçoit l’objet restant. Par le principe de la multiplication, le nombre de permutations est donc

$$
n!=n(n-1)\cdots 2\cdot 1.
$$

La notation $n!$ est « $n$ factorielle » ; pour les trois livres, $3!=3\cdot2\cdot1=6$. Par convention $0!=1$, parce que l’ensemble vide a exactement une commande, celle sans positions. Le factorielle grandit rapidement, par exemple $10!=3\,628\,800$, de sorte que les commandes sont comptées avec la formule.
:::

:::esempio{titolo="Une paire d’objets consécutifs"}
Cinq livres distincts doivent être disposés sur une étagère. Deux volumes de la même série doivent être adjacents. Les deux volumes sont traités comme un seul bloc, de sorte que quatre unités, le bloc et les trois autres livres, sont disposés de manière $4!=24$. Dans le bloc, les deux volumes peuvent être placés en deux commandes, donc le nombre requis d’arrangements est $4!\cdot 2=48$. Le décompte ne répète aucun arrangement, car chaque arrangement valide correspond à un ordre des quatre unités et à un ordre des deux volumes du bloc.
:::

::::teorema{#permutazioni-ripetute titolo="Permutations d’objets indiscernables"}
Les lettres du mot ORO forment les mots $ORO$, $OOR$, $ROO$, c’est-à-dire trois mots. Si les deux Os sont distingués comme $O_1$ et $O_2$, il y a des ordres $3!=6$ ; l’échange de $O_1$ et $O_2$, cependant, donne le même mot, il y a donc des mots $\dfrac{6}{2}=3$.

Supposons que les objets $n$ divisés en groupes $r$ soient disposés. Le groupe $i$ contient des objets non distinguables de $n_i$, c’est-à-dire des objets identiques les uns aux autres, comme les deux Os de ORO, et $n_1+\cdots+n_r=n$. Le nombre de dispositions à distinguer est le suivant :

$$
\frac{n!}{n_1!\cdots n_r!}.
$$

Par exemple, les lettres de MAMMA, trois Mmes et deux As, donnent des mots distincts de $\dfrac{5!}{3!\,2!}=\dfrac{120}{12}=10$.

:::dimostrazione
Attribuer temporairement une étiquette distincte à chaque objet, comme $O_1$ et $O_2$. Les objets deviennent tous distincts, il y a donc des arrangements $n!$. Fixer un arrangement non marqué. Les positions occupées par le groupe $i$ sont déterminées, mais les étiquettes $n_i$ de ce groupe peuvent être placées dans ces positions de façon $n_i!$. Les moyens de placer les étiquettes de différents groupes se combinent par le principe de la multiplication, de sorte que chaque arrangement non étiqueté correspond exactement aux arrangements marqués $n_1!\cdots n_r!$. La division de $n!$ par ce nombre compte donc une fois chaque arrangement non marqué.
:::
::::

## Arrangements et combinaisons

:::definizione{#disposizioni titolo="Arrangements de longueur fixée"}
Les codes à deux chiffres sont formés avec les chiffres $1$, $2$, $3$. Si des chiffres peuvent être répétés, il y a des codes $3\cdot3=9$, à savoir $11,12,13,21,22,23,31,32,33$. Si les deux chiffres doivent être distincts, il y a des codes $3\cdot2=6$, à savoir $12,13,21,23,31,32$.

Un **arrangement** de longueur $k$ est une séquence ordonnée d’éléments $k$ choisis parmi un ensemble d’éléments $n\ge 1$. Si la répétition est autorisée, chaque position a des options $n$ et le nombre de sélections ordonnées est $n^k$. Si les éléments doivent être distincts, $0\le k\le n$ est requis, et le nombre de sélections ordonnées, indiqué par $D_{n,k}$, est

$$
D_{n,k}=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.
$$

Le produit $n(n-1)\cdots(n-k+1)$ a des facteurs $k$, un pour chaque position. Lorsque $k=0$ les deux formules donnent $n^0=1$ et $\dfrac{n!}{n!}=1$, c’est-à-dire la seule séquence vide. Par exemple, l’attribution de trois rôles distincts à trois personnes différentes choisies parmi sept donne des sélections ordonnées par $D_{7,3}=7\cdot6\cdot5=210$, alors qu’il y a des séquences $10^3=1000$ de trois chiffres de $0$ à $9$ avec répétition. Les sélections ordonnées comptent donc les choix dans lesquels deux séquences avec les mêmes éléments dans un ordre différent sont des résultats différents, comme les rôles dans un comité ou les chiffres d’un code.
:::

::::teorema{#combinazioni titolo="Combinaisons sans répétition"}
Une paire sans rôles désignés est choisie parmi quatre personnes $A$, $B$, $C$, $D$. Il y a six paires, à savoir $\{A,B\}$, $\{A,C\}$, $\{A,D\}$, $\{B,C\}$, $\{B,D\}$, $\{C,D\}$. Les séquences ordonnées de deux personnes distinctes, d’autre part, le nombre $D_{4,2}=4\cdot3=12$, parce que chaque paire, par exemple $\{A,B\}$, apparaît deux fois, comme $AB$ et comme $BA$. Donc $\dfrac{12}{2}=6$.

Pour $0\le k\le n$, le nombre de sous-ensembles de taille $k$ d’un ensemble d’éléments $n$ est

$$
\binom{n}{k}=\frac{n!}{k!(n-k)!}.
$$

Le symbole $\binom{n}{k}$ est lu « $n$ choisissez $k$ » et s’appelle **coefficient binomial**. Le coefficient binomial compte les choix d’objets $k$ distincts dans lesquels seuls les objets sont choisis les matières, et non leur ordre. Un comité composé de trois membres sans rôles désignés peut être choisi parmi huit candidats de la façon $\binom{8}{3}=\dfrac{8\cdot7\cdot6}{3\cdot2\cdot1}=56$. Les coefficients binomiaux comptent les échantillons prélevés sur un lot et reviennent dans la loi binomiale du chapitre 5.

:::dimostrazione
Comptez d’abord les séquences ordonnées d’éléments $k$, dont $D_{n,k}$. Chaque sous-ensemble d’éléments $k$ donne des séquences $k!$ qui utilisent tous ses éléments, un pour chaque ordre. Les séquences provenant de différents sous-ensembles sont différentes, de sorte que les séquences $D_{n,k}$ se divisent en groupes disjoints de séquences $k!$, une pour chaque sous-ensemble. Par conséquent, $D_{n,k}=k!\binom{n}{k}$ et diviser $D_{n,k}=\dfrac{n!}{(n-k)!}$ par $k!$ donne la formule.
:::
::::

:::osservazione
Le choix des éléments $k$ spécifie également quels éléments $n-k$ sont exclus, donc $\binom{n}{k}=\binom{n}{n-k}$. Par exemple, $\binom83=\binom85=56$.

Les sous-ensembles peuvent également être comptés séparément selon qu’ils contiennent ou non un élément particulier. Dans le premier cas, les autres éléments $k-1$ sont choisis parmi les autres $n-1$. Dans le second cas, tous les éléments $k$ sont choisis parmi les autres $n-1$. Les deux cas sont mutuellement exclusifs et couvrent tous les sous-ensembles, donc pour $1\le k<n$,

$$
\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}.
$$

Cette identité s’appelle la règle de Pascal. Avec $n=6$ et $k=2$, les paires contenant l’élément spécifié numéro $\binom51=5$ et celles excluant son numéro $\binom52=10$. Cela donne $5+10=15=\binom62$.
:::

:::esempio{titolo="Positions d’un symbole dans une séquence"}
Une chaîne de sept symboles contient exactement trois As et quatre B. Il suffit de choisir les trois postes occupés par les As, puisque chaque poste restant détient un B. Les positions de l’As forment un sous-ensemble de trois des sept positions, il y a donc des chaînes $\binom{7}{3}=35$. Les chaînes sont ordonnées, mais l’ensemble des positions de l’As est compté sans égard à l’ordre. Le même nombre est obtenu avec la formule pour les permutations avec des objets indistinguables, divisant les permutations $7!$ marquées par $3!\,4!$, parce que $\dfrac{5040}{6\cdot24}=35$.
:::

## Dénombrer sous contraintes

:::osservazione
Lorsque le nombre de possibilités à une étape dépend des choix précédents, le principe de multiplication ne s’applique pas directement. Le jeu à compter est ensuite divisé en cas d’exclusivités mutuelles qui couvrent toutes les configurations requises ; chaque cas est compté avec le principe de multiplication ou avec des combinaisons, et les résultats sont ajoutés.

Par exemple, un comité de trois personnes avec au moins deux techniciens est choisi parmi quatre techniciens et trois administrateurs. Il y a des comités $\binom42\binom31=18$ avec exactement deux techniciens et $\binom43=4$ avec trois techniciens, donc le total est $18+4=22$.

Si le nombre de cas exclus est plus rapide, ils sont soustraits du total sans restriction. Il existe des comités sans restriction $\binom73=35$ ; ceux qui ont moins de deux techniciens sont $\binom33=1$, sans techniciens, et $\binom41\binom32=12$, avec un seul technicien. Encore $35-1-12=22$.
:::

:::esempio{titolo="Un dernier chiffre pair et un premier chiffre non nul"}
Des nombres à trois chiffres avec des chiffres distincts sont formés à partir de $0,1,2,3,4$. Un nombre est pair si son dernier chiffre est $0$, $2$ ou $4$. Si le dernier chiffre est $0$, le premier a des choix $4$, les chiffres de $1$ à $4$, et le second a $3$. Si le dernier chiffre est $2$ ou $4$, le premier ne peut être qu’un des trois autres chiffres non nul, et le second a des choix $3$, car les deux chiffres déjà utilisés sont exclus mais zéro peut être utilisé. Les deux cas sont disjoints, donc le total est

$$
4\cdot3+2\cdot3\cdot3=12+18=30.
$$

Il faut distinguer zéro des autres chiffres pairs, car le dernier chiffre modifie le nombre de choix possibles pour le premier.

::grafico{assi=0 xmin=0 xmax=10.5 ymin=0.4 ymax=5.8 linee="2.4,3 3.6,4.4 6.9,4.4;2.4,3 3.6,1.6 6.9,1.6" etichette="0.15,3,Chiffre final;3.85,4.75,Dernier chiffre 0;3.85,1.95,Dernier chiffre 2 ou 4;7.2,4.3,4 × 3 = 12;7.2,1.5,2 × 3 × 3 = 18" titolo="Les 12 chiffres se terminant en 0 sont ajoutés à la 18 se terminant en 2 ou 4."}
:::

:::esempio{titolo="Un comité représentant deux professions"}
Quatre personnes sont choisies parmi cinq techniciens et quatre administrateurs, dont au moins un membre de chaque profession. Il y a des sélections libres de $\binom{9}{4}=126$. $\binom{5}{4}=5$ ne contient que des techniciens et $\binom{4}{4}=1$ ne contient que des administrateurs. Les deux cas exclus sont mutuellement exclusifs, de sorte que le nombre requis est $126-5-1=120$.

Le même total est obtenu en comptant les compositions avec un, deux ou trois techniciens, chaque fois aussi en choisissant les administrateurs qui complètent le comité. Cela donne $\binom51\binom43+\binom52\binom42+\binom53\binom41=20+60+40=120$.
:::

## Échantillonnage sans remise

::::teorema{#estrazioni titolo="Échantillons équiprobables sans remise"}
Les objets sont tirés un à la fois d’une population finie, par exemple des objets d’un lot. Un tirage est **sans remise** si l’objet tiré n’est pas remis dans la population, il ne peut donc pas être tiré une seconde fois. C’est avec remise si l’objet est remis avant le prochain tirage. Dans ce théorème, chaque tirage est uniforme, c’est-à-dire que chacun des objets encore présents a la même probabilité d’être dessiné.

Parmi $N$ objets distincts, $R$ possèdent une caractéristique donnée et $N-R$ ne la possèdent pas. On tire $n$ objets sans remise, avec $0\le n\le N$. Soit $K$ le nombre d’objets tirés présentant cette caractéristique et $P(K=k)$ la probabilité qu’ils soient exactement $k$. Pour tout entier $k$ compris entre $\max(0,n-N+R)$ et $\min(n,R)$, on a

$$
P(K=k)=\frac{\binom{R}{k}\binom{N-R}{n-k}}{\binom{N}{n}}.
$$

Les deux limites de $k$ sont lues comme suit. La borne supérieure indique que $k$ n’excède ni le nombre d’objets tirés $n$ ni le nombre d’objets avec la propriété $R$. La borne inférieure indique que les objets sans la propriété, $n-k$, ne dépassent pas la $N-R$ disponible, donc $k\ge n-(N-R)$. Par exemple, si cinq objets sont tirés de dix, sept avec la propriété et trois sans, au plus trois objets ne disposent pas de la propriété, donc $k$ va de $5-3=2$ à $5$. Pour les valeurs de $k$ en dehors de cet intervalle, l’événement est impossible.

Les probabilités $P(K=k)$, comme $k$ varie, forment la distribution hypergéométrique, étudiée parmi les distributions discrètes du chapitre 5.

:::dimostrazione
Toutes les suites ordonnées de $n$ objets distincts ont la même probabilité d’être tirées car à chaque étape, les objets restants sont équiprobables. Cette probabilité commune vaut $\dfrac{1}{N(N-1)\cdots(N-n+1)}$. Le calcul explicite utilise la règle du produit du chapitre 4. Chaque sous-ensemble de $n$ objets apparaît dans $n!$ suites, une par ordre de tirage. Les sous-ensembles sont donc eux aussi équiprobables.

Les échantillons possibles, c’est-à-dire les sous-ensembles d’objets $n$, numéro $\binom{N}{n}$. Un échantillon favorable est formé en choisissant des objets $k$ de la propriété $R$ de manière $\binom Rk$, et des objets $n-k$ de la propriété $N-R$ sans elle, de manière $\binom{N-R}{n-k}$. Les deux choix se combinent par le principe de multiplication, de sorte que le nombre d’échantillons favorables est le produit des deux coefficients binomiaux. Dans le modèle tout aussi probable, la probabilité est le rapport entre les échantillons favorables et les échantillons possibles.
:::
::::

:::esempio{titolo="Trois articles d’un lot"}
Un lot contient huit pièces numérotées et donc distinctes, dont trois sont défectueuses. On tire uniformément trois pièces sans remise. Pour obtenir une seule pièce défectueuse, il faut en choisir une parmi les trois défectueuses et deux parmi les cinq intactes, donc

$$
P(K=1)=\frac{\binom{3}{1}\binom{5}{2}}{\binom{8}{3}}
=\frac{3\cdot10}{56}=\frac{30}{56}=\frac{15}{28}.
$$

Pour au moins un élément défectueux, il suffit d’exclure les échantillons constitués entièrement d’éléments non défectueux, dont $\binom53=10$. Selon la règle de complément, la probabilité est $1-\dfrac{\binom{5}{3}}{\binom{8}{3}}=1-\dfrac{10}{56}=\dfrac{46}{56}=\dfrac{23}{28}$. Les deux événements présentent des probabilités différentes, car le deuxième comprend également des échantillons comportant deux ou trois éléments défectueux.

Selon la même formule, le nombre d’échantillons contenant des articles défectueux $k=0,1,2,3$ est $\binom{5}{3}=10$, $30$, $\binom{3}{2}\binom{5}{1}=15$ et $\binom{3}{3}=1$. Leur somme est de $56$, car chaque échantillon compte exactement un nombre d’articles défectueux.

::grafico{xmin=-0.7 xmax=3.9 ymin=-0.9 ymax=35 nomi="k,N" linee="0,0 0,10;1,0 1,30;2,0 2,15;3,0 3,1" punti="0,10;1,30,pieno;2,15;3,1" etichette="0.3,11.5,10;1.3,31.5,30;2.3,16.5,15;3.3,2.5,1" titolo="Nombre $N$ d’échantillons contenant des éléments défectueux de $k$ sur des échantillons possibles de $\binom{8}{3}=56$. La valeur $k=1$ donne $P(K=1)=\dfrac{30}{56}=\dfrac{15}{28}$."}
:::

:::attenzione{titolo="Avec et sans remise"}
Une urne contient deux boules rouges et deux boules bleues, et deux boules sont tirées uniformément. Sans remise, il y a des échantillons de deux boules $\binom{4}{2}=6$ et un seul contient les deux boules bleues. La probabilité de deux boules bleues, c’est-à-dire de pas de boules rouges, est donc $\dfrac{1}{6}$.

Avec remise, on distingue les boules en les nommant $R_1$, $R_2$, $B_1$, $B_2$. Il existe $4\cdot4=16$ suites ordonnées de deux tirages. Les tirages sont indépendants et les quatre boules sont équiprobables à chaque tirage. Les $16$ suites sont donc équiprobables. Parmi elles, $2\cdot2=4$ donnent deux bleues, donc la probabilité de tirer deux bleues vaut $\dfrac{4}{16}=\dfrac14=\left(\dfrac{1}{2}\right)^2$.

Les deux probabilités diffèrent parce que, sans remise, le premier tirage modifie la composition de l’urne. Après une balle bleue, il reste une boule bleue et deux boules rouges, et la seconde boule bleue a une probabilité $\dfrac13$ au lieu de $\dfrac12$. Le chapitre sur les études de probabilité conditionnelle le calcul des séquences de dessins dans lesquels la probabilité d’un résultat change selon les résultats antérieurs.
:::
