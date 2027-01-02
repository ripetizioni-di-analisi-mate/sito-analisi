---
titolo: "Nombres, opérations et fractions"
sommario: "Ensembles de nombres, comparaison, calcul avec des nombres relatifs et règles de divisibilité. Différentes écritures d’un nombre rationnel."
---

## Entiers naturels, entiers relatifs et nombres rationnels<span id="nombres-naturels-entiers-et-nombres-rationnels"></span>

:::definizione{#insiemi-numerici titolo="Nombres et représentations équivalentes"}
Un ensemble est un groupe d’objets, dans ce chapitre des numéros, collectés sous un seul nom.

- Les **nombres naturels** sont les nombres utilisés pour le comptage, à savoir $0,1,2,3,\ldots$, où les trois points indiquent que la liste continue sans fin. Leur ensemble est indiqué par $\mathbb N$. Dans ce cours, zéro appartient à $\mathbb N$.
- Les **entiers** sont les nombres naturels et leurs contraires. Le contraire d’un nombre est le même nombre avec son signe changé, par exemple le contraire de $2$ est $-2$. Leur ensemble est $\mathbb Z=\{\ldots,-2,-1,0,1,2,\ldots\}$, où les accessoires contiennent la liste des numéros de l’ensemble.
- Les **nombres rationnels** sont les nombres qui peuvent être écrits en fraction $\dfrac ab$, avec des entiers $a$ et $b$ et $b$ différents de zéro. Le nombre en haut, $a$, est le numérateur et le nombre en dessous, $b$, est le dénominateur. La fraction représente le résultat de la division $a:b$, par exemple $\dfrac32=3:2$. Leur ensemble est $\mathbb Q$.

Dans les symboles, les conditions sur $a$ et $b$ sont $a,b\in\mathbb Z$ et $b\ne0$, où $\in$ est lu « appartient à » et $\ne$ est lu « est différent de ». Le dénominateur est toujours choisi comme positif, c’est-à-dire $b>0$, puisque le changement des signes du numérateur et du dénominateur laisse le résultat de la division inchangé. Par exemple, $\dfrac{3}{-4}=\dfrac{-3}{4}=-\dfrac34$.

Chaque entier $a$ est aussi un nombre rationnel, car il peut être écrit sous la forme de $\dfrac a1$, par exemple $5=\dfrac51$. Dans les symboles, $\mathbb N\subsetneq\mathbb Z\subsetneq\mathbb Q$, où $\subsetneq$ est lu « est contenu, sans être égal à » et indique que le second ensemble a tous les nombres du premier et des autres aussi. Une telle inclusion est appelée stricte. La première est stricte parce que $-1$ est un entier et se trouve à gauche de zéro, où il n’y a pas de nombres naturels. La seconde est stricte car $\dfrac12$ est rationnel et se situe entre $0$ et $1$, qui sont deux entiers consécutifs, c’est-à-dire l’un immédiatement après l’autre.
:::

:::osservazione{titolo="Quand une opération reste dans le même ensemble"}
Avec les seuls nombres naturels, la soustraction $5-8$ n’a pas de résultat, car le nombre à enlever, $8$, est plus grand que le nombre de départ, $5$. Dans les entiers le résultat existe et est égal à $5-8=-3$.

Dans une division $a:b$, le nombre $a$ est le **dividende**, le nombre $b$ est le **diviseur**, et le résultat est le **quotient**. Dans les entiers, le quotient n’est un entier que dans certains cas. Par exemple, $6:3=2$ est un entier. Le quotient $7:3=\dfrac73$ n’est pas un entier, car $2\cdot3=6$ et $3\cdot3=9$, donc il se situe entre $2$ et $3$.

Dans $\mathbb Q$, c’est-à-dire parmi les nombres rationnels, la somme, la différence et le produit de deux nombres sont à nouveau des nombres rationnels. Il en va de même pour le quotient lorsque le diviseur est différent de zéro. Pour vérifier qu’un résultat est rationnel, il suffit de l’écrire en fraction avec un numérateur entier et un dénominateur entier.
:::

:::esempio{titolo="Placer les fractions entre les entiers consécutifs"}
La **droite de numéro** est une droite sur laquelle chaque nombre a son propre point. Zéro est le point de départ, les nombres positifs se trouvent à sa droite et les nombres négatifs à sa gauche. Le tronçon entre deux entiers consécutifs est l’**unité**.

Pour placer $-\dfrac32$, chaque unité est divisée en deux parties égales, parce que le dénominateur est $2$, et le déplacement de zéro est trois demi-unités à gauche. Deux demi-unités mènent exactement à $-1$ et la troisième mène au point $P$, à mi-chemin entre $-2$ et $-1$. À droite de zéro, une demi-unité mène au point $Q$, qui représente $\dfrac12$.

Il n’y a pas d’entier strictement entre $0$ et $1$, c’est-à-dire entre les deux nombres sans être égal à l’un d’eux. Il existe cependant d’autres nombres rationnels, par exemple $\dfrac13$ et $\dfrac23$.

::grafico{xmin=-2.65 xmax=2.55 ymin=-0.62 ymax=0.67 uguale=1 assi=0 vettori="-2.43,0,2.28,0" linee="-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08" punti="-1.5,0,pieno,P;0.5,0,pieno,Q" etichette="-2.11,-0.27,−2;-1.11,-0.27,−1;-0.05,-0.27,0;0.97,-0.27,1;1.97,-0.27,2;2.35,0.09,x" titolo="P représente trois moitiés négatives et Q représente la moitié"}
:::

## Ordre, valeur absolue et distance

:::definizione{#retta titolo="Ordre et distance sur la droite graduée"}
Le nombre qui correspond à un point sur la droite graduée est le **coordonnée** du point. Le point avec la coordonnée $0$ est l’origine. De deux points, celui qui se trouve plus loin à droite a la plus grande coordination. Le symbole $<$ est lu « est inférieur » et le symbole $>$ est lu « est supérieur ». Le point $-5$ se trouve à gauche du point $-2$, donc $-5<-2$, bien que $-5$ soit plus loin de l’origine.

La **valeur absolue** d’un nombre $a$, aussi appelé sa norme, est écrit $|a|$ et est la distance de son point de l’origine. Une distance est une longueur, donc elle est positive ou nulle. Par exemple, $|4|=4$. Avec des lettres, la règle est :

$$
|a|=\begin{cases}a&\text{si }a\ge0\\-a&\text{si }a<0.\end{cases}
$$

Le symbole $\ge$ est libellé comme suit : «est supérieur ou égal à». Dans le second cas, $a$ est négatif, donc son opposé $-a$ est positif, comme dans $|-4|=-(-4)=4$.

Les points avec les coordonnées $-4$ et $4$ sont également loin de zéro et représentent des nombres opposés. Dans la figure, les deux flèches commencent à zéro et se terminent à $-4$ et à $4$.

::grafico{xmin=-5.45 xmax=5.45 ymin=-0.82 ymax=1.15 uguale=1 assi=0 vettori="-5.17,0,5.06,0;0,0.51,-4,0.51;0,0.51,4,0.51" punti="-4,0,pieno;0,0,pieno;4,0,pieno" segmenti="-4,0.05,-4,0.53;0,0.05,0,0.53;4,0.05,4,0.53" etichette="-4.18,-0.38,−4;-0.07,-0.38,0;3.91,-0.38,4;-2.13,0.78,4;1.88,0.78,4;5.13,0.12,x" titolo="Les points à −4 et 4 sont à la fois 4 unités à partir de zéro"}
:::

::::teorema{titolo="Formule donnant l’abscisse du milieu"}
La **Moyenne** entre deux points sur la droite est le point qui est à la même distance des deux.

Soient $a$ et $b$ soient les coordonnées des deux points, appelés paramètres, avec $a\le b$. Le symbole $\le$ est libellé comme suit : «est inférieur ou égal à». Le point médian a la coordination $m=\dfrac{a+b}{2}$, qui est la **moyenne arithmétique** des deux paramètres, c’est-à-dire leur somme divisée par deux. La distance du point médian par rapport à chaque paramètre est de la moitié de $b-a$.

La distance entre $a$ et $b$ est écrite $|b-a|$, car cette expression est inchangée lorsque les paramètres sont échangés. Par exemple, $|5-2|=|3|=3$ et $|2-5|=|-3|=3$.
:::dimostrazione
Le point requis est obtenu en commençant à $a$ et en se déplaçant vers $b$ de la moitié de la distance $b-a$. Sa coordination est

$$
m=a+\frac{b-a}{2}=\frac{2a}{2}+\frac{b-a}{2}=\frac{2a+b-a}{2}=\frac{a+b}{2}.
$$

Dans la deuxième étape, le nombre $a$ est écrit sous la forme de $\dfrac{2a}{2}$, de sorte que les deux fractions ont le même dénominateur et que les numérateurs sont ajoutés.

La distance du point de $a$ est $m-a=\dfrac{b-a}{2}$. La distance de $b$ est $b-m=(b-a)-\dfrac{b-a}{2}=\dfrac{b-a}{2}$. Les deux distances sont égales, de sorte que le point avec la coordonnée $m$ est le point médian. Si $a=b$, la formule donne $m=\dfrac{a+a}{2}=a$ et les deux distances sont nulles.
:::
::::

:::esempio{titolo="Distances égales à différentes coordonnées"}
Les points $A$ et $B$ ont les coordonnées $-3$ et $5$. Leur distance est de $5-(-3)=5+3=8$. La moitié de la distance est $4$, donc le point médian $M$ se trouve à quatre unités à droite de $A$ et a coordonné $m=-3+4=1$. Le point médian se trouve à droite de zéro car le point final droit $5$ est plus éloigné de l’origine que le point final gauche $-3$.

Les points à la distance $d>0$ d’un point avec la coordonnée $m$, appelée centre, ont les coordonnées $m-d$ et $m+d$.

::grafico{xmin=-5 xmax=7 ymin=-1 ymax=1 uguale=1 assi=0 vettori="-4.6,0,6.5,0" punti="-3,0,pieno,A;1,0,pieno,M;5,0,pieno,B" linee="0,-0.08 0,0.08" segmenti="-3,0.09,-3,0.45;-3,0.45,1,0.45;1,0.09,1,0.45;1,0.45,5,0.45;5,0.09,5,0.45" etichette="-3.12,-0.28,−3;-0.11,-0.28,0;0.89,-0.28,1;4.89,-0.28,5;-1.05,0.59,4;2.95,0.59,4;6.63,0.08,x" titolo="Le point médian M divise la distance entre A et B en deux longueurs de 4 unités"}
:::

:::esempio{titolo="Comparaison de deux fractions négatives"}
Lorsque deux fractions ont le même dénominateur positif, la plus petite est celle avec le numérateur plus petit. Pour comparer $-\dfrac56$ et $-\dfrac79$, le dénominateur positif commun $18$ est choisi, qui est un multiple de $6$ et de $9$.

$$
-\frac56=-\frac{5\cdot3}{6\cdot3}=-\frac{15}{18},\qquad
-\frac79=-\frac{7\cdot2}{9\cdot2}=-\frac{14}{18}.
$$

Les numérateurs sont $-15$ et $-14$. Comme $-15<-14$, la première fraction est plus petite, c’est-à-dire $-\dfrac56<-\dfrac79$.

La même conclusion suit en comparant les distances de zéro, $\dfrac{15}{18}$ et $\dfrac{14}{18}$, en raison de deux nombres négatifs, la plus petite est la plus éloignée de zéro. Dans la figure, $P$ représente $-\dfrac56$ et $Q$ représente $-\dfrac79$.

::grafico{xmin=-0.908 xmax=-0.697 ymin=-0.067 ymax=0.084 uguale=1 assi=0 vettori="-0.894,0,-0.712,0" punti="-0.833333333,0,pieno,P;-0.777777778,0,pieno,Q" etichette="-0.844,-0.035,−5⁄6;-0.787,-0.035,−7⁄9;-0.71,0.018,x" titolo="Cinq sixièmes négatifs se trouvent à gauche de sept neuvièmes négatifs"}

La **réciproque** d’un nombre $a$ différent de zéro est le nombre qui donne $1$ lorsqu’il est multiplié par $a$, à savoir $\dfrac1a$. Parmi deux nombres positifs, le plus petit a la plus grande réciproque, c’est-à-dire, pour $0<a<b$, les réciproques satisfont $\dfrac1a>\dfrac1b$. En fait, leur différence est

$$
\frac1a-\frac1b=\frac{b}{ab}-\frac{a}{ab}=\frac{b-a}{ab}>0,
$$

parce que le numérateur $b-a$ et le dénominateur $ab$ sont positifs. La notation $ab$ représente le produit $a\cdot b$. Cette comparaison donne un moyen direct de commander des fractions positives avec le même numérateur. Par exemple, $\dfrac37>\dfrac38$ parce que $7<8$.
:::

## Signes, regroupements et ordre des opérations

:::definizione{#operazioni titolo="Addition, soustraction et priorités opératoires"}
Les nombres ajoutés sont appelés addends et ceux multipliés sont appelés facteurs. Sur la droite graduée, ajouter un nombre positif correspond à un déplacement vers la droite. Un addende négatif correspond à un déplacement à gauche.

La **différence** entre $a$ et $b$ est le nombre qui, lorsqu’il est ajouté à $b$, donne $a$. La soustraction de $b$ équivaut à ajouter son contraire, c’est-à-dire $a-b=a+(-b)$. En effet $(a+(-b))+b=a$. Par exemple, $5-(-3)=5+3=8$.

Une expression est une pièce d’écriture qui contient plusieurs opérations. Les supports forment un **Groupe**, c’est-à-dire qu’ils marquent une partie de l’expression à calculer ensemble et d’abord. Au sein d’un regroupement, puis dans l’ensemble de l’expression, les calculs suivent cet ordre.

1. Puissances. Une **puissance** est un produit de facteurs égaux, par exemple $2^3=2\cdot2\cdot2=8$. Le nombre écrit en haut, $3$, est l’exposant et compte les facteurs.
2. Multiplications et divisions, de gauche à droite.
3. Additions et soustractions, de gauche à droite.

Par exemple, $20-2\cdot3^2=20-2\cdot9=20-18=2$. Le point $\cdot$ représente la multiplication et le côlon $:$ représente la division.
:::

:::definizione{#proprieta-operazioni titolo="Commutativité, associativité et distributivité"}
Trois propriétés changent la forme d’un calcul et laissent le résultat de la même façon.

- Biens **Commerçant**. L’échange des addenda d’une somme ou des facteurs d’un produit laisse le résultat inchangé. Par exemple, $3+5=5+3$ et $3\cdot5=5\cdot3$. Avec des lettres, $a+b=b+a$ et $ab=ba$.
- Biens **Associés**. En somme de trois additifs, ou en produit de trois facteurs, le résultat est le même que la paire de termes voisins qui est calculée en premier. Par exemple, $(2+3)+4=2+(3+4)=9$. Avec des lettres, $(a+b)+c=a+(b+c)$ et $(ab)c=a(bc)$.
- Biens **Distribution**. Multiplier un nombre par une somme équivaut au multiplier par chaque addende et à ajouter les deux produits. Par exemple, $2\cdot(3+4)=2\cdot3+2\cdot4=14$. Avec des lettres, $a(b+c)=ab+ac$. La même égalité, lue de droite à gauche, est utilisée pour tenir compte d’un facteur commun, comme dans $6+8=2\cdot3+2\cdot4=2\cdot(3+4)$.

La soustraction ne permet pas les mêmes swaps ou groupements. Par exemple, $(9-5)-2=4-2=2$, alors que $9-(5-2)=9-3=6$. Pour calculer une différence en utilisant les propriétés d’addition, chaque soustraction est d’abord écrite comme l’ajout du contraire. Par exemple, $9-5-2=(9+(-5))+(-2)$ et, par la propriété associative, $9+((-5)+(-2))=9+(-7)=2$. Avec des lettres, cela prend $(a+(-b))+(-c)$ à $a+((-b)+(-c))$.
:::

:::esempio{titolo="Deux mouvements successifs"}
Le point de départ est $-5$ ; puis $8$ est ajouté et $2$ est soustrait. Dans la figure, la première flèche est longue d’unités $8$ et va de $-5$ à droite. Atteindre zéro prend les unités $5$ et $8-5=3$ sont laissés, donc le premier mouvement va trois unités au-delà de zéro et atteint $3$. La deuxième flèche, les unités $2$ long à gauche, mène de $3$ à $1$. Comme formule, $-5+8-2=3-2=1$.

En ajoutant les deux mouvements en premier, le changement global est $8-2=6$, et donc $-5+6=1$.

::grafico{xmin=-6.5 xmax=4.5 ymin=-0.65 ymax=1.55 uguale=1 assi=0 vettori="-6.1,0,4.18,0;-5,0.54,3,0.54;3,1.13,1,1.13" punti="-5,0,pieno;1,0,pieno;3,0,pieno" segmenti="-5,0.05,-5,0.56;1,0.05,1,1.13;3,0.05,3,1.13" etichette="-5.17,-0.29,−5;0.92,-0.29,1;2.93,-0.29,3;-1.24,0.77,+8;1.84,1.35,−2;4.24,0.09,x" titolo="Addition de nombres relatifs sur la droite graduée"}
:::

::::teorema{titolo="Signes des produits et des quotients"}
Deux nombres différents de zéro **avoir le même signe** si les deux sont positifs ou les deux sont négatifs, et **ont des signes opposés** autrement.

Le produit de deux facteurs différents de zéro est positif si les facteurs ont le même signe et négatif s’ils ont des signes opposés. La même règle vaut pour un quotient, lorsque le dividende et le diviseur sont tous deux différents de zéro.

Par exemple, $(-3)\cdot(-4)=12$, $3\cdot(-4)=-12$ et $(-12):4=-3$.
:::dimostrazione
Soient $a$ et $b$ soient deux nombres positifs. La somme d’un nombre et son contraire est zéro, donc $b+(-b)=0$. Ce chiffre est multiplié par $a$ et la propriété distributive est appliquée.

$$
ab+a(-b)=a\cdot(b+(-b))=a\cdot0=0.
$$

Les nombres $ab$ et $a(-b)$ ont la somme zéro, donc $a(-b)$ est le contraire de $ab$, c’est-à-dire $a(-b)=-ab$. Puisque $ab$ est positif, le produit $a(-b)$ est négatif. De même, $(-a)b=-ab$.

Pour le produit de deux nombres négatifs, la distribution est appliquée à nouveau à $(-a)(b+(-b))$. Cela donne $(-a)b+(-a)(-b)=(-a)\cdot0=0$. Le produit $(-a)(-b)$ est donc le contraire de $(-a)b=-ab$, c’est-à-dire $(-a)(-b)=ab$, ce qui est positif.

Le signe du quotient découle du signe du produit, puisque $a:b$ est le nombre qui doit donner $a$ lorsqu’il est multiplié par $b$.
:::
::::

:::attenzione{titolo="Division par zéro et priorité égale"}
Pour $b\ne0$, nous avons $0:b=0$. Par exemple, $0:5=0$ parce que $0\cdot5=0$.

Le quotient $a:0$ n’est toujours pas défini.

- Lorsque $a\ne0$, par exemple dans $7:0$, aucun nombre ne donne $7$ lorsqu’il est multiplié par zéro, car chaque nombre multiplié par zéro donne zéro.
- Lorsque $a=0$, c’est-à-dire en $0:0$, chaque nombre donne zéro lorsqu’il est multiplié par zéro. Le quotient ne serait pas unique, c’est-à-dire qu’il ne serait pas un seul chiffre.

Dans la chaîne $24:6\cdot2$, division et multiplication ont la même priorité, donc le calcul va de la gauche et est $(24:6)\cdot2=4\cdot2=8$. Si $6\cdot2$ est censé être le diviseur, l’expression est $24:(6\cdot2)$ et le résultat est $24:12=2$. Les deux groupes précisent des calculs différents.
:::

:::esempio{titolo="Distribuer un signe négatif sur une somme"}
Considérer $14-(9-2(4-7))$. Le calcul commence par le groupe le plus interne, qui est $4-7$.

$$
\begin{aligned}
4-7&=-3\\[6pt]
2(4-7)&=2\cdot(-3)=-6\\[6pt]
9-2(4-7)&=9-(-6)=9+6=15\\[6pt]
14-(9-2(4-7))&=14-15=-1.
\end{aligned}
$$

La distribution du signe négatif sur le groupe soustrayant donne la même valeur. La soustraction de $9-2(4-7)$ équivaut à la multiplier par $-1$ et à l’ajouter. Par la propriété distributive, le facteur $-1$ change le signe de chaque terme, donc $-(9-2(4-7))=-9+2(4-7)$. L’expression devient

$$
14-9+2(4-7)=5+2\cdot(-3)=5-6=-1.
$$
:::

## Divisibilité et multiples communs

:::definizione{#divisibilita titolo="Diviseurs, plus grand commun diviseur et plus petit commun multiple"}
Dans ce bloc, les nombres sont des nombres entiers positifs. Le nombre $d$ est un **diviseur** de $a$ lorsque $a=dq$ pour un entier $q$, c’est-à-dire lorsque $a:d$ est un entier. Nous disons aussi que $a$ est un multiple de $d$. Par exemple, $4$ est un diviseur de $12$ parce que $12=4\cdot3$.

- Le **plus grand diviseur commun** $\gcd(a,b)$, abrégé en PGCD, est le plus grand des diviseurs communs positifs.
- Le **moins fréquent multiple** $\operatorname{PPCM}(a,b)$, abrégé en PPCM, est le plus petit des multiples communs strictement positifs.

Pour $8$ et $12$, les diviseurs communs sont $1,2,4$, donc $\gcd(8,12)=4$. Les multiples de $8$ sont $8,16,24,\ldots$ et ceux de $12$ sont $12,24,\ldots$, donc $\operatorname{PPCM}(8,12)=24$.

Si le plus grand diviseur commun est $1$, les deux nombres sont coprime, ou relativement prime. Par exemple, $9$ et $10$ sont coprimes, parce que les diviseurs de $9$ sont $1,3,9$ et ceux de $10$ sont $1,2,5,10$. Ils sont coprimes même si chacun a des diviseurs appropriés, c’est-à-dire des diviseurs différents de $1$ et du nombre lui-même.

Un nombre primaire est un nombre entier supérieur à $1$ dont les seuls diviseurs sont $1$ et lui-même, comme $2,3,5,7,11$. Chaque entier supérieur à $1$ peut être écrit comme produit de nombres premiers, et cette façon d’écrire est sa factorisation principale. Pour $72$, le nombre est divisé par le plus petit premier tant que la division donne un entier, puis par le premier suivant.

$$
72=2\cdot36=2\cdot2\cdot18=2\cdot2\cdot2\cdot9=2\cdot2\cdot2\cdot3\cdot3=2^3\cdot3^2.
$$

De la même façon, $120=2^3\cdot3\cdot5$. Les données de la CGM et de la CML sont tirées des factorisations.

- Un diviseur commun prend chaque prime seulement jusqu’à l’exposant plus petit, parce qu’il doit diviser les deux nombres. Le PGCD est donc le produit des facteurs premiers communs, chacun élevé au plus petit des deux exposants.
- Un multiple commun contient chaque prime au moins à l’exposant plus grand, parce qu’il doit être divisible par les deux nombres. Le PPCM est donc le produit de toutes les premières qui se produisent avec l’exposant plus grand.

Pour $72$ et $120$ ceci donne

$$
\gcd(72,120)=2^3\cdot3=24,\qquad
\operatorname{PPCM}(72,120)=2^3\cdot3^2\cdot5=360.
$$

Les quotients $72:24=3$ et $120:24=5$ sont coprimes, car la division par le PGCD supprime tout le facteur commun.
:::

::::teorema{titolo="L’algorithme d’Euclide"}
Une **algorithme** est une procédure qui consiste en étapes répétées jusqu’à ce que le résultat soit atteint. L’algorithme euclidien trouve le PGCD à travers une série de divisions, sans factorisation de premier ordre.

La **division avec le reste** de $a$ par $b$ trouve le quotient $q$, c’est-à-dire combien de fois $b$ entre dans $a$, et le **restant** $r$, c’est-à-dire combien il reste. Comme formule, $a=bq+r$ avec $0\le r<b$. Par exemple, $17=5\cdot3+2$.

Pour deux entiers positifs $a$ et $b$, avec $a=bq+r$ leur division avec le reste, nous avons

$$
\gcd(a,b)=\begin{cases}\gcd(b,r)&\text{si }r>0\\ b&\text{si }r=0.\end{cases}
$$

La division est donc répétée, à chaque fois entre le diviseur et le reste de l’étape précédente, jusqu’à ce que le reste soit nul.
:::dimostrazione
Si un nombre $d$ divise deux nombres $dh$ et $dk$, alors il divise également leur somme et leur différence, parce que par la propriété distributive $dh+dk=d(h+k)$ et $dh-dk=d(h-k)$. De plus, si $d$ divise $b$, il divise également son multiple $bq$.

Soit $d$ un diviseur de $a$ et $b$. Ensuite, $d$ divise $bq$ et divise donc également la différence $a-bq=r$. Inversement, laissez $d$ être un diviseur de $b$ et $r$. Ensuite, $d$ divise $bq$ et divise donc également la somme $bq+r=a$. Ainsi, les deux paires ont les mêmes diviseurs communs.

Si $r=0$, alors $a=bq$ et donc $b$ divise $a$. Comme aucun diviseur de $b$ n’est supérieur à $b$, le plus grand diviseur commun est $b$.

Dans chaque division, le reste est inférieur au diviseur, et le diviseur est le reste de l’étape précédente. Avec une division répétée, les restes positifs diminuent à chaque étape, de sorte qu’un reste doit à partir d’un certain rang être zéro. Le dernier diviseur utilisé est le plus grand diviseur commun.
:::
::::

:::esempio{titolo="Calculer le PGCD à partir des restes"}
Pour les divisions $132$ et $84$, les divisions restantes sont calculées. Dans chaque rangée, le diviseur et le reste deviennent le dividende et le diviseur de la rangée suivante.

$$
\begin{aligned}
132&=84\cdot1+48\\
84&=48\cdot1+36\\
48&=36\cdot1+12\\
36&=12\cdot3+0.
\end{aligned}
$$

La dernière division a le reste zéro, donc le plus grand diviseur commun est le dernier diviseur utilisé et égal $12$. Les nombres $132:12=11$ et $84:12=7$, obtenus en divisant la paire originale par $12$, n’ont que $1$ comme un diviseur commun.
:::

:::esempio{titolo="Trouver un moment commun"}
Deux signaux, A et B, commencent ensemble à l’heure $0$ et répètent toutes les $8$ et toutes les $12$ secondes. La question est la première fois, après le début, où ils répètent ensemble.

Les premiers temps positifs du signal A sont $8$, $16$ et $24$, multiples de $8$. Les signaux B sont $12$ et $24$, multiples de $12$. Les deux signaux coïncident à un moment commun aux deux séquences, c’est-à-dire à un multiple commun de $8$ et $12$, et le premier est $\operatorname{PPCM}(8,12)=24$. Les signaux se retrouvent donc ensemble après $24\,\mathrm{s}$, où $\mathrm{s}$ est le symbole de la seconde.

La **période** d’un signal est le temps entre une répétition et la suivante, et le temps $24\,\mathrm{s}$ correspond aux périodes $24:8=3$ du signal A et $24:12=2$ du signal B. Dans la figure, la rangée supérieure montre les heures de A et la rangée inférieure indique celles de B.

::grafico{xmin=-2 xmax=27 ymin=-1.2 ymax=3.2 assi=0 vettori="-1,0,25.9,0" linee="0,2 24,2;0,1 24,1" punti="0,2,pieno;8,2,pieno;16,2,pieno;24,2,pieno;0,1,pieno;12,1,pieno;24,1,pieno" segmenti="24,0.05,24,2.13" etichette="-1,2.56,A;-1,1.47,B;0,-0.67,0;7.65,-0.67,8;11.5,-0.67,12;15.55,-0.67,16;23.5,-0.67,24;26,0.25,t" titolo="Les deux signaux se produisent ensuite ensemble à 24 secondes"}
:::

## Fractions équivalentes et opérations<span id="fractions-et-opérations-équivalentes"></span>

::::teorema{#frazioni titolo="Équivalence et comparaison des fractions"}
Deux fractions sont **équivalent** quand elles représentent le même nombre. Le fait de multiplier le numérateur et le dénominateur par le même nombre différent de zéro donne une fraction équivalente, par exemple $\dfrac23=\dfrac{2\cdot2}{3\cdot2}=\dfrac46$. L’étape inverse, divisée par un diviseur commun, est appelée simplification de la fraction.

Pour $a,b,c,d\in\mathbb Z$ avec $b\ne0$ et $d\ne0$, nous avons $\dfrac ab=\dfrac cd$ *si et seulement si* $ad=bc$. L’expression « si et seulement si » indique que les deux égalités sont à la fois vraies ou fausses. Les produits $ad$ et $bc$ sont appelés **produits transversaux**. Pour $\dfrac23$ et $\dfrac46$, ils sont $2\cdot6=12$ et $3\cdot4=12$.

Si, en outre, les deux dénominateurs sont positifs, l’ordre des fractions est le même que celui des $ad$ et $bc$. Pour $\dfrac23$ et $\dfrac34$, les produits sont $2\cdot4=8$ et $3\cdot3=9$. Comme $8<9$, il s’ensuit que $\dfrac23<\dfrac34$.
:::dimostrazione
Les deux **côtés** d’une égalité sont les expressions à gauche et à droite du signe égal. Les deux côtés de $\dfrac ab=\dfrac cd$ sont multipliés par $bd$, ce qui est différent de zéro parce que $b$ et $d$ sont. Sur la gauche, $b$ annule et $ad$ reste, sur la droite, $d$ annule et $bc$ reste. Cela convertit l’égalité entre les fractions en l’égalité entre les produits $ad=bc$. Inversement, la division des deux côtés de $ad=bc$ par $bd$ récupère l’équation originale.

La comparaison utilise une propriété d’inégalités. Multiplier les deux côtés par un nombre positif préserve la direction. Lorsque $b>0$ et $d>0$, le facteur $bd$ est également positif, donc le multiplier par $bd$ préserve la direction. $\dfrac ab<\dfrac cd$ est donc équivalent à $ad<bc$.
:::
::::

:::esempio{titolo="Réduction des fractions et choix d’un dénominateur commun"}
La réduction d’une fraction **aux termes les plus bas** signifie la division du numérateur et du dénominateur par leur plus grand diviseur commun. Pour $\dfrac{18}{24}$, le plus grand diviseur commun de $18$ et $24$ est $6$, donc

$$
\frac{18}{24}=\frac{18:6}{24:6}=\frac34.
$$

Le numérateur et le dénominateur sont maintenant coprimés.

Pour ajouter $\dfrac23$ et $\dfrac14$, on choisit une division de l’unité en parties qui fonctionne pour les deux additifs, c’est-à-dire une division de l’unité en parties égales qui mesurent les tiers et les quatrièmes. Les douzièmes fonctionnent parce que $12$ est un multiple de $3$ et de $4$.

$$
\frac23=\frac{2\cdot4}{3\cdot4}=\frac8{12},\qquad
\frac14=\frac{1\cdot3}{4\cdot3}=\frac3{12}.
$$

Les deux tiers occupent huit douzièmes et un quart trois. Avec le même dénominateur, les numérateurs sont ajoutés.

$$
\frac23+\frac14=\frac8{12}+\frac3{12}=\frac{11}{12}.
$$

Dans la figure, l’unité est divisée en parties $12$ et les deux quantités sont placées côte à côte. La dernière partie est vide car il faudrait en atteindre un douzième de plus.

::grafico{xmin=-0.8 xmax=12.8 ymin=-0.65 ymax=2.25 assi=0 poligoni="0,0.68 8,0.68 8,1.45 0,1.45;8,0.68 11,0.68 11,1.45 8,1.45" linee="0,0.68 12,0.68 12,1.45 0,1.45 0,0.68;1,0.68 1,1.45;2,0.68 2,1.45;3,0.68 3,1.45;4,0.68 4,1.45;5,0.68 5,1.45;6,0.68 6,1.45;7,0.68 7,1.45;8,0.68 8,1.45;9,0.68 9,1.45;10,0.68 10,1.45;11,0.68 11,1.45" etichette="3.31,1.84,8 parties;8.71,1.84,3 parties;0,-0.05,0;11.79,-0.05,1" titolo="Huit douzièmes et trois douzièmes ajoutés dans la même unité"}
:::

::::teorema{titolo="Multiplication et division des fractions"}
Le produit de deux fractions a le produit des numérateurs comme son numérateur et le produit des dénominateurs comme son dénominateur. Par exemple, $\dfrac23\cdot\dfrac45=\dfrac{2\cdot4}{3\cdot5}=\dfrac8{15}$.

La réciprocité d’une fraction différente de zéro est obtenue par échange du numérateur et du dénominateur. La réciproque de $\dfrac45$ est $\dfrac54$, car $\dfrac45\cdot\dfrac54=\dfrac{20}{20}=1$. La division par une fraction équivaut à la multiplication par sa réciproque. Par exemple, $\dfrac23:\dfrac45=\dfrac23\cdot\dfrac54=\dfrac{10}{12}=\dfrac56$.

Avec les lettres, que $\dfrac ab$ et $\dfrac cd$ soient des nombres rationnels avec $b\ne0$ et $d\ne0$. Leur produit est $\dfrac{ac}{bd}$. Si $c\ne0$, leur quotient est $\dfrac ab\cdot\dfrac dc$. Le nombre $\dfrac dc$ est la réciproque du diviseur.
:::dimostrazione
La fraction $\dfrac ab$ est le produit de $a$ et $\dfrac1b$, qui est la réciproque de $b$. Donc $\dfrac ab\cdot\dfrac cd=a\cdot\dfrac1b\cdot c\cdot\dfrac1d$. Pour calculer le produit, les numérateurs et les réciproques des dénominateurs sont regroupés séparément, puisque la multiplication est associative et commutative. Cela donne $(ac)\cdot\left(\dfrac1b\cdot\dfrac1d\right)$. Le nombre $\dfrac1b\cdot\dfrac1d$ est la réciproque de $bd$, car le multiplier par $bd$ donne $1$. Cela donne le produit des numérateurs divisé par le produit des dénominateurs, $\dfrac{ac}{bd}$.

Pour la division, le but est un nombre rationnel $q$ qui satisfait $q\cdot\dfrac cd=\dfrac ab$, c’est-à-dire le nombre qui donne le dividende lorsqu’il est multiplié par le diviseur. Comme $\dfrac cd\cdot\dfrac dc=1$, multiplier les deux côtés par $\dfrac dc$ laisse $q$ sur la gauche et donne $q=\dfrac ab\cdot\dfrac dc$. Multiplier le résultat par le diviseur confirme qu’il rend le dividende, parce que $\dfrac ab\cdot\dfrac dc\cdot\dfrac cd=\dfrac ab\cdot1=\dfrac ab$.
:::
::::

:::esempio{titolo="Une fraction d’une fraction"}
Prendre les trois quarts des deux tiers d’un rectangle d’unité, c’est-à-dire de l’aire $1$. Prendre « trois quarts de » une quantité signifie la multiplier par $\dfrac34$. Le rectangle est divisé en trois colonnes égales et quatre lignes égales. Ceci forme des cellules égales $3\cdot4=12$. Deux colonnes représentent $\dfrac23$ du rectangle. Choisir trois lignes sur quatre dans ces deux colonnes, c’est-à-dire $\dfrac34$ d’entre elles, sélectionne $2\cdot3=6$ des douze cellules. Ce sont les cellules ombragées de la figure. Donc l’aire sélectionnée est $\dfrac{6}{12}=\dfrac12$, ce qui est ce que la règle produit donne, $\dfrac34\cdot\dfrac23=\dfrac{3\cdot2}{4\cdot3}=\dfrac6{12}$.

::grafico{xmin=-0.45 xmax=3.45 ymin=-0.35 ymax=4.65 uguale=1 assi=0 poligoni="0,0 2,0 2,3 0,3" linee="0,0 3,0 3,4 0,4 0,0;1,0 1,4;2,0 2,4;0,1 3,1;0,2 3,2;0,3 3,3" titolo="Deux colonnes et trois rangées donnent six des douze cellules"}
:::

:::attenzione{titolo="Annulation d’un facteur commun à tous les termes"}
Dans une fraction, un nombre n’est annulé que lorsqu’il s’agit d’un facteur du numérateur entier et du dénominateur entier. Dans la fraction $\dfrac{6+9}{3}$, le numérateur est une somme. Le nombre $3$ est un facteur des deux addendes, il est donc retiré de la somme entière, $6+9=3(2+3)$, et annule avec le dénominateur.

$$
\frac{6+9}{3}=\frac{3(2+3)}3=2+3=5.
$$

Le calcul $\dfrac{6+9}{6}=1+9$ est incorrect, car le $6$ du dénominateur a été annulé avec la première addende seulement. Diviser par six moyens en divisant chaque addende par six, de sorte que la valeur est $\dfrac{15}{6}=\dfrac52$, alors que $1+9=10$.
:::

## Écritures décimales finies et périodiques

::::teorema{#decimali titolo="Le reste et la représentation décimale"}
La représentation décimale d’une fraction est obtenue en divisant le numérateur par le dénominateur. Il y a deux affaires.

- La division se termine. La représentation est **se terminant**, c’est-à-dire qu’elle a un nombre fini de chiffres après la décimale, comme dans $\dfrac34=0.75$.
- La division ne se termine pas et, à partir d’un certain point sur un groupe de chiffres, la **répétition de la partie** ou la période, se répète sans fin. La représentation est **répéter**, comme dans $\dfrac13=0.333\ldots$, et la partie répétitive est écrite une fois avec une barre au-dessus, $\dfrac13=0.\overline3$.

Un nombre rationnel a une représentation décimale terminée ou répétée.

Pour une fraction réduite avec dénominateur positif, la représentation se termine exactement lorsque la décomposition en facteurs premiers du dénominateur contient seulement les premiers $2$ et $5$. En tant que formule, le dénominateur a la forme $2^u5^v$, où $u,v$ sont des entiers non négatifs, c’est-à-dire plus ou moins nuls. Une puissance avec l’exposant zéro égale $1$, de sorte que le dénominateur $1=2^0\cdot5^0$ satisfait également à la condition.

Par exemple, $\dfrac7{40}$ a une représentation de fin parce que $40=2^3\cdot5$, alors que $\dfrac7{24}$ a une représentation de répétition parce que $24=2^3\cdot3$ contient la $3$ primaire.
:::dimostrazione
Après la partie entière, chaque chiffre décimal est obtenu en multipliant le reste par $10$ et en divisant par le dénominateur $b$. Le reste d’une division par $b$ est inférieur à $b$, de sorte que les restes possibles sont $0,1,\ldots,b-1$. Si zéro se produit, la division se termine et la représentation se termine. Sinon, les restes se situent entre $1$ et $b-1$, donc dans les étapes $b$, un reste se répète. Les étapes suivantes se répètent parce qu’elles commencent par la même valeur, et la représentation se répète.

Une décimale avec des chiffres $k$ après le point est une fraction avec le dénominateur $10^k$, par exemple $0.175=\dfrac{175}{1000}$ avec $k=3$. Comme $10=2\cdot5$, nous avons $10^k=2^k5^k$. En termes les plus bas, le dénominateur divise $10^k$, de sorte que les seuls premiers possibles sont $2$ et $5$.

Inversement, si le dénominateur est $2^u5^v$, choisissez $k\ge\max(u,v)$, où $\max(u,v)$ indique le plus grand de $u$ et $v$. Le dénominateur divise $10^k=2^k5^k$, car ses exposants sont inférieurs ou égaux à $k$. Le multipliage du numérateur et du dénominateur par le quotient de $10^k$ et $2^u5^v$ donne une fraction équivalente avec le dénominateur $10^k$, de sorte que la décimale se termine. Pour $\dfrac7{40}$, nous avons $k=3$ et $\dfrac7{40}=\dfrac{7\cdot25}{40\cdot25}=\dfrac{175}{1000}=0.175$.
:::
::::

:::esempio{titolo="Repérer la période à partir des restes"}
Le nombre $7$ est divisé par $24$. Le nombre $24$ va dans $7$ zéro fois, donc la partie entière est zéro et le premier reste est $7$. À chaque étape, le reste est multiplié par $10$ et divisé par $24$. Le quotient est le nouveau chiffre décimal et le reste se déplace à la ligne suivante de la table.

| Reste entrant | Dix fois le reste | Chiffre | Nouveau reste |
| --- | --- | --- | --- |
| $7$ | $70$ | $2$ | $22$ |
| $22$ | $220$ | $9$ | $4$ |
| $4$ | $40$ | $1$ | $16$ |
| $16$ | $160$ | $6$ | $16$ |

Dans la dernière rangée, le reste de $16$ se répète, de sorte que le chiffre $6$ est produit à chaque étape ultérieure. La décimale est $0.291666\ldots=0.291\overline6$. La partie répétitive est $6$. Les chiffres $291$ forment la partie de la décimale précédant la partie répétitive, appelée la **partie non répétitive**.
:::

:::esempio{titolo="Passer d’une écriture décimale périodique à une fraction"}
La fraction qui a une représentation décimale donnée est appelée sa **fraction génératrice**. Ici, il est trouvé pour $z=0.2\overline{15}=0.2151515\ldots$ La partie non répétitive est $2$ et la partie répétitive est $15$.

Multiplier par $10$ amène le point au début de la partie répétitive. Une nouvella multiplication par $100$ déplace le point deux places, autant que les chiffres de la partie répétitive, et laisse la même séquence après le point. Ainsi

$$
\begin{aligned}
10z&=2.\overline{15}\\
1000z&=215.\overline{15}\\
1000z-10z&=215.\overline{15}-2.\overline{15}\\
990z&=213\\
z&=\frac{213}{990}=\frac{71}{330}.
\end{aligned}
$$

Les pièces répétées annulent dans la différence. Dans la dernière étape, les deux membres sont divisés par $990$ et la fraction est simplifiée par $3$. Le résultat est supérieur à $0.2$ et inférieur à $0.22$, ce qui correspond aux deux premiers chiffres de la décimale originale.
:::

## Choix des opérations et interprétation des résultats dans un problème

:::esempio{#problemi titolo="Choisir le quotient et interpréter le reste"}
Une boîte contient des stylos rouges $31$ et des stylos bleus $23$. Chaque emballage complet contient des stylos rouges $4$ et des stylos bleus $3$. La question est le nombre de paquets complets et le nombre de stylos laissés.

Les divisions avec les autres $31=7\cdot4+3$ et $23=7\cdot3+2$ montrent que les stylos rouges et bleus suffisent pour les paquets $7$. Un huitième exigerait des stylos rouges $8\cdot4=32$ et des stylos bleus $8\cdot3=24$, plus que ce qui est disponible. Donc trois stylos rouges et deux stylos bleus restent en dehors des paquets. Avec deux quotients différents, le nombre de paquets complets serait le plus petit des deux.

Après avoir donné deux paquets, les paquets $7-2=5$ et les stylos libres $3+2=5$ restent. Chaque boîte contient des stylos $4+3=7$, donc le total est de stylos $5\cdot7+5=40$. La soustraction des stylos $2\cdot7=14$ donnés à l’extérieur de la $31+23=54$ originale donne le même résultat, parce que $54-14=40$.

Le quotient compte les paquets complets, et le reste compte les stylos individuels. Les emballages et les stylos sont deux unités de mesure différentes, de sorte que les emballages $5$ sont convertis en stylos avec le produit $5\cdot7$ avant que les stylos libres $5$ ne soient ajoutés. Les deux unités distinguent également les étapes de la vérification.
:::

:::esempio{titolo="Identification de l’ensemble auquel se réfère une fraction"}
Un contenant est rempli d’eau jusqu’à $\dfrac34$ de sa capacité, c’est-à-dire de la plus grande quantité qu’la propriété est vraie pour. Ensuite, $\dfrac13$ de l’eau qu’il contient est enlevé. Puisque le troisième se rapporte à l’eau, la quantité enlevée est $\dfrac13\cdot\dfrac34=\dfrac3{12}=\dfrac14$ de la capacité totale. La fraction qui reste est

$$
\frac34-\frac14=\frac24=\frac12.
$$

Une fois que $\dfrac13$ de l’eau est enlevée, $1-\dfrac13=\dfrac23$ de l’eau reste. Le produit $\dfrac23\cdot\dfrac34=\dfrac6{12}=\dfrac12$ donne la même fraction de la capacité.

Dans la figure, le conteneur est divisé en quatre parties égales. Les deux premiers restent pleins et le troisième représente l’eau enlevée.

::grafico{xmin=-0.6 xmax=4.6 ymin=-0.65 ymax=1.85 assi=0 poligoni="0,0.08 2,0.08 2,0.86 0,0.86;2,0.08 3,0.08 3,0.86 2,0.86" linee="0,0.08 4,0.08 4,0.86 0,0.86 0,0.08;1,0.08 1,0.86;2,0.08 2,0.86;3,0.08 3,0.86" etichette="0.48,1.22,Reste;2.14,1.22,Prélèvement" titolo="La troisième section représente l’eau enlevée"}
:::
