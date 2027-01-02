---
titolo: "Logique"
sommario: "Nier des énoncés, utiliser les implications et les conditions nécessaires ou suffisantes et vérifier les syllogismes à l’aide de diagrammes de Venn. Résoudre des problèmes de groupes, de classement, de proportions et de suites numériques et déchiffrer des symboles représentant des nombres."
---

## Énoncés et connecteurs logiques

:::definizione{#enunciato titolo="Énoncés"}
Une **affirmation** est une phrase qui est soit vraie ou fausse. « Milan est en Lombardie » est une proposition vraie, et « Une heure a $50$ minutes » est une fausse. Les questions et les commandes ne sont pas des propositions parce qu’elles ne sont ni vraies ni fausses. Les lettres majuscules indiquent des propositions, par exemple $A$ = « Luca a un permis de conduire ». Dans les questions logiques du TIEC, considérer les propositions dans la question comme vraies et déterminer quelles autres propositions doivent donc être vraies ou fausses.
:::

:::definizione{#connettivi titolo="Négation, conjonction et disjonction"}
Les mots « pas », « et » et « ou » forment des énoncés composés de simples. Ils sont appelés **connecteurs**, et la valeur de vérité d’une proposition composée dépend uniquement des valeurs de vérité de ses parties.

- La **négation** $\lnot A$ (« pas $A$ ») est vrai lorsque $A$ est faux.
- Le **conjonction** $A \land B$ (« $A$ et $B$ ») n’est vrai que lorsque $A$ et $B$ sont tous *deux* vrais.
- La **disjonction** $A \lor B$ (« $A$ ou $B$ ») est vraie lorsqu’*au moins une* des deux déclarations est vraie, y compris lorsque les deux sont vraies.

| $A$ | $B$ | $A \land B$ | $A \lor B$ |
| --- | --- | --- | --- |
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |

La table, appelée **table de vérité**, énumère les quatre possibilités. Soient $A$ = « Sara parle anglais » et $B$ = « Sara parle allemand ». Si Sara parle uniquement anglais, « Sara parle anglais et allemand » est faux, tandis que « Sara parle anglais ou allemand » est vrai. Les mots « mais » et « encore » ont le même effet sur les valeurs de vérité que « et ».
:::

:::osservazione{#o-esclusiva titolo="« Ou » inclusif et « ou » exclusif"}
Sauf indication contraire, « ou » est inclusive. Le **exclusif** « ou » (« soit $A$ ou $B$, mais pas les deux ») est vrai lorsque *un et un seul* des deux parties est vrai. Des phrases telles que « mais pas à la fois » et « seulement l’une des deux » indiquent ce sens. La déclaration « Giulia ou Marco gagne le prix, mais pas les deux » est fausse si les deux gagnent.
:::

## Négation d’un énoncé

::::teorema{#de-morgan titolo="Lois de De Morgan"}
$$
\lnot (A \land B) \equiv \lnot A \lor \lnot B,
\qquad
\lnot (A \lor B) \equiv \lnot A \land \lnot B .
$$
Le symbole $\equiv$ signifie que les deux énoncés sont vrais dans les mêmes cas. Pour ne pas une proposition rejointe par - et, - ne pas les deux parties et le changement - et - à -ou. - Ne pas une proposition rejointe par - ou, - ne pas les deux parties et le changement - et.- La négation de -Le vol est à l’heure et le « Le vol n’est pas à l’heure ou le bagage n’est pas arrivé ». La négation de « Marco va au cinéma ou au théâtre » est « Marco va ni au cinéma ni au théâtre ».

:::dimostrazione
La conjonction $A \land B$ est fausse quand au moins une de ses parties est fausse. Ainsi, sa négation dit qu’au moins une partie est fausse, donnant $\lnot A \lor \lnot B$. La disjonction $A \lor B$ n’est fausse que lorsque les deux parties sont fausses, de sorte que sa négation est $\lnot A \land \lnot B$.
:::
::::

:::attenzione
La négation de « $A$ et $B$ » n’est *pas* « $A$ et non $B$ ». Si le vol est à l’heure et que les bagages ne sont pas arrivés, « Le vol est à l’heure et les bagages sont arrivés » est faux, et « Le vol n’est pas à l’heure et les bagages ne sont pas arrivés » est également faux. Une proposition et sa négation ont toujours des valeurs de vérité opposées, de sorte que la deuxième proposition n’est pas la négation de la première.
:::

:::teorema{#negazione-quantificatori titolo="Nier des énoncés contenant « tous », « certains » et « aucun »"}
Les mots « *tous* », « tous » et « aucun » désignent chaque membre d’une catégorie. Les expressions « certains », « il existe un » et « *au moins un* » désignent au moins un élément. En logique, « certains » signifie « au moins un, éventuellement tous ».

| Proposition | Négation |
| --- | --- |
| Tous les $A$ sont $B$ | Au moins un $A$ n’est pas $B$ |
| Au moins un $A$ n’est pas $B$ | Tous les $A$ sont $B$ |
| $A$ n’est pas $B$ | Au moins un $A$ est $B$ |
| Au moins un $A$ est $B$ | $A$ n’est pas $B$ |

Cela fonctionne parce qu’une proposition sur *tous* les membres devient fausse dès qu’un seul membre ne la satisfait pas. Un seul compteur fermé fait faux « Tous les compteurs sont ouverts », de sorte que la négation est « Au moins un compteur n’est pas ouvert », ou équivalent, « Tous les compteurs ne sont pas ouverts ».
:::

:::attenzione
La négation de « Tous les employés sont diplômés d’université » n’est *pas* « Aucun des employés n’est diplômé d’université ». Dans un bureau avec des employés de $10$, dont $7$ sont diplômés, les deux propositions sont fausses. des employés sont diplômés du collège, ce n’est pas non plus la négation, parce qu’il est faux dans un bureau où personne n’est un diplômé et la proposition originale est également faux.
:::

:::esempio{titolo="Deux quantificateurs dans une même proposition"}
Negate « Chaque branche a au moins un employé qui parle allemand » en deux étapes. Negez d’abord « chaque branche », qui devient « au moins une branche ». L’expression « a au moins un employé qui parle allemand » devient « n’a pas d’employé qui parle allemand ». Ainsi, la négation est « Au moins une branche n’a pas d’employé qui parle allemand ».
:::

## Implication et conditions nécessaires et suffisantes

:::definizione{#implicazione titolo="Implication"}
L’**Incidence** « si $A$, alors $B$ », notée $A \Rightarrow B$, n’est fausse que dans *Un seul* cas, lorsque $A$ est vrai et $B$ est faux. La proposition $A$ est appelée **antécédent** et $B$ **conséquent**.

| $A$ | $B$ | $A \Rightarrow B$ |
| --- | --- | --- |
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

Seul un jour pluvieux au cours duquel le jeu est joué réfute « S’il pleut, le jeu est reporté ». Un jour sans pluie, la condition ne se pose pas, donc la proposition n’est pas réfutée. « Tous $A$ sont $B$ » est équivalent à l’implication « si un élément est un $A$, alors c’est un $B$ ».
:::

:::teorema{#negazione-implicazione titolo="Négation d’une implication"}
$$
\lnot (A \Rightarrow B) \equiv A \land \lnot B .
$$
L’implication est fausse seulement lorsque $A$ est vrai et $B$ est faux, donc sa négation indique exactement ce cas. La négation a un « et » et non « si ». La négation de « Si j’étudie, je réussis l’examen » est « J’étudie et je ne réussis pas l’examen ».
:::

:::teorema{#contronominale titolo="Contraposée, réciproque et inverse"}
Vu l’implication $A \Rightarrow B$, la **contraposée** $\lnot B \Rightarrow \lnot A$ est équivalente à l’implication initiale. Les **réciproque** $B \Rightarrow A$ et **inverse** $\lnot A \Rightarrow \lnot B$ ne sont pas équivalents à l’implication initiale.

| $A$ | $B$ | $A \Rightarrow B$ | $\lnot B \Rightarrow \lnot A$ | $B \Rightarrow A$ |
| --- | --- | --- | --- | --- |
| T | T | T | T | T |
| T | F | F | F | T |
| F | T | T | T | F |
| F | F | T | T | T |

Le contraposée tient parce que si $B$ est faux et $A$ étaient vrais, l’implication rendrait $B$ vrai. De « Si Giorgio vit à Naples, il vit en Campanie », il s’ensuit que « Si Giorgio ne vit pas en Campanie, il ne vit pas à Naples ». L’inverse, « Si Giorgio vit en Campanie, il vit à Naples », échoue pour quelqu’un qui vit à Salerno.

::venn{tipo="incluso" zone="u" nomi="Campanie,Naples" universo=1 titolo="Naples se trouve en Campanie. Toute personne en dehors de la Campanie, dans la région ombragée, est également en dehors de Naples."}

:::

:::definizione{#condizione-necessaria-sufficiente titolo="Conditions nécessaires et suffisantes"}
Si $A \Rightarrow B$ est maintenu, alors $A$ est une **condition suffisante** pour $B$, et $B$ est une **condition nécessaire** pour $A$. Si $A \Rightarrow B$ et $B \Rightarrow A$ tiennent, alors $A$ est **nécessaire et suffisante** pour $B$. Nous écrivons $A \Leftrightarrow B$ (« $A$ si et seulement si $B$ »).

- Les énoncés « $A$ est suffisant pour $B$ », « $A$ suffit pour $B$ » et « $B$ si $A$ » signifient tous $A \Rightarrow B$.
- Les énoncés « $B$ est nécessaire pour $A$ », « $B$ est requis pour $A$ » et « $A$ seulement si $B$ » signifient tous $A \Rightarrow B$.

« Un diplôme d’études secondaires est nécessaire pour s’inscrire à l’université » signifie « Si quelqu’un est inscrit à l’université, alors il a un diplôme d’études secondaires ».
:::

:::teorema{#deduzioni-corrette titolo="Déductions valides"}
Deux inférences valables découlent d’une implication réelle $A \Rightarrow B$.

- Si $A$ est vrai, alors $B$ est vrai.
- Si $B$ est faux, alors $A$ est faux.

La deuxième inférence applique la contraposée à un cas particulier. De « Si le café est ouvert, Lucia sort pour le petit déjeuner » et « Lucia n’est pas sortie pour le petit déjeuner aujourd’hui », il s’ensuit que le café est fermé aujourd’hui. Les inférences peuvent être enchaînées. De $A \Rightarrow B$, $B \Rightarrow C$, et « $C$ est faux », il s’ensuit que $B$ est faux, et donc que $A$ est faux.
:::

:::osservazione{#deduzioni-scorrette titolo="Déductions non valides"}
Vu $A \Rightarrow B$, rien ne suit à propos de $A$ lorsque $B$ est vrai, ou à propos de $B$ lorsque $A$ est faux. L’insertion de $A$ à partir de $B$ s’appelle **affirmation du conséquent**. L’insertion de $\lnot B$ à partir de $\lnot A$ s’appelle **négation de l’antécédent**. Étant donné « Si Paolo passe le test, il s’inscrit au programme d’économie », sachant qu’il s’inscrit en économie ne nous dit pas s’il a réussi le test, parce qu’il a peut-être obtenu une autre qualification. Dans de telles questions, la bonne réponse est un choix tel que « Il ne peut pas être déterminé ».
:::

:::definizione{#equivalenza titolo="Énoncés équivalents"}
Deux propositions sont **équivalent** si elles sont vraies dans exactement les mêmes cas, c’est-à-dire s’elles ont des tables de vérité identiques. Pour trouver quelle proposition est équivalente à une proposition donnée, recherchez le choix qui est vrai et faux dans les mêmes cas que l’original. Avec la contraposée, une autre équivalence utile est
$$
A \Rightarrow B \equiv \lnot A \lor B ,
$$
qui tient parce que les deux propositions sont fausses dans exactement le même cas, lorsque $A$ est vrai et $B$ est faux. Ainsi « Si je sors, je prends mon parapluie » équivaut à « je ne sors pas ou je prends mon parapluie ».
:::

## Syllogismes et diagrammes de Venn

:::definizione{#sillogismo titolo="Syllogismes"}
Un **syllogisme** est un argument avec deux prémisses et une conclusion. Ses prémisses concernent trois catégories, dont l’une, la **moyen terme**, apparaît dans les deux. Le syllogisme est **valide** si la conclusion est vraie dans *chaque* situation où les prémisses sont vraies. La question de savoir si les prémisses sont vraies dans le monde réel est sans importance parce que les questions les considèrent comme vraies. Ces questions supposent également que chaque catégorie mentionnée compte au moins un membre.
:::

:::teorema{#schemi-sillogismi titolo="Schémas de raisonnement valides"}
Les syllogismes suivants sont valables pour tout choix de catégories $A$, $B$ et $C$.

| Première prémisse | Deuxième prémisse | Conclusion |
| --- | --- | --- |
| Tous les $A$ sont $B$ | Tous les $B$ sont $C$ | Tous les $A$ sont $C$ |
| Tous les $A$ sont $B$ | $B$ n’est pas $C$ | $A$ n’est pas $C$ |
| Certains $A$ sont $B$ | Tous les $B$ sont $C$ | Certains $A$ sont $C$ |
| Certains $A$ sont $B$ | $B$ n’est pas $C$ | Certains $A$ ne sont pas $C$ |

Le premier motif tient parce que si le cercle pour $A$ se trouve à l’intérieur du cercle pour $B$ et que le cercle pour $B$ se trouve à l’intérieur du cercle pour $C$, alors le cercle pour $A$ se trouve à l’intérieur du cercle pour $C$. Dans les troisième et quatrième schémas, considérons l’élément dont la prémisse contenant « certains » garantit l’existence. Cet élément appartient à $B$. La deuxième prémisse nous indique donc s’il appartient aussi à $C$.

::venn{tipo="tre" zone="abc,bc,c" nomi="A,B,C" titolo="Tous les $A$ sont $B$ et tous les $B$ sont $C$. Seules les régions ombragées peuvent contenir des éléments, et ceux appartenant à $A$ se trouvent à l’intérieur de $C$."}

:::

:::osservazione{#venn-tre-insiemi titolo="Vérifier une conclusion à l’aide de trois cercles"}
Pour tester une conclusion, dessinez trois cercles, un pour chaque catégorie, et utilisez les prémisses comme suit.

- « Tous les $A$ sont $B$ » laisse vides les régions de $A$ à l’extérieur de $B$. « Aucun $A$ n’est $B$ » laisse vides les régions communes à $A$ et $B$.
- « Certains $A$ sont $B$ » place une marque $\times$ dans l’une des régions restantes communes à $A$ et $B$.

La conclusion suit nécessairement si elle peut déjà être lue à partir du diagramme. Avec les prémisses « Tous les médecins sont diplômés d’université » et « Certains diplômés d’université sont des athlètes », la marque $\times$ peut se trouver en dehors du cercle des médecins, donc « Certains médecins sont des athlètes » ne suit pas.

::venn{tipo="tre" zone="ab,abc,b,bc,c" nomi="médecins,diplômés,sportifs" elementi="bc:×" titolo="Le diplômé du collège qui est un athlète, marqué $\times$, peut se trouver en dehors du cercle des médecins, de sorte que la conclusion sur les médecins et les athlètes ne suit pas."}

:::

## Problèmes portant sur les effectifs d’ensembles

:::teorema{#conteggio-due-insiemi titolo="Dénombrement avec deux ensembles"}
Si $|A|$ indique le nombre d’éléments dans le jeu $A$, alors
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
L’ajout de $|A|$ et $|B|$ compte les éléments communs deux fois, donc soustrayez-les une fois. Cette formule est utile pour les questions sur les groupes de personnes et les activités qu’elles choisissent. Parmi les clients $40$, $23$ a un plan de téléphone, $19$ a un plan Internet, et $9$ ont les deux. Le nombre avec au moins un plan est $23 + 19 - 9 = 33$, donc $40 - 33 = 7$ n’en a pas. Le numéro avec seulement un plan téléphonique est $23 - 9 = 14$.

::venn{zone="a,ab,b" nomi="T,I" elementi="a:14;ab:9;b:10;u:7" titolo="Plans de téléphone ($T$) et d’Internet ($I$). Au total, les clients $14 + 9 + 10 = 33$ ont au moins un plan et $7$ n’en ont aucun."}

:::

:::teorema{#conteggio-tre-insiemi titolo="Dénombrement avec trois ensembles"}
Pour trois sets, nous avons
$$
|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C| .
$$
Un élément commun aux trois ensembles est compté trois fois dans la première somme et soustrait trois fois dans les intersections par paires, donc l’ajouter une fois à la fin. En pratique, remplissez le diagramme du centre vers l’extérieur. Dans une classe d’étudiants de $50$, $22$ étudie l’anglais, $18$ le français et $15$ l’espagnol. $7$ étudie l’anglais et le français, $5$ l’anglais et l’espagnol, $4$ le français et l’espagnol, et $2$ les trois langues. Placez $2$ au centre et $7 - 2 = 5$ dans la région pour l’anglais et le français mais pas l’espagnol, et continuez vers l’extérieur. Le nombre qui étudie l’anglais seulement est $22 - 5 - 3 - 2 = 12$. Le nombre de personnes qui étudient au moins une langue est
$$
22 + 18 + 15 - 7 - 5 - 4 + 2 = 41 ,
$$
donc les étudiants $9$ ne étudient aucune des langues.

::venn{tipo="tre" nomi="I,F,S" elementi="a:12;b:9;c:8;ab:5;ac:3;bc:2;abc:2;u:9" titolo="Etudiants en anglais ($I$), français ($F$) et espagnol ($S$), les régions étant remplies du centre vers l’extérieur."}

:::

## Classements et comparaisons

:::definizione{#relazioni-di-ordine titolo="Comparaisons"}
Des phrases telles que « est plus grand que », « gagne plus que » et « arrive avant » expriment **Comparaisons**. Ils ont la **transitivité**. Si Anna est plus grande que Bruno et Bruno plus grande que Carla, alors Anna est plus grande que Carla. Pour résoudre une question, exprimez chaque proposition en utilisant $>$ dans une direction cohérente et organisez les noms sur une droite. Écrire « Carla est plus courte que Bruno » que $B > C$. Nous obtenons la chaîne de $D > A$, $A > B$ et $B > C$
$$
D > A > B > C ,
$$
Dario est donc le plus grand et Carla est le plus court.
:::

:::osservazione{#ordinamenti-indeterminati titolo="Comparaisons indécidables à partir des données"}
Souvent l’information est insuffisante pour commander *tout* le monde. « Marco gagne plus que Luca » et « Paola gagne plus que Luca » nous disent que Luca gagne moins que les deux, mais ils laissent la comparaison entre Marco et Paola indéterminée. Questions demandant quelle proposition est l’appel véritable *nécessairement* pour une relation qui tient dans chaque commande conforme à l’information. Pour éliminer un choix, donnez un ordre possible dans lequel il est faux. Pour les positions dans une droite ou une course, écrivez tous les arrangements possibles, généralement deux ou trois, et recherchez ce qu’ils ont en commun.
:::

## Proportions et raisonnement numérique

:::teorema{#proporzionalita titolo="Proportions directes, inverses et composées"}
Deux quantités sont **directement proportionnels** si leur rapport est constant et **inversement proportionnels** si leur produit est constant. Si les ordinateurs portables $5$ coûtent $7.50$ euros, un ordinateur portable coûte $1.50$ euros et les ordinateurs portables $12$ coûtent $18$ euros. Si les travailleurs $6$ terminent un emploi en $10$ jours, le travail prend $60$ jours-travailleurs, donc $4$ travailleurs ont besoin de $15$ jours.

Lorsque plus de deux quantités sont impliquées, calculez la quantité d’unité *une* produite en unité de temps *une*. Si les machines $3$ produisent des pièces $240$ en $4$ heures, le nombre de pièces qu’une machine produit en une heure est de
$$
\frac{240}{3 \cdot 4} = 20 \text{ pièces},
$$
Ainsi, les machines $5$ travaillant pendant $6$ heures produisent des pièces $5 \cdot 6 \cdot 20 = 600$. Pour les proportions et les pourcentages, voir le chapitre « Séries, nombres et pourcentages ».
:::

:::teorema{#miscele titolo="Moyennes pondérées et mélanges"}
Lorsque $p$ kg d’un produit à prix $a$ est mélangé avec $q$ kg d’un produit à prix $b$, le prix par kilogramme du mélange est la **moyenne pondérée**
$$
\frac{p \cdot a + q \cdot b}{p + q} .
$$
Le numérateur est le coût total et le dénominateur le poids total. Si $30$ kg de café à $4$ euros par kg est mélangé avec $20$ kg à $9$ euros par kg, le mélange coûte $\dfrac{120 + 180}{50} = 6$ euros par kg. La moyenne pondérée se situe toujours entre $a$ et $b$, plus près du prix du produit présent dans la plus grande quantité.
:::

:::osservazione{#problemi-con-equazioni titolo="Mise en équation de problèmes"}
De nombreuses questions de raisonnement numérique peuvent être résolues en choisissant un inconnu et en écrivant une équation ou un système d’équations. Un théâtre vend des billets $30$, des billets à prix plein à $8$ euros et des billets à prix réduit à $5$ euros, et prend en $204$ euros. Si les billets $x$ sont à prix plein, alors $30 - x$ est à prix réduit, donc
$$
8x + 5\,(30 - x) = 204
\iff
3x = 54
\iff
x = 18 .
$$
Il y a des billets à prix plein $18$ et des billets à prix réduit $12$. Comme un chèque, $18 \cdot 8 + 12 \cdot 5 = 144 + 60 = 204$. Pour les systèmes, voir le chapitre « Équations, inégalités et systèmes ».
:::

## Suites numériques et symboles

:::definizione{#serie-numeriche titolo="Suites numériques"}
Une **suite numérique** à compléter est une liste de nombres générés par une règle. La question pose la question de savoir si le terme manquant est bien utilisé. Les règles suivantes sont le plus souvent appliquées.

- Différence constante. Dans $4, 7, 10, 13$, chaque terme augmente de $3$.
- Les différences qui se développent dans un modèle régulier. Dans $1, 3, 7, 13, 21$, les différences sont de $2, 4, 6, 8$.
- Rapport constant. Dans $3, 6, 12, 24$, chaque terme est le double du précédent.
- Deux opérations successives. Dans $2, 5, 11, 23$, chaque terme est le double du précédent plus $1$.
- Carrés, cubes et variations sur eux. Les numéros $2, 5, 10, 17, 26$ ont la forme $n^2 + 1$.
- Chaque terme est la somme des deux termes précédents, comme dans $2, 3, 5, 8, 13$.

Commencer par examiner la suite des différences entre termes consécutifs. Si les différences ne montrent aucun motif, regardez les ratios.
:::

:::osservazione{#serie-intercalate titolo="Suites alternées et entrelacées"}
Dans certaines séquences, deux règles alternent. Dans $3, 8, 6, 11, 9$, ajoutez alternativement $5$ et soustrayez $2$, donc le terme suivant est $14$. Dans d’autres, les termes impairs et paires forment deux séquences distinctes. Dans $2, 30, 4, 27, 8, 24$, les termes impairs $2, 4, 8$ double et les termes pair-numériques $30, 27, 24$ diminuent de $3$. Lorsqu’une longue suite monte et descend à plusieurs reprises, elle résulte souvent de l’entrelacement de deux suites.
:::

:::teorema{#simboli-numeri titolo="Symboles représentant des nombres"}
Dans les questions avec des formes ou des lettres se tenant pour des nombres, chaque symbole est un inconnu et chaque égalité est une équation. Si $\triangle + \triangle + \square = 17$ et $\triangle + \square = 11$, soustrayant la deuxième équation de la première donne $\triangle = 6$, donc $\square = 5$. Lorsque les symboles se produisent en paires en trois équations, il aide à ajouter les trois. Montant donné
$$
\begin{cases}
\triangle + \square = 12 \\
\square + \bigcirc = 15 \\
\triangle + \bigcirc = 13
\end{cases}
$$
ajouter donne $2\,(\triangle + \square + \bigcirc) = 40$, ou $\triangle + \square + \bigcirc = 20$. La soustraction de chaque équation de $20$ donne $\bigcirc = 8$, $\triangle = 5$ et $\square = 7$.
:::

:::osservazione{#cifre-lettere titolo="Lettres représentant des chiffres"}
Lorsque les lettres représentent des chiffres, un nombre à deux chiffres composé de $AB$ a la valeur $10A + B$. Cela translaté la question en une équation. Par exemple, $AB + BA = 10A + B + 10B + A = 11\,(A + B)$, de sorte que la somme d’un nombre à deux chiffres et le nombre avec ses chiffres inversés est toujours un multiple de $11$. Si $AB + BA = 99$, alors $A + B = 9$. Les chiffres sont des entiers de $0$ à $9$, et le premier chiffre d’un nombre ne peut pas être $0$. Ces restrictions excluent de nombreuses possibilités.
:::

## Méthodes rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Méthodes rapides pour les QCM"}
Avec une minute par question, de nombreux problèmes logiques peuvent être résolus en quelques étapes.

- **Forme de la réponse**. La négation d’une implication contient « et » et ne contient pas « si ». On peut donc éliminer immédiatement les réponses contenant « si ». La négation d’une proposition contenant « tous » s’écrit à l’aide de « au moins un … ne … pas » ou de « ce ne sont pas tous … ».
- **Faux cas**. La négation d’une proposition décrit exactement les cas dans lesquels elle est fausse.
- **Contre-exemple**. Éliminer une réponse en trouvant une situation conforme à l’information donnée dans laquelle cette réponse est fausse. Les catégories familières comme les animaux, les chiffres ou les villes suffisent pour les syllogismes.
- **Croquis de la marge**. Utiliser des lettres pour les énoncés, des flèches pour les implications, une droite de symboles $>$ pour les ordres, et trois cercles pour les ensembles, remplis du centre vers l’extérieur.
- **Tester les choix de réponses**. Pour les questions numériques et symboliques, remplacer chaque choix dans les conditions de la question. La réponse est celle qui les satisfait tous. Dans une suite, insérer la valeur proposée et vérifier que la règle reste valable jusqu’au dernier terme.
- **Ordre de grandeur**. Dans une proportion donnée, le résultat doit augmenter ou diminuer dans la direction prévue. Avec moins de travailleurs, il faut plus de jours, donc toute réponse plus courte que le temps initial peut être éliminée.
:::
