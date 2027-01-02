---
titolo: "Esprit critique"
sommario: "Déduire des conclusions à partir de données ou de contraintes et vérifier si un court texte permet de confirmer ou de réfuter une affirmation."
---

## Données et propositions

:::definizione{#dati-e-proposizioni titolo="Conséquence des informations fournies"}
Les **prémisses** sont les énoncés que la question suppose être vrai. Une **proposition** est une proposition qui peut être vraie ou fausse une fois la situation corrigée. Une situation est *compatible avec les prémisses* si elle satisfait à chaque prémisse. Une proposition est nécessairement vraie si elle est maintenue dans chaque situation de ce genre et nécessairement fausse si elle est fausse dans chacun d’eux.

Dans un passage, les prémisses peuvent apparaître en même temps que les détails de fond. La déduction commence par identifier qui ou ce que la proposition est et quels faits s’appliquent à eux. Si deux phrases se réfèrent à des groupes ou des périodes différents, les informations sur la première ne s’appliquent à la seconde que si le passage établit une connexion.
:::

:::esempio{titolo="Horaires et durée d’ouverture"}
Un laboratoire ouvre à 9 et ferme à 1 p.m. Une enquête commence à 11 heures et se déroule entièrement pendant les heures d’ouverture. Il dure au plus deux heures parce qu’il doit finir par 1 p.m. Il ne peut pas durer trois heures, ce qui placerait la fin à 2 p.m. Une durée de deux heures est conforme aux prémisses parce que le sondage pourrait être terminé exactement à l’heure de clôture. Une durée d’une heure correspond aussi aux faits. La durée réelle reste donc indéterminée.
:::

:::osservazione
La question est de savoir combien de situations il faut prendre en considération. Pour montrer qu’une proposition est *possible*, il suffit de trouver une situation dans laquelle elle est vraie et où tous les lieux sont conservés. Pour montrer qu’il est *nécessaire*, le raisonnement doit s’appliquer dans chaque situation de ce genre. Dans l’exemple des heures d’ouverture, la limite de deux heures suit directement l’heure de clôture et tient quelle que soit la durée. Une situation dans laquelle l’enquête dure deux heures montre seulement que la limite peut être atteinte.
:::

:::esempio{titolo="Informations complètes et incomplètes"}
Une salle contient exactement neuf chaises. Chaque chaise est d’une seule couleur, rouge ou bleu. Cinq sont rouges. Comme ces couleurs sont les seules possibilités, quatre chaises sont bleues. Si le total et le nombre de chaises rouges étaient donnés sans restriction sur les couleurs, les quatre autres chaises pourraient toutes être bleues, toutes vertes ou un mélange de couleurs. La liste complète des possibilités, ainsi que le total, détermine le nombre de chaises bleues.
:::

## Quantificateurs et ensembles

:::definizione{#quantificatori-e-insiemi titolo="Tous, aucun et au moins un"}
Un **quantificateur** indique le nombre d’éléments auxquels un bien s’applique. Soient $A$ et $B$ soient les sous-ensembles d’un univers $U$ dont les éléments satisfont à deux propriétés. Dire que chaque $A$ est un $B$ signifie que $A$ est contenu dans $B$, écrit $A\subseteq B$. Dire qu’aucun $A$ n’est un $B$ signifie que l’intersection $A\cap B$ est vide. Dire que certains $A$ sont des $B$ signifie que $A\cap B$ contient au moins un élément.

Une inclusion décrit où se trouvent les éléments de $A$, s’il y en a. Une proposition universelle est donc également compatible avec un $A$ vide. En conclusion, il faut une prémisse d’existence, comme les faits selon lesquels $A$ n’est pas vide et $A\subseteq B$.
:::

:::esempio{titolo="Inclusion et appartenance d’un élément connu"}
Tous les dossiers portant une étiquette bleue ont été répertoriés. Le dossier 12 porte une étiquette bleue. Soient $A$ l’ensemble des dossiers portant une étiquette bleue et $B$ celui des dossiers répertoriés. Puis $A\subseteq B$. Le dossier 12 appartient à $A$. Il appartient donc aussi à $B$. Au moins un dossier a donc été répertorié. Le texte n’exclut pas qu’un dossier portant une autre étiquette ait aussi été répertorié.

::venn{tipo="incluso" nomi="B,A" zone="ab" elementi="ab:12" titolo="Le dossier 12 appartient à A et donc aussi à B"}

:::

:::osservazione
La négation de «chaque $A$ est un $B$, nécessite au moins un $A$ en dehors de $B$. Par exemple, le fichier 35 marqué en bleu qui attend encore le catalogage suffirait à réfuter la règle sur les étiquettes, même si tous les autres fichiers marqués en bleu avaient été catalogués. La négation de «no $A$ est un $B$=» nécessite au moins un élément dans l’intersection. Un contre-exemple doit satisfaire toutes les prémisses encore en vigueur.
:::

:::esempio{titolo="Encadrement d’une quantité"}
Un groupe comprend au moins trois assistants et au plus cinq. Le nombre d’assistants $n$ satisfait à $3\leq n\leq 5$, donc il peut être 3, 4 ou 5, à condition que les autres faits permettent ces valeurs. L’énoncé «le groupe compte moins de cinq assistants» exclurait 5. En conclusion, le groupe compte exactement cinq assistants, ce qui nécessiterait un autre fait, par exemple un minimum de cinq.
:::

## Conditions et implications

:::definizione{#condizioni-e-implicazioni titolo="Conditions suffisantes et nécessaires"}
Soient $P$ et $Q$ soient deux propositions. Le **Incidence** $P\implies Q$ indique que chaque fois que $P$ est vrai, $Q$ est également vrai. Ici, $P$ est une condition *suffisante* pour $Q$, et $Q$ est une condition *nécessaire* pour $P$. La phrase «$P$» ne se translaté donc que si $Q$=» est translatée par $P\implies Q$. «$P$ si $Q$=» pointe dans la direction $Q\implies P$.

Si $P\implies Q$ est retenu et $Q$ est faux, alors $P$ est faux. En effet, si $P$ était vrai, $Q$ devrait être vrai aussi. Cette inférence est une **contraposition**. Quand tout ce qui est connu est que $Q$ est vrai, l’implication laisse ouverte à la fois la possibilité que $P$ est vrai et la possibilité qu’il soit faux.
:::

:::esempio{titolo="Condition d’accès"}
Une chambre peut être ouverte uniquement avec une carte d’accès autorisée. La proposition $P$ dit qu’une personne a ouvert la chambre. La proposition $Q$ indique qu’ils ont utilisé une carte d’accès autorisée. La règle donne $P\implies Q$. Si la personne a ouvert la chambre, elle a utilisé une carte autorisée. S’ils utilisaient une carte autorisée, la règle laisse le résultat ouvert. Une seconde serrure peut encore être verrouillée, par exemple. Dans cette situation, $Q$ est vrai et $P$ est faux, et la règle est toujours en vigueur.
:::

:::osservazione
L’expression « si et seulement si » traduit deux implications. Par exemple, une commande est finalisée si et seulement si elle a passé le contrôle avec succès et si le paiement a été reçu. Lorsqu’une commande est finalisée, ces deux conditions sont réunies. Réciproquement, la réussite du contrôle, *conjointement avec* la réception du paiement, suffit pour finaliser la commande.

En logique, « $P$ ou $Q$ » autorise les deux propositions à être vraies simultanément, sauf si le texte précise qu’il faut retenir *un seul* des deux cas. Si une règle permet aux demandeurs de fournir un reçu ou un code de transaction, la fourniture répond à l’exigence minimale. Si elle leur demande de choisir une seule méthode de soumission, les deux méthodes sont mutuellement exclusives. Le libellé de la règle détermine l’interprétation qui s’applique.
:::

## Contraintes et ordre

:::definizione{#vincoli-e-ordinamenti titolo="Situations possibles"}
Une **contrainte** limite les situations possibles. Dans un problème avec plusieurs contraintes, une situation est possible si elle satisfait tous les *en même temps*. Lorsqu’il y a peu de cas, il est utile de dresser la liste de ceux qui sont permis par certains faits et d’exclure ensuite ceux qui violent une deuxième condition. Un bien provient des prémisses s’il est détenu dans tous les autres cas.

Dans une séquence, «avant» est une relation de transit. Si $A$ est avant $B$ et $B$ est avant $C$, alors $A$ est avant $C$. L’expression «immédiatement avant» nécessite en outre des positions consécutives. La distance entre les deux positions est donc une deuxième condition.
:::

:::esempio{titolo="Ordonner quatre tâches"}
Quatre tâches distinctes $A$, $B$, $C$ et $D$ occupent quatre positions, en commençant par la première. $B$ vient immédiatement après $D$, alors que $A$ vient avant $D$. Et $C$ doit venir en dernier. Cela laisse les positions 1, 2 et 3 pour $A$, $D$ et $B$. Puisque $D$ nécessite une position avant elle et une autre après elle, il occupe la position 2. L’ordre est donc $A,D,B,C$.

Si la contrainte de placer $C$ en dernier est supprimée, la séquence $A,C,D,B$ devient réalisable. $A$ vient toujours avant $D$, et la paire $D,B$ occupe des positions consécutives. Le premier ordre montre que $D$ peut être deuxième, tandis que le second indique qu’il peut être troisième.
:::

:::esempio{titolo="Affectation à des places distinctes"}
Trois rendez-vous $L$, $M$ et $N$ sont attribués à trois chambres, une par chambre. $L$ peut utiliser uniquement les chambres 1 et 2. $N$ utilise la salle 3. $M$ peut également utiliser uniquement les chambres 1 et 2. Il y a deux affectations possibles.

| conférence 1 | conférence 2 | conférence 3 |
| --- | --- | --- |
| $L$ | $M$ | $N$ |
| $M$ | $L$ | $N$ |

Dans chaque allocation, soit $L$ soit $M$ utilise la salle 1. Cette disjonction découle donc des prémisses. L’attribution de la salle 1 à $L$ est simplement possible. Le tableau distingue les deux revendications sans introduire de préférences parmi les chambres.
:::

## Exceptions et champ d’application d’une règle

:::definizione{#eccezioni-e-ambito titolo="Portée et exceptions"}
Le **Portée** d’une règle est le groupe de personnes, d’objets ou de temps auxquels elle s’applique. Dans la phrase «les demandes non urgentes passent par un examen standard», la condition *non urgents* identifie les demandes soumises à la procédure. Pour déterminer ce qui arrive aux demandes urgentes, il faut voir si le passage prévoit également une procédure pour ces demandes ou les exclut expressément de l’examen standard.

La formulation telle que «la règle s’applique aux demandes non urgentes» définit le champ d’application, tandis que «les demandes urgentes sont exemptées de révision» fixe un résultat pour les demandes urgentes. Les dates font également partie de la portée. Si une règle s’applique à partir du lundi, les informations du vendredi précédent ne sont pas comprises dans la période spécifiée.
:::

:::esempio{titolo="Une condition applicable à deux groupes"}
Les visiteurs qui ne sont pas des fournisseurs utilisent l’entrée ouest. Les fournisseurs qui ont des livraisons prévues utilisent l’entrée nord. Une personne qui assiste à la visite est un fournisseur et a une livraison prévue. La deuxième règle s’applique à cette personne, de sorte que l’entrée désignée est la nord. Pour un fournisseur sans rendez-vous, le passage n’accorde aucune entrée. Le résultat pour ce fournisseur est indéterminé même si le passage donne une règle pour les fournisseurs avec des rendez-vous.
:::

:::osservazione
«Chaque poste a au moins une personne ayant de l’expérience» n’exige pas que chaque travailleur en poste ait de l’expérience. «Seuls les travailleurs du soir ont accès au stockage» implique que tout travailleur ayant de l’accès travaille en poste du soir. Un travailleur du soir peut encore manquer d’accès. Ainsi, «seule» limite le groupe qui peut avoir la propriété sans l’attribuer à chaque membre de ce groupe.
:::

:::esempio{titolo="Période d’observation"}
Un registre couvre les 3-7 juin et énumère chaque demande soumise à ces dates. Onze demandes sont présentées au cours de cette période et toutes sont complètes. «Chaque demande soumise du 3 au 7 juin était complète» fait suite au registre. La même proposition pour l’ensemble du mois de juin est indéterminée. Une demande incomplète datée du 12 juin la rendrait fausse et serait conforme au registre. Un mois au cours duquel les autres demandes seraient complètes serait également cohérent.
:::

## Vrai, faux ou impossible à déterminer

:::definizione{#vero-falso-indeterminato titolo="Les trois réponses possibles"}
Lorsqu’une question offre **Vrai**, **Faux** et **Impossible de déterminer**, le jugement est basé sur le passage. Il y a trois cas.

- **Vrai** si l’énoncé fait suite aux renseignements fournis. Elle peut être indiquée dans le passage ou établie par déduction.
- **Faux** si sa négation découle des faits. Le passage exclut toute situation dans laquelle la proposition serait vraie.
- **Impossible de déterminer** si les faits permettent au moins une situation dans laquelle l’énoncé est vrai et au moins une situation dans laquelle il est faux.

Pour le troisième arrêt, deux exemples entièrement spécifiés sont utiles. Les deux situations ne peuvent différer que par le fait manquant. Dans les deux cas, il faut préserver les quantités, les contraintes et la portée données.
:::

:::esempio{titolo="Deux heures d’arrivée possibles"}
Un ferry part à 8 h et prend au moins 40 minutes et au plus une heure. « Il arrive avant 8 h 30 est faux parce que le plus tôt est à 8 h 40. « Il arrive à 9 h parce que la durée maximale de l’arrivée est de 9 h. « Il arrive avant 8 h 50 ne peut être déterminé. Un passage de 45 minutes rend la proposition vraie, et un passage de 55 minutes le rend faux. Les deux durées correspondent aux limites données.
:::

:::osservazione
«Le passage nous permet d’exclure $P$, et le passage nous permet de conclure que $P$, ce sont des requêtes différentes. Trouver un contre-exemple cohérent exclut que $P$ est nécessairement vrai. Pour classer $P$ comme faux, sa négation doit être maintenue dans tous les cas. Dans l’exemple du traversier, un passage de 55 minutes exclut la nécessité d’arriver avant 8 h 50. Un passage à niveau de 45 minutes confirme que l’arrivée avant 8 h 50 est encore possible.
:::

:::esempio{titolo="Nier une proposition existentielle"}
Si une armoire contient exactement quatre dossiers et que tous sont fermés, «au moins un dossier est ouvert» est faux parce que chacun des quatre dossiers est fermé. Si le passage dit seulement que l’un des quatre dossiers est fermé, au moins l’un des trois autres pourrait être ouvert. Ils pourraient aussi tous être fermés. Dans ce cas, la même revendication ne peut être déterminée.
:::

## Affirmations fondées sur des données

:::definizione{#affermazioni-sui-dati titolo="Comparer des effectifs et des proportions"}
Un **effectif** indique le nombre d’unités. Une **proportion** exprime ce nombre par rapport à son total. La comparaison de deux chiffres répond à une question différente de la comparaison de leurs proportions. Lors du passage d’un groupe à un autre, le total pertinent pour chaque valeur doit donc être identifié.

Dans un tableau avec une valeur pour chaque groupe et période, une cellule se réfère à l’intersection de sa ligne et de sa colonne. Un total ne peut être interprété comme la somme des entrées que si les parties sont disjointes et épuisent le groupe, ou si le passage définit explicitement ce total de cette façon.
:::

:::esempio{titolo="Deux échantillons de tailles différentes"}
Lors d’une inspection illustrative, 15 composants d’un lot de 60 et 16 composants d’un lot de 80 ont subi un test supplémentaire. Le deuxième lot a plus de passes en termes absolus parce que $16>15$. Les deux proportions sont

$$
\frac{15}{60}=\frac{1}{4}=25\%, \qquad \frac{16}{80}=\frac{1}{5}=20\%.
$$

Le premier lot a donc la plus forte proportion. Les dénombrements établissent la comparaison entre les lots observés. Pour attribuer la différence au procédé de fabrication, il faudrait des renseignements qui isolent son effet des différences entre les matériaux, l’équipement et les conditions de mesure.
:::

:::osservazione
Deux dénombrements pour les catégories qui se chevauchent peuvent compter certains articles deux fois. Par exemple, si 12 visites par mois comprennent la salle principale et 8 comprennent la salle d’appoint, il y a 20 visites distinctes dans au moins une des deux chambres seulement si aucune visite ne comprend les deux. Si trois visites incluent les deux, il y a $12+8-3=17$ visites distinctes. Si le chevauchement est inconnu, la somme de 20 est la plus grande possible et le nombre exact demeure indéterminé.
:::

:::esempio{titolo="Déterminer une borne à partir de résultats incomplets"}
Vingt-quatre vérifications sont prévues pendant un quart de travail. Douze ont passé jusqu’à présent et cinq autres ont échoué. Ça laisse des chèques $24-12-5=7$. Même si les sept passes, il y aura des passes $12+7=19$. «Le poste pourrait avoir au moins 20 passes est donc faux. Le nombre final peut encore varier de 12 à 19.
:::

## Questions à plusieurs propositions

:::definizione{#combinazioni-di-proposizioni titolo="Évaluer les propositions séparément"}
Lorsqu’une question présente plusieurs propositions numérotées, chacune est évaluée en fonction des mêmes prémisses. Une proposition énumérée est un énoncé à évaluer et ne devient pas une prémisse pour les autres. Une réponse telle que «I et III seulement» indique que les deux propositions répondent au critère spécifié, tandis que les autres ne sont pas concernés.

Si le critère est «qui sont nécessairement vrais», une proposition qui ne peut être déterminée est exclue avec ceux qui sont faux dans les prémisses. Si le critère est «qui sont nécessairement faux», une proposition qui ne peut être déterminée est de nouveau exclue. Un changement de critère peut changer la réponse même si les prémisses demeurent les mêmes.
:::

:::esempio{titolo="Trois affirmations sur une même règle"}
Dans une association, tous les membres adultes peuvent voter. Au moins un membre adulte est présent. Le passage indique également que les visiteurs ne sont pas membres. Considérons les trois propositions I « Au moins un membre peut voter » ; II « Aucun membre adulte n’est présent » ; III « Chaque membre peut voter ».

| Proposition | Conclusion | Étape décisive |
| --- | --- | --- |
| I | Vrai | Le membre adulte présent peut voter. |
| II | Faux | Un membre adulte est déclaré présent. |
| III | Impossible de déterminer | Les droits de vote des membres mineurs ne sont pas précisés. |

Pour l’IMII, une association dont les membres sont tous des adultes satisfait à la demande. Une association avec au moins un membre qui est mineur et qui est interdit de voter correspond également aux prémisses, mais falsifie la réclamation. La réponse à «Ce qui est nécessairement vrai ? » est donc « Je ne suis que de ce fait. Car ‘Qui sont nécessairement faux?’La réponse est ‘II seulement.
:::

:::osservazione
« Quelle proposition est conforme aux prémisses ? » demande-t-il ce qui est possible. « Quelle proposition doit tenir ? » demande-t-il ce qui suit des prémisses. La réponse à «Quels sont les éléments qui ne peuvent être exacts ? » est la proposition dont *négation* est issue des prémisses. Pour les énoncés appariés, l’enregistrement du jugement pour chaque première aide à éviter de traiter les similitudes entre les options comme des implications logiques.
:::
