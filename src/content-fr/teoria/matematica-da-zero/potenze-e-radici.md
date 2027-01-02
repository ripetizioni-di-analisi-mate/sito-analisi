---
titolo: "Puissances et racines"
sommario: "Justifier les règles de calcul sur les puissances et les racines carrées et cubiques. Utiliser les exposants nuls ou négatifs et la notation scientifique, rendre un dénominateur rationnel et découvrir les nombres irrationnels et l’ensemble des réels."
---

## Puissances

:::definizione{#potenza titolo="Puissance"}
Une puissance est une écriture abrégée d’un produit de facteurs identiques. Si $a$ est un nombre et $n$ un entier naturel strictement supérieur à $1$, la **puissance** $a^n$ est le produit de $n$ facteurs tous égaux à $a$.
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ Facteurs}} .
$$
Le nombre $a$ s’appelle la **base** et le nombre $n$ l’**exposant**. L’exposant indique combien de fois la base apparaît comme facteur. Nous définissons également $a^1 = a$. Par exemple,
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32 ,
\qquad
10^3 = 10 \cdot 10 \cdot 10 = 1000 .
$$
Une puissance avec l’exposant $2$ est lue « carré », et une avec l’exposant $3$ est lue « cubed ». Par exemple, la puissance en $7^2 = 49$ est lue « sept carrés ». La définition a été introduite dans le chapitre sur les nombres naturels. Ici nous étudions les règles pour le calcul avec des puissances sans écrire tous les facteurs.
:::

