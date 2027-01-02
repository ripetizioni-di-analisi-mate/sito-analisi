---
titolo: "Conditions nécessaires et suffisantes"
sommario: "Distinguer une condition suffisante d’une condition nécessaire, reconnaître les conditions à la fois nécessaires et suffisantes et écrire chaque implication dans le bon sens. Vérifier la validité des déductions et résoudre des questions sur les chaînes d’implications, les règles et les conditions d’admission."
---

## Conditions suffisantes

:::definizione{#condizione-sufficiente titolo="Condition suffisante"}
Un **énoncé**, ou proposition, est une phrase vraie ou fausse, comme « il pleut aujourd’hui » ou « Marco a le permis de conduire ». Étant donnés deux énoncés $A$ et $B$, on dit que $A$ est une **condition suffisante** de $B$ si, chaque fois que $A$ est vrai, $B$ l’est aussi. On exprime cette relation par « si $A$, alors $B$ ». C’est une **implication**. L’énoncé $A$ en est l’*antécédent* et $B$ en est le *conséquent*. Dans les questions de concours, une même implication peut s’exprimer de plusieurs façons.

- « si $A$, alors $B$ » ou « si $A$, $B$ »
- « $A$ suffit pour $B$ » ou « $A$ est une condition suffisante de $B$ »
- « chaque fois que $A$, $B$ » ou « quand $A$, $B$ »

Dans l’énoncé « Si un colis pèse plus de $20$ kg, un supplément est facturé », un poids supérieur à $20$ kg suffit pour que le supplément soit facturé. Si nous savons qu’un colis pèse $25$ kg, nous pouvons conclure que le supplément s’applique à ce colis sans avoir besoin d’autres informations.
:::

:::teorema{#quando-e-falsa titolo="Quand une implication est-elle fausse ?"}
L’implication « si $A$, alors $B$ » n’est fausse que dans un seul cas, lorsque $A$ est vrai et $B$ est faux. C’est vrai dans les trois autres cas.

| $A$ | $B$ | si $A$, puis $B$ |
| --- | --- | --- |
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

La proposition « S’il pleut, Luca prend le bus » ne concerne que les jours pluvieux. Par conséquent, seulement un jour où il pleut et Luca ne prend pas le bus peut le réfuter. Un jour sans pluie, Luca peut prendre le bus ou marcher. Dans les deux cas, l’énoncé demeure vrai. Ce tableau permet d’identifier la situation qui *ne peut pas* se produire. En effet, « si $A$, alors $B$ » exclut uniquement le cas où $A$ est vrai et $B$ est faux.
:::

:::osservazione{#implicazione-e-inclusione titolo="Interpréter une implication à l’aide des ensembles"}
Lorsque $A$ et $B$ décrivent des propriétés de personnes, d’animaux ou de nombres, l’énoncé « si un élément a une propriété $A$, alors il a une propriété $B$ » signifie que l’ensemble d’éléments avec la propriété $A$ est contenu dans l’ensemble d’éléments avec la propriété $B$. L’énoncé « Si un animal est un chat, alors c’est un mammifère » dit que l’ensemble de chats est contenu dans l’ensemble de mammifères.

::venn{tipo="incluso" zone="ab" nomi="mammifères,chats" etichetteNomi="mammifères,chats" titolo="L’ensemble des chats est inclus dans celui des mammifères. Être un chat suffit donc pour être un mammifère."}

Un élément du cercle plus petit se trouve également dans le cercle plus large, de sorte qu’être un chat suffit pour être un mammifère. Un élément du cercle plus grand, tel un chien, peut se trouver en dehors du plus petit, de sorte qu’être un mammifère ne suffit pas pour être un chat.
:::

## Conditions nécessaires

:::definizione{#condizione-necessaria titolo="Condition nécessaire"}
On dit que $B$ est une **condition nécessaire** de $A$ si $A$ ne peut pas être vrai lorsque $B$ est faux. Les formulations les plus courantes sont les suivantes.

- « $A$ seulement si $B$ » ou « $A$ uniquement lorsque $B$ »
- « pour que $A$ soit vrai, $B$ est nécessaire », « $B$ est exigé » ou « $B$ doit être vrai »
- « sans $B$, pas de $A$ »
- « $B$ est indispensable pour $A$ »

Dans la phrase « Pour entrer dans la salle d’examen, il faut présenter une pièce d’identité », présenter une pièce d’identité est une condition nécessaire pour entrer. Toute personne entrée a donc présenté une pièce d’identité et toute personne qui n’en a pas présenté n’est pas entrée. Présenter une pièce d’identité ne garantit pas l’accès à la salle. Une autre raison, comme un retard, peut empêcher un candidat d’entrer.
:::

:::teorema{#necessaria-e-implicazione titolo="Deux lectures d’une même implication"}
$B$ est une condition *nécessaire* de $A$ si et seulement si l’implication « si $A$, alors $B$ » est vraie. Ainsi, les deux énoncés

- « $A$ est une condition suffisante de $B$ »
- « $B$ est une condition nécessaire pour $A$ »

ont le même sens. Chaque implication peut être lue de deux façons. L’antécédent est suffisant pour le résultat, et le résultat est nécessaire pour l’antécédent. Cette règle est valable car « $B$ est nécessaire pour $A$ » exclut uniquement le cas où $A$ est vrai et $B$ est faux. C’est précisément le seul cas où « si $A$, alors $B$ » est faux.

Pour un entier $n$, la proposition « si $n$ est un multiple de $4$, alors $n$ est pair » est vraie. Être un multiple de $4$ suffit donc à être uniforme, et être même nécessaire pour être un multiple de $4$, car un nombre impair n’est jamais un multiple de $4$.
:::

:::attenzione{#solo-se titolo="« Seulement si » et « si »"}
« $A$ seulement si $B$ » et « $A$ si $B$ » ne sont *pas* équivalents. « Le portail ne s’ouvre que si le badge est inséré » signifie « si le portail s’ouvre, alors le badge a été inséré ». Insérer le badge est nécessaire, mais rien ne dit que cela suffit. Si le portail reste fermé après insertion d’un badge périmé, l’énoncé reste vrai. « Le portail s’ouvre si le badge est inséré » signifie « si le badge est inséré, alors le portail s’ouvre ». L’implication va dans l’autre sens.
:::

## Conditions nécessaires et suffisantes

:::definizione{#condizione-necessaria-e-sufficiente titolo="Condition nécessaire et suffisante"}
$A$ est une **condition nécessaire et suffisante** de $B$ si les deux implications « si $A$, alors $B$ » et « si $B$, alors $A$ » sont vraies. Dans ce cas, $A$ et $B$ ont la même valeur de vérité. On écrit « $A$ *si et seulement si* $B$ ». Selon le contexte, on peut aussi dire « exactement lorsque » ou « tous ceux et seulement ceux qui ».

L’énoncé « *Tous* les adhérents à jour de leur cotisation, et eux *seuls*, reçoivent une carte de membre » contient deux implications. Le mot « tous » signifie que chaque membre ayant payé sa cotisation reçoit une carte. L’expression « eux seuls » signifie que quiconque reçoit une carte a payé sa cotisation. Ainsi, un membre qui n’a pas reçu de carte n’a pas payé sa cotisation et un membre qui n’a pas payé ne reçoit pas de carte.
:::

:::esempio{titolo="Multiples de 6"}
Pour un entier positif $n$, être un multiple de $6$ est une condition nécessaire et suffisante pour être un multiple de $2$ et $3$. Si $n$ est un multiple de $6$, c’est-à-dire $n = 6k$ pour un entier $k$, alors $n = 2 \cdot 3k$ et $n = 3 \cdot 2k$, donc $n$ est un multiple de $2$ et de $3$. Inversement, si $n$ est un multiple de $2$ et de $3$, la décomposition en facteurs premiers de $n$ contient à la fois $2$ et $3$. $n$ est donc un multiple de $2 \cdot 3 = 6$.
:::

:::osservazione{#quattro-casi titolo="Les quatre cas possibles"}
Pour déterminer quel type de condition $A$ est pour $B$, vérifiez les deux implications une à la fois.

| si $A$, puis $B$ | si $B$, puis $A$ | $A$ comme condition pour $B$ |
| --- | --- | --- |
| vraie | fausse | suffisante mais non nécessaire |
| fausse | vraie | nécessaire mais non suffisante |
| vraie | vraie | nécessaire et suffisante |
| fausse | fausse | ni nécessaire ni suffisante |

Pour montrer qu’une implication ne tient pas, un **contre-exemple** suffit : un cas dans lequel l’antécédent est vrai et le résultat est faux. Pour un entier $n$, « $n$ est un multiple de $4$ » est une condition suffisante mais pas nécessaire pour « $n$ est pair », parce que chaque multiple de $4$ est pair, tandis que $6$ est même mais n’est pas un multiple de $4$. D’autre part, « $n$ est un multiple de $3$ » n’est ni une condition nécessaire ni suffisante pour « $n$ est pair », parce que $3$ est un multiple de $3$ et est impair, et $2$ est pair et n’est pas un multiple de $3$.

::venn{tipo="incluso" zone="ab" nomi="pairs,multiples de 4" etichetteNomi="nombres pairs,multiples de 4" elementi="a:2,6,10;ab:4,8,12" titolo="Les multiples de $4$ sont contenus dans l’ensemble de nombres égaux, tandis que $2$, $6$ et $10$ sont égaux et ne sont pas des multiples de $4$"}

:::

## Traduire un énoncé par une implication

:::teorema{#tabella-delle-formulazioni titolo="Formulations usuelles d’une implication"}
Les énoncés du tableau peuvent s’écrire sous forme d’implications. Dans la colonne de droite, la flèche représente « si… alors », comme dans le chapitre sur les connecteurs, les négations et les implications. Elle part de la condition suffisante et pointe vers la condition nécessaire.

| formulation | implication |
| --- | --- |
| si $A$, puis $B$ | $A \Rightarrow B$ |
| $A$ suffit pour $B$ | $A \Rightarrow B$ |
| chaque fois que $A$, $B$ | $A \Rightarrow B$ |
| $A$ seulement si $B$ | $A \Rightarrow B$ |
| pour que $A$ soit vrai, $B$ est nécessaire | $A \Rightarrow B$ |
| sans $B$, pas de $A$ | $A \Rightarrow B$ |
| $A$ si $B$ | $B \Rightarrow A$ |
| $A$ à moins que $B$ | non $B \Rightarrow A$ |
| $A$ si et seulement si $B$ | $A \Rightarrow B$ et $B \Rightarrow A$ |

Une seule règle détermine le sens de la flèche. On place au départ de la flèche une condition introduite par « si », « il suffit que » ou « chaque fois que ». On place à la pointe de la flèche une condition introduite par « seulement si », « il est nécessaire que » ou « il faut que ». L’énoncé « Le remboursement n’est accordé que sur présentation du reçu » se traduit donc par une flèche allant de « remboursement accordé » à « reçu présenté ».
:::

:::osservazione{#a-meno-che titolo="« À moins que »"}
En logique, « $A$ à moins que $B$ » signifie « si non $B$, alors $A$ ». « Le train part à l’heure sauf en cas de grève » signifie « s’il n’y a pas de grève, le train part à l’heure ». En cas de grève, rien ne permet de savoir si le train partira en retard ou à l’heure. En italien, « a meno che non ci sia uno sciopero » se traduit par « à moins qu’il n’y ait une grève ». Le mot « non » après « a meno che » est explétif, comme le « ne » français. Il ne nie pas la condition.
:::

:::teorema{#contronominale titolo="Contraposée d’une implication"}
L’implication « si $A$, alors $B$ » est équivalente à sa **contraposée**, « si non $B$, alors non $A$ ». Ces deux énoncés sont vrais dans les mêmes cas et faux dans les mêmes cas. Ces deux implications sont fausses dans un seul cas, lorsque $A$ est vrai et $B$ est faux. La contraposée de « Si un candidat réussit l’écrit, il est admis à l’oral » est « Si un candidat n’est pas admis à l’oral, il n’a pas réussi l’écrit ».

Les deux autres implications associées à « si $A$, alors $B$ » sont la *réciproque*, « si $B$, alors $A$ », et l’*inverse*, « si non $A$, alors non $B$ ». En général, aucune des deux n’est équivalente à l’implication initiale. Elles sont en revanche équivalentes entre elles, car l’inverse est la contraposée de la réciproque. Les tables de vérité complètes figurent dans le chapitre sur les connecteurs, les négations et les implications.
:::

## Déductions valides

:::teorema{#modus-ponens titolo="Modus ponens"}
Si les deux prémisses « si $A$, alors $B$ » et « $A$ » sont vraies, alors $B$ est vrai aussi. Cette règle découle de la définition d’une condition suffisante. Des prémisses « Si un candidat réussit l’écrit, il est admis à l’oral » et « Giorgio a réussi l’écrit », on déduit que Giorgio est admis à l’oral.
:::

::::teorema{#modus-tollens titolo="Modus tollens"}
Si les deux prémisses « si $A$, alors $B$ » et « non $B$ » sont vraies, alors « non $A$ » est vrai. Des prémisses « Si un candidat réussit l’écrit, il est admis à l’oral » et « Giorgio n’est pas admis à l’oral », on déduit que Giorgio n’a pas réussi l’écrit. Cette règle est utile lorsque l’énoncé donne la négation du conséquent.

:::dimostrazione
Si $A$ était vrai, le modus ponens entraînerait que $B$ est vrai. Or la seconde prémisse affirme que $B$ est faux. $A$ est donc faux.
:::
::::

:::osservazione{#schema-delle-deduzioni titolo="Comparaison des quatre raisonnements"}
Avec la prémisse « si $A$, alors $B$ » et une seconde prémisse portant sur un seul des deux énoncés, on distingue quatre cas.

| prémisses | conclusion | déduction |
| --- | --- | --- |
| $A \Rightarrow B$ et $A$ | $B$ | valide (modus ponens) |
| $A \Rightarrow B$ et non $B$ | non $A$ | valide (modus tollens) |
| $A \Rightarrow B$ et $B$ | $A$ | non valide (affirmation du conséquent) |
| $A \Rightarrow B$ et non $A$ | non $B$ | non valide (négation de l’antécédent) |

Les déductions valides partent d’un antécédent vrai ou d’un conséquent faux. Si l’on sait seulement que l’antécédent est faux ou que le conséquent est vrai, on ne peut rien conclure sur l’autre énoncé.
:::

## Déductions non valides

:::attenzione{#affermazione-del-conseguente titolo="Affirmation du conséquent"}
Les prémisses « si $A$, alors $B$ » et « $B$ » ne permettent *pas* de conclure que $A$ est vrai. « S’il pleut, la chaussée est mouillée » et « La chaussée est mouillée » ne permettent pas de déduire qu’il pleut. Les services de voirie ont pu laver la chaussée. Dans la table de vérité de l’implication, deux lignes correspondent à $B$ vrai. Sur l’une, $A$ est vrai et sur l’autre, $A$ est faux. Dans les deux cas, l’implication est vraie.
:::

:::attenzione{#negazione-dell-antecedente titolo="Négation de l’antécédent"}
Les prémisses « si $A$, alors $B$ » et « *non* $A$ » ne permettent pas de déduire « non $B$ ». Pour la même raison, « S’il pleut, la chaussée est mouillée » et « Il ne pleut pas aujourd’hui » ne permettent pas de conclure que la chaussée est sèche. Elle a pu être lavée. Cette erreur consiste à utiliser l’inverse « si non $A$, alors non $B$ », qui n’est pas équivalente à l’implication donnée.
:::

:::osservazione{#non-si-puo-stabilire titolo="La réponse « Impossible à déterminer »"}
De nombreuses questions incluent le choix de la réponse « ne peut être déterminé ». C’est exact lorsqu’il y a deux situations compatibles avec tous les prémisses, et la proposition en question est vraie dans la première mais fausse dans la seconde. Les prémisses « S’il neige, l’école est fermée » et « L’école est fermée aujourd’hui » sont cohérents à la fois avec un jour neigeux et avec un jour où il ne neige pas et l’école est fermée pour une élection. Par conséquent, on ne peut déterminer s’il neige aujourd’hui.
:::

## Chaînes d’implications

:::teorema{#proprieta-transitiva titolo="Transitivité"}
Lorsque « si $A$, alors $B$ » et « si $B$, alors $C$ » sont vraies, « si $A$, alors $C$ » l’est aussi. En effet, si $A$ est vraie, la première implication entraîne que $B$ est vraie et la seconde que $C$ est vraie. Les prémisses « Si Franco part en vacances, Maria le remplace » et « Si Maria remplace Franco, Carlo travaille aussi le samedi » permettent donc de conclure que si Franco part en vacances, Carlo travaille aussi le samedi. Dans une chaîne plus longue, on applique la même règle de proche en proche.
:::

:::osservazione{#catene-all-indietro titolo="Remonter une chaîne d’implications"}
Remplacer chaque lien par sa contraposée nous permet de suivre la chaîne dans la direction opposée avec toutes les propositions annulées.

| chaîne directe | chaîne en sens inverse |
| --- | --- |
| $A \Rightarrow B \Rightarrow C$ | Pas $C \Rightarrow$ pas $B \Rightarrow$ pas $A$ |

Si un employé qui participe au projet suit le cours et que tous ceux qui suivent le cours reçoivent le certificat, alors un employé sans certificat n’a pas suivi le cours et ne participe donc pas au projet. Le fait donné dans une question d’examen est souvent la négation du dernier lien. Après la chaîne en arrière, la réponse est donnée par des applications répétées de modus tonlens.
:::

:::attenzione{#catene-spezzate titolo="Flèches qui ne s’enchaînent pas"}
Deux implications ne forment une chaîne que si la conséquence de la première est l’antécédent de la seconde. Les prémisses « S’il y a une grève, Paola travaille depuis son domicile » et « S’il neige, Paola travaille depuis son domicile » n’impliquent aucune relation entre une grève et des chutes de neige. Les deux flèches indiquent « Paola travaille depuis son domicile », donc savoir que Paola travaille depuis son domicile ne nous dit pas laquelle des deux causes s’est produite. Il est possible que ni l’un ni l’autre ne l’ait fait.
:::

## Règles et conditions d’admission

:::esempio{#requisiti-necessari titolo="« Seuls ceux qui… peuvent participer »"}
Une annonce d’examen indique : « Seuls les candidats titulaires d’un diplôme et d’un permis de conduire de catégorie B peuvent participer à l’examen ». Cela se traduit par « si un candidat participe, alors ils ont un diplôme et un permis de conduire de catégorie B », de sorte que chaque exigence est une condition *nécessaire*.

- Quiconque participe a un diplôme et une licence, par modus ponens.
- Quiconque manque de diplôme ou de licence ne participe pas, par modus tonens. L’absence d’une seule exigence suffit.
- On ignore si un candidat qui satisfait aux deux exigences prend part à l’annonce, car l’annonce ne dit pas que le fait de satisfaire aux exigences est suffisant.

La négation de « a un diplôme et a une licence » est « n’a pas de diplôme ou n’a pas de licence », par les lois de De Morgan, introduit dans le sujet sur les connectifs.
:::

:::esempio{#requisiti-sufficienti titolo="Conditions suffisantes et expression « tous et seulement ceux qui »"}
Deux règlements traitent différemment la situation d’un candidat ayant obtenu $18$ points à l’écrit.

- « Il suffit d’obtenir au moins $21$ points à l’écrit pour être admis à l’oral. » Cette règle ne concerne que les candidats ayant obtenu au moins $21$ points. Elle ne permet pas de savoir si le candidat qui a obtenu $18$ points est admis.
- « Tous les candidats ayant obtenu au moins $21$ points à l’écrit, et eux seuls, sont admis à l’oral. » Obtenir au moins $21$ points est nécessaire et suffisant. Le candidat qui a obtenu $18$ points n’est donc pas admis.
:::

:::osservazione{#necessariamente-vera titolo="« Nécessairement vrai », « possible » et « impossible »"}
Les questions de concours demandent de classer un énoncé par rapport à des prémisses supposées vraies.

- Un énoncé est **nécessairement vrai** lorsqu’il est vrai dans toutes les situations compatibles avec les prémisses.
- Un énoncé est **impossible** lorsqu’il est faux dans toutes les situations compatibles avec les prémisses.
- Un énoncé *peut être vrai* s’il est vrai dans au moins une situation compatible avec les prémisses.

Compte tenu de la prémisse « S’il pleut, Luca prend le bus », l’affirmation « il pleut et Luca ne prend pas le bus » ne peut pas être vraie, car c’est le seul cas où l’implication est fausse. La proposition « il ne pleut pas et Luca prend le bus » peut être vraie. La proposition « si Luca ne prend pas le bus, alors il ne pleut pas » est nécessairement vraie, car c’est la contraposée de la prémisse.
:::

## Méthodes rapides pour les questions de concours

:::osservazione{#metodi-rapidi titolo="Tracer les flèches dans la marge et éliminer des réponses"}
Les questions sur les conditions et les implications peuvent être résolues avec quelques notes dans la marge.

- **Dessiner une flèche dans la marge** : écrivez le prémisse comme une flèche, en utilisant les initiales pour les instructions. « Si », « il suffit que » et « chaque fois » vont au début de la flèche. « Seulement si », « il est nécessaire que » et « il est nécessaire que » vont à la fin.
- **Une seule forme équivalent** : de l’inverse, de l’inverse et de la contraposée, seule la contraposée est équivalente à l’implication donnée. Éliminer les choix qui utilisent l’inverse ou l’inverse. Puisque l’inverse et l’inverse sont équivalents l’un à l’autre, deux choix qui disent la même chose de différentes manières doivent être erronés quand il y a une seule réponse correcte.
- **Le cas interdit**. Sachant que « si $A$, alors $B$ », le seul cas impossible est « $A$ et non $B$ ». Pour savoir ce qui ne peut pas être vrai, cherchez la réponse qui affirme l’antécédent et nie le conséquent.
- **Contre-exemple** : pour exclure un choix de réponse, il suffit de trouver une situation compatible avec les lieux où le choix est faux.
- **Chaînes** : organiser les flèches en séquence. Si le fait donné annule le dernier lien, suivez la chaîne en arrière, en niant chaque lien.
:::
