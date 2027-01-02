---
titolo: "Puissances et racines"
sommario: "Étudier les propriétés des puissances à exposants entiers, rationnels et réels et les conditions d’existence des racines n-ièmes. Rendre un dénominateur rationnel et comparer des puissances ou des racines."
---

## Puissances à exposants entiers naturels et relatifs

:::definizione{#potenze-a-esponente-intero titolo="Puissance à exposant entier naturel ou relatif"}
Pour $a \in \mathbb{R}$ et un entier naturel $n$ tel que $n \geq 1$, la **puissance** $a^n$ est le produit de $n$ facteurs égaux à $a$.
$$
a^n = \underbrace{a \cdot a \cdots a}_{n \ \text{Facteurs}} .
$$
Pour étendre la définition aux exposants entiers relatifs, on pose, pour $a \neq 0$,
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n} .
$$
Par exemple $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$ et $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{1}{\frac{2}{3}} = \dfrac{3}{2}$.

Ces deux définitions permettent de conserver la règle du produit des puissances de même base, $a^m \cdot a^n = a^{m+n}$, lorsqu’un exposant est nul ou négatif. La règle exige $a^n \cdot a^0 = a^{n+0} = a^n$, et la division par $a^n$ donne $a^0 = 1$. Il nécessite également $a^n \cdot a^{-n} = a^{n-n} = a^0 = 1$, donc $a^{-n}$ est le nombre qui multiplié par $a^n$ donne $1$, c’est-à-dire $\dfrac{1}{a^n}$.
:::

:::osservazione
Si la base est négative, le signe de la puissance dépend de la **parité de l’exposant**. On a $(-2)^4 = 16$ et $(-2)^3 = -8$. L’expression $-2^4$ désigne l’opposé de $2^4$, soit $-16$, car l’élévation à la puissance *précède* le changement de signe.

::grafico{f="x^2;x^3" xmin=-2.6 xmax=2.6 ymin=-9 ymax=9 punti="-2,4,pieno;-2,-8,pieno" etichette="1,7,y = x³;-2.5,7.5,y = x²;-1.85,5,(−2)² = 4;-1.75,-8.3,(−2)³ = −8" titolo="Si la base est négative, $x^2$ est positif et $x^3$ négatif. La courbe de $y = x^2$ est symétrique par rapport à l’axe des $y$ et celle de $y = x^3$ par rapport à l’origine"}

:::

:::osservazione
Avec les valeurs de base $0$ et $n \geq 1$, nous avons $0^n = 0$, car un produit contenant un facteur zéro est zéro. Les expressions $0^{-n}$ et $0^0$, par contre, sont **non défini**. La première donnerait $\dfrac{1}{0^n} = \dfrac{1}{0}$, et la division par zéro n’est pas définie. La deuxième est exclue parce que la définition $a^0 = 1$ est obtenue à partir de $a^n \cdot a^0 = a^n$ en divisant par $a^n$, et avec $a = 0$ cette division est impossible. Pour cette raison, dans une expression littérale avec des exposants négatifs ou zéro, la base est supposée être différente de zéro : par exemple $x^{-2} = \dfrac{1}{x^2}$ tient pour $x \neq 0$.
:::

:::attenzione
En général, $a^{-n}$ est **différent** de $-a^n$. Pour $a = 2$ et $n = 3$, nous avons $2^{-3} = \dfrac{1}{8}$, ce qui est positif, tandis que $-2^3 = -8$. L’exposant négatif indique la **réciproque**, c’est-à-dire $1$ divisé par la puissance, donc il laisse le signe de $a^n$ inchangé ; par exemple $(-2)^{-3} = \dfrac{1}{(-2)^3} = -\dfrac{1}{8}$ est négatif parce que l’exposant $3$ est impair.
:::

## Propriétés des puissances

