---
titolo: "Logique"
sommario: "Étudier les propositions, les connecteurs logiques, les négations, les implications, les syllogismes et les ensembles. Résoudre des problèmes d’ordre et de suites, distinguer le vrai du faux, raisonner à partir de données numériques et lire des tableaux."
---

## Énoncés et connecteurs logiques

:::definizione{#enunciati titolo="Propositions et prémisses"}
Une **proposition** est un énoncé qui est soit vrai, soit faux. « Turin se trouve dans le Piémont » est vrai et « $9$ est un nombre pair » est faux. Les questions et les commandes ne sont ni vraies ni fausses, donc ce ne sont pas des propositions. Nous utilisons des lettres telles que $p$, $q$ et $r$ pour désigner des énoncés.

En logique, les propositions de départ sont appelées **prémisses** et sont supposées vraies, même si elles décrivent des situations imaginaires. Un **conclusion** est valide s’il est vrai dans *chaque* situation où les lieux sont vrais.

Supposons que tous les clients d’une banque aient une carte de crédit et Paolo est un client. Nous pouvons conclure que Paolo a une carte de crédit. Quelqu’un qui n’est pas un client pourrait aussi avoir une carte, donc nous ne pouvons pas conclure que tout le monde avec une carte de crédit est un client de cette banque.
:::

:::definizione{#connettivi titolo="Négation, conjonction et disjonction"}
Les **connecteurs logiques** *non*, *et* et *ou* nous permettent de former une nouvelle proposition d’une ou deux propositions.

- La **négation** de $p$ est lu « pas $p$ » et écrit $\lnot p$. C’est vrai quand $p$ est faux et que $p$ est vrai.
- Le **conjonction** de $p$ et $q$ est lu « $p$ et $q$ » et écrit $p \land q$. Il est vrai seulement lorsque $p$ et $q$ sont vrais.
- La **disjonction** de $p$ et $q$ est lu « $p$ ou $q$ » et écrit $p \lor q$. C’est vrai quand *au moins une* des propositions est vraie, y compris quand les deux sont vraies.

Un tableau de vérité énumère tous les cas possibles. On utilise T pour « vrai » et F pour « faux ».

| $p$ | $q$ | $p \land q$ | $p \lor q$ |
|:-:|:-:|:-:|:-:|
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |

Supposons qu’un emploi exige un diplôme **et** de connaissance de l’anglais. Un diplômé qui ne parle pas anglais ne répond pas à cette exigence. Si le poste exige un diplôme **ou** de connaissance de l’anglais, le même diplômé se qualifie, tout comme un candidat possédant les deux qualifications.

Les expressions « mais », « encore » et « à la fois... et » expriment toutes la conjonction. L’expression « ni $p$ ni $q$ » signifie « pas $p$ et non $q$ ».
:::

## Négations

:::definizione{#negazione titolo="Négation d’une proposition"}
Une proposition et sa négation ont toujours des valeurs de vérité opposées. Par exemple, la négation du « prix supérieur à $50$ euros » est « le prix est inférieur ou égal à $50$ euros ».

L’énoncé « le prix est inférieur à $50$ euros » manque le cas où le prix est exactement $50$ euros. Dans ce cas, cette proposition et l’original sont faux, de sorte qu’ils ne peuvent pas être des négations l’un de l’autre.

Négatif d’une proposition deux fois restaure le sens original. « Il n’est pas vrai que Sara ne fonctionne pas » signifie « Sara travaille ».
:::

:::teorema{#leggi-di-de-morgan titolo="Lois de De Morgan"}
Deux propositions sont équivalentes si elles ont la même valeur de vérité dans chaque cas. Les lois de Morgan nous disent comment annuler une conjonction ou une disjonction.

- « Non ($p$ et $q$) » est l’équivalent de « non $p$ *ou* non $q$ ».
- « Non ($p$ ou $q$) » est l’équivalent de « non $p$ *et* non $q$ ».

La conjonction « $p$ et $q$ » est fausse si au moins une proposition est fausse. C’est précisément ce que signifie « pas $p$ ou pas $q$ ». La disjonction « $p$ ou $q$ » n’est fausse que lorsque les deux propositions sont fausses, ce qui est exprimé par « pas $p$ et pas $q$ ». Dans les deux règles, ne pas utiliser chaque partie et changer de connexion.

La négation des études et des œuvres de -Luca est -Luca ne étudie pas ou Luca ne travaille pas, ou les deux. La négation du « train est en retard ou annulé » est « le train n’est ni en retard ni annulé ».
:::

:::definizione{#quantificatori titolo="Quantités"}
**Quantités** spécifie combien de membres d’un groupe ont une propriété donnée.

- « Tous », « tout » et « chaque » attribuent une propriété à chacun des membres d’un groupe. « Personne » l’exclut pour tous.
- « Il existe », « au moins un » et « certains » disent qu’un ou plusieurs membres ont la propriété.

En logique, « certains » signifie « au moins un », sans exclure la possibilité qu’il s’agisse de tous. Si tous les employés de $20$ dans un bureau parlent anglais, la proposition « certains employés du bureau parlent anglais » est vraie.

Une seule exception, appelée **contre-exemple**, réfute une proposition concernant tous les membres d’un groupe. Par exemple, « tous les nombres impairs sont premiers » est faux, puisque $9$ est impair et que $9 = 3 \cdot 3$.
:::

:::teorema{#negazione-quantificatori titolo="Nier une proposition avec des quantificateurs"}
Pour former la négation, on remplace « tous » par « au moins un », ou « au moins un » par « tous », et on nie la propriété.

| Proposition | Négation |
|---|---|
| Tous les $A$ sont $B$ | Au moins un $A$ n’est pas $B$ |
| Au moins un $A$ est $B$ | $A$ n’est pas $B$ |
| $A$ n’est pas $B$ | Au moins un $A$ est $B$ |
| Au moins un $A$ n’est pas $B$ | Tous les $A$ sont $B$ |

Un seul magasin fermé réfute « tous les magasins du centre-ville sont ouverts ». Sa négation est donc « au moins une boutique dans le centre-ville est fermée ».
:::

:::attenzione
Considérer « aucun étudiant n’a réussi l’examen » et « tous les étudiants ont réussi l’examen ». Dans une classe d’étudiants de $30$ où $12$ est passé, les deux propositions sont fausses, de sorte que ni l’autre n’est ni la négation. La négation de « tous les étudiants ont réussi l’examen » est « au moins un étudiant n’a pas réussi l’examen », ce qui est vrai dans cette classe.
:::

## Implication et conditions

:::definizione{#implicazione titolo="Implication"}
Une **implication** est une proposition de la forme « si $p$, alors $q$ », notée $p \Rightarrow q$. La proposition $p$ est l’**hypothèse** et la $q$ la **conclusion**. L’implication n’est fausse que lorsque l’hypothèse est vraie et que la conclusion est fausse.

| $p$ | $q$ | $p \Rightarrow q$ |
|:-:|:-:|:-:|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

Un magasin dit à Anna, « Si vous dépensez plus de $80$ euros, la livraison est gratuite ». La promesse est rompue seulement si Anna dépense plus de $80$ euros et paie pour la livraison. Si elle dépense $60$ euros, la promesse tient que la livraison soit payée ou non.

La négation de « si $p$, alors $q$ » est donc « $p$ et non $q$ ». La négation de la promesse du magasin est « Anna dépense plus que $80$ euros et la livraison n’est pas gratuite ».
:::

:::teorema{#contronominale titolo="Contraposée, réciproque et inverse"}
À l’implication « si $p$, alors $q$ », on peut associer trois autres implications.

| Nom | Proposition | Équivalence avec « si $p$, alors $q$ » |
|---|---|:-:|
| Contraposée | si non $q$, alors non $p$ | oui |
| Réciproque | si $q$, alors $p$ | non |
| Inverse | si non $p$, alors non $q$ | non |

La contraposée est équivalente à l’implication initiale car elles sont fausses dans un seul et même cas, lorsque $p$ est vraie et $q$ est fausse.

L’affirmation « si un nombre se termine par $0$, alors il est divisible par $5$ » est vraie. Sa contraposée « si un nombre n’est pas divisible par $5$, alors il ne se termine pas par $0$ » est vraie elle aussi. La réciproque « si un nombre est divisible par $5$, alors il se termine par $0$ » est fausse, car $15$ est divisible par $5$ et se termine par $5$. Le même nombre $15$ fournit un contre-exemple à l’inverse « si un nombre ne se termine pas par $0$, alors il n’est pas divisible par $5$ ».
:::

:::definizione{#condizione-necessaria-sufficiente titolo="Conditions nécessaires et suffisantes"}
Lorsque « si $p$, alors $q$ » est vraie, on dit que $p$ est une **condition suffisante** de $q$ et que $q$ est une **condition nécessaire** de $p$. La condition est *suffisante* si $p$ garantit $q$. La condition est *nécessaire* si, sans $q$, on ne peut pas avoir $p$. C’est ce qu’exprime la contraposée.

Les trois formulations suivantes ont le même sens que « si $p$, alors $q$ ».

- $p$ suffit pour que $q$ soit vraie.
- $q$ est nécessaire pour que $p$ soit vraie.
- $p$ seulement si $q$.

Être né à Naples garantit qu’on est né en Italie. C’est une condition suffisante, mais elle n’est pas nécessaire, puisqu’une personne née à Bari est elle aussi née en Italie. De même, « un diplôme est requis pour se présenter au concours » signifie « si une personne se présente au concours, elle possède un diplôme ». D’autres conditions peuvent s’ajouter. Le diplôme seul peut donc ne pas suffire.

La proposition « $p$ si et seulement si $q$ », notée $p \Leftrightarrow q$, réunit « si $p$, alors $q$ » et « si $q$, alors $p$ ». Chacune des deux conditions est alors **nécessaire et suffisante** pour l’autre. Par exemple, un entier est pair si et seulement s’il est divisible par $2$.
:::

:::teorema{#deduzioni titolo="Déductions valides et non valides"}
Une **déduction** permet de tirer une conclusion à partir de prémisses. Si la première prémisse est « si $p$, alors $q$ », on rencontre souvent les quatre cas suivants pour la seconde prémisse.

| Deuxième prémisse | Conclusion |
|---|---|
| $p$ est vraie | $q$ est vraie |
| $q$ est fausse | $p$ est fausse |
| $q$ est vraie | aucune conclusion sur $p$ |
| $p$ est fausse | aucune conclusion sur $q$ |

La deuxième ligne utilise la contraposée. Dans les deux dernières lignes, l’autre proposition pourrait être vraie ou fausse. Aucune conclusion n’est donc justifiée.

Supposons que la prémisse soit « si une entreprise est cotée en bourse, alors elle publie son bilan ». Alpha est cotée en bourse, donc elle publie son bilan. Beta ne publie pas son bilan, donc elle n’est pas cotée en bourse. Gamma publie son bilan, mais les prémisses ne permettent pas de déterminer si elle est cotée en bourse. Delta n’est pas cotée en bourse et les prémisses ne permettent pas de déterminer si elle publie son bilan.

On peut enchaîner des implications. De « s’il pleut, le match est reporté » et « si le match est reporté, les billets sont remboursés », on déduit « s’il pleut, les billets sont remboursés ».
:::

## Syllogismes et ensembles

:::definizione{#insiemi-e-quantificatori titolo="Quantificateurs et diagrammes de Venn"}
Un **ensemble** est une collection d’objets, appelée **éléments**, spécifiée par une propriété. Les élèves d’un cours ou les personnes parlant l’anglais en sont des exemples. Dans un **Diagramme de Venn**, chaque ensemble est représenté par une région fermée du plan et ses éléments par des points à l’intérieur de cette région. Les propositions concernant les quantificateurs correspondent à trois diagrammes.

- « Tous les $A$ sont $B$ » signifie que la région représentant $A$ se trouve entièrement dans la région représentant $B$.
- « No $A$ is $B$ » signifie que les deux régions n’ont pas de points en commun.
- « Certains $A$ sont $B$ » signifie que le chevauchement contient au moins un élément.
:::

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Tous les $A$ sont $B$. Set $A$ est un sous-ensemble de set $B$"}

::venn{tipo="disgiunti" nomi="A,B" titolo="$A$ n’est pas $B$. Les deux ensembles n’ont pas d’éléments en commun"}

::venn{zone="ab" nomi="A,B" elementi="ab:x" titolo="Certains $A$ sont $B$. L’intersection contient au moins un élément $x$"}

:::teorema{#sillogismi titolo="Syllogismes"}
Un **syllogisme** est une déduction comportant deux prémisses et une conclusion comportant trois ensembles. L’un d’eux, le **moyen terme**, apparaît dans les deux prémisses et est absent de la conclusion. Avec $B$ comme terme intermédiaire, les modèles suivants sont valides.

| Première prémisse | Deuxième prémisse | Conclusion |
|---|---|---|
| Tous les $A$ sont $B$ | Tous les $B$ sont $C$ | Tous les $A$ sont $C$ |
| Tous les $A$ sont $B$ | $B$ n’est pas $C$ | $A$ n’est pas $C$ |
| Certains $A$ sont $B$ | Tous les $B$ sont $C$ | Certains $A$ sont $C$ |
| Certains $A$ sont $B$ | $B$ n’est pas $C$ | Certains $A$ ne sont pas $C$ |

Vérifier chaque motif avec un diagramme. Dans la première ligne, $A$ est contenu dans $B$, qui est contenu dans $C$. $A$ est donc contenu dans $C$. Par exemple, supposons que tous les comptables soient des diplômés universitaires et que tous les diplômés universitaires aient passé l’examen de fin d’études. Alors tous les comptables ont passé l’examen de fin d’études.
:::

:::attenzione
Des prémisses « tous les $A$ sont des $B$ » et « certains $B$ sont des $C$ », on ne peut pas déduire que « certains $A$ sont des $C$ ». Tous les chats sont des mammifères et certains mammifères sont des chiens, mais aucun chat n’est un chien. La partie de $B$ qui se chevauche avec $C$ pourrait se trouver entièrement à l’extérieur de $A$.
:::

:::teorema{#conteggi-con-insiemi titolo="Dénombrement avec deux ensembles"}
La **réunion** $A \cup B$ est composé de tous les éléments de $A$ ou $B$ ou des deux. L’**intersection** $A \cap B$ est composé des éléments de $A$ et $B$. Si $n(A)$ indique le nombre d’éléments dans $A$, alors
$$
n(A \cup B) = n(A) + n(B) - n(A \cap B).
$$
La somme $n(A) + n(B)$ compte deux fois chaque élément de l’intersection, donc nous soustravons une fois la taille de l’intersection.

Dans un groupe d’étudiants de $40$, $25$ parle anglais, $18$ parle français et $8$ parle les deux langues. Le nombre qui parle au moins une des deux langues est $25 + 18 - 8 = 35$, donc $40 - 35 = 5$ ne parle pas. Parmi les élèves, $25 - 8 = 17$ ne parle que l’anglais et $18 - 8 = 10$ ne parle que le français.
:::

::venn{zone="ab" nomi="I,F" universo=1 elementi="a:17;ab:8;b:10;u:5" titolo="Le jeu $U$ se compose d’étudiants $40$. Le jeu $I$ contient ceux qui parlent anglais et le jeu $F$ ceux qui parlent français. $17$ ne parle que l’anglais, $8$ ne parle que les deux langues, $10$ ne parle que le français et $5$ ne parle pas"}

## Classements, dispositions et propositions

:::definizione{#relazioni-ordine titolo="Ordres possibles"}
Les relations telles que « est plus grand que », « coûte plus que » et « arrive avant » sont **transitive**. Si $a$ vient avant $b$ et $b$ vient avant $c$, alors $a$ vient avant $c$. Cela nous permet de combiner plusieurs indices en une seule chaîne.

Supposons qu’Anna gagne plus que Bruno, Carla gagne moins que Bruno et Dario gagne plus qu’Anna. Utiliser les initiales pour les noms et écrire $A > B$ pour « Anna gagne plus que Bruno ». Les trois indices donnent $A > B$, $B > C$ et $D > A$. En les combinant, on obtient
$$
D > A > B > C.
$$
Dario gagne le plus et Carla le moins.

Les indices peuvent laisser certaines positions indéterminées. Si nous ajoutons « Elena gagne plus que Carla », Elena pourrait apparaître n’importe où avant Carla dans la chaîne. On ne peut pas dire si Elena gagne plus ou moins qu’Anna.
:::

:::definizione{#disposizioni-con-vincoli titolo="Dispositions soumises à des contraintes"}
Dans un problème **disposition**, les personnes ou les objets occupent des positions numérotées telles que des sièges d’affilée, des jours de la semaine ou des étages d’un bâtiment. Le problème donne **contraintes** que l’arrangement doit satisfaire. Commencez par celle qui laisse les plus rares possibilités et examinez chaque cas à son tour. Écarter tout cas qui enfreint une contrainte.

Aldo, Bea, Ciro et Dina siègent dans les sièges $1$, $2$, $3$ et $4$, numérotés de gauche à droite. Bea est assis immédiatement à droite de Aldo. Ciro n’est assis à aucune des deux extrémités. Dina est assise quelque part à gauche.

Aldo et Bea peuvent occuper les sièges $1$ et $2$, $2$ et $3$, ou $3$ et $4$. Dina doit s’asseoir à gauche, en excluant le siège $1$ pour Aldo. Si la paire prend les sièges $2$ et $3$, il ne reste que les sièges $1$ et $4$ pour Ciro, à la fin. Par conséquent, Aldo et Bea prennent les sièges $3$ et $4$, Ciro prend le siège $2$ et Dina prend le siège $1$.

| Siège | $1$ | $2$ | $3$ | $4$ |
|---|:-:|:-:|:-:|:-:|
| Personne | Dina | Ciro | Aldo | Bea |
:::

:::definizione{#vero-e-falso titolo="Propositions vraies et fausses"}
Dans ces problèmes, chaque personne fait une déclaration, et la question nous dit combien de déclarations sont vraies. Testez chaque scénario possible et comptez les énoncés vrais. Éliminer un scénario si le nombre est incorrect ou si cela conduit à une **contradiction**, ce qui signifie que deux revendications ne peuvent pas être toutes deux vraies.

Exactement un des Ivo, Lea et Max a cassé un vase, et exactement une de leurs déclarations est vraie. Ivo dit, « Lea l’a fait ». Lea dit, « Je ne l’ai pas fait ». Max dit, « Je ne l’ai pas fait ».

| Coupable supposé | Ivo | Lea | Max | Affirmations vraies |
|---|:-:|:-:|:-:|:-:|
| Ivo | F | T | T | $2$ |
| Lea | T | F | T | $2$ |
| Max | F | T | F | $1$ |

Seule la dernière rangée donne exactement une déclaration vraie, donc Max a cassé le vase.

Nous pouvons aussi résoudre cela sans la table. Les déclarations d’Ivos et de LeaS sont des négations les unes des autres, donc exactement l’une d’elles est vraie. C’est la seule déclaration vraie. Max s’est donc dit faux, il a cassé le vase.
:::

## Suites de nombres et de lettres

:::definizione{#successioni-numeriche titolo="Suites numériques"}
Une séquence de nombres est une liste ordonnée de nombres, appelés termes, qui suivent une règle. La question se pose pour le prochain terme ou pour un terme manquant. Recherchez un modèle dans les différences entre les termes consécutifs. S’il n’y a pas de modèle clair, essayez leurs ratios.

| Règle | Suite | Terme suivant |
|---|---|:-:|
| Toujours ajouter $7$ | $4,\ 11,\ 18,\ 25$ | $32$ |
| Multiplier par $2$ chaque fois | $3,\ 6,\ 12,\ 24$ | $48$ |
| Augmentation des écarts de $1$ | $2,\ 3,\ 5,\ 8,\ 12$ | $17$ |
| Ajouter les deux termes précédents | $1,\ 3,\ 4,\ 7,\ 11$ | $18$ |
| Opérations $\cdot\, 3$ et $-2$ alternant | $2,\ 6,\ 4,\ 12,\ 10,\ 30$ | $28$ |
| Deux suites s’entrelacent | $5,\ 20,\ 7,\ 18,\ 9,\ 16$ | $11$ |

À la dernière ligne, les termes de rang impair $5$, $7$ et $9$ augmentent de $2$. Les termes de rang pair $20$, $18$ et $16$ diminuent de $2$. Le rang suivant est impair. Le terme suivant est donc $9 + 2 = 11$.
:::

:::definizione{#successioni-di-lettere titolo="Suites de lettres"}
Transformez une séquence de lettres en une séquence de nombres en remplaçant chaque lettre par sa position dans l’alphabet indiqué dans la question. L’alphabet italien traditionnel a des lettres $21$.

| Lettres | Positions |
|---|:-:|
| A, B, C, D, E, F, G | $1$ à $7$ |
| H, I, L, M, N, O, P | $8$ à $14$ |
| Q, R, S, T, U, V, Z | $15$ à $21$ |

Les lettres B, E, H et M correspondent respectivement à $2$, $5$, $8$ et $11$. Chaque étape ajoute $3$. Le numéro suivant est $14$, donc la lettre suivante est P.
:::

## Raisonnement numérique

:::teorema{#problemi-di-eta titolo="Problèmes d’âge"}
Dans un problème d’âge, choisissez une variable pour une personne de l’âge actuel et exprimez les autres âges en termes de celui-ci. Après $k$ ans, tout le monde est $k$ ans plus âgé. La différence entre deux âges reste la même.

Un père est maintenant trois fois plus vieux que son fils. Dans $12$ ans, il sera deux fois plus âgé que son fils. Si le fils a maintenant $x$ ans, le père a $3x$ ans. En $12$ ans, leur âge sera $x + 12$ et $3x + 12$, donc
$$
\begin{aligned}
3x + 12 &= 2(x + 12)\\[6pt]
3x + 12 &= 2x + 24\\[6pt]
x &= 12.
\end{aligned}
$$
Le fils a $12$ ans et son père est $36$. En $12$ ans, ils auront $24$ et $48$ ans, et $48$ est deux fois $24$.
:::

:::teorema{#tempi-e-lavori titolo="Problèmes de durée et de temps de travail"}
Une personne qui termine un travail en $t$ heures à un taux constant complète $\dfrac{1}{t}$ du travail chaque heure. Lorsque deux personnes travaillent ensemble à leur rythme habituel, ajoutez les fractions qu’elles remplissent par heure.

Un employé peut déposer un lot de documents en $6$ heures et un collègue peut faire le même travail en $3$ heures. Ensemble, en une heure, ils terminent
$$
\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}
$$
du travail. Ils finissent en $2$ heures, moins de temps que l’un ou l’autre n’aurait besoin seul.
:::

:::teorema{#resti-e-cicli titolo="Restes et motifs périodiques"}
La division d’un nombre naturel $a$ par un nombre naturel non nul $b$ donne un quotient $q$ et un **reste** $r$ de moins que $b$, avec $a = b \cdot q + r$. La division de $100$ par $7$ donne le quotient $14$ et le reste $2$ parce que $100 = 7 \cdot 14 + 2$.

Utiliser le reste pour localiser un terme dans un motif répété. Les jours de la semaine se répètent tous les $7$ jours. Après un multiple de $7$ jours, le jour de la semaine est inchangé. Si aujourd’hui est mardi, alors $100$ jours à partir d’aujourd’hui est $14$ semaines et $2$ jours plus tard, donc ce sera jeudi.
:::

:::teorema{#conteggi titolo="Dénombrement"}
Deux problèmes communs de comptage impliquent des écarts et des paires.

- **Objets et intervalles.** Une rangée d’objets $n$ contient des lacunes $n - 1$. Le long d’une route de longueur $120\,\mathrm{m}$, des arbres sont plantés tous les $10\,\mathrm{m}$, y compris aux deux extrémités. Il y a des trous $\dfrac{120}{10} = 12$ et donc des arbres $13$.
- **Paires.** Un groupe de personnes $n$ contient des paires distinctes de $\dfrac{n(n-1)}{2}$. Chacune des personnes $n$ peut s’associer à n’importe laquelle des autres personnes $n - 1$. Diviser par deux parce que cela compte deux fois chaque paire. Si les $6$ se serrent la main avec les autres, il y a des poignées de main $\dfrac{6 \cdot 5}{2} = 15$.
:::

:::definizione{#media titolo="Moyenne arithmétique"}
La moyenne arithmétique est la somme des valeurs divisée par le nombre de valeurs. Pour récupérer la somme, multipliez la moyenne par le nombre de valeurs.

Un élève a une note moyenne de $25$ pour les examens $4$, donc les notes s’additionnent à $4 \cdot 25 = 100$. Si l’étudiant obtient $30$ au cinquième examen, la nouvelle moyenne est
$$
\frac{100 + 30}{5} = 26.
$$
:::

## Lecture de tableaux et interprétation de données

:::definizione{#tabelle titolo="Lire un tableau"}
Chaque valeur d’une table apparaît à l’intersection d’une ligne et d’une colonne. Les titres nous indiquent ce que représentent les valeurs et quelles unités elles utilisent. Le tableau ci-dessous indique les revenus de trois magasins sur deux années consécutives, en milliers d’euros.

| Magasin | Première année | Deuxième année |
|---|:-:|:-:|
| Centre-ville | $200$ | $230$ |
| Port | $120$ | $150$ |
| Gare | $80$ | $70$ |
| Total | $400$ | $450$ |

Nous pouvons utiliser le tableau pour répondre à trois types de questions.

- Les revenus de **Variation absolue.** au centre-ville ont augmenté de $230 - 200 = 30$ mille euros. Dans le magasin du port, la hausse a également été de $30$ milliers d’euros.
- **Variation en pourcentage.** Divisez le changement par la valeur initiale. La hausse était de $\dfrac{30}{200} = 15\%$ au centre-ville et de $\dfrac{30}{120} = 25\%$ au port. La même augmentation en euros donne des pourcentages différents parce que les revenus initiaux différaient.
- **Part du total.** Au cours de la deuxième année, le magasin de port a représenté $\dfrac{150}{450} = \dfrac{1}{3}$ du revenu total, soit environ $33{,}3\%$.

Pour plus de détails sur le calcul des pourcentages, voir le chapitre sur les chiffres et les pourcentages.
:::

## Raccourcis pour les QCM

:::osservazione
La section logique de la TOLC-E comporte des questions $13$ et une limite de temps de $30$ minutes, vous donnant un peu plus de deux minutes par question en moyenne. Chaque question comporte cinq options et une réponse correcte. Vous gagnez $1$ point pour une réponse correcte et $0$ points pour une réponse vide. Une réponse incorrecte coûte $0{,}25$ points.
:::

:::esempio{titolo="Nier une proposition en deux étapes"}
Ne pas utiliser un énoncé avec un quantificateur et un connecteur en deux étapes. Changez le quantificateur et utiliser les lois De Morgan, pour annuler ce qui suit. De « tous les membres ont payé les frais et signé le formulaire » nous obtenons « au moins un membre n’a pas payé les frais ou n’a pas signé le formulaire ».
:::

:::esempio{titolo="Écrire les prémisses à l’aide de flèches"}
Écrire chaque implication comme une flèche entre les lettres pour voir les chaînes et les contraposées. Soit $P$ signifie « la hausse des prix », $V$ signifie « baisse des ventes » et $R$ signifie « baisse de la production ». Les prémisses « si le prix augmente, les ventes baissent » et « si les ventes baissent, la production baisse » donnent $P \Rightarrow V \Rightarrow R$. Si la production n’est pas tombée, travailler en arrière en utilisant les contraposées. Les ventes n’ont pas baissé, donc le prix n’a pas augmenté.
:::

:::esempio{titolo="Écarter une réponse à l’aide d’un contre-exemple"}
Une conclusion valable doit être retenue dans toutes les situations conformes aux prémisses. Pour éliminer une réponse, trouvez un cas où les prémisses sont vraies et la réponse est fausse. Étant donné que « tous les gestionnaires parlent anglais », un employé anglophone qui n’est pas un gestionnaire réfute « tout le monde parle anglais est un gestionnaire ».
:::

:::esempio{titolo="Vérifier les réponses par substitution"}
Pour les questions sur l’âge, les restes ou les arrangements, vérifiez chaque option en fonction des conditions de la question. Par exemple, quel nombre, divisé par $7$, laisse un reste de $3$ ? On peut vérifier $45$ en écrivant $45 = 7 \cdot 6 + 3$.
:::

:::esempio{titolo="Affirmations contradictoires"}
Lorsque deux déclarations sont des négations l’une de l’autre, l’une est vraie et l’autre fausse. Si la question dit que exactement une déclaration dans tout le groupe est fausse, elle doit être l’une de ces deux. Toutes les déclarations restantes doivent être vraies.
:::
