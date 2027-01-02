---
titolo: "Puissances, fonctions exponentielles et équations exponentielles"
sommario: "Définir les puissances d’exposant entier, rationnel ou réel et tracer les courbes des fonctions exponentielles et de leurs transformées. Résoudre des équations et des inéquations, puis modéliser la croissance d’un capital ou d’une population et la décroissance radioactive."
---

## Puissances à exposants entiers ou rationnels

:::definizione{#potenza-esponente-intero titolo="Puissances à exposants entiers"}
Soit $a$ un nombre réel et $n$ un nombre naturel avec $n \geq 1$. La **puissance** $a^n$ est le produit de facteurs $n$ égaux à $a$. Le numéro $a$ est appelé **base**, et $n$ est appelé **exposant**. Par exemple, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$.

Pour étendre la définition à l’exposant $0$ et aux exposants négatifs, nous choisissons une définition qui préserve la règle du quotient $\dfrac{a^m}{a^n} = a^{m - n}$. Le quotient $\dfrac{a^3}{a^3}$ est égal à $1$, et la règle donnerait $a^{3 - 3} = a^0$. Le quotient $\dfrac{a^2}{a^5}$ est égal à $\dfrac{1}{a^3}$, et la règle donnerait $a^{-3}$. Par conséquent, pour $a \neq 0$ et un nombre naturel $n$, nous définissons
$$
a^0 = 1 ,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Par exemple, $2^{-3} = \dfrac{1}{8}$ et $\left( \dfrac{2}{3} \right)^{-2} = \left( \dfrac{3}{2} \right)^2 = \dfrac{9}{4}$. Les expressions $0^0$ et $0^{-n}$ ne sont pas définies car elles nécessiteraient une division par $0$.
:::

:::teorema{#proprieta-potenze titolo="Règles de calcul sur les puissances"}
Soient $a$ et $b$ des nombres réels différents de $0$, et soit $m$ et $n$ être des entiers. Alors
$$
a^m \cdot a^n = a^{m + n} ,
\qquad
\frac{a^m}{a^n} = a^{m - n} ,
\qquad
\left( a^m \right)^n = a^{m n} ,
$$
$$
(a b)^n = a^n b^n ,
\qquad
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} .
$$
Ces lois nous permettent d’écrire des nombres différents comme des puissances avec la même base. C’est la première étape pour résoudre de nombreuses équations exponentielles. Par exemple, puisque $4 = 2^2$ et $8 = 2^3$,
$$
\frac{2^5 \cdot 4^{-1}}{8^2} = \frac{2^5 \cdot 2^{-2}}{2^6} = 2^{5 - 2 - 6} = 2^{-3} = \frac{1}{8} .
$$
:::

:::attenzione
Les lois s’appliquent aux produits et aux quotients de puissances. Il n’existe pas de règle correspondante pour la somme de deux puissances, et en général $a^m + a^n \neq a^{m + n}$. Par exemple, $2^3 + 2^2 = 8 + 4 = 12$, alors que $2^5 = 32$.

De même, $-2^2$ et $(-2)^2$ sont des nombres différents. Dans la première expression, l’exposant ne s’applique qu’à $2$, donc $-2^2 = -4$. Dans la seconde, elle s’applique au numéro $-2$, donc $(-2)^2 = 4$.
:::

:::definizione{#potenza-esponente-razionale titolo="Puissances à exposants rationnels"}
Nous voulons donner à des expressions comme $8^{\frac{1}{3}}$ un sens qui préserve la règle $\left( a^m \right)^n = a^{mn}$. Nous aurions besoin de $\left( 8^{\frac{1}{3}} \right)^3 = 8^1 = 8$, donc $8^{\frac{1}{3}}$ est le nombre positif dont le cube est égal à $8$, à savoir $\sqrt[3]{8} = 2$.

Soit $a > 0$, soit $m$ un entier, et soit $n$ un nombre naturel avec $n \geq 2$. Nous définissons
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left( \sqrt[n]{a} \right)^m .
$$
Par exemple,
$$
8^{\frac{2}{3}} = \left( \sqrt[3]{8} \right)^2 = 4 ,
\qquad
16^{-\frac{3}{4}} = \frac{1}{\left( \sqrt[4]{16} \right)^3} = \frac{1}{8} .
$$
La valeur de la puissance dépend uniquement du nombre rationnel, quelle que soit la fraction utilisée pour la représenter. Par exemple, $4^{\frac{2}{4}} = \sqrt[4]{16} = 2$ et $4^{\frac{1}{2}} = \sqrt{4} = 2$. Avec une base positive, les lois exposantes tiennent aussi pour les exposants rationnels.
:::

:::attenzione
Pour les puissances avec des exposants rationnels, nous considérons la base comme positive. Si nous laissons une base négative, la même puissance pourrait avoir deux valeurs différentes. L’expression $\dfrac{1}{3}$ donnerait $(-8)^{\frac{1}{3}} = \sqrt[3]{-8} = -2$, alors que l’expression équivalente $\dfrac{2}{6}$ donnerait $(-8)^{\frac{2}{6}} = \sqrt[6]{64} = 2$.
:::

:::esempio{titolo="Écrire les radicaux sous forme de puissances"}
L’écriture de radicaux comme des puissances avec des exposants rationnels nous permet de multiplier les radicaux avec différents indices en utilisant les lois exposantes. Par exemple,
$$
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2}} \cdot 2^{\frac{1}{3}} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{32} .
$$
De même, $\left( \sqrt[3]{9} \right)^{\frac{3}{2}} = \left( 9^{\frac{1}{3}} \right)^{\frac{3}{2}} = 9^{\frac{1}{2}} = 3$.
:::

## Puissances à exposants réels