::::teorema{#proprieta-delle-potenze titolo="Propriétés des puissances"}
Pour $a, b > 0$ et les exposants réels $m, n$ (avec des bases négatives qu’ils détiennent pour les exposants *entier*) :

- produit de puissances ayant la même base : $a^m \cdot a^n = a^{m+n}$ ; par exemple $2^3 \cdot 2^4 = 2^7 = 128$ ;
- quotient de puissances ayant la même base : $\dfrac{a^m}{a^n} = a^{m-n}$ ; par exemple $\dfrac{5^6}{5^4} = 5^2 = 25$ ;
- puissance d’une puissance : $(a^m)^n = a^{mn}$ ; par exemple $(3^2)^3 = 3^6 = 729$ ;
- produit de puissances avec le même exposant : $a^n \cdot b^n = (ab)^n$ ; par exemple $2^3 \cdot 5^3 = 10^3 = 1000$ ;
- quotient de puissances avec le même exposant : $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$ ; par exemple $\dfrac{6^2}{3^2} = 2^2 = 4$.

Les propriétés transforment les produits et les quotients de puissances en **Puissance unique** et sont l’outil avec lequel les expressions sont simplifiées ; dans les exercices, ils sont utilisés dans les *deux* directions, également pour réécrire une puissance dans une forme plus pratique, comme $8^{10} = (2^3)^{10} = 2^{30}$.

:::dimostrazione
L’idée est de compter les facteurs, pour les exposants de nombres naturels $m, n \geq 1$. Le produit $a^m \cdot a^n$ est composé de facteurs $m$ égaux à $a$ et d’autres facteurs $n$ égaux à $a$, donc il contient des facteurs $m + n$ et des facteurs $a^{m+n}$. La puissance $(a^m)^n$ est le produit de facteurs $n$ égaux à $a^m$, et chacun d’eux contient des facteurs $m$ égaux à $a$, donc il y a des facteurs $mn$ dans tous et $(a^m)^n = a^{mn}$.

Le produit $a^n \cdot b^n$ contient des facteurs $n$ égaux à $a$ et $n$ égaux à $b$. Par les propriétés commutatives et associatives de la multiplication, les facteurs peuvent être regroupés en paires $n$ $ab$, donc $a^n b^n = (ab)^n$. Pour le quotient avec $m > n$, la première propriété donne $a^m = a^{m-n} \cdot a^n$, et diviser les deux côtés par $a^n$, nous obtenons $\dfrac{a^m}{a^n} = a^{m-n}$ ; le quotient $\dfrac{a^n}{b^n}$ est traité comme le produit, regroupant les facteurs en fractions $n$ $\dfrac{a}{b}$.

Les définitions $a^0 = 1$ et $a^{-n} = \dfrac{1}{a^n}$ ont été choisies de telle sorte que les mêmes équivalences soient respectées pour les exposants entiers ; pour les exposants rationnels et réels, elles sont retenues en conséquence des définitions de $a^{\frac{m}{n}}$ et de $a^x$.
:::
::::

:::esempio{titolo="Différentes bases réduites aux nombres premiers"}
$$
\begin{aligned}
\frac{4^5 \cdot 9^3}{6^8}
&= \frac{(2^2)^5 \cdot (3^2)^3}{(2 \cdot 3)^8} \\[6pt]
&= \frac{2^{10} \cdot 3^6}{2^8 \cdot 3^8} \\[6pt]
&= 2^{10-8} \cdot 3^{6-8} = 2^2 \cdot 3^{-2} = \frac{4}{9}
\end{aligned}
$$
Les bases $4$, $9$ et $6$ sont différentes, donc les propriétés avec la même base ne s’appliquent pas directement. Chaque base est calculée en **facteurs principaux** : $4 = 2^2$, $9 = 3^2$ et $6 = 2 \cdot 3$. La puissance d’une puissance et la puissance d’un produit réduisent alors l’expression aux bases $2$ et $3$ seulement, et pour chaque base, les exposants du numérateur et du dénominateur sont soustraits.
:::

:::attenzione
Les propriétés concernent **produits et quotients**. Pour la puissance d’une somme, le **dilatation binomiale** est maintenu, et en général $(a + b)^n$ est *différent* de $a^n + b^n$ : par exemple $(3 + 4)^2 = 49$, alors que $3^2 + 4^2 = 25$. De même, la somme $a^m + a^n$ est en général différente de $a^{m+n}$ : $2^2 + 2^3 = 12$, alors que $2^5 = 32$.
:::

:::attenzione
La puissance d’une puissance $(a^m)^n$ est généralement *différente* de $a^{m^n}$. Par convention, l’expression $a^{m^n}$ désigne $a$ relevé à l’exposant $m^n$, donc $m^n$ est calculé en premier. Par exemple $(2^3)^2 = 2^6 = 64$, alors que $2^{3^2} = 2^9 = 512$.
:::

## Racines n-ièmes

:::definizione{#radici titolo="Racine n-ième et conditions d’existence"}
Pour $n$ un nombre naturel avec $n \geq 2$ :

- si $n$ est *impair*, $\sqrt[n]{a}$ est défini pour chaque $a \in \mathbb{R}$ et est le nombre réel unique $x$ tel que $x^n = a$ ; par exemple $\sqrt[3]{-8} = -2$, parce que $(-2)^3 = -8$ ;
- Si $n$ est *pair*, $\sqrt[n]{a}$ est défini pour $a \geq 0$ et est le nombre réel unique $x \geq 0$ tel que $x^n = a$ ; par exemple $\sqrt{49} = 7$, alors que $\sqrt{-4}$ n’a pas de sens dans $\mathbb{R}$, car chaque carré est supérieur ou égal à zéro.

Pour un indice pair, la racine est par définition **supérieur ou égal à zéro**. L’équation $x^2 = 49$ a deux solutions $x = \pm 7$, mais le symbole $\sqrt{49}$ désigne *uniquement* $7$. La condition « radicande supérieur ou égal à zéro pour un indice pair » est la **condition du domaine** qui ouvre chaque exercice avec des racines.

::grafico{f="sqrt(x)" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="$y = \sqrt{x}$ : la racine carrée est définie pour $x \geq 0$ et a des valeurs supérieures ou égales à zéro"}

::grafico{f="sqrt(x)^4;x;sqrt(x)" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda="y = x^2 \ (x \geq 0);y = x;y = \sqrt{x}" punti="2,4,pieno,P;4,2,pieno,P′" segmenti="2,4,4,2" etichette="0.3,4.5,y = x²;4.1,1.4,y = √x;4.2,4.6,y = x" titolo="Pour $x \geq 0$, les graphiques de $y = x^2$ et $y = \sqrt{x}$ sont symétriques par rapport au bisecteur $y = x$ : le point $P(2, 4)$ du premier correspond au point $P'(4, 2)$ du second"}

:::

:::esempio{titolo="Conditions de définition"}
$\sqrt{2x - 6}$ a un indice pair, donc il nécessite $2x - 6 \geq 0$, c’est-à-dire $x \geq 3$ ; la racine $\sqrt[3]{2x - 6}$ a un indice impair et existe pour chaque $x$. Lorsqu’il y a plus d’une racine, les conditions doivent contenir *ensemble* et sont combinées dans un **système** : pour $\sqrt{x - 1} + \sqrt{5 - x}$
$$
\begin{cases}
x - 1 \geq 0 \\
5 - x \geq 0
\end{cases}
\qquad\Longrightarrow\qquad 1 \leq x \leq 5 .
$$

::grafico{f="sqrt(2*x-6);cbrt(2*x-6)" xmin=-2 xmax=9 ymin=-3 ymax=4 punti="3,0,pieno" etichette="6.6,3.4,y = √(2x − 6);6.6,1,y = ∛(2x − 6)" titolo="$y = \sqrt{2x - 6}$ existe uniquement pour $x \geq 3$, alors que $y = \sqrt[3]{2x - 6}$ (en pointillés) existe pour chaque réel $x$"}

:::

::::teorema{#proprieta-delle-radici titolo="Propriétés des racines"}
Pour $a, b \geq 0$ (avec $b > 0$ en quotients), les indices $m, n \geq 2$ et l’exposant de nombre naturel $k \geq 1$ :
$$
\sqrt[n]{ab} = \sqrt[n]{a} \, \sqrt[n]{b}, \qquad
\sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}}, \qquad
\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}, \qquad
\sqrt[n]{a^k} = \left(\sqrt[n]{a}\right)^{k} .
$$
De plus, le **biens invariance** détient : pour chaque nombre naturel $p \geq 1$,
$$
\sqrt[n]{a^k} = \sqrt[np]{a^{kp}} .
$$
Avec la première propriété **les facteurs sont éliminés** du signe radical, par exemple $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$ ; avec la propriété invariance deux racines sont portées au même indice, par exemple $\sqrt{3} = \sqrt[2 \cdot 3]{3^{1 \cdot 3}} = \sqrt[6]{27}$, une opération sur laquelle la comparaison des racines est basée.

