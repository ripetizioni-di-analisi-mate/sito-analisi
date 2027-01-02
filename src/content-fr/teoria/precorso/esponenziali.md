---
titolo: "Équations et inéquations exponentielles"
sommario: "Étudier la fonction a^x et utiliser ses propriétés pour résoudre des équations et des inéquations où l’inconnue figure dans l’exposant."
---

## La fonction exponentielle

:::definizione{#funzione-esponenziale titolo="Fonction exponentielle"}
Pour $a > 0$ et $a \neq 1$, la **fonction exponentielle** de base $a$ associe à *tout* $x \in \mathbb{R}$ le nombre $a^{x}$. Propriétés

- $a^{x} > 0$ pour tout $x \in \mathbb{R}$. La courbe se situe donc au-dessus de l’axe des $x$. La droite $y = 0$ est une asymptote horizontale, c’est-à-dire que la courbe se rapproche de l’axe des $x$ sans le toucher,
- $a^{0} = 1$. La courbe passe donc par le point $(0, 1)$ quelle que soit la base,
- la fonction est **injective** : différents exposants donnent des puissances différents ;
- pour $a > 1$ la fonction est strictement **croissante**, c’est-à-dire $x_1 < x_2$ implique $a^{x_1} < a^{x_2}$ ; pour $0 < a < 1$, c’est strictement **décroissante**, c’est-à-dire $x_1 < x_2$ implique $a^{x_1} > a^{x_2}$.

Toutes les méthodes de solution de ce chapitre reposent sur ces deux propriétés. L’injectivité justifie le passage des puissances aux exposants dans les équations ; le fait que la fonction augmente ou diminue, c’est-à-dire sa **monotonie**, détermine la direction du signe d’inégalité dans les inégalités.
:::

:::esempio{titolo="Les deux graphiques de base"}
Pour $a = 2$ la fonction augmente ; pour $a = \dfrac{1}{2}$, elle diminue, puisque $\left(\dfrac{1}{2}\right)^{x} = 2^{-x}$.

::grafico{f="2^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 asintoti="y=0" titolo="$y = 2^x$ : base supérieure à $1$, fonction croissante"}

::grafico{f="0.5^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 asintoti="y=0" titolo="$y = \left(\dfrac{1}{2}\right)^x$ : base entre $0$ et $1$, fonction décroissante"}
:::

:::attenzione
La base $a = 1$ est exclue de la définition, car $1^{x} = 1$ pour chaque $x \in \mathbb{R}$. La fonction constante $1^{x}$ n’est pas injective, par exemple $1^{2} = 1^{5}$ avec $2 \neq 5$, donc à partir de l’égalité de deux puissances avec la base $1$ on ne peut pas récupérer les exposants.

Les bases négatives sont exclues parce que la puissance n’est pas définie pour chaque représentant réel. Par exemple, avec $a = -4$ et $x = \dfrac{1}{2}$, nous aurions $(-4)^{\frac{1}{2}} = \sqrt{-4}$, ce qui n’est pas un nombre réel.
:::

:::osservazione
Soient $a$ et $b$ soient deux bases avec $0 < a < b$. Puisque $\dfrac{b^{x}}{a^{x}} = \left(\dfrac{b}{a}\right)^{x}$ et la base $\dfrac{b}{a}$ sont supérieures à $1$, le quotient est supérieur à $1$ pour $x > 0$ et inférieur à $1$ pour $x < 0$. $a^{x} < b^{x}$ pour $x > 0$, alors que $a^{x} > b^{x}$ pour $x < 0$. Par exemple $2^{2} = 4 < 9 = 3^{2}$, alors que $2^{-1} = \dfrac{1}{2} > \dfrac{1}{3} = 3^{-1}$. Avec cette comparaison, deux puissances avec le même exposant sont commandés sans les calculer.

::grafico{f="2^x;3^x" xmin=-3 xmax=2.5 ymin=-1 ymax=10 punti="0,1,pieno;2,4,pieno;2,9,pieno" segmenti="2,0,2,9" legenda="y = 2^x;y = 3^x" titolo="Pour $x > 0$ le graphique de $y = 3^{x}$ est au-dessus de $y = 2^{x}$, pour $x < 0$ il est au-dessous ; à $x = 2$, les valeurs sont $4$ et $9$"}
:::

## Les règles de calcul sur les puissances

:::teorema{#regole-delle-potenze titolo="Règles de calcul sur les puissances"}
Pour $a > 0$ et $x, y \in \mathbb{R}$ :
$$
a^{x} \, a^{y} = a^{x+y}, \qquad
\frac{a^{x}}{a^{y}} = a^{x-y}, \qquad
(a^{x})^{y} = a^{xy}, \qquad
a^{-x} = \frac{1}{a^{x}} .
$$
Ils sont utilisés pour réécrire les deux côtés d’une équation ou d’une inégalité comme **puissances de la même base**. Par exemple $8^{x} = (2^{3})^{x} = 2^{3x}$ et $\dfrac{1}{9} = 3^{-2}$.
:::

:::teorema{#base-reciproca titolo="Puissances de bases inverses l’une de l’autre"}
Pour $a > 0$ et $x \in \mathbb{R}$ :
$$
\left(\frac{1}{a}\right)^{x} = a^{-x} .
$$
L’égalité découle de la puissance d’une règle de puissance, puisque $\dfrac{1}{a} = a^{-1}$ et donc $\left(a^{-1}\right)^{x} = a^{-x}$. La valeur de $\left(\dfrac{1}{a}\right)^{x}$ au point $x$ coïncide avec la valeur de $a^{x}$ au point $-x$, par conséquent les deux graphiques sont symétriques par rapport à l’axe $y$. La règle est utilisée pour réécrire une puissance avec une base entre $0$ et $1$ comme une puissance avec une base supérieure à $1$. Par exemple, l’inégalité $\left(\dfrac{1}{2}\right)^{x} > 8$ est réécrite comme $2^{-x} > 2^{3}$ ; la base $2$ est supérieure à $1$, donc $-x > 3$ et $x < -3$.
:::

:::esempio{titolo="Mettre une puissance en facteur"}
$$
\begin{aligned}
2^{x+2} - 2^{x} = 24 &\iff 4 \cdot 2^{x} - 2^{x} = 24 \\[6pt]
&\iff 3 \cdot 2^{x} = 24 \\[6pt]
&\iff 2^{x} = 8 = 2^{3} \\[6pt]
&\iff x = 3
\end{aligned}
$$
Par le produit des puissances règle $2^{x+2} = 2^{2} \cdot 2^{x} = 4 \cdot 2^{x}$, de sorte que les deux termes contiennent le même facteur $2^{x}$, qui est pris en compte. L’équation se réduit donc à la forme $2^{x} = 8$, qui est résolue avec l’égalité des puissances avec la même base.
:::

:::attenzione
Les lois des exposants concernent les produits, les quotients et les puissances de puissance. La somme $2^{x} + 2^{x}$ est égale à $2 \cdot 2^{x} = 2^{x+1}$ et est différente de $2^{2x}$. Pour $x = 2$, par exemple, nous avons $2^{2} + 2^{2} = 8 = 2^{3}$, alors que $2^{2 \cdot 2} = 16$.

De même, $(a^{x})^{2} = a^{2x}$ est différent de $a^{x^{2}}$. Pour $a = 2$ et $x = 3$, par exemple, nous avons $(2^{3})^{2} = 64$ et $2^{3^{2}} = 2^{9} = 512$.
:::

## Équations avec la même base

:::teorema{#stessa-base titolo="Égalité de puissances de même base"}
Pour $a > 0$, $a \neq 1$ :
$$
a^{A} = a^{B} \iff A = B .
$$
Si $A = B$ les deux puissances coïncident, inversement, puisque la fonction exponentielle est **injective**, $a^{A} = a^{B}$ implique $A = B$. L’équation des exposants est une équation algébrique et est résolue par les méthodes standard.
:::

:::esempio
$$
2^{x+1} = 16 \iff 2^{x+1} = 2^{4} \iff x + 1 = 4 \iff x = 3
$$
Le numéro $16$ a été réécrit comme une puissance de $2$, de sorte que l’égalité des puissances **est équivalent** à l’égalité des exposants.
:::

:::esempio{titolo="Exposant du second degré"}
$$
\begin{aligned}
2^{x^{2} - 3x} = \frac{1}{4} &\iff 2^{x^{2} - 3x} = 2^{-2} \\[6pt]
&\iff x^{2} - 3x + 2 = 0 \\[6pt]
&\iff x = 1 \ \text{ou} \ x = 2
\end{aligned}
$$
Le nombre $\dfrac{1}{4}$ est écrit sous la forme de $2^{-2}$, de sorte que l’égalité des exposants donne l’équation du second degré $x^{2} - 3x = -2$. Lorsque le côté droit est égal à $1 = a^{0}$, l’équation $a^{A} = 1$ est équivalente à $A = 0$. Par exemple, $5^{x^{2} - 4} = 1$ est équivalent à $x^{2} - 4 = 0$, qui a des solutions $x = -2$ et $x = 2$.
:::

## Équations résolues à l’aide du logarithme

:::teorema{#esponenziale-uguale-k titolo="équation exponentielle avec un côté droit constant"}
Pour $a > 0$, $a \neq 1$ et $k > 0$ :
$$
a^{A} = k \iff A = \log_a k .
$$
Par définition, le logarithme $\log_a k$ est l’**exposant** auquel $a$ doit être élevé pour obtenir $k$, donc $k = a^{\log_a k}$ et l’équation peut être réécrite comme $a^{A} = a^{\log_a k}$, ce qui est équivalent à $A = \log_a k$ par l’égalité des puissances avec la même base. La méthode est utilisée lorsque $k$ n’est *pas* une puissance de $a$ avec un exposant rationnel reconnaissable.

::grafico{f="3^x;5;-2" xmin=-3 xmax=3 ymin=-2.5 ymax=8 punti="1.465,5,pieno" segmenti="1.465,0,1.465,5" etichette="1.6,1.2,x = log₃ 5" titolo="La droite $y = 5$ rencontre $y = 3^{x}$ en un seul point, avec abscisse $\log_3 5$ ; la droite $y = -2$, en rouge, ne la rencontre pas"}
:::

:::esempio
$$
3^{x} = 5 \iff x = \log_3 5, \qquad
2^{x-1} = 7 \iff x - 1 = \log_2 7 \iff x = 1 + \log_2 7
$$
Dans le second cas, le logarithme donne la valeur de l’exposant *entier* $x - 1$, de sorte que la solution est obtenue en résolvant l’équation linéaire $x - 1 = \log_2 7$.
:::

:::attenzione
L’équation $a^{x} = k$ avec $k \leq 0$ **n’a pas de solutions**, parce que $a^{x} > 0$ pour chaque $x \in \mathbb{R}$. Par exemple, $2^{x} = -4$ et $5^{x} = 0$ n’ont pas de solution : une puissance avec une base positive n’est *jamais* négative ou nulle.
:::

::::teorema{#basi-diverse titolo="Équations avec différentes bases"}
Pour $a > 0$, $a \neq 1$ et $b > 0$ :
$$
a^{A} = b^{B} \iff A = B \log_a b .
$$
Le théorème s’applique lorsque les deux bases ne peuvent être amenées à la même base avec les lois des exposants, comme $2$ et $3$. Après avoir passé aux exposants, l’équation est algébrique et contient le nombre $\log_a b$ en tant que coefficient.

:::dimostrazione
L’idée est d’écrire $b$ comme une puissance de $a$. Comme $b > 0$, par définition de logarithme $b = a^{\log_a b}$. Par la puissance d’une règle de puissance $b^{B} = \left(a^{\log_a b}\right)^{B} = a^{B \log_a b}$, l’équation devient $a^{A} = a^{B \log_a b}$. Par l’égalité des puissances avec la même base, cela équivaut à $A = B \log_a b$.
:::
::::

:::esempio
$$
\begin{aligned}
2^{x} = 3^{x-1} &\iff x = (x - 1) \log_2 3 \\[6pt]
&\iff x \log_2 3 - x = \log_2 3 \\[6pt]
&\iff x = \frac{\log_2 3}{\log_2 3 - 1}
\end{aligned}
$$
Le théorème s’applique avec $a = 2$ et $b = 3$. L’élargissement du côté droit donne $x = x \log_2 3 - \log_2 3$ ; la collecte des termes avec $x$ sur le même côté donne $x \log_2 3 - x = \log_2 3$, c’est-à-dire $x\,(\log_2 3 - 1) = \log_2 3$. Comme $3 > 2$, nous avons $\log_2 3 > 1$, donc le coefficient $\log_2 3 - 1$ est non nul et la division est autorisée. Avec $\log_2 3 \approx 1.585$, la solution est d’environ $2.71$.

::grafico{f="2^x;3^(x-1)" xmin=-2 xmax=4 ymin=-1 ymax=12 punti="2.71,6.541,pieno" segmenti="2.71,0,2.71,6.541" legenda="y = 2^x;y = 3^{x-1}" titolo="Les graphiques de $y = 2^{x}$ et $y = 3^{x - 1}$ se rencontrent en un seul point, avec abscisse $\dfrac{\log_2 3}{\log_2 3 - 1}$"}
:::

## Équations résolues par substitution<span id="équations-avec-substitution"></span>

:::teorema{#sostituzione-esponenziale titolo="Méthode de substitution"}
Si $a^{2x} = (a^{x})^{2}$ et $a^{x}$ apparaissent dans l’équation, la substitution $t = a^{x}$ la transforme en une équation algébrique dans $t$. Comme $a^{x} > 0$ pour chaque $x$, le nouvel inconnu est soumis à la condition $t > 0$, donc toutes les solutions avec $t \leq 0$ **doit être éliminé**. Pour chaque valeur acceptable de $t$, l’équation $a^{x} = t$ est résolue avec l’égalité des puissances avec la même base ou avec le logarithme.
:::

:::esempio
$$
9^{x} - 4 \cdot 3^{x} + 3 = 0
$$
Comme $9^{x} = (3^{x})^{2}$, avec la substitution $t = 3^{x}$, $t > 0$, l’équation devient $t^{2} - 4t + 3 = 0$, avec les solutions $t = 1$ et $t = 3$, à la fois positive et donc **acceptable**. De $3^{x} = 1 = 3^{0}$ il s’ensuit que $x = 0$ ; de $3^{x} = 3$ il s’ensuit que $x = 1$.
:::

:::osservazione
Une équation dans laquelle $a^{2x}$, $(ab)^{x}$ et $b^{2x}$ apparaissent, avec $a, b > 0$, est ramenée à la substitution en divisant les deux côtés par $b^{2x}$, ce qui est positif. Par exemple, dans $4^{x} + 6^{x} = 2 \cdot 9^{x}$, nous nous divisons par $9^{x}$. Comme $\dfrac{4^{x}}{9^{x}} = \left(\dfrac{2}{3}\right)^{2x}$ et $\dfrac{6^{x}}{9^{x}} = \left(\dfrac{2}{3}\right)^{x}$, avec $t = \left(\dfrac{2}{3}\right)^{x}$, $t > 0$, nous obtenons $t^{2} + t - 2 = 0$. Les solutions sont $t = 1$ et $t = -2$ ; la seconde est négative et doit être éliminée, donc $\left(\dfrac{2}{3}\right)^{x} = 1$ et $x = 0$.
:::

:::attenzione
Une solution négative de l’équation dans $t$ ne donne aucune solution dans $x$. Dans $4^{x} - 2^{x} - 2 = 0$ la substitution $t = 2^{x}$ donne $t^{2} - t - 2 = 0$, avec les solutions $t = 2$ et $t = -1$. L’équation $2^{x} = -1$ n’a pas de solution, et l’expression $x = \log_2 (-1)$ est sans signification, car le logarithme est défini uniquement pour les arguments positifs. La seule solution est donc $x = 1$, donnée par $2^{x} = 2$.
:::

## Inéquations exponentielles

::::teorema{#disequazioni-esponenziali titolo="Inéquations de même base"}
Pour $a > 0$, $a \neq 1$ :

- si $a > 1$, alors $a^{A} > a^{B} \iff A > B$. Le sens de l’inégalité est **conservés**, car la fonction exponentielle de base $a$ est strictement croissante,
- si $0 < a < 1$, alors $a^{A} > a^{B} \iff A < B$ : la direction de l’inégalité est **inversé**, car la fonction est décroissante stricte.

Les mêmes règles s’appliquent aux symboles $\geq$, $<$, $\leq$. Une inégalité du type $a^{A} > k$ avec $k > 0$ est rapportée à cette forme en écrivant $k$ comme une puissance de $a$, peut-être avec le logarithme : $k = a^{\log_a k}$. Si au lieu de $k \leq 0$, puisque $a^{A} > 0$, l’inégalité $a^{A} > k$ est satisfaite par *chaque* $x$ pour lequel $A$ est défini et l’inégalité $a^{A} < k$ **n’a pas de solutions**.

::grafico{f="2^x;0.5^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 punti="0,1,pieno" titolo="$y = 2^{x}$ augmente et $y = \left(\dfrac{1}{2}\right)^{x}$, en tirets, diminue ; les deux graphiques passent par $(0, 1)$"}

:::dimostrazione
Nous prouvons d’abord l’affaire $a > 1$. Si $A > B$, alors $a^{A} > a^{B}$, car la fonction est strictement croissante. À l’inverse, laissez $a^{A} > a^{B}$ et supposez par contradiction que $A \leq B$. Si $A = B$ les deux puissances sont égales, et si $A < B$ nous avons $a^{A} < a^{B}$ parce que la fonction augmente ; dans les deux cas $a^{A} \leq a^{B}$, contrairement à l’hypothèse. Donc $A > B$.

Pour $0 < a < 1$, nous définissons $b = \dfrac{1}{a}$, qui est supérieur à $1$. Par la règle des puissances avec la base réciproque $a^{A} = b^{-A}$ et $a^{B} = b^{-B}$, donc $a^{A} > a^{B}$ est équivalent à $b^{-A} > b^{-B}$. Dans le cas déjà prouvé cette inégalité est équivalente à $-A > -B$, c’est-à-dire à $A < B$.
:::
::::

:::esempio{titolo="Base supérieure à 1"}
$$
3^{2x-1} < 27 \iff 3^{2x-1} < 3^{3} \iff 2x - 1 < 3 \iff x < 2
$$
La base $3$ est supérieure à $1$, de sorte que la direction de l’inégalité est **conservés** en passant aux exposants.
:::

:::esempio{titolo="Base entre 0 et 1"}
$$
\left(\frac{1}{2}\right)^{x} > 8 \iff \left(\frac{1}{2}\right)^{x} > \left(\frac{1}{2}\right)^{-3} \iff x < -3
$$
Puisque $8 = 2^{3} = \left(\dfrac{1}{2}\right)^{-3}$ et la base $\dfrac{1}{2}$ se situent entre $0$ et $1$, la direction de l’inégalité est **inversé** en passant aux exposants.

::grafico{f="0.5^x;8" xmin=-5 xmax=2 ymin=-2 ymax=18 area="0.5^x;8;-5;-3" punti="-3,8,vuoto" titolo="Le graphique de $y = \left(\dfrac{1}{2}\right)^{x}$ se trouve au-dessus de la droite $y = 8$ pour $x < -3$"}
:::

:::esempio{titolo="Un membre de droite qui n’est pas une puissance de la base"}
$$
3^{x} > 5 \iff 3^{x} > 3^{\log_3 5} \iff x > \log_3 5
$$
$$
\left(\frac{1}{2}\right)^{x} \leq 3 \iff 2^{-x} \leq 2^{\log_2 3} \iff -x \leq \log_2 3 \iff x \geq -\log_2 3
$$
Dans le premier cas, $5 = 3^{\log_3 5}$ et la base $3$ sont supérieures à $1$, de sorte que la direction est conservée. Dans le second cas, la puissance est réécrit avec la base réciproque $2$, supérieure à $1$, et la direction est conservée en passant aux exposants ; à partir de l’inégalité $-x \leq \log_2 3$, nous obtenons alors $x \geq -\log_2 3$, parce que le multiplicateur par $-1$ inverse la direction.
:::

## Inéquations résolues par substitution

:::osservazione
Dans une inégalité, la substitution $t = a^{x}$ est utilisée comme dans les équations, avec la même condition $t > 0$ : la solution de l’ensemble de l’inégalité dans $t$ doit être **entrecoupés** avec $t > 0$ *avant* retour à la variable $x$. Chaque condition obtenue sur $t$ se translaté ensuite par une inégalité exponentielle avec la même base.
:::

:::esempio
$$
4^{x} - 3 \cdot 2^{x} + 2 > 0
$$
Avec $t = 2^{x}$, $t > 0$, l’inégalité devient $t^{2} - 3t + 2 > 0$. Le trinôme a des racines $1$ et $2$ et est positif en dehors des racines, de sorte que l’inégalité est satisfaite pour $t < 1$ ou $t > 2$ ; l’intersection avec $t > 0$ donne $0 < t < 1$ ou $t > 2$. De $0 < 2^{x} < 1 = 2^{0}$ il s’ensuit que $x < 0$, puisque la base $2$ est supérieure à $1$ ; de $2^{x} > 2$ il s’ensuit que $x > 1$. Les solutions sont $x < 0$ ou $x > 1$.

::grafico{f="4^x-3*2^x+2" xmin=-4 xmax=2 ymin=-1 ymax=4 asintoti="y=2" punti="0,0,vuoto;1,0,vuoto" titolo="$y = 4^{x} - 3 \cdot 2^{x} + 2$ est positif pour $x < 0$ et pour $x > 1$ ; la droite $y = 2$, en rouge, est son asymptote horizontal"}
:::

:::esempio{titolo="Inéquation rationnelle"}
$$
\frac{3^{x} - 9}{3^{x} - 1} < 0
$$
Le dénominateur s’annule pour $3^{x} = 1$, c’est-à-dire pour $x = 0$, qui doit être exclu. Le numérateur est positif pour $3^{x} > 9 = 3^{2}$, c’est-à-dire pour $x > 2$, et le dénominateur est positif pour $3^{x} > 1$, c’est-à-dire pour $x > 0$. La fraction est négative lorsque le numérateur et le dénominateur ont des signes opposés, de sorte que les solutions sont $0 < x < 2$.

::grafico{f="(3^x-9)/(3^x-1)" xmin=-4 xmax=4 ymin=-8 ymax=14 asintoti="x=0;y=1;y=9" punti="2,0,vuoto" titolo="$y = \dfrac{3^{x} - 9}{3^{x} - 1}$ est négatif pour $0 < x < 2$ ; les droites $x = 0$, $y = 1$ et $y = 9$ sont ses asymptotes"}
:::
