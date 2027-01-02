---
titolo: "Raisonnement logique et résolution de problèmes"
sommario: "Analyser les propositions, les conditions, les quantificateurs et les ensembles. Résoudre des problèmes de contraintes, suivre des procédures et vérifier les conclusions à l’aide d’exemples et de schémas."
---

## Propositions et valeurs de vérité

:::definizione{#enunciati titolo="Propositions et prémisses"}
Une **proposition**, aussi appelé proposition, est une phrase qui peut être dite vraie ou fausse. « Le code contient quatre chiffres » est une instruction, parce que regarder le code règle si elle est vraie. « Entrez le code » est une instruction, et demander si une instruction est vraie n’a pas de sens, donc ce n’est pas une instruction. Vrai et faux sont appelés **valeurs de vérité**.

Chaque énoncé est indiqué par une lettre majuscule, par exemple $P$ = « le code contient quatre chiffres ». Dans un argument, la même lettre indique toujours la même proposition.

Les **prémisses** sont les informations que la question donne comme vraie. Une conclusion **découle** des prémisses quand elle est vraie dans chaque situation où les prémisses sont vrais. Seulement les prémisses écrites dans le compte de question. Si le texte indique que tous les véhicules électriques dans le dépôt sont rouges, dans cette question ils sont, même si des véhicules électriques d’autres couleurs existent ailleurs.
:::

:::esempio{titolo="Conclusion possible et conclusion nécessaire"}
Les prémisses sont « tous les échantillons numérotés sont catalogués » et « l’échantillon $a$ est catalogué ». La question est de savoir si $a$ est numéroté.

La première hypothèse indique que chaque échantillon avec un numéro figure dans le catalogue et ne dit rien sur les échantillons sans numéro. Il y a donc deux situations où les deux prémisses sont vraies.

- L’échantillon $a$ est catalogué et numéroté.
- L’échantillon $a$ est catalogué et n’a pas de numéro.

Les prémisses ne permettent pas de choisir, de sorte que si $a$ est numéroté est **indéterminé**. Si au contraire le second postulat était « $a$ est numéroté », le premier s’appliquerait à $a$, et « $a$ est catalogué » serait une conclusion **nécessaire**, c’est-à-dire une conclusion qui découle des prémisses.

Un **contre-exemple** est une situation où les prémisses sont vraies et la conclusion proposée est fausse. La deuxième situation de la liste est un contre-exemple de la conclusion « $a$ est numéroté ». Un contre-exemple suffit pour rejeter une conclusion.
:::

:::osservazione
Les questions posent trois choses différentes sur les mêmes prémisses.

- « Peut-être vrai » demande au moins une situation, parmi ceux où les lieux sont vrais, où la phrase est vrai.
- « Est nécessairement vraie » signifie que la proposition doit être vraie dans toutes ces situations.
- « Est impossible » demande que la sentence soit fausse dans toutes ces situations.

Dans l’exemple d’échantillons, « $a$ est numéroté » peut être vrai, parce qu’il est vrai dans la première situation, et il n’est pas nécessaire qu’il soit vrai, parce qu’il est faux dans la seconde.
:::

## Connecteurs logiques et négations

:::definizione{#connettivi titolo="Conjonction et disjonction"}
Un **connecteur** est un mot, tel que « non », « et » ou « ou », qui permet de former une nouvelle proposition à partir d’une ou de deux propositions. Soit $P$ = « Luca a le ticket » et $Q$ = « Luca a le document ».

- La **négation** « Luca n’a pas le ticket » est écrit $\neg P$ et lu « pas $P$ ». C’est vrai quand $P$ est faux et que $P$ est vrai.
- Le **conjonction** « Luca a le ticket *et* le document » est écrit $P\land Q$ et lu « $P$ et $Q$ ». C’est vrai quand les deux propositions sont vraies.
- La **disjonction** « Luca a le ticket *ou* le document » est écrit $P\lor Q$ et lu « $P$ ou $Q$ ». C’est vrai quand au moins une des deux propositions est vraie, y compris quand les deux sont, c’est pourquoi elle s’appelle *inclusif*.

Une **table de vérité** énumère, à raison d’une par ligne, toutes les combinaisons de valeurs de vérité (T pour vrai et F pour faux) des propositions de départ et indique la valeur de la proposition composée.

| $P$ | $Q$ | $P\land Q$ | $P\lor Q$ |
| --- | --- | --- | --- |
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |

Dans la deuxième rangée Luca a le ticket et ne possède pas le document, donc la conjonction est fausse et la disjonction est vraie.

« Luca a exactement l’une des deux choses » exige au moins une proposition pour être vrai et non les deux. Il est écrit $(P\lor Q)\land\neg(P\land Q)$ et est vrai dans les deuxième et troisième lignes. Dans les questions du présent chapitre, un « ou » non qualifié a le sens inclusif.
:::

::::teorema{#de-morgan titolo="Lois de De Morgan"}
Les lois de De Morgan disent comment annuler une phrase construite avec « et » ou avec « ou ».

- « Il n’est pas vrai que Luca a le ticket et le document » signifie qu’au moins un est manquant, c’est-à-dire, Luca n’a pas le ticket ou n’a pas le document.
- « Il n’est pas vrai que Luca ait le ticket ou le document » signifie que les deux sont manquants, c’est-à-dire, Luca n’a pas le ticket et n’a pas le document.

Dans les symboles, pour les propositions $P$ et $Q$,
$$
\neg(P\land Q)\iff(\neg P)\lor(\neg Q),
$$
$$
\neg(P\lor Q)\iff(\neg P)\land(\neg Q).
$$
Le symbole $\iff$ est lu « est équivalent à » et indique que les deux expressions ont la même valeur de vérité dans chaque ligne de la table.

:::dimostrazione
La conjonction $P\land Q$ est fausse dans les deuxième, troisième et quatrième lignes de la table, c’est-à-dire dans les lignes où au moins une des deux lignes $P$ et $Q$ est fausse. Ce sont les mêmes lignes où $\neg P$ ou $\neg Q$ est vrai, donc la première équivalence est retenue. La disjonction $P\lor Q$ est fausse seulement dans la quatrième rangée, qui est la seule où $\neg P$ et $\neg Q$ sont tous les deux vrais, donc la seconde tient.
:::
::::

:::esempio{titolo="Conditions à remplir pour une demande"}
Une demande est complète exactement quand elle a une signature et au moins un détail de contact, téléphone ou courriel. Avec $F$ = « il y a une signature », $T$ = « il y a un numéro de téléphone » et $E$ = « il y a un courriel », la demande est complète lorsque $F\land(T\lor E)$ est vrai. Il est incomplet lorsque la négation est vraie, ce qui se trouve avec les deux lois de De Morgan, appliquées d’abord à $\land$ puis à $\lor$.
$$
\neg\bigl(F\land(T\lor E)\bigr)
\iff \neg F\lor\neg(T\lor E)
\iff \neg F\lor(\neg T\land\neg E).
$$
La demande est donc incomplète lorsque la signature est manquante, ou lorsque le téléphone et le courriel manquent. Une demande avec une signature et aucun contact n’est donc incomplet.
:::

## Implications et conditions

:::definizione{#implicazione titolo="Implication"}
Une **implication** est une proposition de la forme « si …, alors … ». Un parent promet un enfant : « Si vous passez l’examen, je vous donnerai un vélo ». Avec $P$ = « l’enfant réussit l’examen » et $Q$ = « le parent offre le vélo », la promesse s’écrit $P\Rightarrow Q$ et se lit « si $P$, alors $Q$ » ou « $P$ implique $Q$ ». $P$ est appelé **antécédent** et $Q$ **conséquent**.

L’implication est fausse lorsque la promesse est rompue et vraie dans tous les autres cas.

| $P$ | $Q$ | $P\Rightarrow Q$ |
| --- | --- | --- |
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

- Première ligne. L’enfant passe l’examen et reçoit le vélo. La promesse est tenue, donc l’implication est vraie.
- Deuxième ligne. L’enfant passe l’examen et ne reçoit pas le vélo. La promesse est rompue, donc l’implication est fausse.
- Troisième ligne. L’enfant ne passe pas l’examen et reçoit le vélo de toute façon. Le parent avait dit ce qui se passerait si l’examen était réussi et rien dans le cas contraire, donc la promesse n’est pas rompue et l’implication est vraie.
- Quatrième ligne. L’enfant ne passe pas l’examen et ne reçoit pas le vélo. Ici aussi, la promesse n’est pas rompue, donc l’implication est vraie.

L’implication n’est donc fausse que dans un seul cas, lorsque $P$ est vrai et $Q$ est faux. Elle est vraie dès que l’antécédent est faux, quelle que soit la valeur de $Q$. De même, la règle « si le capteur détecte de la fumée, il envoie une alerte » n’est rompue que lorsque le capteur détecte de la fumée et qu’aucune alerte n’est envoyée.

L’implication est vraie exactement dans les lignes où $P$ est faux ou $Q$ est vrai, donc $P\Rightarrow Q$ est équivalent à $\neg P\lor Q$. Sa négation n’est vraie que dans la deuxième rangée, donc elle est équivalente à $P\land\neg Q$, c’est-à-dire à « l’enfant a passé l’examen et n’a pas reçu le vélo ».
:::

::::teorema{#contrapposta titolo="Contraposition et déduction"}
De la règle « s’il pleut, la cour est mouillée » il s’ensuit que, si la cour n’est pas mouillée, il ne pleut pas, car avec la pluie la cour serait mouillée. La phrase « si la cour n’est pas mouillée, il ne pleut pas » est la **contraposée** de la règle. Il est obtenu en échangeant les deux propositions et en neguant les deux.

Dans les symboles, l’implication $P\Rightarrow Q$ est équivalente à son contraire $\neg Q\Rightarrow\neg P$. Une implication réelle donne deux déductions.

- $P\Rightarrow Q$ et $P$, $Q$ suit. Il pleut, donc la cour est mouillée.
- $P\Rightarrow Q$ et $\neg Q$, $\neg P$ suit. La cour n’est pas mouillée, il ne pleut donc pas.

:::dimostrazione
L’implication $P\Rightarrow Q$ est fausse seulement lorsque $P$ est vrai et $Q$ est faux. La contraposée n’est fausse que lorsque son ancien $\neg Q$ est vrai et que son $\neg P$ en résulte est faux, c’est-à-dire dans le même cas. Les deux implications ont donc la même valeur à chaque ligne du tableau.

Si $P\Rightarrow Q$ et $P$ sont vrais, alors $Q$ est vrai, car si $Q$ était faux, l’implication serait fausse. Pour la même raison, si $P\Rightarrow Q$ est vrai et $Q$ est faux, alors $P$ est faux.
:::
::::

:::definizione{#necessario-sufficiente titolo="Conditions nécessaires et suffisantes"}
La phrase « si une personne est née à Rome, cette personne est née en Italie » est une véritable implication.

- Naissance à Rome est une condition **suffisante** pour naître en Italie, car savoir qu’une personne est née à Rome suffit pour conclure que la personne est née en Italie.
- Naissance en Italie est une condition **nécessaire** pour naître à Rome, car quiconque n’est pas né en Italie n’est pas né à Rome. La condition n’est pas suffisante, car une personne née à Milan est née en Italie et non à Rome.

En général, lorsque $P\Rightarrow Q$ est vrai, $P$ est suffisant pour $Q$ et $Q$ est nécessaire pour $P$.

- « Un badge est suffisant pour l’entrée » signifie l’entrée du badge $\Rightarrow$. Le badge est une condition suffisante, c’est-à-dire que celui qui a le badge entre.
- « L’entrée n’est autorisée que si un badge est détenu » signifie l’entrée du badge $\Rightarrow$. L’insigne est une condition nécessaire, c’est-à-dire que celui qui est entré avait l’insigne. La sentence n’est contredite que par une personne qui entre sans badge, alors qu’une personne qui reste dehors le laisse vrai.
- « L’entrée est permise si et seulement si un badge est détenu » affirme les deux implications et est inscrit par écrit badge $\iff$. Le badge est une condition nécessaire et suffisante. Ici, le symbole $\iff$ se lit « si et seulement si ».

Une phrase avec « à moins » est une implication dont l’antécédent est l’absence de l’exception. « La livraison a lieu demain à moins que quelque chose d’imprévu ne se produise » signifie rien d’imprévu livraison $\Rightarrow$ demain. Si quelque chose d’imprévu se produit, la livraison a lieu demain ou après, et dans les deux cas la sentence est vraie.
:::

:::attenzione
De « s’il pleut, la cour est mouillée » et « la cour est mouillée » il ne s’ensuit pas qu’il pleut. Une cour qui vient de se laver un jour ensoleillé est un contre-exemple, car les deux prémisses sont vrais et « il pleut » est faux. La même cour montre qu’à partir de « il ne pleut pas » il ne s’ensuit pas que « la cour n’est pas mouillée ».

Les deux conclusions erronées utilisent, au lieu de la règle $P\Rightarrow Q$, une implication qui n’est pas équivalente à elle.

- La **réciproque** $Q\Rightarrow P$, c’est-à-dire « si la cour est mouillée, il pleut ».
- Le **inverse** $\neg P\Rightarrow\neg Q$, c’est-à-dire « s’il ne pleut pas, la cour n’est pas mouillée ».
:::

## Quantificateurs et ensembles

:::definizione{#quantificatori titolo="Tous, certains, aucun"}
Un **quantificateur** est un mot qui indique combien d’éléments d’un groupe une phrase se réfère.

- Le quantificateur **universel** s’exprime par « tous » ou « chaque ». « Tous les élèves de la classe ont le livre » signifie que chaque élève le possède, sans exception. Le symbole est $\forall$ et est lu « pour chaque ».
- Le quantificateur **existentiel** s’exprime par « certains » ou « il existe ». « Certains élèves de la classe ont le livre » signifie qu’*au moins un* élève le possède. En logique, « certains » a toujours ce sens. La proposition est donc vraie si un seul élève possède le livre et aussi si tous le possèdent. Le symbole est $\exists$ et est lu « il existe ».

Une proposition contenant « tous » n’affirme pas que des éléments existent. Si le laboratoire n’a pas de microscopes, « tous les microscopes du laboratoire ont été entretenus » est vrai, parce que contredire cela prendrait un microscope non entretenu. Pour conclure à l’existence d’un instrument entretenu, il faut donc prévoir un autre principe, à savoir que le laboratoire possède au moins un microscope.

Un **ensemble** est un groupe d’objets, appelés éléments, et la notation $x\in A$ est lue « $x$ appartient à $A$ ». Soit $A$ soit l’ensemble des élèves de la classe et $B$ l’ensemble de ceux qui ont le livre. L’**intersection** $A\cap B$ est l’ensemble d’éléments qui appartiennent à la fois à $A$ et $B$, et $\varnothing$ indique le jeu vide, c’est-à-dire le jeu sans éléments.

- « Tous A sont B » est écrit « $\forall x\in A$, $x\in B$ », ou $A\subseteq B$, qui est lu « $A$ est contenu dans $B$ ».
- « Certains A sont B » est écrit « $\exists x\in A$ tel que $x\in B$ », ou $A\cap B\ne\varnothing$, c’est-à-dire que l’intersection est différente de l’ensemble vide.
- « No A is B » est écrit $A\cap B=\varnothing$, c’est-à-dire que l’intersection est l’ensemble vide.

Dans le diagramme de la première phrase, la région de $A$ est tracée à l’intérieur de celle de $B$, car chaque élément de $A$ est également un élément de $B$.

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Tous les A sont des B, donc A est inclus dans B."}
:::

:::teorema{#negazione-quantificatori titolo="Négation des quantificateurs"}
Pour contredire « tous les étudiants ont remis la mission », il suffit d’un étudiant qui ne l’a pas remise. La négation d’une proposition contenant « tous » s’écrit donc à l’aide de « il existe au moins un », et réciproquement.

- La négation de « tous les A sont des B » est « il existe au moins un A qui n’est pas un B ».
- La négation de « certains A sont des B » est « aucun A n’est un B ».
- La négation de « no A is B » est « au moins un A is B ».
- La négation de « exactement un A est B » est « pas A est B, ou au moins deux A sont B ».

Avec deux quantificateurs, la règle s’applique aux deux. Dans « chaque élève a lu au moins un texte », « chaque élève » devient « il y a un élève » et « au moins un texte » devient « pas de texte », donc la négation est « il y a un élève qui n’a lu aucun texte ».
:::

:::attenzione
La négation de « tous les étudiants ont remis la mission » est « au moins un étudiant ne l’a pas remise », et non « aucun étudiant ne l’a remise ». Dans une classe d’étudiants de $20$, $19$ a remis l’affectation et $1$ n’a pas. La phrase « tous l’ont remise » est fausse, et « aucun ne l’a remise » est fausse aussi. Une phrase et sa négation ont toujours des valeurs de vérité opposées, donc la seconde n’est pas la négation de la première. La phrase « au moins un étudiant ne l’a pas remise » est vraie.
:::

:::esempio{titolo="Utiliser un même témoin dans deux prémisses"}
Les prémisses sont « certains techniciens sont bénévoles » et « tous les bénévoles sont assurés ». Selon la première prémisse, au moins une personne est à la fois technicienne et bénévole. Cette personne, appelée *témoin* de la prémisse, sera désignée par le prénom Marta. Marta est bénévole. D’après la deuxième prémisse, elle est donc assurée. Par conséquent, **certains techniciens sont assurés**. Sur les techniciens qui ne sont pas volontaires, les prémisses ne disent rien, donc « tous les techniciens sont assurés » ne suit pas.

De «certains techniciens sont bénévoles» et «certains bénévoles sont retraités», cependant, il ne s’ensuit pas que certains techniciens sont retraités. Un contre-exemple est un groupe de deux personnes, dans lequel Marta est technicienne et bénévole et n’est pas retraitée, tandis que Piero est bénévole et retraitée et n’est pas technicienne. Les deux prémisses sont vrais et aucun technicien n’est un retraité. Dans le premier argument, les prémisses s’appliquent à la même personne ; dans ce premier, les deux témoins sont différents.
:::

:::osservazione
L’ordre des quantificateurs change le sens d’une phrase.

- « Chaque élève consulte un tuteur ». Pour chaque élève, il y a un tuteur qui passe d’un élève à un autre.
- « Il y a un tuteur consulté par tous les étudiants ». Le tuteur est une personne unique, la même pour tous.

Si Anna et Bruno consultent le tuteur Rossi et Carla le tuteur Bianchi, la première phrase est vraie et la seconde est fausse, car aucun des trois tuteurs n’est consulté. Lorsque la deuxième phrase est vraie, il en est de même de la première, car le tuteur commun est un tuteur pour chaque élève.
:::

## Dénombrement à l’aide d’ensembles

:::definizione{#conteggi-insiemi titolo="Régions disjointes"}
Pour un ensemble fini $A$, le symbole $|A|$ indique le nombre de ses éléments.

Dans un groupe de personnes, que $A$ soit le jeu de ceux qui jouent un instrument et $B$ le jeu de ceux qui jouent un sport. Chaque personne se trouve exactement dans une des quatre régions : A seulement, B seulement, les deux, ni l’une ni l’autre. Les régions sont **disjoints**, c’est-à-dire qu’elles n’ont pas d’éléments en commun, de sorte que dans la somme de leurs comptes chaque personne est comptée une fois et la somme est la $N$ totale du groupe.

::venn{tipo="due" nomi="A,B" universo="1" elementi="a:12;ab:5;b:8;u:7" titolo="Les quatre régions contiennent au total 32 éléments."}

Dans le diagramme, le rectangle représente l’ensemble du groupe et chaque nombre indique combien d’éléments sa région contient.

- $|A|=12+5=17$, parce que $A$ se compose de la région « A seulement » et de la région commune. De même, $|B|=8+5=13$.
- La **réunion** $A\cup B$ est l’ensemble d’éléments qui appartiennent à au moins un des deux ensembles, et contient des éléments $12+5+8=25$.
- Les éléments avec exactement une propriété, c’est-à-dire ceux appartenant à l’un des deux ensembles, le numéro $12+8=20$.
- L’ensemble du groupe contient des éléments $N=25+7=32$.
:::

::::teorema{#inclusione-esclusione titolo="Principe d’inclusion-exclusion"}
Pour deux ensembles finis $A$ et $B$,
$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$
Les éléments avec exactement un numéro de propriété
$$
|A|+|B|-2|A\cap B|.
$$
Avec les nombres dans le diagramme, $|A\cup B|=17+13-5=25$ et les éléments avec exactement un numéro de propriété $17+13-2\cdot 5=20$, comme dans le compte par régions.

:::dimostrazione
Dans la somme $|A|+|B|$ un élément qui n’appartient qu’à un seul ensemble est compté une fois, tandis qu’un élément commun est compté deux fois, une fois dans $|A|$ et une fois dans $|B|$. Dans l’union, chaque élément doit être compté une fois, donc $|A\cap B|$ est soustrait une fois. Parmi les éléments avec exactement une propriété, les biens communs ne doivent pas être comptés, donc $|A\cap B|$ est soustrait deux fois.
:::
::::

:::esempio{titolo="Borne inférieure sans connaissance de l’intersection"}
Dans un groupe de $N=30$ personnes, $19$ parle français et forme le jeu $A$, tandis que $16$ parle allemand et forme le jeu $B$. Le nombre minimum de personnes parlant les deux langues est requis.

La formule d’inclusion et d’exclusion donne $|A\cap B|=19+16-|A\cup B|=35-|A\cup B|$. Le groupe compte $30$ personnes. La réunion contient donc au plus $30$ éléments et l’intersection au moins $35-30=5$. La valeur $5$ est atteinte avec les personnes $14$ qui ne parlent que le français, $11$ qui ne parlent que l’allemand et $5$ qui parlent les deux, parce que $14+11+5=30$. L’intersection est contenue dans $B$, donc elle a au plus des éléments $16$, et la valeur $16$ est atteinte lorsque toutes les personnes parlant allemand parlent aussi français. En général,
$$
\max(0,|A|+|B|-N)\le |A\cap B|\le\min(|A|,|B|),
$$
où $\le$ est lu « inférieur ou égal à », $\max$ indique le plus grand et $\min$ le plus petit des nombres listés. Le $0$ est nécessaire lorsque $|A|+|B|$ est inférieur à $N$. Un minimum ou un maximum n’est établi que lorsqu’une distribution qui l’atteint est également décrite.
:::

:::osservazione
Avec trois ensembles, les trois comptages sont ajoutés, les trois intersections par paires sont soustraites et l’intersection des trois est ajoutée. Un élément commun à tous les trois est compté trois fois dans la somme et enlevé trois fois avec les intersections par paires, de sorte que l’addition finale compte une fois. Par exemple, avec des ensembles d’éléments $10$, $9$ et $8$, des intersections par paires d’éléments $4$, $3$ et $2$ et d’éléments $1$ communs aux trois, l’union contient des éléments $10+9+8-4-3-2+1=19$. Dans les questions, l’intersection de deux ensembles comprend également les éléments communs aux trois, sauf indication contraire.
:::

## Ordres, affectations et réseaux

:::definizione{#vincoli titolo="Contraintes et configurations"}
Une **configuration** est un arrangement complet des éléments, par exemple l’ordre de finition de quatre coureurs. Une **contrainte** est une condition que la configuration doit satisfaire, par exemple « Anna finit avant Bruno ». La réponse est recherchée parmi les configurations qui satisfont toutes les contraintes.

Dans un ordre sans liens, c’est-à-dire sans deux éléments dans la même position, $A<B$ signifie « A précéde B ». De $A<B$ et $B<C$ il s’ensuit que $A<C$. « A est immédiatement avant B » exige également qu’aucun élément ne se trouve entre A et B.

Dans un **affectation bijective**, chaque personne reçoit un seul rôle et chaque rôle est attribué à une seule personne. Les tâches sont enregistrées dans une table avec une rangée par personne et une colonne par rôle, dans laquelle les cellules exclues par les contraintes sont marquées. Dario, Elena et Franco partagent les rôles de gardien, défenseur et attaquant, avec les contraintes « Dario n’est ni gardien ni défenseur » et « Elena n’est pas gardien ».

| | Gardien de but | Défenseur | Attaquant |
| --- | --- | --- | --- |
| Dario | non | non | |
| Elena | non | | |
| Franco | | | |

Dario n’a plus qu’une cellule, donc Dario est l’attaquant et ce rôle est exclu pour Elena et Franco. Elena est ensuite laissée avec le défenseur, et Franco avec le gardien. Lorsque chaque personne a plusieurs cellules, les cas sont examinés séparément, et dans chaque toutes les contraintes initiales tiennent.
:::

:::esempio{titolo="Bloc d’activités consécutives"}
Quatre activités A, B, C, D occupent des créneaux $1$, $2$, $3$, $4$. Il y a trois contraintes : B a lieu immédiatement après A, C précède A, D occupe la dernière fente.

D occupe la fente $4$, donc A, B, C occupent les trois premières fentes. A et B sont consécutifs, donc ils occupent les fentes $1$ et $2$ ou les fentes $2$ et $3$. Dans le premier cas, A serait dans la fente $1$ et C n’aurait pas de fente plus tôt. Le deuxième cas reste, avec C dans la fente $1$. L’ordre est **C, A, B, D** et c’est le seul qui satisfait les trois contraintes.

Avec la seule contrainte « A précède C » plusieurs ordres sont autorisés, parmi lesquels A, B, C, D et B, A, C, D et D, A, C, B. Chacun des A, B et D *peut* *doit* être le premier, car il est le premier dans l’un de ces ordres. Aucune activité ne doit être la première, car les commandes valides ne commencent pas toutes par la même.
:::

:::definizione{#reti titolo="Liaisons et chemins"}
Un **réseau** se compose de points, appelés **sommets**, et **connexions** entre paires de sommets. Les sommets représentent des endroits, par exemple les arrêts d’un bus, et la connexion entre A et B est écrite A–B. Dans un réseau *orienté*, chaque connexion a une direction, comme une rue à sens unique, tandis que dans un réseau *non orienté*, elle peut être parcourue de deux façons.

Un **chemin** est une séquence de connexions où chacune commence à partir du sommet où se termine le précédent. Un sommet peut être atteint d’un autre quand il y a un chemin qui les rejoint, et cela se règle à partir de la liste des connexions, pas de la proximité des sommets dans le dessin.

Dans le réseau non dirigé avec connexions A–B, B–C et B–D, la seule connexion de A est A–B, donc chaque chemin de A à D passe par B. L’enlèvement de B avec ses connexions laisse A séparé de C et de D. En ajoutant la connexion A–D, D est atteint de A sans passer par B.

Les chemins entre deux sommets sont comptés par listing, sommet par sommet, les connexions qui le laissent. Dans le réseau dirigé avec connexions A→B, A→C, B→D et C→D, de A on va à B ou à C, et de chacun d’eux seulement à D. Il y a donc deux voies entre A et D, A→B→D et A→C→D.
:::

## Suites, procédures et garanties

:::definizione{#procedure titolo="État initial et instructions"}
Un **procédure** est une liste d’instructions effectuées dans l’ordre à partir d’une valeur donnée, appelée **État initial**. Dans la procédure « démarrer à partir de $4$, double, puis soustraire $1$ » l’état initial est $4$, la première opération donne $2\cdot 4=8$ et la seconde donne $8-1=7$. « La valeur après deux opérations » est $7$, tandis que « la deuxième valeur, comptant la valeur initiale » est $8$.

Une **suite** est une liste ordonnée de numéros, appelés termes. Le terme en position $n$ est indiqué par $a_n$, qui est lu « un sous $n$ ». Une séquence est **périodique** lorsqu’un bloc de termes $k$ se répète inchangé. Le reste de la division de $n$ par $k$ donne la place de $a_n$ dans le bloc, et un reste de $0$ correspond à la dernière place. Dans la séquence $3, 5, 8, 3, 5, 8, \dots$, le bloc a des termes $k=3$. Comme $20=3\cdot 6+2$, le reste est $2$ et $a_{20}$ est le deuxième terme du bloc, c’est-à-dire $5$.

Une séquence est définie **par récurrence** lorsque chaque terme est calculé à partir des précédents. La règle $a_{n+2}=a_{n+1}+a_n$ dit que chaque terme est la somme des deux qui l’ont précédé. L’appliquer nécessite les deux premiers termes, appelés conditions initiales. Avec $a_1=1$ et $a_2=1$, cela donne $a_3=1+1=2$, puis $a_4=2+1=3$ et $a_5=3+2=5$.
:::

:::attenzione
Une liste finie de nombres, sans règle, admet plus d’une suite. La liste $2, 4, 8$ continue avec $16$ si chaque terme est le double du précédent, et continue avec $14$ si les différences entre les termes consécutifs sont $+2$, $+4$, $+6$. C’est pourquoi les questions précisent la règle ou demandent laquelle des règles proposées produit toutes les conditions données.
:::

::::teorema{#cassetti titolo="Principe des tiroirs"}
Si les chaussettes $7$ sont placées dans des tiroirs $3$, au moins un tiroir en contient au moins $3$. En effet, avec au plus des chaussettes $2$ par tiroir, il y aurait au plus des chaussettes $3\cdot 2=6$ en tout.

En général, si plus d’objets $kr$ sont distribués entre des groupes $k$, au moins un groupe contient au moins des objets $r+1$. Dans l’exemple $k=3$, $r=2$ et il y a des objets $7$, plus que $kr=6$.

:::dimostrazione
Si chaque groupe contenait au plus des objets $r$, il y aurait au plus des objets $kr$ en tout. Il y a plus d’objets $kr$, donc au moins un groupe contient plus de $r$, c’est-à-dire au moins $r+1$. Avec les objets $kr$ la conclusion n’est pas garantie, car les objets $r$ peuvent être placés dans chaque groupe. $kr+1$ est donc le plus petit nombre qui garantit un groupe avec au moins des objets $r+1$.
:::
::::

:::esempio{titolo="Garantir l’obtention d’une couleur ou d’une répétition"}
Un sac contient des jetons rouges $4$ et des jetons bleus $6$, qui sont dessinés sans regarder et sans les remettre en place. Un certain nombre de tirages garantit un résultat lorsque le résultat est obtenu, même dans le pire des cas.

Pour garantir au moins un jeton rouge, le pire cas est que tous les jetons bleus $6$ sortent en premier. Après eux, seuls les jetons rouges restent dans le sac, donc les tirages $6+1=7$ sont nécessaires.

Pour garantir deux jetons de la même couleur, le pire est que les deux premiers jetons ont des couleurs différentes. Le troisième jeton a la couleur de l’un des deux premiers, donc les dessins $3$ sont suffisants. C’est le principe du pigeonnier avec les couleurs $k=2$ et $r=1$.
:::

## Arguments et vérification des conclusions

:::definizione{#argomentazioni titolo="Hypothèses et conclusions d’un raisonnement"}
Une **argumentation** est un raisonnement qui part d’un fait et qui parvient à une conclusion. Considérer « le nouvel horaire de la bibliothèque est utile, car la fréquentation a augmenté depuis son entrée en vigueur ». Le fait est que l’augmentation de la fréquentation est une conclusion, et que le calendrier est utile. L’**hypothèse implicite**, c’est-à-dire le principe que l’argument utilise sans l’écrire, est que l’augmentation est due au calendrier. L’augmentation a cependant aussi d’autres explications, par exemple une augmentation du nombre de membres ou une autre façon d’enregistrer la présence.

Information **renforce** l’argument si elle rend le pas du fait à la conclusion plus crédible, et **affaiblit** si elle rend ce pas moins crédible.

- « Le nombre de membres est resté le même » renforce l’argument, car il exclut une explication alternative.
- « Le nombre de membres a doublé » l’affaiblit, car il fournit une explication alternative.

Renforcer un argument est moins que prouver sa conclusion, et affaiblir est moins que prouver la conclusion fausse.
:::

:::esempio{titolo="Comparaison à conditions contrôlées"}
Deux groupes d’étudiants passent le même test. Le groupe 1, qui a étudié avec une nouvelle feuille de travail, obtient $26$ points sur $30$ en moyenne. Le groupe 2, qui a étudié sans la feuille de travail, obtient $22$. L’argument est --la feuille de travail est utile, parce que le groupe qui l’a utilisé a marqué $4$ points plus.

- Si le groupe 1 avait déjà une avance de $4$-point avant de recevoir la feuille de travail, l’argument est affaibli, car la différence s’explique par le niveau de préparation au départ.
- Si, avant la feuille de travail, les deux groupes avaient la même moyenne et avaient ensuite étudié le même nombre d’heures, l’argument est renforcé, car ces deux explications alternatives sont exclues.
:::

:::osservazione
Une réponse est vérifiée en construisant une situation concrète qui satisfait toutes les données de la question et en vérifiant que la réponse est vraie. En cas de problèmes de nombre, le contrôle est qu’un certain nombre de personnes sont un entier non négatif et que les parties s’additionnent au total donné. Dans les problèmes formulés en langage courant, on vérifie le sens de « tous », « certains » et « aucun », ainsi que le fait que les prémisses utilisées ensemble portent sur la même personne.

Une conclusion qui exige une prémisse non écrite dans la question reste indéterminée, même si la prémisse semble raisonnable.
:::