:::esempio{titolo="Puissances de nombres négatifs ou fractionnaires"}
La base peut être un entier ou une fraction. D’après la règle des signes étudiée au chapitre des entiers, une puissance de base négative est positive si l’exposant est pair et négative s’il est impair.
$$
(-3)^2 = (-3) \cdot (-3) = 9 ,
\qquad
(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8 .
$$
Pour multiplier les fractions, multipliez leurs numérateurs ensemble et leurs dénominateurs ensemble. Par conséquent, pour élever une fraction à une puissance, augmenter son numérateur et son dénominateur à cette puissance.
$$
\left( \frac{2}{3} \right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 3} = \frac{4}{9} .
$$
:::

## Propriétés des puissances

::::teorema{#prodotto-stessa-base titolo="Produit de puissances de même base"}
Le produit de deux puissances avec la même base est une puissance avec cette base et un exposant égal à *somme* des exposants. Pour tout nombre $a$ et tout nombre naturel non nul $m$ et $n$, nous avons
$$
a^m \cdot a^n = a^{m+n} .
$$
Par exemple, $2^3 \cdot 2^4 = 2^{3+4} = 2^7 = 128$. La règle donne le produit sans multiplier les facteurs un par un. Même un facteur sans exposant écrit peut être traité comme une puissance parce que $5 = 5^1$, donc $5^2 \cdot 5 = 5^{2+1} = 5^3 = 125$.

:::dimostrazione
L’idée est de compter les facteurs. La puissance $2^3$ contient trois facteurs égaux à $2$ et la puissance $2^4$ contient quatre, donc
$$
2^3 \cdot 2^4 = (2 \cdot 2 \cdot 2) \cdot (2 \cdot 2 \cdot 2 \cdot 2) = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 .
$$
Par la propriété associative de la multiplication, les deux produits peuvent être écrits comme un seul produit. Ce produit contient donc des facteurs $3 + 4 = 7$ égaux à $2$ et $2^7$. Avec la base $a$ et les exposants $m$ et $n$, le raisonnement est le même car le nombre total de facteurs égal à $a$ est de $m + n$.
:::
::::

::::teorema{#quoziente-stessa-base titolo="Quotient de puissances de même base"}
Le quotient de deux puissances ayant la même base est une puissance avec cette base et un exposant égal à *différence* des exposants. Pour tout nombre $a \neq 0$ et tout nombre naturel non nul $m$ et $n$ avec $m > n$, nous avons
$$
\frac{a^m}{a^n} = a^{m-n} .
$$
Par exemple, $\dfrac{3^5}{3^2} = 3^{5-2} = 3^3 = 27$. La condition $a \neq 0$ est nécessaire car le dénominateur d’une fraction doit être non nul. Les cas $m = n$ et $m < n$ conduisent à des exposants nuls et négatifs, respectivement.

:::dimostrazione
L’idée est d’écrire les facteurs et d’annuler. Chaque facteur $3$ du dénominateur annule avec un facteur $3$ dans le numérateur parce que $\dfrac{3}{3} = 1$.
$$
\frac{3^5}{3^2} = \frac{3 \cdot 3 \cdot 3 \cdot 3 \cdot 3}{3 \cdot 3} = 3 \cdot 3 \cdot 3 = 3^3 .
$$
Le numérateur a des facteurs $5 - 2 = 3$, donc le quotient est $3^3$. Avec la base $a$ et les exposants $m > n$, annuler les facteurs $n$ dans le numérateur avec les facteurs $n$ dans le dénominateur, laissant les facteurs $m - n$ dans le numérateur.
:::
::::

::::teorema{#potenza-di-potenza titolo="Puissance d’une puissance"}
La mise en valeur d’une puissance à une autre donne une puissance avec la même base et un exposant égal au *produit* des exposants. Pour tout nombre $a$ et tout nombre naturel non nul $m$ et $n$, nous avons
$$
\left( a^m \right)^n = a^{m \cdot n} .
$$
Par exemple, $\left( 2^3 \right)^2 = 2^{3 \cdot 2} = 2^6 = 64$. Cette règle peut également être utilisée pour écrire une puissance avec une base plus petite. Comme $8 = 2^3$, nous avons $8^4 = \left( 2^3 \right)^4 = 2^{12}$.

:::dimostrazione
Le passage au carré $2^3$ signifie multiplier $2^3$ par elle-même. Par la règle de produit pour les puissances avec la même base, nous avons
$$
\left( 2^3 \right)^2 = 2^3 \cdot 2^3 = 2^{3+3} = 2^6 .
$$
L’exposant $3$ apparaît $2$ fois dans la somme, donc la somme est $3 \cdot 2 = 6$. En général, $\left( a^m \right)^n$ est le produit de facteurs $n$ égaux à $a^m$, et la somme des exposants $n$ égaux à $m$ est $m \cdot n$.
:::
::::

::::teorema{#potenza-prodotto-quoziente titolo="Puissance d’un produit ou d’un quotient"}
Un puissance d’un produit est égal au produit des puissances de ses facteurs, et une puissance d’un quotient est égal au quotient des puissances. Pour deux nombres $a$ et $b$ et tout nombre naturel non nul $n$, nous avons
$$
(a \cdot b)^n = a^n \cdot b^n ,
\qquad
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} \quad \text{avec } b \neq 0 .
$$
Lire de droite à gauche, ces égalités disent que deux puissances avec le *même exposant* peuvent être multipliés ou divisés en multipliant ou en divisant leurs bases. Par exemple,
$$
2^3 \cdot 5^3 = (2 \cdot 5)^3 = 10^3 = 1000 ,
\qquad
\frac{15^2}{5^2} = \left( \frac{15}{5} \right)^2 = 3^2 = 9 .
$$

:::dimostrazione
Pour une puissance d’un produit, écrivez et réarrangez les facteurs. Par les propriétés commutatives et associatives de la multiplication, nous avons
$$
\begin{aligned}
(2 \cdot 5)^3
&= (2 \cdot 5) \cdot (2 \cdot 5) \cdot (2 \cdot 5) \\[6pt]
&= (2 \cdot 2 \cdot 2) \cdot (5 \cdot 5 \cdot 5) \\[6pt]
&= 2^3 \cdot 5^3 .
\end{aligned}
$$
Pour une puissance de quotient, multipliez les fractions en multipliant leurs numérateurs ensemble et leurs dénominateurs ensemble.
$$
\left( \frac{2}{5} \right)^3 = \frac{2}{5} \cdot \frac{2}{5} \cdot \frac{2}{5} = \frac{2 \cdot 2 \cdot 2}{5 \cdot 5 \cdot 5} = \frac{2^3}{5^3} .
$$
Pour tout exposant $n$, les facteurs égaux à $a$ et les facteurs égaux à $b$ se produisent $n$ fois, et le même raisonnement s’applique.
:::
::::

:::attenzione
Les propriétés des puissances s’appliquent aux produits et aux quotients. Un puissance de somme diffère généralement de la somme des puissances. Par exemple, avec $a = 1$ et $b = 2$,
$$
(1 + 2)^2 = 3^2 = 9 ,
\qquad
1^2 + 2^2 = 1 + 4 = 5 .
$$
De même, lorsque nous ajoutons des puissances avec la même base, nous n’ajoutons pas leurs exposants. Par exemple, $2^3 + 2^4 = 8 + 16 = 24$, alors que $2^{3+4} = 2^7 = 128$.
:::

:::esempio{titolo="Une expression qui combine plusieurs propriétés"}
Évaluer $\dfrac{9^2 \cdot 3^5}{27^2}$. Les bases $9$ et $27$ sont des puissances de $3$ parce que $9 = 3^2$ et $27 = 3^3$. Par la règle de la puissance d’une puissance, nous avons donc $9^2 = 3^4$ et $27^2 = 3^6$, donc
$$
\frac{9^2 \cdot 3^5}{27^2} = \frac{3^4 \cdot 3^5}{3^6} = \frac{3^9}{3^6} = 3^3 = 27 .
$$
D’abord appliquer la règle du produit pour les puissances avec la même base dans le numérateur, puis la règle du quotient. Le calcul direct $\dfrac{81 \cdot 243}{729}$ donne le même résultat mais implique des multiplications beaucoup plus longues.
:::

## Exposants nuls et négatifs

:::definizione{#esponente-zero titolo="Exposant nul"}
Pour tout nombre $a \neq 0$, nous définissons
$$
a^0 = 1 .
$$
Ce choix maintient la règle du quotient valide même lorsque les deux exposants sont égaux. Un nombre non nul divisé par lui-même est égal à $1$, donc $\dfrac{5^3}{5^3} = 1$. La règle du quotient donnerait $5^{3-3} = 5^0$, donc nous définissons $5^0 = 1$. Par exemple, $7^0 = 1$, $(-4)^0 = 1$ et $\left( \dfrac{2}{9} \right)^0 = 1$. L’expression $0^0$ n’est pas définie car la division $\dfrac{0^3}{0^3}$ ne peut pas être exécutée.
:::

:::definizione{#esponente-negativo titolo="Exposant négatif"}
Pour tout nombre $a \neq 0$ et tout nombre naturel $n$, nous définissons
$$
a^{-n} = \frac{1}{a^n} .
$$
En d’autres termes, une puissance avec un exposant négatif est la **réciproque** de la puissance avec l’exposant positif correspondant. Ce choix maintient également la règle du quotient valide. Les facteurs d’annulation donnent
$$
\frac{2^3}{2^5} = \frac{2 \cdot 2 \cdot 2}{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2} = \frac{1}{2 \cdot 2} = \frac{1}{2^2} ,
$$
alors que la règle du quotient donnerait $2^{3-5} = 2^{-2}$. Par conséquent, nous définissons $2^{-2} = \dfrac{1}{2^2} = \dfrac{1}{4}$. La réciprocité d’une fraction est obtenue par l’interchange de son numérateur et de son dénominateur, de sorte que
$$
\left( \frac{2}{3} \right)^{-2} = \left( \frac{3}{2} \right)^2 = \frac{9}{4} .
$$
:::

:::esempio{titolo="Puissances de 2 à exposant entier"}
Lorsque l’exposant diminue par $1$, la puissance de $2$ est divisée par $2$.
$$
2^3 = 8 , \quad 2^2 = 4 , \quad 2^1 = 2 , \quad 2^0 = 1 , \quad 2^{-1} = \frac{1}{2} , \quad 2^{-2} = \frac{1}{4} , \quad 2^{-3} = \frac{1}{8} .
$$
La règle de la réduction de moitié est également valable pour les exposants zéro et négatif, en accord avec les deux définitions. Tous les puissances de la liste sont positifs, y compris ceux avec un exposant négatif.

::grafico{punti="-3,0.125,pieno;-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno" segmenti="1,0,1,2;2,0,2,4;3,0,3,8" etichette="-3.35,0.75,2⁻³;-2.35,0.9,2⁻²;-1.35,1.15,2⁻¹;0.15,1.35,2⁰;0.75,2.7,2¹;1.75,4.7,2²;2.75,8.6,2³" xmin=-4 xmax=4 ymin=-1 ymax=9 nomi="n,y" titolo="Puissances $2^n$ avec $n$ allant de $-3$ à $3$. Lorsque l’exposant diminue de $1$, la valeur est réduite de moitié, et les puissances $2^{-1} = \dfrac{1}{2}$, $2^{-2} = \dfrac{1}{4}$ et $2^{-3} = \dfrac{1}{8}$ sont positives"}

:::

:::osservazione{#proprieta-esponenti-interi titolo="Propriétés des puissances à exposant entier"}
Avec les définitions des exposants zéro et négatif, toutes les propriétés des puissances sont également détenues pour tous les exposants entiers lorsque la base est non nul. Par exemple,
$$
5^{-2} \cdot 5^3 = 5^{-2+3} = 5^1 = 5 ,
\qquad
\frac{3^2}{3^{-1}} = 3^{2-(-1)} = 3^3 = 27 .
$$
Le premier résultat est d’accord avec la définition parce que $5^{-2} \cdot 5^3 = \dfrac{1}{25} \cdot 125 = \dfrac{125}{25} = 5$.
:::

:::attenzione
Un exposant négatif ne rend pas le résultat négatif. Par exemple, $2^{-3} = \dfrac{1}{8}$ est positif, tandis que $-2^3 = -8$. Le signe moins dans l’exposant indique une réciproque. Le signe d’une puissance dépend uniquement du signe de la base et de la parité de l’exposant.
:::

## Notation scientifique et ordre de grandeur

:::osservazione{#potenze-di-dieci titolo="Puissances de 10"}
La puissance $10^n$, où $n$ est un nombre naturel, est écrite comme le chiffre $1$ suivi de zéros $n$ parce que chaque facteur de $10$ ajoute un zéro. Par exemple, $10^3 = 1000$ et $10^6 = 1\,000\,000$. Comme $10^{-n} = \dfrac{1}{10^n}$, une puissance négative est une décimale avec le chiffre $1$ en position $n$ après la décimale. Par exemple, $10^{-1} = 0.1$, $10^{-2} = 0.01$ et $10^{-4} = 0.0001$.

Multiplier un nombre par $10^n$ déplace les virgules $n$ à droite, et le multiplier par $10^{-n}$ déplace le point $n$ à gauche. Par exemple,
$$
3.7 \cdot 10^2 = 370 ,
\qquad
3.7 \cdot 10^{-2} = 0.037 .
$$
:::

:::definizione{#notazione-scientifica titolo="Notation scientifique"}
Un nombre positif est écrit en **notation scientifique** lorsqu’il a la forme
$$
a \cdot 10^n ,
\qquad
\text{avec } 1 \leq a < 10 \text{ et } n \text{ un entier} .
$$
En mots, le nombre est écrit comme un nombre avec un seul chiffre non nul avant la décimale, multiplié par une puissance de $10$. Cette notation permet d’écrire de très grands ou très petits nombres compacts et des comparer en regardant leurs exposants. Par exemple,
$$
3\,400\,000 = 3.4 \cdot 10^6 ,
\qquad
0.00052 = 5.2 \cdot 10^{-4} .
$$
Dans le premier nombre, déplacez la décimale $6$ à gauche pour obtenir $3.4$, de sorte que l’exposant est $6$. Dans le deuxième nombre, déplacez le point $4$ à droite pour obtenir $5.2$, de sorte que l’exposant est $-4$. La distance moyenne entre la Terre et le Soleil, environ $150\,000\,000$ km, est écrite comme $1.5 \cdot 10^8$ km dans la notation scientifique.
:::

:::esempio{titolo="Produits et quotients en notation scientifique"}
Pour un produit, multipliez les nombres devant les puissances de $10$. Multiplier ensuite les puissances de $10$ en utilisant la règle de produit pour les puissances ayant la même base.
$$
\begin{aligned}
\left( 2.5 \cdot 10^4 \right) \cdot \left( 6 \cdot 10^3 \right)
&= (2.5 \cdot 6) \cdot 10^{4+3} \\[6pt]
&= 15 \cdot 10^7 \\[6pt]
&= 1.5 \cdot 10^8 .
\end{aligned}
$$
Le nombre $15$ est situé à l’extérieur de l’image de $1$ à $10$. Comme $15 = 1.5 \cdot 10$, nous avons $15 \cdot 10^7 = 1.5 \cdot 10^{8}$, qui est en notation scientifique. Pour un quotient, appliquer la règle du quotient.
$$
\frac{8 \cdot 10^3}{2 \cdot 10^{-2}} = \frac{8}{2} \cdot 10^{3-(-2)} = 4 \cdot 10^5 .
$$
:::

:::definizione{#ordine-di-grandezza titolo="Ordre de grandeur"}
L’**ordre de grandeur** d’un nombre positif est la puissance de $10$ qui l’approxime. Après avoir écrit le nombre comme $a \cdot 10^n$ dans la notation scientifique, appliquer la convention suivante.

- Si $a < 5$, l’ordre de grandeur est $10^n$.
- Si $a \geq 5$, l’ordre de grandeur est $10^{n+1}$.

Par exemple, $320\,000 = 3.2 \cdot 10^5$ a un ordre de grandeur $10^5$, tandis que $780\,000 = 7.8 \cdot 10^5$ a un ordre de grandeur $10^6$. Certains textes utilisent $3.16$ comme seuil au lieu de $5$. L’ordre de grandeur peut être utilisé pour estimer un résultat avant du calculer et pour reconnaître une erreur par un facteur de $10$ dans un calcul.

::grafico{assi=0 uguale=1 linee="0,0 10.6,0;1,-0.18 1,0.18;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.18 5,0.18;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.18 10,0.18" segmenti="5,-0.5,5,0.9" punti="3.2,0,pieno;7.8,0,pieno" etichette="0.75,-0.75,10⁵;4.4,-0.75,5 · 10⁵;9.75,-0.75,10⁶;2.45,0.45,320 000;7.05,0.45,780 000" xmin=-0.5 xmax=11 ymin=-1.3 ymax=1.3 titolo="Le nombre $320\,000 = 3.2 \cdot 10^5$ est inférieur au seuil $5 \cdot 10^5$ et a un ordre de grandeur $10^5$. Le nombre $780\,000 = 7.8 \cdot 10^5$ est au-dessus du seuil et a l’ordre de grandeur $10^6$"}

:::

## Racines carrées et carrés parfaits

:::definizione{#radice-quadrata titolo="Racine carrée"}
Prendre une racine carrée est l’inverse du passage au carré. Il nous permet de récupérer un nombre de son carré. Pour un nombre $a \geq 0$, la **racine carrée** $\sqrt{a}$ est le nombre non négatif dont le carré est $a$.
$$
\sqrt{a} = b
\quad \text{signifie} \quad
b \geq 0 \ \text{ et } \ b^2 = a .
$$
Le nombre $a$ est appelé **radicande**, et le symbole $\sqrt{\ }$ est appelé signe radical. Par exemple, $\sqrt{49} = 7$ parce que $7 \geq 0$ et $7^2 = 49$. Aussi, $\sqrt{0} = 0$, $\sqrt{1} = 1$ et $\sqrt{\dfrac{9}{4}} = \dfrac{3}{2}$ parce que $\left( \dfrac{3}{2} \right)^2 = \dfrac{9}{4}$. En géométrie, $\sqrt{a}$ est la longueur du côté d’un carré avec la surface $a$.

::grafico{assi=0 uguale=1 poligoni="0,0 7,0 7,7 0,7" linee="0,0 7,0 7,7 0,7 0,0" segmenti="1,0,1,7;2,0,2,7;3,0,3,7;4,0,4,7;5,0,5,7;6,0,6,7;0,1,7,1;0,2,7,2;0,3,7,3;0,4,7,4;0,5,7,5;0,6,7,6" etichette="3.35,-0.8,7;7.35,3.35,7" xmin=-1 xmax=8.5 ymin=-1.4 ymax=7.6 titolo="Un carré composé de petits carrés $49$ avec la longueur du côté $1$ a la surface $49$ et la longueur du côté $7$, donc $\sqrt{49} = 7$"}

:::

:::attenzione
Le radicande d’une vraie racine carrée doit être non négatif. L’expression $\sqrt{-4}$ n’est pas définie car le carré de n’importe quel nombre réel est non négatif. Par exemple, $2^2 = 4$ et aussi $(-2)^2 = 4$. Pour la même raison, deux nombres ont un carré égal à $49$, soit $7$ et $-7$, alors que le symbole $\sqrt{49}$ indique seulement le nombre positif $7$. En particulier, $\sqrt{(-5)^2} = \sqrt{25} = 5$.

::grafico{f="x^2" xmin=-4 xmax=4 ymin=-1 ymax=9 punti="-2,4,pieno;2,4,pieno" segmenti="-2,4,2,4" nomi="x,y" titolo="Sur le graphique de $y = x^2$, il y a deux points avec $y = 4$, l’un avec $x = -2$ et l’autre avec $x = 2$. Aucun point n’a une valeur négative de $y$, donc $\sqrt{-4}$ n’est pas défini"}
:::

:::richiamo{titolo="Décomposition en facteurs premiers"}
Chaque nombre naturel supérieur à $1$ peut être écrit comme produit de premiers, et cette représentation est unique jusqu’à l’ordre des facteurs. Par exemple, $360 = 2^3 \cdot 3^2 \cdot 5$.
:::

:::definizione{#quadrati-perfetti titolo="Carrés parfaits"}
Un nombre naturel est un **carré parfait** s’il est le carré d’un nombre naturel. Dans ce cas, sa racine carrée est un nombre naturel. Les carrés des nombres de $1$ à $15$ sont
$$
1 ,\ 4 ,\ 9 ,\ 16 ,\ 25 ,\ 36 ,\ 49 ,\ 64 ,\ 81 ,\ 100 ,\ 121 ,\ 144 ,\ 169 ,\ 196 ,\ 225 .
$$
Un nombre est un carré parfait si et *seulement si* tous les exposants de sa décomposition en facteurs premiers sont pairs. En effet, par les règles pour une puissance d’un produit et une puissance d’une puissance, les exposants dans la factorisation de $m^2$ sont deux fois plus nombreux que dans la factorisation de $m$. Par exemple, $\left( 2 \cdot 3^2 \right)^2 = 2^2 \cdot 3^4$. Réciproquement, si tous les exposants sont pairs, on obtient en les divisant par deux un entier naturel dont le carré est le nombre de départ. C’est donc sa racine carrée.
$$
324 = 2^2 \cdot 3^4 ,
\qquad
\sqrt{324} = 2 \cdot 3^2 = 18 .
$$
Le nombre $12 = 2^2 \cdot 3$ n’est pas un carré parfait car le facteur $3$ a pour exposant $1$, qui est impair.
:::

:::esempio{#stima-radice titolo="Estimer une racine carrée"}
Si le radican n’est pas un carré parfait, nous pouvons localiser la racine entre deux nombres voisins en comparant les carrés. De deux nombres positifs, celui avec le carré plus grand est plus grand. Comme $4^2 = 16$ et $5^2 = 25$, nous avons $4^2 < 20 < 5^2$, donc $4 < \sqrt{20} < 5$. Pour trouver le premier chiffre décimal, essayez la valeur intermédiaire $4.5$. Puisque $4.5^2 = 20.25$ est plus grand que $20$, nous avons $\sqrt{20} < 4.5$. D’autres essais du même genre donnent $\sqrt{20} \approx 4.47$.

::grafico{assi=0 uguale=1 linee="3.75,0 5.25,0;4,-0.05 4,0.05;4.5,-0.05 4.5,0.05;5,-0.05 5,0.05" punti="4.472,0,pieno" etichette="3.97,-0.17,4;4.43,-0.17,4.5;4.97,-0.17,5;3.88,0.12,16;4.36,0.12,20.25;4.88,0.12,25;4.36,0.24,√20 ≈ 4.47" xmin=3.7 xmax=5.3 ymin=-0.28 ymax=0.32 titolo="Au-dessous de la droite se trouvent les nombres $4$, $4.5$ et $5$, et au-dessus sont leurs carrés $16$, $20.25$ et $25$. Le nombre $\sqrt{20} \approx 4.47$ se situe entre $4$ et $4.5$ parce que $16 < 20 < 20.25$"}

:::

## Racine cubique

:::definizione{#radice-cubica titolo="Racine cubique"}
Extraire la racine cubique est l’opération inverse de l’élévation au cube. La **racine cubique** d’un nombre $a$ est le nombre dont le cube est $a$ et est indiqué par $\sqrt[3]{a}$.
$$
\sqrt[3]{a} = b
\quad \text{signifie} \quad
b^3 = a .
$$
Le nombre $3$ écrit sur le signe radical s’appelle l’**indice**. Pour une racine carrée, l’index est $2$ et est omis. Par exemple, $\sqrt[3]{8} = 2$ parce que $2^3 = 8$, et $\sqrt[3]{125} = 5$ parce que $5^3 = 125$. En géométrie, $\sqrt[3]{a}$ est la longueur de bord d’un cube avec volume $a$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,2 0,2" linee="0,0 2,0 2,2 0,2 0,0;0,2 0.9,2.6 2.9,2.6 2,2;2,0 2.9,0.6 2.9,2.6;1,0 1,2;0,1 2,1;0.45,2.3 2.45,2.3;1,2 1.9,2.6;2.45,0.3 2.45,2.3;2,1 2.9,1.6" segmenti="0,0,0.9,0.6;0.9,0.6,2.9,0.6;0.9,0.6,0.9,2.6" etichette="0.9,-0.4,2;-0.4,0.9,2;2.6,0.15,2" xmin=-0.8 xmax=3.6 ymin=-0.7 ymax=3 titolo="Un cube composé de petits cubes $8$ avec la longueur de bord $1$ a volume $8$ et la longueur de bord $2$, donc $\sqrt[3]{8} = 2$"}

:::

:::osservazione{#cubi-perfetti titolo="Racines cubiques des nombres négatifs et cubes parfaits"}
Tout nombre réel, même négatif, admet une racine cubique car le cube d’un nombre négatif est négatif. Par exemple, $\sqrt[3]{-27} = -3$ puisque $(-3)^3 = (-3) \cdot (-3) \cdot (-3) = -27$. Tout nombre réel est le cube d’un unique nombre réel. La définition de la racine cubique n’exige donc pas la condition $b \geq 0$ qui intervient dans celle de la racine carrée. Les cubes des nombres de $1$ à $10$ sont
$$
1 ,\ 8 ,\ 27 ,\ 64 ,\ 125 ,\ 216 ,\ 343 ,\ 512 ,\ 729 ,\ 1000 .
$$
Un entier naturel est un **cube parfait** si c’est le cube d’un entier naturel, autrement dit si tous les exposants de sa décomposition en facteurs premiers sont des multiples de $3$. La racine cubique est ensuite trouvée en divisant les exposants par $3$. Par exemple, $216 = 2^3 \cdot 3^3$, donc $\sqrt[3]{216} = 2 \cdot 3 = 6$.

::grafico{f="x^3" xmin=-3 xmax=3 ymin=-28 ymax=28 punti="-3,-27,pieno;3,27,pieno" segmenti="-3,0,-3,-27;3,0,3,27" nomi="x,y" titolo="Sur le graphique de $y = x^3$, chaque valeur de $y$, y compris les valeurs négatives, correspond exactement à un point. Nous avons $27 = 3^3$ et $-27 = (-3)^3$, donc $\sqrt[3]{27} = 3$ et $\sqrt[3]{-27} = -3$"}
:::

## Propriétés des racines

::::teorema{#prodotto-quoziente-radici titolo="Racine d’un produit ou d’un quotient"}
Pour $a \geq 0$ et $b \geq 0$, nous avons
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b} ,
\qquad
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad \text{avec } b \neq 0 .
$$
En mots, la racine d’un produit est le produit des racines, et la racine d’un quotient est le quotient des racines. Par exemple, $\sqrt{4 \cdot 9} = \sqrt{36} = 6$ et aussi $\sqrt{4} \cdot \sqrt{9} = 2 \cdot 3 = 6$. Lire de droite à gauche, ces égalités peuvent être utilisées pour multiplier deux racines. Par exemple, $\sqrt{2} \cdot \sqrt{8} = \sqrt{16} = 4$. Les mêmes règles s’appliquent aux racines cubiques, quels que soient les signes de $a$ et $b$. Par exemple, $\sqrt[3]{8 \cdot 27} = \sqrt[3]{8} \cdot \sqrt[3]{27} = 2 \cdot 3 = 6$.

:::dimostrazione
L’idée est de montrer que $\sqrt{a} \cdot \sqrt{b}$ satisfait aux deux propriétés qui définissent $\sqrt{a \cdot b}$. Le nombre $\sqrt{a} \cdot \sqrt{b}$ est non négatif car il est le produit de deux nombres non négatifs. Par la règle de la puissance d’un produit, son carré est
$$
\left( \sqrt{a} \cdot \sqrt{b} \right)^2 = \left( \sqrt{a} \right)^2 \cdot \left( \sqrt{b} \right)^2 = a \cdot b .
$$
$\sqrt{a} \cdot \sqrt{b}$ est donc le nombre non négatif dont le carré est égal à $a \cdot b$, donc il est $\sqrt{a \cdot b}$. Avec $a = 4$ et $b = 9$, le calcul donne $(2 \cdot 3)^2 = 2^2 \cdot 3^2 = 4 \cdot 9 = 36$. Le raisonnement du quotient est le même, en utilisant la puissance d’un quotient à la place de la puissance d’un produit.
:::
::::

:::attenzione
La racine d’une somme diffère généralement de la somme des racines. Par exemple,
$$
\sqrt{36 + 64} = \sqrt{100} = 10 ,
\qquad
\sqrt{36} + \sqrt{64} = 6 + 8 = 14 .
$$
De même, $\sqrt{2} + \sqrt{3}$ diffère de $\sqrt{5}$ parce que $\sqrt{2} + \sqrt{3} \approx 3.15$ et $\sqrt{5} \approx 2.24$.
:::

:::teorema{#portare-fuori titolo="Extraire un facteur d’un radical"}
Pour $a \geq 0$ et $b \geq 0$, nous avons
$$
\sqrt{a^2 \cdot b} = a \sqrt{b} .
$$
La règle découle de la racine d’un produit parce que $\sqrt{a^2 \cdot b} = \sqrt{a^2} \cdot \sqrt{b}$ et $\sqrt{a^2} = a$ pour $a \geq 0$. La notation $a\sqrt{b}$ indique le produit $a \cdot \sqrt{b}$. Cette règle peut être utilisée pour simplifier une racine. Écrire le radicande comme produit de son plus grand facteur carré parfait et un autre nombre, puis prendre la racine carrée du carré parfait en dehors du radical. Par exemple,
$$
\sqrt{180} = \sqrt{36 \cdot 5} = \sqrt{36} \cdot \sqrt{5} = 6 \sqrt{5} .
$$
La décomposition en facteurs premiers permet de repérer le carré parfait. En effet, $180 = 2^2 \cdot 3^2 \cdot 5$ montre que le facteur carré parfait est $2^2 \cdot 3^2 = 36$.
:::

:::definizione{#radicali-simili titolo="Radicaux semblables"}
Une expression comme $\sqrt{7}$ ou $3\sqrt{2}$ est appelée **radical**. Deux radicaux sont des radicaux **comme** s’ils ont le même radicande, comme dans $2\sqrt{3}$ et $5\sqrt{3}$. Par la propriété distributive, comme les radicaux sont ajoutés en ajoutant leurs coefficients.
$$
2\sqrt{3} + 5\sqrt{3} = (2 + 5) \sqrt{3} = 7\sqrt{3} .
$$
Deux radicaux avec des radicandes différents peuvent devenir comme des radicaux après l’élimination des facteurs. Par exemple, $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$ et $\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$, donc
$$
\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3} .
$$
Si les radicandes restent différents, comme dans $\sqrt{2} + \sqrt{3}$, la somme ne peut être simplifiée.
:::

## Rationalisation

:::richiamo{titolo="Invariance de la valeur d’une fraction"}
Le fait de multiplier le numérateur et le dénominateur d’une fraction par le même nombre non nul donne une fraction équivalente, soit $\dfrac{a}{b} = \dfrac{a \cdot c}{b \cdot c}$ pour $b \neq 0$ et $c \neq 0$.
:::

:::definizione{#razionalizzazione titolo="Rationalisation"}
Pour **rationaliser** une fraction est de l’écrire comme une fraction équivalente dont le dénominateur ne contient pas de racines. Lorsque le dénominateur est $\sqrt{a}$, avec $a > 0$, multipliez le numérateur et le dénominateur par $\sqrt{a}$ parce que $\sqrt{a} \cdot \sqrt{a} = a$.
$$
\frac{1}{\sqrt{2}} = \frac{1 \cdot \sqrt{2}}{\sqrt{2} \cdot \sqrt{2}} = \frac{\sqrt{2}}{2} .
$$
Par l’invariance d’une fraction, la fraction résultante est égale à la fraction originale. La forme rationalisée rend les calculs à la main plus simples. Avec $\sqrt{2} \approx 1.414$, la valeur de $\dfrac{\sqrt{2}}{2}$ est obtenue en divisant par $2$ et est approximativement $0.707$, alors que la recherche de la valeur de $\dfrac{1}{\sqrt{2}}$ nécessite de diviser $1$ par $1.414$. La rationalisation peut aussi révéler comme des radicaux dans une somme de fractions.
:::

:::esempio{titolo="Deux exemples de rationalisation"}
Pour la fraction $\dfrac{10}{\sqrt{5}}$, multipliez le numérateur et le dénominateur par $\sqrt{5}$. Le dénominateur devient $\sqrt{5} \cdot \sqrt{5} = 5$, qui annule avec $10$.
$$
\frac{10}{\sqrt{5}} = \frac{10\sqrt{5}}{5} = 2\sqrt{5} .
$$
Pour la fraction $\dfrac{3}{2\sqrt{6}}$, le radical dans le dénominateur est $\sqrt{6}$, donc nous n’avons besoin que de multiplier par $\sqrt{6}$. Le dénominateur devient $2 \cdot \sqrt{6} \cdot \sqrt{6} = 2 \cdot 6 = 12$, et la fraction peut être réduite en divisant par $3$.
$$
\frac{3}{2\sqrt{6}} = \frac{3\sqrt{6}}{2 \cdot 6} = \frac{3\sqrt{6}}{12} = \frac{\sqrt{6}}{4} .
$$
:::

## Nombres irrationnels et nombres réels

:::esempio{titolo="Un carré d’aire 2"}
Un carré avec la longueur du côté $2$ peut être divisé en quatre petits carrés de la longueur du côté $1$. Les segments qui rejoignent les points médians des côtés du grand carré forment un carré plus petit contenant la moitié de chaque petit carré. Sa aire est donc $4 \cdot \dfrac{1}{2} = 2$. Sa longueur du côté est donc le nombre positif dont le carré est égal à $2$, à savoir $\sqrt{2}$. C’est aussi la diagonale d’un petit carré de longueur du côté $1$. La valeur de $\sqrt{2}$ peut être estimée en comparant les carrés, comme pour $\sqrt{20}$.
$$
1.4^2 = 1.96 , \qquad 1.5^2 = 2.25 , \qquad 1.41^2 = 1.9881 , \qquad 1.42^2 = 2.0164 .
$$
Comme $1.41^2 < 2 < 1.42^2$, nous avons $1.41 < \sqrt{2} < 1.42$.

::grafico{assi=0 uguale=1 poligoni="1,0 2,1 1,2 0,1" linee="0,0 2,0 2,2 0,2 0,0" segmenti="1,0,1,2;0,1,2,1" etichette="0.45,-0.22,1;1.45,-0.22,1;1.55,0.35,√2" xmin=-0.4 xmax=2.4 ymin=-0.45 ymax=2.3 titolo="Le carré ombragé contient la moitié de chacun des quatre petits carrés de longueur du côté $1$, donc il a la surface $2$ et la longueur du côté $\sqrt{2}$"}

:::

::::teorema{#radice-di-due-irrazionale titolo="Irrationalité de la racine carrée de 2"}
Le nombre $\sqrt{2}$ ne peut pas être écrit en tant que fraction $\dfrac{m}{n}$ avec des nombres naturels $m$ et $n$. Chaque décimale de fin ou de répétition peut être écrite en fraction, comme indiqué dans le chapitre sur les décimales. Par conséquent, $\sqrt{2} = 1.41421\ldots$ a infiniment de nombres décimales sans bloc répétitif.

:::dimostrazione
L’idée consiste à compter les occurrences du facteur $2$ dans une décomposition en facteurs premiers. Supposer que $\sqrt{2} = \dfrac{m}{n}$, avec $m$ et $n$ des nombres naturels non nuls. Le passage au carré donne $2 = \dfrac{m^2}{n^2}$, c’est-à-dire,
$$
m^2 = 2 \cdot n^2 .
$$
Dans la décomposition d’un carré, chaque facteur premier apparaît un nombre pair de fois car les exposants sont doublés. Un facteur absent apparaît zéro fois, et zéro est pair. Par conséquent, le facteur $2$ se produit un nombre pair de fois dans $m^2$ et dans $n^2$, et un nombre *impair* de fois dans $2 \cdot n^2$. Par exemple, $6^2 = 36 = 2^2 \cdot 3^2$, alors que $2 \cdot 6^2 = 72 = 2^3 \cdot 3^2$. La décomposition en facteurs premiers étant unique, le facteur $2$ ne peut apparaître à la fois un nombre pair et un nombre impair de fois dans la décomposition d’un même entier. Par conséquent, l’égalité $m^2 = 2 \cdot n^2$ est impossible, et $\sqrt{2}$ ne peut pas être écrite en tant que fraction. Il y a des fractions proches de $\sqrt{2}$, comme $\dfrac{7}{5} = 1.4$, pour lesquelles $7^2 = 49$ est proche de $2 \cdot 5^2 = 50$, mais l’égalité ne tient jamais.
:::
::::

:::definizione{#numeri-irrazionali titolo="Nombres irrationnels"}
Un nombre dont l’expansion décimal est infinie et ne se répète pas est appelé **Irrationnel**. En mots, un nombre irrationnel ne peut pas être écrit en fraction. Les nombres $\sqrt{2} = 1.41421\ldots$, $\sqrt{3} = 1.73205\ldots$ et $\pi = 3.14159\ldots$ sont irrationnels. Le dernier est le rapport entre la circonférence d’un cercle et son diamètre. Le raisonnement utilisé pour $\sqrt{2}$ montre que la racine carrée d’un nombre naturel est irrationnelle chaque fois que le nombre n’est pas un carré parfait. Par exemple, $\sqrt{50} = 5\sqrt{2}$ est irrationnel, tandis que $\sqrt{49} = 7$ est rationnel. Dans les calculs, un nombre irrationnel peut être laissé sous forme radicale, comme dans $5\sqrt{2}$, ou approximatif avec une décimale, comme dans $\sqrt{2} \approx 1.41$.
:::

:::definizione{#numeri-reali titolo="Nombres réels"}
Les nombres rationnels et les nombres irrationnels forment ensemble l’ensemble de **nombres réels**, désigné par $\mathbb{R}$. Chaque point de la droite graduée correspond à un nombre réel, et chaque nombre réel correspond à un point de la droite. Le point correspondant à $\sqrt{2}$ peut être trouvé en utilisant un carré de longueur du côté $1$ placé sur la droite et une boussole, comme le montre la figure.

Les ensembles de nombres sont imbriqués. Chaque nombre naturel, c’est-à-dire chaque membre de $\mathbb{N}$, est un entier et donc un membre de $\mathbb{Z}$. Chaque entier est un nombre rationnel, un membre de $\mathbb{Q}$, et chaque nombre rationnel est un nombre réel. Parmi les nombres réels, chaque nombre positif a une racine carrée, alors qu’aucun nombre rationnel n’a un carré égal à $2$.

::grafico{assi=0 uguale=1 poligoni="0,0 1,0 1,1 0,1" linee="-0.6,0 2.6,0;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;0,0 1,1" curve="sqrt(2)*cos(t),sqrt(2)*sin(t),0,0.7854" punti="1.4142,0,pieno" etichette="-0.05,-0.28,0;0.95,-0.28,1;1.95,-0.28,2;1.33,-0.28,√2;0.25,0.62,√2" legenda=0 xmin=-0.7 xmax=2.7 ymin=-0.5 ymax=1.3 titolo="L’arc centré à $0$ avec un rayon égal à la diagonale du carré de longueur du côté $1$ correspond à la droite graduée à $\sqrt{2}$, entre $1.41$ et $1.42$"}

:::
