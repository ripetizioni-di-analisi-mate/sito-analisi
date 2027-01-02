---
titolo: "Syllogismes et quantificateurs"
sommario: "Interpréter et nier les énoncés contenant « tous », « aucun » ou « certains ». Déterminer quels énoncés peuvent être simultanément vrais ou faux et utiliser des diagrammes de Venn pour vérifier si une conclusion découle nécessairement des prémisses."
---

## Quantificateurs

:::definizione{#quantificatori titolo="Quantificateurs universel et existentiel"}
De nombreuses questions d’essai concernent un **catégorie** de personnes ou de choses (demandeurs, bureaux, trains) et disent combien de ses membres ont une propriété particulière. Les mots qui indiquent cette quantité sont appelés **quantificateurs**.

- Le **quantificateur universel** s’applique à *chaque* membre de la catégorie. On l’exprime par « tous », « chaque » ou « tout » et, dans les énoncés négatifs, par « aucun ».
- Le **quantificateur existentiel** porte sur *au moins un* élément de la catégorie. Les formulations usuelles sont « certains », « un certain », « au moins un », « il existe » ou « il y a ».

« Tous les guichets sont ouverts » est un énoncé universel. Il suffit donc d’un seul guichet fermé pour qu’il soit faux. « Il existe un guichet ouvert » est un énoncé existentiel. Il suffit donc d’un seul guichet ouvert pour qu’il soit vrai.
:::

:::osservazione{#alcuni-in-senso-logico titolo="« Certains » signifie « au moins un »"}
En logique, « certains » signifie *au moins un, éventuellement tous*. La phrase « Certains employés parlent anglais » est vraie si un seul employé parle anglais. Elle est aussi vraie si tous le parlent. Dans la conversation, « certains » suggère souvent que d’autres ne sont pas concernés. Dans un test de logique, cette information supplémentaire n’est pas donnée. On peut donc déduire « Au moins un employé parle anglais » de « Certains employés parlent anglais ». En revanche, on ne peut pas en déduire « Certains employés ne parlent pas anglais ».
:::

:::osservazione{#categorie-non-vuote titolo="Catégories contenant au moins un élément"}
La place traditionnelle de l’opposition suppose que la catégorie de sujets compte au moins un membre. Dans les questions qui permettent des catégories vides, la désignation d’une catégorie n’établit pas qu’elle a un membre. Par exemple, « Certains officiers de quart de nuit ont un permis de conduire » suit « Tous les officiers de quart de nuit ont un permis de conduire » si au moins un officier travaille ce poste. La question peut indiquer explicitement les informations requises, par exemple en disant « Il y a des livres $12$ sur l’étagère ».
:::

## Les quatre formes d’énoncés

:::definizione{#forma-universale-affermativa titolo="Tous les A sont B"}
« Tous les $A$ sont $B$ » signifie que chaque élément de la catégorie $A$ appartient aussi à la catégorie $B$. Dans un diagramme de Venn, le cercle représentant $A$ est inclus dans celui qui représente $B$. La proposition ne dit rien sur les membres de $B$ en dehors de $A$, donc « Tous les membres des Carabinieri ont passé un examen médical » ne signifie pas que tous ceux qui ont passé un examen médical sont membres des Carabinieri.

::venn{tipo="incluso" zone="a,ab" nomi="B,A" titolo="Tous les $A$ sont $B$. Les régions colorées peuvent contenir des éléments. Aucune partie de $A$ ne se situe hors de $B$."}

:::

:::definizione{#forma-universale-negativa titolo="Aucun A n’est B"}
« Aucun $A$ n’est $B$ » signifie que les deux catégories n’ont aucun élément commun. Les deux cercles sont disjoints. La proposition fonctionne dans les deux sens, donc « aucun médecin du département n’est un résident » et « aucun résident n’est un médecin du département » disent la même chose.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" titolo="$A$ n’est pas $B$. Les deux catégories n’ont aucun élément commun"}

:::

:::definizione{#forma-particolare-affermativa titolo="Certains A sont B"}
« Certains $A$ sont $B$ » signifie qu’au moins un élément appartient à la fois à $A$ et à $B$. Sur le diagramme, le symbole $\times$ marque l’intersection, qui doit contenir au moins un élément. Les autres régions peuvent être vides ou non. Cette proposition fonctionne aussi dans les deux sens, donc « Certains touristes sont français » est l’équivalent de « Certains Français sont des touristes », parce que les deux affirment l’existence d’un touriste français.

::venn{zone="a,ab,b" nomi="A,B" elementi="ab:×" titolo="Certains $A$ sont $B$. Le symbole $\times$ indique que le chevauchement contient au moins un membre"}

:::

:::definizione{#forma-particolare-negativa titolo="Certains A ne sont pas B"}
L’énoncé « Certains $A$ ne sont pas $B$ » indique qu’au moins un membre de $A$ se trouve en dehors de $B$. On place le symbole $\times$ dans la partie de $A$ située hors de $B$. Contrairement à -No $A$ est $B$, et -Certains $A$ sont $B$,, cette proposition ne peut pas être inversée. -Certains diplômés ne sont pas des gestionnaires, peut être vrai dans un bureau où tous les gestionnaires sont des diplômés, donc cela ne signifie pas -Certains gestionnaires ne sont pas des diplômés.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:×" titolo="Certains $A$ ne sont pas $B$. Au moins un membre de $A$ se trouve à l’extérieur de $B$"}

:::

:::osservazione{#frasi-equivalenti titolo="Énoncés équivalents dans les questions de concours"}
Deux déclarations sont **équivalent** lorsqu’elles sont vraies dans exactement les mêmes situations. Les avis d’examen et les questions d’examen utilisent de nombreux libellés différents pour les quatre formes.

| formulation de la question | forme |
| --- | --- |
| Chaque $A$ est un $B$ ; celui qui est un $A$ est un $B$ ; seulement $B$ sont $A$ | Tous les $A$ sont $B$ |
| $A$ est $B$ ; $B$ est $A$ ; il n’y a pas $A$ qui est $B$ | $A$ n’est pas $B$ |
| Au moins un $A$ est un $B$ ; il y a un $A$ qui est un $B$ ; certains $B$ sont $A$ | Certains $A$ sont $B$ |
| Tous les $A$ ne sont pas $B$ ; au moins un $A$ n’est pas un $B$ | Certains $A$ ne sont pas $B$ |

L’énoncé « Seuls les employés de cinq ans de service peuvent demander un transfert » signifie que toute personne admissible à demander un transfert doit être un employé de cinq ans de service. Il est donc équivalent à «Toute personne qui peut demander un transfert est un employé de cinq ans de service». L’orientation de l’implication avec «seulement» est traitée en détail dans le sujet sur les conditions nécessaires et suffisantes.
:::

## Nier des énoncés quantifiés

:::teorema{#negazione-quantificatori titolo="Négations des quatre formes"}
La **négation** d’un énoncé est vraie exactement lorsque cet énoncé est faux. Les négations des quatre formes sont les suivantes.

| énoncé | négation |
| --- | --- |
| Tous les $A$ sont $B$ | Certains $A$ ne sont pas $B$ (au moins un $A$ n’est pas un $B$) |
| Certains $A$ ne sont pas $B$ | Tous les $A$ sont $B$ |
| $A$ n’est pas $B$ | Certains $A$ sont $B$ (au moins un $A$ est un $B$) |
| Certains $A$ sont $B$ | $A$ n’est pas $B$ |

Un énoncé universel est faux dès qu’un seul élément constitue un contre-exemple. Un seul guichet fermé suffit à rendre faux l’énoncé « Tous les guichets sont ouverts ». Sa négation est donc « Au moins un guichet n’est pas ouvert ». De même, « Aucun candidat n’est arrivé en retard » est faux dès qu’un candidat est arrivé en retard.
:::

:::attenzione
Il serait incorrect de nier « Tous les $A$ sont $B$ » en écrivant « *Aucun* $A$ n’est $B$ ». Dans un bureau de $10$ employés dont $7$ sont diplômés, « Tous les employés sont diplômés » et « Aucun employé n’est diplômé » sont deux énoncés faux. Deux énoncés faux ne peuvent être la négation l’un de l’autre. « Aucun employé n’est diplômé » ne convient donc pas. La négation correcte est « Au moins un employé n’est pas diplômé ». Elle est vraie dans ce bureau.
:::

:::esempio{titolo="Nier une propriété composée"}
La proposition « Tous les candidats admis ont réussi à la fois l’écrit et l’oral » est universelle. Sa négation affirme qu’il existe au moins un candidat admis qui n’a *pas* réussi les deux épreuves. D’après les lois de De Morgan étudiées dans le chapitre sur les connecteurs, « non (écrit et oral) » équivaut à « non écrit ou non oral », avec un « ou » inclusif. La négation est donc « Au moins un candidat admis a échoué à l’écrit ou à l’oral, ou aux deux ».
:::

## Carré logique des oppositions

:::definizione{#quadrato-logico titolo="Propositions contradictoires, contraires et subcontraires"}
Le **carré logique des oppositions** classe les paires d’énoncés des quatre formes portant sur les mêmes catégories $A$ et $B$, selon qu’ils peuvent être vrais ensemble ou faux ensemble. Les tableaux du carré supposent que la catégorie sujet $A$ contient au moins un élément.

- Deux propositions sont **contradictoires** si elles ne peuvent être ni vraies ensemble ni fausses ensemble. Chacune est alors la négation de l’autre.
- Deux propositions sont **contraires** lorsqu’elles ne peuvent être vraies ensemble mais peuvent être fausses ensemble.
- Deux propositions sont **subcontraires** lorsqu’elles peuvent être vraies ensemble mais ne peuvent être fausses ensemble.

| paire | relation | toutes deux vraies | toutes deux fausses |
| --- | --- | --- | --- |
| Tous les $A$ sont $B$ / Certains $A$ ne sont pas $B$ | contradictoires | non | non |
| Aucun $A$ n’est $B$ / Certains $A$ sont $B$ | contradictoires | non | non |
| Tous les $A$ sont $B$ / Aucun $A$ n’est $B$ | contraires | non | oui |
| Certains $A$ sont $B$ / Certains $A$ ne sont pas $B$ | subcontraires | oui | non |

Les propositions « Tous les trains sont à l’heure » et « Aucun train n’est à l’heure » sont contraires. Elles sont toutes deux fausses un jour où certains trains sont à l’heure et d’autres en retard. Les propositions « Certains trains sont à l’heure » et « Certains trains ne sont pas à l’heure » sont subcontraires. Elles sont toutes deux vraies un jour où certains trains sont à l’heure et d’autres en retard.
:::

:::teorema{#vero-e-falso-nel-quadrato titolo="Déductions possibles selon la valeur de vérité de chacune des quatre formes"}
Quand l’une des quatre formes est connue pour être vraie ou fausse, le tableau donne les valeurs de vérité des trois autres. Le symbole ? signifie que la valeur de vérité est indéterminée.

| énoncé donné | Tous les $A$ sont $B$ | $A$ n’est pas $B$ | Certains $A$ sont $B$ | Certains $A$ ne sont pas $B$ |
| --- | --- | --- | --- | --- |
| « Tous les $A$ sont $B$ » est vrai | T | F | T | F |
| « Tous les $A$ sont $B$ » est faux | F | ? | ? | T |
| « Aucun $A$ n’est $B$ » est vrai | F | T | F | T |
| « Aucun $A$ n’est $B$ » est faux | ? | F | T | ? |
| « Certains $A$ sont $B$ » est vrai | ? | F | T | ? |
| « Certains $A$ sont $B$ » est faux | F | T | F | T |
| « Certains $A$ ne sont pas $B$ » est vrai | F | ? | ? | T |
| « Certains $A$ ne sont pas $B$ » est faux | T | F | T | F |

Chaque rangée suit les relations dans le carré d’opposition et la convention que $A$ a au moins un membre. Par exemple, si -Tous les $A$ sont $B$-- est vrai, chaque membre de $A$ appartient également à $B$. Puisque $A$ a au moins un membre, -Certains $A$ sont $B$, est vrai. -Certains $A$ sont $B$, est appelé le **subalterne** de, tout $A$ sont $B$. Si, à la place,,Certains $A$ sont $B$, est vrai, les autres membres de $A$ peuvent être à l’intérieur ou à l’extérieur de $B$, c’est pourquoi les premières et dernières cellules de cette ligne contiennent ?.
:::

## Le syllogisme

:::definizione{#sillogismo titolo="Syllogisme"}
Un **syllogisme** est un argument composé de deux énoncés quantifiés appelés **prémisses** et d’un troisième énoncé appelé **conclusion**. Les prémisses partagent une catégorie, la **moyen terme**, qui n’apparaît pas dans la conclusion. Dans le syllogisme

- Tous les inspecteurs sont des fonctionnaires ;
- tous les fonctionnaires ont réussi un concours ;
- par conséquent, tous les inspecteurs ont réussi un concours,

le terme moyen est «fonctionnaires», et la conclusion lie les deux autres catégories, «inspecteurs» et «personnes ayant passé un concours».
:::

:::definizione{#sillogismo-valido titolo="Syllogisme valide"}
Un syllogisme est **valide** si sa conclusion est vraie dans *chaque* situation où les prémisses sont vraies. Ainsi, dans un syllogisme valide, il n’y a pas de situation avec de vrais prémisses et une fausse conclusion. Un syllogisme invalide admet au moins une telle situation, appelée un **contre-exemple**.

Les questions d’essai posent la conclusion « nécessairement » des prémisses, c’est-à-dire la conclusion qui rend le syllogisme valide. La vérité réelle des prémisses est sans importance parce que nous les acceptons comme vraies et ne vérifions que ce qui suit. Le syllogisme « Tous les chats peuvent nager ; Fufi est un chat ; par conséquent, Fufi peut nager » est valide même si la première prémisse est fausse.
:::

## Syllogismes valides

:::teorema{#schemi-validi titolo="Formes valides courantes"}
Les syllogismes suivants sont valables pour tout choix de catégories $A$, $B$ et $C$. Le terme moyen est $B$.

| première prémisse | deuxième prémisse | conclusion |
| --- | --- | --- |
| Tous les $A$ sont $B$ | Tous les $B$ sont $C$ | Tous les $A$ sont $C$ |
| Tous les $A$ sont $B$ | $B$ n’est pas $C$ | $A$ n’est pas $C$ |
| Certains $A$ sont $B$ | Tous les $B$ sont $C$ | Certains $A$ sont $C$ |
| Certains $A$ sont $B$ | $B$ n’est pas $C$ | Certains $A$ ne sont pas $C$ |
| Tous les $B$ sont $A$ | Certains $B$ sont $C$ | Certains $A$ sont $C$ |

La première forme est valide parce que si le cercle pour $A$ se trouve à l’intérieur de celui pour $B$ et que le cercle pour $B$ se trouve à l’intérieur de celui pour $C$, alors le cercle pour $A$ se trouve à l’intérieur de celui pour $C$. La seconde est valide parce que $A$ se trouve à l’intérieur de $B$ et $B$ n’a pas de membres en commun avec $C$, donc $A$ n’a pas de membres en commun avec $C$. Dans les trois dernières formes, considérez l’élément dont la prémisse contenant « certains » garantit l’existence. Les prémisses indiquent à quelles catégories il appartient.

::venn{tipo="tre" zone="abc,bc,c" nomi="A,B,C" titolo="Tous les $A$ sont $B$ et tous les $B$ sont $C$. La seule région de $A$ qui peut contenir des membres se trouve à l’intérieur de $C$"}

::venn{tipo="tre" zone="ab,b,c" nomi="A,B,C" titolo="Tous les $A$ sont $B$ et aucun $B$ n’est $C$. La seule région de $A$ pouvant contenir des membres se trouve à l’extérieur de $C$"}

:::

:::esempio{titolo="Prémisse contenant « certains »"}
Des prémisses « Certains employés de l’état civil sont syndiqués » et « Tous les syndiqués reçoivent le bulletin », on déduit que certains employés de l’état civil reçoivent le bulletin. En effet, au moins un employé de l’état civil est syndiqué. Puisqu’il est syndiqué, cet employé reçoit le bulletin. Il existe donc un employé de l’état civil qui reçoit le bulletin. On ne peut pas conclure que tous les employés de l’état civil le reçoivent, car les non-syndiqués pourraient ne pas le recevoir.

::venn{tipo="tre" zone="a,ac,abc,bc,c" nomi="état civil,synd.,bulletin" etichetteNomi="état civil,synd.,lettre d’information" elementi="abc:×" titolo="La région des syndiqués qui ne reçoivent pas le bulletin est vide. Le syndiqué $\times$ travaillant à l’état civil se trouve donc dans la région commune aux trois catégories."}

:::

:::teorema{#sillogismi-con-un-individuo titolo="Syllogismes portant sur un individu"}
Lorsqu’une seule personne est concernée par une prémisse, les deux formulaires suivants sont valides.

- Si tous les $A$ sont $B$ et Anna est un $A$, alors Anna est un $B$.
- Si tous les $A$ sont $B$ et Anna n’est pas un $B$, alors Anna n’est pas un $A$.

La deuxième forme est valide parce que si Anna était un $A$, elle serait aussi un $B$ par la première prémisse. Ainsi, « Paolo ne travaille pas dans le département des ventes » suit « Tous les employés du département des ventes ont une voiture d’entreprise » et « Paolo n’a pas de voiture d’entreprise ». Le même raisonnement s’applique avec une prémisse négative. Si aucun membre du club n’est mineur et que Giulia est mineure, alors Giulia n’est pas membre.
:::

## Vérification de la validité par des diagrammes et des contre-exemples

:::definizione{#diagramma-delle-premesse titolo="Diagramme des prémisses"}
Pour vérifier un syllogisme, dessinez trois cercles d’intersecting, un pour chaque catégorie, et lisez les prémisses un à la fois.

- Une prémisse contenant « tous » ou « aucun » indique quelles régions sont *vide*. « Tous les $A$ sont des $B$ » rend vides les régions de $A$ extérieures à $B$. « Aucun $A$ n’est $B$ » rend vides les régions communes à $A$ et à $B$.
- Une prémisse contenant « certains » garantit l’existence d’*au moins un* élément. Après avoir identifié les régions que les prémisses universels rendent vides, placez un $\times$ dans la région qui doit contenir ce membre. Si deux régions sont possibles, placez la marque sur leur frontière commune pour montrer qu’au moins une d’entre elles contient le membre.

Dans les diagrammes, les régions vides restent blanches et les autres sont colorées. La conclusion suit nécessairement si elle peut déjà être lue à partir du diagramme. Pour « Tous les $A$ sont $C$ », chaque région colorée de $A$ doit être à l’intérieur de $C$. Pour « Certains $A$ sont $C$ », un $\times$ doit être à l’intérieur de $A$ et $C$. La méthode fonctionne parce que le diagramme représente toutes les situations compatibles avec les prémisses.
:::

:::osservazione{#controesempio titolo="Recherche d’un contre-exemple"}
Pour écarter une conclusion, une situation concrète unique avec de vrais prémisses et une conclusion fausse suffit. Étant donné les prémisses « Tous les chats sont des mammifères » et « Tous les chiens sont des mammifères », la conclusion « Tous les chats sont des chiens » est fausse dans le monde réel même si les prémisses sont vraies. Par conséquent, la forme « Tous les $A$ sont $B$, tous les $C$ sont $B$, donc tous les $A$ sont $C$ » **est non valide**. Pour trouver un contre-exemple, remplacer les catégories de la question par des catégories familières, comme les animaux, les chiffres ou les villes.

::venn{tipo="tre" zone="ac,bc,c" nomi="chats,chiens,mammifères" etichetteNomi="chats,chiens,mammifères" titolo="Contre-exemple. Les chats et les chiens appartiennent tous deux à la catégorie des mammifères et n’ont aucun membre en commun."}

:::

:::osservazione{#schemi-non-validi titolo="Formes non valides courantes"}
Les formulaires suivants apparaissent fréquemment dans les questions d’essai. Chacun a un contre-exemple, de sorte que la conclusion énoncée ne suit pas des prémisses.

- **Milieu non distribué**. « Tous les $A$ sont $B$ » et « Tous les $C$ sont $B$ » n’impliquent pas « Tous les $A$ sont $C$ ». L’exemple avec les chats, les chiens et les mammifères est un contre-exemple.
- **Deux prémisses particuliers**. De « certains $A$ sont $B$ » et « certains $B$ sont $C$ », on ne peut pas déduire que « certains $A$ sont $C$ ». Certains nombres pairs sont des multiples de $3$ et certains multiples de $3$ sont impairs, mais aucun nombre pair n’est impair.
- **Deux prémisses négatifs**. « No $A$ is $B$ » et « No $B$ is $C$ » ne signifient pas « No $A$ is $C$ ». Aucun chat n’est un poisson et aucun poisson n’est un mammifère, mais tous les chats sont des mammifères.
- **Affirmation du conséquent**. « Tous les $A$ sont $B$ » et « Luca est un $B$ » n’impliquent pas « Luca est un $A$ ». Tous les médecins ont des diplômes et Luca a un diplôme, mais Luca pourrait être un ingénieur.
- **Négation de l’antécédent**. « Tous les $A$ sont $B$ » et « Marco n’est pas un $A$ » n’impliquent pas « Marco n’est pas un $B$ ». Tous les membres du club paient des frais et Marco n’est pas un membre, mais il peut payer les frais d’invité.

Les deux dernières erreurs apparaissent également dans le sujet sur les conditions nécessaires et suffisantes, où « Tous $A$ sont $B$ » correspond à l’implication « si quelqu’un est un $A$, alors ils sont un $B$ ».
:::

:::esempio{titolo="Conclusion qui ne découle pas des prémisses"}
« Tous les employés du premier étage ont des diplômes » et « Tous les employés à temps partiel ont des diplômes » n’impliquent pas « Certains employés du premier étage travaillent à temps partiel ». Dans le diagramme, la région commune aux trois cercles est colorée, de sorte qu’elle peut contenir des membres. Comme aucune des deux installations ne place un $\times$ là-bas, il peut aussi être vide. Un bureau où le personnel du premier étage travaille à plein temps peut rendre les prémisses vrais et la conclusion fausse.

::venn{tipo="tre" zone="ab,abc,bc,b" nomi="1° p.,diplômés,temps partiel" etichetteNomi="1er étage,diplômés,temps partiel" titolo="Les régions où travaillent les employés du premier étage et à temps partiel à l’extérieur des diplômés sont vides. La région commune aux trois catégories peut être vide ou non vide"}

:::

## Méthodes rapides pour les questions de concours

:::osservazione{#metodi-rapidi titolo="Stratégies pour les QCM"}
Quelques étapes récurrentes aident à répondre rapidement aux questions sur les quantificateurs.

- **Réécrire les prémisses en utilisant les quatre formes**. « Seulement $B$ sont $A$ » devient « Tous $A$ sont $B$ » et « pas tous » devient « Certains... ne sont pas ». Une fois les prémisses réécrits, la forme de l’argument devient claire.
- **Utiliser le tableau des négations**. La négation d’une proposition contenant « tous » s’écrit à l’aide de « au moins un … ne … pas », tandis que celle d’une proposition affirmative contenant « certains » fait intervenir « aucun ». On peut donc éliminer d’emblée les réponses qui remplacent « tous » par « aucun ».
- **Dessiner trois cercles dans la marge**. Marquez les régions rendues vides par « tous » et « aucun », puis indiquez $\times$ pour « certains ». Comparez chaque réponse au diagramme.
- **Recherchez un contre-exemple pour chaque option**. Une option fausse dans une situation compatible avec les prémisses ne suit pas nécessairement et peut être éliminée. Les catégories familières, comme les animaux ou les nombres, suffisent.
- **Vérifier la direction**. « Tous les $A$ sont $B$ » ne peuvent pas être inversés pour donner « Tous les $B$ sont $A$ », alors que « Aucun $A$ est $B$ » et « Certains $A$ sont $B$ » travaillent dans les deux sens.

À partir de deux prémisses particuliers ou de deux prémisses négatifs, il n’y a pas de proposition reliant les deux termes externes. Si tel est le cas, la bonne réponse est donc une option telle que « aucune des conclusions proposées », si elle est proposée. Pour une question demandant « quelle proposition ne peut être vraie », cherchez une option qui contredit une conclusion valide.
:::
