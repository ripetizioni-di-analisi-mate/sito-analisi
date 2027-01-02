---
titolo: "Équations, inéquations et systèmes"
sommario: "Résoudre des équations polynomiales et rationnelles, étudier le signe de produits et de trinômes et traiter des systèmes et des problèmes à paramètres."
---

## Le domaine et les solutions

:::definizione{#equazioni titolo="Ensemble de solutions"}
Dans une équation, les deux côtés doivent être définis pour la même valeur de l’inconnu. L’ensemble de valeurs pour lesquelles les deux côtés peuvent être évalués est l’**ensemble de définition** de l’équation. Les nombres dans le domaine qui font les deux membres sont égaux à l’**ensemble de solution**, représentée par $S$.

Dans l’équation $\dfrac{x+2}{x-1}=3$, le dénominateur est zéro à $x=1$, donc le domaine est $\mathbb R\setminus\{1\}$. Pour n’importe quel nombre dans le domaine, nous pouvons multiplier par $x-1$ et inverser l’étape en divisant par le même facteur.

$$
\begin{aligned}
\frac{x+2}{x-1}=3
&\iff x+2=3(x-1) \\[4pt]
&\iff 2x=5 \\[4pt]
&\iff x=\frac52.
\end{aligned}
$$

Puisque $\dfrac52$ appartient au domaine, la solution est $S=\left\{\dfrac52\right\}$. Le symbole $\iff$ est lu *si et seulement si*. Chaque droite implique la droite précédente dans la condition $x\neq1$.
:::

:::teorema{#equivalenza titolo="Transformations équivalentes"}
Deux équations sont **équivalent** lorsqu’elles ont la même solution sur le domaine considéré. L’ajout de la même expression aux deux côtés est réversible lorsque l’expression est définie. La multiplication ou la division des deux côtés par la même expression est réversible lorsque sa valeur n’est pas nulle.

Lorsqu’un facteur peut être nul, les deux cas doivent être considérés avant de se diviser. Par exemple, dans $x(x-4)=0$, la valeur $x=0$ satisfait à l’équation. Pour $x\neq0$, nous pouvons diviser par $x$ pour obtenir $x=4$. Cela donne les deux solutions.
:::

:::esempio{titolo="La propriété zéro produit"}
Pour toute paire de nombres réels $u,v$, le produit $uv$ est zéro si au moins un facteur est zéro. Inversement, si $u\neq0$, diviser l’équation $uv=0$ par $u$ donne $v=0$.

$(x+3)(2x-5)=0$ est donc équivalent à $x+3=0$ ou $2x-5=0$. Les solutions sont $-3$ et $\dfrac52$. La première valeur fait le premier facteur zéro, et la seconde fait le deuxième facteur zéro. Un facteur zéro suffit pour que le produit soit zéro.
:::

:::esempio{titolo="Une identité sur un domaine restreint"}
Le domaine de $\dfrac{x^2-4}{x-2}=x+2$ est $\mathbb R\setminus\{2\}$. Comme $x^2-4=(x-2)(x+2)$, nous pouvons diviser le numérateur et le dénominateur par $x-2$ sur ce domaine. L’équation devient $x+2=x+2$ et tient pour chaque valeur admissible. Le point $x=2$ reste exclu car le côté gauche impliquerait une division de zéro. Une égalité qui détient pour chaque valeur du domaine en question est appelée une **identité**.

Si le côté droit est $x+3$, la même annulation donne $x+2=x+3$. La soustraction $x$ donne $2=3$. La solution est donc vide. Géométriquement, la situation passe de deux graphiques partageant une coordination en y à chaque coordination en x admissible à deux droites parallèles séparées verticalement par $1$.

::grafico{f="(x^2-4)/(x-2);x+3" xmin=-3 xmax=5 ymin=-2 ymax=9 punti="2,4,vuoto" titolo="La fraction est en accord avec la droite en hauteur $x+2$, sauf au cercle ouvert"}

:::

## Équations du second degré<span id="équations-quadriratiques"></span>

::::teorema{#secondo-grado titolo="La formule de résolution du second degré"}
Soit $a,b,c\in\mathbb R$ avec $a\neq0$. Le nombre $\Delta=b^2-4ac$ est le **Discriminant**. Le nombre de racines réelles de $ax^2+bx+c=0$ dépend du signe de $\Delta$.

- Si $\Delta>0$, il y a deux solutions distinctes, $\dfrac{-b+\sqrt\Delta}{2a}$ et $\dfrac{-b-\sqrt\Delta}{2a}$.
- Si $\Delta=0$, il y a une solution, $-\dfrac b{2a}$, appelée une double racine.
- Si $\Delta<0$, la solution réelle est vide.

:::dimostrazione
On peut réorganiser l’équation pour produire le carré de $2ax+b$. Comme $4a\neq0$, nous pouvons multiplier par $4a$ puis ajouter $b^2-4ac$ dans les deux côtés.

$$
\begin{aligned}
ax^2+bx+c=0
&\iff 4a^2x^2+4abx+4ac=0 \\[4pt]
&\iff 4a^2x^2+4abx+b^2=b^2-4ac \\[4pt]
&\iff (2ax+b)^2=\Delta.
\end{aligned}
$$

Le carré d’un nombre réel est toujours supérieur ou égal à zéro. Pour $\Delta>0$, les possibilités sont $2ax+b=\sqrt\Delta$ et $2ax+b=-\sqrt\Delta$. Pour $\Delta=0$, nous devons avoir $2ax+b=0$. La résolution de ces équations linéaires donne les racines indiquées.
:::
::::

:::esempio{titolo="De la formule à la factorisation"}
Pour $2x^2-x-3=0$, les coefficients sont $a=2$, $b=-1$, $c=-3$. La formule donne

$$
\begin{aligned}
\Delta &=(-1)^2-4\cdot 2\cdot(-3)=25,\\[4pt]
x_{1,2} &=\frac{1\pm5}{4}.
\end{aligned}
$$

Les racines sont $-1$ et $\dfrac32$. Le polynôme peut être écrit sous la forme de $2(x+1)\left(x-\dfrac32\right)=(x+1)(2x-3)$. Le coefficient $2$ de la première forme conserve le coefficient de $x^2$ dans l’expression originale. Cette factorisation aidera à déterminer où le trinôme est positif.
:::

:::teorema{#somma-prodotto titolo="Somme et produit des racines"}
Si le $ax^2+bx+c$ trinôme avec $a\neq0$ a de vraies racines $r$ et $s$, qui peuvent coïncider, il peut être écrit comme $a(x-r)(x-s)$. L’extension du produit donne $ax^2-a(r+s)x+ars$. La comparaison des coefficients donne

$$
r+s=-\frac ba,\qquad rs=\frac ca.
$$

Par exemple, $x^2+2x-15$ a des racines $3$ et $-5$, parce que leur somme est $-2$ et leur produit est $-15$. Ceci peut être vérifié en élargissant $(x-3)(x+5)=x^2+2x-15$. Lorsque la recherche de deux chiffres avec la somme requise et le produit prend trop de temps, la formule de résolution du second degré est disponible.
:::

::::teorema{#segno-delle-radici titolo="Signes des racines de leur somme et de leur produit"}
Supposons que le trinôme ait deux racines réelles $r,s$, comptées même quand elles coïncident. Si le produit $rs$ est négatif, les racines ont des signes opposés. Si $rs>0$, les racines ont le même signe, et la somme $r+s$ l’identifie. Lorsque $rs=0$, au moins une racine est zéro et l’autre est égale à la somme.

:::dimostrazione
Pour $rs<0$, le produit est négatif, donc les deux facteurs sont non nul et ils ont des signes opposés. Pour $rs>0$, les signes sont d’accord. La somme de deux nombres positifs est positive, et la somme de deux nombres négatifs est négative, donc le signe de $r+s$ est leur signe commun. Pour $rs=0$, utilisez la propriété zéro produit. Si, par exemple, $r=0$, la somme est $s$.
:::
::::

:::esempio{titolo="Deux racines négatives sans les calculer"}
Pour $3x^2+13x+4=0$, le discriminant est $\Delta=13^2-4\cdot3\cdot4=121>0$, donc il y a deux racines réelles distinctes. Leur produit est $\dfrac43>0$ et leur somme est $-\dfrac{13}{3}<0$. Les deux racines sont donc négatives. On peut aussi voir ça de $(3x+1)(x+4)=3x^2+13x+4$. Les facteurs donnent des racines $-\dfrac13$ et $-4$.

Vérifier les choses discriminants quand on ne sait pas encore qu’elles existent. Pour $x^2+2x+5$, la somme officielle serait $-2$ et le produit $5$. Cependant, $\Delta=4-20<0$, de sorte que ces deux valeurs ne décrivent pas une paire de racines réelles. Le graphique de $(x+1)^2+4$ a en effet un minimum strictement positif.

::grafico{f="(x+1)^2+4" xmin=-4 xmax=2 ymin=-1 ymax=12 punti="-1,4,pieno,V" titolo="Un minimum positif exclut les racines réelles avant d’envisager leurs signes"}

:::

## Le signe d’un produit

:::teorema{#prodotti titolo="Tableau des signes"}
Un produit de facteurs réels est zéro si au moins un facteur est zéro. Lorsque tous les facteurs ne sont pas zéro, chaque facteur négatif inverse le signe. Le produit est donc positif si le nombre de facteurs négatifs est pair, et négatif si ce nombre est impair.

Un facteur linéaire $x-r$ est négatif à gauche de $r$ et positif à droite. Pour le facteur $-2(x-r)$, les signes sont inversés parce que $-2<0$. Lorsque les facteurs sont des polynômes non nuls, leurs zéros divisent la droite graduée réel en intervalles. Chaque facteur a un signe constant dans chaque intervalle, de sorte que le signe du produit peut être trouvé un intervalle à la fois.
:::

:::esempio{titolo="Un zéro simple et un double zéro"}
Pour résoudre $(x+1)^2(x-2)<0$, marquez $-1$ et $2$ sur la droite graduée. Le facteur $(x+1)^2$ est positif des deux côtés de $-1$. Le facteur $x-2$ est négatif pour $x<2$.

$$
\begin{array}{c|ccc}
x & (-\infty,-1) & (-1,2) & (2,+\infty)\\ \hline
(x+1)^2 & + & + & +\\
x-2 & - & - & +\\ \hline
(x+1)^2(x-2) & - & - & +
\end{array}
$$

Comme l’inégalité est stricte, les deux zéros sont exclus. La solution est $(-\infty,-1)\cup(-1,2)$. À $-1$, le graphique touche l’axe et reste en dessous des deux côtés. À $2$, le graphique traverse l’axe et le signe change.

::grafico{f="(x+1)^2*(x-2)" xmin=-3.1 xmax=3.1 ymin=-13 ymax=12 punti="-1,0,pieno;2,0,pieno" titolo="Le produit est négatif à gauche de $2$, avec un double zéro à $x=-1$"}

:::

:::osservazione
La **multiplicité** d’une racine $r$ est le nombre de fois que le facteur $x-r$ apparaît dans la factorisation. Près de $r$, les autres facteurs gardent leurs signes. Une multiplicité paire donne donc le même signe de part et d’autre de la racine, tandis qu’une multiplicité impaire donne des signes opposés. Dans une inégalité non-stricte, le zéro appartient à la solution définie dans les deux cas à condition qu’il soit dans le domaine.
:::

::::teorema{#segno-potenza-prodotto titolo="Pourquoi le signe change à des zéros impairs et multiples"}
Soit $P(x)=(x-r)^mQ(x)$, où $m$ est un entier positif et $Q(x)$ est un produit de facteurs polynômes réels qui sont non nul à $r$. Sur un intervalle suffisamment petit autour de $r$, le polynôme $P$ change de signe sur $r$ si et seulement si $m$ est impair.

:::dimostrazione
Chaque facteur de $Q$ est non nul à $r$ et par continuité garde ce signe sur un intervalle autour de $r$. Sur la partie commune de ces intervalles, le signe de $Q$ est fixé. Au droit de $r$, $x-r$ et tous ses puissances sont positifs. À gauche, $x-r$ est négatif, donc la puissance a le signe $(-1)^m$. Si $m$ est pair, ce signe est positif. Si $m$ est impair, ce signe est $-1$ et le produit change de signe.
:::
::::

:::esempio{titolo="Comparaison stricte et point isolé"}
Le polynôme $P(x)=-(x+2)^2(x-1)$ est positif pour $x<1$ sauf pour $x=-2$, et négatif pour $x>1$. Le carré est positif en dehors de son zéro, tandis que $-(x-1)$ est positif à gauche de $1$. Ainsi $P(x)>0$ donne $(-\infty,-2)\cup(-2,1)$. La comparaison $P(x)\leq0$ donne plutôt $\{-2\}\cup[1,+\infty)$. Le double zéro est isolé dans ce deuxième ensemble, car les points immédiatement de chaque côté ont un signe positif.

::grafico{f="-(x+2)^2*(x-1)" xmin=-4 xmax=3 ymin=-9 ymax=9 punti="-2,0,pieno;1,0,pieno" titolo="Le polynôme touche l’axe à $-2$ et le traverse à $1$"}

:::

## Inéquations du second degré<span id="inégalités-quadriratiques"></span>

:::teorema{#disequazioni titolo="Signe du trinôme"}
Après que tous les termes soient déplacés d’un côté, une inégalité quadratique compare le trinôme $ax^2+bx+c$ à zéro. Soit $a\neq0$ et soit $\Delta$ le discriminant.

- Si $\Delta>0$ et les racines sont $r<s$, l’expression $a(x-r)(x-s)$ a le signe de $a$ en dehors de $[r,s]$. Sur $(r,s)$ les facteurs linéaires ont des signes opposés, de sorte que le trinôme a le signe opposé à $a$.
- Si $\Delta=0$ et la double racine est $r$, le trinôme est égal à $a(x-r)^2$. Il est zéro à $r$ et a le signe de $a$ pour chaque $x\neq r$.
- Si $\Delta<0$, l’identité $4a(ax^2+bx+c)=(2ax+b)^2-\Delta$ est retenue. Comme $-\Delta>0$, la droite est positive pour chaque $x$. Le trinôme a donc le signe de $a$ sur toute la droite graduée réel.
:::

:::esempio{titolo="Le coefficient de tête est négatif"}
Dans $-x^2+x+6\geq0$, le trinôme est égal à $-(x+2)(x-3)$. Pour $-2<x<3$, le premier facteur linéaire est positif et le second négatif. Le signe moins devant le produit rend donc le trinôme positif sur cet intervalle. En dehors de cela, les facteurs linéaires ont le même signe et le trinôme est négatif. Y compris les zéros donne $[-2,3]$.

::grafico{f="-x^2+x+6" xmin=-4 xmax=5 ymin=-10 ymax=8 punti="-2,0,pieno;3,0,pieno" titolo="La parabole est au-dessus de l’axe pour $-2<x<3$ et elle se rencontre aux deux extrémités"}

:::

:::esempio{titolo="Comparaison de deux graphiques"}
L’inégalité $x^2\leq x+2$ demande où les points sur la parabole $y=x^2$ sont à la hauteur de la droite $y=x+2$ ou en dessous. La différence est de $x^2-x-2=(x+1)(x-2)$. Le produit est négatif entre les zéros $-1$ et $2$. Puisque l’égalité se situe aux deux points d’intersection, la solution est $[-1,2]$.

::grafico{f="x^2;x+2" xmin=-2.5 xmax=3.2 ymin=-1 ymax=8 punti="-1,1,pieno,A;2,4,pieno,B" titolo="Entre les coordonnées x de $A$ et $B$, la parabole se trouve sous la droite"}

:::

:::esempio{titolo="Le seuil coïncide avec le sommet"}
L’inégalité $-2x^2+8x-5\geq3$ compare une parabole à ouverture vers le bas avec une droite horizontale. Après avoir soustrait le seuil, il faut calculer $-2$ et reconnaître le carré.

$$
\begin{aligned}
-2x^2+8x-5-3&=-2(x^2-4x+4)\\[4pt]
&=-2(x-2)^2.
\end{aligned}
$$

Le résultat est toujours inférieur ou égal à zéro et atteint zéro seulement pour $x=2$. $x=2$ est donc la seule solution. Les trois comparaisons $\geq3$, $>3$ et $\leq3$ pour la parabole originale donnent respectivement $\{2\}$, $\varnothing$ et $\mathbb R$. Ces ensembles diffèrent parce que le seuil est la coordonnée maximale de y.

::grafico{f="-2*x^2+8*x-5;3" xmin=-0.4 xmax=4.5 ymin=-6 ymax=5 punti="2,3,pieno,V" titolo="La droite en hauteur $3$ touche le graphique à son point le plus élevé"}

:::

## Équations et inéquations rationnelles<span id="équations-et-inégalités-rationnelles"></span>

:::teorema{#fratte titolo="Signe du quotient"}
Soient $N(x)$ et $D(x)$ soient deux expressions à valeur réelle. Lorsque $D(x)\neq0$, la fraction $\dfrac{N(x)}{D(x)}$ est zéro lorsque $N(x)=0$. Il est positif lorsque le numérateur et le dénominateur ont le même signe, et négatif lorsqu’ils ont des signes opposés.

Lorsque la fraction est comparée à une expression non nulle, déplacer tous les termes d’un côté et utiliser un dénominateur commun. Le domaine provient des dénominateurs de l’expression originale. Un facteur peut être annulé pendant le calcul, alors que son zéro reste exclu.
:::

:::esempio{titolo="Une inégalité avec deux valeurs critiques"}
Pour résoudre $\dfrac{2}{x-1}\leq1$, nous avons besoin de $x\neq1$. Soustraire $1$ des deux côtés et exprimer la différence en une seule fraction.

$$
\frac{2}{x-1}-1=\frac{2-(x-1)}{x-1}=\frac{3-x}{x-1}.
$$

Pour $x<1$, le numérateur est positif et le dénominateur négatif. Pour $1<x<3$, les deux sont positifs. Pour $x>3$, le numérateur est négatif et le dénominateur est positif. Le numérateur est zéro à $3$ alors que le dénominateur reste non nul. Par conséquent, la solution est $(-\infty,1)\cup[3,+\infty)$.
:::

:::attenzione
Multiplier une inégalité par un nombre négatif inverse sa direction. Dans $\dfrac{2}{x-1}\leq1$, le facteur $x-1$ change de signe. Par exemple, $x=0$ satisfait $-2\leq1$. Multiplier sans inverser l’inégalité donnerait la condition $2\leq x-1$, qui est fausse à $x=0$. L’analyse des signes de la fraction tient compte des deux cas.
:::

:::esempio{titolo="Le point exclu après annulation"}
L’expression $\dfrac{x^2-9}{x-3}$ est définie pour $x\neq3$. Sur ce domaine, le numérateur est égal à $(x-3)(x+3)$, donc la fraction est réduite à $x+3$. Pour résoudre $\dfrac{x^2-9}{x-3}\geq0$, intersecter $[-3,+\infty)$ avec le domaine. La solution est $[-3,3)\cup(3,+\infty)$.

::grafico{f="(x^2-9)/(x-3)" xmin=-5 xmax=6 ymin=-2 ymax=10 punti="-3,0,pieno;3,6,vuoto" titolo="A $x=3$, la fraction est indéfinie, comme le montre le cercle ouvert"}

:::

::::teorema{#moltiplicazione-quadrato-denominatore titolo="Multiplier par le carré du dénominateur"}
Si $N(x)$ et $D(x)$ sont définis et $D(x)\neq0$, alors $\dfrac{N(x)}{D(x)}$ a le même signe que $N(x)D(x)$. La comparaison avec zéro peut donc se transformer en comparaison d’un produit, tout en préservant explicitement la condition $D(x)\neq0$.

:::dimostrazione
Sur le domaine, $D(x)^2$ est strictement positif. La multiplication par cette quantité préserve l’égalité et la direction des inégalités. L’expression de gauche devient $\dfrac{N(x)}{D(x)}D(x)^2=N(x)D(x)$. Nous pouvons inverser l’opération en divisant par la même quantité positive. La transformation est donc équivalente dans tout le domaine.
:::
::::

:::esempio{titolo="Double zéro du numérateur et simple zéro du dénominateur"}
Pour $\dfrac{(x-2)^2}{x+1}\leq0$, le domaine exclut $-1$. Sur le domaine, l’inégalité de produit équivalente est $(x-2)^2(x+1)\leq0$. Le carré est positif pour $x\neq2$, donc le produit est négatif lorsque $x+1<0$ ou pour $x<-1$. Il est également égal à zéro à $x=2$. Le produit algébrique est zéro à $x=-1$, où le quotient original n’est pas défini. Le résultat est $(-\infty,-1)\cup\{2\}$.

::grafico{f="(x-2)^2/(x+1)" xmin=-5 xmax=6 ymin=-16 ymax=10 asintoti="x=-1" punti="2,0,pieno" titolo="Le zéro à $2$ est autorisé et la coordonnée x $-1$ est en dehors du domaine"}

:::

## Conditions simultanées

:::definizione{#sistemi titolo="Intersection des ensembles de solutions"}
Dans un **système**, la même valeur ou paire de valeurs doit satisfaire à toutes les conditions. Pour un système d’inégalités dans un inconnu, résoudre chaque inégalité et prendre l’intersection des ensembles de solutions. Lorsqu’il suffit de satisfaire au moins une condition, prenez la réunion.

Les conditions $x^2\leq 9$ et $x>1$ donnent $[-3,3]\cap(1,+\infty)=(1,3]$. Le remplacement de *et* par *ou* donne $[-3,3]\cup(1,+\infty)=[-3,+\infty)$, car chaque valeur supérieure à $3$ satisfait à la seconde condition.
:::

:::esempio{titolo="Intersecting à plusieurs intervalles"}
Considérons le système

$$
\begin{cases}
(x+2)(x-4)\geq0,\\
(x+5)(x-1)<0.
\end{cases}
$$

La première inégalité donne $(-\infty,-2]\cup[4,+\infty)$. La seconde donne $(-5,1)$. L’intervalle $[4,+\infty)$ se trouve entièrement à droite de $1$. L’intersection avec le premier intervalle passe de $-5$, exclu, à $-2$, inclus, de sorte que la solution est $(-5,-2]$.
:::

:::esempio{titolo="Un système de deux équations dans deux inconnues"}
Les paires $(x,y)$ qui satisfont $y=x^2$ et $y=x+2$ se trouvent sur les deux graphiques. Puisque la deuxième équation donne déjà $y$, remplacer $x+2$ dans la première. Cela donne $(x+1)(x-2)=0$, donc $x=-1$ ou $x=2$.

Pour $x=-1$, la seconde équation donne $y=1$, et pour $x=2$, elle donne $y=4$. Les deux paires satisfont également $y=x^2$. La solution est $\{(-1,1),(2,4)\}$. Les coordonnées x indiquent l’emplacement des intersections le long de l’axe $x$, tandis que le système nécessite les deux coordonnées.
:::

:::esempio{titolo="Deux conditions peuvent laisser un seul point"}
Dans le système composé de $x^2-2x-3\leq0$ et $x\geq3$, les facteurs trinômes comme $(x+1)(x-3)$. La première solution est $[-1,3]$. Le second est $[3,+\infty)$. Les deux incluent $3$, tandis que chaque nombre inférieur à $3$ échoue à la deuxième condition et chaque nombre supérieur à $3$ échoue à la première. Le résultat est $\{3\}$. Si la deuxième inégalité était stricte, l’intersection serait vide. Sur le graphique, la droite verticale $x=3$ passe par le second zéro du trinôme.

::grafico{f="x^2-2*x-3" xmin=-3 xmax=6 ymin=-5 ymax=9 punti="-1,0,pieno;3,0,pieno" segmenti="3,-5,3,8" titolo="La condition $x\geq3$ commence à l’endroit où l’intervalle non positif se termine"}

:::

## Le rôle du paramètre

:::teorema{#parametri titolo="Vérifier les cas avant de diviser"}
Un **paramètre** est un nombre fixé pour chaque équation d’une famille. Dans $(k-2)x=k-2$, le paramètre est $k$ et l’inconnu est $x$. Pour chaque $k\neq2$, diviser par $k-2$ donne $x=1$. Pour $k=2$, l’équation devient $0=0$, donc chaque nombre réel est une solution.

Il y a trois possibilités pour l’équation $A(k)x=B(k)$.

- Si $A(k)\neq0$, la seule solution est $x=\dfrac{B(k)}{A(k)}$.
- Si $A(k)=0$ et $B(k)=0$, chaque valeur réelle de $x$ satisfait à l’équation.
- Si $A(k)=0$ et $B(k)\neq0$, aucune valeur réelle de $x$ ne satisfait à l’équation.

Pour une expression quadratique avec un paramètre, d’abord séparer le cas où le coefficient de $x^2$ est zéro. Utiliser le discriminant dans les cas où l’équation a réellement le degré 2.
:::

:::esempio{titolo="Une valeur du paramètre qui abaisse le degré de l’équation"}
Dans l’équation $(k-1)x^2-2x+1=0$, le choix $k=1$ laisse $-2x+1=0$. Il s’agit d’une équation linéaire avec la solution $x=\dfrac12$. Pour $k\neq1$, calculer

$$
\Delta=(-2)^2-4(k-1)=4(2-k).
$$

Pour $k<2$ avec $k\neq1$, il y a deux racines réelles distinctes. Pour $k=2$, l’équation devient $x^2-2x+1=(x-1)^2=0$, donc $x=1$ est une double racine. Pour $k>2$, la discrimination est négative et il n’y a pas de vraies racines. Les valeurs $1$ et $2$ changent le nombre de solutions pour différentes raisons. Le premier change le degré, et le second fait le zéro discriminant.
:::

:::esempio{titolo="Le paramètre déplace une droite horizontale"}
Pour analyser $x^2-4x+1=k$, remplissez le carré. La condition devient $(x-2)^2=k+3$. Si $k>-3$, les deux solutions sont $2-\sqrt{k+3}$ et $2+\sqrt{k+3}$. Si $k=-3$, les deux valeurs coïncident avec $2$. Si $k<-3$, la droite est négative et l’équation n’a pas de solution. Le coefficient de $x^2$ reste $1$ pour chaque valeur de paramètre, donc aucune valeur ne diminue le degré ici.

Sur le graphique, recherchez les intersections de la droite $y=k$ et de la parabole $y=(x-2)^2-3$. Le sommet est $(2,-3)$, et le paramètre traverse sa hauteur à $-3$. À $k=1$, le carré est égal à $4$ et les intersections sont $(0,1)$ et $(4,1)$, symétriques autour de l’axe vertical de la parabole.

::grafico{f="(x-2)^2-3;1;-3" xmin=-1.5 xmax=5.5 ymin=-5 ymax=8 punti="0,1,pieno;2,-3,pieno,V;4,1,pieno" titolo="La droite à hauteur $1$ donne deux points. À la hauteur du sommet, les deux coordonnées x coïncident"}

:::

## Mise en équation de problèmes et vérification du résultat

:::esempio{#problemi titolo="Dimensions d’un rectangle"}
Un rectangle a une surface $40\,\mathrm{cm^2}$, et son côté plus long est $3\,\mathrm{cm}$ plus long que son côté plus court. Si $x$ est la longueur du côté plus court en centimètres, l’autre côté a la longueur $x+3$. Une longueur du côté est positive, alors cherchez une solution avec $x>0$.

$$
\begin{aligned}
x(x+3)&=40 \\[4pt]
x^2+3x-40&=0 \\[4pt]
(x-5)(x+8)&=0.
\end{aligned}
$$

La racine $-8$ satisfait à l’équation mais se trouve en dehors de l’ensemble des longueurs admissibles. La racine $5$ donne des côtés de $5\,\mathrm{cm}$ et $8\,\mathrm{cm}$. Le produit des longueurs est $40$ et leur différence est $3$, selon les besoins.
:::

:::esempio{titolo="Seuil d’aire pour une longueur fixée"}
Un espace rectangulaire contre un mur est fermé par $12\,\mathrm m$ de clôture sur les trois côtés exposés. Si les deux côtés perpendiculaires à la paroi ont chacun une longueur de $x$ mètres, la face parallèle a une longueur de $12-2x$ mètres. Les deux longueurs sont positives, donc $0<x<6$. Nous recherchons les valeurs pour lesquelles l’aire est au moins $16\,\mathrm{m^2}$.

$$
\begin{aligned}
x(12-2x)&\geq16 \\[4pt]
-2x^2+12x-16&\geq0 \\[4pt]
-2(x-2)(x-4)&\geq0 \\[4pt]
(x-2)(x-4)&\leq0.
\end{aligned}
$$

La dernière inégalité donne $[2,4]$, qui se trouve dans le domaine géométrique. Aux deux paramètres, l’aire est exactement $16\,\mathrm{m^2}$. Au point médian $x=3$, le côté parallèle est long $6\,\mathrm m$ et l’aire est $18\,\mathrm{m^2}$.

::grafico{f="x*(12-2*x)+0*sqrt(x*(6-x));16" xmin=-0.4 xmax=6.5 ymin=-3 ymax=21 punti="0,0,vuoto;2,16,pieno;4,16,pieno;6,0,vuoto" legenda="y=x(12-2x);y=16" titolo="Le graphique de surface est à la hauteur $16$ ou plus pour $2\leq x\leq4$"}

:::
