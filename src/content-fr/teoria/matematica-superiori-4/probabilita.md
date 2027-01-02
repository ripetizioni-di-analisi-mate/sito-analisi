---
titolo: "Probabilités et probabilités conditionnelles"
sommario: "Décrire une expérience aléatoire et ses événements. Comparer les conceptions classique, fréquentiste, subjective et axiomatique des probabilités. Appliquer les règles d’addition et de multiplication, le conditionnement, l’indépendance, la formule des probabilités totales et le théorème de Bayes aux tirages et aux épreuves répétées."
---

## Expériences aléatoires et événements<span id="expériences-et-événements-aléatoires"></span>

:::definizione{#esperimento-aleatorio titolo="Expériences aléatoires et univers des possibles"}
Une **expérience aléatoire** est une expérience dont on connaît toutes les issues possibles sans pouvoir prévoir avec certitude laquelle se réalisera. Lancer un dé, tirer une carte d’un jeu ou lancer une pièce sont des expériences aléatoires. Chaque résultat possible est une **issue**.

L’ensemble de toutes les issues s’appelle l’**univers** et se note $\Omega$. Lorsqu’on lance un dé, l’univers est
$$
\Omega = \{ 1, 2, 3, 4, 5, 6 \} .
$$
Lorsqu’on lance deux pièces, les issues sont des couples ordonnés. On a donc $\Omega = \{ TT, TC, CT, CC \}$, où $T$ désigne « face » et $C$ « pile ». L’univers est le point de départ de tout calcul, puisque l’on attribue des probabilités à ses éléments.
:::

:::esempio{titolo="Univers des possibles pour le lancer de deux dés"}
Lancer un dé rouge et un dé bleu. Chaque issue est un couple ordonné $(a, b)$, où $a$ est le résultat du dé rouge et $b$ celui du dé bleu. Il y a $6$ choix pour le premier nombre et $6$ pour le second. L’univers contient donc $6 \cdot 6 = 36$ éléments. Les couples $(1, 2)$ et $(2, 1)$ sont des issues distinctes car le $2$ apparaît sur le dé bleu dans le premier cas et sur le dé rouge dans le second.

::grafico{punti="1,1;1,2;1,3;1,4;1,5;1,6;2,1;2,2;2,3;2,4;2,5;2,6;3,1;3,2;3,3;3,4;3,5;3,6;4,1;4,2;4,3;4,4;4,5;4,6;5,1;5,2;5,3;5,4;5,5;5,6;6,1;6,2;6,3;6,4;6,5;6,6" f="7-x" xmin=0 xmax=7 ymin=0 ymax=7 uguale=1 nomi="a,b" titolo="Les $36$ issues du lancer de deux dés, représentées par les points $(a, b)$ du plan. Les $6$ points de la droite $a + b = 7$ correspondent aux issues de somme $7$."}

:::

:::definizione{#eventi titolo="Événements"}
Un **événement** est un sous-ensemble de l’univers. Il se réalise lorsque l’issue de l’expérience appartient à ce sous-ensemble. Lors d’un lancer de dé, l’événement « obtenir un nombre pair » est $A = \{ 2, 4, 6 \}$ et se réalise si l’on obtient $2$, $4$ ou $6$.

- Un événement composé d’un seul résultat est appelé un **événement élémentaire**, par exemple $\{ 5 \}$.
- L’espace d’échantillonnage $\Omega$ est le **certains événements**, car il se produit toujours.
- L’ensemble vide $\varnothing$ est l’**événement impossible** car il ne se réalise jamais. Avec un dé, « obtenir $7$ » en est un exemple.

En représentant les événements par des ensembles, on peut décrire des événements composés à l’aide des opérations ensemblistes, par exemple « le nombre obtenu est pair *ou* supérieur à $4$ ».
:::

## Opérations sur les événements

:::definizione{#operazioni-eventi titolo="Réunion, intersection et complémentaire"}
Soient $A$ et $B$ soient deux événements dans le même espace d’échantillonnage $\Omega$.

- L’**Union européenne** $A \cup B$ est l’événement qui se produit *au moins un* des deux événements. Il correspond au mot « ou ».
- L’**intersection** $A \cap B$ est l’événement qui se produit les *deux* événements. Il correspond au mot « et ».
- Le **complément** de $A$, indiqué par $\overline{A}$, est l’ensemble de résultats de $\Omega$ qui n’appartiennent pas à $A$. Il se produit exactement quand $A$ ne se produit pas.

Lors d’un lancer de dé, soit $A = \{ 2, 4, 6 \}$ l’événement « obtenir un nombre pair » et $B = \{ 5, 6 \}$ l’événement « obtenir un nombre supérieur à $4$ ».
$$
A \cup B = \{ 2, 4, 5, 6 \} ,
\qquad
A \cap B = \{ 6 \} ,
\qquad
\overline{A} = \{ 1, 3, 5 \} .
$$

::venn{zone="a,ab,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="Le $A \cup B$ est la région ombrée et contient les résultats qui appartiennent à au moins un des deux événements, à savoir $2$, $4$, $5$ et $6$"}

:::

:::esempio{titolo="Intersection et complément dans un diagramme de Venn"}
Pour les mêmes événements $A = \{ 2, 4, 6 \}$ et $B = \{ 5, 6 \}$, l’intersection est la région commune aux deux cercles et contient le seul résultat $6$. Le complément de $A$ est tout en dehors du cercle pour $A$, donc il contient $1$, $3$ et $5$.

::venn{zone="ab" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="L’intersection $A \cap B = \{ 6 \}$ est la région commune aux deux événements"}

::venn{zone="b,u" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="Le complément $\overline{A} = \{ 1, 3, 5 \}$ est la partie de $\Omega$ à l’extérieur de $A$"}

Un événement et son complément n’ont pas de résultats communs et forment ensemble l’ensemble de l’espace échantillonné. Par conséquent
$$
A \cap \overline{A} = \varnothing ,
\qquad
A \cup \overline{A} = \Omega .
$$
:::

:::definizione{#eventi-incompatibili titolo="Événements incompatibles"}
Deux événements $A$ et $B$ sont **mutuellement exclusifs** s’ils ne peuvent pas se produire ensemble, c’est-à-dire si
$$
A \cap B = \varnothing .
$$
Dans le cas contraire, les événements peuvent se réaliser ensemble. Lors d’un lancer de dé, les événements $A = \{ 1, 2 \}$, « obtenir un nombre inférieur à $3$ », et $B = \{ 5, 6 \}$, « obtenir un nombre supérieur à $4$ », sont incompatibles. En revanche, « obtenir un nombre pair » et « obtenir un multiple de $3$ » peuvent se réaliser ensemble car ils ont l’issue $6$ en commun. Un événement et son contraire sont toujours incompatibles. Comme le montre la règle d’addition, la probabilité de la réunion de deux événements incompatibles est la somme de leurs probabilités.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:1,2;b:5,6;u:3,4" titolo="Les événements $A = \{ 1, 2 \}$ et $B = \{ 5, 6 \}$ sont mutuellement exclusifs, puisque les deux ensembles n’ont pas de résultats en commun"}

:::

## Définitions de la probabilité

:::definizione{#probabilita-classica titolo="Définition classique"}
La probabilité d’un événement est un nombre compris entre $0$ et $1$ qui mesure ses chances de se réaliser. La première définition s’applique lorsque l’univers est fini et les issues **équiprobables**, c’est-à-dire de même probabilité, comme les faces d’un dé équilibré. Dans ce cas, la probabilité d’un événement $E$ est le rapport entre le nombre de cas favorables et le nombre de cas possibles.
$$
P(E) = \frac{\text{nombre de résultats favorables à } E}{\text{Nombre de résultats possibles}} .
$$
Lorsqu’on lance un dé équilibré, l’événement « obtenir un nombre pair » comporte $3$ cas favorables sur $6$, donc $P(\text{pair}) = \dfrac{3}{6} = \dfrac{1}{2}$. Avec deux dés, on obtient la somme $7$ pour les $6$ couples $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ et $(6, 1)$, donc $P(\text{somme } 7) = \dfrac{6}{36} = \dfrac{1}{6}$.

La définition implique que $0 \leq P(E) \leq 1$, puisque le nombre de résultats favorables ne peut pas dépasser le nombre total de résultats possibles. L’événement impossible a probabilité $0$ et l’événement donné a probabilité $1$.
:::

:::attenzione
La définition classique ne s’applique qu’aux issues équiprobables. Lorsqu’on lance deux dés, les sommes possibles sont les onze nombres de $2$ à $12$, mais la probabilité d’obtenir une somme de $2$ est différente de $\dfrac{1}{11}$. En effet, la somme $2$ ne s’obtient qu’avec le couple $(1, 1)$, donc $P(\text{somme } 2) = \dfrac{1}{36}$, *tandis que* la somme $7$ a pour probabilité $\dfrac{6}{36}$. Les issues équiprobables sont les $36$ couples ordonnés. Ce sont donc eux qu’il faut dénombrer.
:::

:::definizione{#probabilita-frequentista titolo="Définition fréquentiste"}
Beaucoup d’expériences ont des issues qui ne sont pas équiprobables. Par exemple, une punaise lancée sur une table peut retomber la pointe en haut ou sur le côté. Rien ne permet de supposer que ces deux issues ont la même probabilité. On répète alors l’expérience un grand nombre de fois dans les mêmes conditions. Si, au cours de $n$ essais, l’événement $E$ se réalise $k$ fois, la **fréquence relative** de $E$ est
$$
f(E) = \frac{k}{n} .
$$
La **loi empirique des grands nombres** indique que, lorsque $n$ est grand, la fréquence relative prend des valeurs proches de la probabilité de l’événement. L’approximation s’améliore généralement lorsque $n$ augmente. La **définition fréquentiste** estime la probabilité de $E$ par la fréquence relative mesurée sur un grand nombre d’essais. Par exemple, si l’on lance une punaise $500$ fois et qu’elle retombe $310$ fois la pointe en haut, l’estimation est
$$
P(\text{pointe en haut}) \approx \frac{310}{500} = 0.62 .
$$
Cette définition est utilisée pour les événements répétables, comme l’estimation du pourcentage d’articles défectueux produits par une machine.
:::

:::definizione{#probabilita-soggettiva titolo="Définition subjective"}
Certains événements ne peuvent pas être répétés, comme une équipe gagnant un match particulier. La **définition subjective** utilise un pari pour mesurer le degré de croyance d’une personne à l’égard d’un événement. La probabilité de $E$ est le rapport entre le montant $S$ que la personne est prête à payer et le montant $V$ qu’elle reçoit si l’événement se produit :
$$
P(E) = \frac{S}{V} .
$$
Le pari doit être **cohérente**, ce qui signifie que la personne doit également être disposée à prendre l’autre côté du pari, recevoir $S$ et payer $V$. Si Luca est prêt à payer $3$ euros pour recevoir $5$ euros si son équipe gagne, sa probabilité pour une victoire est $\dfrac{3}{5}$.
:::

## L’approche axiomatique

:::definizione{#assiomi-probabilita titolo="Axiomes de probabilité"}
Les trois définitions précédentes partagent certaines propriétés. Le **approche axiomatique** commence par ces propriétés et appelle toute fonction leur satisfaisant une mesure de probabilité. Soit $\Omega$ un espace d’échantillonnage fini. Une **mesure de probabilité** est une fonction $P$ qui attribue à chaque événement $E$ un nombre réel $P(E)$ tel que les trois axiomes suivants tiennent.

1. $P(E) \geq 0$ pour chaque événement $E$.
2. $P(\Omega) = 1$.
3. Si $A$ et $B$ sont mutuellement exclusifs, alors $P(A \cup B) = P(A) + P(B)$.

Pour un espace fini, il suffit d’attribuer un nombre non négatif à chaque résultat de sorte que tous les nombres se additionnent à $1$. La probabilité d’un événement est alors la somme des probabilités de ses résultats. La définition classique est le cas où tous les résultats ont la même probabilité $\dfrac{1}{n}$, où $n$ est le nombre de résultats.
:::

:::esempio{titolo="Un dé truqué"}
Un dé est truqué de sorte que la face $6$ apparaisse avec la probabilité $\dfrac{1}{4}$, tandis que les cinq autres faces sont équiprobables. D’après le deuxième axiome, la somme des probabilités des six faces vaut $1$. Les cinq faces de $1$ à $5$ ont donc pour probabilité totale $1 - \dfrac{1}{4} = \dfrac{3}{4}$ et chacune a pour probabilité
$$
\frac{3}{4} \cdot \frac{1}{5} = \frac{3}{20} .
$$
La probabilité d’obtenir un nombre pair est la somme des probabilités des faces $2$, $4$ et $6$.
$$
P(\text{pair}) = \frac{3}{20} + \frac{3}{20} + \frac{1}{4} = \frac{3 + 3 + 5}{20} = \frac{11}{20} .
$$
La définition classique ne s’applique pas ici, car les résultats ne sont pas tout aussi probables, alors que les axiomes nous permettent de calculer la probabilité de chaque événement.
:::

::::teorema{#evento-contrario titolo="Probabilité de l’événement contraire"}
Pour chaque événement $E$,
$$
P\left( \overline{E} \right) = 1 - P(E) .
$$
Cette règle est utile lorsque les issues de l’événement contraire sont plus faciles à dénombrer. Par exemple, quand on lance trois pièces, l’événement « obtenir au moins une fois face » comporte sept issues. Son contraire, « obtenir trois fois pile », contient uniquement $CCC$. Il y a $2^3 = 8$ issues équiprobables, donc
$$
P(\text{au moins une fois face}) = 1 - P(CCC) = 1 - \frac{1}{8} = \frac{7}{8} .
$$

:::dimostrazione
Exprimer le certain événement comme l’union de deux événements incompatibles. Les événements $E$ et $\overline{E}$ sont mutuellement exclusifs, et leur réunion est $\Omega$. Par le troisième axiome nous avons donc $P(\Omega) = P(E) + P\left( \overline{E} \right)$. Par le second axiome $P(\Omega) = 1$, donc
$$
P(E) + P\left( \overline{E} \right) = 1 ,
$$
qui donne le résultat indiqué.
:::
::::

::::teorema{#proprieta-probabilita titolo="Conséquences des axiomes"}
Pour chaque mesure de probabilité $P$, les propriétés suivantes sont maintenues.

- $P(\varnothing) = 0$.
- Si $A \subseteq B$, alors $P(A) \leq P(B)$.
- $0 \leq P(E) \leq 1$ pour chaque événement $E$.

La deuxième propriété indique que si un événement en contient un autre, sa probabilité est au moins égale à celle de ce dernier. Par exemple, lors d’un lancer de dé, « obtenir $6$ » est inclus dans « obtenir un nombre pair ». On a bien $\dfrac{1}{6} \leq \dfrac{1}{2}$.

:::dimostrazione
Le ensemble vide est le complément de l’événement, donc par la règle de complément $P(\varnothing) = 1 - P(\Omega) = 1 - 1 = 0$.

Supposons que $A \subseteq B$. L’événement $B$ est l’union de $A$ et $B \cap \overline{A}$, les résultats de $B$ qui ne sont pas dans $A$. Les deux événements sont mutuellement exclusifs, donc par le troisième axiome
$$
P(B) = P(A) + P\left( B \cap \overline{A} \right) .
$$
Le second terme est plus ou plus grand que $0$ par le premier axiome, donc $P(B) \geq P(A)$.

Enfin, chaque événement $E$ est contenu dans $\Omega$. La propriété vient de prouver donne $P(E) \leq P(\Omega) = 1$, et $P(E) \geq 0$ par le premier axiome.
:::
::::

## Règle d’addition

:::teorema{#somma-incompatibili titolo="Addition des probabilités d’événements incompatibles"}
Si $E_1, E_2, \ldots, E_n$ sont des événements incompatibles, ce qui signifie que personne n’a de résultat en commun, alors
$$
P(E_1 \cup E_2 \cup \ldots \cup E_n) = P(E_1) + P(E_2) + \ldots + P(E_n) .
$$
Pour $n = 2$, c’est le troisième axiome. Pour $n$ événements, on applique plusieurs fois cet axiome en ajoutant un événement à la fois. La règle est utile lorsqu’un événement se décompose en cas incompatibles deux à deux. Par exemple, lorsqu’on lance deux dés, leur somme est inférieure à $5$ si elle vaut $2$, $3$ ou $4$. Ces trois cas sont incompatibles et correspondent respectivement à $1$, $2$ et $3$ couples favorables, donc
$$
P(\text{somme} < 5) = \frac{1}{36} + \frac{2}{36} + \frac{3}{36} = \frac{6}{36} = \frac{1}{6} .
$$
:::

::::teorema{#teorema-somma titolo="Règle d’addition pour deux événements"}
Pour deux événements $A$ et $B$,
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
Dans la somme $P(A) + P(B)$, les résultats de l’intersection sont comptés deux fois, une fois dans $A$ et une fois dans $B$, et la formule les soustrait une fois. Si $A$ et $B$ sont mutuellement exclusifs, $P(A \cap B) = 0$ et la règle d’ajout pour les événements incompatibles est récupérée.

::venn{zone="a,ab,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:A ∩ B̅;ab:A ∩ B;b:A̅ ∩ B" titolo="La réunion $A \cup B$ se compose de trois parties mutuellement exclusives : les résultats en $A$ seulement, les résultats partagés et les résultats en $B$ seulement"}

:::dimostrazione
Diviser l’union en trois parties mutuellement exclusives, comme dans le diagramme de Venn. On a
$$
A \cup B = \left( A \cap \overline{B} \right) \cup (A \cap B) \cup \left( \overline{A} \cap B \right) ,
$$
et les trois parties sont mutuellement exclusives. Par la règle d’ajout pour les événements incompatibles,
$$
P(A \cup B) = P\left( A \cap \overline{B} \right) + P(A \cap B) + P\left( \overline{A} \cap B \right) .
$$
L’événement $A$ est l’union des deux parties mutuellement exclusives $A \cap \overline{B}$ et $A \cap B$, donc $P\left( A \cap \overline{B} \right) = P(A) - P(A \cap B)$. De même, $P\left( \overline{A} \cap B \right) = P(B) - P(A \cap B)$. La substitution des deux expressions donne
$$
\begin{aligned}
P(A \cup B) &= P(A) - P(A \cap B) + P(A \cap B) + P(B) - P(A \cap B) \\[6pt]
&= P(A) + P(B) - P(A \cap B) .
\end{aligned}
$$
:::
::::

:::esempio{titolo="Un roi ou une carte de la couleur des deniers"}
On tire une carte dans un jeu napolitain de $40$ cartes, réparties en quatre enseignes (coupes, deniers, bâtons et épées) de $10$ cartes chacune. Soit $A$ l’événement « tirer un roi » et $B$ l’événement « tirer une carte de deniers ». Il y a $4$ rois et $10$ cartes de deniers. Le roi de deniers appartient aux deux événements. D’après la règle d’addition,
$$
P(A \cup B) = \frac{4}{40} + \frac{10}{40} - \frac{1}{40} = \frac{13}{40} .
$$
Un dénombrement direct donne le même résultat. Les cartes favorables sont les $3$ rois des autres enseignes, le roi de deniers et les $9$ autres cartes de deniers, soit $13$ cartes.

::venn{zone="a,ab,b" nomi="re,denari" elementi="a:3;ab:1;b:9" titolo="Dans le jeu de $40$ cartes, il y a $3$ rois des autres enseignes, le roi de deniers et $9$ autres cartes de deniers. La réunion compte donc $13$ cartes."}

:::

:::osservazione{#somma-tre-eventi titolo="La règle d’addition pour trois événements"}
Pour trois événements $A$, $B$ et $C$, l’argument est similaire. Ajouter les trois probabilités, soustraire les probabilités des trois intersections par paires et ajouter la probabilité de l’intersection des trois événements, qui autrement passeraient inaperçus :
$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C) .
$$
Choisir un nombre au hasard de $1$ à $30$ et déterminer la probabilité qu’il soit divisible par $2$, $3$ ou $5$. Le nombre de multiples de $2$ est $15$, le nombre de multiples de $3$ est $10$, et le nombre de multiples de $5$ est $6$. Les multiples communs pour les paires de diviseurs sont les multiples de $6$, $10$ et $15$, donnant respectivement $5$, $3$ et $2$. Le nombre de multiples de $30$ est $1$. Par conséquent
$$
P = \frac{15 + 10 + 6 - 5 - 3 - 2 + 1}{30} = \frac{22}{30} = \frac{11}{15} .
$$

::venn{tipo="tre" zone="a,b,c,ab,ac,bc,abc" nomi="mult. de 2,mult. de 3,mult. de 5" elementi="a:8;b:4;c:2;ab:4;ac:2;bc:1;abc:1" titolo="Nombres de $1$ à $30$ divisibles par $2$, $3$ ou $5$. Chaque région indique le nombre d’éléments qu’elle contient, et la somme dans les sept régions ombragées est $22$"}

:::

## Probabilité conditionnelle et règle de multiplication

:::definizione{#probabilita-condizionata titolo="Probabilité conditionnelle"}
On dispose souvent d’informations partielles sur le résultat d’une expérience. Si l’on sait que le résultat d’un lancer de dé est pair, les issues possibles se limitent à $2$, $4$ et $6$. La probabilité d’un événement $A$ sachant que l’événement $B$ s’est réalisé s’appelle la **probabilité conditionnelle** de $A$ sachant $B$. Elle se note $P(A \mid B)$ et, si $P(B) > 0$, se définit par
$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} .
$$
L’événement $B$ devient le nouvel univers et seule compte la partie de $A$ incluse dans $B$. Soit $A = \{ 4, 5, 6 \}$ l’événement « obtenir un nombre supérieur à $3$ » et $B = \{ 2, 4, 6 \}$ l’événement « obtenir un nombre pair ». On a donc $A \cap B = \{ 4, 6 \}$,
$$
P(A \mid B) = \frac{\frac{2}{6}}{\frac{3}{6}} = \frac{2}{3} .
$$
Sans cette information, la probabilité de $A$ est $\dfrac{1}{2}$. Sachant que le nombre est pair, la probabilité de $A$ vaut $\dfrac{2}{3}$.

::venn{zone="ab" nomi="A,B" universo=1 ambiente="Ω" elementi="a:5;ab:4,6;b:2;u:1,3" titolo="Étant donné que $B$ est arrivé, les résultats possibles sont les résultats $3$ de $B$. Les résultats favorables à $A$ sont le $2$ dans l’intersection, donc $P(A \mid B) = \dfrac{2}{3}$"}

:::

:::osservazione{#condizionata-equiprobabili titolo="Probabilité conditionnelle avec des résultats tout aussi probables"}
Lorsque les résultats sont également probables, la formule de probabilité conditionnelle peut être exprimée en termes de dénombrements. La division du numérateur et du dénominateur par le nombre de résultats dans $\Omega$ donne
$$
P(A \mid B) = \frac{\text{nombre de résultats obtenus dans } A \cap B}{\text{nombre de résultats obtenus dans } B} .
$$
Une classe d’étudiants de $30$ a des filles de $16$ et des garçons de $14$. Parmi eux, les filles $6$ et les garçons $4$ portent des lunettes. Sélectionnez un élève au hasard. Étant donné que l’étudiante est une fille, la probabilité qu’elle porte des lunettes est de $\dfrac{6}{16} = \dfrac{3}{8}$, car il y a des filles de $16$ et $6$ d’entre elles portent des lunettes.

| | Verres | Pas de lunettes | Total général |
| --- | --- | --- | --- |
| Filles | $6$ | $10$ | $16$ |
| Garçons | $4$ | $10$ | $14$ |
| Total général | $10$ | $20$ | $30$ |
:::

:::attenzione
En général, $P(A \mid B)$ diffère de $P(B \mid A)$. Dans la classe précédente, laissez $A$ être l’événement « l’étudiant porte des lunettes » et $B$ l’événement « l’étudiant est une fille ».
$$
P(A \mid B) = \frac{6}{16} = \frac{3}{8} ,
\qquad
P(B \mid A) = \frac{6}{10} = \frac{3}{5} ,
$$
Comme le premier calcul se divise par le nombre de filles et le deuxième par le nombre d’élèves qui portent des lunettes.
:::

:::teorema{#teorema-prodotto titolo="La règle de multiplication"}
Soient $A$ et $B$ deux événements avec $P(A) > 0$. Alors
$$
P(A \cap B) = P(A) \cdot P(B \mid A) .
$$
Multiplier les deux côtés par $P(A)$ dans la définition $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$ pour obtenir la formule. Il donne la probabilité que deux événements se produisent en succession lorsque la probabilité du second dépend du premier. Pour trois événements, avec $P(A \cap B) > 0$, la formule devient
$$
P(A \cap B \cap C) = P(A) \cdot P(B \mid A) \cdot P(C \mid A \cap B) .
$$
Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remettre la première dans l’urne. Soient $R_1$ et $R_2$ les événements « la première boule est rouge » et « la deuxième boule est rouge ». On a $P(R_1) = \dfrac{3}{5}$. Si la première boule est rouge, il reste $2$ boules rouges sur $4$, donc $P(R_2 \mid R_1) = \dfrac{2}{4}$. D’après la règle du produit,
$$
P(R_1 \cap R_2) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} .
$$
:::

:::esempio{titolo="Arbre de probabilités"}
On peut représenter les tirages successifs par un **arbre pondéré**. Chaque branche porte la probabilité d’une issue sachant ce qui s’est passé sur les branches précédentes. D’après la règle du produit, la probabilité d’un chemin complet est le produit des probabilités de ses branches. Pour une urne contenant $3$ boules rouges et $2$ boules bleues, deux tirages sans remise donnent
$$
P(RR) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} ,
\quad
P(RB) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} ,
\quad
P(BR) = \frac{2}{5} \cdot \frac{3}{4} = \frac{3}{10} ,
\quad
P(BB) = \frac{2}{5} \cdot \frac{1}{4} = \frac{1}{10} .
$$
Les quatre chemins sont incompatibles et la somme de leurs probabilités vaut $1$. La probabilité de tirer une boule rouge et une boule bleue, dans un ordre ou dans l’autre, vaut donc $P(RB) + P(BR) = \dfrac{3}{5}$.

::grafico{assi=0 uguale=1 linee="0,0 3,1.6;0,0 3,-1.6;3,1.6 6,2.4;3,1.6 6,0.8;3,-1.6 6,-0.8;3,-1.6 6,-2.4" punti="0,0,pieno;3,1.6,pieno;3,-1.6,pieno;6,2.4,pieno;6,0.8,pieno;6,-0.8,pieno;6,-2.4,pieno" etichette="3.1,1.95,R;3.1,-1.25,B;6.2,2.4,RR;6.2,0.8,RB;6.2,-0.8,BR;6.2,-2.4,BB;1.2,1.15,⅗;1.2,-1.25,⅖;4.4,2.35,½;4.4,0.85,½;4.4,-0.85,¾;4.4,-2.35,¼" xmin=-0.5 xmax=7.5 ymin=-3 ymax=3 titolo="Deux tirages sans remise dans une urne contenant $3$ boules rouges et $2$ boules bleues. Les branches du deuxième niveau portent les probabilités conditionnelles calculées sur les $4$ boules restantes."}

:::

## Événements indépendants

:::definizione{#eventi-indipendenti titolo="Événements indépendants"}
Apprendre que $B$ est arrivé peut laisser la probabilité de $A$ inchangé. Deux événements $A$ et $B$ sont **indépendant** si
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Si $P(B) > 0$, cette condition est équivalente à $P(A \mid B) = P(A)$, puisque les deux côtés peuvent être divisés par $P(B)$. Deux événements qui ne sont pas indépendants sont **à charge**.

Lors du lancer d’un dé, posons $A = \{ 2, 4, 6 \}$ et $B = \{ 1, 2 \}$. Nous avons $A \cap B = \{ 2 \}$, et
$$
P(A \cap B) = \frac{1}{6} ,
\qquad
P(A) \cdot P(B) = \frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6} ,
$$
$A$ et $B$ sont donc **indépendant**. En revanche, avec $C = \{ 1, 2, 3 \}$, nous avons $A \cap C = \{ 2 \}$ et $P(A) \cdot P(C) = \dfrac{1}{4}$, qui diffèrent de $\dfrac{1}{6}$, donc $A$ et $C$ sont dépendants.
:::

:::osservazione{#prove-indipendenti titolo="Épreuves indépendantes"}
L’indépendance se vérifie à l’aide de la définition. On peut aussi la supposer lorsque les événements concernent des expériences qui ne s’influencent pas, comme des lancers successifs d’une pièce ou d’un dé, des tirages avec remise ou des tirs effectués par différentes personnes. Dans ces cas, la probabilité que tous les événements se réalisent est le produit de leurs probabilités. Trois événements $A$, $B$ et $C$ sont indépendants si chaque paire d’événements est indépendante et si, de plus,
$$
P(A \cap B \cap C) = P(A) \cdot P(B) \cdot P(C) .
$$
Par exemple, la probabilité d’obtenir trois fois face en trois lancers d’une pièce équilibrée est $\dfrac{1}{2} \cdot \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{8}$.
:::

::::teorema{#indipendenza-contrari titolo="Indépendance des événements contraires"}
Si $A$ et $B$ sont indépendants, il en est de même pour $A$ et $\overline{B}$, $\overline{A}$ et $B$, et $\overline{A}$ et $\overline{B}$.

Cette règle est utile dans les problèmes « au moins un ». Trois archers ont frappé une cible indépendamment l’un de l’autre avec des probabilités $\dfrac{1}{2}$, $\dfrac{2}{3}$ et $\dfrac{3}{4}$. Selon la règle, les trois miss sont également indépendants, avec probabilités $\dfrac{1}{2}$, $\dfrac{1}{3}$ et $\dfrac{1}{4}$. La cible n’est pas atteinte si les trois sont ratés, donc
$$
P(\text{au moins un coup}) = 1 - \frac{1}{2} \cdot \frac{1}{3} \cdot \frac{1}{4} = 1 - \frac{1}{24} = \frac{23}{24} .
$$

:::dimostrazione
Prouver le premier cas. Les autres suivent en l’appliquant à plusieurs reprises. L’événement $A$ est l’union des deux événements incompatibles $A \cap B$ et $A \cap \overline{B}$, donc
$$
P\left( A \cap \overline{B} \right) = P(A) - P(A \cap B) .
$$
Puisque $A$ et $B$ sont indépendants, $P(A \cap B) = P(A) \cdot P(B)$, donc
$$
P\left( A \cap \overline{B} \right) = P(A) - P(A) \cdot P(B) = P(A) \cdot \big( 1 - P(B) \big) = P(A) \cdot P\left( \overline{B} \right) ,
$$
où la dernière étape utilise la règle de complément. Par conséquent, $A$ et $\overline{B}$ sont indépendants.
:::
::::

:::attenzione
Incompatibilité et indépendance sont deux notions différentes. Si $A$ et $B$ sont incompatibles et de probabilités strictement positives, alors $P(A \cap B) = 0$, tandis que $P(A) \cdot P(B) > 0$. Ainsi, $A$ et $B$ sont *dépendants*. Lors d’un même lancer de dé, « obtenir $1$ » et « obtenir $2$ » sont incompatibles. Sachant qu’on a obtenu $1$, la probabilité d’avoir obtenu $2$ vaut $0$, alors que sans cette information elle vaut $\dfrac{1}{6}$.
:::

:::esempio{titolo="Obtenir au moins un six en quatre lancers"}
Lancer un dé quatre fois et calculer la probabilité d’obtenir au moins un $6$. L’événement contraire est « n’obtenir aucun $6$ en quatre lancers ». À chaque lancer, la probabilité d’obtenir un nombre différent de $6$ vaut $\dfrac{5}{6}$. Les lancers sont indépendants, donc
$$
P(\text{non } 6) = \left( \frac{5}{6} \right)^4 = \frac{625}{1296} ,
\qquad
P(\text{au moins un } 6) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0.518 .
$$
La probabilité est légèrement supérieure à $\dfrac{1}{2}$.
:::

## Tirages et dénombrement des issues<span id="échantillonnage-et-dénombrement-des-issues"></span>

:::richiamo{titolo="Combinaisons sans répétition"}
Le nombre de sous-ensembles avec des éléments $k$ d’un ensemble avec des éléments $n$, où $0 \leq k \leq n$, est
$$
C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
:::

:::teorema{#estrazioni-senza-reimmissione titolo="Tirage sans remise"}
Une urne contient $N$ boules, dont $r$ rouges et $N - r$ bleues. On tire $n$ boules sans remise, c’est-à-dire qu’aucune boule tirée n’est remise dans l’urne. La probabilité de tirer exactement $k$ boules rouges est
$$
P = \frac{\dbinom{r}{k} \dbinom{N - r}{n - k}}{\dbinom{N}{n}} .
$$
Tirer $n$ boules successivement sans remise revient, si l’ordre ne compte pas, à les tirer simultanément. Les issues possibles sont donc les groupes de $n$ boules, au nombre de $\dbinom{N}{n}$, et elles sont équiprobables. Les cas favorables s’obtiennent en choisissant $k$ boules parmi les $r$ rouges et $n - k$ parmi les $N - r$ bleues. D’après le principe multiplicatif, leur nombre est donc le produit des deux coefficients binomiaux.

Une urne contient $6$ boules rouges et $4$ boules bleues. On tire $3$ boules. La probabilité d’obtenir $2$ rouges et $1$ bleue est
$$
P = \frac{\dbinom{6}{2} \dbinom{4}{1}}{\dbinom{10}{3}} = \frac{15 \cdot 4}{120} = \frac{1}{2} .
$$
:::

:::esempio{titolo="Le même résultat en utilisant la règle de multiplication"}
Dans l’urne contenant $6$ boules rouges et $4$ boules bleues, la suite ordonnée rouge, rouge, bleue a pour probabilité
$$
\frac{6}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} = \frac{120}{720} = \frac{1}{6} .
$$
Les suites contenant $2$ boules rouges et $1$ bleue sont $RRB$, $RBR$ et $BRR$, une pour chaque position possible de la boule bleue. Elles ont chacune pour probabilité $\dfrac{1}{6}$ car seul l’ordre des numérateurs change dans les trois produits. Ces trois suites sont incompatibles, donc la probabilité cherchée vaut $3 \cdot \dfrac{1}{6} = \dfrac{1}{2}$, comme avec les combinaisons.
:::

:::teorema{#estrazioni-con-reimmissione titolo="Tirage avec remise"}
Si l’on remet la boule dans l’urne après chaque tirage, la composition de l’urne reste inchangée et les tirages sont indépendants. Avec $r$ boules rouges sur $N$, chaque tirage donne une boule rouge avec la probabilité $\dfrac{r}{N}$. La probabilité d’une suite donnée est le produit des probabilités de ses résultats.

Dans l’urne contenant $6$ boules rouges et $4$ boules bleues, on effectue $3$ tirages avec remise. La suite $RRB$ a pour probabilité $\dfrac{6}{10} \cdot \dfrac{6}{10} \cdot \dfrac{4}{10} = \dfrac{18}{125}$, tout comme $RBR$ et $BRR$. La probabilité d’obtenir exactement $2$ boules rouges est donc
$$
3 \cdot \frac{18}{125} = \frac{54}{125} .
$$
Ce résultat diffère de celui obtenu sans remise car, sans remise, la composition de l’urne change après chaque tirage.
:::

:::esempio{titolo="Cartes et dés"}
Dans un jeu de $40$ cartes napolitaines, on tire simultanément $2$ cartes. Il y a $4$ as et $36$ autres cartes. La probabilité de ne tirer aucun as vaut $\dbinom{36}{2} \Big/ \dbinom{40}{2}$. D’après la règle de l’événement contraire,
$$
P(\text{au moins un as}) = 1 - \frac{\dbinom{36}{2}}{\dbinom{40}{2}} = 1 - \frac{630}{780} = \frac{150}{780} = \frac{5}{26} .
$$
Lancer trois dés et calculer la probabilité que les trois nombres soient distincts. Il y a $6^3 = 216$ triplets ordonnés possibles. Pour les cas favorables, on choisit parmi $6$ nombres des groupes ordonnés de $3$ éléments, tous les $3$ distincts, soit $D_{6,3} = 6 \cdot 5 \cdot 4 = 120$ possibilités. Par conséquent
$$
P(\text{Nombres différents}) = \frac{120}{216} = \frac{5}{9} .
$$
:::

## Formule des probabilités totales et théorème de Bayes<span id="probabilités-totales-et-théorème-de-bayes"></span>

:::definizione{#partizione titolo="Partition de l’univers"}
Les événements $B_1, B_2, \ldots, B_n$ forment une **partition** de $\Omega$ s’ils ont des probabilités strictement positives, sont incompatibles deux à deux et ont pour réunion $\Omega$. Autrement dit, à chaque expérience, un et un seul de ces événements se réalise. Lors d’un lancer de dé, les événements $\{ 1, 2 \}$, $\{ 3, 4 \}$ et $\{ 5, 6 \}$ forment une partition. Un événement $B$ tel que $0 < P(B) < 1$ et son contraire $\overline{B}$ forment toujours une partition.

Les partitions décrivent les différents cas d’un problème, par exemple l’urne dont on tire une boule, la machine qui a produit une pièce ou le groupe auquel appartient une personne.
:::

::::teorema{#probabilita-totale titolo="Formule des probabilités totales"}
Soit $B_1, B_2, \ldots, B_n$ une partition de $\Omega$ et soit $A$ un événement. Alors
$$
P(A) = P(B_1) \cdot P(A \mid B_1) + P(B_2) \cdot P(A \mid B_2) + \ldots + P(B_n) \cdot P(A \mid B_n) .
$$
La formule donne la probabilité de $A$ cas par cas. Pour chaque cas $B_i$, multipliez sa probabilité par la probabilité de $A$ donnée par ce cas, puis ajoutez les résultats. Dans un diagramme d’arbre, cela revient à ajouter les probabilités des chemins qui se terminent en $A$.

Une entreprise possède deux machines. La machine $M_1$ produit $60\%$ des pièces, dont $5\%$ sont défectueuses. La machine $M_2$ produit les $40\%$ restants, dont $10\%$ sont défectueuses. On choisit une pièce au hasard. Soit $D$ l’événement « la pièce est défectueuse ». Les événements $M_1$ et $M_2$ forment une partition, donc
$$
P(D) = 0.6 \cdot 0.05 + 0.4 \cdot 0.1 = 0.03 + 0.04 = 0.07 .
$$

::grafico{assi=0 uguale=1 linee="0,0 3,1.6;0,0 3,-1.6;3,1.6 6,2.4;3,1.6 6,0.8;3,-1.6 6,-0.8;3,-1.6 6,-2.4" punti="0,0,pieno;3,1.6,pieno;3,-1.6,pieno;6,2.4,pieno;6,0.8,pieno;6,-0.8,pieno;6,-2.4,pieno" etichette="3.1,1.95,M₁;3.1,-1.25,M₂;6.2,2.4,D;6.2,0.8,D̅;6.2,-0.8,D;6.2,-2.4,D̅;0.9,1.2,0.6;0.9,-1.3,0.4;4.1,2.4,0.05;4.1,0.8,0.95;4.1,-0.8,0.1;4.1,-2.4,0.9" xmin=-0.5 xmax=7.5 ymin=-3 ymax=3 titolo="Arbre pour le problème des deux machines. Les chemins se terminant en $D$ ont des probabilités $0.6 \cdot 0.05 = 0.03$ et $0.4 \cdot 0.1 = 0.04$, qui s’additionnent jusqu’à $P(D) = 0.07$"}

:::dimostrazione
Split $A$ selon les cas dans la partition. Puisque les événements $B_i$ sont mutuellement exclusifs et leur union est $\Omega$, nous avons
$$
A = (A \cap B_1) \cup (A \cap B_2) \cup \ldots \cup (A \cap B_n) ,
$$
et les événements $A \cap B_i$ sont mutuellement exclusifs. Par la règle d’ajout pour les événements incompatibles,
$$
P(A) = P(A \cap B_1) + P(A \cap B_2) + \ldots + P(A \cap B_n) .
$$
Chaque $B_i$ a une probabilité positive, donc par la règle de multiplication $P(A \cap B_i) = P(B_i) \cdot P(A \mid B_i)$. La substitution donne le résultat indiqué.
:::
::::

::::teorema{#teorema-bayes titolo="Théorème de Bayes"}
Soit $B_1, B_2, \ldots, B_n$ une partition de $\Omega$ et soit $A$ un événement avec $P(A) > 0$. Puis, pour chaque $i$,
$$
P(B_i \mid A) = \frac{P(B_i) \cdot P(A \mid B_i)}{P(B_1) \cdot P(A \mid B_1) + \ldots + P(B_n) \cdot P(A \mid B_n)} .
$$
Ce théorème répond à la question inverse à celle qui a été répondue par la loi de la probabilité totale. Étant donné que $A$ est survenu, il donne la probabilité de chaque cas qui aurait pu le produire. Les probabilités $P(B_i)$ sont appelées probabilités **antérieure**, puisqu’elles sont connues avant l’expérience. Les probabilités $P(B_i \mid A)$ sont appelées probabilités **postérieure**.

Dans le cas des deux machines, une partie est jugée défectueuse. La probabilité qu’il ait été produit par la machine $M_1$ est
$$
P(M_1 \mid D) = \frac{0.6 \cdot 0.05}{0.07} = \frac{0.03}{0.07} = \frac{3}{7} .
$$
Avant le contrôle, la probabilité de $M_1$ vaut $0.6$. Sachant que la pièce est défectueuse, elle vaut $\dfrac{3}{7} \approx 0.43$. Cette valeur est plus faible car la machine $M_1$ produit une proportion de pièces défectueuses plus faible que la machine $M_2$.

:::dimostrazione
Selon la définition de la probabilité conditionnelle, $P(B_i \mid A) = \dfrac{P(B_i \cap A)}{P(A)}$. Par la règle de multiplication, le numérateur est $P(B_i) \cdot P(A \mid B_i)$. Selon la loi de la probabilité totale, le dénominateur est la somme $P(B_1) \cdot P(A \mid B_1) + \ldots + P(B_n) \cdot P(A \mid B_n)$. Substituer les deux expressions donne le résultat indiqué.
:::
::::

:::esempio{titolo="Trois urnes"}
On lance un dé. Si l’on obtient $1$, on tire une boule dans l’urne $U_1$, qui contient $2$ boules rouges et $2$ bleues. Si l’on obtient $2$ ou $3$, on tire dans l’urne $U_2$, qui contient $1$ boule rouge et $3$ bleues. Si l’on obtient $4$, $5$ ou $6$, on tire dans l’urne $U_3$, qui contient $3$ boules rouges et $1$ bleue. Les probabilités a priori des urnes sont $\dfrac{1}{6}$, $\dfrac{2}{6}$ et $\dfrac{3}{6}$. D’après la formule des probabilités totales,
$$
P(R) = \frac{1}{6} \cdot \frac{2}{4} + \frac{2}{6} \cdot \frac{1}{4} + \frac{3}{6} \cdot \frac{3}{4} = \frac{2 + 2 + 9}{24} = \frac{13}{24} .
$$
Sachant que la boule est rouge, la formule de Bayes donne la probabilité a posteriori qu’elle provienne de l’urne $U_3$.
$$
P(U_3 \mid R) = \frac{\frac{9}{24}}{\frac{13}{24}} = \frac{9}{13} .
$$
:::

## Épreuves répétées et schéma de Bernoulli

::::teorema{#schema-bernoulli titolo="Modèle des épreuves répétées"}
Une expérience avec deux résultats possibles, appelés **succès** et **défaillance**, est répétée $n$ fois. Les essais sont indépendants et la probabilité de succès reste à $p$ sur chaque essai. La probabilité d’obtenir exactement $k$ succès, avec $0 \leq k \leq n$, est
$$
P(k \text{ succès obtenus dans } n) = \binom{n}{k} \, p^k \, (1 - p)^{n - k} .
$$
Ce modèle s’appelle le **schéma de Bernoulli**. On lance un dé $4$ fois et on appelle succès l’obtention d’un $6$, donc $p = \dfrac{1}{6}$. La probabilité d’obtenir $6$ exactement deux fois vaut
$$
\binom{4}{2} \left( \frac{1}{6} \right)^2 \left( \frac{5}{6} \right)^2 = 6 \cdot \frac{1}{36} \cdot \frac{25}{36} = \frac{150}{1296} = \frac{25}{216} .
$$

:::dimostrazione
Compter les séquences de résultats avec des succès $k$ et trouver la probabilité de chacun. Une séquence spécifiée avec succès $k$ et échecs $n - k$, par exemple avec succès dans les premiers essais $k$, a probabilité $p^k (1 - p)^{n - k}$, puisque les essais sont indépendants et la probabilité d’échec est $1 - p$ par la règle de complément. Chaque autre séquence avec succès $k$ a la même probabilité, puisqu’elle contient les mêmes facteurs dans un ordre différent.

Une séquence avec succès $k$ est déterminée par leurs positions, c’est-à-dire par un sous-ensemble de $k$ des essais $n$. Il y a donc des séquences $\dbinom{n}{k}$ de ce genre, et elles sont mutuellement exclusives. Selon la règle d’ajout pour les événements incompatibles, la probabilité requise est $\dbinom{n}{k} \, p^k (1 - p)^{n - k}$.
:::
::::

:::esempio{titolo="Deux fois face en trois lancers"}
Lancer une pièce trois fois. Les suites donnant exactement deux fois face sont $TTC$, $TCT$ et $CTT$, soit $\dbinom{3}{2} = 3$ suites au total, chacune de probabilité $\left( \dfrac{1}{2} \right)^3 = \dfrac{1}{8}$. La probabilité d’obtenir deux fois face vaut donc $\dfrac{3}{8}$. La probabilité d’obtenir *au moins* deux fois face inclut aussi le cas où l’on obtient trois fois face. Elle vaut $\dfrac{3}{8} + \dfrac{1}{8} = \dfrac{1}{2}$.

::grafico{assi=0 uguale=1 linee="0,0 2,2;0,0 2,-2;2,2 4,3;2,2 4,1;2,-2 4,-1;2,-2 4,-3;4,3 6,3.5;4,3 6,2.5;4,1 6,1.5;4,1 6,0.5;4,-1 6,-0.5;4,-1 6,-1.5;4,-3 6,-2.5;4,-3 6,-3.5" punti="0,0,pieno" etichette="6.2,3.5,TTT;6.2,2.5,TTC;6.2,1.5,TCT;6.2,0.5,TCC;6.2,-0.5,CTT;6.2,-1.5,CTC;6.2,-2.5,CCT;6.2,-3.5,CCC;1.7,2.4,T;1.7,-2.5,C" xmin=-0.5 xmax=8 ymin=-4 ymax=4 titolo="Les $8$ suites de trois lancers d’une pièce. Chaque branche a pour probabilité $\dfrac{1}{2}$. Les suites donnant deux fois face sont $TTC$, $TCT$ et $CTT$."}

:::

:::osservazione{#bernoulli-almeno-uno titolo="Probabilité d’au moins un succès"}
Dans le modèle Bernoulli, la probabilité de succès est $\dbinom{n}{0} p^0 (1 - p)^n = (1 - p)^n$. Selon la règle de complément, la probabilité d’au moins un succès est
$$
P(\text{au moins un succès}) = 1 - (1 - p)^n .
$$
Un tireur frappe une cible avec la probabilité $\dfrac{1}{3}$ sur chaque tir et prend des coups de $3$. La probabilité d’au moins un coup est $1 - \left( \dfrac{2}{3} \right)^3 = 1 - \dfrac{8}{27} = \dfrac{19}{27}$. Le sujet de cinquième année sur la probabilité et les distributions examine le nombre de réussites en tant que variable aléatoire, y compris sa loi binomiale, sa moyenne et sa variance.
:::
