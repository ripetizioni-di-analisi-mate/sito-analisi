---
titolo: "Inéquations du second degré et inéquations rationnelles"
sommario: "Étudier le signe d’un trinôme ou d’un quotient, tenir compte des valeurs interdites et résoudre des systèmes d’inéquations. Déterminer le domaine de définition d’une expression contenant des racines."
---

Une inégalité quadratique contient le carré inconnu, comme dans $x^2-5x+6>0$. Ce chapitre montre comment trouver les valeurs de $x$ pour lesquelles une inégalité de ce genre est vraie. On cherche les valeurs où l’expression est nul et étudie son signe entre une valeur et la suivante. La même méthode fonctionne pour les fractions, où les valeurs qui font le dénominateur zéro sont également exclues.

## Domaine de définition, signe et représentation graphique

:::definizione{#intervalli titolo="Comparaison avec zéro dans le domaine donné"}
Une **inégalité** est une comparaison entre deux expressions utilisant l’un des symboles $<$ (moins que), $\le$ (moins ou plus que), $>$ (plus que), $\ge$ (plus ou plus que ou plus que). Par exemple, $x^2\le3x+4$ est une inégalité. L’expression à gauche du symbole est le **côté gauche**, celle à droite est le **côté droit**. Les symboles $<$ et $>$ donnent une comparaison **strict**, ce qui exclut l’égalité ; les symboles $\le$ et $\ge$ donnent une comparaison **non limitée**, ce qui lui permet. La **direction** de l’inégalité est la direction du symbole.

L’**ensemble de définition** est l’ensemble de valeurs de $x$ pour lesquelles les deux expressions sont définies. Par exemple, $\dfrac1x$ n’est pas défini à $x=0$, car on ne peut pas diviser par zéro. Pour résoudre une inégalité, il faut trouver toutes les valeurs du domaine qui rendent la comparaison vraie. Ces valeurs forment l’**ensemble de solution**, indiqué par $S$.

Pour comparer $A(x)$ et $B(x)$, on étudie le signe de la différence $A(x)-B(x)$ aux points où les deux expressions sont définies. L’inégalité $A(x)\le B(x)$ est vraie lorsque cette différence est inférieure ou égale à zéro. L’égalité n’est incluse que lorsque le symbole le permet et que le point appartient au domaine.

Les ensembles de solutions sont écrits en utilisant **intervalles**. Les deux nombres qui lient un intervalle sont son **les paramètres** ; les crochets marquent un paramètre inclus, les crochets un paramètre exclu.

- $[2,5]$ est l’ensemble des nombres $x$ avec $2\le x\le5$.
- $(2,5)$ est l’ensemble des nombres $x$ avec $2<x<5$.
- $[2,5)$ contient $2$ et exclut $5$.
- $(-\infty,3]$ contient tous les nombres inférieurs ou égaux à $3$ ; $(5,+\infty)$ contient tous les nombres supérieurs à $5$. Le symbole $\infty$ est lu «infini» et a toujours un support rond à côté, parce qu’il n’est pas un nombre.

Les autres symboles utilisés dans ce chapitre sont les suivants.

- $x\in[2,5]$ est lu «$x$ appartient à $[2,5]$».
- $\mathbb R$ est l’ensemble de tous les nombres réels.
- $\{3\}$ est le seul ensemble composé du nombre $3$.
- $\varnothing$ est l’**ensemble vide**, qui ne contient aucun nombre ; c’est la solution d’une inégalité qui n’est jamais vraie.
- $A\cup B$ est l’**Union européenne** de $A$ et $B$, c’est-à-dire l’ensemble de nombres se trouvant dans au moins l’un des deux. Par exemple, $(-\infty,1]\cup[3,+\infty)$ contient $0$ et $4$ mais pas $2$.
- $A\cap B$ est l’**intersection** de $A$ et $B$, c’est-à-dire le ensemble de nombres dans les deux.
- $\mathbb R\setminus\{3\}$ est l’ensemble de nombres réels avec $3$ supprimé.
- $\forall x$ est lu «pour chaque $x$».
- $\lor$ est remplacé par «ou».
:::

:::esempio{titolo="Repérer les intervalles où une courbe est au-dessous de l’autre"}
Le graphique de $y=x^2$ est une courbe appelée **Parabole** ; le graphique de $y=3x+4$ est une droite. Un point dans le plan a comme première coordonnée l’**abscisse** $x$ et comme seconde coordonnée l’**ordonnée** $y$. L’inégalité $x^2\le3x+4$ demande où la parabole se trouve en dessous de la droite ou la rencontre.

Déplacer tout à gauche donne la différence
$$
x^2-3x-4=(x+1)(x-4).
$$
La factorisation est contrôlée en élargissant le produit : $(x+1)(x-4)=x^2-4x+x-4=x^2-3x-4$. Le produit est nul pour $x=-1$ et pour $x=4$, de sorte que les deux graphiques se rencontrent aux points avec les coordonnées horizontales $-1$ et $4$. À $x=0$, la parabole est à $0$ et la droite est à $4$. Comme $0\le4$, l’origine appartient à la solution. Entre $-1$ et $4$ le facteur $x+1$ est positif et $x-4$ est négatif, donc le produit est négatif ; en dehors de ce qui s’étire les deux facteurs ont le même signe et le produit est positif. La solution est donc $[-1,4]$, comme le montre la figure.

::grafico{f="x^2;3*x+4" xmin=-2.2 xmax=5.3 ymin=-2.3 ymax=26.6 nomi="x,y" legenda="y=x^2;y=3x+4" punti="-1,1,pieno;4,16,pieno;0,0,pieno;0,4,pieno" segmenti="-1,0,-1,1;4,0,4,16" titolo="Les abscisses des points d’intersection donnent les bornes des intervalles de l’inéquation"}
:::

## Deux racines réelles distinctes

::::teorema{#segno titolo="Comment le signe change aux deux zéros"}
Un **quadratique** (un trinôme de degré 2) est une expression $P(x)=ax^2+bx+c$, où les **coefficients** $a$, $b$, $c$ sont des nombres et $a\ne0$ ; $a$ est le **coefficient d’attaque**. Le graphique de $y=P(x)$ est une parabole s’ouvrant vers le haut si $a>0$ et vers le bas si $a<0$. Une **racine** ou **zéro** du quadratique est une valeur de $x$ à laquelle le quadratique est nul. Si le quadriatique a deux racines réelles distinctes $r_1<r_2$ (lire «r un» et «r deux»), alors il a le signe de $a$ en dehors de l’intervalle entre les racines et le signe opposé à l’intérieur. Aux $r_1$ et $r_2$, il est nul.

:::dimostrazione
Un quadratique avec des facteurs $r_1$ et $r_2$ comme $P(x)=a(x-r_1)(x-r_2)$. Le facteur $x-r_1$ est négatif lorsque $x<r_1$ et positif lorsque $x>r_1$ ; il en va de même pour $x-r_2$ par rapport à $r_2$.

- Si $x<r_1$, le nombre $x$ est inférieur aux deux racines, les deux facteurs sont donc négatifs.
- Si $r_1<x<r_2$, le premier facteur est positif et le second négatif.
- Si $x>r_2$, les deux facteurs sont positifs.

Le produit de deux nombres avec le même signe est positif, et le produit de deux nombres avec des signes opposés est négatif. Avant de se multiplier par $a$, le produit est donc positif sur les deux intervalles extérieurs et négatif sur le milieu. Si $a>0$ les signes restent tels qu’ils sont. Si $a<0$, ce dernier facteur inverse les trois signes.
:::

| Intervalle | $x<r_1$ | $r_1<x<r_2$ | $x>r_2$ |
| --- | --- | --- | --- |
| $x-r_1$ | $-$ | $+$ | $+$ |
| $x-r_2$ | $-$ | $-$ | $+$ |
| $(x-r_1)(x-r_2)$ | $+$ | $-$ | $+$ |
::::

:::esempio{titolo="Deux trinômes de mêmes racines et de coefficients dominants opposés"}
Le $P(x)=(x-2)(x-3)$ quadrimatique a donc $a=1>0$, il est donc négatif entre ses racines. $P(x)\le0$ a donc la solution définie $[2,3]$, les paramètres inclus parce que le quadratique est nul à $2$ et à $3$.

L’inégalité $-P(x)<0$ est équivalente à $P(x)>0$, car multiplier les deux côtés par $-1$ inverse la direction. Cela donne $(-\infty,2)\cup(3,+\infty)$. Les paramètres sont exclus dans cette dernière comparaison parce que la valeur zéro n’est pas strictement négative.

Dans la figure, les deux paraboles ont les mêmes zéros $2$ et $3$ ; au point $x=2.5$, la première est égale à $-0.25$ et la seconde à $0.25$.

::grafico{f="(x-2)*(x-3);-(x-2)*(x-3)" xmin=0.2 xmax=4.8 ymin=-5.2 ymax=5.2 nomi="x,y" legenda="P(x);-P(x)" punti="2,0,pieno;3,0,pieno;2.5,-0.25,pieno;2.5,0.25,pieno" titolo="Les deux paraboles ont les mêmes zéros et des signes opposés sur les trois intervalles"}
:::

:::esempio{titolo="Une aire minimale entre deux valeurs limites"}
Un rectangle a des côtés $x$ et $12-x$, en mètres, avec $0<x<12$ car les deux membres sont de longueurs positives. L’aire est le produit des côtés. Pour atteindre au moins $35\,\mathrm{m}^2$ on a besoin de $x(12-x)\ge35$. Le déplacement de $35$ vers la gauche donne
$$
x(12-x)-35=-x^2+12x-35=-(x^2-12x+35)=-(x-5)(x-7).
$$
Entre les racines $5$ et $7$ le produit $(x-5)(x-7)$ est négatif et le signe moins le rend positif. L’aire atteint le seuil exact aux deux paramètres, de sorte que les valeurs $[5,7]$ sont autorisées, et elles se situent déjà entre $0$ et $12$. Pour $x=6$, l’aire est $6\cdot6=36\,\mathrm{m}^2$. Pour $x=8$, il est de $8\cdot4=32\,\mathrm{m}^2$, en dessous du minimum.
:::

## Racine double ou absence de racines réelles

::::teorema{#discriminante titolo="Signe du trinôme lorsque le discriminant est nul ou négatif"}
Pour le quadratique $ax^2+bx+c$, avec $a\ne0$, le **Discriminant** est le numéro $\Delta=b^2-4ac$ (la lettre grecque $\Delta$ est lue «delta»). Le signe du discriminant détermine combien de racines réelles le quadratique a : deux si $\Delta>0$, un si $\Delta=0$, aucun si $\Delta<0$.

Si $\Delta=0$, il y a un **double racine** $r=-\dfrac{b}{2a}$, ainsi appelé parce que le quadratique peut être écrit comme $a(x-r)^2$ et le facteur $x-r$ apparaît deux fois. Le quadratique est nul seulement à $r$. Partout ailleurs, il a le signe de $a$. Si $\Delta<0$, le quadratique a le signe de $a$ pour chaque $x$.

:::dimostrazione
Un facteur sur $a$ et **complète le carré**, c’est-à-dire que l’on ajoute et soustrait le même nombre pour obtenir le carré d’un binomial :
$$
\begin{aligned}
ax^2+bx+c&=a\left[x^2+\frac ba x+\frac ca\right]\\[4pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{b^2}{4a^2}+\frac ca\right]\\[4pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right].
\end{aligned}
$$

L’égalité tient pour chaque $x$ et est vérifiée en élargissant le carré, parce que la partie constante à l’intérieur des crochets est $\dfrac{b^2-\Delta}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac ca$. Si $\Delta=0$, ce qui reste à l’intérieur des crochets est un carré, qui est zéro seulement lorsque $x=-\dfrac b{2a}$ et positif ailleurs. Si $\Delta<0$, le nombre $-\Delta$ est positif et $4a^2$ est positif, le carré a donc $\dfrac{-\Delta}{4a^2}>0$ ajouté à lui. L’expression entre crochets est alors toujours positive, donc le signe du quadratique est celui de $a$.
:::
::::

:::esempio{titolo="Un zéro isolé lors de la comparaison avec un carré"}
Le carré d’un nombre réel est toujours supérieur ou égal à zéro. Pour $(x-2)^2>0$ chaque nombre réel autre que $2$ est une solution, c’est-à-dire $S=\mathbb R\setminus\{2\}$. À $2$, le carré est nul et doit être exclu. Si la comparaison est $(x-2)^2\le0$, la seule valeur autorisée est $2$, c’est-à-dire $S=\{2\}$. Dans la figure, la double racine est un **point de tangence** : la parabole touche l’axe $x$ à $2$ sans la traverser. Le panneau reste positif à gauche et à droite.

::grafico{f="(x-2)^2" xmin=-0.7 xmax=4.7 ymin=-0.8 ymax=7 nomi="x,y" punti="2,0,pieno" titolo="La parabole touche l’axe à $2$ et se trouve au-dessus partout ailleurs"}
:::

:::esempio{titolo="Un extrême loin de zéro"}
Le $-x^2+4x-5$ quadrimatique est égal à $-(x-2)^2-1$, comme l’indique l’expansion : $-(x^2-4x+4)-1=-x^2+4x-5$. Comme un carré est toujours supérieur ou égal à zéro, $-(x-2)^2$ est au plus $0$. Le quadratique a donc un maximum de $-1$, atteint à $x=2$. D’où l’inégalité $-x^2+4x-5\ge0$ a une solution vide, tandis que la comparaison stricte $-x^2+4x-5<0$ tient pour chaque nombre réel. Le discriminant donne le même résultat : avec $a=-1$, $b=4$, $c=-5$ on a $\Delta=4^2-4(-1)(-5)=16-20=-4<0$, et $a<0$, donc le quadratique est toujours négatif.

::grafico{f="-(x-2)^2-1" xmin=-0.5 xmax=4.5 ymin=-7.6 ymax=1.2 nomi="x,y" punti="2,-1,pieno" segmenti="2,0,2,-1" titolo="Le point le plus élevé est $(2,-1)$, toujours sous l’axe horizontal"}
:::

## De l’inéquation initiale à l’ensemble des solutions

:::esempio{#procedimento titolo="Comparer à zéro et vérifier les bornes"}
Nous résolvons $4-2x^2\ge0$.

1. Ajouter $2x^2$ des deux côtés : $4\ge2x^2$, c’est-à-dire $2x^2\le4$.
2. Diviser les deux côtés par $2$, ce qui est positif, de sorte que la direction reste la même : $x^2\le2$, c’est-à-dire $2-x^2\ge0$.
3. L’expression $2-x^2$ est une différence de carrés, parce que $2=(\sqrt2)^2$ ; donc elle est $(\sqrt2-x)(\sqrt2+x)$.
4. Entre $-\sqrt2$ et $\sqrt2$ les deux facteurs sont non négatifs, c’est-à-dire positifs ou nuls. En dehors de l’intervalle, un facteur est négatif et l’autre positif.

Cela donne $[-\sqrt2,\sqrt2]$.

Pour vérifier la solution, on utilise l’expression originale $4-2x^2$. À l’origine, il est égal à $4$, autorisé. Aux deux paramètres, il est égal à $4-2\cdot2=0$, autorisé par $\ge$. Pour $x=2$, elle est égale à $4-8=-4$, exclue. Un **point d’essai** est une valeur choisie à l’intérieur d’un intervalle pour lire le signe de l’expression là-bas. Il est utile de vérifier le signe attribué à un intervalle après que tous les zéros ont été trouvés et il a été établi que le signe reste constant entre deux zéros consécutifs.
:::

:::osservazione
Le **degré** d’une inégalité est la puissance la plus élevée de l’inconnu qui reste après avoir tout déplacé à gauche et combiné des termes semblables. Par exemple, $2x^2+3x\ge 2x^2+5$ contient deux termes quadratiques égaux. La soustraction de $2x^2$ des deux côtés laisse $3x\ge5$, qui a la seula limite $\dfrac53$. Si les termes linéaires, c’est-à-dire les termes du premier degré, étaient également égaux, une comparaison entre les nombres resterait, vrai sur l’ensemble du domaine (comme $0\ge-1$) ou impossible (comme $0\ge5$). La réduction initiale décide de rechercher deux racines ou de résoudre une comparaison de degré inférieur.
:::

## Fractions et points exclus

::::teorema{#fratte titolo="Trouver le signe d’un quotient sur son domaine"}
Des **inégalités rationnelles** a l’inconnu dans un dénominateur. Pour un quotient $\dfrac{P(x)}{Q(x)}$, c’est-à-dire une fraction entre deux expressions, une première nécessite $Q(x)\ne0$, car on ne peut pas diviser par zéro. Le quotient est positif lorsque le numérateur et le dénominateur ont le même signe et le même négatif lorsqu’ils ont des signes opposés, comme pour $\dfrac{-6}{-2}=3$ et $\dfrac{6}{-2}=-3$. Le quotient n’est nul qu’aux zéros du numérateur qui appartiennent au domaine.

:::dimostrazione
Sur le domaine $Q(x)\ne0$, donc $Q(x)^2$ est le carré d’un nombre non nul et est strictement positif. Multiplier les deux côtés de la comparaison avec zéro par un nombre positif maintient la direction. Comme $\dfrac{P(x)}{Q(x)}\cdot Q(x)^2=P(x)\,Q(x)$, comparer $\dfrac{P(x)}{Q(x)}$ avec zéro devient comparer $P(x)Q(x)$ avec zéro. Le produit montre comment les signes se combinent. Même lorsque le produit est utilisé directement, la condition $Q(x)\ne0$ est toujours nécessaire, car le produit est défini même si la fraction n’est pas.
:::
::::

:::esempio{titolo="Distinguer une racine d’une valeur qui annule le dénominateur"}
Pour $\dfrac{x+2}{x-1}\le0$, les valeurs **points critiques**, c’est-à-dire les valeurs auxquelles le numérateur ou le dénominateur est nul, sont $-2$ et $1$. À $-2$, le quotient est nul ; à $1$, le quotient n’est pas défini. La première est un candidat à l’inclusion parce que la comparaison permet l’égalité. La seconde est exclue quel que soit le symbole de comparaison. Le tableau indique le signe de chaque facteur sur les trois intervalles.

| Intervalle | $(-\infty,-2)$ | $(-2,1)$ | $(1,+\infty)$ |
| --- | --- | --- | --- |
| Numérotant | $-$ | $+$ | $+$ |
| Dénominateur | $-$ | $-$ | $+$ |
| Quotient | $+$ | $-$ | $+$ |

Le quotient est négatif seulement sur $(-2,1)$ ; on ajoute $-2$, où il est nul. Cela donne $[-2,1)$. Le signe du quotient change à $1$, mais le graphique n’a aucun point avec cette coordination horizontale. Dans la figure, les droites en tirets $x=1$ et $y=1$ sont **asymptotes**, c’est-à-dire des droites que la courbe approche sans les toucher. Une valeur d’essai dans l’intervalle est $0$, à laquelle le quotient est égal à $\dfrac{2}{-1}=-2$.

::grafico{f="(x+2)/(x-1)" asintoti="x=1;y=1" xmin=-5 xmax=5 ymin=-7 ymax=7 punti="-2,0,pieno" titolo="Le quotient est non positif de $-2$ inclusivement à $1$ exclusive"}
:::

:::attenzione{#buco titolo="La simplification conserve les restrictions du domaine initial"}
Dans la fraction $\dfrac{(x-1)(x+3)}{x-1}$, la valeur $x=1$ est exclue. Aux points autorisés, le facteur $x-1$ est non nul, donc il annule entre le numérateur et le dénominateur et $x+3$ reste. La comparaison avec zéro, avec le symbole $\ge$, donne $x\ge-3$ et $x\ne1$. La solution est $[-3,1)\cup(1,+\infty)$. À $1$, la droite simplifiée aurait une coordonnée verticale $4$, mais la valeur de la fraction reste indéfinie ; la figure la marque avec un point ouvert.

::grafico{f="x+3" xmin=-4.6 xmax=3.1 ymin=-1.75 ymax=6.6 punti="-3,0,pieno;1,4,vuoto" titolo="Le point ouvert à $(1,4)$ marque la valeur encore exclue après simplification"}

Si la comparaison originale a un côté droit non nul, on déplace tout à gauche et on utilise un dénominateur commun. Par exemple, avec $x\ne1$,
$$
\frac{2}{x-1}\le1
\quad\Longleftrightarrow\quad
\frac{2}{x-1}-\frac{x-1}{x-1}\le0
\quad\Longleftrightarrow\quad
\frac{3-x}{x-1}\le0.
$$
Le symbole $\Longleftrightarrow$ indique que les deux inégalités ont les mêmes solutions. Le numérateur $3-x$ est positif pour $x<3$ ; le dénominateur est positif pour $x>1$.

- Pour $x<1$, le quotient est négatif.
- Pour $1<x<3$, c’est positif.
- Pour $x>3$, c’est négatif.

L’analyse des signes donne donc $(-\infty,1)\cup[3,+\infty)$. À $3$, le quotient original est $\dfrac22=1$, comme la comparaison non-stricte l’exige.
:::

:::esempio{titolo="Un dénominateur positif avec un point exclu"}
Dans l’inégalité $\dfrac{x+1}{(x-2)^2}\ge0$ le domaine est $x\ne2$. Le dénominateur est le carré d’un nombre non nul, donc il est strictement positif pour chaque $x$ autorisé. Les deux membres sont ensuite multipliés par ce dénominateur, donnant $x+1\ge0$ avec la direction maintenue. La condition donne $x\ge-1$, dont $2$ est enlevé. Le résultat est $[-1,2)\cup(2,+\infty)$. Le facteur carré du dénominateur a le même signe des deux côtés de son zéro. Le point $2$ sépare encore deux intervalles, car la fraction n’y est pas définie.
:::

## Produits et multiplicité

:::teorema{#prodotti titolo="La parité de l’exposant indique si le signe change"}
La **multiplicité** d’une racine $r$ est le nombre de fois que le facteur $x-r$ apparaît dans la factorisation. Dans $(x-1)^2(x+2)$ la racine $1$ a la multiplicité $2$ et la racine $-2$ a la multiplicité $1$.

Si le facteur $x-r$ se produit exactement $m$ fois, le polynôme peut être écrit comme $(x-r)^mG(x)$ avec $G(r)\ne0$. La valeur $G(r)$ est non nulle et, par continuité du polynôme, le signe de $G$ reste le même près de $r$, c’est-à-dire que les valeurs de $G$ aux points proches de $r$ sont proches de $G(r)$ et ont donc son signe. Si $m$ est impair, $x-r$ et $(x-r)^m$ ont le même signe, comme avec $(-2)^3=-8$. Si $m$ est pair, $(x-r)^m$ est positif des deux côtés de $r$, comme pour $(-2)^2=4$ et $2^2=4$. Le signe du polynôme change donc en une racine de multiplicité impaire et reste le même en une racine de multiplicité paire. C’est pourquoi une racine de multiplicité même divise l’ensemble de solution d’une comparaison stricte tout en laissant le signe inchangé.
:::

:::esempio{titolo="Une racine simple et une double racine dans le même produit"}
Dans $(x-1)^2(x+2)>0$ le facteur carré est positif pour $x\ne1$. Le signe dépend donc de $x+2$, ce qui est positif pour $x>-2$. Aux points à droite de $-2$, le produit est positif, sauf à $1$ où il est nul. La solution est $(-2,1)\cup(1,+\infty)$. Avec la comparaison $\ge0$, les deux zéros seraient également autorisés et le résultat serait $[-2,+\infty)$.
:::

## Systèmes et intersection

:::definizione{#sistemi titolo="Chaque valeur doit satisfaire à toutes les conditions"}
Un **système d’inégalités** est un ensemble d’inégalités qui doivent toutes être vraies en même temps ; il est écrit avec un harnais bouclé. Ses solutions sont les solutions communes, c’est-à-dire l’intersection des ensembles de solutions. Un paramètre n’est inclus que s’il satisfait à toutes les inégalités du système. Par exemple,
$$
\begin{cases}
x>1\\
x\le4
\end{cases}
$$
a la solution définie $(1,+\infty)\cap(-\infty,4]=(1,4]$. Pour d’autres conditions, auxquelles s’associe «ou», l’union est utilisée à la place, car elle suffit pour appartenir à au moins un des ensembles.
:::

:::esempio{titolo="Un intervalle et un point isolé"}
Nous résolvons le système
$$
\begin{cases}
x^2-4x+3\ge0\\
0\le x\le3
\end{cases}
$$
Puisque le quadratique est égal à $(x-1)(x-3)$, le premier set est $(-\infty,1]\cup[3,+\infty)$. L’intersecting avec $[0,3]$ donne $[0,1]$ et le seul point $3$, c’est-à-dire $S=[0,1]\cup\{3\}$. La valeur $3$ satisfait à la fois aux conditions d’égalité et est incluse. Dans la figure, la première ligne montre la solution de l’inégalité, la seconde la condition $[0,3]$ et la troisième leur intersection.

::grafico{assi=0 xmin=-1.8 xmax=4.9 ymin=-0.25 ymax=3.28 vettori="-1.47,2.66,4.53,2.66;-1.47,1.64,4.53,1.64;-1.47,0.59,4.53,0.59" area="2.74;2.58;-1.4;1|2.74;2.58;3;4.38|1.72;1.56;0;3|0.67;0.51;0;1" punti="1,2.66,pieno;3,2.66,pieno;0,1.64,pieno;3,1.64,pieno;0,0.59,pieno;1,0.59,pieno;3,0.59,pieno" etichette="0,0.15,0;1,0.15,1;3,0.15,3" titolo="Le système conserve l’intervalle $[0,1]$ et le point isolé $3$"}
:::

:::esempio{titolo="Combiner une inéquation rationnelle et une condition du premier degré"}
Les deux conditions $\dfrac{x-1}{x+1}>0$ et $x\le0$ doivent être résolues ensemble. La première donne $(-\infty,-1)\cup(1,+\infty)$, car le numérateur et le dénominateur sont à la fois négatifs avant $-1$ et positifs après $1$ ; entre $-1$ et $1$ ils ont des signes opposés. Intersecting avec $(-\infty,0]$ feuilles seulement $(-\infty,-1)$. Le paramètre $-1$ reste exclu, puisque la nouvelle condition ne concerne que la valeur de $x$ et que la fraction n’existe toujours pas à ce moment-là. Zéro satisfait également à la condition $x\le0$, mais le quotient à zéro équivaut à $\dfrac{-1}{1}=-1$, de sorte que zéro ne satisfait pas à la première condition.
:::

## Les racines carrées et les contraintes du problème

:::osservazione{#domini titolo="Combiner les conditions d’existence d’une expression"}
Le **radicande** est l’expression sous le signe racine. Dans les nombres réels, la racine carrée d’un nombre négatif n’existe pas, car aucun carré n’est négatif. Par conséquent, la racine carrée $\sqrt{A(x)}$ nécessite $A(x)\ge0$. Si la racine est le dénominateur entier ou l’un de ses facteurs, le dénominateur n’est pas zéro que lorsque la racine est non nul aussi, donc $A(x)>0$ est nécessaire. Par exemple, $\sqrt{x^2-4}$ est également défini aux zéros $-2$ et $2$ du radicande. Pour $\dfrac{1}{\sqrt{x^2-4}}$, ces deux valeurs sont exclues, et le résultat est $(-\infty,-2)\cup(2,+\infty)$.

Si la racine est un **terme** du dénominateur, c’est-à-dire l’un des additifs d’une somme, on vérifie la valeur de la somme entière. Pour $\dfrac{1}{\sqrt{x}+1}$, la condition $x\ge0$ est suffisante, car sur le domaine de la racine $\sqrt x\ge0$, le dénominateur est toujours au moins un. La valeur $x=0$ est autorisée et la fraction est égale à $1$.

Pour $\dfrac{\sqrt{(x-1)(4-x)}}{x-2}$, le radicande non négatif permet $[1,4]$, car le produit $(x-1)(4-x)$ est égal à $-(x-1)(x-4)$ et est donc non négatif entre les racines $1$ et $4$. Le dénominateur exclut $2$. Par conséquent, le domaine est $D=[1,2)\cup(2,4]$. À $1$ et à $4$, la racine du numérateur est nul et le dénominateur reste non nul. Dans la figure, les points remplis $1$ et $4$ sont inclus et le point ouvert $2$ est exclu.

::grafico{assi=0 xmin=-0.5 xmax=5.5 ymin=-0.85 ymax=0.9 vettori="-0.15,0,5.18,0" area="0.075;-0.075;1;2|0.075;-0.075;2;4" punti="1,0,pieno;2,0,vuoto;4,0,pieno" etichette="1,-0.35,1;2,-0.35,2;4,-0.35,4;5.01,-0.35,x" titolo="Les zéros du radican aux bords sont autorisés. Le dénominateur enlève le point intérieur $2$"}
:::

:::esempio{titolo="Valeur absolue et restriction de domaine"}
La **valeur absolue** $|a|$ d’un nombre est le nombre lui-même si $a\ge0$ et son opposé si $a<0$ : $|3|=3$ et $|-3|=3$. La racine $\sqrt{(x-1)^2}$ est définie pour chaque nombre réel et égale $|x-1|$, car elle renvoie la quantité non négative dont le carré est le radicande. Par exemple, avec $x=-2$ on a $\sqrt{(-3)^2}=\sqrt9=3=|-3|$. Dans la fraction $\dfrac{\sqrt{(x-1)^2}}{x-1}$, cependant, $1$ doit être exclu. Pour $x>1$, le numérateur est égal à $x-1$, de sorte que le quotient est égal à $1$. Pour $x<1$, le numérateur est égal à $1-x$, de sorte que le quotient est égal à $-1$. Le point où les deux formules changent est exactement celui qui est exclu.
:::

:::esempio{titolo="Une limite algébrique et une longueur positive"}
Un rectangle a des côtés $x$ et $x+3$ mètres et une surface au plus $40\,\mathrm{m}^2$. On a besoin de $x>0$, car $x$ est une longueur, et $x(x+3)\le40$. Déplacer tout à gauche donne $x^2+3x-40\le0$. Deux numéros avec le produit $-40$ et la somme $3$ sont $8$ et $-5$, donc $x^2+3x-40=(x+8)(x-5)$. Le quadratique a $a=1>0$ et est non positif entre ses racines, avec la solution définie $[-8,5]$. Intersecting avec $x>0$ feuilles $(0,5]$. Cinq mètres sont autorisés car l’aire est $5\cdot8=40\,\mathrm{m}^2$. Si le côté plus court doit être un nombre entier de mètres, seules les longueurs de un à cinq sont possibles.
:::

## Une famille de paraboles dépendant d’un paramètre

:::esempio{#parametri titolo="Vérifier le maximum avant de trouver les racines"}
Un **paramètre** est une lettre, ici $k$, qui représente un nombre fixe mais non spécifié ; la solution est écrite pour chaque valeur possible de $k$. Considérer $k-(x-1)^2\ge0$, avec $k$ un nombre réel fixe. Pour chaque $x$ le carré est non négatif, de sorte que la plus grande valeur du côté gauche est $k$, atteint à $x=1$. Le point le plus élevé de la parabole, $(1,k)$, est son **sommet**.

- Pour $k<0$, pas même le maximum satisfait la comparaison et la solution est vide.
- Pour $k=0$, la seule valeur autorisée est $x=1$, ce qui fait le carré zéro.
- Pour $k>0$, la condition $(x-1)^2\le k$ donne $-\sqrt k\le x-1\le\sqrt k$, c’est-à-dire $[1-\sqrt{k},1+\sqrt{k}]$.

Dans le dernier cas, les deux critères sont inclus. Par exemple, avec $k=1$ on obtient $[0,2]$. Si le symbole $>$ est utilisé, ces deux points sont exclus et avec $k=0$ aucune solution ne reste. Le paramètre sépare donc trois configurations, et le symbole détermine comment lire les intersections avec l’axe. Dans la figure, les trois paraboles correspondent aux $k=-1$, $k=0$ et $k=1$.

::grafico{f="-1-(x-1)^2;-(x-1)^2;1-(x-1)^2" xmin=-1.34 xmax=3.34 ymin=-4.8 ymax=1.55 nomi="x,y" legenda="k=-1;k=0;k=1" punti="1,-1,pieno;1,0,pieno;1,1,pieno;0,0,pieno;2,0,pieno" titolo="L’ordonnée du sommet augmente avec $k$. Les trois paraboles ont respectivement zéro, un et deux points communs avec l’axe"}
:::

:::esempio{titolo="Valeurs du paramètre pour lesquelles le trinôme est partout positif ou nul"}
Nous recherchons les valeurs de $k$ pour lesquelles $(k-1)x^2-2x+1\ge0$ détient chaque nombre réel. À $x=1$ la gauche est égale à $(k-1)-2+1=k-2$. Si $k<2$ cette valeur est négative, la condition $k\ge2$ est **nécessaire** : sans elle l’inégalité ne tient pas pour chaque nombre réel. Dans cette condition, le quadratique peut être réécrit comme
$$
(k-1)x^2-2x+1=(x^2-2x+1)+(k-2)x^2=(x-1)^2+(k-2)x^2.
$$
Les deux termes sont non négatifs pour chaque $x$, donc la condition est aussi **suffisante** : il suffit de garantir que l’inégalité est valable pour chaque nombre réel. Pour $k=2$ il reste un carré, qui est zéro à $1$. Pour $k=1$, le coefficient quadratique est zéro et le résultat est l’inégalité linéaire $-2x+1\ge0$, qui est vraie uniquement pour $x\le\dfrac12$.
:::
