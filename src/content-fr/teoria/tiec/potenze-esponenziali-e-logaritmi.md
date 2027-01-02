---
titolo: "Puissances, exponentielles et logarithmes"
sommario: "Appliquer les règles de calcul sur les puissances et les racines, utiliser la notation scientifique et comparer des puissances. Étudier les fonctions exponentielles et logarithmiques et résoudre les équations et inéquations correspondantes proposées au TIEC."
---

## Puissances à exposants entiers

:::definizione{#potenza titolo="Puissances à exposants entiers strictement positifs"}
Vu un nombre réel $a$ et un nombre naturel $n \geq 1$, la **puissance** $a^n$ est le produit de facteurs $n$, chacun égal à $a$ :
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ facteurs}} .
$$
Le nombre $a$ est appelé **base** et $n$ est appelé **exposant**. Par exemple, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ et $(-3)^3 = (-3) \cdot (-3) \cdot (-3) = -27$. Une puissance de base négative est positive si son exposant est pair et négative s’il est impair, car le produit de deux facteurs négatifs est positif. Ainsi, $(-2)^4 = 16$, alors que $(-2)^5 = -32$.
:::

:::definizione{#esponente-zero-e-negativo titolo="Exposants nuls et négatifs"}
Pour chaque nombre réel $a \neq 0$ et chaque nombre naturel $n$, nous définissons
$$
a^0 = 1,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Grâce à ces deux définitions, les règles de calcul sur les puissances restent valables pour ces exposants. Le quotient $\dfrac{a^3}{a^3}$ est égal à $1$, et la soustraction des exposants donne $a^{3-3} = a^0$. $a^0$ doit donc être égal à $1$. Un exposant négatif donne la réciproque de la puissance correspondante :
$$
2^{-3} = \frac{1}{2^3} = \frac{1}{8},
\qquad
\left( \frac{2}{5} \right)^{-2} = \left( \frac{5}{2} \right)^{2} = \frac{25}{4} .
$$
Un signe moins dans l’exposant ne contredit pas le signe du résultat. En effet, $2^{-3}$ est positif.
:::

:::teorema{#proprieta-potenze titolo="Règles de calcul sur les puissances"}
Les identités suivantes sont valables pour deux nombres réels non nuls $a$, $b$ et deux entiers $m$, $n$.

- Produit de puissances avec la même base : $a^m \cdot a^n = a^{m+n}$.
- Le quotient de deux puissances de même base s’écrit $\dfrac{a^m}{a^n} = a^{m-n}$.
- Puissance d’une puissance : $\left(a^m\right)^n = a^{m \cdot n}$.
- Puissance d’un produit et d’un quotient : $(a\,b)^n = a^n\, b^n$ et $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$.

Les règles suivent par les facteurs de comptage. Dans $a^3 \cdot a^2$, il y a des facteurs $3 + 2 = 5$ égaux à $a$, et dans $\left(a^3\right)^2$, il y a deux groupes de facteurs $3$, pour un total de $6$. Les règles simplifient les expressions en nous permettant d’écrire tous les nombres comme des puissances de la même base :
$$
\frac{4^3 \cdot 8}{2^5} = \frac{2^6 \cdot 2^3}{2^5} = 2^{6 + 3 - 5} = 2^4 = 16 .
$$
:::

:::attenzione
Il n’existe *pas* de règle pour une somme de puissances analogues à la règle du produit. Par exemple, $2^3 + 2^3 = 16$, alors que $2^{3+3} = 64$. Nous pouvons simplifier une somme de puissances égaux en factorisant, comme dans $2^3 + 2^3 = 2 \cdot 2^3 = 2^4$, et de même $5^{8} + 5^{8} + 5^{8} + 5^{8} + 5^{8} = 5 \cdot 5^{8} = 5^{9}$.

Les paires d’expressions suivantes représentent également différents nombres :
- Nous avons $-2^2 = -4$ parce que l’exposant ne s’applique qu’à $2$, alors que $(-2)^2 = 4$.
- Nous avons $\left(2^3\right)^2 = 2^6 = 64$, alors que $2^{3^2} = 2^9 = 512$, parce que dans la deuxième expression l’exposant $3^2 = 9$ est calculé en premier.
:::

## Racines et puissances à exposants rationnels

:::definizione{#radice titolo="Racine n-ième"}
Soit $n \geq 2$ un nombre naturel. Pour $a \geq 0$, le **$n$ème racine** de $a$, écrit $\sqrt[n]{a}$, est le numéro unique $b \geq 0$ tel que $b^n = a$. Le nombre $n$ est appelé l’**indice** de la racine. Pour $n = 2$, nous écrivons $\sqrt{a}$. Par exemple, $\sqrt[3]{8} = 2$ parce que $2^3 = 8$, et $\sqrt[4]{81} = 3$ parce que $3^4 = 81$. Une racine récupère la base lorsque la puissance et l’exposant sont connus.

- Si $n$ est impair, la racine est également définie pour $a < 0$ et est négative : $\sqrt[3]{-27} = -3$.
- Si $n$ est pair et $a < 0$, la racine n’existe pas dans les nombres réels, car une puissance avec un exposant pair n’est jamais négative.

Pour la même raison, $\sqrt{x^2} = |x|$. Par exemple, $\sqrt{(-5)^2} = \sqrt{25} = 5$.
:::

:::definizione{#esponente-razionale titolo="Puissances à exposants fractionnaires"}
Pour $a > 0$ et deux entiers $m$ et $n$ avec $n \geq 2$, nous définissons
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left( \sqrt[n]{a} \right)^m .
$$
Cette définition préserve les règles de compétence. Comme $\left( a^{\frac{1}{n}} \right)^n = a^{\frac{1}{n} \cdot n} = a$, le nombre $a^{\frac{1}{n}}$ doit être la racine $n$ de $a$. Le calcul est plus court si nous prenons la racine d’abord et puis l’élever à la puissance requise :
$$
8^{\frac{2}{3}} = \left( \sqrt[3]{8} \right)^2 = 2^2 = 4,
\qquad
16^{-\frac{3}{4}} = \frac{1}{\left( \sqrt[4]{16} \right)^3} = \frac{1}{2^3} = \frac{1}{8} .
$$
L’écriture des racines comme puissances nous permet d’utiliser les règles pour les puissances pour tous les calculs impliquant des racines.
:::

:::teorema{#proprieta-radici titolo="Règles de calcul sur les racines"}
Pour $a, b > 0$ et les nombres naturels $n, k \geq 2$, les identités suivantes sont retenues.

- Racine d’un produit et d’un quotient : $\sqrt[n]{a\,b} = \sqrt[n]{a}\,\sqrt[n]{b}$ et $\sqrt[n]{\dfrac{a}{b}} = \dfrac{\sqrt[n]{a}}{\sqrt[n]{b}}$.
- Racine d’une racine : $\sqrt[k]{\sqrt[n]{a}} = \sqrt[k \cdot n]{a}$.
- Multiplier l’index et l’exposant par le même facteur : $\sqrt[n]{a^m} = \sqrt[n \cdot k]{a^{m \cdot k}}$.

Ce sont les règles pour les puissances écrits avec des exposants fractionnels. Par exemple, $\sqrt[3]{\sqrt{a}} = \left( a^{\frac{1}{2}} \right)^{\frac{1}{3}} = a^{\frac{1}{6}} = \sqrt[6]{a}$. Ils peuvent être utilisés pour simplifier les racines et multiplier les racines avec différents indices :
$$
\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3},
\qquad
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{32} .
$$
:::

:::attenzione
La racine d’une somme n’est *pas* la somme des racines. Par exemple, $\sqrt{9 + 16} = \sqrt{25} = 5$, alors que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

## Notation scientifique et comparaison de puissances

:::definizione{#notazione-scientifica titolo="Notation scientifique"}
Un nombre positif est écrit en **notation scientifique** lorsqu’il a la forme
$$
k \cdot 10^n
\qquad\text{avec}\qquad
1 \leq k < 10
\quad\text{et}\quad
n \text{ est un entier} .
$$
Le coefficient $k$ n’a qu’un chiffre avant la décimale, et ce chiffre n’est pas zéro. L’exposant $n$ nous indique combien de lieux pour déplacer la décimale. Par exemple, $45\,000 = 4.5 \cdot 10^4$ et $0.0032 = 3.2 \cdot 10^{-3}$. Cette notation est utilisée pour écrire des nombres très grands ou très petits et pour calculer en utilisant les règles de puissance, en traitant séparément les coefficients et les puissances de $10$ :
$$
\frac{3.6 \cdot 10^{9}}{1.2 \cdot 10^{4}} = \frac{3.6}{1.2} \cdot 10^{9-4} = 3 \cdot 10^{5} .
$$
:::

:::osservazione{#riduzione-notazione-scientifica titolo="Ramener le coefficient dans l’intervalle de 1 inclus à 10 exclu"}
Après multiplication ou division, le coefficient peut être inférieur ou égal à $1$ ou supérieur à $10$. Dans ce cas, déplacer le point décimal du coefficient et ajuster l’exposant. Augmentez-le de $1$ pour chaque endroit où le point se déplace à gauche et diminuez-le de $1$ pour chaque endroit où il se déplace à droite. Par exemple,
$$
(4 \cdot 10^{5}) \cdot (5 \cdot 10^{-2}) = 20 \cdot 10^{3} = 2 \cdot 10^{4},
\qquad
\frac{2 \cdot 10^{6}}{5 \cdot 10^{2}} = 0.4 \cdot 10^{4} = 4 \cdot 10^{3} .
$$
La valeur du nombre est inchangée parce que le coefficient est divisé par $10$ et la puissance est multipliée par $10$, ou vice versa.
:::

:::teorema{#confronto-potenze titolo="Comparaison de puissances"}
Les puissances ayant des bases positives et des exposants positifs peuvent être comparés directement dans deux cas.

- Avec la même base $a > 1$, l’exposant plus grand donne la puissance plus grande, donc $3^{12} > 3^{10}$. Si la base se situe entre $0$ et $1$, l’ordre est inversé : $\left( \dfrac{1}{2} \right)^{5} < \left( \dfrac{1}{2} \right)^{3}$.
- Avec le même exposant $n > 0$, la base plus grande donne la puissance plus grande, donc $5^{7} > 4^{7}$.

Lorsque les bases et les exposants diffèrent, les règles de puissance nous permettent de réduire la comparaison à l’un de ces deux cas. Pour comparer $2^{30}$ et $3^{20}$, écrivez les deux puissances avec l’exposant $10$ :
$$
2^{30} = \left( 2^3 \right)^{10} = 8^{10},
\qquad
3^{20} = \left( 3^2 \right)^{10} = 9^{10},
$$
donc $2^{30} < 3^{20}$. Pour comparer $4^{15}$ et $8^{11}$, écrivez les deux puissances avec la base $2$, obtenant $4^{15} = 2^{30}$ et $8^{11} = 2^{33}$. Par conséquent, $4^{15} < 8^{11}$.
:::

## Fonction exponentielle

:::definizione{#funzione-esponenziale titolo="Fonction exponentielle"}
Pour un nombre réel fixe $a > 0$ avec $a \neq 1$, la **fonction exponentielle** avec base $a$ est
$$
y = a^x ,
$$
défini pour chaque $x$. La base doit être positive car pour les puissances $a < 0$ comme $a^{\frac{1}{2}}$ sont indéfinies sur les réels. Il doit également être différent de $1$ car $1^x = 1$ pour chaque $x$. Pour chaque base admissible, le graphique a trois propriétés.

- Il passe par $(0;1)$, puisque $a^0 = 1$, et aussi par $(1;a)$.
- Il se trouve entièrement au-dessus de l’axe $x$ car $a^x > 0$ pour tous les $x$.
- À une extrémité du graphique, la courbe s’approche de l’axe $x$ sans la toucher, de sorte que l’axe $x$ est une **asymptote horizontale**.

La fonction exponentielle décrit des quantités qui sont multipliées par le même facteur sur des intervalles de temps égaux. Un investissement qui augmente à $10\%$ par année, avec l’intérêt ajouté au capital chaque année, est multiplié par $1.1$ chaque année. Par conséquent, un investissement initial de $C$ vaut $C \cdot 1.1^{x}$ après $x$ ans.
:::

:::teorema{#monotonia-esponenziale titolo="Fonctions exponentielles croissantes et décroissantes"}
La fonction $y = a^x$ augmente ou diminue selon sa base.

- Si $a > 1$, la fonction est **croissante** : un exposant plus grand donne une puissance plus grande.
- Si $0 < a < 1$, la fonction est **décroissante** : un exposant plus grand donne une puissance plus petite.

Dans les deux cas, la fonction prend des valeurs différentes à différents points, donc
$$
a^{u} = a^{v} \iff u = v .
$$
Les graphiques de $y = 2^x$ et $y = \left( \dfrac{1}{2} \right)^x$ sont des reflets les uns des autres sur l’axe $y$ parce que $\left( \dfrac{1}{2} \right)^x = 2^{-x}$. Ces deux propriétés nous permettent de résoudre des équations exponentielles et des inégalités.

::grafico{f="2^x;0.5^x" xmin=-3.5 xmax=3.5 ymin=-0.5 ymax=9 punti="0,1,pieno;1,2,pieno;-1,2,pieno" asintoti="y=0" legenda="y = 2^x;y = \left(\frac{1}{2}\right)^x" titolo="$y = 2^x$ augmente et $y = \left(\dfrac{1}{2}\right)^x$ diminue. Les deux graphiques passent par $(0;1)$ et sont des reflets l’un de l’autre sur l’axe $y$"}

:::

:::osservazione{#confronto-basi titolo="Comparaison d’exponentielles de bases différentes"}
Si $1 < a < b$, alors $a^x < b^x$ pour $x > 0$ et $a^x > b^x$ pour $x < 0$, alors que pour $x = 0$ les deux puissances sont égales à $1$. Par exemple, $2^{3} = 8 < 27 = 3^{3}$, alors que $2^{-1} = \dfrac{1}{2}$ est supérieur à $3^{-1} = \dfrac{1}{3}$. C’est la règle pour comparer les puissances avec le même exposant, comme on le voit sur le graphique. À droite de l’axe $y$, le graphique de $3^x$ se trouve au-dessus de celui de $2^x$, et à gauche il se trouve au-dessous.

::grafico{f="2^x;3^x" xmin=-3.5 xmax=3 ymin=-0.5 ymax=9 punti="0,1,pieno;1,2,pieno;1,3,pieno" segmenti="1,0,1,3" asintoti="y=0" legenda="y = 2^x;y = 3^x" titolo="Pour $x > 0$, le graphique de $y = 3^x$ est supérieur à celui de $y = 2^x$. Pour $x < 0$, il se trouve ci-dessous"}

:::

## Logarithmes

:::definizione{#logaritmo titolo="Logarithmes"}
Soit $a > 0$ avec $a \neq 1$, et laisser $b > 0$. Le **logarithme de $b$ à la base $a$**, écrit $\log_a b$, est l’exposant auquel $a$ doit être élevé pour obtenir $b$ :
$$
\log_a b = c \iff a^c = b .
$$
Le nombre $a$ est appelé **base** et $b$ **argumentation**. Par exemple, $\log_2 8 = 3$ parce que $2^3 = 8$, $\log_{10} 0.01 = -2$ parce que $10^{-2} = 0.01$, et $\log_3 \sqrt{3} = \dfrac{1}{2}$ parce que $3^{\frac{1}{2}} = \sqrt{3}$. Un logarithme nous permet de trouver un exposant inconnu. L’équation $2^x = 8$ a la solution $x = 3$, qui peut être trouvée mentalement. L’équation $2^x = 5$ a la solution $x = \log_2 5$, un nombre entre $2$ et $3$ parce que $2^2 < 5 < 2^3$.
:::

:::teorema{#condizioni-esistenza-logaritmo titolo="Conditions d’existence d’un logarithme"}
Le logarithme $\log_a b$ est défini si et seulement si les trois conditions suivantes sont réunies simultanément :
$$
\begin{cases}
b > 0 \\
a > 0 \\
a \neq 1
\end{cases}
$$
La condition sur l’argument découle du fait qu’une puissance à base positive est toujours positif. Aucun exposant ne peut donc donner $0$ ou un nombre négatif, de sorte que $\log_2 0$ et $\log_2 (-4)$ ne sont pas définis. Dans les équations et les inégalités, l’argument contient souvent l’inconnu, et la condition du domaine devient une inégalité. Par exemple, $\log_3 (x - 2)$ est défini lorsque $x - 2 > 0$, ou $x > 2$.
:::

:::teorema{#valori-notevoli-logaritmo titolo="Valeurs remarquables des logarithmes"}
Pour chaque base $a > 0$ avec $a \neq 1$, les identités suivantes sont conservées :
$$
\log_a 1 = 0,
\qquad
\log_a a = 1,
\qquad
\log_a a^n = n,
\qquad
a^{\log_a b} = b \quad (b > 0) .
$$
Les trois premières égalités expriment $a^0 = 1$, $a^1 = a$ et $a^n = a^n$ sous forme logarithmique. La dernière dit que $\log_a b$ est précisément l’exposant auquel nous soulevons $a$ pour obtenir $b$. Ces identités nous permettent d’évaluer mentalement les logarithmes lorsque l’argument est une puissance de la base :
$$
\log_5 125 = \log_5 5^3 = 3,
\qquad
\log_2 \frac{1}{16} = \log_2 2^{-4} = -4,
\qquad
\log_{\frac{1}{3}} 9 = -2 ,
$$
où la dernière valeur est de $\left( \dfrac{1}{3} \right)^{-2} = 3^2 = 9$.
:::

:::definizione{#funzione-logaritmica titolo="Fonction logarithme"}
Pour $a > 0$ avec $a \neq 1$, la **fonction logarithmique** $y = \log_a x$ est défini pour $x > 0$. Son graphique est le reflet du graphique de $y = a^x$ sur la droite $y = x$, puisque le point $(u;v)$ se trouve sur le graphique de $y = a^x$ si et seulement si le point $(v;u)$ se trouve sur le graphique de $y = \log_a x$. Les propriétés du logarithme découlent de celles de la fonction exponentielle.

- Le graphique passe par $(1;0)$ et $(a;1)$ et se trouve entièrement à droite de l’axe $y$. L’axe $y$ est une **asymptote verticale**.
- Si $a > 1$, la fonction augmente. Si $0 < a < 1$, il est décroissante.
- Si $a > 1$, le logarithme est négatif pour $0 < x < 1$ et positif pour $x > 1$. Si $0 < a < 1$, les signes sont inversés.

Le signe d’un logarithme peut donc être trouvé sans l’évaluer. Par exemple, $\log_3 0.5 < 0$ parce que la base est supérieure à $1$ et que l’argument est inférieur à $1$, alors que $\log_{\frac{1}{2}} 5 < 0$ parce que la base est inférieure à $1$ et que l’argument est supérieur à $1$.

::grafico{f="2^x;log(x)/log(2);x" xmin=-3 xmax=6 ymin=-3 ymax=6 uguale=1 punti="0,1,pieno;1,0,pieno;1,2,pieno;2,1,pieno" legenda="y = 2^x;y = \log_2 x;y = x" titolo="Le graphique de $y = \log_2 x$ est le reflet du graphique de $y = 2^x$ sur la droite $y = x$, et le point $(1;2)$ correspond à $(2;1)$"}

::grafico{f="log(x)/log(2);log(x)/log(0.5)" xmin=-0.5 xmax=8.5 ymin=-3.5 ymax=3.5 punti="1,0,pieno;2,1,pieno;2,-1,pieno" asintoti="x=0" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="$y = \log_2 x$ augmente et $y = \log_{\frac{1}{2}} x$ diminue. Les deux sont définis pour $x > 0$ et $0$ égal à $x = 1$"}

:::

## Propriétés des logarithmes

:::teorema{#proprieta-logaritmi titolo="Propriétés des logarithmes"}
Les identités suivantes sont valables pour n’importe quelle base $a > 0$ avec $a \neq 1$, tous les arguments $b > 0$ et $c > 0$, et tout véritable exposant $n$.

- Logarithme d’un produit : $\log_a (b\,c) = \log_a b + \log_a c$.
- Logarithme d’un quotient : $\log_a \dfrac{b}{c} = \log_a b - \log_a c$.
- Logarithme d’une puissance : $\log_a b^n = n \log_a b$.

Ce sont les règles des puissances exprimés en termes d’exposants. Si $b = a^u$ et $c = a^v$, alors $b\,c = a^{u+v}$, donc l’exposant du produit est la somme des exposants. Ces règles nous permettent de combiner plusieurs logarithmes avec la même base en un seul :
$$
\log_6 4 + \log_6 9 = \log_6 36 = 2,
\qquad
\log_2 40 - \log_2 5 = \log_2 8 = 3,
\qquad
\log_3 \sqrt[4]{27} = \frac{1}{4} \log_3 27 = \frac{3}{4} .
$$
:::

:::attenzione
Le logarithme d’une somme n’est *pas* la somme des logarithmes. Par exemple, $\log_2 (4 + 4) = \log_2 8 = 3$, alors que $\log_2 4 + \log_2 4 = 4$. De même, la division de deux logarithmes diffère de la prise du logarithme du quotient. Par exemple, $\dfrac{\log_2 8}{\log_2 2} = \dfrac{3}{1} = 3$, alors que $\log_2 \dfrac{8}{2} = \log_2 4 = 2$.
:::

::::teorema{#cambio-di-base titolo="Formule de changement de base"}
Pour $a > 0$ et $c > 0$, nous avons les deux différents de $1$, et pour $b > 0$, nous avons
$$
\log_a b = \frac{\log_c b}{\log_c a} .
$$
Cette formule nous permet d’écrire n’importe quel logarithme en utilisant une base pratique, comme la base $10$ sur une calculatrice, et de comparer les logarithmes avec différentes bases. Par exemple,
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3} .
$$
Le choix de $c = b$ donne le cas spécial $\log_a b = \dfrac{1}{\log_b a}$. Par exemple, $\log_4 8 = \dfrac{3}{2}$ et $\log_8 4 = \dfrac{2}{3}$.

:::dimostrazione
Soit $x = \log_a b$, ou équivalent $a^{x} = b$. Prendre $\log_c$ des deux côtés et utiliser le logarithme d’une puissance donne $x \log_c a = \log_c b$. Comme $a \neq 1$, nous avons $\log_c a \neq 0$, donc $x = \dfrac{\log_c b}{\log_c a}$.
:::
::::

## Équations et inéquations exponentielles

:::teorema{#equazioni-stessa-base titolo="Équations se ramenant à une même base"}
Une **équation exponentielle** contient l’inconnu dans l’exposant. Si les deux côtés peuvent être écrits comme des puissances de la même base $a$ avec $a > 0$ et $a \neq 1$, nous pouvons assimiler les exposants :
$$
a^{f(x)} = a^{g(x)} \iff f(x) = g(x) .
$$
La règle tient parce que la fonction exponentielle prend des valeurs différentes à différents points. Par exemple,
$$
\begin{aligned}
4^{x+1} = 8^{x}
&\iff 2^{2x+2} = 2^{3x} \\[6pt]
&\iff 2x + 2 = 3x \\[6pt]
&\iff x = 2 .
\end{aligned}
$$
Lorsque des puissances ayant la même base ont des exposants qui diffèrent par une constante, il faut considérer la puissance avec le plus petit exposant. Dans l’équation $2^{x+1} + 2^{x} = 24$, nous avons $2^{x+1} = 2 \cdot 2^{x}$, donc $3 \cdot 2^{x} = 24$, donnant $2^x = 8$ et $x = 3$.
:::

:::teorema{#equazioni-esponenziali-elementari titolo="Équations exponentielles élémentaires"}
Pour $a > 0$ avec $a \neq 1$, les solutions de $a^{x} = b$ dépendent du signe de $b$.

- Si $b > 0$, l’équation n’a qu’une seule solution, $x = \log_a b$.
- Si $b \leq 0$, l’équation n’a pas de solution, car $a^x$ est toujours positif.

Par exemple, l’équation $2^{x} = 5$ a la solution $x = \log_2 5$, alors que l’équation $2^{x} = -1$ **n’a pas de solution**. Sur le graphique, la solution est la coordonnée horizontale du point où la droite horizontale $y = b$ correspond au graphique de $y = a^x$.

::grafico{f="2^x;5;-1" xmin=-3 xmax=3.5 ymin=-2 ymax=8 punti="2.3219,5,pieno" segmenti="2.3219,0,2.3219,5" etichette="2.4,0.6,x = log₂ 5" legenda="y = 2^x;y = 5;y = -1" titolo="La droite $y = 5$ relie $y = 2^x$ au point avec $\log_2 5$ comme coordonnées x, entre $2$ et $3$. La droite $y = -1$ ne relie pas le graphique"}

:::

:::teorema{#cambio-di-variabile titolo="Équations avec changement de variable"}
Quand une équation contient $a^{x}$ et $a^{2x} = \left( a^x \right)^2$, définissez $t = a^{x}$ pour obtenir une équation du second degré dans $t$. Puisque $a^x$ est positif, ne conservez que les solutions $t > 0$, puis retournez à la variable $x$ originale. Par exemple, dans l’équation
$$
9^{x} - 2 \cdot 3^{x} - 3 = 0
$$
définir $t = 3^{x}$. Puis $9^x = t^2$, et l’équation devient
$$
t^2 - 2t - 3 = 0
\iff
t = 3
\;\vee\;
t = -1 .
$$
Jeter $t = -1$, puisque $3^x = -1$ est impossible. À partir de $3^x = 3$, il s’ensuit que $x = 1$, la seule solution.
:::

:::teorema{#disequazioni-esponenziali titolo="Inéquations exponentielles"}
Pour $a > 0$ avec $a \neq 1$, une inégalité entre deux puissances ayant la même base peut être écrite comme une inégalité entre leurs exposants.

- Si $a > 1$, alors $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$, et le signe d’inégalité restent les mêmes.
- Si $0 < a < 1$, alors $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$, et le signe d’inégalité s’inverse.

Cette règle découle de la monotonicité de la fonction exponentielle. Une fonction croissante préserve l’ordre et une fonction décroissante l’inverse. Par exemple,
$$
3^{x-1} > 9
\iff
3^{x-1} > 3^2
\iff
x - 1 > 2
\iff
x > 3 ,
$$
$$
\left( \frac{1}{2} \right)^{x} \geq 8
\iff
\left( \frac{1}{2} \right)^{x} \geq \left( \frac{1}{2} \right)^{-3}
\iff
x \leq -3 .
$$

::grafico{f="0.5^x;8" xmin=-5 xmax=3 ymin=-1 ymax=12 punti="-3,8,pieno" segmenti="-3,0,-3,8" asintoti="y=0" legenda="y = \left(\frac{1}{2}\right)^x;y = 8" titolo="Le graphique de $y = \left(\dfrac{1}{2}\right)^x$ se trouve sur ou au-dessus de la droite $y = 8$ précisément quand $x \leq -3$"}

:::

:::osservazione{#disequazioni-sempre-vere titolo="Inéquations toujours vraies ou sans solution"}
Comme $a^x > 0$ pour chaque $x$, certaines inégalités exponentielles peuvent être résolues sans aucun calcul. L’inégalité $2^{x} > -3$ tient pour chaque $x$ réel, tandis que l’inégalité $2^{x} < 0$ n’a aucune solution.
:::

## Équations et inéquations logarithmiques

:::teorema{#equazioni-logaritmiche titolo="Équations logarithmiques"}
Une **équation logarithmique** contient l’inconnu dans l’argument d’un logarithme. Résoudre-le en trois étapes.

1. Écrire les restrictions de domaine en exigeant que chaque argument soit positif.
2. Utiliser les propriétés des logarithmes pour réduire l’équation à la forme $\log_a f(x) = \log_a g(x)$ ou $\log_a f(x) = c$.
3. Résoudre $f(x) = g(x)$ ou $f(x) = a^c$ et ne conservez que les solutions qui satisfont aux restrictions de domaine.

La troisième étape fonctionne parce que le logarithme prend également des valeurs différentes à différents points. Par exemple, dans l’équation $\log_2 x + \log_2 (x - 2) = 3$, les restrictions de domaine sont
$$
\begin{cases}
x > 0 \\
x - 2 > 0
\end{cases}
\iff
x > 2 .
$$
Par la règle de produit pour les logarithmes, l’équation devient $\log_2 \left( x^2 - 2x \right) = 3$, donc
$$
x^2 - 2x = 2^3
\iff
x^2 - 2x - 8 = 0
\iff
x = 4
\;\vee\;
x = -2 .
$$
Seule la solution $x = 4$ satisfait à la condition $x > 2$, donc l’équation a la solution unique $x = 4$.
:::

:::attenzione
Écrire les restrictions de domaine pour l’équation originale avant d’appliquer les propriétés des logarithmes. L’équation transformée $\log_2 \left( x^2 - 2x \right) = 3$ possède également la solution $x = -2$, puisque $(-2)^2 - 2 \cdot (-2) = 8 > 0$. L’équation originale, cependant, n’est *pas* définie à $x = -2$ parce qu’elle contient $\log_2 (-2)$.
:::

:::teorema{#disequazioni-logaritmiche titolo="Inéquations logarithmiques"}
Pour $a > 0$ avec $a \neq 1$, les équivalences suivantes sont valables pour les valeurs de $x$ pour lesquelles $f(x) > 0$ et $g(x) > 0$.

- Si $a > 1$, alors $\log_a f(x) > \log_a g(x) \iff f(x) > g(x)$.
- Si $0 < a < 1$, alors $\log_a f(x) > \log_a g(x) \iff f(x) < g(x)$.

Les solutions doivent satisfaire à la fois les restrictions de domaine et l’inégalité entre les arguments, ainsi résoudre un système d’inégalités. Par exemple, écrire $2 = \log_3 3^2$ donne
$$
\log_3 (x - 1) < 2
\iff
\begin{cases}
x - 1 > 0 \\
x - 1 < 3^2
\end{cases}
\iff
\begin{cases}
x > 1 \\
x < 10
\end{cases}
\iff
1 < x < 10 .
$$
Avec une base inférieure à $1$, le signe d’inégalité s’inverse. Ainsi $\log_{\frac{1}{2}} x > -2$ est équivalent au système composé de $x > 0$ et $x < \left( \dfrac{1}{2} \right)^{-2} = 4$, de sorte que les solutions sont $0 < x < 4$.

::grafico{f="log(x-1)/log(3);2" xmin=-1 xmax=12 ymin=-3 ymax=3.5 punti="10,2,vuoto;2,0,pieno" segmenti="10,0,10,2" asintoti="x=1" legenda="y = \log_3 (x - 1);y = 2" titolo="Le graphique de $y = \log_3 (x - 1)$ est défini pour $x > 1$ et se trouve en dessous de la droite $y = 2$ pour $1 < x < 10$"}

:::

## Raccourcis pour les QCM

:::osservazione{#metodi-rapidi titolo="Changement de variable et conditions d’existence"}
Vous pouvez résoudre plus rapidement de nombreuses équations dans les questions à quatre choix en testant les réponses proposées.

- **Remplacer les choix de réponses.** Pour l’équation $2^{x+1} + 2^{x} = 24$, le choix $x = 3$ donne $2^4 + 2^3 = 16 + 8 = 24$. Le chèque ne prend que quelques secondes.
- **Éliminer les choix en utilisant les restrictions de domaine.** Dans l’équation $\log_5 (x - 3) = 1$, tout choix avec $x \leq 3$ est incorrect parce qu’il rend l’argument zéro ou négatif.
- **Vérifier le panneau.** Une puissance avec une base positive est toujours positive, et un logarithme avec une base supérieure à $1$ est négatif pour les arguments entre $0$ et $1$. Vous pouvez exclure un choix avec le mauvais signe sans faire de calculs.
- *Vérifier la direction de l’inégalité.* Dans les inégalités avec une base inférieure à $1$, les choix incluent souvent à la fois l’intervalle correct et celui obtenu en ne réussissant pas à inverser le signe d’inégalité. Tester une valeur dans l’intervalle. Pour $\left( \dfrac{1}{2} \right)^x \geq 8$, la valeur $x = -4$ donne $16 \geq 8$, donc les solutions se trouvent à gauche de $-3$.
:::

:::osservazione{#stime-logaritmi titolo="Estimation de puissances et de logarithmes"}
Vous pouvez distinguer de nombreux choix de réponses en estimant l’ordre de grandeur.

- **Un logarithme entre deux entiers.** Puisque $2^{4} = 16 < 20 < 32 = 2^{5}$ et la fonction $\log_2 x$ augmentent, il s’ensuit que $4 < \log_2 20 < 5$.
- **Logarithmes avec base $10$.** Vous n’avez besoin que des valeurs $\log_{10} 2 \approx 0.30$ et $\log_{10} 3 \approx 0.48$. Par exemple, les propriétés des logarithmes donnent $\log_{10} 6 = \log_{10} 2 + \log_{10} 3 \approx 0.78$ et $\log_{10} 5 = \log_{10} 10 - \log_{10} 2 \approx 0.70$.
- **Puissances de $2$.** Depuis $2^{10} = 1024 \approx 10^{3}$, il s’ensuit que $2^{20} \approx 10^{6}$ et $2^{30} \approx 10^{9}$.
- *Même base ou même exposant.* Pour comparer les puissances, réécrivez-les avec la même base ou le même exposant. Pour les produits de très grand ou de très petit nombre, utilisez la notation scientifique.
:::
