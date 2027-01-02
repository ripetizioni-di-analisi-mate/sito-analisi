---
titolo: "Suites numériques et recherche de régularités"
sommario: "Repérer la règle d’une suite dans un test d’aptitude en examinant les différences, les rapports, les termes alternés, les carrés, les cubes ou les nombres de Fibonacci. Déterminer le terme général et la somme des premiers termes d’une suite arithmétique ou géométrique. Compléter des suites de lettres et des tableaux à trous."
---

## Suites et règles de construction

:::definizione{#successione titolo="Suite"}
Une **suite** est une liste ordonnée de numéros appelés **termes**. Chaque mandat occupe une position. Le premier terme est indiqué par $a_1$, le second par $a_2$, et en général le terme à la position $n$ par $a_n$. Dans l’ordre
$$
2,\ 5,\ 8,\ 11,\ 14,\ \dots
$$
nous avons $a_1 = 2$, $a_3 = 8$ et $a_5 = 14$. Les points signifient que la liste continue selon la même règle. Lors des tests d’aptitude, une telle liste est souvent appelée une **suite numérique**, et la question demande le terme suivant ou un terme manquant quelque part dans la liste.
:::

:::definizione{#regola-di-formazione titolo="Règle de formation d’une suite"}
La **règle** pour une séquence est l’opération qui donne chaque terme des termes précédents ou de sa position $n$. La séquence $2, 5, 8, 11, \dots$ peut être décrite de deux façons.

- Chaque terme est le précédent plus $3$, c’est-à-dire $a_{n+1} = a_n + 3$ avec $a_1 = 2$. Ceci s’appelle la **définition par récurrence**.
- Le terme en position $n$ est $a_n = 3n - 1$. Par exemple, $a_4 = 3 \cdot 4 - 1 = 11$. Cette expression s’appelle le **terme général**.

La forme récursive donne le terme suivant ceux déjà énumérés. Le terme général donne un terme beaucoup plus loin sans énumérer les précédents, comme dans $a_{50} = 3 \cdot 50 - 1 = 149$.
:::

:::osservazione{#ordine-dei-controlli titolo="Retrouver la règle"}
Les règles utilisées pour les questions à choix multiples peuvent être identifiées par une série de vérifications, en commençant par la plus simple.

- Si les termes augmentent ou diminuent à un rythme régulier, trouvez les différences entre les termes consécutifs.
- Si les termes augmentent de plus en plus rapidement, trouvez leurs ratios ou comparez-les avec des carrés et des cubes.
- Si les termes augmentent et tombent sans tendance régulière, séparer les termes en positions impaires de ceux en positions paires.
- Si ces vérifications ne révèlent pas de règle, vérifier si chaque terme est la somme des deux termes précédents ou si deux opérations alternent.

Une règle n’est acceptable que si elle est valable pour *toutes* les conditions données. Dans la séquence $1, 2, 4, 7, 11$, la règle « chaque terme est le double du précédent » fonctionne pour les trois premiers termes, mais pas pour le quatrième. Les différences $1, 2, 3, 4$ donnent une règle qui fonctionne pour tous les termes, et le terme suivant est $11 + 5 = 16$.
:::

## Différences et rapports

:::definizione{#differenze titolo="Différences entre termes consécutifs"}
La **différence** entre deux termes consécutifs est $a_{n+1} - a_n$, le montant ajouté à un terme pour obtenir le suivant. Écris-le sous la paire de termes auxquels il se réfère :
$$
\begin{array}{ccccccc}
7 & & 11 & & 15 & & 19 \\
& +4 & & +4 & & +4 &
\end{array}
$$
Dans la séquence $7, 11, 15, 19, \dots$, toutes les différences sont de $4$, donc le terme suivant est $19 + 4 = 23$. Dans la séquence $50, 43, 36, 29, \dots$, toutes les différences sont de $-7$, donc le terme suivant est $29 - 7 = 22$.
:::

:::teorema{#differenze-seconde titolo="Différences successives"}
Lorsque les différences ne sont pas toutes égales, trouvez leurs différences à leur tour. Ces derniers s’appellent **différences secondes**. Ecrivez-les dans une troisième rangée. Si les deuxièmes différences sont constantes, prolonger la séquence en travaillant à partir de la dernière ligne. Pour la séquence $2, 5, 10, 17, 26, \dots$, ceci donne
$$
\begin{array}{ccccccccc}
2 & & 5 & & 10 & & 17 & & 26 \\
& 3 & & 5 & & 7 & & 9 & \\
& & 2 & & 2 & & 2 & &
\end{array}
$$
La prochaine différence est donc $9 + 2 = 11$ et le prochain terme $26 + 11 = 37$. Cela fonctionne parce que chaque terme est le terme précédent plus la différence correspondante, et chaque différence est la différence précédente plus $2$. En tant que vérification, les termes sont les nombres $n^2 + 1$, et en effet $6^2 + 1 = 37$.

::grafico{f="x^2+1" punti="1,2,pieno;2,5,pieno;3,10,pieno;4,17,pieno;5,26,pieno;6,37,vuoto" xmin=-1 xmax=7 ymin=-5 ymax=40 nomi="n,aₙ" titolo="Les termes $2, 5, 10, 17, 26$ et $37$ (cercle ouvert) se trouvent sur la courbe $y = x^2 + 1$"}

:::

:::esempio{titolo="Différences suivant une autre règle"}
Les différences peuvent former un autre type de séquence. Dans la séquence $3, 4, 6, 10, 18, \dots$, les différences sont $1, 2, 4, 8$, chacune deux fois la différence précédente. La prochaine différence est donc $16$ et le prochain terme $18 + 16 = 34$.
:::

:::definizione{#rapporti titolo="Rapports de termes consécutifs"}
Si le terme précédent est non nul, le **rapport** de deux termes consécutifs est $\dfrac{a_{n+1}}{a_n}$, le nombre par lequel un terme est multiplié pour obtenir le suivant. Si les ratios sont tous égaux, chaque terme est le terme précédent multiplié par le même nombre. Dans la séquence $3, 6, 12, 24, \dots$ chaque terme est le double du précédent, donc le terme suivant est $48$. Dans la séquence $400, 200, 100, 50, \dots$, le rapport est $\dfrac{1}{2}$, donc le terme suivant est $25$. Les différences dans ces séquences ne sont pas constantes car chacune est deux ou la moitié de la différence précédente. Les ratios révèlent donc la règle.

::grafico{f="400*(1/2)^(x-1)" punti="1,400,pieno;2,200,pieno;3,100,pieno;4,50,pieno;5,25,vuoto" xmin=-1 xmax=6 ymin=-50 ymax=450 nomi="n,aₙ" titolo="Avec un rapport de $\dfrac{1}{2}$, chaque terme est la moitié du précédent. Le graphique montre $400, 200, 100, 50$ et le terme suivant $25$ (cercle ouvert)"}

:::

## Opérations combinées et suites entrelacées

:::definizione{#operazioni-miste titolo="Suites combinant plusieurs opérations"}
Dans une séquence avec **opérations combinées**, deux opérations sont utilisées pour générer les termes de leurs prédécesseurs. Les opérations sont soit appliquées ensemble dans le même ordre chaque fois, soit utilisées alternativement.

- Dans la séquence $2, 5, 11, 23, 47, \dots$, chaque terme est le double du terme précédent plus $1$, puisque $2 \cdot 2 + 1 = 5$, $5 \cdot 2 + 1 = 11$ et $11 \cdot 2 + 1 = 23$. Le terme suivant est $47 \cdot 2 + 1 = 95$.
- Dans la suite $4, 8, 5, 10, 7, 14, \dots$, on alterne les opérations « multiplier par $2$ » et « soustraire $3$ ». Le terme $14$ est obtenu par multiplication, de sorte que le terme suivant est obtenu par soustraction et équivaut à $14 - 3 = 11$.

Dans la première séquence, les rapports des termes consécutifs sont d’environ $2.5$, $2.2$, $2.09$ et $2.04$. Ils sont donc proches de $2$ sans égaler $2$. Ce schéma suggère une multiplication par $2$ suivie d’une addition.
:::

:::definizione{#successioni-intrecciate titolo="Suites alternées ou entrelacées"}
Une séquence est **entrelacées** lorsque les termes de position impair $a_1, a_3, a_5, \dots$ et les termes de position pair $a_2, a_4, a_6, \dots$ forment deux séquences distinctes, chacune avec sa propre règle. Un indice est que les termes augmentent et tombent sans un modèle régulier. Dans l’ordre
$$
3,\ 20,\ 6,\ 17,\ 9,\ 14,\ 12,\ \dots
$$
les termes de position impair sont $3, 6, 9, 12$ et augmentent de $3$, tandis que les termes de position pair sont $20, 17, 14$ et diminuent de $3$. Le terme suivant occupe la huitième position, de rang pair. Il prolonge donc la seconde suite et vaut $14 - 3 = 11$.

::grafico{punti="1,3,pieno;3,6,pieno;5,9,pieno;7,12,pieno;2,20,pieno;4,17,pieno;6,14,pieno;8,11,vuoto" linee="1,3 3,6 5,9 7,12;2,20 4,17 6,14 8,11" xmin=-1 xmax=9 ymin=-2 ymax=22 nomi="n,aₙ" titolo="Dans la séquence $3, 20, 6, 17, 9, 14, 12$, les termes de position impair augmentent de $3$ et les termes de position pair diminuent de $3$. Le huitième terme, $14 - 3 = 11$, est le cercle ouvert"}

:::

:::osservazione{#segni-alterni titolo="Suites à signes alternés"}
Une séquence a **signes alternés** lorsque ses termes sont alternativement positifs et négatifs, comme dans $1, -2, 4, -8, 16, \dots$. Ici, chaque terme est le terme précédent multiplié par $-2$, donc le terme suivant est $16 \cdot (-2) = -32$. Un rapport négatif produit toujours un changement de signe à chaque étape, car multiplier un nombre par un nombre négatif inverse son signe.
:::

## Carrés, cubes et suite de Fibonacci

:::definizione{#quadrati-e-cubi titolo="Carrés et cubes"}
Les **carrés parfaits** sont les nombres $n^2$ et les **cubes parfaits** les nombres $n^3$, où $n$ est un nombre naturel. Les premiers sont
$$
\begin{aligned}
&n^2 :\quad 1,\ 4,\ 9,\ 16,\ 25,\ 36,\ 49,\ 64,\ 81,\ 100,\ \dots \\[6pt]
&n^3 :\quad 1,\ 8,\ 27,\ 64,\ 125,\ 216,\ 343,\ \dots
\end{aligned}
$$
De nombreuses séquences sur les tests d’aptitude sont de petites variations sur ces nombres. Dans la séquence $0, 3, 8, 15, 24, \dots$ chaque terme est un carré moins $1$, c’est-à-dire $a_n = n^2 - 1$, et le terme suivant est $36 - 1 = 35$. Dans la séquence $2, 9, 28, 65, \dots$ chaque terme est un cube plus $1$, c’est-à-dire $a_n = n^3 + 1$, et le terme suivant est $125 + 1 = 126$. Connaître les premiers carrés et cubes par cœur rend ces règles reconnaissables sans calculer les différences.
:::

:::osservazione{#quadrati-e-dispari titolo="Différence de deux carrés consécutifs"}
Les différences entre les carrés consécutifs sont les nombres impairs $3, 5, 7, 9, \dots$ parce que $(n + 1)^2 - n^2 = 2n + 1$. La figure montre pourquoi. Pour passer d’un carré de côté $n$ à un côté $n + 1$, ajouter une couche en L composée de points $n$ verticalement, $n$ horizontalement et un au coin, pour un total de points $2n + 1$. Par conséquent, la séquence des carrés présente des différences constantes de seconde égale à $2$.

::grafico{assi=0 uguale=1 xmin=0 xmax=5.4 ymin=0 ymax=5.4 punti="1,1,pieno,1;2,2,pieno,3;3,3,pieno,5;4,4,pieno,7;1,2;1,3;1,4;2,1;2,3;2,4;3,1;3,2;3,4;4,1;4,2;4,3" linee="1.5,0.5 1.5,1.5 0.5,1.5;2.5,0.5 2.5,2.5 0.5,2.5;3.5,0.5 3.5,3.5 0.5,3.5;0.5,0.5 4.5,0.5 4.5,4.5 0.5,4.5 0.5,0.5" titolo="Les points $16$ d’un carré de côté $4$ sont divisés en couches en L de $1$, $3$, $5$ et $7$. Le nombre de points dans chaque calque est affiché à côté de son coin, et $1 + 3 + 5 + 7 = 4^2$"}

:::

:::definizione{#fibonacci titolo="Suite de Fibonacci"}
Dans la **Suite de Fibonacci**, les deux premiers termes sont égaux à $1$ et chaque terme suivant est la somme des deux suivants :
$$
a_1 = a_2 = 1,
\qquad
a_{n+2} = a_{n+1} + a_n .
$$
Les premiers termes sont $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \dots$, puisque $2 = 1 + 1$, $3 = 1 + 2$ et $5 = 2 + 3$. Sur les tests d’aptitude, la même règle peut être appliquée à partir de deux nombres. Dans la séquence $2, 5, 7, 12, 19, 31, \dots$ chaque terme est la somme des deux précédents, donc le terme suivant est $19 + 31 = 50$. Les différences révèlent ce type de séquence parce qu’elles correspondent à la séquence originale, en commençant par la deuxième entrée de la liste des premières différences. Pour $2, 5, 7, 12, 19, 31$, les différences sont en effet $3, 2, 5, 7, 12$.

::grafico{punti="1,1,pieno;2,1,pieno;3,2,pieno;4,3,pieno;5,5,pieno;6,8,pieno;7,13,pieno;8,21,pieno" segmenti="1,0,1,1;2,0,2,1;3,0,3,2;4,0,4,3;5,0,5,5;6,0,6,8;7,0,7,13;8,0,8,21" xmin=-1 xmax=10 ymin=-3 ymax=24 nomi="n,aₙ" titolo="Les huit premiers termes de la séquence Fibonacci. Chaque hauteur est la somme des deux hauteurs précédentes, comme dans $8 = 3 + 5$ et $13 = 5 + 8$"}

:::

## Suites arithmétiques

:::definizione{#progressione-aritmetica titolo="Suite arithmétique"}
Une **suite arithmétique** est une séquence dans laquelle la différence entre chaque terme et le terme précédent est toujours le même nombre $d$, appelé la **raison**. Pour atteindre le terme à la position $n$, démarrez à $a_1$ et ajoutez $d$ un total de $n - 1$ fois, donc le **terme général** est
$$
a_n = a_1 + (n - 1)\, d .
$$
Dans la séquence $5, 9, 13, 17, \dots$, nous avons $a_1 = 5$ et $d = 4$, donc $a_{30} = 5 + 29 \cdot 4 = 121$. Le facteur $n - 1$ compte les étapes d’un terme à l’autre. Il y a un pas du premier à la seconde, et $29$ du premier à la trentième.

::grafico{f="4*x+1+0*sqrt(x)" punti="1,5,pieno;2,9,pieno;3,13,pieno;4,17,pieno;5,21,pieno" segmenti="1,5,2,5;2,5,2,9" xmin=-1 xmax=7 ymin=-3 ymax=27 nomi="n,aₙ" legenda="a_n = 4n + 1" titolo="Les termes de la séquence $5, 9, 13, 17, 21$ sont en ligne droite. Pour chaque étape de $1$ à droite, le terme augmente de $d = 4$"}

:::

:::esempio{#ragione-da-due-termini titolo="Retrouver la raison à partir de deux termes"}
Si deux termes d’une séquence arithmétique sont connus, la différence commune est leur différence divisée par le nombre d’étapes entre leurs positions. Si $a_3 = 11$ et $a_8 = 26$, il y a $8 - 3 = 5$ étapes du troisième terme au huitième, donc
$$
d = \frac{26 - 11}{5} = 3,
\qquad
a_1 = a_3 - 2d = 11 - 6 = 5 .
$$
Compte tenu de la différence commune et du premier terme, tout autre terme peut être calculé, comme dans $a_{20} = 5 + 19 \cdot 3 = 62$.
:::

::::teorema{#somma-aritmetica titolo="Somme des termes d’une suite arithmétique"}
La somme des premiers termes $n$ d’une séquence arithmétique est
$$
S_n = \frac{(a_1 + a_n) \cdot n}{2},
$$
c’est-à-dire le nombre de termes multiplié par la moyenne des premier et dernier termes. Si la différence commune est non nulle, le nombre de termes peut être trouvé à partir du terme général $n = \dfrac{a_n - a_1}{d} + 1$. Dans une séquence constante, les valeurs premières et dernières ne déterminent pas à elles seules le nombre de termes qu’il y a. Les nombres impairs de $1$ à $49$ donc le nombre $\dfrac{48}{2} + 1 = 25$, et leur somme est
$$
S_{25} = \frac{(1 + 49) \cdot 25}{2} = 625 .
$$

:::dimostrazione
Écrire la somme deux fois, la deuxième fois en ordre inverse, et ajouter les termes dans chaque colonne. Le premier terme plus le dernier, le second plus le prochain, et ainsi de suite donnent toujours $a_1 + a_n$. Ceci est dû au fait que d’une colonne à l’autre, la première addende augmente de $d$ et la seconde diminue de $d$. Il y a des colonnes $n$, donc $2 S_n = (a_1 + a_n) \cdot n$.
:::
::::

:::teorema{#somma-primi-naturali titolo="Somme des premiers entiers naturels"}
La somme des nombres naturels de $1$ à $n$ est
$$
1 + 2 + 3 + \dots + n = \frac{n\,(n + 1)}{2} .
$$
C’est la somme de la séquence arithmétique avec $a_1 = 1$ et $a_n = n$. La figure montre pourquoi pour $n = 5$. Deux escaliers identiques de petits carrés $1 + 2 + 3 + 4 + 5$, l’un ombragé et l’autre tourné vers le bas, forment un rectangle de petits carrés $5 \cdot 6 = 30$, de sorte qu’un escalier contient $15$. De même, la somme des nombres de $1$ à $100$ est égale à $\dfrac{100 \cdot 101}{2} = 5050$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=5.5 ymin=-0.5 ymax=6.5 poligoni="0,0 5,0 5,5 4,5 4,4 3,4 3,3 2,3 2,2 1,2 1,1 0,1" linee="0,0 5,0 5,6 0,6 0,0;1,0 1,6;2,0 2,6;3,0 3,6;4,0 4,6;0,1 5,1;0,2 5,2;0,3 5,3;0,4 5,4;0,5 5,5" titolo="L’escalier ombragé contient des petits carrés $1 + 2 + 3 + 4 + 5$. Avec sa copie à l’envers, il forme un rectangle de petits carrés $5 \cdot 6 = 30$, donc $1 + 2 + 3 + 4 + 5 = \dfrac{5 \cdot 6}{2} = 15$"}

:::

:::esempio{titolo="Places dans une salle de spectacle"}
Un théâtre a des rangées de $20$. La première rangée a des sièges $12$ et chaque rangée a des sièges $2$ de plus que celle qui l’a précédé. Les nombres de sièges forment donc une séquence arithmétique avec $a_1 = 12$ et $d = 2$. La dernière rangée a des sièges $a_{20} = 12 + 19 \cdot 2 = 50$, et le nombre total de sièges est de
$$
S_{20} = \frac{(12 + 50) \cdot 20}{2} = 620 .
$$
:::

## Suites géométriques

:::definizione{#progressione-geometrica titolo="Suite géométrique"}
Une **suite géométrique** est une séquence de nombres non nuls dans laquelle le rapport de chaque terme à son prédécesseur est toujours le même nombre $q$, appelé le **raison**. Pour atteindre le terme à la position $n$, multipliez $a_1$ par $q$ un total de $n - 1$ fois, donc le terme général est
$$
a_n = a_1 \cdot q^{\,n - 1} .
$$
Dans la séquence $3, 6, 12, 24, \dots$, nous avons $a_1 = 3$ et $q = 2$, donc $a_8 = 3 \cdot 2^7 = 3 \cdot 128 = 384$. Si $a_1 > 0$ et $q > 1$, les termes augmentent de plus en plus rapidement, comme le montre la figure. Si $a_1 > 0$ et $0 < q < 1$, les termes diminuent et s’approchent de zéro.

::grafico{f="3*2^(x-1)+0*sqrt(x)" punti="1,3,pieno;2,6,pieno;3,12,pieno;4,24,pieno;5,48,pieno" xmin=-1 xmax=6 ymin=-6 ymax=54 nomi="n,aₙ" legenda="a_n = 3 \cdot 2^{n-1}" titolo="Les termes de la séquence $3, 6, 12, 24, 48$ avec le rapport commun $q = 2$. Chaque terme est le double du précédent, de sorte que les augmentations deviennent plus grandes et plus grandes"}

:::

:::attenzione
L’exposant dans le terme général est $n - 1$, *pas* $n$. Dans la séquence $3, 6, 12, 24, \dots$, nous avons $a_4 = 3 \cdot 2^3 = 24$, alors que $3 \cdot 2^4 = 48$ est le cinquième terme. L’exposant $n$ donne le terme après celui demandé, et cette valeur apparaît souvent parmi les mauvaises réponses.
:::

:::teorema{#somma-geometrica titolo="Somme des termes d’une suite géométrique"}
Si $q \neq 1$, la somme des premiers termes $n$ d’une séquence géométrique est
$$
S_n = a_1 \cdot \frac{q^{\,n} - 1}{q - 1} .
$$
Pour obtenir la formule, comparez $S_n$ avec $q\,S_n$. Les sommes ont tous les termes en commun sauf $a_1$, qui n’apparaît que dans $S_n$, et $a_1 q^{\,n}$, qui n’apparaît que dans $q\,S_n$. Par conséquent, $q\,S_n - S_n = a_1 q^{\,n} - a_1$. La division par $q - 1$ donne la formule. Pour la somme $3 + 6 + 12 + 24 + 48$, nous avons $a_1 = 3$, $q = 2$, et $n = 5$, donc
$$
S_5 = 3 \cdot \frac{2^5 - 1}{2 - 1} = 3 \cdot 31 = 93 .
$$
Si $q = 1$, tous les termes sont égaux à $a_1$ et la somme égale $n \cdot a_1$.
:::

:::esempio{titolo="Transmission d’un avis"}
Le premier jour, un avis atteint les employés de $4$ dans une entreprise. Chaque jour après cela, tous ceux qui l’ont reçue la veille la transmettent à des collègues de $3$ qui ne l’ont pas encore reçue. Les nombres de nouveaux destinataires forment chaque jour une séquence géométrique avec $a_1 = 4$ et $q = 3$, à savoir $4, 12, 36, 108$. Après quatre jours, l’avis a atteint un total de
$$
S_4 = 4 \cdot \frac{3^4 - 1}{3 - 1} = 4 \cdot \frac{80}{2} = 160 \text{ employés} .
$$
:::

## Suites de lettres et de nombres

:::definizione{#posizione-delle-lettere titolo="Rang des lettres dans l’alphabet"}
Dans les séquences de lettres, remplacer chaque lettre par sa position dans l’alphabet pour obtenir une séquence de nombres. La question précise quel alphabet utiliser.

- Le **alphabet italien** a des lettres $21$, dans les positions indiquées dans le tableau.
- Le **alphabet anglais** a des lettres $26$ car il comprend également J, K, W, X et Y. Ses positions correspondent à l’alphabet italien par I, la neuvième lettre. Ensuite, J à $= 10$, K à $= 11$, et L à $= 12$, avec Z en position $26$.

$$
\begin{array}{ccccccc}
\text{A} & \text{B} & \text{C} & \text{D} & \text{E} & \text{F} & \text{G} \\
1 & 2 & 3 & 4 & 5 & 6 & 7 \\[8pt]
\text{H} & \text{I} & \text{L} & \text{M} & \text{N} & \text{O} & \text{P} \\
8 & 9 & 10 & 11 & 12 & 13 & 14 \\[8pt]
\text{Q} & \text{R} & \text{S} & \text{T} & \text{U} & \text{V} & \text{Z} \\
15 & 16 & 17 & 18 & 19 & 20 & 21
\end{array}
$$

Après la dernière lettre, recommencez avec la première. Dans l’alphabet italien, la lettre trois places après U est donc A, parce que U est suivi par V, puis Z, et puis A encore.
:::

:::esempio{#serie-di-lettere titolo="Suites de lettres"}
Dans l’alphabet italien, la séquence B, E, H, M,... correspond aux nombres $2, 5, 8, 11$, qui augmentent de $3$. Le terme suivant est $14$, donc la lettre suivante est P.

Le choix de l’alphabet change la réponse. La séquence C, F, I,... correspond aux nombres $3, 6, 9$ dans les deux alphabets, et le terme suivant est $12$. Dans l’alphabet italien, N est en position $12$. Dans l’alphabet anglais, L est dans cette position.
:::

:::definizione{#serie-alfanumeriche titolo="Suites mêlant lettres et nombres"}
Dans une **suite mixte**, chaque élément se compose d’une lettre et d’un nombre, ou de lettres et de nombres alternent. Les deux parties suivent habituellement des règles distinctes, qui peuvent être identifiées une à la fois. Utilisation de l’alphabet italien, dans la séquence
$$
\text{A}2,\ \ \text{C}4,\ \ \text{E}8,\ \ \text{G}16,\ \dots
$$
les lettres avancent deux places et les nombres double. Ainsi, la lettre suivante après G dans la séquence est I, et le numéro suivant est $32$, donnant I32 comme l’élément suivant. Dans d’autres séquences, le nombre dépend de la lettre, comme dans A1, C3, E5, où le nombre est la position de la lettre.
:::

## Nombres manquants dans des tableaux et des figures

:::definizione{#tabelle-numeriche titolo="Tableaux à compléter"}
Dans un **tableau à compléter**, les nombres de chaque ligne ou colonne suivent la même règle. Déterminer le nombre manquant en appliquant la règle à sa ligne ou à sa colonne. Inférer la règle d’une ligne complète et la vérifier sur les autres lignes complètes. Dans le tableau
$$
\begin{array}{|c|c|c|}
\hline
3 & 5 & 16 \\ \hline
4 & 2 & 9 \\ \hline
7 & 2 & ? \\ \hline
\end{array}
$$
le troisième numéro de chaque rangée est le produit des deux premiers plus $1$, puisque $3 \cdot 5 + 1 = 16$ et $4 \cdot 2 + 1 = 9$. Le nombre manquant est donc $7 \cdot 2 + 1 = 15$. Les règles pour les tableaux sur les tests d’aptitude combinent généralement les sommes, les produits et les différences de nombres dans une rangée. Si les lignes ne révèlent aucune règle, regardez les colonnes.
:::

:::definizione{#figure-numeriche titolo="Figures à compléter"}
Dans **figures à compléter**, les chiffres apparaissent aux sommets ou dans les secteurs d’une figure. Un nombre, généralement au centre, est obtenu des autres par une règle qui tient pour toutes les figures dans la séquence. Dans la figure, le nombre central de chaque triangle est la somme des deux nombres à la base multipliée par le nombre en haut. Dans le premier triangle $(2 + 4) \cdot 3 = 18$ et dans le deuxième $(5 + 1) \cdot 2 = 12$, donc le nombre manquant dans le troisième triangle est $(3 + 6) \cdot 4 = 36$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=15 ymin=-1 ymax=4 linee="0,0 4,0 2,3 0,0;5,0 9,0 7,3 5,0;10,0 14,0 12,3 10,0" etichette="1.85,3.25,3;-0.45,-0.55,2;3.95,-0.55,4;1.65,0.9,18;6.85,3.25,2;4.55,-0.55,5;8.95,-0.55,1;6.65,0.9,12;11.85,3.25,4;9.55,-0.55,3;13.95,-0.55,6;11.85,0.9,?" titolo="Dans chaque triangle, ajoutez les deux nombres à la base et multipliez par le nombre en haut pour obtenir le numéro central, donc $(3 + 6) \cdot 4 = 36$ remplace le point d’interrogation"}

:::

## Méthodes rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Reconnaître rapidement la règle"}
Trois observations aident à identifier la règle plus rapidement lors des tests chronométrés.

- **Modèle des termes** : Si les termes augmentent de montants similaires, la règle est presque toujours additionnée, alors examinez les différences. S’ils augmentent de plus en plus, regardez les ratios, les carrés et les cubes.
- **Tester les choix** : Placez chaque choix à la fin de la séquence et vérifiez lequel donne un motif dans les différences ou les rapports. Pour la séquence $2, 6, 12, 20, \dots$ avec les choix $28$ et $30$, les différences deviennent $4, 6, 8, 8$ ou $4, 6, 8, 10$, donc la réponse est $30$.
- **Séquences inter-leaves** : Si les termes augmentent et diminuent, séparer les termes de position uniforme des termes de position impair avant de calculer les différences.
:::

:::osservazione{#calcoli-rapidi titolo="Calculs rapides sur les suites"}
Quelques observations raccourcissent les calculs avec des séquences arithmétiques et géométriques et aident à identifier les erreurs lors du comptage des termes.

- **Nombre de termes** : Le nombre d’entiers de $15$ à $40$ est de $40 - 15 + 1 = 26$ parce que les deux paramètres comptent. La valeur $25$, qui laisse un seul point de départ, apparaît souvent parmi les choix.
- **Somme avec rapport commun $2$** : Dans une séquence géométrique avec $q = 2$, la somme des premiers termes est égale à deux fois le dernier terme moins le premier, parce que $a_1 \cdot (2^n - 1) = 2 \cdot a_1 2^{\,n-1} - a_1$. En effet, $3 + 6 + 12 + 24 + 48 = 2 \cdot 48 - 3 = 93$.
- **Somme des premiers nombres impairs** : La somme des premiers nombres impairs $n$ est $n^2$ parce que la formule de la somme de la séquence arithmétique donne $\dfrac{(1 + 2n - 1) \cdot n}{2} = n^2$. La somme $1 + 3 + 5 + \dots + 49$ contient des termes $25$, donc elle équivaut à $25^2 = 625$.
:::
