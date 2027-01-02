---
titolo: "Logique élémentaire"
sommario: "Définir une proposition et combiner des propositions à l’aide de connecteurs logiques. Former la négation d’énoncés comportant des quantificateurs et construire une démonstration."
---

## Propositions

:::definizione{#proposizioni titolo="Proposition"}
Une **proposition** est un énoncé dont on peut dire s’il est vrai ou faux et auquel correspond *exactement une* des deux valeurs de vérité. On représente les propositions par des lettres comme $p$, $q$ et $r$. Une égalité entre nombres et un théorème sont deux exemples de propositions.

- « $7$ est un nombre premier » est une proposition vraie.
- « $2 + 2 = 5$ » est une proposition fausse.
- « $x + 1 = 3$ » : état avec une variable, qui devient une proposition lorsqu’une valeur est attribuée à $x$. Une telle proposition est appelée **Prédicat** et est désignée par $p(x)$ ; les prédicats deviennent aussi des propositions par l’intermédiaire de quantificateurs.
:::

:::attenzione
Un prédicat dont la variable n’a *pas* reçu de valeur n’est pas une proposition. L’énoncé « $x^2 > 4$ » est vrai pour $x = 3$, car $9 > 4$, et faux pour $x = 1$, car $1 < 4$. Il ne prend donc une valeur de vérité qu’après avoir choisi $x$ ou quantifié la variable. « $100$ est un grand nombre » n’est pas non plus une proposition, car l’adjectif *grandes* n’a pas de sens mathématique précis.
:::

## Connecteurs logiques

Les connecteurs permettent de construire des propositions à partir de propositions données. Les tables de vérité déterminent la valeur de vérité du résultat en fonction de celles de ses composantes.

:::definizione{#negazione titolo="Négatif"}
La **négation** de $p$, désigné par $\lnot p$ (« pas $p$ »), est la proposition qui est vraie lorsque $p$ est faux et que $p$ est vrai.
$$
\begin{array}{c|c}
p & \lnot p \\
\hline
\text{T} & \text{F} \\
\text{F} & \text{T}
\end{array}
$$
La négation de « $7$ is prime » est « $7$ is not prime ». Double négation rend la proposition originale : $\lnot(\lnot p)$ a la même table de vérité que $p$. La négation apparaît dans des contre-exemples et dans des preuves par contradiction.
:::

:::definizione{#congiunzione-disgiunzione titolo="Conjonction et disjonction"}
Le **ouvrés** $p \land q$ (« $p$ et $q$ ») est vrai lorsque $p$ et $q$ sont *tous les deux* vrais. La **disjonction** $p \lor q$ (« $p$ ou $q$ ») est vrai lorsqu’*au moins un* des $p$ et $q$ est vrai, y compris les cas dans lesquels les deux sont.
$$
\begin{array}{c|c|c|c}
p & q & p \land q & p \lor q \\
\hline
\text{T} & \text{T} & \text{T} & \text{T} \\
\text{T} & \text{F} & \text{F} & \text{T} \\
\text{F} & \text{T} & \text{F} & \text{T} \\
\text{F} & \text{F} & \text{F} & \text{F}
\end{array}
$$
Pour $x = 2$ : la proposition « $x > 0 \land x > 3$ » est fausse, parce que la deuxième partie est fausse ; la proposition « $x > 0 \lor x > 3$ » est vraie, parce que la première partie est vraie.

Le **vérité** d’un prédicat $p(x)$ est l’ensemble des valeurs de $x$ pour lesquelles $p(x)$ est vrai. Par exemple, l’ensemble de vérité de « $x > 3$ » se compose des nombres supérieurs à $3$. Dans les figures $P$ et $Q$ sont les ensembles de vérité de $p(x)$ et $q(x)$.

::venn{zone="ab" nomi="P,Q" universo=1 titolo="$P$ et $Q$ sont les ensembles de vérités de $p(x)$ et $q(x)$ : $p \land q$ est vrai dans l’intersection $P \cap Q$"}

::venn{zone="a,ab,b" nomi="P,Q" universo=1 titolo="$p \lor q$ est vrai dans l’union $P \cup Q$, y compris la partie commune aux deux ensembles"}

:::

:::osservazione
En mathématiques « ou » est **inclusivement** : $p \lor q$ est vrai aussi quand $p$ et $q$ sont vrais ensemble. L’instruction « $6$ est pair ou $6$ est divisible par $3$ » est vraie, et les deux parties sont vraies.
:::

:::esempio{titolo="Table de vérité d’une proposition composée"}
La table de vérité de $(p \lor q) \land \lnot p$ est construite colonne par colonne : les premiers $p \lor q$ et $\lnot p$ sont calculés, puis leur conjonction.
$$
\begin{array}{c|c|c|c|c}
p & q & p \lor q & \lnot p & (p \lor q) \land \lnot p \\
\hline
\text{T} & \text{T} & \text{T} & \text{F} & \text{F} \\
\text{T} & \text{F} & \text{T} & \text{F} & \text{F} \\
\text{F} & \text{T} & \text{T} & \text{T} & \text{T} \\
\text{F} & \text{F} & \text{F} & \text{T} & \text{F}
\end{array}
$$
La proposition est vraie seulement dans la troisième ligne, c’est-à-dire, lorsque $p$ est faux et $q$ est vrai, elle a donc la même table de vérité que $\lnot p \land q$. Raisonner par élimination est basé sur cette équivalence : si « $p$ ou $q$ » est vrai et $p$ est faux, alors $q$ est vrai. Par exemple, à partir de « $x = 1$ ou $x = 4$ » et de $x \neq 1$, il s’ensuit que $x = 4$.
:::

::::teorema{#leggi-di-de-morgan titolo="Lois de De Morgan"}
$$
\lnot (p \land q) \equiv \lnot p \lor \lnot q,
\qquad
\lnot (p \lor q) \equiv \lnot p \land \lnot q .
$$
Le symbole $\equiv$ indique que les deux propositions ont le **même tableau de vérité**. La négation s’échange « et » avec « ou » et nie les différentes parties. Ces lois sont utilisées chaque fois qu’une condition complexe est annulée, par exemple une paire d’inégalités ; elles sont vérifiées en comparant les tables de vérité rang par rang.

::venn{zone="a,b,u" nomi="P,Q" titolo="$\lnot(p \land q)$ est vrai dans le complément de $P \cap Q$, c’est-à-dire en dehors de $P$ ou de $Q$ : c’est l’ensemble de vérité de $\lnot p \lor \lnot q$"}

::venn{zone="u" nomi="P,Q" titolo="$\lnot(p \lor q)$ est vrai dans le complément de $P \cup Q$, c’est-à-dire en dehors de $P$ et en dehors de $Q$ : c’est l’ensemble de vérité de $\lnot p \land \lnot q$"}

:::dimostrazione
Les tableaux de vérité sont comparés ligne par ligne. Pour la première loi :
$$
\begin{array}{c|c|c|c|c|c|c}
p & q & p \land q & \lnot (p \land q) & \lnot p & \lnot q & \lnot p \lor \lnot q \\
\hline
\text{T} & \text{T} & \text{T} & \text{F} & \text{F} & \text{F} & \text{F} \\
\text{T} & \text{F} & \text{F} & \text{T} & \text{F} & \text{T} & \text{T} \\
\text{F} & \text{T} & \text{F} & \text{T} & \text{T} & \text{F} & \text{T} \\
\text{F} & \text{F} & \text{F} & \text{T} & \text{T} & \text{T} & \text{T}
\end{array}
$$
La colonne de $\lnot (p \land q)$ et celle de $\lnot p \lor \lnot q$ coïncident dans les quatre lignes, donc les deux propositions sont équivalentes.

La deuxième loi fait suite à la première appliquée aux propositions $\lnot p$ et $\lnot q$. On obtient $\lnot (\lnot p \land \lnot q) \equiv \lnot \lnot p \lor \lnot \lnot q$, et puisque la double négation rend la proposition originale, $\lnot (\lnot p \land \lnot q) \equiv p \lor q$. Negatif des deux côtés donne $\lnot p \land \lnot q \equiv \lnot (p \lor q)$.
:::

::::

:::esempio{titolo="Négation d’une conjonction"}
La négation de « $x > 0$ et $x < 5$ » est « $x \leq 0$ ou $x \geq 5$ ». Par **Lois de De Morgan** la négation d’une conjonction est la disjonction des deux négations ; puisque la négation de $x > 0$ signifie affirmer $x \leq 0$ et la négation de $x < 5$ signifie affirmer $x \geq 5$, nous obtenons $x \leq 0 \lor x \geq 5$.
:::

:::esempio{titolo="Négation d’une disjonction"}
La négation de « $x < -1$ ou $x > 1$ » est « $x \geq -1$ et $x \leq 1$ », c’est-à-dire $-1 \leq x \leq 1$. Par le second **La loi de De Morgan**, la négation d’une disjonction est la conjonction des deux négations. La disjonction $x < -1 \lor x > 1$ décrit les solutions de l’inégalité $x^2 > 1$, d’où sa négation décrit les solutions de $x^2 \leq 1$.

::grafico{f="x^2;1" xmin=-3 xmax=3 ymin=-1 ymax=6 area="1;x^2;-1;1" punti="-1,1,pieno;1,1,pieno" legenda="y = x^2;y = 1" titolo="Pour $-1 \leq x \leq 1$ le graphique de $y = x^2$ se trouve sous la droite $y = 1$ ou le touche, et ces valeurs forment l’ensemble de vérité de la négation de $x < -1 \lor x > 1$"}

:::

:::attenzione
La négation de "$x > 0$ et $x < 5$" n’est *pas* "$x \leq 0$ et $x \geq 5$". Une proposition et sa négation ont toujours des valeurs de vérité opposées, c’est-à-dire que l’une est fausse l’autre est vraie. Pour $x = 7$, cela n’arrive pas.

- « $x > 0$ et $x < 5$ » est faux, car $7 < 5$ est faux.
- « $x \leq 0$ et $x \geq 5$ » est faux, car $7 \leq 0$ est faux.

Les deux propositions sont toutes les deux fausses, donc la seconde n’est pas la négation de la première. La bonne négation est « $x \leq 0$ ou $x \geq 5$ », ce qui est **vrai** pour $x = 7$, car $7 \geq 5$ est vrai.
:::

## Implication

:::definizione{#implicazione titolo="Implication"}
Dans **Incidence** $p \Rightarrow q$ (« si $p$ alors $q$ »), $p$ est **hypothèse** et $q$ est **conclusion**. Cette implication est fausse dans *un seul cas*, lorsque $p$ est vraie et $q$ est fausse.
$$
\begin{array}{c|c|c}
p & q & p \Rightarrow q \\
\hline
\text{T} & \text{T} & \text{T} \\
\text{T} & \text{F} & \text{F} \\
\text{F} & \text{T} & \text{T} \\
\text{F} & \text{F} & \text{T}
\end{array}
$$
Lorsque $p$ est faux, l’implication est **vraie** quelle *que* soit $q$, car l’implication ne fait une revendication que dans les cas où l’hypothèse est vraie. Par exemple « si $x > 3$ alors $x > 1$ » est vrai pour chaque $x$ réel ; pour $x = 0$, l’hypothèse est fausse et l’implication reste vraie. Chaque théorème a cette forme, donc la table de vérité de l’implication régit l’utilisation des théorèmes.

::venn{tipo="incluso" zone="ab" nomi="Q,P" universo=1 titolo="$p(x) \Rightarrow q(x)$ vrai pour chaque $x$ : la vérité de l’hypothèse $P$ est contenue dans la vérité de l’hypothèse $Q$ de la conclusion"}

:::

::::teorema{#negazione-dell-implicazione titolo="Négation d’une implication"}
$$
\lnot (p \Rightarrow q) \equiv p \land \lnot q .
$$
L’implication n’est fausse que lorsque l’hypothèse est vraie et que la conclusion est fausse, la niant donc signifie affirmer exactement ce cas : la négation d’une implication est une **ouvrés**. Pour montrer que « si $x > 1$ alors $x^2 > 4$ » est faux, on affiche une valeur avec $x > 1$ et $x^2 \leq 4$, par exemple $x = \dfrac{3}{2}$, pour laquelle $x^2 = \dfrac{9}{4} \leq 4$.

:::dimostrazione
Les tableaux de vérité des deux propositions sont comparés.
$$
\begin{array}{c|c|c|c|c|c}
p & q & p \Rightarrow q & \lnot (p \Rightarrow q) & \lnot q & p \land \lnot q \\
\hline
\text{T} & \text{T} & \text{T} & \text{F} & \text{F} & \text{F} \\
\text{T} & \text{F} & \text{F} & \text{T} & \text{T} & \text{T} \\
\text{F} & \text{T} & \text{T} & \text{F} & \text{F} & \text{F} \\
\text{F} & \text{F} & \text{T} & \text{F} & \text{T} & \text{F}
\end{array}
$$
La colonne de $\lnot (p \Rightarrow q)$ est obtenue en inversant celle de l’implication, et elle n’est vraie que dans la deuxième rangée. La proposition $p \land \lnot q$ est également vraie seulement dans la deuxième ligne, car c’est la seule ligne dans laquelle $p$ est vrai et $q$ est faux. Les deux colonnes coïncident, donc les deux propositions sont équivalentes.
:::

::::

:::osservazione
Dans la même table, il s’ensuit que $p \Rightarrow q \equiv \lnot p \lor q$, car les deux propositions sont fausses seulement lorsque $p$ est vrai et $q$ est faux. L’application de la loi de De Morgan sur $\lnot p \lor q$ rend la négation de l’implication : $\lnot (\lnot p \lor q) \equiv \lnot \lnot p \land \lnot q \equiv p \land \lnot q$. Par exemple « si $x > 3$ alors $x > 1$ » est équivalent à « $x \leq 3$ ou $x > 1$ », ce qui est vrai pour chaque $x$.
:::

:::definizione{#inversa-contronominale titolo="Réciproque et contraposée"}
Compte tenu de l’implication $p \Rightarrow q$ :

- la **réciproque** est $q \Rightarrow p$ (hypothèse et conclusion sont échangées) ;
- la **contraposée** est $\lnot q \Rightarrow \lnot p$ (l’hypothèse et la conclusion sont échangées et les deux sont niées).

La contraposée est **équivalente** à l’implication initiale : $p \Rightarrow q \equiv \lnot q \Rightarrow \lnot p$, car les deux tables de vérité coïncident. L’inverse a plutôt une table de vérité *différente*, donc il peut être faux même lorsque l’implication est vraie. La preuve par contraposition est fondée sur l’équivalence avec la contraposée.
:::

:::esempio
Implication : « si $n$ est un multiple de $4$, alors $n$ est pair », vrai. La contraposée « si $n$ est impair, alors $n$ n’est pas multiple de $4$ » est vraie, comme le garantit l’équivalence. Converse : « Si $n$ est pair, alors $n$ est un multiple de $4$ », **faux**, parce que $n = 6$ est pair et $6 = 4 \cdot 1 + 2$ a le reste de $2$ dans la division par $4$.

::venn{tipo="incluso" nomi="Pair,M" zone="ab" elementi="a:2,6,10;ab:4,8,12;u:1,3,5" titolo="Le ensemble $M$ des multiples de $4$ est contenu dans le ensemble de nombres pairs : un nombre impair se trouve en dehors des nombres paires et donc en dehors des multiples de $4$, tandis que $2$, $6$, $10$ sont des nombres égaux et non des multiples de $4$"}

:::

:::attenzione
Le fait que $p \Rightarrow q$ et $q$ soient vraies n’implique *pas* que $p$ soit vraie. L’implication « si $x > 2$ alors $x^2 > 4$ » est vraie ; pour $x = -3$, la conclusion $x^2 > 4$ est vraie et l’hypothèse $x > 2$ est fausse.
:::

:::attenzione
La proposition $\lnot p \Rightarrow \lnot q$, qui rejette l’hypothèse et la conclusion *sans* les échanger, n’est *pas* équivalente à $p \Rightarrow q$. L’implication « si $n$ est un multiple de $4$, alors $n$ est pair » est vraie, tandis que « si $n$ n’est pas un multiple de $4$, alors $n$ est impair » est faux, parce que $n = 6$ n’est pas un multiple de $4$ et est pair. La proposition $\lnot p \Rightarrow \lnot q$ est le contraire de l’inverse $q \Rightarrow p$, donc elle a la même table de vérité que l’inverse.
:::

## Condition nécessaire et suffisante

:::definizione{#necessaria-sufficiente titolo="Condition nécessaire et condition suffisante"}
Si l’implication $p \Rightarrow q$ est vraie :

- $p$ est une **condition suffisante** pour $q$ : la vérité de $p$ est *Assez* pour garantir la vérité de $q$ ;
- $q$ est une **condition nécessaire** pour $p$ : si $q$ est faux, alors $p$ est faux aussi, par la contraposée $\lnot q \Rightarrow \lnot p$ ; donc $p$ peut être vrai *seulement si* $q$ est vrai.

Si $p \Rightarrow q$ et $q \Rightarrow p$ tiennent, on écrit $p \Leftrightarrow q$ (« $p$ si et seulement si $q$ ») et chacun des deux est une **condition nécessaire et suffisante** pour l’autre. Dans les théorèmes, l’hypothèse est une condition suffisante pour la conclusion ; la reconnaissance de la direction de l’implication a été prouvée permet d’utiliser le théorème dans la direction correcte.
:::

:::esempio
Pour un nombre naturel $n$, « être un multiple de $4$ » est une condition *suffisante* pour « être égal », car chaque multiple de $4$ est égal ; par conséquent « être égal » est une condition *nécessaire* pour « être un multiple de $4$ ». En revanche, la condition « être pair » ne suffit pas pour « être multiple de $4$ » car $n = 6$ est pair et donne un reste de $2$ dans la division par $4$. Dans les nombres réels, $x = 2 \Leftrightarrow x^3 = 8$ tient, parce que le cube prend chaque valeur une seule fois, donc chaque égalité est une condition nécessaire et suffisante pour l’autre.
:::

:::esempio{titolo="Conditions avec inégalité"}
Pour le vrai $x$ nous comparons « $x^2 < 4$ » et « $x < 2$ ». L’inégalité $x^2 < 4$ a les solutions $-2 < x < 2$, et chacune de ces valeurs satisfait $x < 2$, donc l’implication $x^2 < 4 \Rightarrow x < 2$ est vrai. L’implication inverse est fausse, parce que $x = -3$ satisfait $x < 2$ et pour cette valeur $x^2 = 9 \geq 4$. Par conséquent, « $x^2 < 4$ » est une condition **suffisante et non nécessaire** pour « $x < 2$ », et « $x < 2$ » est une condition **nécessaire et insuffisant** pour « $x^2 < 4$ ».

::grafico{f="x^2;4" xmin=-4 xmax=4 ymin=-1 ymax=10 area="4;x^2;-2;2" punti="-2,4,pieno;2,4,pieno;-3,9,pieno" segmenti="-3,0,-3,9" legenda="y = x^2;y = 4" titolo="Pour $-2 < x < 2$ le graphique de $y = x^2$ se trouve sous la droite $y = 4$ ; la valeur $x = -3$ satisfait $x < 2$ et a $x^2 = 9$"}

:::

:::osservazione
L’expression « $p$ seulement si $q$ » signifie $p \Rightarrow q$, c’est-à-dire que $q$ est une condition nécessaire pour $p$. La phrase « un entier est un multiple de $6$ seulement s’il est pair » est vraie, car $6k = 2 \cdot 3k$ ; la phrase « un entier est même seulement s’il est un multiple de $6$ » est fausse, parce que $4$ est même et n’est pas un multiple de $6$. Dans « $p$ si et seulement si $q$ », la partie « si $q$ » exprime l’implication $q \Rightarrow p$ et la partie « seulement si $q$ » exprime l’implication $p \Rightarrow q$.
:::

## Quantificateurs

:::definizione{#quantificatori titolo="Quantificateur universel et existentiel"}
Un prédicat $p(x)$ devient une proposition lorsque la variable est quantifiée :

- $\forall x \in A : p(x)$ (« pour chaque $x$ dans $A$, $p(x)$ détient ») est vrai lorsque $p(x)$ est vrai pour *tous* les éléments de $A$ ;
- $\exists x \in A : p(x)$ (« il existe *au moins un* $x$ dans $A$ pour lequel $p(x)$ détient ») est vrai lorsque $p(x)$ est vrai pour au moins un élément de $A$.

Le symbole $\in$ est lu « appartient à », et $A$ est l’ensemble des valeurs que la variable $x$ peut prendre ; $\mathbb{R}$ indique l’ensemble des nombres réels et $\mathbb{N}$ l’ensemble des nombres naturels $0, 1, 2, \dots$

Pour prouver une proposition universelle, il faut un argument valable pour chaque élément, et un seul **contre-exemple** suffit pour la réfuter ; pour prouver une proposition existentielle, il suffit d’exposer un élément qui satisfait le prédicat.
:::

:::esempio
« $\forall x \in \mathbb{R} : x^2 \geq 0$ » est **vrai**, parce que le carré de chaque nombre réel est supérieur ou égal à zéro. « $\forall x \in \mathbb{R} : x^2 > 0$ » est **faux**, parce que pour $x = 0$ on a $x^2 = 0$, donc $x = 0$ est un contre-exemple. « $\exists x \in \mathbb{R} : x^2 = 2$ » est vrai, parce que $x = \sqrt{2}$ satisfait à l’égalité.

::grafico{f="x^2;2" xmin=-3 xmax=3 ymin=-1 ymax=5 punti="0,0,pieno;1.4142,2,pieno;-1.4142,2,pieno" etichette="0.2,-0.6,x = 0;1.6,1.5,x = √2;-2.35,1.5,x = −√2" titolo="$y = x^2$ se trouve au-dessus de l’axe $x$ à tous les points autres que $x = 0$, qui est le contre-exemple pour $x^2 > 0$ ; la droite $y = 2$ répond au graphique à $x = \sqrt{2}$ et à $x = -\sqrt{2}$"}

:::

:::esempio{titolo="Le rôle de l’ensemble"}
Avec $A = \{1, 2, 3, 4\}$ la proposition « $\forall x \in A : x^2 \leq 16$ » est vraie, car les carrés des éléments de $A$ sont $1$, $4$, $9$, $16$ et ils sont tous inférieurs ou égaux à $16$. La proposition « $\exists x \in A : x^2 = 8$ » est fausse, car aucun des quatre carrés n’est égal à $8$ ; au contraire, « $\exists x \in \mathbb{R} : x^2 = 8$ » est vrai, parce que $x = 2\sqrt{2}$ satisfait $x^2 = 4 \cdot 2 = 8$. L’ensemble dans lequel les plages de variables font donc partie de la proposition, et le changement de l’ensemble peut changer la valeur de vérité.
:::

:::teorema{#negazione-dei-quantificatori titolo="Négation d’énoncés quantifiés"}
$$
\lnot \bigl( \forall x \in A : p(x) \bigr) \equiv \exists x \in A : \lnot p(x),
\qquad
\lnot \bigl( \exists x \in A : p(x) \bigr) \equiv \forall x \in A : \lnot p(x) .
$$
Négation **swaps** $\forall$ avec $\exists$ et **nie le prédicat**. Avec plusieurs quantificateurs on procède de l’extérieur vers l’intérieur, les échangeant un par un, et à la fin nie le prédicat. Cette règle est nécessaire dans toute l’analyse, car les définitions de limite contiennent des chaînes de quantificateurs et leur négation est la première étape de nombreuses vérifications et preuves.
:::

:::attenzione
La négation d’une proposition universelle change le quantificateur ainsi que le prédicat. La proposition « $\forall x \in \mathbb{R} : x^2 > 0$ » est fausse, car pour $x = 0$ on a $x^2 = 0$. Sa négation est « $\exists x \in \mathbb{R} : x^2 \leq 0$ », ce qui est vrai précisément pour $x = 0$. Négatif seulement le prédicat donne plutôt « $\forall x \in \mathbb{R} : x^2 \leq 0$ », ce qui est faux, parce que pour $x = 1$ on a $x^2 = 1 > 0$. Cette proposition et la première sont toutes deux fausses, donc elles ne sont *pas* la négation de l’autre, parce qu’une proposition et sa négation ont toujours des valeurs de vérité opposées.
:::

:::esempio{titolo="Négation avec deux quantificateurs"}
La proposition « $\forall x \in \mathbb{R} \ \exists y \in \mathbb{R} : y > x$ » est vraie, car pour chaque $x$ le nombre $y = x + 1$ satisfait $y > x$. Sa négation est « $\exists x \in \mathbb{R} \ \forall y \in \mathbb{R} : y \leq x$ », qui affirme l’existence d’un nombre réel supérieur ou égal à chaque nombre réel ; puisqu’il s’agit de la négation d’une proposition vraie, il est **faux**.
:::

:::osservazione
L’*ordre* des quantificateurs **change le sens**. « $\forall x \ \exists y : y > x$ » est vrai dans les réels, parce que $y$ peut dépendre de $x$ ; « $\exists y \ \forall x : y > x$ » est faux, parce qu’il nécessite un seul $y$ plus grand que tous les $x$, y compris $y$ lui-même.
:::

## Techniques de preuve

Les trois techniques suivantes démontrent une implication $p \Rightarrow q$ de différentes manières.

:::definizione{#dimostrazione-diretta titolo="Preuve directe"}
L’hypothèse $p$ est supposée vraie et, par une **chaîne de déductions**, on arrive à la conclusion $q$. C’est la structure de la plupart des preuves et de chaque exercice effectué : chaque étape est une petite déduction de ce qui a déjà été établi.
:::

:::esempio{titolo="La somme de deux nombres pairs est paire"}
Par hypothèse, $m$ et $n$ sont pairs. On a donc $m = 2a$ et $n = 2b$, avec $a$ et $b$ entiers. Alors
$$
m + n = 2a + 2b = 2(a + b) .
$$
La somme est le double de l’entier $a + b$, donc elle est **paire**.
:::

:::attenzione
Une proposition universelle n’est *pas* prouvée en vérifiant un nombre limité de cas. Le nombre $n^2 + n + 41$ est prime pour chaque $n$ naturel de $0$ à $39$ ; pour $n = 40$, cependant, on a
$$
40^2 + 40 + 41 = 40 \cdot (40 + 1) + 41 = 41 \cdot 40 + 41 = 41^2 = 1681 ,
$$
Ce qui n’est pas le premier. Par conséquent, la proposition « $\forall n \in \mathbb{N} : n^2 + n + 41$ est prime » est fausse et $n = 40$ est un **contre-exemple** pour elle.
:::

:::definizione{#dimostrazione-per-contronominale titolo="Démonstration par contraposition"}
Pour prouver que $p \Rightarrow q$ on prouve la **contraposée** $\lnot q \Rightarrow \lnot p$, qui est une proposition **équivalent**. Il est pratique lorsque la négation de la conclusion est plus facile à gérer que l’hypothèse, comme dans les propositions sur des nombres pairs et impairs.
:::

:::esempio{titolo="Si n² est pair, alors n est pair"}
La contraposée est « si $n$ est impair, alors $n^2$ est impair ». Par hypothèse $n = 2a + 1$ avec $a$ un entier, donc
$$
n^2 = 4a^2 + 4a + 1 = 2(2a^2 + 2a) + 1 ,
$$
qui est un nombre impair. La contraposée est **vraie**, donc l’implication initiale est également vrai.
:::

:::definizione{#dimostrazione-per-assurdo titolo="Démonstration par l’absurde"}
On suppose que la conclusion est *fausse* et, en déduisant correctement, arrive à une **contradiction**, c’est-à-dire à une fausse proposition ou à la négation de l’hypothèse. Comme seules les véritables conclusions découlent de vrais prémisses, l’hypothèse était fausse, donc la conclusion est **vraie**. Pour prouver $p \Rightarrow q$ par contradiction on suppose $p \land \lnot q$, qui est la négation de l’implication.
:::

:::esempio{titolo="La racine carrée de 2 est irrationnelle"}
Supposons, **pour contradiction**, que $\sqrt{2}$ soit rationnel, c’est-à-dire $\sqrt{2} = \dfrac{m}{n}$ avec des entiers positifs $m$ et $n$ sans facteurs communs. En élevant au carré, on obtient $m^2 = 2n^2$, donc $m^2$ est pair. Comme le carré d’un nombre impair est impair, $m$ est pair, soit $m = 2k$ avec $k$ entier. Substituant donne $4k^2 = 2n^2$, c’est-à-dire $n^2 = 2k^2$, donc par le même argument $n$ est également pair. Ensuite, $m$ et $n$ ont le facteur commun $2$, contrairement au choix fait au début. L’hypothèse conduit à une contradiction, donc $\sqrt{2}$ est **Irrationnel**.
:::
