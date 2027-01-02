---
titolo: "Fractions rationnelles"
sommario: "Conditions de définition, simplification et opérations sur les quotients de polynômes. Exemples pour étudier les signes et repérer les valeurs interdites."
---

## Conditions d’existence<span id="restrictions-de-domaine"></span>

:::definizione{#dominio titolo="Domaine d’une fraction algébrique"}
Un **polynôme** en $x$ est une somme de termes, chacun composé d’un nombre qui multiplie une puissance de $x$. Les expressions $x+1$, $x^2-4$ et le nombre $3$ sont polynômes. Une **fraction algébrique** est une fraction avec un polynôme dans le numérateur, c’est-à-dire au-dessus de la droite, et un polynôme dans le dénominateur, c’est-à-dire au-dessous de la droite. Un exemple est $\dfrac{x+1}{x-3}$.

Lorsqu’un nombre est écrit à la place de $x$, le numérateur et le dénominateur deviennent deux nombres et la fraction égale leur **quotient**, c’est-à-dire le résultat de la division du premier par le second. Pour $x=5$, la fraction $\dfrac{x+1}{x-3}$ est égale à $\dfrac62=3$.

La division par zéro n’a pas de résultat, car aucun nombre multiplié par $0$ ne donne un nombre différent de $0$. Pour $x=3$, le dénominateur est égal à $3-3=0$, c’est-à-dire **disparition**, donc le quotient n’existe pas. À $x=3$, la fraction est dite *non défini*, et $3$ est une valeur exclue.

La **restriction de domaine** d’une fraction algébrique, également appelée son état d’existence, est l’exigence que le dénominateur soit différent de zéro. Pour $\dfrac{x+1}{x-3}$, la restriction est $x\ne3$, où le symbole $\ne$ est lu « n’est pas égal à ». L’**ensemble de définition** est l’ensemble de nombres qui satisfont à la restriction, c’est-à-dire les valeurs admissibles de $x$.

Avec les lettres, $P(x)$ et $Q(x)$ indiquent les valeurs de deux polynômes $P$ et $Q$ au nombre $x$. Le polynôme $Q$ est différent du polynôme zéro, qui vaut zéro pour chaque $x$. Le domaine de $\dfrac{P(x)}{Q(x)}$ est le ensemble
$$
D=\{x\in\mathbb R:Q(x)\ne0\}.
$$
Le symbole $\mathbb R$ indique l’ensemble de **nombres réels**, c’est-à-dire tous les nombres sur la droite graduée (integers, fractions, décimales). Le symbole $\in$ est lu « appartient à ».

La restriction ne concerne que le dénominateur. Pour $\dfrac{x+1}{x-3}$, la valeur $x=-1$ est admissible parce que le dénominateur est égal à $-1-3=-4$. À ce point, le numérateur est égal à $-1+1=0$ et la fraction est égale à $\dfrac{0}{-4}=0$. La même règle s’applique lorsque le dénominateur contient des puissances $x^2$ ou supérieures de $x$.
:::

:::esempio{titolo="Dénominateurs ayant deux racines réelles, une seule ou aucune"}
Un **zéro** d’un polynôme, également appelé une **racine**, est une valeur de $x$ à laquelle le polynôme est nul. Les valeurs exclues d’une fraction algébrique sont donc les zéros du dénominateur. Pour les trouver, le dénominateur est **pris en compte**, c’est-à-dire écrit comme un produit. Les termes d’un produit sont appelés **Facteurs**.

Le dénominateur $x^2-4$ est une différence de carrés et de facteurs comme $(x-2)(x+2)$. Un produit de deux nombres est nul si au moins un de ses facteurs est nul. Le facteur $x-2$ est nul pour $x=2$ et le facteur $x+2$ est nul pour $x=-2$. Les valeurs $2$ et $-2$ sont donc exclues.

Le dénominateur $(x-2)^2$ est le produit $(x-2)(x-2)$. Les deux facteurs sont égaux et les deux s’annulent pour $x=2$, donc la seule valeur exclue est $2$.

Le carré d’un nombre réel est supérieur ou égal à zéro, donc $x^2+1\ge 1$ pour chaque nombre réel. Le dénominateur $x^2+1$ est donc différent de zéro pour chaque $x$, et aucune valeur n’est exclue.

| Dénominateur | Zéros réels | Ensemble de définition |
|---|---|---|
| $x^2-4$ | $-2,\ 2$ | $\mathbb R\setminus\{-2,2\}$ |
| $(x-2)^2$ | $2$ | $\mathbb R\setminus\{2\}$ |
| $x^2+1$ | aucun | $\mathbb R$ |

La notation $\mathbb R\setminus\{-2,2\}$ est lue « tous les nombres réels sauf $-2$ et $2$ ». Sur le graphique de $x^2+1$, le point le plus bas de la courbe est la hauteur $1$, de sorte que la courbe reste au-dessus de l’axe horizontal.

::grafico{f="x^2+1" xmin=-3 xmax=3 ymin=-1 ymax=7 titolo="Le minimum de x² + 1 est 1, donc le dénominateur reste positif"}
:::

:::osservazione{titolo="Vérifier une restriction pour chaque expression originale"}
La somme $\dfrac1{x-2}+\dfrac1{x+2}$ a deux dénominateurs. La première s’annule pour $x=2$ et la seconde pour $x=-2$. La somme existe lorsque les deux fractions existent, de sorte que les deux restrictions se maintiennent ensemble :
$$
\begin{cases}
x\ne2\\
x\ne-2
\end{cases}
$$
Les restrictions sont lues à partir de l’expression originale, une pour chaque dénominateur, avant tout calcul. Si un facteur du dénominateur est annulé lors du calcul, la valeur à laquelle il s’annule reste exclue, car à ce moment l’expression originale se diviserait par zéro.
:::

:::esempio{titolo="Un coefficient qui peut s’annuler"}
La fraction $\dfrac{x+1}{(a-1)x+3}$ contient la lettre $a$ en plus de $x$. C’est un **paramètre**, c’est-à-dire une lettre qui représente un nombre fixe dont la valeur n’est pas spécifiée. Le **coefficient** de $x$ est le nombre qui multiplie $x$, donc ici il est $a-1$.

Pour $a=1$, le coefficient est égal à $1-1=0$. Le terme en $x$ s’annule et le dénominateur est le nombre $3$, qui est différent de zéro. Le domaine est donc $\mathbb R$.

Pour $a\ne1$, la valeur de $x$ à laquelle le dénominateur s’annule est trouvée en résolvant l’**équation** $(a-1)x+3=0$, c’est-à-dire l’égalité qui demande quand le dénominateur est nul. Les **côtés** d’une égalité est les deux expressions à gauche et à droite du signe égal. Le nombre $3$ est soustrait des deux côtés, et les deux membres sont divisés par $a-1$, ce qui est différent de zéro.
$$
\begin{aligned}
(a-1)x+3&=0\\[6pt]
(a-1)x&=-3\\[6pt]
x&=-\frac{3}{a-1}.
\end{aligned}
$$
C’est la seule valeur à exclure. Par exemple, pour $a=4$, le dénominateur est $3x+3$ et la valeur exclue est $x=-\dfrac33=-1$. Au $x=-1$, le numérateur $x+1$ s’annule également. La valeur $-1$ reste exclue, car la restriction de domaine dépend uniquement du dénominateur.

Le cas $a=1$ est traité séparément parce que la formule pour la valeur exclue contient une division par $a-1$, et pour $a=1$, il s’agirait d’une division par zéro.
:::

## Simplification et égalité sur le domaine de définition initial<span id="simplification-et-égalité-dans-le-domaine-dorigine"></span>

::::teorema{#semplificare titolo="Simplifier par un facteur commun"}
Une fraction numérique est simplifiée en divisant le numérateur et le dénominateur par un facteur commun :
$$
\frac{6}{10}=\frac{3\cdot2}{5\cdot2}=\frac35.
$$
La règle est la même pour les polynômes. Soit $A$, $B$ et $C$ soient trois polynômes. Le quotient $\dfrac{A(x)C(x)}{B(x)C(x)}$ est égal à $\dfrac{A(x)}{B(x)}$ aux points où $B(x)\ne0$ et $C(x)\ne0$.

Les deux restrictions se prolongent lorsque l’expression est réécrite. La restriction $C(x)\ne0$ ne peut plus être lue à partir de la fraction simplifiée, elle est donc écrite à côté du résultat.

**Réduction** une fraction algébrique signifie la simplifier jusqu’à ce que le numérateur et le dénominateur n’aient plus de facteurs communs. La fraction résultante est dite *en termes les plus bas*.

:::dimostrazione
Correction d’une valeur de $x$ dans le domaine. Les valeurs $A(x)$, $B(x)$ et $C(x)$ sont trois nombres, et $C(x)$ est différent de zéro. Par la propriété invariance de division, un quotient ne change pas si le dividende et le diviseur sont divisés par le même nombre non nul. Le numérateur et le dénominateur sont donc divisés par $C(x)$. Cela laisse $A(x)$ dans le numérateur et $B(x)$ dans le dénominateur.
:::
::::

:::esempio{titolo="Une expression affine avec un point exclu"}
La fraction $\dfrac{x^2-9}{x-3}$ a la restriction de domaine $x\ne3$. Le numérateur $x^2-9$ est une différence de carrés, parce que $9=3^2$, et peut être écrit comme $(x-3)(x+3)$. Par conséquent
$$
\begin{aligned}
\frac{x^2-9}{x-3}&=\frac{(x-3)(x+3)}{x-3}\\[6pt]
&=x+3 \qquad (x\ne3).
\end{aligned}
$$
Le polynôme $x+3$ est **linéaire**, c’est-à-dire de degré un, et son graphique est la droite $y=x+3$. Sur un graphique, la coordonnée horizontale d’un point est son $x$ et la coordonnée verticale est son $y$. Tous les points de la droite appartiennent au graphique de la fraction sauf celui avec la coordonnée horizontale $3$. Sa coordination verticale sur la droite serait $3+3=6$, de sorte qu’un cercle ouvert, qui marque un point exclu, est tracé à $(3,6)$.

La formule $x+3$ est utile pour calculer les valeurs : à $x=4$, elle donne $4+3=7$. Il est utilisé uniquement pour les valeurs du domaine original, c’est-à-dire pour $x\ne3$.

::grafico{f="x+3" xmin=-4 xmax=7 ymin=-2 ymax=11 punti="3,6,vuoto" titolo="Le cercle ouvert marque le point exclu (3, 6)"}
:::

:::attenzione{titolo="La simplification porte sur les facteurs"}
Un **terme** est l’une des parties d’une somme, tandis qu’un facteur est l’une des parties d’un produit. Dans la fraction $\dfrac{x+3}{x}$, définie pour $x\ne0$, le numérateur est la somme $x+3$. La lettre $x$ est un terme du numérateur et n’est pas un de ses facteurs. Chaque terme est donc divisé par $x$ :
$$
\frac{x+3}{x}=\frac xx+\frac3x=1+\frac3x.
$$
À $x=2$ la fraction est égale à $\dfrac{2+3}{2}=\dfrac52$, et $1+\dfrac32$ égale également $\dfrac52$. L’annulation du terme $x$ dans le numérateur contre le $x$ dans le dénominateur laisserait $3$, ce qui est différent de $\dfrac52$. Le contrôle numérique distingue ainsi la transformation valide de l’annulation d’un terme.
:::

:::esempio{titolo="Un facteur éliminé par simplification et un autre qui subsiste"}
Dans la fraction $\dfrac{(x+4)(x-1)}{(x+4)(x+2)}$, le dénominateur s’annule pour $x=-4$ et pour $x=-2$, donc le domaine exclut $-4$ et $-2$. Aux valeurs admissibles, l’annulation du facteur commun $x+4$ donne $\dfrac{x-1}{x+2}$.

Les deux exclusions ont des effets différents.

- À $x=-4$, la formule simplifiée donne la valeur $\dfrac{-4-1}{-4+2}=\dfrac{-5}{-2}=\dfrac52$. La fraction originale n’est toujours pas définie à ce moment, car son dénominateur est nul là. Sur le graphique, le point $\left(-4,\dfrac52\right)$ est un cercle ouvert.
- À $x=-2$ le dénominateur simplifié $x+2$ s’annule toujours, tandis que le nouveau numérateur est égal à $-2-1=-3$. Sur le graphique, la droite verticale en tirets $x=-2$ sépare la courbe en deux parties, appelée **branches**.

Une droite en tirets sur le graphique est une **asymptote**, c’est-à-dire une droite que la courbe approche sans la toucher. L’asymptote horizontal $y=1$ montre la valeur que la fraction approche lorsque $x$ est très grande, positive ou négative : par exemple, à $x=100$, la fraction est égale à $\dfrac{99}{102}$, presque $1$. L’exclusion de $-4$, marquée par le cercle ouvert, est conservée uniquement dans le domaine écrit à côté de la formule.

::grafico{f="(x-1)/(x+2)" xmin=-7 xmax=6 ymin=-4 ymax=6 asintoti="x=-2;y=1" punti="-4,2.5,vuoto" titolo="Le facteur annulé laisse un cercle ouvert à x = −4"}
:::

## Addition et soustraction de fractions algébriques

::::teorema{#somme titolo="Construire un dénominateur commun avec des facteurs non nuls"}
Deux fractions numériques avec des dénominateurs différents sont ajoutées après avoir été écrites avec le même dénominateur, par exemple le produit des deux dénominateurs :
$$
\frac12+\frac13=\frac{1\cdot3}{2\cdot3}+\frac{1\cdot2}{3\cdot2}=\frac{3+2}{6}=\frac56.
$$
Les fractions algébriques sont manipulées de la même manière. Soit $P$, $Q$, $R$ et $S$ soient des polynômes. Aux points où les deux $Q(x)$ et $S(x)$ sont non nul, nous avons
$$
\frac{P(x)}{Q(x)}\pm\frac{R(x)}{S(x)}
=\frac{P(x)S(x)\pm R(x)Q(x)}{Q(x)S(x)}.
$$
Le symbole $\pm$ est libellé comme suit : « plus ou moins ». La formule est maintenue avec le signe plus des deux côtés ou avec le signe moins des deux côtés.

Le produit $QS$ est un dénominateur commun. Si les facteurs de partage $Q$ et $S$ sont les facteurs, on peut choisir un multiple commun de degré inférieur, où le **degré** d’un polynôme est l’exposant le plus élevé de $x$. Le dénominateur commun du degré le plus bas est le **moins fréquent multiple** des dénominateurs, ML abrégé. Il est le produit de tous les facteurs des dénominateurs, partagés et non partagés, chacun pris une fois avec son plus haut exposant.

Un nombre ou un polynôme sans dénominateur est écrit en fraction avec le dénominateur de l’autre terme. Pour $x\ne4$,
$$
\frac{3x}{x-4}-3=\frac{3x}{x-4}-\frac{3(x-4)}{x-4}=\frac{3x-3x+12}{x-4}=\frac{12}{x-4}.
$$
Le signe moins devant la deuxième fraction change le signe de chaque terme de son numérateur, donc $-3(x-4)$ devient $-3x+12$.

:::dimostrazione
Sur les domaines $S(x)$ et $Q(x)$ sont différents de zéro, donc $\dfrac{S(x)}{S(x)}=1$ et $\dfrac{Q(x)}{Q(x)}=1$. Multiplier un nombre par $1$ ne change pas sa valeur. La multiplication de la première fraction par $\dfrac{S(x)}{S(x)}$ et de la seconde par $\dfrac{Q(x)}{Q(x)}$ donne $\dfrac{P(x)S(x)}{Q(x)S(x)}$ et $\dfrac{R(x)Q(x)}{Q(x)S(x)}$, qui ont le même dénominateur. L’addition ou la soustraction s’applique donc à leurs numérateurs, pris dans leur ensemble.
:::
::::

:::esempio{titolo="Facteurs communs avec différentes multiplicités"}
Pour ajouter $\dfrac{1}{(x-2)^2}$ et $\dfrac{2}{(x-2)(x+2)}$, les valeurs $2$ et $-2$, auxquelles les dénominateurs s’annulent, sont exclues. La **multiplicité** d’un facteur est le nombre de fois qu’il apparaît dans un produit. Le premier dénominateur contient deux copies de $x-2$ et le second en contient une. Le dénominateur commun du moindre degré contient deux copies de $x-2$ et une copie de $x+2$, donc il est $(x-2)^2(x+2)$.

Le premier dénominateur manque du facteur $x+2$, de sorte que le numérateur et le dénominateur de la première fraction sont multipliés par $x+2$. La deuxième n’a pas une copie de $x-2$, donc les deux termes de la deuxième fraction sont multipliés par $x-2$. Cela donne
$$
\begin{aligned}
\frac{1}{(x-2)^2}+\frac{2}{(x-2)(x+2)}
&=\frac{(x+2)+2(x-2)}{(x-2)^2(x+2)}\\[6pt]
&=\frac{x+2+2x-4}{(x-2)^2(x+2)}\\[6pt]
&=\frac{3x-2}{(x-2)^2(x+2)}.
\end{aligned}
$$
À $x=0$, les deux termes originaux sont $\dfrac{1}{(-2)^2}=\dfrac14$ et $\dfrac{2}{(-2)\cdot2}=-\dfrac12$, donc leur somme est $-\dfrac14$. La fraction résultante est également égale à $\dfrac{-2}{4\cdot2}=-\dfrac14$.
:::

:::esempio{titolo="Dénominateurs opposés dans une soustraction"}
La **opposé** d’une expression est obtenue en changeant le signe de chacun de ses termes. Le contraire de $x-2$ est $-x+2$, c’est-à-dire $2-x$, donc $2-x=-(x-2)$. Par conséquent, pour $x\ne2$, nous avons
$$
\frac1{2-x}=\frac1{-(x-2)}=-\frac1{x-2}.
$$
Cette égalité est remplacée avant que la soustraction ne soit effectuée. La soustraction de $-\dfrac1{x-2}$ est la même que l’ajout de $\dfrac1{x-2}$.
$$
\begin{aligned}
\frac1{x-2}-\frac1{2-x}
&=\frac1{x-2}+\frac1{x-2}\\[6pt]
&=\frac2{x-2}.
\end{aligned}
$$
Le graphique montre que le résultat est négatif pour $x<2$ et positif pour $x>2$. En effet, le numérateur est $2$, tandis que le dénominateur $x-2$ change de signe à $x=2$. Les deux droites pointillées sont les asymptotes $x=2$ et $y=0$.

::grafico{f="2/(x-2)" xmin=-4 xmax=7 ymin=-5 ymax=5 asintoti="x=2;y=0" titolo="La différence présente des signes opposés sur les deux intervalles séparés par x = 2"}
:::

:::attenzione{titolo="Un dénominateur commun peut introduire une exclusion"}
Dans la somme $\dfrac1{x+1}+\dfrac1{x-1}$ les valeurs exclues sont $-1$ et $1$. La valeur $0$ appartient au domaine, et à $x=0$ les deux termes sont égaux à $1$ et $-1$, donc la somme est nul.

En utilisant $(x+1)(x-1)$ comme dénominateur commun, le numérateur est $(x-1)+(x+1)=2x$ et le résultat est $\dfrac{2x}{(x+1)(x-1)}$. Cette fraction peut être évaluée à $0$, où elle est égale à $\dfrac{0}{-1}=0$.

L’ajout d’un facteur de $x$ au dénominateur commun donnerait $\dfrac{2x^2}{x(x+1)(x-1)}$, dont le dénominateur est zéro à $x=0$. La nouvelle exclusion provient du fait que $\dfrac{x}{x}$ est multiplié par un seul pour $x\ne0$. Un facteur ajouté au numérateur et le dénominateur ne conserve le domaine que s’il est différent de zéro à chaque point du domaine.
:::

## Produits et simplification avant développement

::::teorema{#prodotti titolo="Produit de deux quotients"}
Le produit de deux fractions numériques a le produit des numérateurs comme numérateur et le produit des dénominateurs comme dénominateur :
$$
\frac23\cdot\frac45=\frac{2\cdot4}{3\cdot5}=\frac{8}{15}.
$$
Pour les fractions algébriques, aux points où $Q(x)\ne0$ et $S(x)\ne0$, nous avons
$$
\frac{P(x)}{Q(x)}\cdot\frac{R(x)}{S(x)}
=\frac{P(x)R(x)}{Q(x)S(x)}.
$$
**Élargissement** un produit de polynômes signifie effectuer les multiplications, par exemple passer de $(x-2)(x+2)$ à $x^2-4$. Les facteurs partagés par un numérateur et un dénominateur peuvent être reconnus lorsque les polynômes sont pris en compte. C’est pourquoi les polynômes sont factorisés et la fraction est simplifiée avant d’augmenter.

:::dimostrazione
Fixer une valeur admissible de $x$. Le **inverse** d’un nombre non nul $n$, également appelé sa **réciproque**, est le nombre $\dfrac1n$, qui multiplié par $n$ donne $1$. La division par $n$ est la même que la multiplication par $\dfrac1n$. Les deux quotients sont donc les produits $P(x)\cdot\dfrac1{Q(x)}$ et $R(x)\cdot\dfrac1{S(x)}$.

Par les propriétés commutatives et associatives de la multiplication, les quatre facteurs sont réaménagés sous la forme de $P(x)R(x)\cdot\dfrac1{Q(x)}\cdot\dfrac1{S(x)}$. Le produit des deux inverses est l’inverse de $Q(x)S(x)$, car multiplié par $Q(x)S(x)$ il donne $1$. Le résultat est donc $P(x)R(x)$ divisé par $Q(x)S(x)$, qui est la formule.
:::
::::

:::esempio{titolo="Un produit constant avec deux points exclus"}
Dans le produit $\dfrac{x-2}{x+2}\cdot\dfrac{x+2}{x-2}$, la première fraction exclut $-2$ et la seconde exclut $2$. Une fois le domaine défini, le produit est $\dfrac{(x-2)(x+2)}{(x+2)(x-2)}$. Les deux facteurs $x-2$ et $x+2$ peuvent être annulés, de sorte que le produit est égal à $1$ à chaque point admissible. Un résultat qui ne dépend pas de $x$ est appelé *constante*.

Les deux points exclus proviennent de fractions différentes et les deux restent exclus du produit. Le graphique est la droite horizontale de hauteur $1$ avec deux cercles ouverts, aux points $(-2,1)$ et $(2,1)$.

::grafico{f="1" xmin=-5 xmax=5 ymin=-1 ymax=3 punti="-2,1,vuoto;2,1,vuoto" titolo="Le produit est égal à 1 à chaque point admissible et comporte deux exclusions"}
:::

:::esempio{titolo="Simplification partielle de facteurs répétés"}
Les dénominateurs $x-1$ et $3x$ s’annulent pour $x=1$ et pour $x=0$. Pour $x\ne0$ et $x\ne1$, le calcul est
$$
\begin{aligned}
\frac{x^2}{x-1}\cdot\frac{(x-1)^2}{3x}
&=\frac{x^2(x-1)^2}{3x(x-1)}\\[6pt]
&=\frac{x(x-1)}{3}.
\end{aligned}
$$
Le dénominateur ne contient qu’une copie de $x$, donc une copie de $x$ est annulée du facteur $x^2$ et l’autre reste dans le numérateur. De même, une copie de $x-1$ reste dans le numérateur.

À $x=3$, le produit original est $\dfrac92\cdot\dfrac49=2$ et le résultat est $\dfrac{3\cdot2}{3}=2$. Le calcul peut donc également être vérifié sans annuler en premier.
:::

:::esempio{titolo="Le signe d’un facteur écrit en ordre inverse"}
La fraction $\dfrac{-3(x-2)^2}{6(2-x)(x+4)}$ exclut $2$ et $-4$, où le dénominateur s’annule. Le facteur $2-x$ est le contraire de $x-2$ et est réécrit sous $-(x-2)$. Le signe moins passe ainsi au coefficient du dénominateur, qui passe de $6$ à $-6$. Une copie de $x-2$ est alors annulée. Le rapport des coefficients est de $\dfrac{-3}{-6}=\dfrac12$.
$$
\begin{aligned}
\frac{-3(x-2)^2}{6(2-x)(x+4)}
&=\frac{-3(x-2)^2}{-6(x-2)(x+4)}\\[6pt]
&=\frac{x-2}{2(x+4)}.
\end{aligned}
$$
À $x=0$ la forme originale est égale à $-\dfrac{12}{48}=-\dfrac14$. La forme finale est $\dfrac{-2}{2\cdot4}=-\dfrac14$, qui est le même nombre. Avec un signe moins largué, le résultat serait $-\dfrac{x-2}{2(x+4)}$, ce qui équivaut à $\dfrac14$ à $x=0$, donc la vérification numérique révèle l’erreur.

La valeur $2$ reste exclue, même si elle ne fait que le numérateur de la forme finale zéro.
:::

## Division de fractions algébriques

::::teorema{#divisioni titolo="Le diviseur est défini et non nul"}
Dans une division, le premier terme est le **dividende** et le second le **diviseur**. La **réciproque** d’une fraction non nulle est obtenue en échangeant son numérateur et son dénominateur. La division par fraction est la même que la multiplication par sa réciproque :
$$
\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56.
$$
Pour diviser $\dfrac{P(x)}{Q(x)}$ par $\dfrac{R(x)}{S(x)}$, les valeurs $Q(x)$, $S(x)$ et $R(x)$ doivent toutes être non nulles. Les deux premières restrictions garantissent l’existence des deux fractions. La restriction $R(x)\ne0$ garantit que le diviseur est différent de zéro, car une fraction égale zéro lorsque son numérateur s’annule. Sur ce domaine, la division peut être écrite comme
$$
\frac{P(x)}{Q(x)}:\frac{R(x)}{S(x)}
=\frac{P(x)}{Q(x)}\cdot\frac{S(x)}{R(x)}.
$$

:::dimostrazione
Sur le domaine $R(x)$ et $S(x)$ sont différents de zéro, de sorte que les fractions $\dfrac{R(x)}{S(x)}$ et $\dfrac{S(x)}{R(x)}$ sont définies. Leur produit est $\dfrac{R(x)S(x)}{S(x)R(x)}$, ce qui équivaut à un. Le second facteur est donc l’inverse du diviseur. La division par un nombre est la même que la multiplication par son inverse, donc la multiplication du dividende par $\dfrac{S(x)}{R(x)}$ donne le quotient.
:::
::::

:::esempio{titolo="Deux raisons différentes d’exclure les valeurs"}
Dans le quotient $\dfrac1{x+3}:\dfrac{x-1}{x+3}$, les dénominateurs excluent $-3$. À $x=1$ les deux fractions sont définies, mais le diviseur est égal à $\dfrac{0}{4}=0$, donc $1$ est également exclu. Le domaine est $\mathbb R\setminus\{-3,1\}$. Sur le domaine, le dividende est multiplié par la réciproque du diviseur et $x+3$ est annulé :
$$
\frac1{x+3}:\frac{x-1}{x+3}=\frac1{x+3}\cdot\frac{x+3}{x-1}=\frac1{x-1}.
$$
L’exclusion de $1$ peut encore être lue à partir du nouveau dénominateur. L’exclusion de $-3$ ne peut plus être lue de la formule, donc le domaine est écrit en parallèle avec le résultat. Sur le graphique, c’est le cercle ouvert avec coordonnées horizontales $-3$ et verticales $\dfrac{1}{-3-1}=-\dfrac14$.

::grafico{f="1/(x-1)" xmin=-6 xmax=6 ymin=-3 ymax=3 asintoti="x=1;y=0" punti="-3,-0.25,vuoto" titolo="Après division, il peut rester un point exclu sur une branche de la courbe"}
:::

:::esempio{titolo="L’ordre des fractions change aussi le domaine"}
Soit $A=\dfrac{x-2}{x-1}$ et $B=\dfrac{x+2}{x-1}$. Les deux fractions nécessitent $x\ne1$.

- Dans le quotient $A:B$, le diviseur est $B$, qui s’annule pour $x=-2$. Le quotient nécessite donc également $x\ne-2$.
- Dans le quotient $B:A$, le diviseur est $A$, qui s’annule pour $x=2$. Le quotient nécessite donc également $x\ne2$.

Les deux quotients ont donc des domaines différents. En $x=2$, nous avons $A=\dfrac01=0$ et $B=\dfrac41=4$, donc le premier quotient est égal à $0:4=0$. Dans la division inverse, le même zéro est le diviseur, de sorte que le second quotient n’est pas défini à ce moment.
:::

## Évaluer les fractions, trouver des zéros et déterminer les signes

:::esempio{#valori titolo="Évaluer la fraction et trouver un zéro"}
La **valeur** d’une fraction algébrique à un nombre est le résultat obtenu en substituant ce nombre à $x$. Pour évaluer $\dfrac{x+1}{x-3}$ à $x=5$, le dénominateur est calculé en premier, et il est égal à $5-3=2$. La substitution est donc autorisée et donne $\dfrac{5+1}{2}=\dfrac62=3$. Lorsque la fraction a un nom, par exemple $f(x)=\dfrac{x+1}{x-3}$, cette valeur est indiquée par $f(5)$.

Un **0 de la fraction** est une valeur admissible de $x$ à laquelle la fraction est nul. Un quotient est nul lorsque le numérateur est nul et que le dénominateur est différent de zéro. Pour trouver les zéros de $\dfrac{x-4}{x+1}$, l’équation $x-4=0$ est donc résolue, ce qui donne $x=4$. À $x=4$, le dénominateur est égal à $4+1=5$, donc $4$ est un zéro de la fraction.

La même procédure distingue les zéros des points exclus. Pour $\dfrac{(x-4)^2}{x-4}$, le seul zéro du numérateur est $4$. Le dénominateur s’y évanouit, donc $4$ est une valeur exclue et la fraction n’a pas de zéros.

Sur le graphique de $\dfrac{x-4}{x+1}$, le zéro est le point rempli $(4,0)$ et l’asymptote vertical est la droite $x=-1$.

::grafico{f="(x-4)/(x+1)" xmin=-6 xmax=8 ymin=-5 ymax=6 asintoti="x=-1" punti="4,0,pieno" titolo="Le zéro a la coordonnée 4, tandis que la coordonnée horizontale −1 est exclue"}
:::

:::esempio{#segno titolo="Un dénominateur carré conserve le signe du numérateur"}
La détermination de la valeur **signe** d’une fraction signifie l’établissement pour lequel les valeurs de $x$ sont positives, négatives ou égales à zéro. Le carré d’un nombre non nul est positif, de sorte que pour $x\ne-1$ le dénominateur $(x+1)^2$ est positif. La division par un nombre positif ne change pas le signe. Le signe de $\dfrac{x-2}{(x+1)^2}$ est donc le signe de $x-2$.

L’**intervalle** $(a,b)$ est l’ensemble de nombres entre $a$ et $b$, les paramètres exclus. Les symboles $-\infty$ et $+\infty$ sont lus « moins infini » et « plus infini » et montrent que l’intervalle continue sans fin de ce côté-là. La fraction est négative sur les deux intervalles $(-\infty,-1)$ et $(-1,2)$, égale zéro à $2$, et est positive sur $(2,+\infty)$.

Les valeurs inférieures à $2$ sont divisées en deux intervalles car $-1$ est exclu du domaine. L’ensemble sur lequel la fraction est négative est également écrit $(-\infty,-1)\cup(-1,2)$, où le symbole $\cup$ est lu « union ». Sur le graphique, la courbe se trouve sous l’axe horizontal des deux côtés de l’asymptote $x=-1$.

::grafico{f="(x-2)/(x+1)^2" xmin=-6 xmax=7 ymin=-6 ymax=2 asintoti="x=-1" punti="2,0,pieno" titolo="Le facteur carré du dénominateur laisse le signe inchangé aux points admissibles"}
:::

:::esempio{titolo="Tableau de signes avec un numérateur et un dénominateur du premier degré"}
Dans la fraction $\dfrac{x-1}{x+2}$, le numérateur s’annule pour $x=1$ et le dénominateur pour $x=-2$. Les valeurs $-2$ et $1$ divisent la droite graduée en trois intervalles. Le facteur linéaire $x-1$ est négatif pour $x<1$ et positif pour $x>1$. Le facteur linéaire $x+2$ est négatif pour $x<-2$ et positif pour $x>-2$. Le signe de chaque facteur est donc connu tout au long de chaque intervalle, car ni l’un ni l’autre ne s’annule à l’intérieur.

Le quotient de deux nombres avec le même signe est positif, et le quotient de deux nombres avec des signes différents est négatif. Par exemple, si $-2<x<1$, alors $x-1$ est négatif et $x+2$ est positif, donc le quotient est négatif.

| Intervalle | $x-1$ | $x+2$ | Quotient |
|---|---|---|---|
| $x<-2$ | $-$ | $-$ | $+$ |
| $-2<x<1$ | $-$ | $+$ | $-$ |
| $x>1$ | $+$ | $+$ | $+$ |

Aux points d’arrêt des intervalles, les conditions initiales sont utilisées. À $x=-2$, le dénominateur est zéro, donc la valeur est exclue et le quotient n’est pas défini. A $x=1$, seul le numérateur s’annule, donc le quotient est nul.
:::

## Reconnaître des fractions équivalentes

::::teorema{#equivalenza titolo="Comparer par produit en croix"}
Deux fractions numériques sont égales lorsque leur **produits transversaux** est égal, c’est-à-dire les produits du numérateur de chacun par le dénominateur de l’autre. Par exemple $\dfrac23=\dfrac46$, et en effet $2\cdot6=12$ et $4\cdot3=12$.

Le **domaine commun** de deux fractions algébriques est l’ensemble des valeurs de $x$ auxquelles les deux sont définies. Sur le domaine commun des fractions $\dfrac{P(x)}{Q(x)}$ et $\dfrac{R(x)}{S(x)}$, les deux valeurs sont égales si et seulement si $P(x)S(x)=R(x)Q(x)$. L’expression « si et seulement si » signifie que chacune des deux égalités a l’autre conséquence.

Si l’égalité des produits est garantie pour chaque $x$ dans le domaine commun, les fractions sont en accord à chaque point de ce domaine. Une **fonction** est une règle qui attribue un seul nombre à chaque valeur admissible de $x$. Pour décrire la même fonction, les deux fractions doivent également avoir le même domaine.

:::dimostrazione
Commencez par l’égalité des deux fractions et multiplier les deux côtés par $Q(x)S(x)$. Cela laisse $P(x)S(x)$ sur le côté gauche et $R(x)Q(x)$ sur le côté droit.

Dans la direction inverse, à partir de l’égalité des produits. Le produit $Q(x)S(x)$ est différent de zéro sur le domaine commun. Les deux parties sont donc divisées par ce nombre, qui récupère l’égalité des deux quotients.
:::
::::

:::esempio{titolo="Quotients qui s’accordent sur un domaine commun avec différentes exclusions"}
La fraction $\dfrac{x+2}{x^2-4}$ a un dénominateur $(x-2)(x+2)$ et est définie pour $x\ne2$ et $x\ne-2$. La fraction $\dfrac1{x-2}$ est définie pour $x\ne2$. Les produits croisés sont $(x+2)(x-2)=x^2-4$ et $1\cdot(x^2-4)$, qui sont égaux pour chaque $x$. Les deux fractions s’accordent donc sur le domaine commun, c’est-à-dire pour $x\ne2,-2$.

Dans la première fraction, le numérateur et le dénominateur partagent le facteur $x+2$. La formule simplifiée est également définie à $x=-2$, où elle est égale à $\dfrac{1}{-2-2}=-\dfrac14$, alors que la première fraction n’est pas définie à ce point. Les fractions représentent donc des fonctions avec différents domaines, même si leurs valeurs sont en accord à chaque point qu’elles ont en commun. Le graphique de la première fraction est la courbe de $\dfrac1{x-2}$ avec un cercle ouvert à la coordonnée horizontale $-2$.

::grafico{f="1/(x-2)" xmin=-6 xmax=7 ymin=-3 ymax=3 asintoti="x=2;y=0" punti="-2,-0.25,vuoto" titolo="La formule simplifiée conserve le point exclu de l’expression originale"}
:::

:::esempio{titolo="Une équation qui donne un candidat exclu"}
Une **solution** d’une équation est une valeur de $x$ qui rend l’égalité vraie. Dans l’équation
$$
\frac{x+1}{x-2}=\frac{3}{x-2}
$$
le domaine commun est $x\ne2$. Pour chaque valeur du domaine, le nombre $x-2$ est différent de zéro, de sorte que les deux côtés peuvent être multipliés par $x-2$. Cela donne $x+1=3$, et donc $x=3-1=2$. Le seul candidat est $x=2$. À ce moment, les fractions ne sont pas définies, donc $2$ n’est pas une solution. L’équation a **pas de solution**, c’est-à-dire que sa solution est vide.

La même conclusion est tirée en étudiant la différence entre les deux parties. Son numérateur est $(x+1)-3=x-2$, donc la différence est $\dfrac{x-2}{x-2}$ et égale $1$ dans tout le domaine. Les deux membres sont égaux seulement là où la différence est nul, et cela ne se produit à aucun moment.

La première méthode permet de trouver un candidat et de vérifier si celui-ci est autorisé. La seconde compare les valeurs directement sur le domaine où l’équation est définie.
:::

## Fractions complexes et applications

:::esempio{#composte titolo="Domaine d’une fraction contenant des fractions"}
Une **fraction complexe** a d’autres fractions dans son numérateur ou son dénominateur. Dans l’expression $\dfrac{1-\dfrac1x}{1+\dfrac1x}$, les deux fractions internes $\dfrac1x$ nécessitent $x\ne0$. Le numérateur et le dénominateur globaux sont réécrits en une seule fraction, en utilisant $1=\dfrac xx$ :
$$
1-\frac1x=\frac{x-1}{x},\qquad 1+\frac1x=\frac{x+1}{x}.
$$
Le dénominateur global $\dfrac{x+1}{x}$ est le diviseur, donc il doit être différent de zéro. Il s’annule quand son numérateur s’annule, donc $x=-1$ est également exclu. Les restrictions sont
$$
\begin{cases}
x\ne0\\
x\ne-1
\end{cases}
$$
Aux points admissibles, le numérateur global est multiplié par la réciproque du diviseur. Cela donne
$$
\begin{aligned}
\frac{1-\frac1x}{1+\frac1x}
&=\frac{x-1}{x}\cdot\frac{x}{x+1}\\[6pt]
&=\frac{x-1}{x+1}.
\end{aligned}
$$
Le domaine est vérifié avant d’annuler $x$. À $x=2$, le quotient original est $\dfrac{\frac12}{\frac32}$, qui est $\dfrac12\cdot\dfrac23=\dfrac13$, et la fraction finale donne la même valeur.
:::

:::esempio{#modello titolo="Une formule avec un domaine limité par le problème"}
Un cycliste voyage $18\,\mathrm{km}$ à vitesse constante $v$, mesurée en kilomètres par heure ($\mathrm{km/h}$). La durée d’un voyage est obtenue en divisant la distance par la vitesse, donc le voyage dure $t=\dfrac{18}{v}$ heures. Le quotient est défini algébriquement pour $v\ne0$. Dans ce problème, $v$ représente une vitesse positive, donc seule la partie avec $v>0$ est pertinente.

Pour $v=9$, le résultat est $t=\dfrac{18}{9}=2$, alors que pour $v=18$, il est $t=\dfrac{18}{18}=1$. Doubler la vitesse réduit de moitié le temps, car $\dfrac{18}{2v}$ est la moitié de $\dfrac{18}{v}$. Sur le graphique, l’axe horizontal montre $v$, l’axe vertical montre $t$, et les deux points remplis sont $(9,2)$ et $(18,1)$.

::grafico{f="18/x" xmin=4 xmax=22 ymin=0 ymax=6 nomi="v,t" punti="9,2,pieno;18,1,pieno" titolo="Le domaine du problème permet des vitesses positives"}
:::

:::esempio{titolo="Calculer la longueur d’un côté à partir de l’aire"}
Un lit de jardin rectangulaire a une aire de $24\,\mathrm{m^2}$, soit $24$ mètres carrés. Un côté a une longueur de $x-1$ mètres, tandis que $b$ indique la longueur de l’autre en mètres. La surface d’un rectangle est le produit de ses deux côtés, donc $(x-1)b=24$. La division des deux côtés par $x-1$ donne $b=\dfrac{24}{x-1}$. La restriction algébrique est $x\ne1$.

Puisque $x-1$ est une longueur du côté, ce qui est un nombre positif, le problème nécessite $x>1$. La valeur $x=0$ donnerait $x-1=-1$ et $b=-24$. L’équation originale serait satisfaite, car $(-1)\cdot(-24)=24$, mais les deux longueurs seraient négatives. À $x=5$, les côtés mesurent $4$ et $6$ mètres et leur produit donne l’aire indiquée.
:::
