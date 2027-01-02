---
titolo: "Puissances, proportions et pourcentages"
sommario: "Calcul sur les puissances, ordres de grandeur et rapports entre grandeurs. Modélisation de situations de proportionnalité et calcul des variations en pourcentage."
---

Ce chapitre couvre les calculs avec des puissances, des nombres comme $0.0032$ écrits avec des puissances de dix, des proportions comme $2:3=8:x$, des réductions et des augmentations. Les exposants seront utilisés à nouveau dans les calculs avec des lettres. Les pourcentages seront utilisés dans les statistiques pour les fréquences relatives, c’est-à-dire pour dire quelle partie d’un groupe a une fonction donnée.

## Base, exposant et signe

:::definizione{#base-e-segno titolo="La base d’une puissance"}
Dans une multiplication, les nombres multipliés sont appelés facteurs et le résultat est appelé produit. Une **puissance** est un produit de facteurs égaux. Le produit $2\cdot2\cdot2\cdot2$ a quatre facteurs égaux à $2$ et est écrit $2^4$, lire « deux à la quatrième », ce qui équivaut à $16$. Le nombre répété est la **base**. Le nombre écrit en haut à droite est l’**exposant** et indique le nombre de facteurs qu’il y a.

Avec les lettres, si $n$ est un entier positif (un des nombres $1,2,3,\dots$), la puissance $a^n$ est le produit de facteurs $n$ égaux à $a$. En particulier, $a^1=a$.

Une base négative est écrite entre crochets. Dans l’expression $(-2)^n$, chaque facteur est $-2$. Le produit de deux nombres négatifs est positif, donc les premières valeurs sont

$$
\begin{aligned}
(-2)^1&=-2,\\[6pt]
(-2)^2&=(-2)\cdot(-2)=4,\\[6pt]
(-2)^3&=4\cdot(-2)=-8,\\[6pt]
(-2)^4&=(-8)\cdot(-2)=16.
\end{aligned}
$$

Si $n$ est pair (c’est-à-dire $2,4,6,\dots$), les facteurs négatifs sont regroupés en paires et chaque paire donne un produit positif, donc la puissance est positive. Si $n$ est impair (c’est-à-dire $1,3,5,\dots$), un facteur négatif reste après la formation des paires et la puissance est négative. Dans la figure, les points $v=(-2)^n$ sont situés alternativement en dessous et au-dessus de l’axe horizontal.

::grafico{xmin=0 xmax=4.6 ymin=-10 ymax=18 nomi="n,v" punti="1,-2,pieno;2,4,pieno;3,-8,pieno;4,16,pieno" segmenti="2,0,2,4;3,0,3,-8;4,0,4,16" titolo="Les valeurs $v=(-2)^n$ alternent dans le signe pour $n=1,2,3,4$"}

Dans l’expression $-2^4$, sans crochets, l’exposant est attaché au seul numéro $2$, de sorte que la base de la puissance est $2$. La première $2^4=16$ est calculée, puis son contraire est pris, c’est-à-dire le même nombre avec le signe changé. Le résultat est $-2^4=-16$, alors que $(-2)^4=16$.

Les expressions $(-2)^3$ et $-2^3$ sont toutes les deux égales à $-8$. Les deux valeurs coïncident car l’exposant est impair. Dans ce cas, la puissance de base négative a le même signe que l’opposé de $2^3$.
:::

::::teorema{#potenze titolo="Produit, quotient et puissance d’une puissance"}
Les quatre lois ci-dessous permettent de calculer avec des puissances sans écrire tous les facteurs. Dans les formules, $m$ et $n$ sont des entiers positifs. Le symbole $\ne$ signifie « pas égal à ».

- **Produit de puissances avec la même base.** Les exposants sont ajoutés. Par exemple, $2^3\cdot2^2=(2\cdot2\cdot2)\cdot(2\cdot2)=2^5$. Comme formule, $a^m a^n=a^{m+n}$.
- **Puissance d’une puissance.** Les exposants sont multipliés. Par exemple, $(2^3)^2=2^3\cdot2^3=2^6$. Comme formule, $(a^m)^n=a^{mn}$.
- **Quotient de puissances avec la même base.** Le quotient est le résultat d’une division et est écrit avec un côlon ou avec une barre de fraction. Les exposants sont soustraits. Par exemple, $2^5:2^2=\dfrac{2\cdot2\cdot2\cdot2\cdot2}{2\cdot2}=2^3$. Comme formule, pour $a\ne0$ et $m>n$, nous avons $\dfrac{a^m}{a^n}=a^{m-n}$. La condition $a\ne0$ est requise car la division par zéro n’est pas définie.
- **Produit de puissances avec le même exposant.** Les bases sont multipliées. Par exemple, $2^3\cdot5^3=(2\cdot5)\cdot(2\cdot5)\cdot(2\cdot5)=10^3$. Comme formule, $a^n b^n=(ab)^n$.

Dans l’expression $2^{3^2}$, sans crochets, l’exposant $3^2=9$ est calculé en premier, donc $2^{3^2}=2^9=512$. La puissance d’une puissance $(2^3)^2$ équivaut à $2^6=64$.

:::dimostrazione
Dans le produit $a^m a^n$, deux groupes de facteurs égaux à $a$ sont écrits l’un après l’autre. Le premier groupe contient des facteurs $m$ et le second contient $n$, donc il y a des facteurs $m+n$ en tout.

Dans la puissance $(a^m)^n$, le groupe de facteurs $m$ est répété $n$ fois, il y a donc des facteurs $mn$ en tout.

Dans le quotient $\dfrac{a^m}{a^n}$, le numérateur a des facteurs $m$ et le dénominateur a $n$. Pour annuler, on entend diviser le numérateur et le dénominateur par le même nombre non nul. Comme $a\ne0$, les facteurs $n$ du dénominateur annulent avec les facteurs $n$ du numérateur. Cela laisse les facteurs $m-n$ dans le numérateur et $1$ dans le dénominateur.

Dans le produit $a^n b^n$ il y a $n$ facteurs $a$ et $n$ facteurs $b$. Dans une multiplication, l’ordre des facteurs peut être modifié, de sorte que chaque facteur $a$ est jumelé à un facteur $b$, donnant des facteurs $n$ égaux à $ab$.
:::
::::

:::esempio{titolo="Choisir une loi à partir de la forme du produit"}
Dans le produit $2^4\cdot5^4$, les bases diffèrent et les exposants sont égaux. Les bases sont donc multipliées, donnant $(2\cdot5)^4=10^4=10000$.

Dans le produit $2^4\cdot 2^5$, les bases sont égales. Le premier groupe a quatre facteurs de $2$ et le second cinq, donc le produit est $2^{4+5}=2^9=512$.

Les lois précédentes concernent les produits et les quotients. Pour la somme $2^4+2^5$, on procède par mise en facteur. Comme $2^5=2^4\cdot2$, le facteur $2^4$ apparaît dans les deux termes de la somme et est pris en compte, c’est-à-dire, écrit une fois devant la somme de ce qui reste.

$$
\begin{aligned}
2^4+2^5&=2^4\cdot1+2^4\cdot2\\[6pt]
&=2^4\cdot(1+2)\\[6pt]
&=16\cdot3=48.
\end{aligned}
$$
:::

## Exposants nuls et négatifs

::::teorema{#esponenti-non-positivi titolo="La valeur d’une puissance lorsque l’exposant atteint zéro"}
Les puissances de $2$ avec des exposants $3$, $2$ et $1$ sont égaux à $8$, $4$ et $2$. Chaque fois que l’exposant diminue d’un, la valeur est divisée par la base $2$. La division par $2$ donne une valeur aux exposants $0$, $-1$ et $-2$ aussi.

$$
2^1=2,\qquad 2^0=1,\qquad 2^{-1}=\frac12,\qquad 2^{-2}=\frac14.
$$

Avec des lettres, pour une base $a\ne0$ et un entier $n$ positif, nous définissons

$$
a^0=1,\qquad a^{-n}=\frac{1}{a^n}.
$$

La **réciproque** d’un nombre non nul est $1$ divisé par ce nombre. La puissance $a^{-n}$ est donc la réciproque de $a^n$. Par exemple, $3^{-2}=\dfrac{1}{3^2}=\dfrac19$.

Avec ces définitions, la loi du quotient $\dfrac{a^m}{a^n}=a^{m-n}$ est valable pour tous les entiers positifs $m$ et $n$, y compris lorsque $m$ est inférieur ou égal à $n$. Par exemple, $\dfrac{3^2}{3^5}=3^{2-5}=3^{-3}=\dfrac1{27}$.

La réciprocité d’une fraction est obtenue par échange du numérateur et du dénominateur. Pour $a\ne0$ et $b\ne0$, nous avons donc $\left(\dfrac ab\right)^{-n}=\left(\dfrac ba\right)^n$. Par exemple, $\left(\dfrac23\right)^{-2}=\left(\dfrac32\right)^2=\dfrac94$.

Comme chaque étape vers un plus petit exposant est une division par la base, le signe et la taille du résultat sont connus avant le calcul. Par exemple, $2^{-3}$ est positif et inférieur à $1$, car il est obtenu à partir de $1$ en divisant trois fois par $2$.

:::dimostrazione
*L’exposant zéro.* Laissez $n$ être un entier positif. Comme $a\ne0$, la puissance $a^n$ est également non nulle. Un nombre non nul divisé par lui-même donne $1$, donc $\dfrac{a^n}{a^n}=1$. Si la soustraction des exposants est appliquée au même quotient, le résultat est $a^{n-n}=a^0$. Les deux expressions indiquent le même quotient, donc nous avons défini $a^0=1$.

*Négatif exposant.* Nous exigeons que la loi du produit soit tenue pour l’exposant $-n$ aussi, c’est-à-dire $a^{-n}\cdot a^n=a^{-n+n}=a^0=1$. Les deux côtés d’une égalité sont les expressions à gauche et à droite du signe $=$. La division des deux côtés par $a^n$, qui est non nulle, donne $a^{-n}=\dfrac1{a^n}$.

*Vérifier la loi sur les produits.* Laisser les nombres $r$ et $s$ être positifs entiers. Si les deux exposants sont négatifs, alors $a^{-r}a^{-s}=\dfrac{1}{a^ra^s}=\dfrac1{a^{r+s}}=a^{-r-s}$. Si les exposants ont des signes opposés, le produit $a^{-r}a^s$ est le quotient $\dfrac{a^s}{a^r}$. Après l’annulation des facteurs communs, il y a trois cas.

- Si $s>r$, il reste des facteurs $s-r$ dans le numérateur.
- Si $s<r$, il reste des facteurs $r-s$ dans le dénominateur.
- Si $s=r$, le quotient est $1$.

Dans chaque cas, le résultat est $a^{s-r}$, et $s-r$ est la somme des exposants $-r$ et $s$.
:::

Dans la figure, chaque point $v=2^n$, pour $n$ de $-2$ à $3$, est deux fois plus haut que le point à gauche.

::grafico{xmin=-2.6 xmax=3.6 ymin=-0.7 ymax=9.4 nomi="n,v" punti="-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno" titolo="Une étape vers la gauche réduit de moitié la valeur $v=2^n$"}
::::

:::esempio{titolo="Réciproque d’une puissance avec une base négative"}
Nous calculons $\left(-\dfrac23\right)^{-3}$. La puissance avec l’exposant positif $3$ est calculée d’abord, puis sa réciproque est prise.

$$
\begin{aligned}
\left(-\frac23\right)^3&=\left(-\frac23\right)\cdot\left(-\frac23\right)\cdot\left(-\frac23\right)=-\frac8{27},\\[6pt]
\left(-\frac23\right)^{-3}&=-\frac{27}{8}.
\end{aligned}
$$

Le cube, c’est-à-dire la puissance d’exposant $3$, est négatif car l’exposant est impair. La réciproque a le même signe, donc le résultat reste négatif.

Multiplier les deux résultats donne $\left(-\dfrac8{27}\right)\cdot\left(-\dfrac{27}8\right)=1$. En effet, la somme des exposants est $3+(-3)=0$ et une puissance avec l’exposant zéro égale $1$.

La valeur absolue d’un nombre est le nombre sans son signe. La valeur absolue du résultat, $\dfrac{27}{8}$, est supérieure à $1$ car elle est la réciproque de $\dfrac8{27}$, qui est inférieure à $1$.
:::

:::attenzione
Zéro élevé à un exposant positif est zéro, par exemple $0^2=0\cdot0=0$. Avec un exposant négatif, la définition donnerait $0^{-2}=\dfrac{1}{0^2}=\dfrac10$, et la division par zéro n’est pas définie, donc $0^{-2}$ n’a aucune valeur. Dans ce cours, $0^0$ est également laissé sans valeur, car le quotient $\dfrac{a^n}{a^n}$ utilisé pour justifier $a^0=1$ nécessite une base non nulle.
:::

## Puissances de dix et notation scientifique

:::definizione{#notazione titolo="Coefficient et exposant dans la notation scientifique"}
Une puissance de dix avec un exposant positif est écrite comme le chiffre $1$ suivi de autant de zéros que l’exposant indique, par exemple $10^3=1000$. Avec un exposant négatif, c’est la réciproque, par exemple $10^{-3}=\dfrac1{1000}=0.001$.

La **notation scientifique** est l’écriture d’un nombre positif en tant que produit $c\cdot10^n$. Le nombre $c$ est appelé **coefficient** et est supérieur ou égal à $1$ et inférieur à $10$, dans les symboles $1\le c<10$. L’exposant $n$ est un entier positif, négatif ou zéro. Par exemple,

$$
4500=4.5\cdot1000=4.5\cdot10^3,\qquad
0.0032=3.2\cdot0.001=3.2\cdot10^{-3}.
$$

L’exposant compte combien de places le point décimal a déplacé pour obtenir le coefficient. Dans $4500$ le point déplace trois endroits à gauche et l’exposant est $3$. Dans $0.0032$, il déplace trois endroits à droite et l’exposant est $-3$.

Pour un nombre négatif, un signe moins est écrit devant la notation scientifique de sa valeur absolue. Zéro est écrit $0$.

La condition $1\le c<10$ rend la représentation unique. En effet, en multipliant les trois termes de la condition par $10^n$ donne $10^n\le c\cdot10^n<10^{n+1}$, donc le nombre se situe entre deux puissances consécutives de dix et l’exposant $n$ est celui du plus petit. Par exemple, $0.0032$ se situe entre $10^{-3}=0.001$ et $10^{-2}=0.01$, donc son exposant est $-3$ et il est écrit $3.2\cdot10^{-3}$.
:::

:::esempio{titolo="Normalisation du coefficient après multiplication"}
Dans le produit $(3\cdot10^4)(4\cdot10^2)$, les coefficients sont multipliés ensemble et les puissances de dix sont multipliées ensemble.

$$
(3\cdot10^4)(4\cdot10^2)=(3\cdot4)\cdot(10^4\cdot10^2)=12\cdot10^{4+2}=12\cdot10^6.
$$

Le coefficient $12$ est supérieur à $10$, donc $12\cdot10^6$ n’est pas encore en notation scientifique. Pour **normaliser** signifie ramener le coefficient entre $1$ et $10$ sans changer le nombre. Comme $12=1.2\cdot10$, nous avons

$$
12\cdot10^6=1.2\cdot10\cdot10^6=1.2\cdot10^7.
$$

Le coefficient a été divisé par dix et la puissance a été multipliée par dix, donc le produit est inchangé. Dans la figure, le point $12$ est situé à l’extérieur de l’étirement de $1$ à $10$, tandis que le point $1.2$ est à l’intérieur.

::grafico{xmin=0 xmax=13.4 ymin=-1 ymax=3.1 assi=0 vettori="0,0,13,0" linee="1,-0.2 1,0.2;10,-0.2 10,0.2" punti="1.2,0,pieno;12,0,pieno" etichette="1,-0.55,1;10,-0.55,10;1.3,0.62,1.2;12,0.62,12;5.4,0.62,1 ≤ c < 10" titolo="$12\cdot10^6$ et $1.2\cdot10^7$ représentent le même nombre. Le second coefficient se situe dans la fourchette de notation scientifique"}

La même procédure fonctionne avec un exposant négatif. Par exemple, $38\cdot10^{-7}=3.8\cdot10\cdot10^{-7}=3.8\cdot10^{-6}$.

Pour une somme, les deux nombres sont d’abord écrits avec le même puissance de dix. Dans $4.2\cdot10^5+8\cdot10^4$, le deuxième numéro est réécrit. Comme $8=0.8\cdot10$, nous avons $8\cdot10^4=0.8\cdot10\cdot10^4=0.8\cdot10^5$. Les deux coefficients comptent maintenant des centaines de milliers et sont ajoutés.

$$
4.2\cdot10^5+0.8\cdot10^5=(4.2+0.8)\cdot10^5=5\cdot10^5.
$$

L’exposant commun reste $5$.
:::

## Rapports et proportions

::::teorema{#rapporti titolo="Équivalence d’une proportion et égalité des produits croisés"}
Le **rapport** de deux nombres $a$ et $b$, avec $b\ne0$, est le quotient $\dfrac ab$. Il est également écrit $a:b$ et lu « $a$ est à $b$ ». Un ratio reste le même si les deux termes sont multipliés ou divisés par le même nombre non nul. Par exemple, $3:5$ et $6:10$ sont le même rapport.

Un **pourcentage** est une égalité entre deux rapports. L’expression $a:b=c:d$ signifie $\dfrac ab=\dfrac cd$, avec $b\ne0$ et $d\ne0$. Par exemple, $2:3=8:12$, parce que $\dfrac8{12}$ réduit à $\dfrac23$. Les premiers et derniers termes, $a$ et $d$, sont appelés **extrêmes**. Les deux termes intermédiaires, $b$ et $c$, sont appelés **signifie**.

Avec $b\ne0$ et $d\ne0$, la proportion $a:b=c:d$ est équivalente à l’égalité $ad=bc$. En mots, le produit des extrêmes est égal au produit des moyens. Dans $2:3=8:12$ les deux produits sont $2\cdot12=24$ et $3\cdot8=24$.

:::dimostrazione
Une égalité reste vraie si les deux membres sont multipliés ou divisés par le même nombre non nul.

Commencez à partir de $\dfrac ab=\dfrac cd$ et multiplier les deux côtés par $bd$. Sur la gauche $b$ annule et $ad$ reste. Sur la droite $d$ annule et $bc$ reste. Le résultat est donc $ad=bc$.

Inversement, commencer par $ad=bc$ et diviser les deux côtés par $bd$. Sur la gauche $d$ annule et $\dfrac ab$ reste. Sur la droite $b$ annule et $\dfrac cd$ reste.

Le nombre $bd$ est non nul parce que $b\ne0$ et $d\ne0$. Chacune des deux égalités découle donc de l’autre.
:::

Dans $2:3=8:x$, la lettre $x$ est l’inconnu, c’est-à-dire le numéro à trouver. L’inconnu est un diviseur, donc $x\ne0$ est nécessaire. Les valeurs ont permis à la forme inconnue de faire le domaine. L’égalité des produits donne $2\cdot x=3\cdot8$, c’est-à-dire $2x=24$. La division des deux côtés par $2$ donne $x=12$. La valeur $12$ est non nulle, donc elle appartient au domaine. Substituer il donne $\dfrac8{12}=\dfrac23$, donc la proportion est vrai.

Dans la proportion $0:5=3:x$, l’égalité des produits donne $0\cdot x=5\cdot3=15$. Le produit $0\cdot x$ est égal à $0$ pour chaque $x$, donc la proportion n’a pas de solution.

Deux ratios avec un terme commun sont multipliés pour obtenir un troisième ratio. Si $A:B=2:3$ et $B:C=3:7$, alors $\dfrac AC=\dfrac AB\cdot\dfrac BC=\dfrac23\cdot\dfrac37=\dfrac27$, c’est-à-dire $A:C=2:7$.
::::

:::esempio{titolo="Une division en cinq parts égales"}
Le fractionnement de $60$ euros dans le rapport $2:3$ signifie que deux montants dont le total est de $60$ euros et dont le rapport est de $\dfrac23$. Le premier montant est représenté par deux actions égales et le second par trois actions égales aux premières. Il y a des parts de $2+3=5$ dans l’ensemble et elles ont la même valeur, donc une part est de $\dfrac{60}{5}=12$ euros. Les deux montants sont

$$
2\cdot12=24\ \text{euros},\qquad 3\cdot12=36\ \text{euros}.
$$

Le ratio des montants est de $\dfrac{24}{36}=\dfrac23$. Par rapport au total, le premier montant est $\dfrac{24}{60}=\dfrac25$, soit deux actions sur cinq. Dans le chiffre, la barre est divisée en cinq cellules égales, deux pour le montant de $24$ euros (symbole €) et trois pour le montant de $36$ euros.

::struttura{riferimento=0 poligoni="0,0 2,0 2,0.8 0,0.8;2,0 5,0 5,0.8 2,0.8" linee="1,0 1,0.8;2,0 2,0.8;3,0 3,0.8;4,0 4,0.8" etichette="1,1.15,24 €;3.5,1.15,36 €" titolo="Le total de 60 euros est composé de cinq actions de 12 euros. Les deux premiers valent 24 euros et les trois autres 36 euros"}
:::

:::osservazione
Une **grandeur** est un bien qui est mesuré, par exemple, une longueur, un temps ou un coût. L’**unité de mesure** est la quantité choisie comme référence, par exemple le mètre (symbole $\mathrm m$) ou le centimètre (symbole $\mathrm{cm}$).

Pour le rapport de deux longueurs, les deux mesures sont écrites dans la même unité. Comme $1\,\mathrm m=100\,\mathrm{cm}$, le rapport d’un mètre à $25\,\mathrm{cm}$ est $\dfrac{100}{25}=4$. Le résultat est un nombre sans unité.

Dans le rapport des quantités de différents types, les unités restent dans le résultat. Une distance de $180\,\mathrm{km}$ (kilomètres) parcourue en $3\,\mathrm h$ (heures) donne la vitesse moyenne $\dfrac{180}{3}=60$ kilomètres par heure, qui est écrite $60\,\mathrm{km/h}$. La valeur est le nombre de kilomètres parcourus en moyenne en une heure.
:::

## Proportionnalité directe et frais fixes

:::definizione{#proporzionalita titolo="Le rapport constant de proportionnalité directe"}
Un seul carnet coûte $3$ euros. Deux cahiers coûtent $6$ euros et quatre cahiers coûtent $12$ euros. Dans chaque paire, le rapport du coût au nombre de carnets est le même, car $\dfrac31=\dfrac62=\dfrac{12}4=3$.

Deux quantités $x$ et $y$ sont **directement proportionnel** si $y=kx$, où $k$ est une constante, c’est-à-dire un nombre qui reste le même pour toutes les paires de valeurs. Le numéro $k$ est appelé la constante de proportionnalité. Pour chaque $x\ne0$, le quotient $\dfrac yx$ est égal à $k$. Si $x$ double, $y$ double aussi.

Dans l’exemple, $x$ est le nombre de carnets, $y$ est le coût en euros, et $y=3x$. La constante $k=3$ est mesurée en euros par carnet et est le **Prix unitaire**, c’est-à-dire le prix d’un seul carnet.

Si les valeurs de $x$ incluent $x=0$, alors $y=k\cdot0=0$. Le graphique de $y=kx$ est donc une droite à travers l’origine, c’est-à-dire à travers le point où les deux axes se rencontrent.
:::

:::esempio{titolo="Prix unitaire et coût total"}
Un taux est la règle utilisée pour calculer un coût. Deux taux sont comparés, où $x$ est le nombre d’articles et $C$ le coût en euros.

- Sous le taux $C=3x$, chaque article coûte $3$ euros.
- Sous le taux $C=3x+5$, chaque article coûte toujours $3$ euros et en plus il y a un **taxe fixe** de $5$ euros, le même pour tout nombre d’articles.

Pour quatre articles, le premier taux donne $3\cdot4=12$ euros et le second donne $3\cdot4+5=17$ euros.

Le coût moyen par article est le coût total divisé par le nombre d’articles. Sous le premier taux, il est toujours de $3$ euros. Sous la seconde, il y a $\dfrac{3+5}{1}=8$ euros pour un article et $\dfrac{17}{4}=4.25$ euros pour quatre articles.

Dans la figure, les deux taux sont deux droites droites parallèles. Le premier commence à l’origine et le second au point de hauteur $5$.

::grafico{f="3*x;3*x+5" xmin=-0.55 xmax=5.5 ymin=-1 ymax=22 nomi="x,C" legenda="C=3x;C=3x+5" punti="0,0,pieno;0,5,pieno;4,12,pieno;4,17,pieno" segmenti="4,0,4,17" titolo="Les deux taux ont la même augmentation par poste. Le second commence à 5 euros"}

Un tableau distingue un rapport constant d’une augmentation constante. Lorsque $x$ passe de $1$ à $4$, c’est-à-dire augmente de trois unités, les deux taux augmentent de $9$ euros. En divisant chaque coût par son nombre d’articles, seul le premier taux donne toujours la même valeur, donc seulement sous le premier taux est le coût directement proportionnel au nombre d’articles.

| Éléments $x$ | Coût $3x$ | Coût $3x+5$ | Moyenne par poste au deuxième taux |
| --- | --- | --- | --- |
| $1$ | $3$ | $8$ | $8$ |
| $4$ | $12$ | $17$ | $\dfrac{17}{4}$ |
:::

## Proportionnalité inverse et grandeur maintenue constante

:::definizione{#proporzionalita-inversa titolo="Le produit constant en proportionnalité inverse"}
Un rectangle de la surface $12$ a la base $2$ et la hauteur $6$, ou la base $3$ et la hauteur $4$, ou la base $4$ et la hauteur $3$. Dans chaque paire, le produit est le même, parce que $2\cdot6=3\cdot4=4\cdot3=12$.

Deux quantités positives $x$ et $y$ sont **inversement proportionnelle** si leur produit est constant, c’est-à-dire si $xy=k$ avec $k>0$ fixé. La division des deux côtés par $x$ donne $y=\dfrac{k}{x}$.

Si $x$ double, $y$ est réduit de moitié. Avec n’importe quel facteur, indiqué par la lettre grecque $\lambda$ (lire « lambda ») et supérieur à zéro, en multipliant $x$ par $\lambda$ divise $y$ par $\lambda$. En effet, le produit $(\lambda x)\cdot\dfrac{y}{\lambda}$ est toujours $xy=k$.

Dans le graphique de $y=\dfrac kx$, avec $x$ et $y$ positifs, $y$ diminue avec l’augmentation de $x$. Dans un tableau, la proportionnalité inverse est reconnue en multipliant les deux valeurs de chaque paire, car les produits sont tous égaux à $k$.
:::

:::esempio{titolo="Machines identiques partageant le même travail"}
Un travail prend $24$ heures pour une machine. Un **machine-heure** est le travail qu’une machine fait en une heure, donc l’ensemble du travail équivaut à $24$ machines-heures.

Supposons que les machines identiques $m$ travaillent ensemble au même rythme et que le travail puisse être partagé entre elles. En $t$ heures, les machines $m$ font $m\cdot t$ heures-machine. Le travail est terminé quand $m\cdot t=24$, donc $t=\dfrac{24}{m}$. Le nombre de machines et la durée sont inversement proportionnels.

Avec les machines $3$ cela prend $\dfrac{24}3=8$ heures, et avec les machines $6$ ça prend $\dfrac{24}6=4$. Les produits $3\cdot8$ et $6\cdot4$ sont tous les deux égaux à $24$. La figure indique les points pour les machines $2$, $3$ et $6$.

::grafico{f="24/x" xmin=0.9 xmax=8.4 ymin=-0.6 ymax=16.2 nomi="m,t" legenda="t=\dfrac{24}{m}" punti="2,12,pieno;3,8,pieno;6,4,pieno" segmenti="3,0,3,8;6,0,6,4" titolo="Les points marqués indiquent les entiers $m=2,3,6$ et leurs durées correspondantes en heures"}

Les heures-machines donnent également le travail qui reste lorsque le nombre de machines change pendant le travail. Si trois machines ont travaillé pendant deux heures, elles ont fait des heures-machines $3\cdot2=6$. Il reste des heures-machines $24-6=18$. Avec six machines, il faut encore $\dfrac{18}6=3$ heures.
:::

:::osservazione
Si le travail nécessite également une heure de préparation, la même chose pour un nombre quelconque de machines, la durée totale est $t=1+\dfrac{24}{m}$. Avec deux machines, le total est de $1+12=13$ heures, et avec quatre, il est de $1+6=7$ heures. Les produits $2\cdot13=26$ et $4\cdot7=28$ diffèrent, de sorte que la durée totale n’est pas inversement proportionnelle au nombre de machines. La durée du travail lui-même, $\dfrac{24}m$, est toujours inversement proportionnelle à $m$.
:::

## Pourcentages, parts et base de comparaison

:::definizione{#percentuali titolo="Le total utilisé pour mesurer un pourcentage"}
Un **Pourcentage** est une fraction avec le dénominateur $100$. Le symbole $\%$ est lu «pourcentage», donc $20\%=\dfrac{20}{100}=\dfrac15$.

Le $p\%$ d’une quantité $Q$ est $Q\cdot\dfrac p{100}$ ; par exemple, $20\%$ de $80$ est $16$.

Dans l’autre sens, si la partie $P$ et le total $Q$ sont connus, avec $Q$ positif, le pourcentage est $p=100\cdot\dfrac PQ$. Le rapport $\dfrac PQ$ de la partie au total est aussi appelé la fréquence relative. Dans un groupe d’étudiants de $80$, $16$ est absent. Comme $\dfrac{16}{80}=\dfrac15$ et $100\cdot\dfrac15=20$, les élèves absents sont $20\%$ du groupe. Les élèves présentent le numéro $80-16=64$, c’est-à-dire $80\%$, parce que $\dfrac{64}{80}=\dfrac45$.

Les deux pourcentages ont le même $Q=80$ total que le dénominateur et leur somme est $100\%$. Chacun est le pourcentage complémentaire de l’autre, c’est-à-dire celui nécessaire pour atteindre $100\%$. Dans la figure, la section pour les étudiants présents est quatre fois plus longue que celle pour les étudiants absents, tout comme $80\%$ est quatre fois $20\%$.

::struttura{riferimento=0 poligoni="0,0 8,0 8,0.9 0,0.9;8,0 10,0 10,0.9 8,0.9" linee="8,0 8,0.9" etichette="4,1.25,64 présents;9,1.25,16 absents;4,0.4,80%;9,0.4,20%" titolo="Le total de 80 est divisé en deux groupes. La longueur des deux sections est proportionnelle à leur pourcentage"}

Pour le pourcentage de deux groupes réunis, sans personne en commun, les parties sont additionnées et les totaux additionnés. Dans le premier groupe $6$ les personnes de $20$ prennent part, c’est-à-dire $30\%$. Dans le second, les personnes $18$ de $30$ prennent part, c’est-à-dire $60\%$. Dans l’ensemble, $6+18=24$ personnes sur $20+30=50$ participent, donc le pourcentage global est

$$
100\cdot\frac{6+18}{20+30}=100\cdot\frac{24}{50}=48.
$$

La moyenne arithmétique de deux chiffres est leur somme divisée par deux. La moyenne arithmétique de $30\%$ et $60\%$ est de $45\%$ et diffère de $48\%$, car elle donne un poids égal à deux groupes avec un nombre de personnes différent.

Les pourcentages des différents groupes servent de contrôle. Au moins $30\%$ des personnes de chaque groupe participent, donc au moins $30\%$ participent aux deux groupes réunis. De même, au plus $60\%$ participe à chaque groupe, de sorte que le pourcentage global se situe entre $30\%$ et $60\%$. La valeur $48\%$ est plus proche de $60\%$ car le groupe avec $60\%$ est le plus grand.
:::

:::esempio{titolo="Points de pourcentage et évolution relative"}
Une part, c’est-à-dire une partie du total exprimé en pourcentage, passe de $40\%$ à $50\%$. La différence entre les deux pourcentages est de $50-40=10$ et est mesurée en **Pourcentage**.

Le **changement relatif** est la différence divisée par la valeur de départ. En pourcentage, il est multiplié par $100$.

$$
100\cdot\frac{50-40}{40}=100\cdot\frac{10}{40}=100\cdot\frac14=25.
$$

La part a donc augmenté de $25\%$ de sa valeur initiale. Comme un chèque, $40\cdot1.25=50$.
:::

## Variations successives et retour à la valeur initiale<span id="changements-successifs-et-récupération-de-la-valeur-originale"></span>

::::teorema{#variazioni-successive titolo="Produit des coefficients multiplicateurs"}
Un prix de $200$ euros augmente de $10\%$. Le $10\%$ de $200$ est $20$, donc le nouveau prix est $200+20=220$ euros. Le même résultat est obtenu avec une seula multiplication, $200\cdot1.1=220$. Le nombre $1.1$ est le **facteur de variation**, c’est-à-dire le nombre par lequel la valeur initiale est multipliée pour obtenir le dernier.

Pour une quantité positive $Q$, les formules suivantes sont retenues.

- Une augmentation de $p\%$ donne $Q\left(1+\dfrac p{100}\right)$.
- Une diminution de $p\%$, avec $0\le p\le100$, donne $Q\left(1-\dfrac p{100}\right)$.

En deux variations successives, la seconde est calculée sur la valeur déjà modifiée par la première. Chaque facteur multiplie la valeur obtenue jusqu’à ce point, de sorte que le facteur global est le produit des deux facteurs.

:::dimostrazione
La hausse ajoute à $Q$ son $p\%$, c’est-à-dire le montant $Q\cdot\dfrac p{100}$. La nouvelle valeur est $Q+Q\cdot\dfrac p{100}$. Le facteur $Q$ apparaît dans les deux termes et est pris en compte, donnant $Q\left(1+\dfrac p{100}\right)$.

Dans une diminution, le même montant est soustrait. La nouvelle valeur est $Q-Q\cdot\dfrac p{100}=Q\left(1-\dfrac p{100}\right)$.

Pour deux changements successifs, que $a$ et $b$ soient les deux facteurs. Après le premier changement, la valeur est $Qa$. Le deuxième changement multiplie cette valeur par $b$ et donne $(Qa)b=Q(ab)$.
:::
::::

:::esempio{titolo="Une augmentation et une diminution du même pourcentage"}
Commencez par $100$. L’augmentation de $10\%$ donne $100\cdot1.1=110$. La diminution subséquente de $10\%$ est calculée sur $110$ et s’élève à $11$, donc le résultat est $110-11=99$.

En réversant l’ordre, la diminution de $10\%$ conduit d’abord à $90$. L’augmentation de $10\%$ est calculée sur $90$ et s’élève à $9$, donc le résultat est encore $99$. La valeur finale est la même car dans les deux cas, le facteur global est $1.1\cdot0.9=0.99$.

Dans la figure, les deux chemins commencent à partir de $100$, passent par les valeurs intermédiaires $110$ et $90$, et les deux arrivent à $99$.

::grafico{xmin=-0.45 xmax=2.65 ymin=85 ymax=115 nomi="étape,valeur" linee="0,100 1,110 2,99;0,100 1,90 2,99" punti="0,100,pieno;1,110,pieno;1,90,pieno;2,99,pieno" etichette="1.02,112.5,110;1.02,87.6,90;2.28,97.6,99" titolo="À partir de 100, les changements de 10% conduisent à 99 à travers deux valeurs intermédiaires différentes"}

Pour récupérer la valeur initiale, la valeur finale est divisée par le facteur de variation. Une réduction est une réduction du prix. Si une réduction de $20\%$ porte le prix à $64$ euros, le facteur est $1-\dfrac{20}{100}=\dfrac{80}{100}=\dfrac45$. La division par $\dfrac45$ est la même que la multiplication par la réciproque $\dfrac54$, de sorte que le prix initial est

$$
64\cdot\frac54=80\ \text{euros}.
$$

Revenir de $64$ à $80$ euros signifie ajouter $16$ euros. Par rapport au nouveau prix de $64$ euros, la hausse est de $\dfrac{16}{64}=\dfrac14$, c’est-à-dire $25\%$. La réduction de $20\%$ est donc annulée par une augmentation de $25\%$, car les deux pourcentages sont calculés sur des prix différents.
:::

:::attenzione
Une diminution de $100\%$ a un facteur $1-\dfrac{100}{100}=0$. Chaque valeur initiale devient zéro, par exemple $50$ et $80$. La valeur de départ ne peut donc être obtenue à partir de la seule valeur finale.
:::

## Échelles, conversions et mesures d’aire<span id="échelles-conversions-et-mesures-de-surface"></span>

:::definizione{#scale titolo="Rapport entre la mesure de dessin et la mesure réelle"}
L’**échelle** d’une carte ou d’un dessin est le rapport d’une longueur sur le dessin à la longueur réelle correspondante, mesurée dans la même unité. Dans une échelle de $1:k$, avec $k>0$, une unité sur le dessin correspond à des unités $k$ du même type en réalité.

À l’échelle $1:50000$, un centimètre sur la carte correspond à $50000\,\mathrm{cm}$ en réalité. Un mètre contient $100$ centimètres et un kilomètre contient $1000$ mètres, donc

$$
50000\,\mathrm{cm}=\frac{50000}{100}\,\mathrm m=500\,\mathrm m=0.5\,\mathrm{km}.
$$

Six centimètres sur la carte correspondent donc à $6\cdot0.5\,\mathrm{km}=3\,\mathrm{km}$.

Dans l’autre sens, pour savoir combien de temps une distance réelle de $2\,\mathrm{km}$ est sur la carte, il est d’abord écrit en centimètres. Cela donne $2\,\mathrm{km}=2000\,\mathrm m=200000\,\mathrm{cm}$. La division par $50000$ donne $\dfrac{200000}{50000}=4$, c’est-à-dire $4\,\mathrm{cm}$ sur la carte.

Dans la figure, $c$ est la longueur sur la carte en centimètres et $d$ est la distance réelle en kilomètres. Les deux quantités sont directement proportionnelles, avec $d=0.5\,c$. Les deux points marqués sont ceux déjà calculés.

::grafico{f="0.5*x" xmin=-0.35 xmax=7.2 ymin=-0.35 ymax=4.1 nomi="c,d" legenda="d=0.5c" punti="4,2,pieno;6,3,pieno" segmenti="4,0,4,2;0,2,4,2;6,0,6,3;0,3,6,3" titolo="À l’échelle $1:50000$, chaque centimètre $c$ sur la carte correspond à un demi-kilomètre de la distance réelle $d$"}
:::

:::esempio{titolo="Du rapport des longueurs au rapport des aires"}
Sur un plan établi à l’échelle $1:200$, un rectangle mesure $3\,\mathrm{cm}$ par $5\,\mathrm{cm}$. Chaque longueur réelle est $200$ fois celle du dessin, de sorte que les côtés réels sont

$$
3\,\mathrm{cm}\cdot200=600\,\mathrm{cm}=6\,\mathrm m,\qquad
5\,\mathrm{cm}\cdot200=1000\,\mathrm{cm}=10\,\mathrm m.
$$

La surface d’un rectangle est le produit de ses deux côtés. La aire réelle est de $6\,\mathrm m\cdot10\,\mathrm m=60\,\mathrm{m}^2$ (mètres carrés).

Le même résultat est obtenu à partir de l’aire du dessin, qui est $3\,\mathrm{cm}\cdot5\,\mathrm{cm}=15\,\mathrm{cm}^2$ (centimètres carrés). Les deux membres sont multipliés par $200$, donc l’aire est multipliée par $200\cdot200=200^2=40000$.

$$
15\,\mathrm{cm}^2\cdot200^2=15\,\mathrm{cm}^2\cdot40000=600000\,\mathrm{cm}^2.
$$

Un mètre carré est un carré avec un côté de $100\,\mathrm{cm}$, donc il contient $100\cdot100=10000$ centimètres carrés. La division donne $\dfrac{600000}{10000}=60$, c’est-à-dire $60\,\mathrm{m}^2$.
:::
