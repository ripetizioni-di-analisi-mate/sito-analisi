---
titolo: "Factorisation des polynômes"
sommario: "Mise en facteur commun, utilisation des identités remarquables dans le sens de la factorisation et étude des trinômes. Recherche de racines et vérification des factorisations."
---

## Mise en facteur commun<span id="mise-en-facteur-dun-facteur-commun"></span>

::::teorema{#comune titolo="Extraire le facteur commun"}
Un **monôme** est un produit de nombres et de lettres, comme $6x^2$. Le numéro $6$ est son **coefficient** et $2$ est l’exposant de la lettre $x$. Un **polynôme** est une somme de monômes, qui sont appelés le **termes** du polynôme. **Facteurs d’émission** un polynôme signifie l’écrire comme un produit. Les expressions qui sont multipliées sont les **Facteurs**.

Avec nombres, $5\cdot2+5\cdot7=45$ et aussi $5\cdot(2+7)=5\cdot9=45$. Le nombre $5$ multiplie les deux termes, donc il est écrit une seule fois devant la somme. Cette règle est la **biens de distribution** et elle est aussi valable pour les polynômes. Si chaque terme d’un $P$ polynomial est le produit du même $M$ polynomial et d’un autre polynomial, alors $M$ est un **facteur commun** et est sorti devant la somme. Avec trois termes $MA$, $MB$ et $MC$, cela donne

$$
P=MA+MB+MC=M(A+B+C).
$$

Le modèle est le même avec deux termes ou plus de trois. Cette égalité est une **identité**, c’est-à-dire qu’elle est vraie pour chaque valeur donnée aux lettres. Le facteur commun est pris de *toutes* les conditions du polynôme.

Dans un polynôme non nul avec des coefficients entiers, le facteur le plus commun est un monôme qui est construit en deux étapes.

- Son nombre est le **le plus grand diviseur commun (PGCD)** des coefficients, le plus grand entier qui les divise tous. Les coefficients sont pris en **valeur absolue**, c’est-à-dire sans leur signe : la valeur absolue de $-8$ est $8$.
- Pour chaque lettre, l’exposant est le plus petit que la lettre ait dans les termes. Une variable absente d’un terme y a pour exposant zéro puisque $x^0=1$. Elle ne figure donc pas dans le facteur commun.

:::dimostrazione
Par la propriété distributive, le fait de multiplier $M$ par chaque terme de $A+B+C$ donne $MA$, $MB$ et $MC$, qui sont les termes de $P$ dans le même ordre.

Un *divise* monôme un autre monôme lorsque le quotient, c’est-à-dire le résultat de la division, est encore un monôme avec un coefficient entier. Par exemple, $3x$ divise $6x^2$, parce que $6x^2=3x\cdot2x$. Un monomeal divise tous les termes lorsque son coefficient divise tous les coefficients et que l’exposant de chacune de ses lettres est au plus l’exposant que la lettre a dans chaque terme. La DCG des coefficients et des plus petits exposants satisfait aux deux conditions.

Chaque autre monôme qui divise tous les termes a un coefficient qui est un diviseur commun des coefficients, qui divise donc leur PGCD, et n’a pas d’exposants plus grands que les plus petits. Il divise donc le monôme construit dans les deux étapes.
:::
::::

:::esempio{titolo="Deux rectangles de même hauteur"}
Dans l’expression $6x^2+9x$, le PGCD des coefficients $6$ et $9$ est $3$ et le plus petit exposant de $x$ est $1$. Le facteur commun est donc $3x$. Le premier terme quitte $2x$, parce que $3x\cdot2x=6x^2$, et le second terme quitte $3$, parce que $3x\cdot3=9x$. Alors

$$
6x^2+9x=3x\cdot 2x+3x\cdot 3=3x(2x+3).
$$

Si $x>0$, les deux termes sont les zones de deux rectangles de hauteur $3x$, avec les bases $2x$ et $3$. La mise côte à côte donne un rectangle de même hauteur et avec la base $2x+3$. Le diagramme utilise $x=2$, de sorte que les deux pièces ont des bases $4$ et $3$ et la hauteur $6$.

::struttura{linee="0,0 4,0 4,6 0,6 0,0" poligoni="4,0 7,0 7,6 4,6" riferimento=0 etichette="2,-0.55,2x;5.5,-0.55,3;-0.65,3,3x" titolo="Deux rectangles de même hauteur"}
:::

:::attenzione
Dans une égalité, le **côté gauche** est l’expression avant le signe égal et le **côté droit** est celui qui l’a suivi. L’identité $-4x^2-8x=-4x(x+2)$ est obtenue en reconnaissant les produits $-4x^2=-4x\cdot x$ et $-8x=-4x\cdot2$. Seules les multiplications apparaissent, de sorte que l’identité détient toutes les valeurs de $x$. À $x=0$ les deux membres sont égaux à $0$.

La fraction $\dfrac{-4x^2-8x}{-4x}$ nécessite $x\ne0$ à la place, car à $x=0$ le dénominateur est nul et la division par zéro n’est pas définie.

Un **binôme** est un polynôme à deux termes. Enlevant $-4x$, avec le signe moins, laisse le binomial $x+2$, qui a des coefficients positifs. La sortie de $4x$ donne $4x(-x-2)$, qui est le même polynôme.
:::

:::esempio{titolo="Une variable apparaissant en un seul terme"}
Dans $12x^3y+18x^2+6x^2z$, la DCG des coefficients $12$, $18$ et $6$ est $6$. La lettre $x$ apparaît avec les exposants $3$, $2$ et $2$, de sorte que sa plus petite puissance est $x^2$. La lettre $y$ n’apparaît que dans le premier terme et $z$ que dans le troisième, de sorte qu’aucun d’eux n’entre dans le facteur commun. Le facteur commun est $6x^2$ et les autres parties sont

$$
\frac{12x^3y}{6x^2}=2xy,\qquad \frac{18x^2}{6x^2}=3,\qquad \frac{6x^2z}{6x^2}=z.
$$

Cela donne

$$
12x^3y+18x^2+6x^2z=6x^2(2xy+3+z).
$$

Le terme $3$ dans le facteur restant est un **terme constant**, c’est-à-dire un terme sans lettres. Il vient du terme $18x^2$, qui contient $x$ exactement à la seconde puissance. Si $x^3$ était sorti, le terme $18x^2$ laisserait $\dfrac{18x^2}{x^3}=\dfrac{18}{x}$, qui a la lettre $x$ dans le dénominateur et n’est donc pas polynôme. Avec le facteur $6x^2$ chaque partie restante est un monôme.
:::

## Factorisation par regroupement

::::teorema{#parziale titolo="Le même facteur dans les différents groupes"}
Dans **factorisation par regroupement**, les termes d’un polynôme sont divisés en groupes, et dans chaque groupe un facteur commun seulement aux termes de ce groupe est retiré. Si après cette étape les groupes sont écrits comme $UQ$ et $VQ$, c’est-à-dire qu’ils contiennent le même facteur $Q$, leur somme est

$$
UQ+VQ=Q(U+V).
$$

Le facteur $Q$ est tout polynôme, même un avec plus d’un terme, comme $y+3$.

:::dimostrazione
Par le **Biens de consommation** de la multiplication, changer l’ordre des facteurs laisse le résultat inchangé. Donc $UQ=QU$ et $VQ=QV$. Par la propriété distributive, le facteur $Q$ est pris en compte devant la somme.

$$
UQ+VQ=QU+QV=Q(U+V).
$$

Ces étapes ne contiennent que des multiplications et aucune division par $Q$. L’égalité est donc également valable pour les valeurs des lettres qui font que $Q$ est nul.
:::
::::

:::esempio{titolo="Quatre produits représentés par des aires"}
Dans $xy+3x+2y+6$, aucun facteur n’est commun aux quatre termes. Dans le groupe des deux termes qui contiennent $x$, le facteur $x$ est retiré, ce qui donne $xy+3x=x(y+3)$. Dans le groupe des deux termes restants, le facteur $2$ est retiré, ce qui donne $2y+6=2(y+3)$. Les deux groupes contiennent le même binomial $y+3$, qui est retiré à son tour.

$$
\begin{aligned}
xy+3x+2y+6
&=x(y+3)+2(y+3)\\[6pt]
&=(x+2)(y+3).
\end{aligned}
$$

Le diagramme montre, pour $x=4$ et $y=5$, un rectangle divisé en quatre parties. La base est divisée en deux parties de longueur $y$ et $3$, la hauteur en deux parties de longueur $x$ et $2$. Les quatre pièces ont des zones $xy$, $3x$, $2y$ et $6$, c’est-à-dire les quatre termes du polynôme.

Les deux pièces de la même rangée ont la même hauteur, et les deux pièces de la même colonne ont la même base. Les groupes utilisés dans le calcul sont les deux lignes. Le regroupement par colonne donne $xy+2y=y(x+2)$ et $3x+6=3(x+2)$, ce qui conduit au même produit avec les facteurs en ordre inverse, $(y+3)(x+2)$.

::struttura{linee="0,0 5,0 5,4 0,4 0,0;0,4 5,4 5,6 0,6 0,4" poligoni="5,0 8,0 8,4 5,4;5,4 8,4 8,6 5,6" riferimento=0 etichette="2.5,-0.55,y;6.5,-0.55,3;-0.65,2,x;-0.65,5,2" titolo="Le produit des longueurs latérales est égal à la somme des quatre zones"}
:::

:::esempio{titolo="Binômes opposés"}
Deux polynômes sont **contraires** quand ils ont les mêmes termes avec tous les signes changés. Dans $3x(x-2)+4(2-x)$, les binomiaux $x-2$ et $2-x$ sont opposés, c’est-à-dire $2-x=-(x-2)$. Le deuxième groupe est donc réécrit sous la forme de $4(2-x)=-4(x-2)$. Maintenant le premier groupe contient $3x$ fois $x-2$ et le second contient $-4$ fois le même facteur.

$$
\begin{aligned}
3x(x-2)+4(2-x)&=3x(x-2)-4(x-2)\\[6pt]
&=(x-2)(3x-4).
\end{aligned}
$$

Lorsque le premier choix de groupes laisse des facteurs différents, l’ordre des termes est modifié. Dans $xy+3x+2y+6$, les groupes $xy+6$ et $3x+2y$ n’ont aucun facteur à éliminer, alors que les groupes $xy+3x$ et $2y+6$ donnent tous deux le binomial $y+3$.
:::

## Différences de carrés et trinômes carrés parfaits

::::teorema{#quadrati titolo="Identités de produits en sens inverse"}
Un **Produit spécial** est un produit de polynômes dont le résultat a une forme fixe. Avec nombres, $7^2-3^2=49-9=40$ et aussi $(7-3)(7+3)=4\cdot10=40$.

Pour chaque paire de polynômes $A$ et $B$ (en nombres ou monômes particuliers), les identités suivantes sont maintenues.

$$
\begin{aligned}
A^2-B^2&=(A-B)(A+B),\\[4pt]
A^2+2AB+B^2&=(A+B)^2,\\[4pt]
A^2-2AB+B^2&=(A-B)^2.
\end{aligned}
$$

Lire de gauche à droite, ces identités sont le facteur de gauche. Les expressions $A$ et $B$ qui sont au carré sont les **bases** des carrés.

- Dans la première identité, le polynôme est une **différence de deux carrés**. Les bases déterminent les deux facteurs $A-B$ et $A+B$, appelés **conjugués**, car ils diffèrent uniquement dans le signe entre les deux termes.
- Dans les deux autres identités, le polynôme est un **trinôme**, c’est-à-dire qu’il a trois termes. Deux termes sont les carrés $A^2$ et $B^2$. Le trinôme est le carré d’un binomial lorsque le terme moyen est le **produit double** des bases : avec $2AB$, il est le carré de $A+B$, avec $-2AB$ il est le carré de $A-B$.

Dans $x^2+6x+9$, les bases sont $x$ et $3$ et le produit double est $2\cdot x\cdot3=6x$, donc $x^2+6x+9=(x+3)^2$. De la même façon, $x^2-6x+9=(x-3)^2$.

:::dimostrazione
Chaque produit est élargi en multipliant chaque terme du premier facteur par chaque terme du second. Les **terme croisé** sont les produits de $A$ et $B$. Dans la première identité, les termes croisés sont $AB$ et $-AB$, donc leur somme est nulle.

$$
(A-B)(A+B)=A^2+AB-AB-B^2=A^2-B^2.
$$

L’extension de $(A+B)(A+B)$ donne les carrés $A^2$ et $B^2$ et deux termes croisés égaux à $AB$.

$$
(A+B)(A+B)=A^2+AB+AB+B^2=A^2+2AB+B^2.
$$

Dans le produit $(A-B)(A-B)$, les deux termes croisés sont $-AB$, tandis que $(-B)(-B)=B^2$.

$$
(A-B)(A-B)=A^2-AB-AB+B^2=A^2-2AB+B^2.
$$
:::
::::

:::esempio{titolo="La différence de deux aires"}
Pour $A\ge B\ge0$, le nombre $A^2-B^2$ est la surface restante après avoir enlevé un carré de côté $B$ d’un carré de côté $A$. Dans les diagrammes $A=6$ et $B=2$, et le petit carré est enlevé du coin supérieur droit. L’aire restante est $36-4=32$.

La région restante est divisée en deux rectangles. La base de la base est $6$ et la hauteur $4$, la base de la base est $4$ et la hauteur $2$. Après un quart de tour de la pièce supérieure, sa hauteur devient $4$ et sa base devient $2$. Le fait de placer les deux pièces, qui ont maintenant la même hauteur, côte à côte donne un rectangle de hauteur $6-2=4$ et de largeur $6+2=8$. Sa zone est $4\cdot8=32$, c’est-à-dire $(A-B)(A+B)$.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;6,4 4,4 4,6" poligoni="0,0 6,0 6,4 0,4;0,4 4,4 4,6 0,6" riferimento=0 etichette="3,-0.56,6;-0.65,2,4;5,5,2" titolo="Le petit carré occupe le coin supérieur droit"}

La même relation s’applique aux expressions avec des lettres. Dans $9x^2-16y^2$, le premier terme est le carré de $3x$, parce que $(3x)^2=9x^2$, et le second est le carré de $4y$, parce que $(4y)^2=16y^2$. Les bases sont $3x$ et $4y$, donc

$$
9x^2-16y^2=(3x-4y)(3x+4y).
$$
:::

:::attenzione
Un trinôme avec deux termes carrés est le carré d’un binomial seulement si le terme moyen est également le requis. Dans $x^2-4x+9$, les bases sont $x$ et $3$, parce que $9=3^2$. Le double produit des bases est $2\cdot x\cdot3=6x$, donc $(x-3)^2=x^2-6x+9$, avec le terme moyen $-6x$. Le trinôme donné a $-4x$ à la place, donc il est différent de $(x-3)^2$.

À $x=3$, le trinôme est égal à $9-12+9=6$, tandis que le carré est égal à $(3-3)^2=0$. Dans le graphique, les courbes des deux expressions sont distinctes et au-dessus de $x=3$ les points de hauteur $0$ et $6$ sont marqués.

::grafico{f="(x-3)^2;x^2-4*x+9" xmin=0 xmax=5 ymin=-1 ymax=11 punti="3,0,pieno;3,6,pieno" titolo="Changer le terme moyen change la valeur à x = 3"}
:::

## Trinômes de coefficient dominant égal à un

::::teorema{#trinomio titolo="Somme et produit dans les facteurs linéaires"}
Dans $x^2+5x+6$, le **degré** d’un terme est l’exposant de $x$. Le **coefficient d’attaque** est le coefficient du terme du plus haut degré, ici $1$. Le terme premier degré $5x$ est aussi appelé terme **linéaire**. Le nombre $6$, sans $x$, est le **terme constant**. Un **facteur linéaire** est un binomial de premier degré, comme $x+2$. Un polynôme avec le coefficient $1$ de tête est appelé **et de la**.

Multiplier deux facteurs linéaires monique donne

$$
(x+2)(x+3)=x^2+3x+2x+6=x^2+5x+6.
$$

Le coefficient $5$ est la somme $2+3$ et le terme constant $6$ est le produit $2\cdot3$.

Soit $b$, $c$, $r$, $s$ être **nombres réels**, c’est-à-dire des entiers, des fractions ou des nombres tels que $\sqrt2$. Le trinôme $x^2+bx+c$ est égal à $(x+r)(x+s)$ exactement quand

$$
\begin{cases}
r+s=b\\
rs=c
\end{cases}
$$

Le calcul du trinôme signifie donc la recherche de deux chiffres avec la somme $b$ et le produit $c$. Lorsque les facteurs doivent avoir des coefficients entiers et $c\ne0$, les deux nombres sont des diviseurs entiers de $c$, positifs ou négatifs. On examine ensuite les paires de diviseurs avec le produit $c$ et on calcule chaque somme.

:::dimostrazione
L’expansion des deux binômes donne

$$
(x+r)(x+s)=x^2+sx+rx+rs=x^2+(r+s)x+rs.
$$

Le coefficient de $x$ provient des deux termes croisés $sx$ et $rx$. Le terme constant est le produit $rs$. Deux polynômes sont égaux pour chaque valeur de $x$ seulement s’ils ont les mêmes coefficients. Si $x^2+bx+c$ est égal à $(x+r)(x+s)$, alors $b=r+s$ et $c=rs$. Inversement, si $r+s=b$ et $rs=c$, l’extension écrite ci-dessus est exactement $x^2+bx+c$.
:::
::::

:::osservazione
Les signes de $b$ et $c$ indiquent les signes des deux nombres.

- Si $c>0$, les deux nombres ont le même signe, parce que leur produit est positif. Quand $b>0$ ils sont tous deux positifs : en $x^2+5x+6$, ils sont $2$ et $3$. Quand $b<0$ ils sont négatifs : en $x^2-12x+11$, ils sont $-1$ et $-11$.
- Si $c<0$, les deux nombres ont des signes opposés. La somme $b$ a alors le signe du nombre avec la plus grande valeur absolue : en $x^2-5x-14$ les nombres sont $2$ et $-7$, et la somme $-5$ est négative comme $-7$.
- Si $c=0$, l’un des deux nombres est zéro et l’autre $b$. Le trinôme réduit à $x^2+bx$, et l’élimination du facteur commun donne $x(x+b)$. Par exemple, $x^2+5x=x(x+5)$.
:::

:::esempio{titolo="Les paires de diviseurs et les choix de signe"}
Dans $x^2-5x-14$, les deux entiers doivent avoir le produit $-14$ et la somme $-5$. Le produit est négatif, donc les deux nombres ont des signes opposés. La somme est négative, donc le nombre avec la plus grande valeur absolue est la valeur négative. Les diviseurs positifs de $14$ sont $1$, $2$, $7$ et $14$, et il y a deux paires à examiner.

| Paire | Somme | Produit |
|---|---:|---:|
| $1,-14$ | $-13$ | $-14$ |
| $2,-7$ | $-5$ | $-14$ |

La paire avec la somme $-5$ est $2,-7$, donc

$$
x^2-5x-14=(x+2)(x-7).
$$

Un **zéro** d’un polynôme est une valeur de $x$ à laquelle le polynôme est nul. La forme étendue $x^2-5x-14$ montre le coefficient $-5$ du terme linéaire. La forme factorielle montre les zéros : le facteur $x+2$ est nul à $x=-2$ et le facteur $x-7$ à $x=7$.

Le graphique d’un polynôme de deuxième degré est une courbe appelée **Parabole**. Dans le diagramme, la parabole répond à l’axe $x$ aux deux zéros.

::grafico{f="(x+2)*(x-7)" xmin=-4 xmax=9 ymin=-24 ymax=24 punti="-2,0,pieno;7,0,pieno" titolo="Les deux facteurs prédisent où la parabole rencontre l’axe des abscisses"}
:::

:::attenzione
Les paires de diviseurs sont finies en nombre, donc toutes sont examinées. Lorsque aucune n’a la somme requise, le trinôme n’a aucun facteur linéaire avec des coefficients entiers. Dans $x^2+x+6$, le produit $6$ et la somme $1$ sont positifs, de sorte que les deux nombres seraient positifs. Les seules paires sont $1,6$ et $2,3$, avec des sommes $7$ et $5$. Ni l’une ni l’autre des sommes n’est $1$, donc $x^2+x+6$ ne peut être pris en compte dans les facteurs avec des coefficients entiers.
:::

:::osservazione
Dans le trinôme $x^2+bx+c$ avec $b=0$, le terme linéaire est absent.

- Lorsque $b=0$ et $c>0$, aucune paire d’entiers ne satisfait aux deux conditions, parce que deux entiers avec un produit positif sont non nul et ont le même signe, leur somme est donc non nul. Un exemple est $x^2+4$.
- Lorsque $b=0$ et $c<0$, les deux nombres ont la somme zéro, donc ils sont opposés, c’est-à-dire, des formes $k$ et $-k$. Leur produit est $-k^2=c$, donc $-c$ doit être le carré d’un entier. Dans $x^2-49$, nous avons $-c=49=7^2$, les bases sont $x$ et $7$, et $x^2-49=(x-7)(x+7)$.

Le nombre $\sqrt2$ est le nombre réel positif dont le carré est $2$, et il n’est ni entier ni fraction. Dans $x^2-2$, le nombre $2$ n’est pas le carré d’un entier, mais lorsque les coefficients réels sont autorisés, nous obtenons $x^2-2=(x-\sqrt2)(x+\sqrt2)$. C’est pourquoi un exercice prévoit des états dans lesquels sont fixés les coefficients des facteurs, c’est-à-dire parmi les entiers ou parmi les nombres réels.
:::

## Trinômes de coefficient dominant différent de 1<span id="trinômes-de-coefficient-dominant-différent-de-un"></span>

::::teorema{#trinomio-generale titolo="Séparer le terme linéaire"}
Soit $a$, $b$, $c$ soient entiers avec $a\ne0$. Pour calculer $ax^2+bx+c$ en deux facteurs linéaires avec des coefficients entiers, on recherche deux entiers $m$ et $n$ de sorte que

$$
\begin{cases}
m+n=b\\
mn=ac
\end{cases}
$$

Le produit requis est $ac$, c’est-à-dire le coefficient de tête multiplié par le terme constant. Une fois qu’une paire est trouvée, le terme du premier degré est écrit sous la forme d’une somme de deux termes, $bx=mx+nx$, et les quatre termes obtenus sont pris en compte par regroupement.

:::dimostrazione
Une factorisation fournit toujours une paire $m$, $n$. En effet, l’expansion d’un produit de deux facteurs linéaires avec des coefficients entiers donne

$$
(ux+v)(wx+z)=uw\,x^2+(uz+vw)x+vz.
$$

La comparaison des coefficients avec ceux de $ax^2+bx+c$ donne $a=uw$, $b=uz+vw$ et $c=vz$. Les numéros $m=uz$ et $n=vw$ ont la somme $b$ et le produit $uz\cdot vw=uw\cdot vz=ac$.

Inversement, une paire $m$, $n$ avec $m+n=b$ et $mn=ac$ donne une factorisation. Chaque étape est suivie sur le cas $2x^2+7x+3$, avec $m=6$ et $n=1$.

1. Soit $d$ le PGCD de $|a|$ et $|m|$, où les barres indiquent la valeur absolue. Écrire $a=d\,a_1$ et $m=d\,m_1$. Les entiers $a_1$ et $m_1$ sont **coprime**, c’est-à-dire leur PGCD est $1$, car les diviseurs communs sont déjà contenus dans $d$. Dans le cas numérique $d=2$, $a_1=1$ et $m_1=3$.
2. À partir de $mn=ac$, il s’ensuit que $d\,m_1n=d\,a_1c$. La division des deux côtés par $d$ donne $m_1n=a_1c$.
3. Le entier $a_1$ divise le produit $m_1n$ et est coprime à $m_1$. Un entier qui divise un produit et qui est coprime à l’un des deux facteurs divise l’autre facteur, donc $a_1$ divise $n$. Écrire $n=a_1e$, avec $e$ un entier. Dans le cas numérique $1=1\cdot e$, donc $e=1$.
4. Substituer $n=a_1e$ à l’étape 2 donne $m_1a_1e=a_1c$. La division par $a_1$ donne $c=m_1e$.
5. Le trinôme avec son terme de premier degré scindé est alors écrit comme

$$
\begin{aligned}
ax^2+mx+nx+c&=d\,a_1x^2+d\,m_1x+a_1e\,x+m_1e\\[6pt]
&=dx(a_1x+m_1)+e(a_1x+m_1)\\[6pt]
&=(dx+e)(a_1x+m_1).
\end{aligned}
$$

Dans le cas numérique, les deux groupes sont $2x(x+3)$ et $1\cdot(x+3)$.
:::
::::

:::esempio{titolo="La paire qui donne le coefficient linéaire"}
Pour $2x^2+7x+3$, le produit $ac$ est $2\cdot3=6$ et la somme requise est $7$. Les paires d’entiers positifs avec le produit $6$ sont $1,6$ et $2,3$, avec des sommes $7$ et $5$. $7x$ est donc écrit comme $6x+x$, et $2x$ est sorti des deux premiers termes.

$$
\begin{aligned}
2x^2+7x+3&=2x^2+6x+x+3\\[6pt]
&=2x(x+3)+(x+3)\\[6pt]
&=(2x+1)(x+3).
\end{aligned}
$$

Dans le deuxième groupe, le facteur est $1$, car $x+3=1\cdot(x+3)$. Comme vérification, les termes croisés de $(2x+1)(x+3)$ sont $2x\cdot3=6x$ et $1\cdot x=x$, avec la somme $7x$.

Le facteur $x+3$ est nul à $x=-3$. Le facteur $2x+1$ est nul lorsque $2x=-1$, c’est-à-dire à $x=-\dfrac12$. Ce zéro est une fraction parce que le coefficient de $x$ dans le facteur est $2$. Le graphique correspond à l’axe $x$ à ces deux points.

::grafico{f="(2*x+1)*(x+3)" xmin=-4 xmax=1 ymin=-4 ymax=12 punti="-3,0,pieno;-0.5,0,pieno" titolo="Un zéro entier et un zéro fractionnaire du même trinôme"}
:::

:::esempio{titolo="Étape préalable lorsque le coefficient dominant est négatif"}
Dans $-4x^2+5x+6$, le coefficient de tête est négatif. Le facteur $-1$ est sorti, c’est-à-dire que le signe de chaque terme est changé et un signe moins est écrit devant : $-4x^2+5x+6=-(4x^2-5x-6)$. Dans le trinôme $4x^2-5x-6$, le produit du coefficient de tête et le terme constant est $4\cdot(-6)=-24$ et la somme requise est $-5$. Les numéros $-8$ et $3$ ont le produit $-24$ et la somme $-5$, donc $-5x=-8x+3x$.

$$
\begin{aligned}
-4x^2+5x+6&=-(4x^2-8x+3x-6)\\[6pt]
&=-\bigl(4x(x-2)+3(x-2)\bigr)\\[6pt]
&=-(4x+3)(x-2).
\end{aligned}
$$

Le signe moins sorti au début multiplie le produit entier, donc il reste dans le résultat. À $x=0$, le résultat est égal à $-(0+3)(0-2)=-3\cdot(-2)=6$, ce qui coïncide avec le terme constant du trinôme original. Le terme de degré le plus élevé dans le résultat est $-(4x\cdot x)=-4x^2$, avec le signe négatif du trinôme original.
:::

## Factorisation en plusieurs étapes

:::esempio{#completa titolo="Enlever le monôme et examiner le facteur restant"}
Le facteur *complètement* polynôme signifie qu’il ne peut être pris en compte que si aucun facteur n’est pris en compte. Dans $3x^3-3x$, le $3x$ monôme commun est d’abord sorti. Le facteur restant, $x^2-1$, a deux termes séparés par un signe moins, et le nombre $1$ est un carré, parce que $1=1^2$. C’est donc une différence de carrés avec les bases $x$ et $1$.

$$
\begin{aligned}
3x^3-3x&=3x(x^2-1)\\[6pt]
&=3x(x-1)(x+1).
\end{aligned}
$$

Le facteur $3x$ pris au premier pas reste écrit au deuxième pas, tandis que $x^2-1$ est pris en compte. Les trois zéros proviennent de trois facteurs différents : le facteur $3x$ est nul à $x=0$, le facteur $x-1$ à $x=1$ et le facteur $x+1$ à $x=-1$. Le graphique correspond à l’axe $x$ à ces trois points.

::grafico{f="3*x^3-3*x" xmin=-1.7 xmax=1.7 ymin=-10 ymax=10 punti="-1,0,pieno;0,0,pieno;1,0,pieno" titolo="Le facteur commun donne le zéro à l’origine"}
:::

:::osservazione
Dans $x^4-16$, le premier terme est le carré de $x^2$, parce que $(x^2)^2=x^4$ et le second est le carré de $4$. Après la première étape, le facteur $x^2-4$ est toujours une différence de carrés, avec les bases $x$ et $2$.

$$
\begin{aligned}
x^4-16&=(x^2-4)(x^2+4)\\[6pt]
&=(x-2)(x+2)(x^2+4).
\end{aligned}
$$

Le carré d’un nombre réel est supérieur ou égal à zéro, donc $x^2+4\ge4$ pour chaque $x$ réel. Un facteur linéaire avec des coefficients réels, comme $x-k$, est nul à $x=k$ et donnerait donc un zéro réel. Comme $x^2+4$ n’a pas de vrais zéros, il n’a pas non plus de facteurs linéaires avec des coefficients réels.

La même vérification s’applique à un trinôme avec un terme au premier degré après l’avoir écrit comme le carré d’un binôme plus un nombre. Cette opération s’appelle **compléter le carré**. Dans $x^2-8x+20$, le terme $-8x$ est le double produit de $x$ et $-4$, et $(x-4)^2=x^2-8x+16$. Comme $20=16+4$, nous avons $x^2-8x+20=(x-4)^2+4$. Le trinôme est donc toujours au moins $4$, donc il n’a pas de vrais zéros ni de facteurs linéaires avec des coefficients réels.

Le polynôme $x^4-5x^2+4$ contient également le carré de $x^2$. Le paramètre $u=x^2$ donne le trinôme $u^2-5u+4=(u-1)(u-4)$. Nous sommes revenus à $x$, nous avons $x^4-5x^2+4=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2)$.

Lorsqu’une factorisation se termine, elle dépend donc de l’ensemble dans lequel les coefficients sont recherchés et du degré des facteurs restants.
:::

## Zéros et signes des produits

::::teorema{#zeri titolo="Zéros d’un produit et facteurs répétés"}
Un *disparition* polynôme à un nombre quand il est nul là. Considérer un produit de polynômes avec des coefficients réels, évalués à des valeurs réelles de $x$. Par le **Biens à produit nul**, un zéro du produit est un zéro d’au moins un facteur, et chaque zéro d’un facteur est un zéro du produit. Les zéros de $(x+11)(x-1)$ sont donc $-11$ et $1$.

Un **intervalle** est une droite graduée, comme celle entre deux zéros. Le signe du produit sur un intervalle est obtenu à partir des signes de tous les facteurs par la **règle des signes** : le produit est négatif lorsque le nombre de facteurs négatifs est impair, et positif autrement.

Un facteur est *répété* lorsqu’il apparaît plus d’une fois, comme $x-1$ dans $(x-1)^2$. Un facteur élevé à un exposant pair est positif à la fois à gauche et à droite de son zéro, de sorte que zéro le produit garde son signe. Un zéro qui vient d’un facteur apparaissant une seule fois est appelé un **simple zéro**.

:::dimostrazione
Si un facteur est nul, le produit est nul, comme dans $3\cdot0=0$. Si tous les facteurs sont non nul, leur produit est également non nul.

Un facteur linéaire $x-k$ est négatif pour $x<k$ et positif pour $x>k$, donc il change de signe seulement à son propre zéro $k$. Entre deux zéros consécutifs du produit, chaque facteur linéaire conserve le même signe et, par la règle des signes, le produit aussi.

Un facteur élevé à un exposant est le produit d’un nombre pair de facteurs égaux, donc loin de son zéro, il est positif par la règle des signes.
:::
::::

:::esempio{titolo="Un zéro avec un changement de signe et un sans"}
Un zéro d’un polynôme est également appelé une **racine**. Pour $P(x)=(x-1)^2(x+2)$, les zéros sont $1$, du facteur $(x-1)^2$ et $-2$, du facteur $x+2$. Les deux zéros divisent la droite graduée en trois intervalles. Le tableau indique le signe des deux facteurs et du produit sur chaque intervalle.

| Intervalle | $(x-1)^2$ | $x+2$ | $P(x)$ |
|---|---:|---:|---:|
| $x<-2$ | $+$ | $-$ | $-$ |
| $-2<x<1$ | $+$ | $+$ | $+$ |
| $x>1$ | $+$ | $+$ | $+$ |

À gauche de $-2$ le facteur linéaire $x+2$ est négatif et à droite il est positif, donc le produit change de signe à $-2$. À gauche et à droite de $1$ les deux facteurs sont positifs, donc le produit reste positif. Dans le graphique, la courbe traverse donc l’axe $x$ à $-2$ et à $1$ touche l’axe et reste au-dessus.

::grafico{f="(x-1)^2*(x+2)" xmin=-3 xmax=2.4 ymin=-17 ymax=12 punti="-2,0,pieno;1,0,pieno" titolo="Le produit ne change de signe qu’en sa racine simple"}
:::

## PGCD et PPCM de monômes

::::teorema{#mcd-mcm titolo="Comparaison des coefficients et des exposants"}
Avec les nombres, le plus grand diviseur commun (PGCD) de $12$ et $18$ est $6$, le plus grand entier qui divise les deux. Le **le moins fréquent multiple (PPCM)** de $12$ et $18$ est $36$, le plus petit entier positif qui est un multiple des deux.

Les mêmes notions s’appliquent à deux monômes avec des coefficients entiers positifs.

- Le **PGCD des deux monômes** a le PGCD des coefficients comme son coefficient et, pour chaque lettre, le plus petit des deux exposants.
- Le **PPCM des deux monômes** a le PPCM des coefficients comme coefficient et, pour chaque lettre, le plus grand des deux exposants.

Une lettre absente d’un monôme est considérée comme ayant un exposant nul. Pour $4x$ et $6xz$, le PGCD est $2x$ et le PPCM est $12xz$.

:::dimostrazione
Un diviseur commun a un coefficient qui divise les deux coefficients et, pour chaque lettre, un exposant au plus égal aux deux exposants donnés. La DCG des coefficients et des plus petits exposants sont les valeurs les plus importantes qui satisfont à ces conditions.

Un multiple commun a plutôt un coefficient qui est un multiple des deux coefficients et, pour chaque lettre, un exposant au moins égal aux deux exposants donnés. Le PPCM des coefficients et les plus grands exposants sont les valeurs les plus faibles qui satisfont à ces conditions.
:::
::::

:::esempio{titolo="Pourquoi le minimum et le maximum sont utilisés"}
Considérer les $12x^3y^2$ et $18x^2y^4$. Dans un diviseur commun, la lettre $x$ apparaît au maximum à la seconde puissance, car le second monôme ne contient que $x^2$. Dans un multiple commun, la lettre $y$ apparaît au moins à la quatrième puissance, car le second monôme contient $y^4$. La comparaison complète donne

$$
\begin{aligned}
\operatorname{PGCD}(12x^3y^2,18x^2y^4)&=6x^2y^2,\\[4pt]
\operatorname{PPCM}(12x^3y^2,18x^2y^4)&=36x^3y^4.
\end{aligned}
$$

La division des deux monômes par le PGCD donne les quotients $2x$ et $3y^2$, parce que $12x^3y^2=6x^2y^2\cdot2x$ et $18x^2y^4=6x^2y^2\cdot3y^2$. Le PGCD trouvé est donc un facteur des deux monômes. Le PPCM est obtenu en multipliant le premier monôme par $3y^2$ ou le second par $2x$, parce que $12x^3y^2\cdot3y^2=36x^3y^4$ et $18x^2y^4\cdot2x=36x^3y^4$.

La même comparaison est utilisée pour choisir le dénominateur commun de deux expressions rationnelles, c’est-à-dire des fractions avec des polynômes en numérateur et en dénominateur.
:::

:::osservazione{titolo="Retrouver le PPCM à partir du produit et du PGCD"}
Un nombre primaire est un nombre entier supérieur à $1$ qui est divisible uniquement par $1$ et par lui-même. Le **facteurs principaux** d’un entier sont les nombres principaux qui le divisent, comme $2$ et $3$ dans $12=2^2\cdot3$ et $18=2\cdot3^2$. Pour chaque facteur principal des coefficients et pour chaque lettre, le petit exposant ajouté au plus grand donne la somme des deux exposants originaux. Dans le produit de deux puissances avec la même base, les exposants sont ajoutés. Ainsi, pour deux monômes $M$ et $N$ avec des coefficients entiers positifs,

$$
\operatorname{PGCD}(M,N)\cdot\operatorname{PPCM}(M,N)=MN.
$$

Cette identité donne au PPCM lorsque le produit et le PGCD sont connus. Si le produit est $60x^5y^3$ et le PGCD est $2x^2y$, les coefficients sont divisés et les exposants de chaque lettre sont soustraits :

$$
\operatorname{PPCM}(M,N)=\frac{60x^5y^3}{2x^2y}=30x^{5-2}y^{3-1}=30x^3y^2.
$$

L’identité se retrouve également lorsqu’une lettre n’apparaît que dans l’un des deux monômes. Dans ce cas, son plus petit exposant est zéro et le plus grand est l’exposant avec lequel la lettre apparaît, de sorte que la puissance entière va au PPCM.
:::

## Vérification d’une factorisation

:::osservazione{#controlli titolo="Contrôle de chaque coefficient"}
**Élargissement** un produit signifie effectuer les multiplications et ajouter les termes avec la même puissance de $x$. Une factorisation est correcte lorsque l’expansion du produit a les mêmes coefficients que le polynôme donné. Le coefficient de tête, les termes intermédiaires et les termes constants sont comparés. Par exemple,

$$
(2x-1)(x+4)=2x^2+8x-x-4=2x^2+7x-4.
$$

Le coefficient de tête est $2$, le terme linéaire est $8x-x=7x$ et le terme constant est $-4$. Le produit $(2x-1)(x+4)$ est donc une factorisation de $2x^2+7x-4$.
:::

:::attenzione
Substituer un nombre pour $x$ est une vérification partielle. Si les deux expressions donnent des valeurs différentes, la factorisation contient une erreur. Si elles donnent la même valeur pour un ou deux nombres, l’expansion doit encore être comparée.

Les expressions $x^2-1$ et $x-1$ sont toutes deux égales à $-1$ à $x=0$ et toutes deux égales à zéro à $x=1$. À $x=2$, ils sont égaux à $3$ et $1$. Les deux premiers contrôles n’ont donc pas permis de conclure que les expressions sont égales pour chaque $x$. Dans le graphique, les deux courbes partagent les points au-dessus de $x=0$ et $x=1$ et ont des hauteurs différentes au-dessus de $x=2$.

::grafico{f="x^2-1;x-1" xmin=-1.5 xmax=3 ymin=-3 ymax=8 punti="0,-1,pieno;1,0,pieno;2,3,pieno;2,1,pieno" titolo="Deux points partagés et des valeurs distinctes à x = 2"}
:::