:::dimostrazione
L’idée est d’utiliser l’unicité de la racine. Par définition, $\sqrt[n]{ab}$ est le nombre unique supérieur ou égal à zéro dont la puissance avec l’exposant $n$ est égale à $ab$. Le nombre $\sqrt[n]{a}\,\sqrt[n]{b}$ est supérieur ou égal à zéro, parce qu’il est le produit de deux nombres supérieurs ou égaux à zéro, et par la puissance d’un produit
$$
\left(\sqrt[n]{a}\,\sqrt[n]{b}\right)^n = \left(\sqrt[n]{a}\right)^n \left(\sqrt[n]{b}\right)^n = ab .
$$
Par conséquent, $\sqrt[n]{a}\,\sqrt[n]{b} = \sqrt[n]{ab}$. Les autres équivalences sont prouvées de la même manière, en vérifiant qu’un côté est supérieur ou égal à zéro et que sa puissance avec l’exposant égal à l’index de l’autre côté est le radicande de l’autre côté. Par exemple, le nombre $\sqrt[m]{\sqrt[n]{a}}$ est supérieur ou égal à zéro et, par la puissance d’une puissance,
$$
\left(\sqrt[m]{\sqrt[n]{a}}\right)^{mn} = \left(\left(\sqrt[m]{\sqrt[n]{a}}\right)^{m}\right)^{n} = \left(\sqrt[n]{a}\right)^{n} = a ,
$$
donc il coïncide avec $\sqrt[mn]{a}$.
:::
::::

