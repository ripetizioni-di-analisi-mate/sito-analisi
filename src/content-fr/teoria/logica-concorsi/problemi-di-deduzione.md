---
titolo: "Problèmes de déduction et grilles logiques"
sommario: "À partir d’indices, retrouver qui fait quoi en utilisant une grille logique. Résoudre des problèmes de placement en ligne ou autour d’une table, d’emploi du temps, de menteurs et de personnes qui disent la vérité, ou encore d’énoncés dont un nombre fixé est vrai."
---

## Qu’est-ce qu’un problème de déduction ?

:::definizione{#problema-di-deduzione titolo="Problème de déduction"}
Un **problème de déduction** décrit un groupe de personnes, les caractéristiques à leur attribuer (un emploi, une ville, un poste en ligne ou un jour de service), et une liste de **indices**, également appelé contraintes. Résoudre cela signifie trouver chaque mission qui satisfait chaque indice. Le problème précise presque toujours que les caractéristiques sont distinctes : chaque personne reçoit exactement une valeur d’une caractéristique donnée, et aucune personne ne partage cette valeur.

Si Anna, Bruno et Carla travaillent dans trois bureaux différents, l’état civil, le bureau des archives et le bureau des impôts, exactement l’un d’eux travaille dans chaque bureau. L’indice « Carla ne travaille ni dans l’état civil ni dans le bureau des impôts » ne lui laisse qu’un seul bureau possible, donc Carla travaille au bureau des archives.
:::

:::osservazione{#soluzione-unica titolo="Une ou plusieurs solutions"}
Les indices d’une question bien construite peuvent laisser une ou plusieurs tâches possibles. Dans le premier cas, la question est directe (« Qui travaille au bureau des impôts ? »). Dans la seconde, elle demande ce qui se trouve dans chaque solution, ou quelles informations supplémentaires détermineraient une seule. Deux solutions peuvent également différer seulement en détail la question ne se pose pas sur : si Luca et Nicola peuvent échanger le jus et l’eau, « Qui a le café ? » peut encore avoir une seule réponse.
:::

## Grilles logiques

:::definizione{#griglia-di-deduzione titolo="Grille logique"}
Un **grille logique** est une table à deux sens avec une rangée pour chaque personne et une colonne pour chaque valeur possible d’une caractéristique. Marquez une cellule -- si les indices excluent le match et ✓ s’ils l’établissent. La grille enregistre ce qui a déjà été déduit de sorte qu’il ne faut pas tous garder à l’esprit.

Trois amis, Davide, Elisa et Fabio, possèdent chacun un animal différent : un chat, un chien ou un perroquet. Davide n’a pas le chat, et Fabio n’a ni le chat ni le chien. Après l’entrée de ces indices, la grille semble comme suit.

| | chat | chien | perroquet |
| --- | --- | --- | --- |
| Davide | ✗ | | |
| Elisa | | | |
| Fabio | ✗ | ✗ | |
:::

::::teorema{#caselle-escluse-e-certe titolo="Règle des lignes et des colonnes"}
Si chaque personne a exactement une valeur et que chaque valeur appartient exactement à une personne, deux règles s’appliquent à une grille logique.

- Si toutes les cellules sauf une dans une rangée ou une colonne sont marquées --, la cellule restante doit être ✓.
- Si une cellule est ✓, toutes les autres cellules de sa rangée et de sa colonne doivent être ✓.

Dans la grille pour animaux de compagnie, la rangée de Fabio a deux --, donc Fabio a le perroquet. Par conséquent, la colonne de perroquet obtient un, dans les rangées pour Davide et Elisa.

:::dimostrazione
Chaque ligne contient exactement un ✓ parce que chaque personne n’a qu’une valeur. Si toutes les autres valeurs sont exclues, il ne reste qu’une seule. De même, chaque colonne contient exactement un ✓ parce que chaque valeur n’appartient qu’à une seule personne. Un ✓ exclut donc toutes les autres cellules dans sa colonne et sa rangée.
:::
::::

:::esempio{#propagazione-dei-vincoli titolo="Propagation des contraintes"}
L’application d’une règle produit un nouveau ✓ ou ✓, qui permet à son tour d’appliquer une autre règle. Ce processus s’appelle **propagation des contraintes**. Dans le problème des animaux, après que Fabio soit marqué ✓ pour le perroquet, la rangée de Davide a un -- pour le chat et le perroquet, donc Davide a le chien. La colonne de chat a maintenant un -- pour Davide et Fabio, donc le chat appartient à Elisa.

| | chat | chien | perroquet |
| --- | --- | --- | --- |
| Davide | ✗ | ✓ | ✗ |
| Elisa | ✓ | ✗ | ✗ |
| Fabio | ✗ | ✗ | ✓ |

Chaque étape utilise un seul indice ou règle. La grille est complète une fois que chaque ligne contient un ✓.
:::

:::definizione{#griglie-con-piu-categorie titolo="Grilles à deux caractéristiques"}
Avec deux caractéristiques, comme l’occupation et la ville, utilisez un tableau avec une rangée par personne et une colonne par caractéristique. Enregistrer les valeurs exclues à côté de lui. Un indice reliant des caractéristiques, telles que « l’enseignant vit à Rome », peut relier des informations sur l’une ou l’autre caractéristique à l’autre. Si le professeur vit à Rome et Giulia vit à Naples, alors Giulia n’est pas le professeur. Cette étape utilise la **contraposée** de l’indice : « si une personne est l’enseignant, alors cette personne vit à Rome » est équivalente à « si une personne ne vit pas à Rome, alors cette personne n’est pas l’enseignant ». L’équivalence entre une implication et son contraire est discutée dans le sujet sur les connexions, les négations et les implications.
:::

:::attenzione
L’indice « l’enseignant vit à Rome » ne dit *pas* que celui qui vit à Rome est l’enseignant, à moins que le problème précise qu’une seule personne vit dans chaque ville. Avec trois personnes dans trois villes différentes, les deux déclarations sont équivalentes. Avec quatre personnes dans seulement deux villes, l’une Rome, quelqu’un qui n’enseigne pas pourrait aussi vivre à Rome.
:::

## Placements en ligne

:::definizione{#disposizioni-in-fila titolo="Placements en ligne"}
Dans un **placement en ligne**, les personnes occupent des postes numérotés $1, 2, 3, \ldots$. Dans une ligne d’attente, la position $1$ appartient à la personne qui a servi en premier. Dans une rangée de chaises ou de places de stationnement, la position $1$ est la plus à gauche. Chaque indice devient une condition sur les numéros de position.

| indice | condition |
| --- | --- |
| « Bea est immédiatement derrière Ciro » | Position de Bea $=$ Position de Ciro $+ 1$ |
| « Dina est derrière Ezio » | Le numéro de position de Dina est supérieur à celui d’Ezio |
| « Ilda est à côté de Gianni » | les positions diffèrent par $1$ |
| « Lino est à une extrémité » | Lino est en première ou dernière position |

Le tableau exprime tous les indices sous la même forme afin qu’ils puissent être comparés.
:::

:::esempio{titolo="Quatre personnes dans une file d’attente"}
Gianni, Ilda, Lino et Mia attendent dans la file d’attente à un comptoir. Lino est à un bout de la ligne et devant Mia. Ilda est immédiatement derrière Gianni. Mia n’est pas à côté de Lino.

Puisque Lino est devant Mia, il ne peut pas être le dernier, donc il est le premier. Mia n’est pas à côté de Lino, donc elle est en position $3$ ou $4$. Si elle était en position $3$, les positions $2$ et $4$ seraient laissées pour Gianni et Ilda, mais ces positions ne sont pas consécutives. Mia est donc quatrième, Gianni deuxième et Ilda troisième. L’ordre est :
$$
\text{Lino},\ \text{Gianni},\ \text{Ilda},\ \text{Mia}.
$$
:::

:::attenzione
« Derrière » et « immédiatement derrière » sont différents indices. « Dina est derrière Ezio » tient même si d’autres personnes se tiennent entre eux, tandis que « Dina est immédiatement derrière Ezio » nécessite des positions consécutives. Dans la ligne Ezio, Aldo, Dina, la première proposition est vraie et la seconde est fausse.
:::

## Placement autour d’une table

:::definizione{#tavolo-rotondo titolo="Placement autour d’une table ronde"}
Dans les problèmes de table ronde, les sièges sont également espacés et tout le monde fait face au centre. Vue d’en haut, la personne immédiatement à la **droite** de quelqu’un occupe le siège suivant dans le sens antihoraire, et la personne immédiatement à sa **gauche** occupe le siège suivant dans le sens horaire. Avec un nombre pair de sièges, la personne *opposé* est à moitié les sièges loin. Avec six sièges, déplacez trois sièges.

Rotation de chacun par le même nombre de sièges ne change pas qui siège à côté de qui. La position d’une personne peut donc être fixée et tout le monde placé par rapport à cette personne. Numéroter les sièges $0, 1, 2, \ldots$ dans le sens antihoraire, en commençant par cette personne. Pour la personne sur le siège $k$, le siège à droite est $k + 1$ et le siège à gauche est $k - 1$. Après le dernier siège, la numérotation revient à $0$.
:::

:::esempio{titolo="Six personnes autour d’une table"}
Carlo, Dafne, Ennio, Fulvia, Gino et Ilda s’assoient autour d’une table ronde avec six sièges, face au centre. Fulvia est en face de Carlo. Dafne est à droite de Carlo. Gino est en face de Dafne. Ilda n’est pas à côté de Fulvia.

Placez Carlo dans le siège $0$. Fulvia, en face de lui, est au siège $3$, et Dafne, à sa droite, est au siège $1$. Gino est en face de Dafne, donc il est au siège $1 + 3 = 4$. Cela laisse les sièges $2$ et $5$. Le siège $2$ est à côté du siège $3$ de Fulvia, ilda est donc dans le siège $5$ et Ennio dans le siège $2$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" punti="0,-2,pieno;1.732,-1,pieno;1.732,1,pieno;0,2,pieno;-1.732,1,pieno;-1.732,-1,pieno" segmenti="0,-2,0,2;1.732,-1,-1.732,1;1.732,1,-1.732,-1" etichette="-0.4,-2.65,Carlo;2.05,-1.3,Dafne;2.05,1.15,Ennio;-0.45,2.4,Fulvia;-2.95,1.15,Gino;-2.75,-1.3,Ilda" xmin=-3.6 xmax=3.6 ymin=-3.1 ymax=2.9 legenda=0 titolo="Le tableau vu d’en haut. À partir de Carlo et dans le sens antihoraire, l’ordre est Dafne, Ennio, Fulvia, Gino et Ilda. Les segments encombrés rejoignent des paires de personnes assises les unes contre les autres"}

:::

:::attenzione
Dans la vue en haut, le côté droit de quelqu’un assis en haut de la table apparaît sur la gauche du lecteur. Dans le diagramme des six places, le voisin droit de Fulvia est Gino, attiré à gauche par la suite, car il suit son sens antihoraire. Pour cette raison, déterminer à droite et à gauche en utilisant la convention dans le sens antihoraire plutôt que les positions sur la page.
:::

## Horaires et roulements de travail

:::definizione{#turni-e-calendari titolo="Horaires et roulements de travail"}
Dans un problème de programmation, les jours ou les créneaux horaires ont un ordre fixe et peuvent être traités comme des positions dans une ligne, avec lundi comme position $1$, mardi comme position $2$, et ainsi de suite. « immédiatement derrière », et « deux jours consécutifs » à « deux postes adjacents ». Si chaque personne travaille plusieurs quarts, mettez les jours dans les colonnes d’un tableau et inscrivez la personne en service dans chaque colonne.

Supposons qu’Aldo, Bruno et Ciro couvrent six nuits, deux chacune, et que personne ne travaille les nuits consécutives. Celui qui travaille lundi ne peut pas travailler mardi. Un seul indice de ce genre exclut donc cette personne le jour précédent et le lendemain.
:::

:::esempio{titolo="Quatre collègues sur quatre jours"}
Ornella, Piero, Teresa et Ugo travaillent au bureau un par jour du lundi au jeudi. Ornella ne travaille ni lundi ni jeudi. Piero travaille le lendemain d’Ornella. Teresa travaille après Ugo. Teresa ne travaille pas mardi.

Ornella travaille le mardi ou le mercredi. Si elle travaillait mercredi, Piero travaillerait jeudi, partant lundi et mardi pour Ugo et Teresa. Teresa devrait travailler mardi parce qu’elle travaille après Ugo, en contredisant le dernier indice. Ainsi, Ornella travaille le mardi et Piero le mercredi. Depuis Teresa travaille après Ugo, Ugo travaille lundi et Teresa jeudi.
:::

## Personnes qui disent la vérité et menteurs

:::definizione{#veri-e-bugiardi titolo="Les deux types d’interlocuteurs"}
Dans les problèmes **personne qui dit la vérité et menteur**, chaque personne est l’un des deux types : un **personne qui dit toujours la vérité** dit toujours quelque chose de vrai et un **menteur** dit toujours quelque chose de faux. Il s’ensuit qu’une proposition est vraie si et seulement si son orateur est un véridique. Cette règle permet de raisonner des propositions aux types d’orateurs et vice versa.

Si Lucio est un vendeur de vérité et dit « Mirta est une menteuse », alors Mirta est une menteuse. Si Lucio est un menteur, sa proposition est fausse, donc Mirta est une vraie trafiquante.
:::

::::teorema{#metodo-per-ipotesi titolo="Raisonnement par hypothèse et contradiction"}
Pour déterminer le type de personne, supposons que la personne soit un véridique et en déduit les conséquences. Si cela conduit à une contradiction, avec quelqu’un qui doit être à la fois un véridique et un menteur, l’hypothèse est fausse et la personne d’origine est un menteur. S’il n’y a pas de contradiction, testez aussi l’hypothèse opposée. Si une seule hypothèse permet une affectation uniforme, le type de cette personne est déterminé. La solution complète est unique s’il y a exactement une attribution cohérente de types à tous.

:::dimostrazione
Chaque personne est soit un vendeur de vérité ou un menteur et ne peut pas être les deux. Si l’hypothèse « cette personne est un vendeur de vérité » conduit à une contradiction, elle ne peut être vraie. Seule l’autre possibilité reste.
:::
::::

:::esempio{titolo="Deux affirmations sur les interlocuteurs"}
Marco dit, « Nadia est une menteuse ». Nadia dit, « Marco et moi sommes du même type ».

Supposons que Marco soit un menteur. Sa proposition est fausse, donc Nadia est un vendeur de vérité. Sa proposition doit donc être vraie, ce qui rendrait Marco un vrai-bénéfice comme elle, en contradiction avec l’hypothèse. Marco est donc un **personne qui dit toujours la vérité** et Nadia est un **menteur**. Comme un contrôle, la proposition de Nadia est fausse parce que les deux sont différents types, en accord avec Nadia mensonge.
:::

:::osservazione{#frasi-ricorrenti titolo="Trois affirmations récurrentes"}
Certaines propositions se produisent fréquemment. Chacun a une conséquence fixe qui peut être obtenue en testant les deux types possibles pour le haut-parleur.

- Personne ne peut dire «je suis un menteur». Un vendeur de vérité dirait quelque chose de faux et un menteur quelque chose de vrai, et il n’est pas possible non plus.
- Si $X$ dit « $Y$ est un vendeur de vérité », alors $X$ et $Y$ sont du même type. Si $X$ dit « $Y$ est un menteur », ce sont des types différents. Un vérificateur décrit correctement $Y$, alors qu’un menteur attribue le type opposé.
- Si $X$ dit « $Y$ et moi sommes du même type », $Y$ est un vérificateur de vérité quel que soit le type de $X$. Si $X$ est un vendeur de vérité, $Y$ est du même type et donc un vendeur de vérité. Si $X$ est un menteur, $Y$ est un type différent de $X$ et donc encore une fois un véridique.

Ces conséquences établissent souvent le type de personne sans devoir tester des hypothèses.
:::

## Qui est le responsable ? Affirmations contradictoires<span id="qui-a-fait-ça--affirmations-contradictoires"></span>

:::definizione{#affermazioni-contraddittorie titolo="Affirmations contradictoires"}
Deux affirmations sont **contradictoires** si l’une est la négation de l’autre, donc l’une est vraie et l’autre fausse. « Bruno l’a fait » et « Bruno ne l’a pas fait » sont contradictoires. La proposition d’une personne et l’affirmation d’une autre personne « cette personne ment » sont également contradictoires parce que la seconde dit que la première est fausse. La négation des énoncés composés est traitée dans le sujet des liens, des négations et des implications.
:::

:::teorema{#chi-e-stato titolo="Problèmes à nombre fixé d’affirmations vraies"}
Dans de nombreux problèmes, une personne a effectué une action, plusieurs personnes chacune font une proposition, et le problème spécifie combien d’affirmations sont vraies, par exemple en disant « exactement une est fausse ». Une paire contradictoire contient exactement une vraie et une fausse proposition, qui détermine combien d’affirmations restantes sont vraies. S’il n’y a pas de paires contradictoires, testez chaque coupable possible et comptez les propositions vraies. Le coupable est la personne pour laquelle le comte est d’accord avec le problème.

Cette méthode fonctionne parce que chaque énoncé est vrai ou faux et, une fois le coupable fixé, la valeur de vérité de chaque énoncé est déterminée.
:::

:::esempio{titolo="Une seule affirmation fausse"}
Exactement un des Aldo, Bruno, Carlo et Dino a laissé la fenêtre du bureau ouverte. Aldo dit : « Bruno l’a fait ». Bruno dit : « Carlo l’a fait ». Carlo dit : « Bruno ment ». Dino dit : « Je ne l’ai pas fait ». Exactement une des quatre propositions est fausse.

Les propositions de Bruno et Carlo sont contradictoires, l’une d’entre elles est donc la seule fausse. Aldo et Dino disent donc la vérité, et la proposition d’Aldo implique que **Bruno** l’a fait. Si Bruno l’a fait, sa propre proposition est fausse et les trois autres sont vraies.

| coupable | Aldo | Bruno | C’est un peu comme ça. | Dino | faux |
| --- | --- | --- | --- | --- | --- |
| Aldo | F | F | T | T | $2$ |
| Bruno | T | F | T | T | $1$ |
| C’est un peu comme ça. | F | T | F | T | $2$ |
| Dino | F | F | T | F | $3$ |
:::

## Questions portant sur les réponses proposées

:::definizione{#necessariamente-vera titolo="Nécessaire, possible ou impossible"}
Lorsque les indices admettent plusieurs solutions, les questions utilisent trois expressions avec des significations précises.

- Une proposition est **nécessairement vrai** si elle est vraie dans *chaque* solution.
- Une proposition *pourrait être vrai* si elle est vraie dans au moins une solution.
- Une proposition *impossible* si elle est fausse dans chaque solution.

Alfio, Bruna et Cora attendent dans la file. Alfio n’est pas le premier, et Bruna est devant Cora. Les deux solutions sont Bruna, Alfio, Cora et Bruna, Cora, Alfio. Ainsi, « Bruna est premier » est nécessairement vrai, « Alfio est dernier » pourrait être vrai, et « Cora est premier » ne peut pas être vrai.
:::

:::osservazione{#informazione-aggiuntiva titolo="Information supplémentaire"}
Une autre question courante se pose : « Quel autre élément d’information détermine la solution ? » Énumérez toutes les solutions aux indices originaux et vérifiez combien de solutions restent sous chaque option. L’option correcte en laisse exactement une. Une option vrai dans chaque solution n’apporte aucune information. Dans la ligne avec Alfio, Bruna et Cora, « Cora est deuxième » laisse une seule solution. « Bruna est premier » découle déjà des indices et laisse les deux solutions.
:::

## Méthodes rapides pour les questions chronométrées

:::osservazione{#vincolo-piu-forte titolo="Commencer par la contrainte la plus forte"}
Lire tous les indices et appliquer-les dans un ordre précis.

- D’abord appliquer des indices fixant une valeur : « Gina est troisième », « Ugo est au premier étage » ou « le manager est au quatrième étage ».
- Ensuite, utilisez ceux qui établissent une relation fixe entre deux personnes : « immédiatement derrière », « en face » ou « le lendemain ». Une paire qui a besoin de positions consécutives n’a que quelques placements possibles. Listez-les tous.
- Enfin, utilisez les exclusions (« n’est pas la première », « n’est pas la première ») pour éliminer les placements restants qui les violent.

À une table ronde, fixer la personne la plus souvent mentionnée. Dans les problèmes de vérité-délégué et de menteur, commencez par les propositions récurrentes qui déterminent le type d’une personne sans une hypothèse.
:::

:::osservazione{#provare-le-opzioni titolo="Tester les réponses une à une"}
Les choix de réponse réduisent le nombre de cas à examiner. Dans une question de « qui l’a fait ? », chaque option donne un coupable possible, donc comptez les vraies propositions pour chacune. Dans une question « Qui est troisième ? », mettez la personne nommée par chaque option à la troisième place et vérifiez si les indices peuvent être satisfaits. Pour exclure une option « nécessairement vraie », une solution dans laquelle l’énoncé est faux suffit : c’est un contre-exemple.

De mauvaises options découlent souvent d’erreurs récurrentes : échanger à droite et à gauche à une table, lire « derrière » comme « immédiatement derrière », ou inverser un indice. Une option telle que « l’information est insuffisante » n’est correcte que lorsque deux solutions ont été trouvées qui donnent des réponses différentes.
:::

:::osservazione{#schema-a-margine titolo="Schémas à tracer dans la marge"}
Chaque type de problème a un diagramme qui prend quelques secondes pour dessiner dans la marge.

- Pour les personnes qui ont des caractéristiques, utilisez une grille avec ✓ et ✓.
- Pour les lignes et les classements, utilisez une rangée de boîtes numérotées.
- Pour les tables, dessinez un cercle avec les sièges et une flèche montrant un mouvement dans le sens antihoraire, ce qui correspond à la droite de la personne assise.
- Pour les quarts, utilisez une table avec un jour par colonne.
- Pour les problèmes de vendeurs de vérité et de menteurs et les questions « qui l’a fait ? », utilisez une table avec une hypothèse ou un coupable par rang et la valeur de vérité T ou F pour chaque énoncé.

Vérifier la solution par rapport au diagramme en examinant chaque indice à son tour.
:::