:::definizione{#potenza-esponente-reale titolo="Puissances à exposants réels"}
Le nombre $\sqrt{2}$ est irrationnel, de sorte que l’expression $2^{\sqrt{2}}$ est en dehors de nos définitions précédentes. L’idée est d’approximativement $\sqrt{2}$ par des nombres rationnels d’en bas et d’en haut, et de calculer les puissances de $2$ avec ces exposants.

| exposant approximatif de ci-dessous | puissance | exposant approximatif de ci-dessus | puissance |
| --- | --- | --- | --- |
| $1.4$ | $2^{1.4} \approx 2.639$ | $1.5$ | $2^{1.5} \approx 2.828$ |
| $1.41$ | $2^{1.41} \approx 2.657$ | $1.42$ | $2^{1.42} \approx 2.676$ |
| $1.414$ | $2^{1.414} \approx 2.6647$ | $1.415$ | $2^{1.415} \approx 2.6666$ |

Les puissances de la première colonne augmentent, ceux de la deuxième baisse, et l’écart entre les deux colonnes devient plus petit et plus petit. Un seul chiffre se trouve entre tous les puissances de la première colonne et ceux de la seconde. Nous appelons ce numéro $2^{\sqrt{2}} \approx 2.665$.

En général, laissez $a > 1$ et $x$ être un nombre irrationnel. La puissance $a^x$ est le nombre réel unique supérieur à chaque puissance $a^r$ pour $r$ rationnel inférieur à $x$ et inférieur à chaque puissance $a^s$ pour $s$ rationnel supérieur à $x$. Pour $0 < a < 1$ les deux inégalités sont inversées, et pour $a = 1$, nous définissons $1^x = 1$.
:::

:::teorema{#proprieta-potenze-reali titolo="Règles de calcul pour les puissances à exposants réels"}
Supposons que $a > 0$ et $b > 0$, et que $u$ et $v$ soient des nombres réels. Alors
$$
a^u \cdot a^v = a^{u + v} ,
\quad
\frac{a^u}{a^v} = a^{u - v} ,
\quad
\left( a^u \right)^v = a^{u v} ,
\quad
(a b)^u = a^u b^u ,
\quad
a^u > 0 .
$$
Les lois sont les mêmes que pour les exposants entiers et rationnels, de sorte que les calculs avec les exposants irrationnels se déroulent de la même manière. Par exemple,
$$
\left( 3^{\sqrt{2}} \right)^{\sqrt{2}} = 3^{\sqrt{2} \cdot \sqrt{2}} = 3^2 = 9 ,
\qquad
5^{1 + \sqrt{3}} \cdot 5^{1 - \sqrt{3}} = 5^{2} = 25 .
$$
Ces lois découlent de celles qui concernent les exposants rationnels par les approximations utilisées dans la définition. Nous omettons la preuve.
:::

::::teorema{#confronto-potenze titolo="Comparer des puissances de même base"}
Soient $u$ et $v$ des nombres réels avec $u < v$.
- Si $a > 1$, alors $a^u < a^v$.
- Si $0 < a < 1$, alors $a^u > a^v$.

Le théorème nous permet de comparer les puissances avec la même base en comparant leurs exposants. Puisque $\sqrt{5} \approx 2.236 < 2.3$ et la base $3$ sont supérieures à $1$, nous avons $3^{\sqrt{5}} < 3^{2.3}$. Puisque $\dfrac{1}{3} < \dfrac{1}{2}$ et la base $0.5$ se situent entre $0$ et $1$, nous avons plutôt $0.5^{\frac{1}{3}} > 0.5^{\frac{1}{2}}$.

:::dimostrazione
Nous prouvons le théorème pour les exposants rationnels. Le cas réel découle de la définition par approximation. L’idée est de montrer qu’une puissance avec une base supérieure à $1$ et un exposant positif est supérieure à $1$, puis d’écrire $a^v$ comme $a^u$ multiplié par une telle puissance.

Soit $a > 1$ et soit $r = \dfrac{m}{n}$ un nombre rationnel positif, avec des nombres naturels $m$ et $n$. Le nombre $a^m$ est le produit de facteurs $m$ supérieurs à $1$, donc $a^m > 1$. Si $\sqrt[n]{a^m} \leq 1$, le relèvement des deux côtés à la puissance $n$ donnerait $a^m \leq 1$, ce qui est faux. Par conséquent, $a^r = \sqrt[n]{a^m} > 1$.

Maintenant, laissez $u < v$. Le nombre $v - u$ est positif, donc $a^{v - u} > 1$. Multiplier les deux côtés par le nombre positif $a^u$ donne
$$
a^v = a^u \cdot a^{v - u} > a^u \cdot 1 = a^u .
$$
Si $0 < a < 1$, la base $\dfrac{1}{a}$ est supérieure à $1$ et nous avons $a^x = \left( \dfrac{1}{a} \right)^{-x}$. De $u < v$ il s’ensuit que $-u > -v$, donc par le premier cas $\left( \dfrac{1}{a} \right)^{-u} > \left( \dfrac{1}{a} \right)^{-v}$, c’est-à-dire $a^u > a^v$.
:::
::::

## La fonction exponentielle

:::definizione{#funzione-esponenziale titolo="Fonction exponentielle"}
Soit $a$ un nombre réel avec $a > 0$ et $a \neq 1$. La **fonction exponentielle** avec la base $a$ est la fonction
$$
f(x) = a^x ,
$$
qui attribue à chaque nombre réel $x$ la puissance avec base $a$ et exposant $x$. Nous excluons la base $1$ parce que $1^x = 1$ pour chaque $x$, ce qui donnerait une fonction constante. Pour $a = 2$ certaines valeurs sont
$$
2^{-2} = \frac{1}{4} ,
\quad
2^{-1} = \frac{1}{2} ,
\quad
2^{0} = 1 ,
\quad
2^{1} = 2 ,
\quad
2^{2} = 4 ,
\quad
2^{3} = 8 .
$$
Chaque fois que $x$ augmente de $1$, la valeur de la fonction est multipliée par $2$. Cette propriété distingue une fonction exponentielle d’une fonction linéaire, pour laquelle chaque augmentation de $1$ dans la variable ajoute un montant fixe à la valeur de la fonction.
:::

:::teorema{#proprieta-funzione-esponenziale titolo="Propriétés de la fonction exponentielle"}
Soit $f(x) = a^x$ avec $a > 0$ et $a \neq 1$.
- Le domaine est $\mathbb{R}$ et l’image est $(0, +\infty)$. En particulier, $a^x > 0$ pour chaque $x$.
- Le graphique passe par les points $(0, 1)$ et $(1, a)$.
- Si $a > 1$, la fonction augmente strictement. Si $0 < a < 1$, il est décroissante stricte.
- L’axe $x$, c’est-à-dire la droite $y = 0$, est une **asymptote horizontal**. Cela signifie que le graphique approche la droite sans la toucher, à gauche si $a > 1$ et à droite si $0 < a < 1$.

Par exemple, $2^{-10} = \dfrac{1}{1024} \approx 0.001$, donc à $x = -10$ le graphique de $2^x$ est environ un millième d’unité de l’axe $x$. La monotonicité découle du théorème sur la comparaison des puissances avec la même base. Nous acceptons sans preuve que chaque nombre positif est une valeur de la fonction. Ce fait conduit à la définition du logarithme.

::grafico{f="2^x;0.5^x" punti="0,1,pieno;1,2,pieno;-1,2,pieno" xmin=-4 xmax=4 ymin=-1 ymax=8 legenda="y = 2^x;y = \left(\frac{1}{2}\right)^x" titolo="Le graphique de $2^x$ augmente et celui de $\left(\dfrac{1}{2}\right)^x$ diminue. Les deux passent par $(0, 1)$ et ont l’axe $x$ comme asymptote"}

:::

:::osservazione{#basi-reciproche titolo="Bases inverses l’une de l’autre"}
Les lois exposantes donnent $\left( \dfrac{1}{a} \right)^x = a^{-x}$. La valeur de $\left( \dfrac{1}{2} \right)^x$ à un point $x$ est donc égale à la valeur de $2^x$ au point opposé $-x$. Par exemple, $\left( \dfrac{1}{2} \right)^{3} = 2^{-3} = \dfrac{1}{8}$. Les graphiques de $a^x$ et $\left( \dfrac{1}{a} \right)^x$ sont donc des reflets les uns des autres dans l’axe $y$, comme le montrent les points $(1, 2)$ et $(-1, 2)$ de la figure précédente.
:::

:::osservazione{#confronto-basi titolo="Comparaison des différentes bases"}
Soit $1 < a < b$. Pour $x > 0$, la base plus grande donne la puissance plus grande, c’est-à-dire $a^x < b^x$. Pour $x < 0$, l’inégalité est inversée. Par exemple, $2^2 = 4 < 9 = 3^2$, alors que $2^{-1} = \dfrac{1}{2} > \dfrac{1}{3} = 3^{-1}$. Ainsi, à droite de l’axe $y$, le graphique de $3^x$ se situe au-dessus de celui de $2^x$ et augmente plus rapidement. À gauche, il se trouve en dessous et s’approche plus rapidement de l’axe $x$.

::grafico{f="2^x;3^x" punti="0,1,pieno;2,4,pieno;2,9,pieno" segmenti="2,0,2,9" xmin=-4 xmax=3 ymin=-1 ymax=10 legenda="y = 2^x;y = 3^x" titolo="Pour $x > 0$, le graphique de $3^x$ est au-dessus de celui de $2^x$, et pour $x < 0$ il est au-dessous. À $x = 2$ les valeurs sont $4$ et $9$"}

:::

::::teorema{#iniettivita-esponenziale titolo="La fonction exponentielle est injective"}
Soit $a > 0$ et $a \neq 1$. Pour chaque paire de nombres réels $u$ et $v$,
$$
a^u = a^v \iff u = v .
$$
En d’autres termes, les puissances ayant la même base ne sont égaux que lorsqu’ils ont le même exposant. Ce théorème est la base pour résoudre des équations exponentielles. Par exemple, $2^x = 32 = 2^5$ implique $x = 5$.

:::dimostrazione
Si $u = v$, les deux puissances sont les mêmes et donc égaux. À l’inverse, supposons $u \neq v$, par exemple $u < v$. Par le théorème sur la comparaison des puissances avec la même base, si $a > 1$ puis $a^u < a^v$, et si $0 < a < 1$ puis $a^u > a^v$. Dans les deux cas, $a^u \neq a^v$. Par conséquent, l’égalité $a^u = a^v$ implique $u = v$.
:::
::::

:::osservazione{#esponenziale-e-potenza titolo="Fonctions puissances et fonctions exponentielles"}
Dans les fonctions $2^x$ et $x^2$, les nombres $2$ et $x$ échangent les rôles de base et d’exposant. Pour les grandes $x$ les deux fonctions se développent très différemment. Les fonctions sont égales pour $x = 2$ et pour $x = 4$ parce que $2^2 = 2^2$ et $2^4 = 16 = 4^2$. Pour $x = 3$, nous avons $2^3 = 8 < 9 = 3^2$, alors que pour $x = 10$, nous avons $2^{10} = 1024$ par rapport à $10^2 = 100$. Pour chaque $x > 4$, la fonction exponentielle dépasse la fonction de puissance, et la différence continue d’augmenter. Une comparaison précise utilise des limites, un sujet dans le cours de cinquième année.
:::

## Le nombre e

:::definizione{#numero-e titolo="Le nombre e"}
Un capital de $1$ euro est déposé pour un an à un taux d’intérêt annuel de $100\%$. Si des intérêts sont payés une fois, le solde à la fin de l’année est de $1 + 1 = 2$. Si l’année est divisée en périodes $n$ et que, pour chaque période, l’intérêt au taux $\dfrac{1}{n}$ est payé sur le solde déjà accumulé, le solde à la fin de l’année est
$$
\left( 1 + \frac{1}{n} \right)^n .
$$
Pour $n = 2$, nous obtenons $1.5^2 = 2.25$, pour $n = 12$ environ $2.613$, pour $n = 365$ environ $2.7146$, et pour $n = 10\,000$ environ $2.7181$. À mesure que $n$ augmente, ces nombres augmentent et approchent un nombre irrationnel indiqué par la lettre $e$.
$$
e = 2.718281828\ldots
$$
Le numéro $e$ s’appelle **Numéro d’Euler**. Une limite donne une signification précise au mot « approche », comme nous le verrons dans le sujet de la cinquième année sur les limites.

::grafico{f="2.718281828" punti="1,2,pieno;2,2.25,pieno;3,2.370,pieno;4,2.441,pieno;5,2.488,pieno;6,2.522,pieno;7,2.546,pieno;8,2.566,pieno;9,2.581,pieno;10,2.594,pieno" xmin=0 xmax=11 ymin=0 ymax=3 nomi="n,y" legenda="y = e" titolo="Les valeurs de $\left(1 + \dfrac{1}{n}\right)^n$ pour $n$ de $1$ à $10$ augmentent et restent en dessous de la droite $y = e$"}

:::

:::definizione{#esponenziale-naturale titolo="La fonction exponentielle naturelle"}
La fonction exponentielle avec base $e$,
$$
f(x) = e^x ,
$$
est appelé la **fonction exponentielle naturelle** et est également indiqué par $\exp x$. Comme $2 < e < 3$, la fonction augmente, et son graphique se situe entre ceux de $2^x$ et $3^x$. Parmi toutes les fonctions exponentielles, $e^x$ est la seule dont la droite tangente au point $(0, 1)$ a la pente $1$, c’est-à-dire la droite $y = x + 1$. Cette propriété explique l’utilisation de la base $e$ en science et en analyse mathématique. Le sujet de cinquième année sur les dérivées montre que $e^x$ est égal à son propre dérivée.

Les calculs avec la fonction exponentielle naturelle suivent les mêmes règles que pour toute autre base. Par exemple,
$$
\frac{e^{3x}}{e^{x - 1}} = e^{3x - (x - 1)} = e^{2x + 1} ,
\qquad
e^2 \approx 7.389 .
$$

::grafico{f="exp(x);x+1" punti="0,1,pieno" xmin=-4 xmax=3 ymin=-2 ymax=8 legenda="y = e^x;y = x + 1" titolo="La droite $y = x + 1$ est tangente au graphique de $e^x$ à $(0, 1)$, et le graphique se trouve au-dessus de la droite"}

:::

## Transformations de la courbe représentative<span id="transformations-du-graphique"></span>

:::teorema{#traslazioni-grafico titolo="Transformations de la courbe exponentielle"}
Supposons que $a > 0$ et $a \neq 1$, et que $h$ et $k$ soient des nombres réels. Le graphique de
$$
y = a^{x - h} + k
$$
est obtenu en déplaçant le graphique de $y = a^x$ par des unités $h$ horizontalement et $k$ verticalement. Par conséquent, l’asymptote horizontal devient la droite $y = k$, l’image devient $(k, +\infty)$, et le point $(0, 1)$ passe à $(h, 1 + k)$. La fonction a la même monotonicité que $a^x$.

Par exemple, $y = 2^{x + 1} - 4$ est obtenu à partir de $y = 2^x$ en déplaçant l’unité $1$ vers la gauche et $4$ vers le bas. L’asymptote est $y = -4$ et l’image est $(-4, +\infty)$. Le graphique croise l’axe $y$ à $(0, 2 - 4) = (0, -2)$. Il traverse l’axe $x$ où $2^{x + 1} = 4 = 2^2$, c’est-à-dire à $x = 1$.

::grafico{f="2^x;2^(x+1)-4" punti="0,-2,pieno;1,0,pieno;-1,-3,pieno" asintoti="y=-4" xmin=-5 xmax=3 ymin=-5 ymax=8 legenda="y = 2^x;y = 2^{x+1} - 4" titolo="Le graphique de $2^{x+1} - 4$ est le graphique de $2^x$ décalé $1$ vers la gauche et $4$ vers le bas, avec l’asymptote $y = -4$"}

:::

:::teorema{#simmetrie-grafico titolo="Symétries et valeurs absolues"}
Soit $a > 0$, $a \neq 1$ et $k > 0$. À partir du graphique de $y = a^x$,
- le graphique de $y = -a^x$ est sa réflexion sur l’axe $x$, avec l’image $(-\infty, 0)$ ;
- le graphique de $y = a^{-x}$ est sa réflexion dans l’axe $y$ ;
- le graphique de $y = a^{|x|}$ coïncide avec celui de $a^x$ pour $x \geq 0$, et pour $x < 0$, il est le reflet de cette partie dans l’axe $y$ ;
- le graphique de $y = \left| a^x - k \right|$ est obtenu à partir du graphique de $a^x - k$ en reflétant la partie située sous l’axe $x$ vers le haut.

Ces règles nous permettent de dessiner de nombreux graphiques sans tableaux de valeurs. Par exemple, $y = 4 - 2^x$ est obtenu en réfléchissant $2^x$ sur l’axe $x$ et en déplaçant les unités $4$ vers le haut. Il est décroissante, a une image $(-\infty, 4)$ et une asymptote $y = 4$, et traverse l’axe $x$ à $x = 2$ parce que $2^2 = 4$.

::grafico{f="2^abs(x)" punti="0,1,pieno;2,4,pieno;-2,4,pieno" xmin=-4 xmax=4 ymin=-1 ymax=9 legenda="y = 2^{|x|}" titolo="Le graphique de $2^{|x|}$ est symétrique à l’axe $y$ et a une valeur minimale $1$ à $x = 0$"}

:::

:::esempio{titolo="Courbe de y = |2^x - 4|"}
Le graphique de $y = 2^x - 4$ est le graphique de $2^x$ décalés $4$ unités vers le bas. Il a l’asymptote $y = -4$, traverse l’axe $y$ à $(0, -3)$ et l’axe $x$ à $(2, 0)$, et est négatif pour $x < 2$. La prise de la valeur absolue laisse la partie avec $x \geq 2$ inchangé et reflète la partie avec $x$ vers le haut dans l’axe $x < 2$. Par conséquent, le graphique de $\left| 2^x - 4 \right|$ passe par $(0, 3)$, touche l’axe $x$ à $(2, 0)$ et s’approche de la droite $y = 4$ à gauche. Cette droite est la nouvelle asymptote.

::grafico{f="abs(2^x-4)" punti="0,3,pieno;2,0,pieno" asintoti="y=4" xmin=-5 xmax=4 ymin=-1 ymax=9 legenda="y = |2^x - 4|" titolo="Le graphique de $|2^x - 4|$ touche l’axe $x$ à $x = 2$ et a la droite $y = 4$ comme asymptote à gauche"}

:::

## Équations exponentielles de même base

:::definizione{#equazione-esponenziale titolo="Équations exponentielles"}
Une **équation exponentielle** est une équation dans laquelle l’inconnu apparaît dans l’exposant d’une ou plusieurs puissances. Des exemples d’équations exponentielles sont
$$
3^x = 81 ,
\qquad
4^x - 2^{x + 1} = 8 ,
\qquad
5^x = 2 .
$$
Le cas le plus simple est l’**équation élémentaire** $a^x = b$, avec $a > 0$ et $a \neq 1$. Puisque l’image de la fonction exponentielle est $(0, +\infty)$, l’équation n’a pas de solution si $b \leq 0$ et exactement une solution si $b > 0$. Par exemple, $2^x = -4$ n’a pas de solution car $2^x > 0$ pour chaque $x$. L’équation $2^x = \dfrac{1}{8}$ a la solution $x = -3$ parce que $\dfrac{1}{8} = 2^{-3}$.
:::

:::teorema{#equazioni-stessa-base titolo="Équations avec la même base"}
Supposons que $a > 0$ et $a \neq 1$, et que $f(x)$ et $g(x)$ soient deux expressions dans le $x$ inconnu. Pour chaque $x$ pour lequel $f(x)$ et $g(x)$ sont définis,
$$
a^{f(x)} = a^{g(x)} \iff f(x) = g(x) .
$$
Cette équivalence s’ensuit parce que la fonction exponentielle est un à un. Pour l’appliquer, écrivez les deux côtés comme des puissances avec la même base et ensuite assimilez les exposants. Par exemple, puisque $9 = 3^2$ et $27 = 3^3$,
$$
9^{x + 1} = 27^{x}
\iff
3^{2x + 2} = 3^{3x}
\iff
2x + 2 = 3x
\iff
x = 2 .
$$
La vérification par substitution donne $9^3 = 729 = 27^2$.
:::

:::esempio{titolo="Exposants contenant des radicaux et des fractions"}
Résoudre $\sqrt{2^{x}} = 4^{x - 3}$. Le côté gauche est $\left( 2^x \right)^{\frac{1}{2}} = 2^{\frac{x}{2}}$ et le côté droit est $\left( 2^2 \right)^{x - 3} = 2^{2x - 6}$. L’équation des exposants donne
$$
\frac{x}{2} = 2x - 6
\iff
x = 4x - 12
\iff
x = 4 .
$$
Pour $x = 4$ les deux membres sont égaux à $4$.

Si l’exposant contient une fraction, inclure la restriction sur son domaine. Par exemple, $2^{\frac{6}{x}} = 8$ est défini pour $x \neq 0$ et est équivalent à $\dfrac{6}{x} = 3$, donc $x = 2$, qui satisfait à la restriction.
:::

:::teorema{#raccoglimento titolo="Résoudre des équations en mettant un facteur commun en évidence"}
Lorsque des puissances avec la même base apparaissent avec des exposants qui diffèrent par des constantes, comme $a^{x + 1}$, $a^{x}$ et $a^{x - 1}$, écrivez chacun comme un produit $a^{x + c} = a^c \cdot a^x$ et factor out $a^x$. L’équation se réduit ensuite à une équation élémentaire. Par exemple,
$$
3^{x + 1} + 3^{x - 1} = 30
\iff
3^x \left( 3 + \frac{1}{3} \right) = 30
\iff
3^x \cdot \frac{10}{3} = 30
\iff
3^x = 9 ,
$$
donc $x = 2$. La vérification par substitution donne $3^3 + 3^1 = 27 + 3 = 30$.
:::

:::attenzione
Une somme de puissances ayant la même base ne peut être réduite à une seule puissance en ajoutant leurs exposants. Par exemple, $2^x + 2^{x + 1} \neq 2^{2x + 1}$, comme on le voit en prenant $x = 1$, lorsque le côté gauche est $2 + 4 = 6$ et le côté droit est $2^3 = 8$. Factoring donne l’expression correcte, $2^x + 2^{x + 1} = 2^x (1 + 2) = 3 \cdot 2^x$.
:::

:::osservazione{#stesso-esponente titolo="Différentes bases avec le même exposant"}
Soient $a$ et $b$ soient des nombres positifs distincts. La division aux deux membres de l’équation $a^{f(x)} = b^{f(x)}$ par la quantité positive $b^{f(x)}$ donne $\left( \dfrac{a}{b} \right)^{f(x)} = 1 = \left( \dfrac{a}{b} \right)^0$. La base $\dfrac{a}{b}$ est différente de $1$, donc l’équation est équivalente à $f(x) = 0$. Par exemple, $2^{x - 3} = 5^{x - 3}$ a la solution unique $x = 3$, à laquelle les deux membres sont égaux à $1$.
:::

## Résoudre les équations par substitution

:::teorema{#sostituzione-esponenziale titolo="La substitution t = a^x"}
Si une équation ne contient que les puissances $a^{2x}$, $a^{x}$, puissances de la forme $a^{x + c}$ et constantes, set
$$
t = a^x , \qquad t > 0 ,
$$
et écrivez $a^{2x} = \left( a^x \right)^2 = t^2$. Cela donne une équation algébrique dans le $t$ inconnu. Seules ses solutions positives sont admissibles, car $a^x > 0$ pour chaque $x$. Pour chaque solution positive, résolvez l’équation élémentaire $a^x = t$. Par exemple,
$$
4^x - 6 \cdot 2^x + 8 = 0
\iff
t^2 - 6t + 8 = 0
\iff
(t - 2)(t - 4) = 0 .
$$
De $2^x = 2$ nous obtenons $x = 1$, et de $2^x = 4$ nous obtenons $x = 2$. Les solutions sont donc $x = 1$ et $x = 2$.
:::

:::esempio{titolo="Une valeur inadmissible de t"}
Résoudre $9^x - 2 \cdot 3^{x + 1} - 27 = 0$. Comme $9^x = \left( 3^x \right)^2$ et $3^{x + 1} = 3 \cdot 3^x$, le choix $t = 3^x$ donne
$$
t^2 - 6t - 27 = 0
\iff
(t - 9)(t + 3) = 0 .
$$
La solution $t = -3$ est inadmissible parce que $3^x$ est positive. Cela laisse $3^x = 9$, donc l’équation a la solution unique $x = 2$.
:::

:::esempio{titolo="Exposants opposés"}
Résoudre $2^x + 2^{1 - x} = 3$. Le deuxième terme est $2^{1 - x} = \dfrac{2}{2^x}$, donc le paramètre $t = 2^x$ donne
$$
t + \frac{2}{t} = 3
\iff
t^2 - 3t + 2 = 0
\iff
(t - 1)(t - 2) = 0 .
$$
La multiplication par $t$ est valide parce que $t > 0$. Les solutions $t = 1$ et $t = 2$ sont toutes deux positives, donc $2^x = 1$ et $2^x = 2$ donnent les solutions $x = 0$ et $x = 1$.
:::

:::osservazione{#equazioni-omogenee titolo="Équations homogènes"}
Les bases de l’équation $4^x + 6^x = 2 \cdot 9^x$ sont $4 = 2^2$, $6 = 2 \cdot 3$ et $9 = 3^2$. Diviser les deux côtés par la quantité positive $9^x$ donne
$$
\left( \frac{4}{9} \right)^x + \left( \frac{6}{9} \right)^x = 2
\iff
\left( \frac{2}{3} \right)^{2x} + \left( \frac{2}{3} \right)^{x} = 2 .
$$
Avec $t = \left( \dfrac{2}{3} \right)^x$, l’équation devient $t^2 + t - 2 = 0$, c’est-à-dire $(t - 1)(t + 2) = 0$. La solution $t = -2$ est inadmissible et $\left( \dfrac{2}{3} \right)^x = 1$ donne $x = 0$.
:::

## Équations à bases différentes et résolution graphique<span id="équations-avec-différentes-bases-et-la-méthode-graphique"></span>

:::teorema{#equazioni-con-logaritmi titolo="L’équation a^x = b et le logarithme"}
Soit $a > 0$, $a \neq 1$ et $b > 0$. L’équation $a^x = b$ a exactement une solution, puisque $b$ est dans l’image de la fonction exponentielle et que la fonction est un à un. Cette solution est appelée **logarithme** à base $a$ de $b$ et est écrite
$$
a^x = b \iff x = \log_a b .
$$
Lorsque $b$ est une puissance connue de $a$, le logarithme est un nombre entier ou rationnel. Sinon, nous la laissons sous forme logarithmique ou approximative. Par exemple, $2^x = 7$ a la solution $x = \log_2 7$, qui se situe entre $2$ et $3$ parce que $2^2 = 4 < 7 < 8 = 2^3$. Sa valeur est $\log_2 7 \approx 2.807$. Les propriétés des logarithmes et leur utilisation dans les équations avec différentes bases sont abordées dans le sujet sur logarithmes.
:::

:::esempio{titolo="Deux bases différentes"}
Résoudre $3^{x - 1} = 5$. Par la définition d’un logarithme, $x - 1 = \log_3 5$, donc $x = 1 + \log_3 5$.

Dans l’équation $2^x = 3^{x - 1}$, les bases $2$ et $3$ ne peuvent pas être exprimées en puissance d’une base commune. Prendre le logarithme népérien $\ln$, c’est-à-dire le logarithme avec base $e$, des deux côtés et utiliser la règle $\ln a^x = x \ln a$, prouvée dans le sujet sur logarithmes.
$$
x \ln 2 = (x - 1) \ln 3
\iff
x \left( \ln 3 - \ln 2 \right) = \ln 3
\iff
x = \frac{\ln 3}{\ln 3 - \ln 2} .
$$
La valeur approximative est $x \approx 2.71$.
:::

:::teorema{#metodo-grafico titolo="Résoudre les équations graphiquement"}
Les solutions de l’équation $f(x) = g(x)$ sont les coordonnées horizontales des intersections des graphiques de $y = f(x)$ et $y = g(x)$. La méthode graphique s’applique lorsqu’une équation contient à la fois un exponentiel et un polynôme et ne peut être résolue par des méthodes algébriques. Le graphique montre le nombre de solutions et le nombre entre lesquelles elles se trouvent.

Par exemple, dans l’équation $2^x = 3 - x$, le côté gauche est une fonction croissante et le côté droit une fonction décroissante, de sorte que leurs graphiques se croisent au plus une fois. Pour $x = 1$, nous avons $2^1 = 2 = 3 - 1$, d’où l’équation a la solution unique $x = 1$.

::grafico{f="2^x;3-x" punti="1,2,pieno" segmenti="1,0,1,2" xmin=-3 xmax=4 ymin=-2 ymax=7 legenda="y = 2^x;y = 3 - x" titolo="Le graphique croissant de $2^x$ et la droite décroissante $y = 3 - x$ se croisent en un seul point avec la coordonnée horizontale $x = 1$"}

:::

:::esempio{titolo="Une solution exacte et une solution approximative"}
Déterminer les solutions de $2^x = x + 2$. Pour $x = 2$ les deux membres sont égaux à $4$, donc $x = 2$ est une solution. La figure montre une deuxième intersection avec une coordonnée horizontale négative. Pour $x = -2$, nous avons $2^{-2} = \dfrac{1}{4} > 0 = -2 + 2$, alors que pour $x = -1$, nous avons $2^{-1} = \dfrac{1}{2} < 1 = -1 + 2$. Entre $-2$ et $-1$ la différence $2^x - (x + 2)$ change signe, donc la deuxième solution se situe entre $-2$ et $-1$. Tester d’autres valeurs donne $x \approx -1.69$.

::grafico{f="2^x;x+2" punti="2,4,pieno;-1.69,0.31,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 legenda="y = 2^x;y = x + 2" titolo="La droite $y = x + 2$ relie le graphique de $2^x$ à $x = 2$ et à un point avec une coordination horizontale entre $-2$ et $-1$"}

:::

## Inéquations exponentielles

::::teorema{#disequazioni-esponenziali titolo="Inéquations de même base"}
Soient $f(x)$ et $g(x)$ des expressions dans le $x$ inconnu, considérées où elles sont définies.
- Si $a > 1$, alors $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$, la direction de l’inégalité est *conservés*.
- Si $0 < a < 1$, alors $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$, la direction de l’inégalité est *inversé*.

Les mêmes équivalences sont maintenues avec $\geq$ au lieu de $>$. Par exemple, $2^x > 4$ est équivalent à $2^x > 2^2$, c’est-à-dire à $x > 2$, alors que $\left( \dfrac{1}{3} \right)^{x - 1} \geq 9 = \left( \dfrac{1}{3} \right)^{-2}$ est équivalent à $x - 1 \leq -2$, c’est-à-dire à $x \leq -1$.

::grafico{f="2^x;4" punti="2,4,vuoto" segmenti="2,0,2,4" xmin=-3 xmax=4 ymin=-1 ymax=9 legenda="y = 2^x;y = 4" titolo="Le graphique de $2^x$ se trouve au-dessus de la droite $y = 4$ précisément quand $x > 2$"}

:::dimostrazione
Nous prouvons l’affaire $a > 1$. Le cas $0 < a < 1$ est similaire, les inégalités étant inversées. Si $f(x) > g(x)$, le théorème sur la comparaison des puissances avec la même base donne $a^{f(x)} > a^{g(x)}$. Inversement, supposons $a^{f(x)} > a^{g(x)}$. Si $f(x) = g(x)$, les puissances seraient égaux, et si $f(x) < g(x)$, nous aurions $a^{f(x)} < a^{g(x)}$. Les deux cas contredisent l’hypothèse, donc $f(x) > g(x)$.
:::
::::

:::attenzione
La direction ne s’inverse que lorsque la base est entre $0$ et $1$. Le signe de l’exposant ne joue aucun rôle. Par exemple, $2^{-x} > 8$ a la base $2 > 1$, donc il est équivalent à $-x > 3$, c’est-à-dire $x < -3$. Ici, la direction ne change que dans la dernière étape, lorsque les deux membres sont multipliés par $-1$. En effet, pour $x = -4$, nous avons $2^{4} = 16 > 8$.
:::

:::osservazione{#secondo-membro-negativo titolo="Un membre de droite négatif ou nul"}
Comme $a^{f(x)} > 0$ où que soit défini l’exposant, l’inégalité $a^{f(x)} > b$ avec $b \leq 0$ tient pour chaque $x$ dans le domaine de l’exposant, et l’inégalité $a^{f(x)} < b$ avec $b \leq 0$ n’a pas de solutions. Par exemple, $5^x > -3$ détient pour chaque $x$, et $3^{\frac{1}{x}} \leq 0$ n’a pas de solutions. Si $b > 0$ n’est pas une puissance connue de la base, écrivez $b = a^{\log_a b}$. Par exemple, $3^x > 5$ est équivalent à $x > \log_3 5$.
:::

:::teorema{#disequazioni-sostituzione titolo="Résoudre des inéquations par substitution"}
Les inégalités contenant $a^{2x}$ et $a^x$ peuvent être résolues en remplaçant $t = a^x$ et en imposant la condition $t > 0$. Résoudre l’inégalité de $t$, entrecroisez sa solution avec $t > 0$ et revenez à l’inconnu $x$ original en utilisant le théorème sur les inégalités avec la même base. Par exemple, avec $t = 2^x$,
$$
4^x - 3 \cdot 2^x - 4 < 0
\iff
t^2 - 3t - 4 < 0
\iff
(t - 4)(t + 1) < 0
\iff
-1 < t < 4 .
$$
Combiner cela avec la condition $t > 0$ donne $0 < 2^x < 4$. L’inégalité $2^x > 0$ est maintenue pour chaque $x$, alors que $2^x < 4 = 2^2$ est équivalent à $x < 2$ parce que la base dépasse $1$. La solution est donc $x < 2$.
:::

:::esempio{titolo="Une inéquation rationnelle"}
Résoudre $\dfrac{2^x - 8}{3^x - 1} \leq 0$. Le dénominateur s’annule à $x = 0$, qui doit être exclu. Examiner les signes du numérateur et du dénominateur.
- Le numérateur est positif pour $2^x > 8 = 2^3$, c’est-à-dire pour $x > 3$, et s’annule à $x = 3$.
- Le dénominateur est positif pour $3^x > 1 = 3^0$, c’est-à-dire pour $x > 0$.

Le quotient est négatif lorsque le numérateur et le dénominateur ont des signes opposés, c’est-à-dire pour $0 < x < 3$, et s’annule à $x = 3$. La solution est donc $0 < x \leq 3$.
:::

## Modèles de croissance et de décroissance

:::definizione{#modello-discreto titolo="Croissance exponentielle et décroissance"}
Une quantité présente **croissance exponentielle** si elle est multipliée par le même facteur $q > 1$ dans chaque intervalle de temps d’une longueur égale. Il montre **désintégration exponentielle** si le facteur est $0 < q < 1$. Écriture de $N_0$ pour la valeur initiale, après les intervalles de $n$ la valeur est
$$
N_n = N_0 \, q^n .
$$
Si la quantité augmente de $p\%$ dans chaque intervalle, le facteur est $q = 1 + \dfrac{p}{100}$. Si elle diminue de $p\%$, le facteur est $q = 1 - \dfrac{p}{100}$. Par exemple, une population d’individus de $800$ qui croissent de $5\%$ par année est décrite par $N_n = 800 \cdot 1.05^n$. Après deux ans, il y a des individus $800 \cdot 1.1025 = 882$. Chaque année, le pourcentage s’applique à la population de l’année précédente, de sorte que l’augmentation au cours de la deuxième année, les individus $42$, dépasse l’augmentation au cours de la première année, les individus $40$.
:::

:::teorema{#interesse-composto titolo="Intérêts composés"}
Un principal $C$ est investi au taux annuel $i$, exprimé en décimale, et l’intérêt est ajouté au capital à la fin de chaque année. Après $n$ ans, le **montant cumulé**, c’est-à-dire le principal plus intérêt, est
$$
M = C \, (1 + i)^n .
$$
Chaque année, le solde est multiplié par $1 + i$, de sorte que le montant accumulé suit un modèle de croissance exponentielle. Par exemple, $2000$ euros à $3\%$ par an donnent, après $2$ ans, $M = 2000 \cdot 1.03^2 = 2121.80$ euros et, après $10$ ans, environ $2687.83$ euros. Avec **simple intérêt**, pour lequel l’intérêt est toujours calculé sur le principal initial, le montant cumulé serait $C \, (1 + n i)$, c’est-à-dire $2120$ euros après $2$ ans et $2600$ euros après $10$ ans.
:::

:::definizione{#tempo-dimezzamento titolo="Demi-vie"}
Dans un échantillon de substance radioactive, le nombre de noyaux diminue au fil du temps. Le **demi-vie** $T$ est le temps nécessaire pour que le nombre de noyaux tombe à la moitié de sa valeur originale. Après un temps $t$, le nombre de demi-vies écoulées est $\dfrac{t}{T}$, donc
$$
N(t) = N_0 \left( \frac{1}{2} \right)^{\frac{t}{T}} .
$$
Le rapport $\dfrac{t}{T}$ est sans dimension car $t$ et $T$ sont mesurés dans la même unité. Par exemple, le carbone-14 a une demi-vie d’environ $5730$ ans. Après $11\,460$ ans, c’est-à-dire après deux demi-vies, $\left( \dfrac{1}{2} \right)^2 = \dfrac{1}{4}$ des noyaux originaux restent.

::grafico{f="100*0.5^(x/5)" punti="0,100,pieno;5,50,pieno;10,25,pieno;15,12.5,pieno" segmenti="5,0,5,50;0,50,5,50;10,0,10,25;0,25,10,25" xmin=0 xmax=20 ymin=0 ymax=100 nomi="t,N" legenda="N = 100 \cdot \left(\frac{1}{2}\right)^{\frac{t}{5}}" titolo="Avec $N_0 = 100$ et $T = 5$, le nombre de noyaux est divisé par deux par les unités de temps $5$, ce qui donne $100$, $50$, $25$, $12.5$"}

:::

:::definizione{#modello-continuo titolo="Un modèle continu avec base e"}
En science, la croissance et la désintégration sont souvent exprimées en utilisant la fonction exponentielle naturelle :
$$
N(t) = N_0 \, e^{k t} ,
$$
où $N_0$ est la valeur à $t = 0$ et $k$ est une constante. Le modèle décrit la croissance si $k > 0$ et la désintégration si $k < 0$. Dans chaque unité de temps, la quantité est multipliée par $e^{k}$, donc le modèle coïncide avec $N_0 \, q^t$ pour $q = e^{k}$. Le **du doublement du temps** est le temps $T$ pour lequel $e^{kT} = 2$, c’est-à-dire $T = \dfrac{\ln 2}{k}$, utilise le logarithme népérien. Par exemple, avec $k = 0.02$ par année, le temps de doublement est de $\dfrac{\ln 2}{0.02} \approx 34.7$ ans.
:::

:::esempio{titolo="Une colonie bactérienne"}
Une colonie bactérienne double toutes les $20$ minutes et contient initialement des bactéries $500$. Après $t$ minutes, le nombre de doubles est $\dfrac{t}{20}$, donc
$$
N(t) = 500 \cdot 2^{\frac{t}{20}} .
$$
Après deux heures, soit $120$ minutes, le nombre de doublons est $6$ et le nombre de bactéries est $500 \cdot 2^6 = 32\,000$. Pour trouver le moment où il y a des bactéries $4000$, résolvez l’équation exponentielle $2^{\frac{t}{20}} = 8 = 2^3$, qui donne $\dfrac{t}{20} = 3$, c’est-à-dire $t = 60$ minutes.
:::