:::attenzione
Le symbole $|a|$ indique la **valeur absolue** de $a$, c’est-à-dire $a$ lui-même si $a \geq 0$ et $-a$ si $a < 0$ ; par exemple $|5| = 5$ et $|-5| = 5$. Voir le chapitre sur les équations et les inégalités avec valeur absolue. Pour la racine carrée d’un carré $\sqrt{a^2} = |a|$ tient, tandis que l’égalité $\sqrt{a^2} = a$ est **fausse** pour $a < 0$ : par exemple $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$.

::grafico{f="sqrt(x^2);x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="-3,3,pieno;-3,-3,vuoto" titolo="$y = \sqrt{x^2}$ coïncide avec $y = |x|$ ; la droite $y = x$ (en pointillése) coïncide avec le graphique uniquement pour $x \geq 0$, et à $x = -3$, le graphique passe par $(-3, 3)$, la droite par $(-3, -3)$"}

:::

:::esempio{titolo="Extraire des facteurs littéraux d’une racine"}
Pour chaque $a$ réel, le radicande $50a^2$ est supérieur ou égal à zéro, et
$$
\sqrt{50a^2} = \sqrt{25a^2 \cdot 2} = \sqrt{25a^2}\,\sqrt{2} = 5|a|\sqrt{2} .
$$
Le facteur $a^2$ sort de la racine carrée sous la forme de $|a|$, parce que $\sqrt{a^2} = |a|$ ; le résultat est donc supérieur ou égal à zéro pour chaque $a$, comme chaque racine avec un indice pair. Avec un indice impair, la valeur absolue n’apparaît pas. La racine avec un indice impair existe et est unique pour chaque radicande réel, de sorte que la preuve de la propriété du produit tient également avec des radicandes négatifs ; par exemple $\sqrt[3]{16a^3} = \sqrt[3]{8a^3}\,\sqrt[3]{2} = 2a\sqrt[3]{2}$, qui pour $a < 0$ est négatif comme le radicande.
:::

:::attenzione
La racine d’une somme est en général *différente* de la somme des racines : $\sqrt{9 + 16} = \sqrt{25} = 5$, alors que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Les propriétés des racines concernent les produits et les quotients des radicandes, comme les propriétés des puissances.
:::

:::osservazione
La propriété $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ nécessite $a, b \geq 0$. Si $a$ et $b$ sont négatifs, le produit $ab$ est positif et $\sqrt{ab}$ existe, alors que $\sqrt{a}$ et $\sqrt{b}$ n’existent pas, par exemple $\sqrt{(-4)(-9)} = \sqrt{36} = 6$. Pour cette raison, $\sqrt{x(x - 3)}$ et $\sqrt{x}\,\sqrt{x - 3}$ ont des conditions de domaine différentes. La première nécessite $x(x - 3) \geq 0$, c’est-à-dire $x \leq 0$ ou $x \geq 3$ ; la seconde nécessite
$$
\begin{cases}
x \geq 0 \\
x - 3 \geq 0
\end{cases}
\qquad\Longrightarrow\qquad x \geq 3 .
$$
Les deux expressions sont égales pour $x \geq 3$, alors que pour $x \leq 0$ seule la première existe.
:::

## Puissances à exposants rationnels et réels

:::definizione{#esponente-razionale titolo="Puissance avec exposant rationnel"}
Pour $a > 0$, $m$ un entier et $n$ un nombre naturel avec $n \geq 2$, on a un ensemble
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} .
$$
En particulier $a^{\frac{1}{n}} = \sqrt[n]{a}$ et $a^{-\frac{1}{2}} = \dfrac{1}{\sqrt{a}}$. Avec cette définition, les propriétés des puissances **continuer à tenir**, par conséquent, les calculs avec des racines peuvent être effectués avec les règles des exposants :
$$
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2}} \cdot 2^{\frac{1}{3}} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{2^5} .
$$
:::

