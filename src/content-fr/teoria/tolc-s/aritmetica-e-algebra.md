---
titolo: "Arithmétique et algèbre pour le TOLC-S"
sommario: "Travailler sur les nombres, les rapports et les puissances. Résoudre des équations et des inéquations à l’aide d’exemples, en précisant les conditions d’existence et en interprétant les résultats."
---

## Nombres rationnels et calcul exact

:::definizione{#numeri-razionali titolo="Fractions et modes de représentation"}
Les **entiers** sont des $0,1,2,3,\dots$ et leurs contraires $-1,-2,-3,\dots$ A **fraction** $\dfrac ab$ indique la division d’un entier par un autre : $a$ est les **numérateur** et $b$ est les **dénominateur**, qui est non nul (en symboles, $b\ne0$). Le dénominateur indique combien de parties égales l’unité est divisée en ; le numérateur indique combien de ces parties sont prises. Une heure divisée en parties égales de $4$ donne des parties de $15$ minutes, donc $\dfrac34$ d’une heure est $3\cdot15=45$ minutes. Un **nombre rationnel** est un nombre qui peut être écrit en fraction.

Le fait de multiplier ou de diviser le numérateur et le dénominateur par le même nombre non nul donne une fraction **équivalentes** qui représente le même nombre :
$$
\frac34=\frac{3\cdot5}{4\cdot5}=\frac{15}{20},\qquad
\frac{18}{24}=\frac{18\div6}{24\div6}=\frac34.
$$
Une fraction est **irréductible** lorsque son numérateur et son dénominateur n’ont pas de diviseur commun supérieur à un, comme pour $\dfrac34$. L’exécution de la division donne la forme décimale : $3\div4=0.75$.

Deux fractions sont comparées après les avoir écrites avec le même dénominateur positif, parce que celui avec le numérateur plus grand est plus grand. Pour $\dfrac58$ et $\dfrac7{12}$, un dénominateur commun est $24$ :
$$
\frac58=\frac{5\cdot3}{8\cdot3}=\frac{15}{24},\qquad
\frac7{12}=\frac{7\cdot2}{12\cdot2}=\frac{14}{24}.
$$
Comme $15>14$, il s’ensuit que $\dfrac58>\dfrac7{12}$. Si les dénominateurs sont positifs, la même comparaison est lue à partir des **produits en croix** $5\cdot12=60$ et $7\cdot8=56$, qui sont les numérateurs des deux fractions écrites avec le dénominateur $8\cdot12=96$.
:::

:::teorema{#operazioni-frazioni titolo="Opérations sur les fractions"}
- **Somme et différence.** Avec le même dénominateur, les numérateurs sont ajoutés : $\dfrac27+\dfrac37=\dfrac57$. Avec différents dénominateurs, les fractions sont d’abord réécrites avec le même dénominateur.
- Les numérateurs **Produit.** sont multipliés ensemble, et les dénominateurs sont ainsi.
- **Quotient**, c’est-à-dire le résultat d’une division. La **inverse** d’une fraction non nulle est obtenue par échange de son numérateur et de son dénominateur : la réciproque de $\dfrac45$ est $\dfrac54$. La division par une fraction équivaut à la multiplication par sa réciproque.

Par exemple,
$$
\begin{aligned}
\frac12+\frac13&=\frac{1\cdot3}{2\cdot3}+\frac{1\cdot2}{3\cdot2}=\frac36+\frac26=\frac56,\\[6pt]
\frac23\cdot\frac45&=\frac{2\cdot4}{3\cdot5}=\frac8{15},\\[6pt]
\frac23\div\frac45&=\frac23\cdot\frac54=\frac{10}{12}=\frac56.
\end{aligned}
$$
Avec les lettres, pour $b\ne0$ et $d\ne0$, les mêmes règles sont les suivantes :
$$
\frac ab+\frac cd=\frac{ad+bc}{bd},\qquad
\frac ab\cdot\frac cd=\frac{ac}{bd},\qquad
\frac ab\div\frac cd=\frac{ad}{bc}\quad(c\ne0).
$$
La dernière formule nécessite également $c\ne0$, car la fraction $\dfrac cd$ par laquelle on divise n’est pas zéro seulement si son numérateur est. Dans un produit, un numérateur et un dénominateur avec un diviseur commun sont simplifiés avant de multiplier : dans $\dfrac49\cdot\dfrac38$, on divise $4$ et $8$ par $4$, puis $3$ et $9$ par $3$, laissant $\dfrac13\cdot\dfrac12=\dfrac16$.
:::

:::esempio{titolo="Priorités opératoires et estimation"}
Les opérations entre parenthèses sont effectuées d’abord, puis les multiplications et les divisions, enfin les additions et les soustractions. Dans $\left(2-\dfrac34\right)\div\dfrac56$, la différence est donc calculée en premier, en écrivant $2$ comme $\dfrac84$ :
$$
\begin{aligned}
\left(2-\frac34\right)\div\frac56
&=\left(\frac84-\frac34\right)\div\frac56\\[6pt]
&=\frac54\div\frac56\\[6pt]
&=\frac54\cdot\frac65\\[6pt]
&=\frac{30}{20}=\frac32.
\end{aligned}
$$
Le nombre $\dfrac56$ par lequel on divise est positif et inférieur à un, de sorte que le quotient dépasse $\dfrac54=1.25$, comme $\dfrac32=1.5$. Cette estimation permet de vérifier que le résultat est plausible ; la valeur exacte reste celle calculée avec des fractions.
:::

:::osservazione{#decimali titolo="Écritures décimales finies et périodiques"}
Un **nombre premier** est un entier plus grand que celui qui n’est divisible que par un et par lui-même : $2,3,5,7,11,\dots$ Chaque entier plus grand qu’un est un produit de nombres premiers, son **facteurs premiers** : $40=2\cdot2\cdot2\cdot5$.

La forme décimale d’une fraction en termes les plus bas est **finie**, c’est-à-dire avec un nombre fini de chiffres après la décimale, lorsque le dénominateur n’a que les principaux facteurs $2$ et $5$. Dans ce cas, une fraction équivalente a un dénominateur $10$, $100$, $1000$ ou une autre puissance de dix. Le multipliage du dénominateur $40$ par $25=5\cdot5$ donne $1000$ :
$$
\frac7{40}=\frac{7\cdot25}{40\cdot25}=\frac{175}{1000}=0.175.
$$
Si le dénominateur possède un facteur premier autre que $2$ et $5$, la division ne s’arrête jamais. Un groupe de chiffres, appelé **période**, se répète indéfiniment. Le bloc est marqué par une barre : $\dfrac13=0.333\dots=0.\overline3$.

Pour convertir une décimale répétée en fraction, on multiplie par la puissance de dix qui déplace la décimale par un bloc. Dans $z=0.\overline{27}=0.272727\dots$, le bloc a deux chiffres, donc un multiplie par $100$ :
$$
\begin{aligned}
100z&=27.272727\dots=27+z\\
100z-z&=27\\
99z&=27\\
z&=\frac{27}{99}=\frac3{11}.
\end{aligned}
$$
La décimale de fin $0.27=\dfrac{27}{100}$ est un nombre différent de $0.\overline{27}$.
:::

## Divisibilité, restes et approximations

:::definizione{#divisibilita titolo="Diviseurs communs et multiples communs"}
Comme $12=3\cdot4$, le nombre $3$ est un **diviseur** de $12$ et $12$ est un **multiple** de $3$. Un entier positif $d$ divise un entier $n$ lorsque $n=d\cdot q$ pour un entier $q$, c’est-à-dire lorsqu’il divise $n$ par $d$ ne laisse pas de reste.

- Le **plus grand commun diviseur** de deux entiers positifs, indiqué ici par $\operatorname{PGCD}$, est le plus grand entier qui divise les deux. Les diviseurs communs de $12$ et $18$ sont $1,2,3,6$, de sorte que leur plus grand diviseur commun est $6$.
- Le **plus petit commun multiple**, indiqué ici par $\operatorname{PPCM}$, est le plus petit multiple positif des deux. Les multiples de $18$ sont $18,36,54,\dots$ et le premier qui est aussi un multiple de $12$ est $36$.

Pour les grands nombres, on utilise la décomposition en facteurs premiers, en écrivant des facteurs répétés comme des puissances dont l’exposant compte les répétitions : $12=2\cdot2\cdot3=2^2\cdot3$ et $18=2\cdot3\cdot3=2\cdot3^2$. Le plus grand diviseur commun est le produit des facteurs principaux communs, chacun avec l’exposant plus petit. Le multiple le moins commun est le produit de tous les facteurs principaux présents, chacun avec l’exposant plus grand :
$$
\operatorname{PGCD}(12,18)=2\cdot3=6,\qquad
\operatorname{PPCM}(12,18)=2^2\cdot3^2=36.
$$
Le plus grand diviseur commun est utilisé pour des groupes égaux sans rien laisser au-dessus : stylos rouges $12$ et stylos bleus $18$ remplir à tout le plus des packs identiques $6$. Le multiple le moins commun est utilisé pour les coïncidences : deux bus qui circulent toutes les $12$ et toutes les $18$ minutes qui partent ensemble le font à nouveau après $36$ minutes.
:::

:::definizione{#divisione-resto titolo="Division euclidienne"}
Le nombre $7$ entre dans $26$ trois fois avec les unités $5$ restantes, donc $26=7\cdot3+5$. Le nombre $3$ est le **quotient** et $5$ le **reste**. Division avec le reste d’un entier $a$ par un entier positif $b$ est l’expression
$$
a=bq+r,\qquad 0\le r<b,
$$
où $q$ et $r$ sont des entiers et le symbole $\le$ est lu « inférieur ou égal à ». Le reste est donc positif ou nul et est inférieur au diviseur ; avec cette condition, le quotient et le reste sont déterminés de façon unique.

Pour diviser $-26$ par $7$, on prend le plus grand multiple de $7$ n’excédant pas $-26$, à savoir $-28=7\cdot(-4)$. Comme $-26=-28+2$, le quotient est $-4$ et le reste est $2$.

Le reste d’un produit correspond au reste du produit des autres facteurs. En division par $7$, les numéros $9$ et $10$ ont les restes $2$ et $3$, et leur produit $90=7\cdot12+6$ a le reste $6=2\cdot3$. Cette propriété donne le **reste de la division d’une puissance** sans calculer la puissance. Pour le reste de $3^6$ en division par $7$, on part de $3^2=9$, qui a le reste de $2$. Comme $3^6=(3^2)^3$, le reste de $3^6$ est celui de $2^3=8$, à savoir $1$. Le calcul direct le confirme, parce que $3^6=729=7\cdot104+1$.
:::

:::attenzione
L’égalité $-26=7\cdot(-3)-5$ est également vrai, mais $-5$ est négatif et ne satisfait pas $0\le r<7$, ce n’est donc pas le reste.
:::

:::osservazione{#stime titolo="Estimations et précision"}
**Arrondi au dixième** signifie remplacer un nombre par le multiple le plus proche de $0.1$, c’est-à-dire le nombre le plus proche par un chiffre décimal. **Troncature au dixième** vers zéro signifie supprimer les chiffres après le premier chiffre décimal. Le nombre $-2.76$ se situe entre $-2.8$ et $-2.7$ ; il est $0.04$ du premier et $0.06$ du second, donc arrondi au dixième le plus proche donne $-2.8$. La troncation supprime le chiffre $6$ et donne $-2.7$.

Supposons que le côté d’un carré mesure entre $4.9$ et $5.1$ centimètres. Sur deux nombres positifs, le plus grand a le plus grand carré, donc l’aire se situe entre
$$
4.9^2=24.01\qquad\text{et}\qquad5.1^2=26.01
$$
centimètres carrés. De cette façon, un résultat est limité sans connaître chaque chiffre des données.
:::

## Rapports, proportions et pourcentages

:::definizione{#rapporti titolo="Rapport et quantité totale"}
Le **rapport** de deux quantités de même nature est le quotient du premier par le second. Si deux actions sont dans le rapport $5$ à $3$, la première contient des parties égales de $5$ et la seconde $3$. Écrire $k>0$ pour la valeur d’une partie, les actions sont $5k$ et $3k$ et le total est $8k$. Pour diviser $96$ euros dans ce rapport, $k$ se trouve en premier :
$$
8k=96,\qquad k=\frac{96}8=12,\qquad 5k=60,\qquad 3k=36.
$$

Une **proportion** est l’égalité de deux rapports. Il est écrit $a:b=c:d$ et signifie $\dfrac ab=\dfrac cd$, avec $b$ et $d$ non nul. Par exemple, $6:4=9:6$, car les deux rapports sont égaux à $1.5$. Les expressions de chaque côté du signe $=$ sont les **côtés** de l’égalité. Multiplier les deux côtés par $bd$ donne $ad=bc$, c’est-à-dire que le produit des extrêmes $a$ et $d$ est égal au produit des moyennes $b$ et $c$ (dans l’exemple, $6\cdot6=4\cdot9=36$).

Sur une carte à l’échelle de $1$ à $250$, $1\,\mathrm{cm}$ sur le dessin correspond à $250\,\mathrm{cm}$ en réalité. Pour un segment de $7.2\,\mathrm{cm}$ sur le dessin, la longueur réelle $x$ satisfait $1:250=7.2:x$, c’est-à-dire $1\cdot x=250\cdot7.2$, donc
$$
x=250\cdot7.2\,\mathrm{cm}=1800\,\mathrm{cm}=18\,\mathrm{m}.
$$
Dans un problème d’échelle, les deux longueurs sont exprimées dans la même unité.

Deux quantités sont **directement proportionnelles** lorsque leur rapport reste constant, comme la longueur sur le dessin et la longueur réelle dans une échelle. Ils sont **inversement proportionnelles** lorsque leur produit reste constant : si l’un double, l’autre est réduit de moitié. Trois robinets identiques remplissent un réservoir en $8$ heures, donc le travail total est $3\cdot8=24$ heures de robinet. Avec quatre touches, le temps $t$ satisfait $4\cdot t=24$, donc
$$
t=\frac{24}{4}=6\ \text{heures}.
$$
Le nombre de robinets a augmenté et le temps a diminué.
:::

:::teorema{#percentuali titolo="Variations en pourcentage"}
Le symbole $\%$ est libellé comme suit : « pourcentage » signifie « divisé par cent » : $12\%=\dfrac{12}{100}=0.12$. $12\%$ de $50$ est donc $50\cdot\dfrac{12}{100}=6$, et $r\%$ d’une quantité $P$ est $P\cdot\dfrac r{100}$.

Si $50$ euros augmentent de $12\%$, la nouvelle valeur est
$$
50+50\cdot0.12=50\cdot(1+0.12)=50\cdot1.12=56 .
$$
Une augmentation de $r\%$ multiplie donc la quantité $P$ par $1+\dfrac r{100}$, et une diminution de $r\%$ multiplie par $1-\dfrac r{100}$. Ce multiplicateur est le **coefficient multiplicateur**. La valeur initiale est récupérée en divisant la valeur finale par le facteur : $56$ euros après une augmentation de $12\%$ correspond à $56\div1.12=50$ euros initialement.

Le **taux de variation** d’une valeur initiale positive $P$ à une valeur finale $Q$ est
$$
\frac{Q-P}{P}\cdot100\%.
$$
Le dénominateur est la valeur initiale, à laquelle le changement est mesuré. De $50$ à $56$ euros, le changement est $\dfrac{56-50}{50}\cdot100\%=12\%$.
:::

:::esempio{titolo="Deux variations successives"}
Un prix de $80$ euros augmente de $20\%$ puis diminue de $20\%$. La deuxième modification s’applique à la valeur déjà augmentée :
$$
\begin{aligned}
80\cdot1.20&=96,\\
96\cdot0.80&=76.80.
\end{aligned}
$$
Le prix final est inférieur à $80$ euros, car la hausse est de $20\%$ de $80$ euros, à savoir $16$ euros, et la réduction est de $20\%$ de $96$ euros, à savoir $19.20$ euros. Le facteur global est $1.20\cdot0.80=0.96=1-\dfrac4{100}$, de sorte que les deux changements ensemble sont équivalents à une diminution de $4\%$.
:::

## Puissances et notation scientifique

:::teorema{#potenze titolo="Propriétés des puissances"}
La **puissance** $a^n$, avec $n$ un entier positif, est le produit de facteurs $n$ égaux à $a$. Le nombre $a$ est la **base** et $n$ l’**exposant**. Par exemple $2^3=2\cdot2\cdot2=8$. Le comptage des facteurs donne trois règles :
$$
\begin{aligned}
2^3\cdot2^2&=(2\cdot2\cdot2)\cdot(2\cdot2)=2^5,\\[4pt]
\frac{2^5}{2^2}&=\frac{2\cdot2\cdot2\cdot2\cdot2}{2\cdot2}=2^3,\\[4pt]
(2^3)^2&=2^3\cdot2^3=2^6.
\end{aligned}
$$
Les exposants sont ajoutés dans un produit de puissances ayant la même base, soustraits dans un quotient et multipliés dans une puissance d’une puissance.

Pour une base $a\ne0$ on définit $a^0=1$ et $a^{-n}=\dfrac1{a^n}$, de sorte que la règle du quotient soit valable pour chaque paire d’exposants : $\dfrac{2^3}{2^3}=1=2^{3-3}$ et $\dfrac{2^2}{2^5}=\dfrac1{2^3}=2^{2-5}$. La condition $a\ne0$ est nécessaire dans les quotients et avec des exposants nuls ou négatifs, car ces cas impliquent la division par $a$. Pour les exposants entiers $m$, $n$ et une base $a\ne0$, donc,
$$
a^ma^n=a^{m+n},\qquad
\frac{a^m}{a^n}=a^{m-n},\qquad
(a^m)^n=a^{mn},\qquad
a^{-n}=\frac1{a^n}.
$$
Une base négative élevée à un exposant pair donne un résultat positif, car les signes moins annulent par paires. Si l’exposant est impair, le résultat est négatif.
$$
(-2)^4=(-2)(-2)(-2)(-2)=16,\qquad(-2)^3=(-2)(-2)(-2)=-8.
$$
:::

:::attenzione
Dans l’expression $-2^4$, l’exposant ne s’applique qu’à $2$, donc $-2^4=-(2\cdot2\cdot2\cdot2)=-16$. Le résultat $16$ est obtenu à partir de $(-2)^4$, où la base est $-2$.
:::

:::definizione{#notazione-scientifica titolo="Ordre de grandeur et puissances de dix"}
Le **notation scientifique** d’un nombre positif est l’expression $c\cdot10^n$, avec $1\le c<10$ et $n$ un entier. Le facteur $c$ contient les chiffres du nombre ; la puissance $10^n$ indique son **ordre de grandeur** :
$$
5300=5.3\cdot10^3,\qquad 0.00012=1.2\cdot10^{-4}.
$$
Multiplier $5.3$ par $10^3=1000$ déplace la virgule trois endroits à droite ; multiplier $1.2$ par $10^{-4}=\dfrac1{10000}$ déplace quatre endroits à gauche.

Dans un produit, les facteurs numériques sont multipliés et les exposants ajoutés ; si le facteur obtenu ne se situe pas entre $1$ et $10$, il est réécrit :
$$
\begin{aligned}
(4\cdot10^{-2})(3\cdot10^{-3})
&=(4\cdot3)\cdot10^{-2+(-3)}\\
&=12\cdot10^{-5}\\
&=1.2\cdot10\cdot10^{-5}\\
&=1.2\cdot10^{-4}.
\end{aligned}
$$
Deux nombres ayant la même puissance de dix sont comparés à travers leurs facteurs numériques : $3\cdot10^5<7\cdot10^5$. Si les puissances sont différents, un nombre est réécrit avec l’exposant de l’autre : $2\cdot10^6=20\cdot10^5$, donc $2\cdot10^6>9\cdot10^5$, même si $2<9$.
:::

:::osservazione
Le $n$-th **racine** d’un nombre positif $a$, indiqué par $\sqrt[n]{a}$, est le nombre positif dont la puissance $n$-th est $a$ ; le nombre $n$ est l’**indice** de la racine. Par exemple $\sqrt[4]{16}=2$, parce que $2^4=16$. Pour $n=2$ on écrit $\sqrt a$.

Un exposant fractionnaire indique une racine. Pour $a>0$, on définit $a^{\frac1n}=\sqrt[n]{a}$, de sorte que la règle d’une puissance reste toujours : $\left(9^{\frac12}\right)^2=9^{\frac12\cdot2}=9$, et en effet $9^{\frac12}=\sqrt9=3$. Pour $m$ un entier et $n$ un entier positif,
$$
a^{\frac mn}=\left(\sqrt[n]{a}\right)^m=\sqrt[n]{a^m}\qquad(a>0).
$$
Par exemple, calculer la racine d’abord,
$$
16^{\frac34}=\left(\sqrt[4]{16}\right)^3=2^3=8.
$$
Avec une base positive toutes les racines existent et les règles des puissances tiennent. Avec une base négative, l’existence de la racine dépend de la parité de l’indice, de sorte que chaque cas est coché séparément.
:::

## Racines et valeur absolue

:::definizione{#radici titolo="Racine principale"}
La **racine carrée** d’un nombre $a\ge0$, indiqué par $\sqrt a$, est le nombre positif ou zéro dont le carré est $a$. Le symbole $\ge$ est lu « plus grand que ou plus grand que » et le nombre $a$ sous le signe racine est le **radicande**. Deux nombres ont le carré $9$, à savoir $3$ et $-3$, parce que $3^2=9$ et $(-3)^2=9$. Le symbole $\sqrt9$ n’indique que $3$.

C’est pour cette raison que $\sqrt{(-3)^2}=\sqrt9=3$. Pour chaque $x$ on a $\sqrt{x^2}=|x|$, où la valeur absolue $|x|$ est $x$ elle-même si $x\ge0$ et $-x$ si $x<0$.

Avec un indice impair, la racine existe aussi pour un radican négatif : $\sqrt[3]{-8}=-2$, parce que $(-2)^3=-8$. Avec un indice pair, le radican est positif ou zéro, car une puissance avec un exposant pair n’est jamais négative.

Pour $a,b\ge0$, la racine d’un produit est le produit des racines, $\sqrt{ab}=\sqrt a\,\sqrt b$. Avec cette règle, une racine est simplifiée lorsque le radicande contient un facteur qui est un carré :
$$
\sqrt{72}=\sqrt{36\cdot2}=\sqrt{36}\cdot\sqrt2=6\sqrt2.
$$
Deux termes avec la même racine sont ajoutés comme multiples de la même quantité : $6\sqrt2-3\sqrt2=(6-3)\sqrt2=3\sqrt2$.
:::

:::attenzione
La règle du produit n’a pas de contrepartie pour les sommes. En effet $\sqrt{9+16}=\sqrt{25}=5$, alors que $\sqrt9+\sqrt{16}=3+4=7$.
:::

:::esempio{#razionalizzazione titolo="Rendre un dénominateur rationnel"}
**Rendre rationnel** une fraction signifie écrire une fraction équivalente sans racines dans le dénominateur. Le numérateur et le dénominateur sont multipliés par le même nombre non nul, de sorte que la forme de la fraction change et que sa valeur ne change pas. Si le dénominateur est $\sqrt3$, on multiplie par $\sqrt3$, parce que $\sqrt3\cdot\sqrt3=3$ :
$$
\frac6{\sqrt3}=\frac{6\cdot\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{6\sqrt3}3=2\sqrt3.
$$
Si le dénominateur est la différence $\sqrt5-2$, on multiplie par la somme $\sqrt5+2$, appelée le **conjugué**, parce que dans le produit d’une différence et la somme des mêmes termes, seuls les carrés restent :
$$
\begin{aligned}
\frac1{\sqrt5-2}
&=\frac{1\cdot(\sqrt5+2)}{(\sqrt5-2)(\sqrt5+2)}\\[6pt]
&=\frac{\sqrt5+2}{\sqrt5\cdot\sqrt5+2\sqrt5-2\sqrt5-2\cdot2}\\[6pt]
&=\frac{\sqrt5+2}{5-4}\\[6pt]
&=\sqrt5+2.
\end{aligned}
$$
:::

:::definizione{#valore-assoluto titolo="Distance sur la droite réelle"}
Les **nombres réels**, dont le jeu est indiqué par $\mathbb R$, sont les nombres rationnels ainsi que les nombres ayant infiniment beaucoup de chiffres décimal et aucun bloc répétitif, comme $\sqrt2=1.41421\dots$ ; ils sont représentés comme des points d’une droite. La **valeur absolue** d’un nombre réel $x$, indiqué par $|x|$, est la distance de zéro du point représentant $x$. Les points $5$ et $-5$ sont à la fois à la distance $5$ de zéro, donc $|5|=5$ et $|-5|=5$. Comme formule, $|x|=x$ si $x\ge0$ et $|x|=-x$ si $x<0$ ; par exemple $|-5|=-(-5)=5$.

De même, $|x-a|$ est la distance entre les points $x$ et $a$ : entre $1$ et $3$, la distance est $|1-3|=|-2|=2$. Pour $r>0$, les points situés à une distance inférieure à $r$ de $a$ sont ceux situés entre $a-r$ et $a+r$ :
$$
|x-a|<r\quad\Longleftrightarrow\quad a-r<x<a+r.
$$
Le symbole $\Longleftrightarrow$ est lu « si et seulement si » et signifie que les deux énoncés sont vrais pour les mêmes valeurs de $x$. Les deux autres cas sont les suivants.

- L’égalité $|x-a|=r$ tient pour les deux points à la distance $r$ de $a$, à savoir $x=a-r$ et $x=a+r$.
- L’inégalité $|x-a|>r$ tient pour les points à distance supérieure à $r$, c’est-à-dire pour $x<a-r$ ou $x>a+r$.

Avec $\le$ et $\ge$ à la place de $<$ et $>$, les paramètres $a-r$ et $a+r$ sont également inclus. Pour $r=0$ l’égalité $|x-a|=0$ est vrai seulement pour $x=a$.

Le **milieu** entre deux points $a$ et $b$ de la droite est le point à la même distance des deux, et il est calculé comme la moyenne $\dfrac{a+b}{2}$. Entre $1$ et $5$, le point médian est $\dfrac{1+5}{2}=3$, qui est à la distance $2$ des deux, parce que $|3-1|=2$ et $|5-3|=2$.

Un **double inégalité** tel que $1\le|x-3|<2$ contient deux conditions à satisfaire ensemble : la distance de $x$ par rapport à $3$ est d’au moins $1$ et inférieure à $2$. La condition $|x-3|<2$ donne $1<x<5$. La condition $|x-3|\ge1$ donne $x\le2$ ou $x\ge4$. Les chiffres qui satisfont les deux sont ceux avec $1<x\le2$ ou $4\le x<5$.
:::

:::esempio{titolo="Distance à trois"}
L’énoncé $|x-3|<2$ demande les nombres à distance inférieure à $2$ de $3$. Avec $a=3$ et $r=2$, ils satisfont
$$
3-2<x<3+2,\qquad\text{c’est-à-dire}\qquad 1<x<5.
$$

Dans la figure, le graphique de $y=|x-3|$, droite brisée, se trouve sous la droite horizontale $y=2$ pour les coordonnées horizontales entre $1$ et $5$ ; l’**abscisse** d’un point est sa valeur de $x$. Les cercles creux marquent les deux paramètres, qui sont exclus.

::grafico{f="abs(x-3);2" xmin=-1 xmax=7 ymin=-0.5 ymax=5 punti="1,2,vuoto;5,2,vuoto" titolo="Les abscisses des points d’intersection délimitent l’intervalle des nombres situés à moins de deux unités de trois"}
:::

## Polynômes et factorisation

:::definizione{#polinomi titolo="Termes semblables et degré"}
Un **monôme** en $x$ est le produit d’un nombre et d’une puissance de $x$ avec un exposant entier positif ou zéro, comme $5x^2$, $-3x$ et $7=7x^0$. Le nombre est le **coefficient** du monôme et l’exposant de $x$ est son degré. Un **polynôme** est une somme de monômes, comme $2x^3-5x+1$. Un polynôme avec deux monômes est un binôme, un avec trois trinômes.

Deux monômes avec le même exposant sont **termes semblables** et sont ajoutés en ajoutant leurs coefficients : $3x^2+5x^2=8x^2$. Le **degré** d’un polynôme est l’exposant le plus élevé parmi ses monômes avec un coefficient non nul, après que des termes similaires ont été ajoutés. Le **terme constant** est le monôme du degré zéro, c’est-à-dire la valeur du polynôme pour $x=0$.

Dans le produit de deux polynômes chaque terme du premier est multiplié par chaque terme du second (propriété distributive), puis des termes semblables sont ajoutés.
$$
\begin{aligned}
(2x-3)(x+4)&=2x\cdot x+2x\cdot4-3\cdot x-3\cdot4\\
&=2x^2+8x-3x-12\\
&=2x^2+5x-12.
\end{aligned}
$$
Le résultat a le degré $2$ et le terme constant $-12$. Le coefficient de $x$ recueille les produits contenant $x$, à savoir $8x$ et $-3x$, et équivaut à $8-3=5$.

Dans l’exemple suivant, les termes du quatrième degré annulent, de sorte que le polynôme a le degré $1$ :
$$
\begin{aligned}
(x^2+1)(x^2-1)-x^4+5x&=x^4-x^2+x^2-1-x^4+5x\\
&=5x-1.
\end{aligned}
$$
:::

:::teorema{#scomposizioni titolo="Identités remarquables et facteurs communs"}
**Factorisation** un polynôme signifie l’écrire comme un produit de polynômes de moindre degré. Il sert à trouver les valeurs de $x$ auxquelles le polynôme est zéro, à étudier son signe et à simplifier les fractions. Il y a trois outils.

La première est **mise en facteur** un facteur commun à tous les termes. Dans $6x^2-15x$ les deux termes contiennent $3x$, parce que $6x^2=3x\cdot2x$ et $15x=3x\cdot5$. Donc $6x^2-15x=3x(2x-5)$.

La seconde consiste en la **identités remarquables**, deux identités, c’est-à-dire des égalités vraies pour chaque paire de nombres réels $a$, $b$, qui sont dérivés avec la propriété distributive :
$$
\begin{aligned}
(a+b)^2&=(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2,\\
(a-b)(a+b)&=a^2+ab-ba-b^2=a^2-b^2.
\end{aligned}
$$
Le terme $2ab$ du carré provient des deux produits égaux $ab$ et $ba$. Avec nombres, $13^2=(10+3)^2=100+2\cdot30+9=169$ et $13\cdot7=(10+3)(10-3)=100-9=91$. Lire de droite à gauche, les deux identités donnent la factorisation d’un polynôme : $x^2+6x+9=(x+3)^2$ et $x^2-9=(x-3)(x+3)$.

Le troisième concerne le trinôme $x^2+sx+p$, appelé **unitaire**, car le coefficient de $x^2$ est $1$. Comme
$$
(x+u)(x+v)=x^2+(u+v)x+uv,
$$
les facteurs trinômes comme $(x+u)(x+v)$ lorsque $u$ et $v$ sont deux nombres avec la somme $s$ et le produit $p$. Pour $x^2+x-20$, les nombres sont $5$ et $-4$, parce que $5+(-4)=1$ et $5\cdot(-4)=-20$. Par conséquent, $x^2+x-20=(x+5)(x-4)$.
:::

:::teorema{#cubi-resto titolo="Cubes et restes de divisions de polynômes"}
Le cube d’un binomial est obtenu en multipliant le carré par un autre facteur $a+b$ :
$$
\begin{aligned}
(a+b)^3&=(a+b)(a^2+2ab+b^2)\\
&=a^3+2a^2b+ab^2+a^2b+2ab^2+b^3\\
&=a^3+3a^2b+3ab^2+b^3.
\end{aligned}
$$
Le coefficient $3$ de $a^2b$ compte les trois façons de choisir $b$ parmi l’un des trois facteurs $a+b$. Par exemple $11^3=(10+1)^3=1000+300+30+1=1331$. La différence de deux cubes est calculée avec
$$
a^3-b^3=(a-b)(a^2+ab+b^2),
$$
qui est vérifié en élargissant le côté droit : $a^3+a^2b+ab^2-a^2b-ab^2-b^3=a^3-b^3$. Avec $a=x$ et $b=3$, on obtient $x^3-27=(x-3)(x^2+3x+9)$.

Comme pour les entiers, la division d’un $P(x)$ polynomial par le $x-c$ binomial, où $c$ est un nombre, a un quotient $Q(x)$ et un reste $r$, qui est un nombre :
$$
P(x)=(x-c)\,Q(x)+r.
$$
Pour $x=c$, le facteur $x-c$ est nul, donc $P(c)=0\cdot Q(c)+r=r$. Le reste est donc $P(c)$, c’est-à-dire la valeur du polynôme pour $x=c$, et il est trouvé sans effectuer la division. Pour $P(x)=x^3-x+2$ et $c=2$, le reste est $P(2)=2^3-2+2=8$.

Il s’ensuit que $x-c$ est un facteur de $P(x)$ exactement quand $P(c)=0$. Pour $P(x)=x^3-27$, on a $P(3)=27-27=0$, et en effet, diviser $x^3-27$ par $x-3$ donne le quotient $x^2+3x+9$ et le reste zéro.
:::

:::attenzione{#frazioni-algebriche titolo="Simplification et ensemble de définition"}
Une fraction est simplifiée en divisant le numérateur et le dénominateur par un **facteur**, c’est-à-dire une expression qui multiplie le numérateur entier et le dénominateur entier. Les sommards, c’est-à-dire les termes d’une somme, ne sont pas annulés. Avec nombres, $\dfrac{6\cdot5}{6\cdot7}=\dfrac57$, alors que $\dfrac{6+5}{6+7}=\dfrac{11}{13}$.

Dans la fraction
$$
\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3
$$
le facteur commun est $x-3$. Pour $x=3$, le dénominateur original est zéro et la fraction est non définie, de sorte que l’égalité tient pour $x\ne3$ et cette condition est écrite à côté du résultat. L’expression $x+3$ peut également être calculée pour $x=3$ en donnant $6$, alors que la fraction originale n’y est pas définie.

Dans la fraction $\dfrac{x+3}x$, la lettre $x$ du numérateur est un terme de la somme, donc elle n’est pas annulée. Pour $x=3$ la fraction est égale à $\dfrac{3+3}3=2$ ; annuler les deux lettres $x$ donnerait plutôt $3$.
:::

## Équations et systèmes linéaires

:::teorema{#equazioni-lineari titolo="Transformations équivalentes"}
Une **équation** est une égalité qui contient une lettre de valeur inconnue, le **inconnue**, habituellement indiqué par $x$. Une **solution** est une valeur de l’inconnu qui rend les deux côtés égaux ; résoudre l’équation signifie les trouver tous. Dans $2x+3=11$ la valeur $x=4$ est une solution, car $2\cdot4+3=11$.

Deux opérations transforment une équation en une autre avec les mêmes solutions, et servent à isoler l’inconnu :

- ajouter ou soustraire des deux côtés le même nombre, ou la même expression définie pour toutes les valeurs admissibles de l’inconnu ;
- multiplier ou diviser les deux côtés par le même nombre non nul.

$$
\begin{aligned}
2x+3&=11\\
2x+3-3&=11-3\\
2x&=8\\
x&=\frac82=4.
\end{aligned}
$$
Une équation **linéaire**, ou équation du premier degré, a la forme $ax+b=0$, où $a$ et $b$ sont donnés des nombres. Si $a\ne0$, soustrayant $b$ et divisant par $a$ donne la solution unique $x=-\dfrac ba$. Si $a=0$ l’équation se réduit à $b=0$, ce qui ne contient pas l’inconnu. Quand $b=0$ chaque nombre réel est une solution ; quand $b\ne0$ l’équation n’a pas de solutions.

Si l’inconnu apparaît dans un dénominateur, la **condition d’existence**, qui exclut les valeurs faisant le dénominateur zéro, est écrit en premier. Dans l’équation $\dfrac{x+2}{x-1}=3$, la condition est $x\ne1$. Multiplier les deux côtés par $x-1$ donne
$$
\begin{aligned}
x+2&=3(x-1)\\
x+2&=3x-3\\
2+3&=3x-x\\
5&=2x\\
x&=\frac52.
\end{aligned}
$$
Le produit est élargi, $x$ est soustrait des deux côtés, $3$ est ajouté aux deux côtés, et finalement ils sont divisés par $2$. La valeur $\dfrac52$ est différente de $1$, donc elle est acceptable, et elle satisfait à l’équation originale : le numérateur est égal à $\dfrac92$, le dénominateur $\dfrac32$ et $\dfrac92\cdot\dfrac23=3$.
:::

:::definizione{#sistemi titolo="Conditions à satisfaire simultanément"}
Un **système** est un ensemble d’équations qui doivent tenir ensemble ; il est écrit avec un support. Une solution d’un système dans les inconnues $x$ et $y$ est une paire de nombres $(x,y)$ qui satisfait toutes les équations. Dans le système
$$
\begin{cases}
x+y=7,\\
2x-y=5,
\end{cases}
$$
$y$ inconnu a des coefficients opposés, $1$ et $-1$. L’ajout des côtés gauche et droit élimine séparément $y$ :
$$
\begin{aligned}
(x+y)+(2x-y)&=7+5\\
3x&=12\\
x&=4.
\end{aligned}
$$
Substituer $x=4$ à la première équation donne $4+y=7$, donc $y=3$. La solution est la paire $(4,3)$, qui satisfait également la deuxième équation, parce que $2\cdot4-3=5$.

Une équation linéaire en $x$ et $y$ représente une ligne dans le plan, et les solutions du système sont les points communs aux deux lignes. Il y a trois cas.

- Les droites se rencontrent à un moment donné et il y a une solution, comme dans l’exemple.
- Les droites sont parallèles et distinctes et le système n’a pas de solutions, comme pour $x+y=7$ et $2x+2y=10$, où les coefficients des inconnus sont doublés et le terme constant n’est pas, de sorte que la deuxième équation est équivalente à $x+y=5$.
- Les droites coïncident et il y a infiniment de solutions, comme pour $x+y=7$ et $2x+2y=14$, où le terme constant est doublé aussi.
:::

:::esempio{titolo="Mettre un achat en équation"}
Dix-huit articles de deux types sont achetés, certains coûtant $2$ euros et les autres $4$ euros, pour $54$ euros au total. Soit $x$ soit le nombre d’articles coûtant $4$ euros. Les articles coûtant $2$ euros sont alors $18-x$. Le coût est de $4x$ euros pour le premier et de $2(18-x)$ euros pour le second, donc
$$
\begin{aligned}
4x+2(18-x)&=54\\
4x+36-2x&=54\\
2x+36&=54\\
2x&=18\\
x&=9.
\end{aligned}
$$
Il y a des articles $9$ de chaque type et le coût est de $9\cdot4+9\cdot2=54$ euros. L’inconnu est un certain nombre d’éléments, donc seul un entier entre $0$ et $18$ est accepté, comme $9$.
:::

## Équations du second degré et paramètres

:::teorema{#equazioni-quadratiche titolo="Discriminant et racines"}
Une équation **du second degré**, ou équation du second degré, a la forme $ax^2+bx+c=0$, où les coefficients $a$, $b$, $c$ sont donnés des nombres et $a\ne0$. Ses solutions sont également appelées **racines**.

Si le côté gauche est pris en compte, la **règle du produit nul** est utilisé : un produit est zéro exactement quand au moins un facteur est zéro. De $(x-2)(x-3)=0$ il s’ensuit que $x-2=0$ ou $x-3=0$, c’est-à-dire $x=2$ ou $x=3$.

Dans les autres cas, on calcule le **discriminant**, indiqué par la lettre grecque $\Delta$ (delta) :
$$
\Delta=b^2-4ac,\qquad x=\frac{-b\pm\sqrt\Delta}{2a}.
$$
La formule est dérivée en complétant le carré. Le symbole $\pm$ est lu « plus ou moins » et indique deux valeurs, une pour chaque signe. Le nombre de solutions dépend du signe de $\Delta$.

- Si $\Delta>0$ l’équation a deux solutions réelles distinctes.
- Si $\Delta=0$ les deux valeurs coïncident et il n’y a qu’une seule solution, appelée une double racine.
- Si $\Delta<0$ l’équation n’a pas de vraies solutions, car la racine carrée d’un nombre négatif n’existe pas.

Pour $x^2-5x+6=0$, les coefficients sont $a=1$, $b=-5$, $c=6$ :
$$
\begin{aligned}
\Delta&=(-5)^2-4\cdot1\cdot6=25-24=1,\\[4pt]
x&=\frac{-(-5)\pm\sqrt1}{2\cdot1}=\frac{5\pm1}2,\\[4pt]
x_1&=\frac{5-1}2=2,\qquad x_2=\frac{5+1}2=3.
\end{aligned}
$$
Si les racines sont $x_1$ et $x_2$, les facteurs polynômes comme $a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2$. La comparaison avec $ax^2+bx+c$ donne la somme et le produit des racines, sans les calculer :
$$
x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca.
$$
Dans l’exemple, $2+3=5$ et $2\cdot3=6$.
:::

:::esempio{titolo="Paramètre et racine double"}
Un **paramètre** est une lettre, différente de l’inconnu, qui représente un nombre fixe mais non spécifié. Dans $x^2-8x+k=0$ le paramètre est $k$ et les coefficients sont $a=1$, $b=-8$, $c=k$. Le discriminant vaut
$$
\Delta=(-8)^2-4\cdot1\cdot k=64-4k.
$$
L’équation a une double racine lorsque $\Delta=0$, c’est-à-dire lorsque $64-4k=0$, qui donne $4k=64$ et $k=16$. Pour $k=16$, l’équation est $x^2-8x+16=0$, à savoir $(x-4)^2=0$, et la seule solution est $x=4$.

Lorsque le paramètre apparaît dans le coefficient de $x^2$, pour les valeurs de paramètre qui font que le coefficient zéro est égal au degré au plus. Pour $k=0$, l’équation $kx^2-8x+16=0$ devient $-8x+16=0$, avec la solution $x=2$. La formule avec le discriminant nécessite $a\ne0$, donc ces valeurs sont examinées séparément, ainsi que toutes les valeurs de paramètre qui font également le coefficient de $x$ zéro.
:::

:::osservazione{#quadrato-completo titolo="Valeurs minimales et changements de variable"}
**Mise sous forme canonique** signifie réécrire un trinôme comme le carré d’un binôme plus un nombre. Dans $x^2-8x+21$ les termes $x^2-8x$ sont les deux premiers de l’extension $(x-4)^2=x^2-8x+16$, où $4$ est la moitié de $8$. Donc
$$
\begin{aligned}
x^2-8x+21&=(x^2-8x+16)+5\\
&=(x-4)^2+5.
\end{aligned}
$$
Le carré $(x-4)^2$ est positif ou zéro et égal à zéro seulement pour $x=4$. La valeur **minimum** du trinôme est donc $5$, obtenue pour $x=4$.

Une équation **bicarrée** ne contient que $x^4$, $x^2$ et le terme constant, comme $x^4-5x^2+4=0$. Poser $u=x^2$ donne $x^4=u^2$, et l’équation devient l’un des second degré dans le $u$ inconnu :
$$
\begin{aligned}
u^2-5u+4&=0\\
\Delta&=25-16=9\\
u&=\frac{5\pm3}2,\quad\text{c’est-à-dire}\quad u=1\ \text{ou}\ u=4.
\end{aligned}
$$
De $x^2=1$ on obtient $x=\pm1$ et de $x^2=4$ on obtient $x=\pm2$, donc il y a quatre solutions. Une valeur négative de $u$ ne donne aucune solution réelle, car $x^2$ n’est jamais négative.
:::

## Inéquations et étude des signes

:::teorema{#disequazioni titolo="Opérations et ordre"}
Une **inégalité** dans un inconnu est une comparaison entre deux côtés séparés par l’un des symboles $<$, $>$, $\le$, $\ge$. Ses solutions sont les valeurs de l’inconnu qui rendent la comparaison vraie. Le **sens** est la façon dont le symbole pointe.

Partons de l’inégalité vraie $2<5$. En ajoutant $3$ aux deux membres, on obtient $5<8$, et en multipliant les deux membres par $3$, on obtient $6<15$. Les deux inégalités obtenues sont vraies. Le multipliage par $-1$ donne $-2$ et $-5$, pour lesquels $-2>-5$ est maintenu, dans la direction opposée. Par conséquent :

- l’ajout ou la soustraction du même nombre des deux côtés préserve la direction ;
- le fait de multiplier ou de diviser par un nombre positif préserve la direction ;
- Le nombre de chiffres négatifs qui se multiplient ou se divisent inverse la direction.

Dans $-3x+6\le0$ on soustrait $6$ puis on divise par $-3$, en inversant la direction :
$$
\begin{aligned}
-3x+6&\le0\\
-3x&\le-6\\
x&\ge2.
\end{aligned}
$$
La valeur $x=2$ est incluse, car le symbole $\le$ permet l’égalité.

Une expression contenant l’inconnu, comme $x-4$, est positive pour certaines valeurs de $x$ et négative pour d’autres, donc se multipliant par elle laisse la direction indéterminée. Les inégalités avec les produits et les quotients sont donc résolues en étudiant le signe de chaque facteur. Les valeurs auxquelles les facteurs sont zéro divisent la droite en étirements, et sur chacun de ces facteurs, chaque facteur garde son signe.
:::

:::esempio{#segni-prodotti titolo="Signe d’un produit"}
L’inégalité à résoudre est $(x+3)(x-1)>0$. Un produit de deux nombres est positif s’il a le même signe et négatif sinon. Le facteur $x+3$ est **nul** pour $x=-3$, qui est son zéro, et est positif pour $x>-3$. Le facteur $x-1$ a le $x=1$ zéro et est positif pour $x>1$. Les deux zéros divisent la droite en trois tronçons, appelés **intervalles**. Le tableau comporte une colonne pour chaque intervalle et une ligne pour chaque facteur ; la dernière ligne indique le signe du produit, obtenu à partir des deux lignes ci-dessus.

| |$x<-3$|$-3<x<1$|$x>1$|
|---|:---:|:---:|:---:|
|$x+3$|$-$|$+$|$+$|
|$x-1$|$-$|$-$|$+$|
|$(x+3)(x-1)$|$+$|$-$|$+$|

Le produit est positif pour $x<-3$ ou $x>1$. Les valeurs $-3$ et $1$ sont exclues, car le produit est zéro et le symbole $>$ exclut l’égalité.

Dans la figure, les solutions sont les coordonnées horizontales des points où le graphique de $y=(x+3)(x-1)$ se situe au-dessus de l’axe horizontal.

::grafico{f="(x+3)*(x-1)" xmin=-5 xmax=3 ymin=-5 ymax=10 punti="-3,0;1,0" titolo="Le produit est strictement positif là où la courbe se situe au-dessus de l’axe des abscisses"}
:::

:::osservazione{#segni-frazioni titolo="Zéros, dénominateurs et intersections"}
Un quotient est positif lorsque son numérateur et son dénominateur ont le même signe, comme un produit. Les valeurs auxquelles le dénominateur est zéro sont toujours exclues, car le quotient n’y est pas défini. Pour $\dfrac{x+1}{x-4}\le0$, le numérateur est nul à $-1$ et le dénominateur à $4$.

| |$x<-1$|$-1<x<4$|$x>4$|
|---|:---:|:---:|:---:|
|$x+1$|$-$|$+$|$+$|
|$x-4$|$-$|$-$|$+$|
|quotient|$+$|$-$|$+$|

Le quotient est négatif entre $-1$ et $4$. À $x=-1$, il est nul, et le symbole $\le$ permet cette valeur. À $x=4$, il n’est pas défini. Les solutions sont donc les nombres avec $-1\le x<4$. Cet ensemble est écrit $[-1,4)$, où un crochet carré indique que le paramètre est inclus et un rond qu’il est exclu.

Un jeu sans point final sur un côté est écrit avec le symbole $\infty$ (infini) et un support rond : $x\ge2$ correspond à $[2,+\infty)$ et $x<-3$ à $(-\infty,-3)$. Le symbole $\in$ est lu « appartient à » et $\cup$ indique la **réunion** de deux ensembles. Les solutions $x<-3$ ou $x>1$ de l’exemple précédent sont écrites $x\in(-\infty,-3)\cup(1,+\infty)$. L’**ensemble vide**, sans éléments, est indiqué par $\varnothing$.

Lorsque le côté droit n’est pas zéro, comme dans $\dfrac{x+1}{x-4}\le2$, il est déplacé vers le côté gauche et une seule fraction est écrite, car la table de signe compare un quotient à zéro :
$$
\frac{x+1}{x-4}-2\le0,\qquad \frac{x+1-2(x-4)}{x-4}\le0,\qquad \frac{9-x}{x-4}\le0.
$$
Le numérateur $9-x$ est positif pour $x<9$ et le dénominateur $x-4$ est positif pour $x>4$. Le quotient est donc négatif pour $x<4$ ou $x>9$, égal à zéro à $x=9$ et est indéfini à $x=4$. Les solutions sont $x<4$ ou $x\ge9$, c’est-à-dire $x\in(-\infty,4)\cup[9,+\infty)$. Multiplier les deux côtés par $x-4$ donnerait un ensemble différent, car $x-4$ est négatif pour $x<4$ et la multiplication par un nombre négatif inverse la direction de l’inégalité.

Lorsque plusieurs conditions doivent être réunies, les solutions sont les nombres qui satisfont tous, c’est-à-dire l’**intersection** des ensembles de solutions, indiqué par $\cap$. Le produit $(x-1)(x+3)$ est négatif entre $-3$ et $1$ et égal à zéro aux paramètres, de sorte que les solutions de $(x-1)(x+3)\le0$ forment l’intervalle $[-3,1]$. Avec la condition $x>0$ les nombres avec $0<x\le1$ restent, c’est-à-dire, $[-3,1]\cap(0,+\infty)=(0,1]$. Zéro ne satisfait pas à $x>0$, alors que $1$ satisfait aux deux conditions.
:::

## Conditions d’existence et équations avec des radicaux<span id="conditions-dexistence-et-équations-avec-des-racines"></span>

:::definizione{#dominio titolo="Valeurs admissibles"}
L’**ensemble de définition** d’une expression contenant $x$ est l’ensemble des nombres réels $x$ pour lesquels chaque opération indiquée peut être effectuée. Il est déterminé par les **conditions d’existence**, les deux plus fréquents étant les suivants.

- Un dénominateur doit être non nul. Pour $\dfrac1{x-2}$, la condition est $x\ne2$ et le domaine est écrit $\mathbb R\setminus\{2\}$, c’est-à-dire tous les nombres réels sauf $2$.
- Le radicande d’une racine d’indice pair doit être positif ou nul. Pour $\sqrt{x-2}$, la condition est $x\ge2$.

Pour une racine carrée dans un dénominateur, tenez les deux, de sorte que le radicande est plus grand que zéro. Pour $\dfrac1{\sqrt{(x-1)(x+2)}}$ on a besoin de $(x-1)(x+2)>0$. Le produit est positif lorsque les deux facteurs ont le même signe, c’est-à-dire pour $x<-2$ ou $x>1$.

Une simplification maintient les conditions d’existence de l’expression originale, comme cela se passe pour $\dfrac{x^2-9}{x-3}=x+3$ avec $x\ne3$. Les nombres $3$ et $-3$ sont différents et ont le même carré, de sorte que l’égalité des carrés $A^2=B^2$ n’implique pas $A=B$. Après avoir quadrillé les deux côtés d’une équation, on vérifie donc, pour chaque valeur trouvée, que les deux côtés d’origine ont le même signe.
:::

:::esempio{#equazioni-irrazionali titolo="Éliminer une racine"}
Une équation **radical** a l’inconnu sous un signe racine, comme $\sqrt{x+1}=x-1$. Il y a deux conditions. Le radicande est positif ou zéro. Le côté droit est également positif ou zéro, car il est égal au côté gauche, qui est une racine carrée :
$$
\begin{cases}
x+1\ge0,\\
x-1\ge0.
\end{cases}
$$
Les deux conditions, $x\ge-1$ et $x\ge1$, tiennent ensemble pour $x\ge1$. Le passage au carré des deux membres élimine la racine :
$$
\begin{aligned}
x+1&=(x-1)^2\\
x+1&=x^2-2x+1\\
0&=x^2-3x\\
0&=x(x-3).
\end{aligned}
$$
Le carré est élargi, $x+1$ est soustrait des deux côtés et $x$ est retiré. Par la propriété zéro produit, les valeurs trouvées sont $x=0$ et $x=3$. La valeur $0$ ne satisfait pas $x\ge1$, et en effet elle donne $\sqrt1=1$ sur le côté gauche et $-1$ sur le côté droit. La valeur $3$ satisfait à la condition et donne $\sqrt{3+1}=2$ et $3-1=2$. La seule solution est $x=3$, et la solution est écrite $\{3\}$.

Dans la figure, la courbe est le graphique de $y=\sqrt{x+1}$ et la droite est $y=x-1$. Ils ne se rencontrent qu’au point avec la coordination horizontale $3$.

::grafico{f="sqrt(x+1);x-1" xmin=-1 xmax=5 ymin=-1 ymax=4 punti="3,2,pieno" titolo="La courbe de la fonction racine carrée et la droite se coupent uniquement au point d’abscisse trois"}

Un **inéquation avec un radical** a l’inconnu sous un signe racine et un signe d’inégalité, comme dans $\sqrt{x-1}<2$. Le radicande est positif ou zéro, donc $x\ge1$. Les deux membres sont positifs ou nuls et entre des nombres de ce genre de passage au carré préserve l’ordre, donc passage au carré donne $x-1<4$, c’est-à-dire $x<5$. Les solutions sont les nombres avec $1\le x<5$, c’est-à-dire l’intervalle $[1,5)$. Pour $\sqrt{x-1}>2$, la même étape donne $x-1>4$, c’est-à-dire $x>5$, et la condition $x\ge1$ est déjà satisfaite. Avec un côté négatif de droite la comparaison est décidée sans calculs, car une racine carrée est positive ou zéro. L’inégalité $\sqrt{x-1}>-2$ est vraie sur l’ensemble du domaine $x\ge1$, alors que $\sqrt{x-1}<-2$ n’a aucune solution.
:::

:::attenzione{titolo="Division par l’inconnue"}
La division aux deux membres de l’équation $x(x-2)=0$ par $x$ donne $x-2=0$, dont la seule solution est $x=2$. Pourtant, $x=0$ est aussi une solution de l’équation originale, parce que $0\cdot(0-2)=0$. La division par $x$ nécessite $x\ne0$, donc cette valeur a été omise. La propriété zéro produit donne les deux solutions, $x=0$ et $x=2$. Lorsqu’une division est nécessaire, le cas d’un diviseur zéro est étudié séparément.

Il en va de même pour les équations avec un paramètre, où un coefficient est zéro pour certaines valeurs de paramètre. Dans $kx=3$, la division par $k$ nécessite $k\ne0$ et donne $x=\dfrac3k$ ; pour $k=0$, l’équation devient $0=3$ et n’a pas de solutions.
:::
