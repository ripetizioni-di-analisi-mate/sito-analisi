---
titolo: "Ensembles, raisonnement par récurrence et fonctions usuelles"
sommario: "Le langage des ensembles, les nombres de ℕ à ℝ, le raisonnement par récurrence et la formule du binôme de Newton. Les fonctions usuelles et leurs courbes complètent ces bases de l’analyse."
---

## Le langage des ensembles

:::definizione{#insiemi titolo="Ensemble, appartenance et inclusion"}
Un **ensemble** est une collection d’objets, appelée **éléments**. La notation $x \in A$ signifie que $x$ est un élément de $A$ ; $x \notin A$ signifie qu’il ne l’est pas. Un ensemble est donné en énumérant ses éléments, comme dans $\{1, 2, 3\}$, ou en indiquant la propriété qui les identifie : $\{x \in E : P(x)\}$ est l’ensemble des éléments de $E$ pour lesquels $P(x)$ est vrai. Le ensemble vide $\emptyset$ est le ensemble sans éléments.

$A \subseteq B$ ($A$ est contenu dans $B$, ou $A$ est un **sous-ensemble** de $B$) signifie que *chaque* élément de $A$ appartient également à $B$. L’égalité des ensembles est équivalente à **l’inclusion mutuelle** :
$$
A = B \iff
\begin{cases}
A \subseteq B \\[2pt]
B \subseteq A
\end{cases}
$$
L’inclusion mutuelle est la méthode utilisée pour prouver que deux ensembles sont égaux : les deux inclusions sont vérifiées *séparément*.

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="$A \subseteq B$ : chaque élément de $A$ appartient également à $B$"}

:::

:::esempio
$A = \{x \in \mathbb{R} : x^2 < 4\}$. Nous avons $1 \in A$ parce que $1^2 = 1 < 4$, et $3 \notin A$ parce que $3^2 = 9 \geq 4$. De plus, $\{0, 1\} \subseteq A$, parce que les deux éléments satisfont à la condition $x^2 < 4$.
:::

:::attenzione
Les symboles $\in$ et $\subseteq$ ont des significations **différentes** : $\in$ relie un élément à un ensemble, $\subseteq$ relie deux ensembles. Pour $A = \{1, 2\}$, les instructions correctes sont $1 \in A$ et $\{1\} \subseteq A$ ; les instructions $1 \subseteq A$ et $\{1\} \in A$ sont fausses, car $1$ n’est pas un ensemble et $\{1\}$ n’est pas l’un des deux éléments de $A$.
:::

## Opérations sur les ensembles<span id="opérations-sur-ensembles"></span>