:::esempio{titolo="Calculer des puissances à exposants rationnels"}
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad
16^{-\frac{3}{4}} = \frac{1}{16^{\frac{3}{4}}} = \frac{1}{\left(\sqrt[4]{16}\right)^{3}} = \frac{1}{2^3} = \frac{1}{8}
$$
Dans les deux cas, la racine est calculée avant la puissance, parce que $\sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m$ par la propriété des racines, et les racines $\sqrt[3]{8} = 2$ et $\sqrt[4]{16} = 2$ sont des entiers. Le même résultat est obtenu en écrivant la base comme une puissance de $2$ et en multipliant les exposants : $8^{\frac{2}{3}} = (2^3)^{\frac{2}{3}} = 2^2$ et $16^{-\frac{3}{4}} = (2^4)^{-\frac{3}{4}} = 2^{-3}$.
:::

:::attenzione
La base des puissances avec des exposants rationnels est **positive**. Avec une base négative, la notation perd de la cohérence : $(-8)^{\frac{1}{3}}$ devrait être égal à $\sqrt[3]{-8} = -2$, alors que la même fraction écrite que $\dfrac{2}{6}$ donnerait $\sqrt[6]{(-8)^2} = \sqrt[6]{64} = 2$. Pour les racines de nombres négatifs, la notation $\sqrt[3]{-8}$ avec un indice impair est utilisée.
:::

