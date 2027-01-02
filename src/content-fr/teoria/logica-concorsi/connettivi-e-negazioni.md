---
titolo: "Connecteurs logiques, négations et implications"
sommario: "Combiner des propositions à l’aide de « non », « et », « ou », « si… alors » et « si et seulement si ». Nier un énoncé composé, traduire un énoncé courant en notation logique et reconnaître des propositions équivalentes dans un test."
---

## Propositions et valeurs de vérité

:::definizione{#proposizione titolo="Proposition"}
Une **proposition** est une proposition qui est soit vraie ou fausse, sans troisième possibilité. Sa **valeur de vérité** est T (vrai) ou F (faux). Nous indiquons les propositions par lettres majuscules telles que $A$, $B$ et $C$.

- « Turin est au Piémont » est une vraie proposition.
- « Un an a $13$ mois » est une fausse proposition.
- « Fermez la porte » et « Quelle heure est-il ? » ne sont pas des propositions parce qu’aucune commande ni aucune question n’est vraie ou fausse.

Dans ce genre de question logique, chaque proposition dans le passage est une proposition. La question se pose de savoir quelles autres propositions sont vraies ou fausses lorsque la proposition donnée est vraie.
:::

:::definizione{#proposizioni-composte titolo="Propositions composées et tables de vérité"}
Une proposition **composée** est formée en associant des propositions plus simples avec des mots comme « pas », « et », « ou », « si... alors » et « si et seulement si », appelé **connecteurs**. La valeur de vérité d’une proposition composée dépend uniquement des valeurs de vérité de ses parties. La proposition « Anna est au bureau et Bruno est en vacances » se compose des propositions $A$ = « Anna est au bureau » et $B$ = « Bruno est en vacances ».

Deux propositions donnent quatre cas possibles, TT, TF, FT et FF. Trois propositions donnent huit. Un tableau qui énumère tous les cas et la valeur de vérité de la proposition composée dans chaque cas est appelé une **table de vérité**. Les tables de vérité indiquent quand une proposition est vraie et comparons deux propositions ligne par ligne.
:::

## Négation, conjonction et disjonction

:::definizione{#negazione titolo="Négation"}
La **négation** de $A$, écrit $\lnot A$ et lu « pas $A$ », est vrai lorsque $A$ est faux et faux lorsque $A$ est vrai.

| $A$ | $\lnot A$ |
| --- | --- |
| T | F |
| F | T |

La négation de « Le magasin est ouvert » est « Le magasin n’est pas ouvert », qui peut également être écrit comme « Il n’est pas vrai que le magasin est ouvert ». Exactement une d’une proposition et sa négation est vraie. Négatif une proposition deux fois donne la proposition originale, donc « Il n’est pas vrai que le magasin n’est pas ouvert » est équivalent à « Le magasin est ouvert ».
:::

:::attenzione
Une proposition à l’extrême opposée n’est *pas* sa négation. La négation de « Le café est chaud » est « Le café n’est pas chaud ». La proposition « Le café est froid » est différente parce que le café tiède fait à la fois « Le café est chaud » et « Le café est froid » faux. Une proposition et sa négation ont toujours des valeurs de vérité opposées, donc « Le café est froid » n’est pas la négation de « Le café est chaud ».
:::

:::definizione{#congiunzione titolo="Conjonction"}
Le **conjonction** de $A$ et $B$, écrit $A \land B$ et lu « $A$ et $B$ », est vrai lorsque $A$ et $B$ sont à la fois vrais et faux dans tous les autres cas.

| $A$ | $B$ | $A \land B$ |
| --- | --- | --- |
| T | T | T |
| T | F | F |
| F | T | F |
| F | F | F |

La déclaration « Luca a un permis de conduire et une voiture » est fausse si Luca a un permis de conduire et n’a pas de voiture. Lorsqu’un avis de demande rejoint les exigences avec « et », les demandeurs doivent satisfaire à toutes ces exigences.
:::

:::definizione{#disgiunzione-inclusiva titolo="Disjonction inclusive"}
La **disjonction** de $A$ et $B$, écrit $A \lor B$ et lu « $A$ ou $B$ », est vrai lorsqu’*au moins une* des deux propositions est vraie, y compris lorsque les deux sont vraies. Il est faux seulement lorsque $A$ et $B$ sont tous les deux faux.

| $A$ | $B$ | $A \lor B$ |
| --- | --- | --- |
| T | T | T |
| T | F | T |
| F | T | T |
| F | F | F |

Ce « ou » s’appelle **inclusive** et signifie « ou » en logique, sauf indication contraire du texte. Un avis qui admet « quiconque a un diplôme ou cinq années de service » admet aussi ceux qui satisfont aux deux exigences et exclut seulement ceux qui ne satisfont pas.
:::

:::definizione{#disgiunzione-esclusiva titolo="Disjonction exclusive"}
La **disjonction exclusive** « $A$ ou $B$, mais pas les deux » est vrai lorsque *exactement un* des deux propositions est vrai. Elle ne diffère de « ou » inclusive que dans la première rangée, où $A$ et $B$ sont tous les deux vrais.

| $A$ | $B$ | $A \lor B$ | $A$ ou $B$, mais pas les deux |
| --- | --- | --- | --- |
| T | T | T | F |
| T | F | T | T |
| F | T | T | T |
| F | F | F | F |

Sur les tests, « ou » exclusif est indiqué par « mais pas les deux » ou des expressions telles que « seulement l’un des deux ». La déclaration « Le prix va à Giulia ou Marco, mais pas les deux » exclut le cas dans lequel les deux gagnent. Sans cette qualification, « ou » est inclusive.
:::

## Énoncés équivalents et lois de De Morgan

:::definizione{#equivalenza-logica titolo="Propositions équivalentes"}
Deux propositions composées sont **équivalent** si elles ont la même valeur de vérité dans chaque cas, c’est-à-dire si leurs tables de vérité sont d’accord rang par rang. Nous écrivons $P \equiv Q$. Des énoncés équivalents disent la même chose en des mots différents, donc quand un test demande « Quel énoncé équivaut à... ? » la réponse est l’option avec le même tableau de vérité que l’énoncé donné. Par exemple, par double négation, « il n’est pas vrai que Paolo n’est pas au bureau » est équivalent à « Paolo est au bureau ».
:::

:::teorema{#de-morgan titolo="Lois de De Morgan"}
$$
\lnot (A \land B) \equiv \lnot A \lor \lnot B,
\qquad
\lnot (A \lor B) \equiv \lnot A \land \lnot B .
$$
La négation d’une conjonction est la disjonction des négations. La négation d’une disjonction est la conjonction des négations. On échange « et » et « ou », puis on nie chaque proposition.

| $A$ | $B$ | $A \land B$ | $\lnot (A \land B)$ | $\lnot A \lor \lnot B$ |
| --- | --- | --- | --- | --- |
| T | T | T | F | F |
| T | F | F | T | T |
| F | T | F | T | T |
| F | F | F | T | T |

Une conjonction est fausse dès qu’une de ses propositions est fausse. Sa négation affirme donc qu’au moins l’une d’elles est fausse, soit $\lnot A \lor \lnot B$. Les deux dernières colonnes du tableau coïncident. On vérifie la seconde loi de la même façon.
:::

:::esempio{titolo="Nier une conjonction ou une disjonction"}
- La négation de « Marco parle anglais et allemand » est « Marco ne parle pas anglais ou il ne parle pas allemand ». Il suffit que Marco ne parle pas l’une des deux langues pour que la proposition initiale soit fausse.
- La négation de « Ce soir, Ilaria va au cinéma ou au théâtre » est « Ce soir, Ilaria ne va pas au cinéma et ne va pas au théâtre ». On peut aussi écrire « Ce soir, Ilaria ne va ni au cinéma ni au théâtre ».
:::

:::attenzione
Pour nier « $A$ et $B$ », il serait incorrect d’écrire « *non* $A$ et non $B$ ». Si Marco parle anglais mais ne parle pas allemand, les propositions « Marco parle anglais et allemand » et « Marco ne parle ni anglais ni allemand » sont toutes deux fausses. Une proposition et sa négation ne peuvent être fausses ensemble. La seconde proposition ne peut donc pas être la négation de la première. La réponse « non $A$ et non $B$ » est souvent proposée dans les tests pour cette raison.
:::

:::osservazione{#negazione-quantificatori titolo="Énoncés contenant « tous », « certains » et « aucun »"}
Le chapitre sur les syllogismes et les quantificateurs présente les règles de négation des énoncés contenant « tous », « certains » et « aucun ». Par exemple, la négation de « Tous les employés sont présents » est « Au moins un employé est absent ». Choisir « Aucun employé n’est présent » est une erreur fréquente, car cette affirmation est beaucoup plus forte.
:::

## Implication et équivalence

:::definizione{#implicazione titolo="Implication"}
L’**implication** « si $A$, alors $B$ », notée $A \Rightarrow B$, est fausse dans *un seul* cas, lorsque $A$ est vrai et $B$ est faux. La proposition $A$ est l’**antécédent** et la proposition $B$ est le **conséquent**.

| $A$ | $B$ | $A \Rightarrow B$ |
| --- | --- | --- |
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

La promesse « S’il fait beau demain, nous irons à la plage » n’est rompue que dans un cas, s’il fait beau demain et que nous n’allons pas à la plage. S’il ne fait pas beau demain, la condition prévue par la promesse ne se réalise pas. Quoi que nous fassions, la promesse n’est pas rompue. C’est pourquoi les deux dernières lignes du tableau indiquent « vrai ».
:::

:::osservazione{#lettura-implicazione titolo="Que peut-on déduire d’une implication ?"}
Supposons vraie la proposition « Si Anna gagne le concours, elle déménagera à Rome ».

- Si Anna gagne le concours, elle déménagera à Rome.
- Si Anna ne déménage pas à Rome, elle n’a pas gagné le concours, car autrement elle aurait déménagé.
- Si Anna déménage à Rome, on ne peut rien conclure sur le concours, car elle a pu déménager pour d’autres raisons.
- Si Anna ne gagne pas le concours, on ne peut pas savoir si elle déménagera.

Les inférences valides et non valides sont discutées dans le sujet sur les conditions nécessaires et suffisantes.
:::

:::definizione{#doppia-implicazione titolo="Équivalence logique"}
L’**équivalence** « $A$ si et seulement si $B$ », notée $A \Leftrightarrow B$, est vraie lorsque $A$ et $B$ ont la *même* valeur de vérité, c’est-à-dire lorsque les deux propositions sont vraies ou qu’elles sont toutes deux fausses.

| $A$ | $B$ | $A \Leftrightarrow B$ |
| --- | --- | --- |
| T | T | T |
| T | F | F |
| F | T | F |
| F | F | T |

L’équivalence revient à affirmer conjointement les deux implications $A \Rightarrow B$ et $B \Rightarrow A$. « La prime est versée si et seulement si l’objectif est atteint » signifie que la prime est versée lorsque l’objectif est atteint et ne l’est pas dans le cas contraire. L’équivalence et le « ou » exclusif ont des valeurs de vérité opposées à chaque ligne. La négation de « soit $A$, soit $B$, mais pas les deux » est donc « $A$ si et seulement si $B$ ».
:::

## Négation d’une implication

:::teorema{#negazione-implicazione titolo="Négation d’une implication"}
$$
\lnot (A \Rightarrow B) \equiv A \land \lnot B .
$$
Une implication est fausse uniquement lorsque $A$ est vrai et $B$ est faux. C’est précisément ce cas que sa négation affirme. La négation d’une implication est donc une **conjonction**, sans « si » ni « alors ». La négation de « S’il pleut, Carlo prend le bus » est « Il pleut et Carlo ne prend pas le bus ».
:::

:::attenzione
Pour nier « si $A$, alors $B$ », il serait incorrect d’écrire « si $A$, alors *non* $B$ ». Un jour où il ne pleut pas, « S’il pleut, Carlo prend le bus » et « S’il pleut, Carlo ne prend pas le bus » sont deux implications vraies, car leur antécédent est faux. Une proposition et sa négation ne peuvent être vraies ensemble. La seconde proposition ne peut donc pas être la négation de la première.
:::

:::teorema{#implicazione-come-disgiunzione titolo="Écrire une implication sous forme de disjonction"}
$$
A \Rightarrow B \equiv \lnot A \lor B .
$$

| $A$ | $B$ | $A \Rightarrow B$ | $\lnot A$ | $\lnot A \lor B$ |
| --- | --- | --- | --- | --- |
| T | T | T | F | T |
| T | F | F | F | F |
| F | T | T | T | T |
| F | F | T | T | T |

Les deux propositions sont fausses dans le même cas, quand $A$ est vrai et $B$ est faux, donc ils ont la même table de vérité. La proposition « Si Mario sort, il prend son parapluie » est donc équivalente à « Mario ne sort pas ou il prend son parapluie ». Cette forme nous permet de reconnaître une implication écrite sans « si » et de la rejeter en utilisant les lois de De Morgan, parce que $\lnot (\lnot A \lor B) \equiv A \land \lnot B$.
:::

## Réciproque, inverse et contraposée

:::definizione{#inversa-contraria-contronominale titolo="Réciproque, inverse et contraposée"}
À partir d’une implication $A \Rightarrow B$, on peut construire trois autres implications.

- La **réciproque** $B \Rightarrow A$ échange l’antécédent et le conséquent.
- L’**inverse** $\lnot A \Rightarrow \lnot B$ nie l’antécédent et le conséquent.
- La **contraposée** $\lnot B \Rightarrow \lnot A$ les échange et les nie.

Pour la proposition « Si Giorgio habite à Naples, il habite en Campanie », la réciproque est « Si Giorgio habite en Campanie, il habite à Naples », l’inverse est « Si Giorgio n’habite pas à Naples, il n’habite pas en Campanie » et la contraposée est « Si Giorgio n’habite pas en Campanie, il n’habite pas à Naples ». Ces trois propositions figurent souvent parmi les réponses à la question « Quel énoncé est équivalent à… ? »
:::

:::teorema{#contronominale titolo="Équivalence entre une implication et sa contraposée"}
Une implication est équivalente à sa contraposée,
$$
A \Rightarrow B \equiv \lnot B \Rightarrow \lnot A ,
$$
tandis que sa réciproque et son inverse sont équivalentes entre elles, sans être en général équivalentes à l’implication initiale.

| $A$ | $B$ | $A \Rightarrow B$ | réciproque $B \Rightarrow A$ | inverse $\lnot A \Rightarrow \lnot B$ | contraposée $\lnot B \Rightarrow \lnot A$ |
| --- | --- | --- | --- | --- | --- |
| T | T | T | T | T | T |
| T | F | F | T | T | F |
| F | T | T | F | F | T |
| F | F | T | T | T | T |

Les colonnes de $A \Rightarrow B$ et de sa contraposée sont identiques. Celles de la réciproque et de l’inverse en diffèrent aux deuxième et troisième lignes. La proposition « Si Giorgio habite à Naples, il habite en Campanie » et sa contraposée « Si Giorgio n’habite pas en Campanie, il n’habite pas à Naples » sont vraies. La réciproque « Si Giorgio habite en Campanie, il habite à Naples » est fausse si Giorgio habite à Salerne.

::venn{tipo="incluso" zone="u" nomi="Campanie,Naples" etichetteNomi="Campanie,Naples" universo=1 titolo="Naples se trouve en Campanie. Toute personne habitant hors de la Campanie, dans la zone grisée, habite donc aussi hors de Naples. Une personne qui habite en Campanie peut toutefois habiter ailleurs qu’à Naples."}

:::

## Du langage courant aux connecteurs logiques

:::osservazione{#solo-se titolo="« Si », « seulement si », « il suffit que » et « il faut que »"}
Lorsqu’il est employé seul, « si » introduit l’antécédent, même lorsque celui-ci se trouve en fin de phrase. Ainsi, « Luca prend la voiture s’il pleut » signifie « s’il pleut, alors Luca prend la voiture ».

« Seulement si » introduit le conséquent. Par conséquent, « $A$ seulement si $B$ » signifie $A \Rightarrow B$. « Elena entre dans la salle des serveurs seulement si elle a son badge » signifie « si Elena entre dans la salle des serveurs, alors elle a son badge ». Le fait d’avoir son badge ne garantit pas qu’elle entre. L’énoncé ne permet donc pas de déduire « si Elena a son badge, alors elle entre ».

- « $B$ si $A$ », « il suffit que $A$ pour que $B$ » et « $A$ est une condition suffisante de $B$ » expriment la même implication $A \Rightarrow B$.
- « $A$ seulement si $B$ », « $B$ est requis pour $A$ » et « $B$ est une condition nécessaire de $A$ » expriment la même implication $A \Rightarrow B$.

Le chapitre sur les conditions nécessaires et suffisantes explique le lien entre ces formules et les conditions correspondantes.
:::

:::osservazione{#a-meno-che titolo="À moins que"}
L’énoncé « $A$ sauf $B$ » signifie « si non $B$, puis $A$, » qui est $\lnot B \Rightarrow A$. L’expression de l’implication comme disjonction donne l’équivalent "$A$ ou $B$". En italien, "un meno che" ("à moins") est souvent suivi de "non", qui n’exprime pas de négation ici. L’énoncé « Le vol part à 18\:00 à moins qu’il ne soit brumeux » signifie « s’il n’est pas brouillé, alors le vol part à 18\:00 ». Par le contra positif, si le vol ne part pas à 18\:00, alors c’est brouillé.
:::

:::osservazione{#ne-ne-e-ma titolo="« Ni… ni », « mais » et « il est faux que »"}
- « Ni $A$ ni $B$ » ne signifie « ni $A$ ni $B$ », c’est-à-dire $\lnot A \land \lnot B$, qui, selon les lois de De Morgan, est la négation de « $A$ ou $B$ ». La proposition « Ni Chiara ni Enrico ne viennent dîner » n’est vraie que si aucun d’entre eux ne vient.
- « Mais », « cependant » et « alors » ont les mêmes conditions de vérité que « et ». L’énoncé « Sara a étudié mais n’a pas réussi l’examen » est la conjonction $A \land \lnot B$, avec $A$ = « Sara a étudié » et $B$ = « Sara a réussi l’examen ». Le mot « mais » ne fait que signaler un contraste entre les deux parties.
- « Il n’est pas vrai que... » nie toute la proposition qui suit. L’énoncé « Il n’est pas vrai que Sara a étudié mais n’a pas réussi l’examen » est $\lnot (A \land \lnot B)$, qui par les lois de De Morgan est équivalent à $\lnot A \lor B$, c’est-à-dire, à « si Sara a étudié, puis elle a réussi l’examen ».
:::

:::esempio{titolo="Traduire l’énoncé, puis le nier"}
La mention « Le colis arrivera d’ici vendredi seulement s’il est expédié aujourd’hui » signifie « si le colis arrivera d’ici vendredi, alors il est expédié aujourd’hui », car « seulement si » introduit les conséquences. Par la règle pour ne pas avoir une implication, sa négation est « Le paquet arrivera d’ici vendredi et il n’est pas expédié aujourd’hui ».
:::

## Tautologies et contradictions

:::definizione{#tautologie-contraddizioni titolo="Tautologie et contradiction"}
Une **tautologie** est une proposition composée qui est vraie dans tous les cas, quelles que soient les valeurs de vérité de ses propositions de composants. Une **contradiction** est une proposition composée qui est fausse dans tous les cas. Dans la dernière colonne de la table de vérité, une tautologie n’a que des T et une contradiction n’a que des F.

| $A$ | $\lnot A$ | $A \lor \lnot A$ | $A \land \lnot A$ |
| --- | --- | --- | --- |
| T | F | T | F |
| F | T | T | F |

La proposition « Il pleuvra demain ou il ne pleuvra pas demain » est vraie quel que soit le temps, donc c’est une tautologie. La proposition « Il pleut demain et il ne pleut pas demain » est une contradiction. Une proposition comme « Il pleuvra demain », vrai dans certains cas et faux dans d’autres, n’est ni une tautologie ni une contradiction.
:::

:::esempio{titolo="Vérification à l’aide d’une table de vérité"}
La proposition $(A \land B) \Rightarrow A$ est une tautologie.

| $A$ | $B$ | $A \land B$ | $(A \land B) \Rightarrow A$ |
| --- | --- | --- | --- |
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | T |

Une implication n’est fausse que lorsque son antécédent est vrai et que sa conséquence est fausse. Quand $A \land B$ est vrai, $A$ est vrai aussi, donc ce cas ne se présente jamais. La proposition $(A \lor B) \Rightarrow A$, par contre, n’est pas une tautologie parce que lorsque $A$ est faux et $B$ est vrai, son antécédent est vrai et sa conséquence est fausse.
:::

:::osservazione{#tautologie-ed-equivalenze titolo="Tautologies et équivalences"}
Deux propositions $P$ et $Q$ sont équivalentes exactement quand $P \Leftrightarrow Q$ est une tautologie, car une biconditionnalité n’est vraie que dans les lignes où $P$ et $Q$ ont la même valeur de vérité. Par exemple, puisqu’une implication est équivalente à son contraire, la proposition $(A \Rightarrow B) \Leftrightarrow (\lnot B \Rightarrow \lnot A)$ est une tautologie.
:::

## Méthodes rapides pour les tests de logique

:::osservazione{#metodi-rapidi titolo="Méthodes rapides pour les tests de logique"}
De nombreuses questions sur les connectifs et la négation peuvent être résolues sans écrire la table de vérité entière.

- **Notes symboliques dans la marge**. Attribuer une lettre à chaque simple relevé, par exemple $L$ = « Laura est en vacances ». Traduire le texte en symboles, appliquer la règle, et traduire le résultat en mots.
- **Le faux cas**. La négation d’une proposition décrit exactement les cas dans lesquels la proposition est fausse. Une implication n’est fausse que lorsque son antécédent est vrai et que sa conséquence est fausse. Une conjonction est fausse quand au moins une partie est fausse. Une disjonction n’est fausse que lorsque chaque partie est fausse.
- **Forme des choix de réponses**. La négation d’une implication est vraie exactement quand l’antécédent est vrai et que la conséquence est fausse. Éliminer tout choix dont les valeurs de vérité diffèrent de ce modèle. Dans les questions d’équivalence, l’implication $A \Rightarrow B$ est équivalente à $\lnot B \Rightarrow \lnot A$ et $\lnot A \lor B$. L’inverse et l’inverse sont des dissidents communs.
- **Contre-exemple**. Une option peut être exclue en trouvant un cas où l’énoncé donné est vrai et l’option est fausse.

Les négations les plus courantes sont résumées dans le tableau suivant.

| énoncé | négation |
| --- | --- |
| $A$ et $B$ | pas $A$ ou pas $B$ |
| $A$ ou $B$ | ni $A$ ni $B$ |
| si $A$ puis $B$ | $A$ et non $B$ |
| $A$ si et seulement si $B$ | $A$ ou $B$, mais pas les deux |
| $A$ ou $B$, mais pas les deux | $A$ si et seulement si $B$ |
:::

:::esempio{titolo="Résoudre une question en cherchant le cas qui rend l’énoncé faux"}
Déterminer la négation de "Si Laura est en vacances, Piero remplit pour elle" parmi les choix "Laura n’est pas en vacances et Piero remplit pour elle," "Si Laura est en vacances, Piero ne remplit pas pour elle," "Laura «Si Laura n’est pas en vacances, Piero ne le remplit pas pour elle», et «Laura est en vacances et Piero le remplit pour elle». Les deux choix avec «si» sont des implications, donc nous pouvons immédiatement les exclure. La proposition originale est fausse seulement lorsque Laura est en vacances et Piero ne remplit pas pour elle, de sorte que parmi les trois autres conjonctions, sa négation est «Laura est en vacances et Piero ne remplit pas pour elle».
:::
