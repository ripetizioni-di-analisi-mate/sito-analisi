---
titolo: "Ensembles et diagrammes de Venn"
sommario: "Définir un ensemble et ses éléments, représenter les unions, les intersections, les différences et les complémentaires par des diagrammes de Venn. Choisir le diagramme correspondant à trois catégories et dénombrer les éléments de deux ou trois ensembles."
---

## Ensembles et éléments

:::definizione{#insieme titolo="Ensembles et appartenance"}
Un **ensemble** est une collection d’objets pour laquelle il est possible de déterminer sans ambiguïté si un objet donné lui appartient. Les objets qui appartiennent à l’ensemble sont appelés son **éléments**. Les ensembles sont désignés par des lettres majuscules telles que $A$, $B$ et $C$. Pour indiquer que $x$ est un élément de $A$, on écrit $x \in A$, qui se lit « $x$ appartient à $A$ ». Dans le cas contraire, on écrit $x \notin A$.

Les jours de la semaine forment un ensemble $G$, donc mardi $\in G$ et janvier $\notin G$. Les « plus belles villes d’Italie » ne forment pas un ensemble parce qu’il n’y a pas de critère convenu pour décider si une ville lui appartient.
:::

:::definizione{#rappresentazione-insiemi titolo="Définition en extension et en compréhension"}
Un ensemble peut être décrit de deux façons.

- Dans **définition en extension**, ses éléments sont listés entre des bretelles, séparées par des virgules. Le jeu de voyelles est $V = \{a, e, i, o, u\}$.
- Dans **définition en compréhension**, nous donnons une propriété qui détient tous les éléments de l’ensemble et pour aucun autre. L’ensemble $P = \{x \mid x \text{ est un nombre pair compris entre } 1 \text{ et } 9\}$ est lu comme « l’ensemble de tous les $x$ de telle sorte que $x$ est un nombre pair entre $1$ et $9$ ».

Les deux descriptions donnent le même ensemble, puisque $P = \{2, 4, 6, 8\}$. L’inscription des éléments est pratique lorsqu’il n’y en a que quelques-uns. Donner une propriété est pratique quand il y en a beaucoup, comme avec les multiples de $3$ de moins que $1000$. L’ordre d’une liste n’a pas d’importance, et un élément répété n’est compté qu’une seule fois, de sorte que $\{1, 2, 3\}$ et $\{3, 1, 2, 1\}$ sont les mêmes ensembles.
:::

:::definizione{#numero-di-elementi titolo="Nombre d’éléments"}
Le **nombre d’éléments** d’un ensemble fini $A$ est indiqué par $|A|$. Pour l’ensemble des voyelles, $|V| = 5$, et pour l’ensemble des nombres égaux entre $1$ et $9$, $|P| = 4$. Les problèmes de comptage des examens de la fonction publique se posent à savoir combien d’éléments appartiennent à un ensemble formé à partir d’autres ensembles, comme le nombre d’employés parlant deux langues ou le nombre d’étudiants qui ne pratiquent aucun sport.
:::

## Sous-ensembles, ensemble vide et ensemble de référence

:::definizione{#sottoinsieme titolo="Sous-ensemble"}
Un jeu $B$ est un **sous-ensemble** de $A$, écrit $B \subseteq A$, si *chaque* élément de $B$ appartient également à $A$. Nous disons aussi que $B$ est **inclus** dans $A$. Le groupe de chiens est contenu dans le groupe de mammifères parce que chaque chien est un mammifère. Le jeu $\{2, 4\}$ est contenu dans $\{1, 2, 3, 4\}$. Le jeu $\{2, 5\}$ n’est pas contenu dans $\{1, 2, 3, 4\}$ car $5$ ne lui appartient pas.

::venn{tipo="incluso" nomi="Mammifères,Cani" etichetteNomi="Mammifères,Chiens" zone="ab" titolo="L’ensemble des chiens est inclus dans celui des mammifères. Le cercle représentant les chiens est donc entièrement à l’intérieur de celui des mammifères."}

L’inclusion traduit les énoncés de la forme « tous les … sont des … ». Dire que « tous les chiens sont des mammifères » signifie que l’ensemble des chiens est inclus dans celui des mammifères. Les énoncés comportant « tous », « certains » et « aucun » sont étudiés dans le chapitre sur les syllogismes.
:::

:::definizione{#insieme-vuoto titolo="Ensemble vide"}
L’**ensemble vide** est le jeu qui n’a pas d’éléments. Il est indiqué par $\emptyset$, et $|\emptyset| = 0$. Par exemple, la série de mois avec $32$ jours est vide. L’ensemble vide exprime le fait qu’une région d’un diagramme ne contient aucun élément, comme dans la région pour les chiens qui ne sont pas des mammifères.
:::

:::definizione{#insieme-universo titolo="Ensemble de référence"}
L’**ensemble de référence**, indiqué par $U$, est l’ensemble de tous les éléments à considérer dans un problème. Les autres ensembles du problème sont ses sous-ensembles. Dans une question sur les employés $40$ dans un bureau, l’ensemble universel se compose des employés $40$, et l’ensemble des employés qui parlent l’anglais est l’un de ses sous-ensembles. Dans un diagramme, l’ensemble universel est dessiné comme un rectangle. Il contient également des éléments qui ne font partie d’aucun autre ensemble, comme les employés qui ne parlent pas de langues étrangères.
:::

:::definizione{#diagramma-di-venn titolo="Diagramme de Venn"}
Un **Diagramme de Venn** représente des ensembles par courbes fermées, généralement des cercles, dessinés à l’intérieur du rectangle représentant l’ensemble universel. Chaque élément est placé dans la région correspondant aux ensembles auxquels il appartient. Deux cercles se chevauchent et divisent le rectangle en quatre régions : éléments dans le premier ensemble seulement, éléments dans les deux ensembles, éléments dans le second ensemble seulement, et éléments dans aucun des ensembles.

Considérer $U = \{1, 2, \ldots, 10\}$, le jeu de nombres identiques $A$ et le jeu de multiples $B$ de $3$. Le nombre $6$ est égal et est un multiple de $3$, donc il va dans la région commune aux deux cercles. Les nombres $1$, $5$ et $7$ ne sont ni égaux ni multiples de $3$, donc ils entrent dans le rectangle mais en dehors des deux cercles.

::venn{nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Nombres de $1$ à $10$ : $A$ est l’ensemble de nombres égaux et $B$ est l’ensemble de multiples de $3$"}

:::

## Opérations sur les ensembles

:::definizione{#unione titolo="Réunion"}
La **réunion** de $A$ et $B$, indiqué par $A \cup B$, est l’ensemble d’éléments qui appartiennent à $A$ *ou* à $B$, y compris ceux qui appartiennent aux deux. Le « ou » dans un réunion est donc inclusif. Prendre les nombres pair et les multiples de $3$ parmi les nombres de $1$ à $10$ donne
$$
A \cup B = \{2, 3, 4, 6, 8, 9, 10\},
$$
et $6$ n’est écrit qu’une seule fois. Si $A$ est l’ensemble des employés qui parlent l’anglais et $B$ est l’ensemble des employés qui parlent le français, $A \cup B$ est l’ensemble des employés qui parlent *au moins une* des deux langues.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="L’union $A \cup B$ se compose des trois régions à l’intérieur des deux cercles"}

:::

:::definizione{#intersezione titolo="Intersection"}
L’**intersection** de $A$ et $B$, indiqué par $A \cap B$, est l’ensemble d’éléments qui appartiennent à la fois à $A$ *et* à $B$. Pour les nombres égaux et les multiples de $3$ entre $1$ et $10$, $A \cap B = \{6\}$. Dans l’exemple du bureau, $A \cap B$ est l’ensemble des employés qui parlent anglais et français. *Deux* ensembles sont **disjoints** s’ils n’ont pas d’éléments en commun, c’est-à-dire si $A \cap B = \emptyset$. Les nombres paires et les nombres impairs forment deux ensembles disjoints.

::venn{zone="ab" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="L’intersection $A \cap B$ est la région commune aux deux cercles"}

:::

:::definizione{#differenza titolo="Différence"}
La **différence** de $A$ et $B$, indiqué par $A \setminus B$, est l’ensemble d’éléments qui appartiennent à $A$ et qui n’appartiennent *pas* à $B$. Pour les nombres égaux et les multiples de $3$ entre $1$ et $10$, $A \setminus B = \{2, 4, 8, 10\}$. Dans l’exemple du bureau, $A \setminus B$ est l’ensemble des employés qui parlent l’anglais et qui ne parlent pas le français, c’est-à-dire ceux qui ne parlent *que* l’anglais hors des deux langues. L’ordre des ensembles est important car $B \setminus A = \{3, 9\}$ est un ensemble différent de $A \setminus B$.

::venn{zone="a" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="La différence $A \setminus B$ est la partie du cercle $A$ à l’extérieur du cercle $B$"}

:::

:::definizione{#complementare titolo="Complémentaire"}
Le **complémentaire** de $A$, indiqué par $\overline{A}$, est l’ensemble d’éléments de l’ensemble universel qui n’appartiennent pas à $A$. Avec $U = \{1, 2, \ldots, 10\}$ et $A$ l’ensemble des nombres pair, $\overline{A} = \{1, 3, 5, 7, 9\}$. Le complément dépend de l’ensemble universel. Puisque chaque élément de $U$ appartient à $A$ ou à $\overline{A}$, nous avons
$$
|\overline{A}| = |U| - |A| .
$$
Dans un bureau de $40$ employés, dont $26$ parlent anglais, le nombre de personnes qui ne parlent pas anglais est $40 - 26 = 14$.

::venn{zone="b,u" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Le complément $\overline{A}$ comprend tout à l’intérieur du rectangle et du cercle extérieur $A$"}

:::

:::teorema{#complementare-unione titolo="Complémentaire d’une réunion ou d’une intersection"}
Pour deux ensembles $A$ et $B$, **De Morgan, lois** indique que
$$
\overline{A \cup B} = \overline{A} \cap \overline{B},
\qquad
\overline{A \cap B} = \overline{A} \cup \overline{B} .
$$
Un élément est hors de l’union s’il n’appartient *ni* à $A$ ni à $B$, donc il appartient à $\overline{A}$ et à $\overline{B}$. Un élément est à l’extérieur de l’intersection s’il ne fait pas partie d’au moins un des deux ensembles, donc il appartient à $\overline{A}$ ou à $\overline{B}$. La première loi s’applique à des questions telles que « Combien de joueurs de tennis *ni* ? » parce que les personnes en question forment le complément de l’union. Parmi les nombres de $1$ à $10$, les éléments qui ne sont ni égaux ni multiples de $3$ sont $1$, $5$ et $7$. Les lois correspondantes pour les propositions figurent dans le chapitre sur les liens et les négations.

::venn{zone="u" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Le complément de l’union $\overline{A \cup B} = \overline{A} \cap \overline{B}$ est la région en dehors des deux cercles"}

:::

## Relations entre catégories

:::definizione{#relazioni-tra-due-categorie titolo="Inclusion, intersection non vide et ensembles disjoints"}
Deux catégories de personnes ou d’objets, considérées comme des ensembles, ont l’une des relations suivantes.

- Une catégorie est **incluse** dans l’autre si chacun de ses éléments appartient à l’autre, comme pour les Italiens et les Européens. Dans le diagramme, un cercle se trouve à l’intérieur de l’autre.
- Les deux catégories **intersection non vide** s’ils ont certains éléments en commun et chacune a aussi des éléments qui n’appartiennent pas à l’autre, comme avec les médecins et les femmes. Dans le diagramme, les deux cercles se chevauchent en partie.
- Les deux catégories sont **disjoints** si elles n’ont pas d’éléments communs, comme pour les poissons et les oiseaux. Dans le diagramme, les deux cercles sont séparés.

Dans ce genre de questions, la relation est déterminée par les significations ordinaires des mots.

::venn{tipo="incluso" nomi="Europei,Italiens" etichetteNomi="Les Européens,Italiens" titolo="Inclusion. Tout Italien est européen."}

::venn{nomi="Médecins,Donne" etichetteNomi="Médecins,Femmes" zone="ab" titolo="Intersection non vide. Certaines femmes et certains hommes sont médecins et certaines femmes ne le sont pas."}

::venn{tipo="disgiunti" nomi="Pesci,Uccelli" etichetteNomi="Poisson,Oiseaux" titolo="Ensembles disjoints. Aucun poisson n’est un oiseau."}

:::

:::osservazione{#come-si-stabilisce-la-relazione titolo="Comment déterminer la relation entre les catégories ?"}
Pour déterminer la relation entre deux catégories, cherchez un exemple concret pour chaque région du diagramme. Avec les chiens et les mammifères, il n’y a pas de chien qui n’est pas un mammifère. La région pour les chiens en dehors de l’ensemble des mammifères est donc vide, et le cercle pour les chiens est dessiné à l’intérieur du cercle pour les mammifères.
:::

:::definizione{#tre-categorie titolo="Diagrammes à trois catégories"}
Avec trois catégories, examinez les trois paires une à la fois et combinez leurs relations en un seul diagramme. Un diagramme représente correctement les trois catégories si elle contient une région pour chaque combinaison qui se produit réellement et aucune pour les combinaisons impossibles. Six cas se produisent le plus souvent aux examens.

- Animaux, mammifères, chiens : chaque chien est un mammifère et chaque mammifère est un animal, de sorte que les trois cercles sont imbriqués.
- Mammifères, chiens, chats : chiens et chats forment des ensembles disjoints, et les deux sont des mammifères, donc deux cercles séparés se trouvent à l’intérieur d’un tiers.
- Musiciens, pianistes, violonistes : les pianistes et violonistes sont des musiciens, et certains jouent les deux instruments, donc deux cercles se chevauchent à l’intérieur d’un tiers.
- Médecins, hommes, Italiens : chaque paire se chevauche, et il y a des hommes italiens qui sont médecins, donc les trois cercles se chevauchent pour former sept régions.
- Chiens, chats, animaux blancs : chiens et chats forment des ensembles disjoints, et il y a des chiens blancs, des chats blancs et des animaux blancs qui ne sont ni chiens ni chats, de sorte que le cercle pour les animaux blancs chevauche les deux autres, qui restent séparés.
- Poissons, oiseaux, reptiles : les trois catégories sont disjointes, donc les trois cercles sont séparés.

::grafico{assi=0 uguale=1 legenda=0 curve="5.0+4.3*cos(t),16+4.3*sin(t),0,6.29;5.5+2.9*cos(t),15.6+2.9*sin(t),0,6.29;6.0+1.5*cos(t),15.3+1.5*sin(t),0,6.29;16.0+4.3*cos(t),16+4.3*sin(t),0,6.29;14.4+1.4*cos(t),16+1.4*sin(t),0,6.29;17.6+1.4*cos(t),16+1.4*sin(t),0,6.29;27.0+4.3*cos(t),16+4.3*sin(t),0,6.29;26.0+1.9*cos(t),16+1.9*sin(t),0,6.29;28.0+1.9*cos(t),16+1.9*sin(t),0,6.29;3.9+2.4*cos(t),5.9+2.4*sin(t),0,6.29;6.1+2.4*cos(t),5.9+2.4*sin(t),0,6.29;5.0+2.4*cos(t),4+2.4*sin(t),0,6.29;13.6+2.2*cos(t),5+2.2*sin(t),0,6.29;18.4+2.2*cos(t),5+2.2*sin(t),0,6.29;16.0+1.6*cos(t),5+1.6*sin(t),0,6.29;24.6+1.7*cos(t),6.7+1.7*sin(t),0,6.29;29.4+1.7*cos(t),6.7+1.7*sin(t),0,6.29;27.0+1.7*cos(t),2.9+1.7*sin(t),0,6.29" etichette="0.1,20.4,1;11.1,20.4,2;22.1,20.4,3;0.1,9.4,4;11.1,9.4,5;22.1,9.4,6" xmin=-0.5 xmax=32.5 ymin=-0.5 ymax=21.5 titolo="Les six diagrammes dans l’ordre indiqué. 1. Animaux, mammifères, chiens. 2. Mammifères, chiens, chats. 3. Musiciens, pianistes, violonistes. 4. Médecins, hommes, Italiens. 5. Chiens, chats, animaux blancs. 6. Poissons, oiseaux, reptiles."}

:::

:::esempio{#scelta-del-diagramma titolo="Fruits, pommes et objets rouges"}
Quel diagramme représente les catégories « fruits », « pommes » et « objets rouges » ? Chaque pomme est un fruit, donc le cercle pour les pommes se trouve à l’intérieur du cercle pour les fruits. Certaines pommes sont rouges et d’autres vertes, de sorte que le cercle pour les objets rouges chevauche une partie du cercle pour les pommes. Les fraises sont des fruits rouges mais ne sont pas des pommes, de sorte que le cercle pour les objets rouges s’étend aussi dans la partie du cercle des fruits à l’extérieur du cercle des pommes. Enfin, un stylo rouge n’est pas un fruit, de sorte que le cercle pour les objets rouges s’étend en dehors du cercle des fruits. Le diagramme correct a donc un cercle à l’intérieur d’un autre et un troisième cercle qui chevauche les deux et s’étend à l’extérieur d’eux.
:::

:::attenzione
Deux catégories associées à la vie quotidienne peuvent être disjointes. Parmi les « médecins, hôpitaux, patients », les médecins et les patients se chevauchent parce qu’un médecin peut être hospitalisé. Les hôpitaux sont des bâtiments plutôt que des personnes, donc leur cercle est séparé des deux autres.
:::

## Dénombrement des éléments de deux ensembles

::::teorema{#principio-inclusione-esclusione titolo="Nombre d’éléments d’une réunion"}
Pour deux ensembles finis $A$ et $B$, nous avons
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Dans un bureau, les employés de $18$ parlent l’anglais, $12$ le français et $5$ les deux langues. Le nombre d’employés qui parlent au moins une de ces langues est
$$
18 + 12 - 5 = 25 .
$$
Si $A$ et $B$ sont disjoints, $|A \cap B| = 0$ et le nombre d’éléments dans l’union est la somme $|A| + |B|$.

::venn{zone="a,ab,b" nomi="I,F" elementi="a:13;ab:5;b:7" titolo="Employés parlant l’anglais ($I$) et le français ($F$) : $13$ ne parle que l’anglais, $5$ ne parle que les deux langues et $7$ ne parle que le français, pour un total de $25$"}

:::dimostrazione
Dans la somme $|A| + |B|$, les éléments de $A \cap B$ sont comptés deux fois, une fois comme éléments de $A$ et une fois comme éléments de $B$. La soustraction de $|A \cap B|$ signifie que chaque élément de l’union est compté exactement une fois.
:::
::::

:::esempio{#nessuno-dei-due titolo="Combien de personnes ne pratiquent aucun des deux sports ?"}
Dans une classe d’étudiants de $30$, $17$ joue au soccer, $14$ joue au tennis et $6$ jouent les deux sports. Le nombre de joueurs qui jouent au moins un des deux sports est
$$
17 + 14 - 6 = 25,
$$
Ainsi les étudiants $30 - 25 = 5$ ne jouent ni le sport. Ces étudiants forment le complément de la réunion. Les joueurs de football $17$ incluent le $6$ qui joue aussi au tennis, donc $17 - 6 = 11$ joue uniquement au football et $14 - 6 = 8$ joue uniquement au tennis.

::venn{zone="u" nomi="C,T" elementi="a:11;ab:6;b:8;u:5" titolo="Les étudiants qui jouent au soccer ($C$) et au tennis ($T$) : la région ombragée contient les étudiants $5$ qui ne jouent ni le sport"}

:::

:::osservazione{#zone-due-insiemi titolo="Les quatre régions et l’effectif manquant"}
Avec deux ensembles, les éléments se divisent en quatre régions : $A$ seulement, les deux, $B$ seulement, et ni l’un ni l’autre. Les quatre chiffres correspondent à $|U|$. Une question donne quelques-uns des comptes et demande un manquant. Habituellement, le chevauchement est rempli en premier, et les autres dénombrements sont trouvés par soustraction. Dans un bureau où travaillent des employés de $50$, $32$ voyage au travail en voiture, $25$ utilise les transports en commun et $4$ n’utilise aucun des deux. Le nombre qui utilise au moins un de ces modes de transport est $50 - 4 = 46$, donc la formule pour un réunion donne
$$
|A \cap B| = 32 + 25 - 46 = 11
$$
les employés qui utilisent à la fois une voiture et les transports en commun.
:::

:::osservazione{#tabella-doppia-entrata titolo="Tableau à double entrée"}
Les quatre régions pour deux séries peuvent être enregistrées dans un **tableau à double entrée**. Les lignes indiquent si un élément appartient à $A$, les colonnes indiquent s’il appartient à $B$, et la dernière ligne et la colonne indiquent les totaux. Le tableau pour la classe des étudiants $30$ est présenté ci-dessous.

| | Tennis | Pas de tennis | Total général |
| --- | --- | --- | --- |
| Soccer | $6$ | $11$ | $17$ |
| Pas de foot | $8$ | $5$ | $13$ |
| Total général | $14$ | $16$ | $30$ |

Chaque ligne et colonne correspond au total indiqué à sa fin, de sorte qu’une entrée manquante peut être trouvée par soustraction. Ce tableau permet de classer les personnes selon deux caractéristiques, par exemple, les hommes et les femmes selon leur emploi à temps plein ou à temps partiel.
:::

:::attenzione
L’énoncé « $17$ play soccer » inclut ceux qui jouent également au tennis à moins *que* le problème ne spécifie « jouer uniquement au football ». » Ajouter $17$ et $14$ sans soustraire les étudiants $6$ dans les deux groupes donne $31$, ce qui dépasse la taille de la classe parce que les étudiants $6$ dans les deux groupes ont été comptés deux fois. Cette erreur s’appelle **double comptage**.
:::

## Dénombrement des éléments de trois ensembles

:::teorema{#unione-di-tre-insiemi titolo="Nombre d’éléments de la réunion de trois ensembles"}
Pour trois ensembles finis $A$, $B$ et $C$, nous avons
$$
|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C| .
$$
Un élément qui appartient aux trois ensembles est compté trois fois dans la somme $|A| + |B| + |C|$ et soustrait trois fois par les trois intersections par paires, de sorte qu’il doit être ajouté une fois dans le terme final. La formule donne le nombre d’éléments dans l’union sans dessiner le diagramme. Il est utile de se demander combien de personnes n’appartiennent à aucun des trois ensembles ou combien appartiennent à chacun des trois.
:::

:::osservazione{#dal-centro-verso-esterno titolo="Compléter un diagramme du centre vers l’extérieur"}
Dans le diagramme complet de Venn en trois séries, les cercles forment sept régions à l’intérieur, plus la région à l’extérieur. Le diagramme est rempli du centre vers l’extérieur.

- Écrire $|A \cap B \cap C|$ au centre.
- Dans la région pour $A$ et $B$ mais pas $C$, écrivez $|A \cap B| - |A \cap B \cap C|$. Utiliser la même méthode pour les deux autres régions appartenant exactement à deux ensembles.
- Dans la région « $A$ seulement », écrivez $|A|$ moins les trois nombres déjà entrés dans le cercle $A$. Faites de même pour $B$ et $C$.
- En dehors des cercles, écrivez $|U|$ moins la somme des comptes dans les sept régions.

Le centre est rempli d’abord parce que les chiffres donnés pour « $A$ et $B$ » comprennent des éléments appartenant aux trois ensembles.
:::

:::esempio{titolo="Trois langues dans un bureau"}
Dans un bureau de $60$ employés, $30$ parle anglais, $20$ parle français et $15$ parle allemand. $10$ parle anglais et français, $6$ parle anglais et allemand, $5$ parle français et allemand, et $3$ parle les trois langues. Le centre contient des employés $3$. Les régions pour exactement deux langues contiennent
$$
10 - 3 = 7,
\qquad
6 - 3 = 3,
\qquad
5 - 3 = 2
$$
employés. Les régions pour une langue donnée contiennent
$$
30 - 7 - 3 - 3 = 17,
\qquad
20 - 7 - 2 - 3 = 8,
\qquad
15 - 3 - 2 - 3 = 7
$$
Les travailleurs salariés, pour l’anglais, le français et l’allemand, respectivement. Les chiffres des sept régions correspondent à $47$, donc les employés de $60 - 47 = 13$ ne parlent aucune des trois langues. La formule syndicale donne le même nombre parce que $30 + 20 + 15 - 10 - 6 - 5 + 3 = 47$.

::venn{tipo="tre" nomi="I,F,T" elementi="a:17;b:8;c:7;ab:7;ac:3;bc:2;abc:3;u:13" titolo="Employés parlant anglais ($I$), français ($F$) et allemand ($T$), les régions étant remplies du centre vers l’extérieur"}

:::

:::definizione{#esattamente-uno-esattamente-due titolo="Au moins un, exactement un ou exactement deux"}
Dans les questions portant sur trois ensembles, les expressions suivantes se réfèrent à différents groupes de régions.

- L’appartenance à **au moins un** des trois ensembles signifie l’adhésion à l’union, qui couvre les sept régions au sein des cercles. Au bureau, cela représente les employés $47$.
- L’adhésion à **exactement un** se réfère aux trois régions -$A$ seulement, -$B$ seulement, -$C$ seulement. - Au bureau, cela représente les employés $17 + 8 + 7 = 32$.
- L’adhésion à **exactement deux** fait référence aux trois régions partagées par exactement deux ensembles, à l’exclusion du centre. Au bureau, cela représente les employés $7 + 3 + 2 = 12$.

La somme des trois effectifs correspondant à « exactement un », « exactement deux » et « les trois » est le cardinal de la réunion, puisque $32 + 12 + 3 = 47$. Dans la somme $|A| + |B| + |C|$, chaque élément appartenant à exactement deux ensembles est compté deux fois et chaque élément appartenant aux trois ensembles est compté trois fois. On obtient donc
$$
|A| + |B| + |C| = (\text{exactement un}) + 2 \cdot (\text{exactement deux}) + 3 \cdot (\text{les trois}) .
$$
En effet, au bureau, nous avons $30 + 20 + 15 = 65$ et $32 + 2 \cdot 12 + 3 \cdot 3 = 65$. Cette relation est utile lorsqu’une question donne les totaux pour les trois ensembles et demande combien d’éléments appartiennent exactement à deux d’entre eux.
:::

:::attenzione
La proposition « $10$ parle anglais et français » donne $|I \cap F|$, qui inclut ceux qui parlent aussi allemand. L’énoncé « $10$ ne parle *que* l’anglais et le français » fait référence à la région excluant le centre. Dans le premier cas, le numéro inscrit dans cette région est $10 - 3 = 7$. Dans la seconde, c’est $10$.
:::

## Cardinal minimal et maximal d’une intersection

::::teorema{#intersezione-minima-massima titolo="Nombre minimal et maximal d’éléments communs"}
Soient $A$ et $B$ soient des sous-ensembles d’un ensemble universel fini $U$. Le nombre d’éléments qu’ils possèdent en commun satisfait
$$
|A| + |B| - |U| \leq |A \cap B| \leq \min\big(|A|, |B|\big),
$$
où $\min$ indique le plus petit des deux nombres. Si $|A| + |B| - |U|$ est négatif, le minimum est $0$. Dans une classe d’étudiants de $30$, $20$ nom mathématiques et $18$ nom histoire comme un sujet favori. Ils peuvent en choisir plusieurs. Le nombre qui nomme les deux sujets est au moins $20 + 18 - 30 = 8$ et au plus $18$.

:::dimostrazione
L’union est contenue dans $U$, donc $|A| + |B| - |A \cap B| \leq |U|$, ce qui est équivalent à l’inégalité à gauche. L’intersection est contenue dans $A$ et $B$, donc elle n’a pas plus d’éléments que le plus petit des deux.
:::
::::

:::esempio{titolo="Déterminer un minimum à partir de pourcentages"}
Dans une entreprise, $75\%$ des employés utilisent un ordinateur et $45\%$ utilisent une imprimante. Si l’on prend $U$ pour représenter $100\%$, le pourcentage d’employés qui utilisent les deux types d’utilisation est au moins égal à
$$
75\% + 45\% - 100\% = 20\% .
$$
Le minimum est atteint lorsque chaque employé utilise au moins un des deux appareils. Le maximum, $45\%$, se produit lorsque tous ceux qui utilisent une imprimante utilisent également un ordinateur.
:::

## Méthodes rapides pour les questions de concours

:::osservazione{#metodi-rapidi titolo="Esquisser un diagramme pour dénombrer les éléments"}
Un diagramme esquissés dans la marge vous permet de résoudre un problème de comptage en quelques étapes.

- Dessiner deux ou trois cercles dans un rectangle et entrez d’abord dans le compte pour la région centrale.
- Remplissez les autres régions par soustraction, en travaillant du centre vers l’extérieur.
- Vérifier que les chiffres pour toutes les régions, y compris la région extérieure, correspondent au nombre total d’éléments.

Les choix de réponse inexacts découlent généralement d’erreurs reconnaissables. Un choix égal à $|U| - |A| - |B|$ vient de la soustraction de l’intersection deux fois. Un choix égal à $|A|$ au lieu de $|A| - |A \cap B|$ vient de la confusion « jouer au soccer » avec « jouer seulement au soccer ». Un résultat négatif ou un résultat supérieur au total indique une erreur. Une des causes possibles est le double comptage.
:::

:::osservazione{#metodi-rapidi-diagrammi titolo="Choisir un diagramme par élimination"}
Pour sélectionner le diagramme représentant trois catégories, examinez les trois paires une à la fois.

- Si une catégorie est contenue dans une autre, supprimer les diagrammes dans lesquels son cercle s’étend en dehors de l’autre cercle.
- Si deux catégories se disjointent, éliminez les diagrammes dans lesquels leurs cercles se chevauchent.
- Si un élément appartient aux trois catégories, éliminer les diagrammes sans une région commune aux trois cercles.

Un exemple concret suffit pour exclure un diagramme. L’existence d’un homme italien qui est médecin, par exemple, exclut chaque diagramme sans une région commune aux médecins, hommes et Italiens. Après deux ou trois vérifications, il ne reste généralement qu’un seul choix.
:::