:::definizione{#operazioni-tra-insiemi titolo="Union, intersection, différence, complément"}
Pour les sous-ensembles $A$ et $B$ d’un ensemble universel $E$ :
$$
\begin{gathered}
A \cup B = \{x : x \in A \text{ ou } x \in B\}, \qquad
A \cap B = \{x : x \in A \text{ et } x \in B\}, \\[6pt]
A \setminus B = \{x : x \in A \text{ et } x \notin B\}, \qquad
A^{c} = E \setminus A .
\end{gathered}
$$
Le « ou » de la réunion n’est *pas* exclusif : les éléments communs à $A$ et $B$ appartiennent à la réunion. Si $A \cap B = \emptyset$, les ensembles sont appelés **disjoint**. Le complément dépend de l’ensemble universel $E$ ; pour les sous-ensembles de $\mathbb{R}$, sauf indication contraire, l’ensemble universel est $\mathbb{R}$. Les opérations traduisent les connectifs logiques, donc l’ensemble de solution d’un système d’inégalités est l’**intersection** des ensembles de solution des inégalités individuelles, et l’ensemble de solution d’une inégalité résolue par cas est l’**Union européenne** des solutions des cas.

::venn{tipo="disgiunti" titolo="Ensembles disjoints : $A \cap B = \emptyset$"}

::venn{ambiente="E" zone="u" universo=1 titolo="La loi de De Morgan $(A \cup B)^{c} = A^{c} \cap B^{c}$ : les éléments extérieurs à la réunion sont extérieurs à $A$ et à $B$"}

::venn{ambiente="E" zone="a,b,u" universo=1 titolo="La loi $(A \cap B)^{c} = A^{c} \cup B^{c}$ de De Morgan : les éléments à l’extérieur de l’intersection sont à l’extérieur de $A$ ou à l’extérieur de $B$"}

::venn{tipo="tre" zone="ab,ac,abc" titolo="Propriété distributive $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$"}

::venn{tipo="tre" zone="a,ab,ac,abc,bc" titolo="Propriété distributive $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$"}

:::

:::esempio
$A = \{1, 2, 3, 4\}$ et $B = \{3, 4, 5\}$, avec ensemble universel $E = \{1, 2, 3, 4, 5, 6\}$ :
$$
A \cup B = \{1, 2, 3, 4, 5\}, \quad A \cap B = \{3, 4\}, \quad A \setminus B = \{1, 2\}, \quad B \setminus A = \{5\}, \quad A^{c} = \{5, 6\} .
$$

::venn{ambiente="E" zone="a,ab,b" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A \cup B = \{1, 2, 3, 4, 5\}$"}

::venn{ambiente="E" zone="ab" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A \cap B = \{3, 4\}$"}

::venn{ambiente="E" zone="a" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A \setminus B = \{1, 2\}$"}

::venn{ambiente="E" zone="a,b" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$(A \setminus B) \cup (B \setminus A) = \{1, 2, 5\}$ : les éléments qui se trouvent dans seulement un des deux ensembles forment la différence symétrique $A \,\triangle\, B$"}

::venn{ambiente="E" zone="b,u" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A^{c} = E \setminus A = \{5, 6\}$"}

:::

:::definizione{#prodotto-cartesiano titolo="Produit cartésien"}
Le **Produit cartésien** de $A$ et $B$ est le ensemble de paires ordonnées
$$
A \times B = \{(a, b) : a \in A,\ b \in B\} .
$$
En paires, l’ordre *Questions diverses*, donc en général $A \times B \neq B \times A$ : pour $A = \{1, 2\}$ et $B = \{0\}$, nous avons $A \times B = \{(1, 0), (2, 0)\}$ et $B \times A = \{(0, 1), (0, 2)\}$. Le ensemble $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ est le **Avion cartésien** : les graphiques des fonctions en sont des sous-ensembles, donc le produit cartésien est le paramètre dans lequel les fonctions sont étudiées.
:::

## Ensembles de nombres<span id="les-ensembles-de-nombres"></span>

:::definizione{#insiemi-numerici titolo="Les ensembles de nombres N, Z, Q et R"}
$$
\mathbb{N} = \{0, 1, 2, 3, \dots\}, \qquad
\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}, \qquad
\mathbb{Q} = \left\{ \frac{m}{n} : m \in \mathbb{Z},\ n \in \mathbb{N},\ n \geq 1 \right\} .
$$
$\mathbb{R}$ est l’ensemble de nombres réels, qui peuvent être représentés par des expansions décimales finies ou infinies ; les rationnels sont *exactement* ceux avec une extension décimale terminée ou répétée. Les inclusions strictes $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ sont maintenues. Chaque extension fait des équations solvables qui n’étaient pas solvables avant : $x + 3 = 1$ n’a pas de solution dans $\mathbb{N}$ et en a une dans $\mathbb{Z}$ ; $2x = 1$ n’a pas de solution dans $\mathbb{Z}$ et en a une dans $\mathbb{Q}$ ; $x^2 = 2$ n’a pas de solution dans $\mathbb{Q}$, comme le montre le théorème sur l’irrationalité de $\sqrt{2}$ et en a une dans $\mathbb{R}$. Les nombres réels qui ne sont pas rationnels sont appelés **Irrationnel**. $\mathbb{Q}$ est **dense** en $\mathbb{R}$ : entre deux nombres réels distincts il y a toujours un nombre rationnel, et aussi un nombre irrationnel.
:::

::::teorema{#radice-di-due titolo="Irrationalité de la racine carrée de 2"}
Il n’y a pas de nombre rationnel $x$ tel que $x^2 = 2$ : le nombre $\sqrt{2}$ est **Irrationnel**. Le théorème montre que $\mathbb{Q}$ a **lacunes**, puisque la géométrie élémentaire produit déjà la longueur $\sqrt{2}$ comme diagonale du carré avec le côté $1$. Le même argument par contradiction prouve l’irrationalité de $\sqrt{3}$, $\sqrt{5}$, $\sqrt{6}$ et en général de $\sqrt{p}$ avec $p$ prime.

:::dimostrazione
Supposons, **par contradiction**, qu’il existe un nombre rationnel dont le carré est $2$, et écrivez-le en tant que fraction en termes les plus bas : $x = \dfrac{m}{n}$ avec des entiers $m$ et $n$ n’ayant pas de diviseurs communs, $n \geq 1$. De $\dfrac{m^2}{n^2} = 2$ il s’ensuit que $m^2 = 2n^2$, donc $m^2$ est pair. Le carré d’un nombre impair est impair. Ainsi, $m$ est pair et s’écrit $m = 2k$ avec $k$ entier. Substituant donne $4k^2 = 2n^2$, c’est-à-dire $n^2 = 2k^2$, donc $n^2$ est également pair et, pour la même raison, $n$ est pair. Ensuite, $m$ et $n$ ont le diviseur commun $2$, qui **contredit** l’hypothèse que la fraction est en termes les plus bas. La contradiction montre qu’il n’existe pas de nombre aussi rationnel.
:::
::::

:::definizione{#assiomi-dei-reali titolo="Axiomes des nombres réels"}
Toutes les propriétés de $\mathbb{R}$ proviennent de trois groupes de **axiomes**, que nous acceptons sans preuve.

- **Des axiomes de terrain.** L’ajout et la multiplication sont définis sur $\mathbb{R}$. Les deux opérations sont associatives et commutatives, et la loi distributive $a\,(b + c) = a\,b + a\,c$ détient. Il existe des éléments d’identité $0$ et $1$, avec $0 \neq 1$, tels que $a + 0 = a$ et $a \cdot 1 = a$. Chaque $a$ a un additif inverse $-a$ satisfaisant $a + (-a) = 0$, et chaque $a \neq 0$ a un $a^{-1}$ réciproque satisfaisant $a \cdot a^{-1} = 1$.
- **Commandez des axiomes.** Le ensemble $\mathbb{R}$ porte une relation d’ordre $\leq$. Pour deux numéros, $a \leq b$ ou $b \leq a$ est retenu. Si les deux tiennent, alors $a = b$. De $a \leq b$ et $b \leq c$ il s’ensuit que $a \leq c$. La commande est compatible avec les opérations. En particulier, $a \leq b$ implique $a + c \leq b + c$ pour chaque $c$, et $0 \leq a$ et $0 \leq b$ implique $0 \leq a\,b$.
- **Axiome de l’intégralité.** Laisser $A$ et $B$ être des sous-ensembles non vides de $\mathbb{R}$ tels que $a \leq b$ pour chaque $a \in A$ et chaque $b \in B$. Ensuite, il existe au moins un nombre réel $c$, appelé un **élément de séparation**, de sorte que
$$
a \leq c \leq b \qquad \text{pour tout } a \in A \text{ et chaque } b \in B .
$$

Les règles de l’algèbre et les inégalités découlent des deux premiers groupes d’axiomes. Les exemples incluent $a \cdot 0 = 0$, les règles des signes et le renversement d’une inégalité lorsqu’on multiplie par un nombre négatif. Le ensemble $\mathbb{Q}$ satisfait également le champ et commande les axiomes, mais il ne satisfait *pas* l’axiome complet. En effet, $A = \{x \in \mathbb{Q} : x > 0,\ x^2 < 2\}$ et $B = \{x \in \mathbb{Q} : x > 0,\ x^2 > 2\}$ satisfont à l’hypothèse, et leur seul élément de séparation est $\sqrt{2}$, ce qui est irrationnel. L’axiome complet assure l’existence de la borne supérieure.
:::

## Intervalles

:::definizione{#intervalli titolo="Intervalles et leur notation"}
Un **intervalle** est un sous-ensemble $I \subseteq \mathbb{R}$ avec cette propriété : étant donné deux points de $I$, *chaque* nombre réel entre eux appartient à $I$. Pour le vrai $a < b$ :
$$
\begin{gathered}
(a, b) = \{x : a < x < b\}, \qquad [a, b] = \{x : a \leq x \leq b\}, \\[6pt]
[a, b) = \{x : a \leq x < b\}, \qquad (a, b] = \{x : a < x \leq b\}, \\[6pt]
(a, +\infty) = \{x : x > a\}, \qquad (-\infty, b] = \{x : x \leq b\}, \qquad (-\infty, +\infty) = \mathbb{R} .
\end{gathered}
$$
Un support rond exclut le paramètre, un support carré l’inclut ; à côté de $+\infty$ et $-\infty$, qui ne sont pas des nombres réels, le support est *toujours* rond. $[a, b]$ est appelé un **intervalle fermé limité**, $(a, b)$ et **intervalle ouvert**. Les domaines des fonctions élémentaires et les ensembles de solutions des inégalités sont des intervalles ou des unions d’intervalles, donc cette notation apparaît dans chaque analyse d’une fonction.
:::

:::esempio{titolo="Opérations sur intervalles"}
$A = [0, 4)$ et $B = (2, 6]$ :
$$
A \cup B = [0, 6], \qquad A \cap B = (2, 4), \qquad A \setminus B = [0, 2], \qquad A^{c} = (-\infty, 0) \cup [4, +\infty) .
$$
Le point $2$ appartient à $A \setminus B$ parce que $2 \in A$ et $2 \notin B$, puisque $B$ exclut son propre paramètre gauche.
:::

## Majorants, minorants, maximum et minimum

:::definizione{#maggioranti-minoranti titolo="Majorant, minorant et ensemble borné"}
Soit $A \subseteq \mathbb{R}$ *non* vide. Un nombre $M \in \mathbb{R}$ est un **majorant** de $A$ si $a \leq M$ pour chaque $a \in A$ ; un nombre $m \in \mathbb{R}$ est un **minorant** si $m \leq a$ pour chaque $a \in A$. L’ensemble $A$ est dit majoré s’il admet au moins un majorant, minoré s’il admet au moins un minorant et **borné** s’il est à la fois majoré et minoré. Une borne supérieure ne peut pas appartenir à l’ensemble : les limites supérieures de $(0, 1)$ sont tous les nombres de $[1, +\infty)$, et aucune d’entre elles ne se trouve dans $(0, 1)$. Si $M$ est une borne supérieure, chaque nombre supérieur à $M$ est un aussi, de sorte que l’information utile est la plus petite des limites supérieures : ce nombre, lorsqu’il existe, est la borne supérieure.
:::

:::definizione{#massimo-minimo titolo="Maximum et minimum"}
Le **maximum** de $A$ est une borne supérieure que *appartient* fixe au ensemble :
$$
M = \max A \iff
\begin{cases}
M \in A \\[2pt]
a \leq M \quad \text{pour tout } a \in A
\end{cases}
$$
Le **minimum** est défini de façon analogue avec des limites inférieures. Le maximum, lorsqu’il existe, est **unique** : si $M_1$ et $M_2$ sont tous deux maxima, alors $M_1 \leq M_2$ parce que $M_2$ est une borne supérieure et $M_1 \in A$, et $M_2 \leq M_1$ pour la même raison, donc $M_1 = M_2$.
:::

:::esempio
$[0, 1]$ a un minimum de $0$ et un maximum de $1$. L’intervalle $(0, 1)$ **n’a pas de maximum** : en effet, pour chaque $x \in (0, 1)$, le point $\dfrac{x + 1}{2}$ appartient à $(0, 1)$ et est supérieur à $x$, de sorte qu’aucun élément de l’ensemble n’est lié à une borne supérieure. Pour la même raison $(0, 1)$ **n’a pas de minimum**.
:::

## Borne supérieure et borne inférieure

:::definizione{#sup-inf titolo="Borne supérieure et borne inférieure"}
Soit $A \subseteq \mathbb{R}$ non vide. La **borne supérieure** de $A$, indiqué par $\sup A$, est le minimum de l’ensemble des limites supérieures de $A$ ; la **borne inférieure** $\inf A$ est le maximum de l’ensemble des limites inférieures. Si $A$ n’est pas majoré, on pose $\sup A = +\infty$. S’il n’est pas minoré, on pose $\inf A = -\infty$. Si le maximum existe, alors $\sup A = \max A$ ; inversement, si $\sup A \in A$, alors $\sup A$ est le maximum de $A$. La borne supérieure existe même lorsque le maximum n’existe pas : $\sup\,(0, 1) = 1$ et $\inf\,(0, 1) = 0$, et aucun d’eux n’appartient à l’intervalle. Pour cette raison, sup et inf sont les outils utilisés pour décrire la limite d’un ensemble et, dans les chapitres suivants, d’une fonction ou d’une suite.
:::

::::teorema{#caratterizzazione-sup titolo="Caractérisation des bornes supérieure et inférieure à l’aide de ε"}
Soit $A \subseteq \mathbb{R}$ non vide et $L \in \mathbb{R}$. $L = \sup A$ alors *si et seulement si*
$$
\begin{cases}
a \leq L \quad \text{pour tout } a \in A \\[4pt]
\text{pour tout } \varepsilon > 0 \ \text{il existe } a \in A \ \text{tel que } a > L - \varepsilon
\end{cases}
$$
$\ell = \inf A$ est également le seul et unique $\ell \leq a$ pour chaque $a \in A$ et pour chaque $\varepsilon > 0$ il existe $a \in A$ tel que $a < \ell + \varepsilon$. La première condition indique que $L$ est un **majorant** ; la seconde indique que, en dessous de $L$ par *une quelconque* montant $\varepsilon$, l’ensemble contient un élément au-delà de $L - \varepsilon$. Dans les vérifications, la deuxième condition devient une inégalité dans la variable qui décrit les éléments de $A$.

:::dimostrazione
La deuxième condition précise que, pour chaque $\varepsilon > 0$, le nombre $L - \varepsilon$ n’est *pas* une borne supérieure de $A$. Comme chaque nombre inférieur à $L$ peut être écrit comme $L - \varepsilon$ pour un $\varepsilon > 0$ approprié, les deux conditions sont équivalentes à : $L$ est une borne supérieure de $A$ et pas moins de $L$ est une. Cela signifie que $L$ est le **plus petit majorant**, c’est-à-dire $L = \sup A$. Pour la borne inférieure, l’argument est le même, avec des limites inférieures.
:::
::::

:::osservazione
Pour les ensembles non limités, la caractérisation prend une forme différente : $\sup A = +\infty$ est équivalent à dire que pour chaque $M > 0$ il existe $a \in A$ avec $a > M$. En particulier $\sup \mathbb{N} = +\infty$, parce que pour chaque $M$ réel il existe un nombre naturel supérieur à $M$ (**Propriété archimède** des nombres réels). Ce fait entre dans presque toutes les vérifications avec $\varepsilon$, pour garantir l’existence d’un nombre naturel $n > \dfrac{1}{\varepsilon}$.
:::

:::esempio{titolo="Vérification avec caractérisation"}
$A = \left\{ \dfrac{1}{n} : n \in \mathbb{N},\ n \geq 1 \right\}$. La borne supérieure est $1$ : en effet $1 \in A$ et $\dfrac{1}{n} \leq 1$ pour chaque $n \geq 1$, donc $1$ est le maximum, et le maximum coïncide avec la borne supérieure. La borne inférieure est $0$ : puisque $\dfrac{1}{n} > 0$ pour chaque $n$, le nombre $0$ est un lien inférieur ; $\varepsilon > 0$, par la **Propriété archimède** il existe un nombre naturel $n > \dfrac{1}{\varepsilon}$, et pour ce $n$ nous avons $\dfrac{1}{n} < \varepsilon$. Les deux conditions de la caractérisation sont **satisfait**, donc $\inf A = 0$. Comme $0 \notin A$, le ensemble **n’a pas de minimum**.
:::

## Complétude de ℝ<span id="lexhaustivité-de-r"></span>

::::teorema{#completezza titolo="L’intégralité de R"}
Toute partie non vide et majorée de $\mathbb{R}$ possède une **borne supérieure** dans $\mathbb{R}$. Toute partie non vide et minorée admet une borne inférieure. Cette propriété, appelée **exhaustivité**, découle de l’axiome complet pour les nombres réels. Il distingue $\mathbb{R}$ de $\mathbb{Q}$ et sous-tend les théorèmes d’existence de l’analyse. Par exemple, la preuve du théorème de Bolzano dans le chapitre sur les limites et la continuité construit un zéro comme borne supérieure d’un ensemble.

:::dimostrazione
Soit $A$ une partie non vide et majorée. Notons $B$ l’ensemble des majorants de $A$, non vide par hypothèse. Par définition, une borne supérieure, $a \leq b$ pour chaque $a \in A$ et chaque $b \in B$. Par le **axiome complet**, il y a un nombre réel $c$ tel que $a \leq c \leq b$ pour chaque $a \in A$ et chaque $b \in B$. La première inégalité indique que $c$ est une borne supérieure de $A$, donc $c \in B$. La seconde indique que $c$ est inférieur ou égal à chaque élément de $B$. $c$ est donc le **plus petit majorant** de $A$, c’est-à-dire $c = \sup A$. Si $A$ est non vide et minoré, le même raisonnement appliqué à l’ensemble des minorants de $A$ et à l’ensemble $A$ donne un élément séparateur qui est le plus grand des minorants, à savoir $\inf A$.
:::
::::

:::richiamo{titolo="Axiome complet"}
Si $A$ et $B$ sont des sous-ensembles non vides de $\mathbb{R}$ avec $a \leq b$ pour chaque $a \in A$ et chaque $b \in B$, il existe $c \in \mathbb{R}$ de sorte que $a \leq c \leq b$ pour chaque $a \in A$ et chaque $b \in B$.
:::

:::osservazione
$\mathbb{Q}$ complet **ne tient pas**. Soit $A = \{x \in \mathbb{Q} : x \geq 0,\ x^2 < 2\}$. Cet ensemble est non vide puisque $1 \in A$. Il est majoré puisque $x \geq 2$ implique $x^2 \geq 4 > 2$, donc $2$ en est un majorant. Dans $\mathbb{R}$, son borne supérieure est $\sqrt{2}$, ce qui n’est pas rationnel. Parmi les seuls nombres rationnels, par contre, $A$ n’a pas de borne supérieure. Chaque $L$ lié supérieur rationnel satisfait $L > \sqrt{2}$ : si $L < \sqrt{2}$, par la **masse volumique** de $\mathbb{Q}$, il existerait un $q$ rationnel avec $L < q < \sqrt{2}$, qui appartiendra à $A$ (c’est positif, car $q > L \geq 1$, puisque $L$ est lié supérieur et $1 \in A$, et son carré est inférieur à $2$) et dépasserait $L$ ; l’égalité $L = \sqrt{2}$ est exclue parce que $\sqrt{2} \notin \mathbb{Q}$. Là encore, par densité, il existe un $q'$ rationnel avec $\sqrt{2} < q' < L$, et $q'$ est une borne supérieure de $A$ inférieure à $L$, puisque chaque $x \in A$ satisfait $x < \sqrt{2} < q'$. Par conséquent, aucune borne supérieure rationnelle n’est la moins importante des limites supérieures rationnelles et, dans $\mathbb{Q}$, la valeur $A$ **n’a pas de borne supérieure**.
:::

## Le principe de récurrence

:::teorema{#induzione titolo="Principe de récurrence"}
Soit $P(n)$ une proposition dépendant d’un entier naturel $n$ et soit $n_0 \in \mathbb{N}$. Si
$$
\begin{cases}
P(n_0) \ \text{est vrai} \\[4pt]
\text{pour tout } n \geq n_0, \ \text{si } P(n) \ \text{est vrai alors } P(n+1) \ \text{est vrai}
\end{cases}
$$
alors $P(n)$ est vrai pour *chaque* $n \geq n_0$. La première condition est l’**initialisation** et la seconde l’**hérédité**. Lors de cette seconde étape, l’affirmation $P(n)$ que l’on suppose vraie est appelée **hypothèse de récurrence**. Le principe est considéré comme une propriété de l’ensemble $\mathbb{N}$. Il est utilisé pour prouver des identités, des inégalités et des propriétés de division qui dépendent d’un indice naturel, et chaque preuve par récurrence est organisée en deux points : la vérification du cas de base et la vérification de l’étape. Les premières applications sont la formule pour la somme des premiers nombres naturels $n$ et l’inégalité de Bernoulli.
:::

:::attenzione
L’étape d’hérédité *seul* ne suffit pas : sans le boîtier de base **rien ne peut être conclu**. Pour la proposition $P(n)$ : « $n \geq n + 1$ » l’étape est vérifiée, car l’ajout de $1$ aux deux côtés de $n \geq n + 1$ donne $n + 1 \geq n + 2$ ; le boîtier de base est **faux** pour chaque choix de $n_0$, et en effet pas de $P(n)$ est vrai.
:::

## La somme des premiers nombres naturels

::::teorema{#somma-dei-primi-n titolo="Somme des premiers nombres naturels"}
Pour chaque $n \geq 1$ :
$$
1 + 2 + \cdots + n = \sum_{k=1}^{n} k = \frac{n(n+1)}{2} .
$$
C’est le premier exemple d’un **raisonnement par récurrence**, et la formule réapparaît dans le calcul des sommes et dans le chapitre sur les séries. Par exemple, la somme des premiers nombres naturels $100$ est $\dfrac{100 \cdot 101}{2} = 5050$.

:::dimostrazione
Coque de base ($n = 1$) : le côté gauche est égal à $1$ et le côté droit à $\dfrac{1 \cdot 2}{2} = 1$, donc $P(1)$ est vrai. Étape : Supposons que $P(n)$ est vrai, c’est-à-dire $\displaystyle\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$. Alors
$$
\sum_{k=1}^{n+1} k
= \sum_{k=1}^{n} k + (n+1)
= \frac{n(n+1)}{2} + (n+1)
= (n+1)\left( \frac{n}{2} + 1 \right)
= \frac{(n+1)(n+2)}{2} ,
$$
qui est la formule avec $n + 1$ à la place de $n$. $P(n)$ implique donc $P(n+1)$ et, par le **principe de récurrence**, la formule est retenue pour chaque $n \geq 1$.
:::
::::

## L’inégalité de Bernoulli

::::teorema{#bernoulli titolo="L’inégalité de Bernoulli"}
Pour chaque nombre réel $x \geq -1$ et chaque $n \in \mathbb{N}$ :
$$
(1 + x)^n \geq 1 + nx .
$$
L’inégalité limite une puissance *ci-dessous* par une expression de premier degré en $n$, qui est beaucoup plus simple à contrôler. Avec $x = 1$, il donne $2^n \geq 1 + n$ pour chaque $n$. On l’utilise pour étudier les suites géométriques et construire le nombre $e$. Voir les rappels sur les suites dans le chapitre consacré aux séries.

:::dimostrazione
Nous procédons par **récurrence** sur $n$, avec $x \geq -1$ corrigé. Cas de base ($n = 0$) : $(1 + x)^0 = 1$ et $1 + 0 \cdot x = 1$, de sorte que l’inégalité tient avec égalité. Étape : Supposons que $(1 + x)^n \geq 1 + nx$. Comme $x \geq -1$, le facteur $1 + x$ est **non négatif**, donc multiplier les deux côtés de l’hypothèse de récurrence par $1 + x$ ne change *pas* la direction de l’inégalité :
$$
(1 + x)^{n+1}
= (1 + x)^n (1 + x)
\geq (1 + nx)(1 + x)
= 1 + (n+1)x + nx^2
\geq 1 + (n+1)x ,
$$
puisque $nx^2 \geq 0$. Par le **principe de récurrence** l’inégalité tient pour chaque $n$. L’hypothèse $x \geq -1$ est utilisée dans le **étape** : elle garantit que la multiplication par $1 + x$ préserve la direction de l’inégalité.
:::
::::

## La factorielle<span id="les-facteurs"></span>

:::definizione{#fattoriale titolo="Factorielle"}
Pour $n \geq 1$ la **factorielle** de $n$ est le produit des nombres naturels de $1$ à $n$ :
$$
n! = n \cdot (n-1) \cdots 2 \cdot 1, \qquad 0! = 1 .
$$
La **formule récursive** $(n+1)! = (n+1) \cdot n!$ est maintenu, et le choix $0! = 1$ le rend valide aussi pour $n = 0$, en plus de donner un sens aux formules pour les coefficients binomiaux. Les premières valeurs sont $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$. Le factorielle compte les façons de commander des objets $n$ distincts et développe *très rapidement* : $10! = 3628800$. Dans les calculs, les facteurs sont simplifiés avec la formule récursive, par exemple $\dfrac{10!}{8!} = 10 \cdot 9 = 90$.
:::

## Coefficients binomiaux<span id="coefficients-binômes"></span>

:::definizione{#coefficiente-binomiale titolo="Coefficient binomial"}
Pour $n, k \in \mathbb{N}$ avec $0 \leq k \leq n$ :
$$
\binom{n}{k} = \frac{n!}{k!\,(n-k)!} .
$$
Le coefficient binomial **compte les sous-ensembles** avec des éléments $k$ d’un ensemble avec des éléments $n$, c’est donc *toujours* un nombre naturel. Dans les calculs, il est pratique de **simplifier les facteurs** avant de multiplier :
$$
\binom{5}{2} = \frac{5!}{2!\,3!} = \frac{5 \cdot 4}{2} = 10 .
$$
:::

:::teorema{#proprieta-binomiali titolo="Propriétés des coefficients binômes"}
Pour $0 \leq k \leq n$ :
$$
\binom{n}{0} = \binom{n}{n} = 1, \qquad
\binom{n}{k} = \binom{n}{n-k}, \qquad
\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1} \quad (k \leq n - 1).
$$
Les deux premières propriétés découlent de la définition ; en particulier, la seconde tient parce que l’échange de $k$ avec $n - k$ laisse le dénominateur $k!\,(n-k)!$ inchangé. Le troisième est **La règle de Pascal** et est vérifié en apportant les deux fractions au dénominateur commun $(k+1)!\,(n-k)!$. La règle de Pascal génère **Triangle de Pascal**, dans laquelle chaque coefficient est la somme des deux coefficients au-dessus, et entre dans l’étape d’hérédité de la preuve du théorème binôme. Par exemple $\dbinom{4}{1} + \dbinom{4}{2} = 4 + 6 = 10 = \dbinom{5}{2}$.
:::

## La formule du binôme de Newton

:::teorema{#binomio-di-newton titolo="Formule du binôme de Newton"}
Pour chaque paire de nombres réels $a$ et $b$ et chaque $n \in \mathbb{N}$ :
$$
(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{\,n-k}\, b^{\,k}
= a^n + n\,a^{n-1}b + \binom{n}{2} a^{n-2}b^2 + \cdots + n\,a\,b^{n-1} + b^n .
$$
Pour $n = 2$ et $n = 3$, la formule donne le carré et le cube d’un binomial. La preuve est produite par **récurrence** sur $n$ : dans l’étape, l’expansion de $(a+b)^n$ est multipliée par $a + b$ et les termes similaires sont regroupés en utilisant **La règle de Pascal**. La formule permet d’étendre toute puissance d’un binomial et de déterminer un terme unique de l’expansion *sans* calculer les autres : le terme contenant $b^k$ est $\dbinom{n}{k} a^{\,n-k} b^{\,k}$.
:::

:::esempio{titolo="Expansion d’une puissance"}
$$
(x + 2)^4
= \sum_{k=0}^{4} \binom{4}{k} x^{\,4-k}\, 2^{\,k}
= x^4 + 4 \cdot 2\,x^3 + 6 \cdot 4\,x^2 + 4 \cdot 8\,x + 16
= x^4 + 8x^3 + 24x^2 + 32x + 16 .
$$
Les coefficients binômes $1, 4, 6, 4, 1$ sont la ligne $n = 4$ de **Triangle de Pascal** ; chacun d’eux est multiplié par la puissance correspondante de $2$.
:::

:::osservazione
La formule avec $a = b = 1$ fait suite à ce qui suit :
$$
\sum_{k=0}^{n} \binom{n}{k} = 2^n ,
$$
un ensemble avec des éléments $n$ a $2^n$ **sous-ensembles** au total, puisque $\dbinom{n}{k}$ compte ceux avec des éléments $k$. Avec $a = 1$ et $b = -1$, on obtient $\displaystyle\sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$ pour chaque $n \geq 1$.
:::

## Fonctions, ensemble de définition et image

:::definizione{#funzione titolo="Fonction, ensemble de définition, ensemble d’arrivée et image"}
Une fonction $f : A \to B$ est une règle qui assigne à chaque élément $x \in A$ *un seul et un seul* élément $f(x) \in B$. Le ensemble $A$ est l’**ensemble de définition**, $B$ est l’**ensemble d’arrivée** ; l’**ensemble image** est le ensemble de valeurs atteint,
$$
f(A) = \{ y \in B : y = f(x) \ \text{pour certains}\ x \in A \} \subseteq B .
$$
La **courbe** de $f$ est le ensemble de points $(x, f(x))$ du plan, comme $x \in A$ varie. Puisque chaque $x$ correspond à une seule valeur, chaque droite verticale $x = c$ avec $c \in A$ répond au graphique en un seul point. Dans ce cours $A$ et $B$ sont des sous-ensembles de $\mathbb{R}$ ; les limites, les dérivées et les intégrales sont définis pour les fonctions de ce type, par conséquent le domaine, l’étendue et le graphique sont le point de départ de chaque chapitre suivant.
:::

:::esempio{titolo="Ensemble de définition et image de la fonction carré"}
$f(x) = x^2$ avec domaine $\mathbb{R}$. Chaque valeur prise satisfait $x^2 \geq 0$ ; inversement, chaque $y \geq 0$ est pris, parce que $f(\sqrt{y}) = y$. Par conséquent, l’image est $[0, +\infty)$. Le graphique est une **Parabole** avec le sommet à l’origine.

::grafico{f="x^2" xmin=-3 xmax=3 ymin=-1 ymax=6 titolo="$y = x^2$ : domaine $\mathbb{R}$, image $[0, +\infty)$"}

:::

## Injectivité, fonction réciproque et composition

:::definizione{#iniettiva-suriettiva titolo="Fonctions injective, surjective, bijective"}
$f : A \to B$ est

- **injective** si des éléments distincts ont des images distinctes, c’est-à-dire si $f(x_1) = f(x_2)$ implique $x_1 = x_2$ ;
- **surjectif** si l’image coïncide avec le ensemble d’arrivée, c’est-à-dire si chaque $y \in B$ est de la forme $f(x)$ pour un certain $x \in A$ ;
- **bijectif** si elle est injective et surjective, c’est-à-dire si chaque $y \in B$ provient d’un seul et même $x \in A$.

Sur le graphique, l’injectivité est lue avec **droites horizontales** : $f$ est injective si chaque droite $y = c$ répond au graphique *au plus* à un point. $f(x) = x^2$ sur $\mathbb{R}$ prend la même valeur à $1$ et à $-1$, donc sur $\mathbb{R}$ la droite $y = 1$ répond au graphique en deux points ; la restriction à $[0, +\infty)$ est injective. L’injectivité est la condition qui permet de définir la **fonction réciproque**.

::grafico{f="x^2;1" xmin=-3 xmax=3 ymin=-1 ymax=6 punti="-1,1,pieno;1,1,pieno" titolo="La droite $y = 1$ (en pointillés) rencontre la parabole $y = x^2$ aux deux points avec abscisse $-1$ et $1$ : sur $\mathbb{R}$, la fonction $x^2$ n’est pas injective."}

::grafico{f="x^2+0*sqrt(x);1" xmin=-3 xmax=3 ymin=-1 ymax=6 punti="1,1,pieno" titolo="Restreinte à $[0, +\infty)$, la fonction $x^2$ est injective. La droite $y = 1$ en pointillés ne coupe la courbe qu’au point $(1, 1)$"}

:::

:::definizione{#funzione-inversa titolo="Fonction réciproque"}
Si $f : A \to B$ est bijectif, pour chaque $y \in B$, il n’existe qu’un seul $x \in A$ avec $f(x) = y$ ; la **fonction réciproque** $f^{-1} : B \to A$ associe $y$ avec ce $x$. La séance suivante est ouverte :
$$
f^{-1}(f(x)) = x \ \text{pour tout}\ x \in A, \qquad f(f^{-1}(y)) = y \ \text{pour tout}\ y \in B .
$$
Le point $(a, b)$ appartient au graphique de $f$ *si et seulement si* $(b, a)$ appartient au graphique de $f^{-1}$, de sorte que le graphique de $f^{-1}$ est la **réflexion** du graphique de $f$ dans le bisecteur $y = x$. Lorsque $f$ est injective mais que le ensemble d’arrivée est plus grand que l’image, l’**ensemble d’arrivée est limité** à l’image et la fonction ainsi obtenue est inversée. Cette construction permet de définir les racines, le logarithme et les fonctions trigonométriques réciproques de ce chapitre.
:::

:::esempio{titolo="Inverse d’une fonction linéaire"}
$f(x) = 2x - 3$, de $\mathbb{R}$ à $\mathbb{R}$. L’équation $y = 2x - 3$ possède la solution unique $x = \dfrac{y + 3}{2}$ pour chaque $y$, donc $f$ est **bijectif** et $f^{-1}(y) = \dfrac{y + 3}{2}$. Vérifier : $f^{-1}(f(x)) = \dfrac{(2x - 3) + 3}{2} = x$.

::grafico{f="2*x-3;(x+3)/2;x" xmin=-5 xmax=6 ymin=-5 ymax=6 uguale=1 punti="0,-3,pieno,P;-3,0,pieno,P′" titolo="Les courbes de $y = 2x - 3$ et de sa réciproque $y = \dfrac{x + 3}{2}$, en pointillés, sont symétriques par rapport à la bissectrice $y = x$, en rouge. Les coordonnées des points $P = (0, -3)$ et $P' = (-3, 0)$ sont interverties"}

:::

:::definizione{#composizione titolo="Fonction composée"}
$f : A \to \mathbb{R}$ et $g : B \to \mathbb{R}$, la **fonction composée** $g \circ f$ est défini par $(g \circ f)(x) = g(f(x))$, sur le domaine
$$
\{ x \in A : f(x) \in B \} .
$$
La composition exprime des fonctions compliquées comme **chaînes de fonctions élémentaires** : $h(x) = \sqrt{x^2 + 1}$ est le composite de $f(x) = x^2 + 1$ avec $g(y) = \sqrt{y}$. Cette interprétation guide le calcul du domaine naturel et, dans le chapitre sur les dérivées, la règle de la chaîne.
:::

:::attenzione
La composition dépend de l’**ordre** des facteurs. Avec $f(x) = x + 1$ et $g(x) = x^2$, nous avons $(g \circ f)(x) = (x + 1)^2$ et $(f \circ g)(x) = x^2 + 1$ : à $x = 1$, les valeurs sont $4$ et $2$, donc $g \circ f \neq f \circ g$.
:::

## Symétries, périodicité, monotonie et caractère borné<span id="symmétrie-périodicité-monotonicité-et-limitation"></span>

:::definizione{#pari-dispari titolo="Fonction paire et fonction impaire"}
Soit $A$ symétrique par rapport à l’origine, c’est-à-dire $-x \in A$ pour chaque $x \in A$. $f : A \to \mathbb{R}$ est

- même si $f(-x) = f(x)$ pour chaque $x \in A$ ; le graphique est symétrique par rapport à l’axe $y$ ;
- **impaire** si $f(-x) = -f(x)$ pour tout $x \in A$. Sa courbe est symétrique par rapport à l’origine.

Les fonctions $x^2$, $x^4$, $|x|$ et $\cos x$ sont paires. Les fonctions $x$, $x^3$, $\sin x$ et $\tan x$ sont impaires. Une symétrie **moitié de travail** : lors de l’analyse d’une fonction, $f$ est étudié pour $x \geq 0$ et le graphique est réfléchi.

::grafico{f="x^2;x^3" xmin=-2.5 xmax=2.5 ymin=-4 ymax=5 punti="-1.5,2.25;1.5,2.25;-1.5,-3.375;1.5,3.375" segmenti="-1.5,2.25,1.5,2.25;-1.5,-3.375,1.5,3.375" titolo="$y = x^2$ est paire, sa courbe est symétrique par rapport à l’axe $y$. La fonction $y = x^3$, en pointillés, est impaire, sa courbe est symétrique par rapport à l’origine"}

:::

:::definizione{#periodica titolo="Fonction périodique"}
$f$ est **périodique** avec la période $T > 0$ si, pour chaque $x$ dans le domaine, $x + T$ appartient également au domaine et $f(x + T) = f(x)$. La plus petite période strictement positive, lorsqu’elle existe, est la **période fondamentale**. $\sin x$ et $\cos x$ ont la période fondamentale $2\pi$ ; $\tan x$ a la période fondamentale $\pi$. Le graphique se répète sous translation horizontale par $T$, de sorte que l’étude d’une fonction périodique est effectuée sur un intervalle de longueur *unique* $T$. Pour la même raison, les équations trigonométriques ont **infiniment de solutions**, listé avec un entier $k$.
:::

:::definizione{#monotona titolo="Fonction monotone"}
On dit que $f$ est **croissante** sur une partie $I$ de son domaine si $x_1 < x_2$ implique $f(x_1) \leq f(x_2)$, et **strictement croissante** si cette même hypothèse implique $f(x_1) < f(x_2)$. En inversant les inégalités sur les images, on définit les fonctions décroissantes et strictement décroissantes. Une fonction strictement monotonique est **injective**, car $x_1 < x_2$ implique, selon la direction de la monotonicité, $f(x_1) < f(x_2)$ ou $f(x_1) > f(x_2)$, et dans les deux cas $f(x_1) \neq f(x_2)$ ; il est donc inversible sur sa portée ; l’inverse est strictement monotonique dans la même direction. Appliquer une fonction strictement croissante aux deux membres d’une inégalité *conserves* son sens. Appliquer une fonction strictement décroissante *inverses* le sens de l’inégalité. Les inégalités exponentielles et logarithmiques de ce chapitre sont basées sur cette propriété.
:::

:::definizione{#limitata titolo="Fonction bornée"}
$f$ est **majorée** s’il existe $M \in \mathbb{R}$ avec $f(x) \leq M$ pour chaque $x$ dans le domaine, **minorée** s’il existe $m \in \mathbb{R}$ avec $f(x) \geq m$, limité si les deux conditions sont maintenues, c’est-à-dire si $|f(x)| \leq C$ pour une $C$ constante. $\sin x$ et $\cos x$ sont **bornées** et prennent leurs valeurs dans $[-1, 1]$. La fonction $x^2$ est minorée mais non majorée. La gravité est lue sur l’image et réapparaît dans le chapitre sur les limites, dans le théorème sur une fonction bornée fois une fonction infinitésimale, et dans le théorème de valeur extrême.
:::

## Transformations graphiques

:::teorema{#trasformazioni-del-grafico titolo="Transformations graphiques"}
À partir du graphique de $f$, pour $k > 0$ et $a > 1$, les graphiques suivants sont obtenus :

- $f(x) + k$ : translation verticale vers le haut par $k$ ; $f(x) - k$ : vers le bas ;
- $f(x - k)$ : translation horizontale à droite par $k$ ; $f(x + k)$ : à gauche ;
- $a\,f(x)$ : étirement vertical par un facteur $a$ ; $\dfrac{f(x)}{a}$ : compression verticale ;
- $f(a x)$ : compression horizontale par un facteur $a$ ; $f\!\left(\dfrac{x}{a}\right)$ : étirement horizontal ;
- $-f(x)$ : réflexion sur l’axe $x$ ; $f(-x)$ : réflexion sur l’axe $y$ ;
- $|f(x)|$ : la partie du graphique avec $f(x) \geq 0$ reste en place, la partie avec $f(x) < 0$ se reflète au-dessus de l’axe $x$ ;
- $f(|x|)$. La partie de la courbe correspondant à $x \geq 0$ reste en place et on en trace aussi le symétrique à gauche de l’axe des $y$. La fonction obtenue est **paire**.

Les vérifications sont effectuées à partir de la **définition du graphique** : par exemple, $(x_0, y_0)$ appartient au graphique de $f$ si et seulement si $(x_0 + k, y_0)$ appartient au graphique de $f(x - k)$. Avec ces règles, le graphique de nombreuses fonctions est tiré à partir du **graphiques élémentaires**, *sans* analyse complète de la fonction.

::grafico{f="x^2;(x-2)^2;x^2+1" xmin=-3 xmax=5 ymin=-1 ymax=7 titolo="De $y = x^2$ : $y = (x - 2)^2$ (en pointillés) est translaté à droite par $2$, $y = x^2 + 1$ (rouge) est translaté vers le haut par $1$"}

::grafico{f="exp(x);exp(-x);-exp(x)" xmin=-3 xmax=3 ymin=-5 ymax=5 titolo="À partir de $y = e^x$, on obtient $y = e^{-x}$ (en pointillés) par symétrie par rapport à l’axe $y$, et $y = -e^x$ (en rouge) par symétrie par rapport à l’axe $x$"}

::grafico{f="x^2-2*abs(x);x^2-2*x" xmin=-3.5 xmax=3.5 ymin=-2 ymax=5 titolo="On obtient $y = x^2 - 2|x|$ à partir de $y = x^2 - 2x$ (en pointillés) en conservant la partie vérifiant $x \geq 0$ et en traçant sa symétrique par rapport à l’axe $y$"}

:::

:::esempio{titolo="De la courbe de x² à celle de |x² − 1|"}
De $x^2$ on passe à $x^2 - 1$ par une **translation verticale** vers le bas par $1$ ; puisque $x^2 - 1 < 0$ pour $-1 < x < 1$, la **valeur absolue** reflète au-dessus de l’axe $x$ l’arc entre $-1$ et $1$ et laisse le reste en place.

::grafico{f="abs(x^2-1)" xmin=-3 xmax=3 ymin=-1 ymax=4 titolo="$y = |x^2 - 1|$ : l’arc avec $-1 < x < 1$ est réfléchi au-dessus de l’axe $x$"}

:::

## Puissances et racines

:::definizione{#potenze titolo="Puissances à exposant entier naturel ou entier négatif"}
Pour $n \in \mathbb{N}$, $n \geq 1$, la puissance $f(x) = x^n$ a le domaine $\mathbb{R}$.

- Pour $n$ **pair**, la fonction est paire, d’image $[0, +\infty)$, strictement décroissante sur $(-\infty, 0]$ et strictement croissante sur $[0, +\infty)$.
- Pour $n$ **impair**, la fonction est impaire, d’image $\mathbb{R}$ et strictement croissante sur $\mathbb{R}$.

Pour un exposant entier négatif, nous définissons $x^{-n} = \dfrac{1}{x^n}$, avec le domaine $\mathbb{R} \setminus \{0\}$. Le cas de référence est $x^{-1} = \dfrac{1}{x}$, fonction impaire strictement décroissante sur $(-\infty, 0)$ et sur $(0, +\infty)$, d’image $\mathbb{R} \setminus \{0\}$. Les polynômes et les fractions rationnelles sont construits à partir de sommes et de quotients de ces puissances. Leurs courbes apparaissent donc dans les exemples tout au long du cours.

::grafico{f="x^3" xmin=-2.5 xmax=2.5 ymin=-6 ymax=6 titolo="$y = x^3$ est impaire, strictement croissante et d’image $\mathbb{R}$"}

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0;y=0" titolo="$y = \dfrac{1}{x}$ : le graphique approche des droites $x = 0$ et $y = 0$"}

:::

:::definizione{#radici titolo="Racines et puissances à exposant rationnel"}
Pour $n$ pair, la fonction puissance $x^n$ restreinte à $[0, +\infty)$ est strictement croissante et d’image $[0, +\infty)$. Elle est donc **inverse**. Sa réciproque est la $n$-ième **racine**, notée $\sqrt[n]{x} : [0, +\infty) \to [0, +\infty)$, qui est strictement croissante. Pour $n$ impair, la fonction puissance $x^n$ est strictement croissante sur tout $\mathbb{R}$. La racine d’ordre $n$ est donc définie sur $\mathbb{R}$. Par exemple, $\sqrt[3]{-8} = -2$. Pour $x > 0$, $m \in \mathbb{Z}$ et $n \geq 1$, nous définissons
$$
x^{\frac{m}{n}} = \sqrt[n]{x^m} ,
$$
conformément aux propriétés des puissances. Le graphique de $\sqrt{x}$ est la réflexion à travers le bissectrice $y = x$ de la branche avec $x \geq 0$ de la parabole $y = x^2$, car les deux fonctions sont chacune la **inverse** de l’autre.

::grafico{f="sqrt(x)" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="$y = \sqrt{x}$ : domaine et image $[0, +\infty)$"}

:::

:::attenzione
Si l’indice est pair, la racine d’une puissance donne la **valeur absolue** de la base, soit $\sqrt{x^2} = |x|$. Pour $x = -3$, nous avons $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$, alors que la base est égale à $-3$.
:::

## Exponentielle et logarithme<span id="exponentiel-et-logarithme"></span>

:::definizione{#esponenziale titolo="Fonction exponentielle"}
Pour $a > 0$, $a \neq 1$, la **fonction exponentielle** $f(x) = a^x$ a le domaine $\mathbb{R}$ et l’image $(0, +\infty)$ ; en particulier $a^x > 0$ pour *chaque* $x$. Les règles de calcul sur les puissances s’appliquent :
$$
a^{x+y} = a^x\, a^y, \qquad a^{x-y} = \frac{a^x}{a^y}, \qquad (a^x)^y = a^{x y}, \qquad a^0 = 1 .
$$
Pour $a > 1$, la fonction est **strictement croissante** ; pour $0 < a < 1$, c’est **strictement décroissante**. Comme $a^x = \left(\dfrac{1}{a}\right)^{-x}$, les graphiques des bases réciproques sont symétriques par rapport à l’axe $y$. La base la plus utilisée en analyse est le nombre $e = 2{,}71828\ldots$ ; le comportement aux extrémités du domaine et les limites standard impliquant $e$ se trouvent dans le chapitre sur les limites.

::grafico{f="exp(x)" xmin=-3 xmax=3 ymin=-1 ymax=8 asintoti="y=0" titolo="$y = e^x$ est d’image $(0, +\infty)$ et strictement croissante"}

:::

:::definizione{#logaritmo titolo="Logarithme et changement de base"}
Pour $a > 0$, $a \neq 1$, l’exponentiel $a^x$ est strictement monotonique avec l’image $(0, +\infty)$, donc il est **inverse** : l’inverse est le **logarithme** à la base $a$,
$$
y = \log_a x \iff a^y = x \qquad (x > 0) .
$$
Le logarithme a pour domaine $(0, +\infty)$ et pour image $\mathbb{R}$. Il est strictement croissant pour $a > 1$ et strictement décroissant pour $0 < a < 1$. Selon les propriétés de l’exponentielle, il s’ensuit que, pour $x, y > 0$ et $\alpha \in \mathbb{R}$ :
$$
\log_a (x y) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \qquad \log_a x^{\alpha} = \alpha \log_a x ,
$$
avec $\log_a 1 = 0$ et $\log_a a = 1$. Le **changement de base**, pour $b > 0$, $b \neq 1$, est
$$
\log_a x = \frac{\log_b x}{\log_b a} ,
$$
et est obtenu en appliquant $\log_b$ à l’identité $a^{\log_a x} = x$, puisque $\log_b\!\left(a^{\log_a x}\right) = \log_a x \cdot \log_b a$. Le logarithme à la base $e$ est indiqué par $\ln x$ ; grâce au changement de base, chaque logarithme peut être réduit à celui-ci. Le graphique de $\log_a x$ est le reflet de celui de $a^x$ dans le bisecteur $y = x$.

::grafico{f="log(x)" xmin=-1 xmax=8 ymin=-3 ymax=3 asintoti="x=0" titolo="$y = \ln x$ : domaine $(0, +\infty)$, image $\mathbb{R}$"}

:::

:::attenzione
L’identité $\log_a x^{\alpha} = \alpha \log_a x$ nécessite $x > 0$. Pour un exposant pair et une base négative, l’énoncé correct fait intervenir la **valeur absolue**, à savoir $\log_a x^2 = 2 \log_a |x|$ pour $x \neq 0$. Avec $x = -2$, on a $\log_2 x^2 = \log_2 4 = 2$, tandis que $\log_2(-2)$ n’est *pas* défini.
:::

## Fonctions trigonométriques et leurs réciproques<span id="fonctions-trigonométriques-et-leurs-inverses"></span>

:::definizione{#trigonometriche titolo="Sinus, cosinus et tangent"}
Sur le cercle centré à l’origine avec le rayon $1$, le point atteint en tournant par un angle $x$, mesuré en radians du sens antihoraire $(1, 0)$, a les coordonnées $(\cos x, \sin x)$. Les deux fonctions ont le domaine $\mathbb{R}$, l’image $[-1, 1]$ et la période fondamentale $2\pi$ ; $\sin x$ est **impair** et $\cos x$ est **pair**. La **tangente** est
$$
\tan x = \frac{\sin x}{\cos x} ,
$$
de domaine $x \neq \dfrac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$), d’image $\mathbb{R}$ et de période fondamentale $\pi$. La fonction est impaire. Valeurs standard :
$$
\begin{array}{c|ccccc}
x & 0 & \dfrac{\pi}{6} & \dfrac{\pi}{4} & \dfrac{\pi}{3} & \dfrac{\pi}{2} \\[8pt]
\hline
\sin x & 0 & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} & 1 \\[10pt]
\cos x & 1 & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} & 0 \\[10pt]
\tan x & 0 & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{non défini}
\end{array}
$$
Ces valeurs, ainsi que les symétries et la périodicité, permettent d’écrire en forme fermée les solutions des équations trigonométriques dans les exercices.

::grafico{f="sin(x)" xmin=-7 xmax=7 ymin=-1.5 ymax=1.5 titolo="$y = \sin x$ : périodique avec la période $2\pi$, image $[-1, 1]$"}

:::

:::teorema{#identita-trigonometriche titolo="Principales identités"}
Pour chaque $x, y \in \mathbb{R}$ :
$$
\sin^2 x + \cos^2 x = 1 ,
$$
qui est le **Théorème pythagore** sur le cercle de l’unité. **Formules supplémentaires**:
$$
\sin(x + y) = \sin x \cos y + \cos x \sin y, \qquad
\cos(x + y) = \cos x \cos y - \sin x \sin y .
$$
Avec $y = x$ on obtient les **Formules à double angle** :
$$
\sin 2x = 2 \sin x \cos x, \qquad
\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x .
$$
L’identité fondamentale et les formules à double angle réduisent de nombreuses équations trigonométriques à une fonction inconnue de *unique*, comme dans les exemples travaillés de ce sujet.
:::

:::definizione{#inverse-trigonometriche titolo="Arcsinus, arccosinus et arctangente"}
Les fonctions trigonométriques sont périodiques, de sorte qu’elles sont inversées après une **restriction** à un intervalle de monotonicité stricte.

- La restriction de $\sin x$ à $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ est strictement croissante et d’image $[-1, 1]$. Sa réciproque est $\arcsin : [-1, 1] \to \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$, strictement croissante et impaire.
- La restriction de $\cos x$ à $[0, \pi]$ est strictement décroissante et d’image $[-1, 1]$. Sa réciproque est $\arccos : [-1, 1] \to [0, \pi]$, strictement décroissante.
- La restriction de $\tan x$ à $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ est strictement croissante et d’image $\mathbb{R}$. Sa réciproque est $\arctan : \mathbb{R} \to \left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, strictement croissante et impaire.

Par définition, $\arcsin m$ est l’angle **unique** en $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ dont la sinusité est égale à $m$ ; les solutions des équations trigonométriques sont écrites avec ces angles. La fonction arctangente est définie sur tout $\mathbb{R}$ et bornée. On la retrouve dans les exemples des chapitres sur les limites et les dérivées.

::grafico{f="atan(x)" xmin=-6 xmax=6 ymin=-2 ymax=2 asintoti="y=1.5708;y=-1.5708" titolo="$y = \arctan x$ : le graphique approche des droites $y = \dfrac{\pi}{2}$ et $y = -\dfrac{\pi}{2}$"}

:::

:::definizione{#iperboliche titolo="Fonctions hyperboliques"}
La sinus et le cosinus hyperboliques sont définis à partir de l’exponentiel :
$$
\sinh x = \frac{e^x - e^{-x}}{2}, \qquad \cosh x = \frac{e^x + e^{-x}}{2}, \qquad \tanh x = \frac{\sinh x}{\cosh x} .
$$
Tous les trois ont le domaine $\mathbb{R}$. $\sinh x$ est **impaire**, strictement croissante et d’image $\mathbb{R}$. La fonction $\cosh x$ est **paire**, d’image $[1, +\infty)$ et de minimum $\cosh 0 = 1$. Identité fondamentale :
$$
\cosh^2 x - \sinh^2 x = 1 ,
$$
qui est vérifié en élargissant les carrés : $\cosh^2 x - \sinh^2 x = \dfrac{e^{2x} + 2 + e^{-2x}}{4} - \dfrac{e^{2x} - 2 + e^{-2x}}{4} = 1$. Le point $(\cosh t, \sinh t)$ appartient donc à l’**hyperbole** $x^2 - y^2 = 1$, d’où le nom. Dans le chapitre sur l’intégration, on retrouve les fonctions hyperboliques dans les primitives de certaines fonctions comportant des radicaux.

::grafico{f="(exp(x)+exp(-x))/2" xmin=-3 xmax=3 ymin=-1 ymax=6 titolo="$y = \cosh x$, fonction paire d’image $[1, +\infty)$"}

:::

## Ensemble de définition naturel

:::definizione{#dominio-naturale titolo="Ensemble de définition naturel"}
Lorsqu’une fonction est donnée par une seule expression analytique, l’**ensemble de définition naturel** est l’ensemble de nombres réels pour lesquels chaque opération de l’expression est définie. Les conditions à remplir pour imposer :

- un dénominateur est différent de $0$ ;
- l’argument d’une racine de l’indice pair est supérieur ou égal à $0$ ;
- l’argument d’un logarithme est supérieur à $0$ ;
- l’argument de la tangente est différent de $\dfrac{\pi}{2} + k\pi$ ;
- l’argument de $\arcsin$ et de $\arccos$ appartient à $[-1, 1]$ ;
- dans $f(x)^{g(x)}$, la base $f(x)$ est supérieure à $0$.

Les conditions doivent *toutes* être maintenues au même point, donc elles sont collectées dans un **système** et le domaine est sa solution. Le domaine naturel est le **première étape** dans l’analyse de n’importe quella fonction et le calcul de n’importe quella limite.
:::

:::esempio{titolo="Domaine avec logarithme et racine"}
$f(x) = \dfrac{\ln(x - 1)}{\sqrt{4 - x^2}}$. Le logarithme nécessite un argument positif ; la racine apparaît dans le dénominateur, de sorte que son argument est *strictement* plus grand que $0$ :
$$
\begin{cases}
x - 1 > 0 \\[4pt]
4 - x^2 > 0
\end{cases}
\qquad\text{c’est-à-dire}\qquad
\begin{cases}
x > 1 \\[4pt]
-2 < x < 2
\end{cases}
$$
donc $D = (1, 2)$.
:::

## Équations et inéquations élémentaires

:::teorema{#equazioni-esponenziali-logaritmiche titolo="équations et inégalités exponentielles et logarithmiques"}
Pour $a > 0$, $a \neq 1$, l’équation $a^x = b$ a une solution *si et seulement si* $b > 0$, parce que l’image de l’exponentielle est $(0, +\infty)$ ; dans ce cas, la **solution unique** est $x = \log_a b$, par **Injection**. Pour les inégalités, **monotonicité stricte** est appliqué :

- si $a > 1$, puis $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$ ;
- si $0 < a < 1$, puis $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$.

Pour les logarithmes, les **conditions de domaine** est ajouté à la comparaison des arguments, formant un **système** : pour $a > 1$,
$$
\log_a f(x) > \log_a g(x)
\iff
\begin{cases}
f(x) > g(x) \\[4pt]
g(x) > 0
\end{cases}
$$
où la condition $f(x) > 0$ découle des deux autres. Pour $0 < a < 1$ la direction de la comparaison entre les arguments est **inversé** et la condition de domaine à imposer devient celle sur $f$ :
$$
\log_a f(x) > \log_a g(x)
\iff
\begin{cases}
f(x) < g(x) \\[4pt]
f(x) > 0
\end{cases}
$$
et dans ce cas $g(x) > 0$ découle des deux autres. Ces critères réduisent chaque inégalité élémentaire exponentielle ou logarithmique à une inégalité algébrique.
:::

:::esempio
$2^x \geq 8$. Puisque $8 = 2^3$ et la base $2$ sont supérieures à $1$, l’inégalité est équivalente à $x \geq 3$. Avec une base inférieure à $1$ : de $\left(\dfrac{1}{2}\right)^{x} \geq 8 = \left(\dfrac{1}{2}\right)^{-3}$, puisque la base est inférieure à $1$, il s’ensuit que $x \leq -3$.
:::

:::teorema{#equazioni-trigonometriche titolo="équations trigonométriques élémentaires"}
Les équations $\sin x = m$ et $\cos x = m$ n’ont de solutions *que* pour $m \in [-1, 1]$, car l’image de sinus et de cosinus est $[-1, 1]$. Dans ce cas, avec $k \in \mathbb{Z}$ :

- $\sin x = m$ a des solutions $x = \arcsin m + 2k\pi$ ou $x = \pi - \arcsin m + 2k\pi$ ;
- $\cos x = m$ a des solutions $x = \arccos m + 2k\pi$ ou $x = -\arccos m + 2k\pi$ ;
- $\tan x = m$, pour chaque $m \in \mathbb{R}$, a des solutions $x = \arctan m + k\pi$.

Les formules suivent de la **symétries** et de la **périodicité** : sur l’unité, les points avec l’ordonné $m$ sont *deux* à chaque tour, avec les angles $\arcsin m$ et $\pi - \arcsin m$ ; les points avec abscisse $m$ ont des angles **opposé**. Les équations plus générales sont réduites à ces formes en utilisant les principales identités, comme dans les exemples travaillés.
:::

:::esempio
$\cos x = \dfrac{1}{2}$. Comme $\arccos \dfrac{1}{2} = \dfrac{\pi}{3}$, les solutions sont $x = \dfrac{\pi}{3} + 2k\pi$ ou $x = -\dfrac{\pi}{3} + 2k\pi$, avec $k \in \mathbb{Z}$.
:::