:::definizione{#esponente-reale titolo="Puissance à exposant réel"}
Pour $a > 0$ et $x$, la puissance $a^x$ est définie par **approximation** $x$ avec des exposants rationnels : $2^{\sqrt{2}}$ est le nombre approché par $2^{1.4}$, $2^{1.41}$, $2^{1.414}$ et ainsi de suite. Toutes les propriétés des puissances restent valides, et le résultat est *toujours* **positif** : $a^x > 0$ pour chaque réel $x$. La fonction exponentielle, traitée dans le chapitre sur les équations exponentielles et les inégalités, s’appuie sur cette définition.
:::

:::esempio{titolo="Une puissance avec un exposant irrationnel"}
Nous avons $1.4 < \sqrt{2} < 1.5$ et la base $2$ est supérieure à $1$. Avec une base supérieure à $1$, la puissance augmente à mesure que l’exposant augmente, comme dans $2^1 < 2^2 < 2^3$, donc
$$
2^{1.4} < 2^{\sqrt{2}} < 2^{1.5}, \qquad 2^{1.4} \approx 2.639, \qquad 2^{1.5} = 2\sqrt{2} \approx 2.828 .
$$
Avec des approximations plus précises de $\sqrt{2}$ nous obtenons $2^{1.41} \approx 2.657$ et $2^{1.414} \approx 2.665$, et à moins de milleième $2^{\sqrt{2}} \approx 2.665$.
:::

## Rationalisation

:::definizione{#razionalizzazione titolo="Rationalisation"}
**Rationalisation** une fraction signifie la réécrire avec un dénominateur **Exemptes de racines**, en multipliant le numérateur et le dénominateur par le même facteur, choisi de manière à ce que le dénominateur devienne rationnel. Les trois cas typiques :

- une seule racine : une multiplie par la racine elle-même, parce que $\sqrt{a} \cdot \sqrt{a} = a$ ; par exemple $\dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$ ;
- binôme avec racines carrées : un multiplie par le **conjuguée binomiale**, parce que $(\sqrt{a} - \sqrt{b})(\sqrt{a} + \sqrt{b}) = a - b$ ; par exemple $\dfrac{1}{\sqrt{5} - \sqrt{3}} = \dfrac{\sqrt{5} + \sqrt{3}}{2}$ ;
- racine du cube : un multiplie par le facteur qui complète le cube sous la racine, c’est-à-dire $\sqrt[3]{a^2}$ pour $\sqrt[3]{a}$, parce que $\sqrt[3]{a} \cdot \sqrt[3]{a^2} = \sqrt[3]{a^3} = a$ ; par exemple $\dfrac{1}{\sqrt[3]{2}} = \dfrac{\sqrt[3]{4}}{\sqrt[3]{2} \cdot \sqrt[3]{4}} = \dfrac{\sqrt[3]{4}}{2}$.

La rationalisation est utilisée pour ajouter et comparer des fractions avec des racines et apparaît à nouveau dans des limites avec des différences de racines, traitées dans le chapitre sur les limites de l’analyse mathématique 1.
:::

:::esempio{titolo="Rationalisation à l’aide de l’expression conjuguée"}
$$
\frac{2}{\sqrt{5} - \sqrt{3}}
= \frac{2 \, (\sqrt{5} + \sqrt{3})}{(\sqrt{5} - \sqrt{3})(\sqrt{5} + \sqrt{3})}
= \frac{2 \, (\sqrt{5} + \sqrt{3})}{5 - 3}
= \sqrt{5} + \sqrt{3}
$$
Le produit dans le dénominateur est une somme multipliée par une différence, donc il est égal à la **différence de deux carrés** $5 - 3 = 2$, qui annule avec le numérateur.
:::

:::osservazione
Avec un binomial de racines cube dans le dénominateur, le binomial conjugué ne rend pas le dénominateur rationnel, parce que $\left(\sqrt[3]{a} - \sqrt[3]{b}\right)\left(\sqrt[3]{a} + \sqrt[3]{b}\right) = \sqrt[3]{a^2} - \sqrt[3]{b^2}$ contient encore des racines. On utilise ensuite les produits spéciaux
$$
(x - y)(x^2 + xy + y^2) = x^3 - y^3, \qquad (x + y)(x^2 - xy + y^2) = x^3 + y^3
$$
avec $x = \sqrt[3]{a}$ et $y = \sqrt[3]{b}$, qui produisent les cubes $x^3 = a$ et $y^3 = b$. Par exemple, avec $x = \sqrt[3]{2}$ et $y = 1$,
$$
\begin{aligned}
\frac{1}{\sqrt[3]{2} - 1}
&= \frac{\sqrt[3]{4} + \sqrt[3]{2} + 1}{\left(\sqrt[3]{2} - 1\right)\left(\sqrt[3]{4} + \sqrt[3]{2} + 1\right)} \\[6pt]
&= \frac{\sqrt[3]{4} + \sqrt[3]{2} + 1}{2 - 1} = \sqrt[3]{4} + \sqrt[3]{2} + 1 .
\end{aligned}
$$
:::

## Comparaison de puissances et de racines

:::teorema{#confronto-tra-potenze titolo="Comparaison de puissances"}
Pour comparer deux puissances on distingue selon la base et l’exposant :

- même base $a > 1$ : la puissance **augmentation** que l’exposant augmente, donc $x < y \Rightarrow a^x < a^y$ ; par exemple $2^3 < 2^5$ ;
- même base $0 < a < 1$ : la puissance **diminutions** que l’exposant augmente, donc $x < y \Rightarrow a^x > a^y$ ; par exemple $\left(\dfrac{1}{2}\right)^3 > \left(\dfrac{1}{2}\right)^5$ ;
- même exposant $x > 0$ et bases $0 < a < b$ : $a^x < b^x$ tient ; par exemple $3^4 < 5^4$. Avec un exposant négatif, l’inégalité est **inversé** : $3^{-1} > 5^{-1}$, parce que $\dfrac{1}{3} > \dfrac{1}{5}$ ;
- les différentes bases et exposants : avec la puissance d’une puissance, les puissances sont réécrits avec la même base ou avec le même exposant ; par exemple $2^{30} = (2^3)^{10} = 8^{10}$ et $3^{20} = (3^2)^{10} = 9^{10}$, donc $2^{30} < 3^{20}$.

::grafico{f="2^x;0.5^x" xmin=-3.5 xmax=3.5 ymin=-1 ymax=9 etichette="1.6,6.5,y = 2ˣ" titolo="$y = 2^x$ augmente à mesure que l’exposant augmente (base supérieure à $1$), $y = \left(\dfrac{1}{2}\right)^x$ (déchiqueté) diminue (base comprise entre $0$ et $1$) ; les deux sont positifs pour chaque $x$"}

:::

:::osservazione
La comparaison des puissances avec la même base tient également lorsque la base est n’importe quel nombre $x > 0$. Pour $0 < x < 1$, les puissances de $x$ diminuent à mesure que l’exposant augmente, et les exposants de $x^2$, $x$ et $\sqrt{x} = x^{\frac{1}{2}}$ sont donc $2 > 1 > \dfrac{1}{2}$, donc $x^2 < x < \sqrt{x}$. Pour $x > 1$ l’ordre est inversé et $\sqrt{x} < x < x^2$. Par exemple, avec $x = \dfrac{1}{4}$, nous avons $\dfrac{1}{16} < \dfrac{1}{4} < \dfrac{1}{2}$, alors que avec $x = 4$, nous avons $2 < 4 < 16$. En particulier, le carré d’un nombre entre $0$ et $1$ est *plus petite* par rapport au nombre lui-même.

::grafico{f="x^2;x;sqrt(x)" xmin=-0.2 xmax=1.7 ymin=-0.2 ymax=1.8 uguale=1 punti="1,1,pieno;0.25,0.0625,pieno;0.25,0.5,pieno" segmenti="0.25,0,0.25,0.5" legenda="y = x^2;y = x;y = \sqrt{x}" titolo="Pour $0 < x < 1$, nous avons $x^2 < x < \sqrt{x}$, comme pour $x = \dfrac{1}{4}$ ; pour $x > 1$, l’ordre est inversé, et les trois graphiques passent par $(1, 1)$"}

:::

:::teorema{#confronto-tra-radici titolo="Comparaison des racines"}
Les racines avec le même indice sont comparées à travers leurs radicandes : pour $0 \leq a < b$, $\sqrt[n]{a} < \sqrt[n]{b}$ tient. Les racines avec différents indices sont portées au **même indice** avec le **biens invariance**, en utilisant le multiple le moins commun des indices comme indice commun. Pour $\sqrt{3}$ et $\sqrt[3]{5}$, les indices sont $2$ et $3$, de sorte que l’indice commun est $6$.
$$
\sqrt{3} = \sqrt[6]{3^3} = \sqrt[6]{27}, \qquad
\sqrt[3]{5} = \sqrt[6]{5^2} = \sqrt[6]{25},
\qquad\text{par conséquent}\quad \sqrt{3} > \sqrt[3]{5} .
$$
Avec cette méthode, toute liste de racines peut être commandée, comme dans les exercices de commande.
:::

:::esempio{titolo="Facteurs introduits sous la racine"}
$$
3\sqrt{2} = \sqrt{9}\,\sqrt{2} = \sqrt{18}, \qquad
2\sqrt{3} = \sqrt{4}\,\sqrt{3} = \sqrt{12},
\qquad\text{par conséquent}\quad 3\sqrt{2} > 2\sqrt{3} .
$$
Un facteur positif devant une racine carrée est écrit comme la racine de son carré, par exemple $3 = \sqrt{9}$, et par la propriété du produit il va sous le signe radical. Les deux racines ont alors le même indice, de sorte que les radicandes $18 > 12$ sont comparés. Un facteur négatif reste à l’extérieur avec son signe : $-3\sqrt{2} = -\sqrt{18}$, car $\sqrt{18}$ est positif.
:::
