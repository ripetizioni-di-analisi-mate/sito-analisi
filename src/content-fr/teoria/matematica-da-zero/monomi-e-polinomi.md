---
titolo: "Monômes, polynômes et identités remarquables"
sommario: "Utiliser des lettres pour représenter des nombres, reconnaître les monômes et les polynômes et apprendre à les additionner, à les multiplier et à les diviser. Interpréter les identités remarquables à l’aide de sommes d’aires."
---

## Des lettres pour représenter des nombres

:::definizione{#espressione-letterale titolo="Expression algébrique"}
Une **expression algébrique** est une expression dans laquelle des lettres représentent certains nombres, par exemple $2a + 2b$ ou $x^2 - 3x$. Autrement dit, chaque lettre représente un nombre que l’on n’a pas encore choisi. L’ensemble des calculs sur les expressions littérales constitue le **calcul littéral**.

Un rectangle avec des longueurs latérales $a$ et $b$ a deux côtés de longueur $a$ et deux de longueur $b$. Son périmètre est donc $2p = 2a + 2b$, et cette formule tient pour *chaque* rectangle. L’utilisation de lettres nous permet d’écrire un calcul une seule fois et du répéter avec différents nombres.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 0,3" linee="0,0 5,0 5,3 0,3 0,0" etichette="2.4,-0.55,a;2.4,3.25,a;-0.55,1.4,b;5.2,1.4,b" xmin=-1 xmax=6 ymin=-1 ymax=4 titolo="Un rectangle avec des longueurs latérales $a$ et $b$ a un périmètre $2p = 2a + 2b$. Lorsque $a = 5$ cm et $b = 3$ cm, le périmètre est de $2p = 16$ cm"}

:::

:::definizione{#valore-di-un-espressione titolo="Valeur d’une expression algébrique"}
Lorsqu’un nombre est substitué à chaque lettre, une expression algébrique devient une expression numérique. Son résultat est appelé la **valeur** de l’expression pour ces nombres. Pour le périmètre du rectangle, le remplacement par $a = 5$ cm et $b = 3$ cm donne
$$
2p = 2 \cdot 5 + 2 \cdot 3 = 10 + 6 = 16 \text{ cm} .
$$
Le signe de multiplication est habituellement omis entre un nombre et une lettre ou entre deux lettres. Ainsi, $2a$ signifie $2 \cdot a$, et $ab$ signifie $a \cdot b$. En remplaçant les chiffres, nous écrivons à nouveau le point $\cdot$.
:::

:::esempio{titolo="Évaluation d’une expression avec un nombre négatif"}
Nous évaluons $3x^2 - x$ pour $x = -2$. Au lieu de $x$, nous écrivons $(-2)$, donc le signe moins est inclus dans la base de la puissance :
$$
\begin{aligned}
3 \cdot (-2)^2 - (-2) &= 3 \cdot 4 + 2 \\[6pt]
&= 12 + 2 = 14 .
\end{aligned}
$$
L’ordre des opérations exige d’évaluer la puissance avant de la multiplier. Le carré $(-2)^2$ est égal à $4$ parce que le produit de deux nombres négatifs est positif, et $-(-2)$ est égal à $+2$ parce que le contraire de $-2$ est $2$.
:::

:::attenzione
Pour $x = -2$, la valeur de $x^2$ est $(-2)^2 = 4$. La notation $-2^2$ indique un nombre différent, qui vaut $-4$ parce que la puissance est évaluée avant que le signe moins soit appliqué.
:::

:::osservazione{#lettere-al-denominatore titolo="Variables au dénominateur"}
La division par zéro n’est pas définie. Par conséquent, lorsqu’une variable apparaît dans le dénominateur d’une fraction, nous excluons les valeurs qui font le dénominateur zéro. Pour $\dfrac{5}{x - 3}$, nous avons besoin de $x - 3 \neq 0$, c’est-à-dire $x \neq 3$. Pour $x = 4$, l’expression est égale à $\dfrac{5}{4 - 3} = \dfrac{5}{1} = 5$, alors que pour $x = 3$, elle n’est pas définie.
:::

## Monômes

:::definizione{#monomio titolo="Monôme"}
Un **monôme** est une expression algébrique formée uniquement de produits de nombres et de variables dont les exposants sont des entiers naturels. Par exemple, $5x$, $-3a^2b$ et $\dfrac{1}{2}xy^3$ sont des monômes. Autrement dit, un monôme ne comporte que des produits et des puissances de variables. Il n’y a ni addition, ni soustraction, ni variable au dénominateur. Ainsi, $x + y$ et $\dfrac{3}{x}$ sont des expressions algébriques qui ne sont pas des monômes.

Les polynômes, que nous étudierons après les monômes, sont des sommes de monômes. Par exemple, le monôme $4a$ exprime le périmètre d’un carré de côté $a$. Pour $a = 6$ cm, ce périmètre vaut $24$ cm.
:::

:::definizione{#forma-normale titolo="Forme réduite, coefficient et partie littérale"}
Un monôme s’écrit sous **forme réduite** s’il contient un seul facteur numérique, placé en tête, et si chaque variable n’apparaît qu’une fois. Le facteur numérique s’appelle le **coefficient** et le produit des puissances des variables constitue la **partie littérale**. Par exemple, la forme réduite du monôme $2a \cdot 3ab$ est $6a^2b$, car $2 \cdot 3 = 6$ et $a \cdot a = a^2$. Le coefficient de $6a^2b$ est $6$, et sa partie littérale est $a^2b$.

Le monôme $x$ a pour coefficient $1$ et le monôme $-x$ a pour coefficient $-1$. Un nombre seul, par exemple $7$, est un monôme sans partie littérale. Un monôme de coefficient $0$ vaut $0$ quelles que soient les valeurs de ses variables. C’est le monôme nul.
:::

:::definizione{#grado-di-un-monomio titolo="Degré d’un monôme"}
Le degré d’un monôme par rapport à une variable est l’exposant de cette variable. Le **degré** du monôme, aussi appelé degré total, est la somme des exposants de toutes ses variables. Autrement dit, le degré d’un monôme est le nombre de facteurs littéraux, en comptant les répétitions. Pour $4x^3y^2$ :

- le degré en $x$ est $3$ ;
- le degré en $y$ est $2$ ;
- le degré total est $3 + 2 = 5$ parce que $x^3y^2 = x \cdot x \cdot x \cdot y \cdot y$ contient cinq facteurs variables.

Une variable écrite sans exposant a l’exposant $1$, donc $7ab$ a le degré $2$. Un nombre non nul, par exemple $9$, est un monôme de degré $0$. Le degré est utilisé pour commander les termes d’un polynôme et pour distinguer entre les types d’équations, comme nous le verrons dans le chapitre sur les équations linéaires.
:::

:::definizione{#monomi-simili titolo="Monômes semblables"}
Deux monômes sous forme réduite sont des **termes semblables** s’ils ont la même partie littérale. Les monômes $3x^2y$, $-x^2y$ et $\dfrac{2}{5}x^2y$ sont semblables car ils ont tous la même partie littérale $x^2y$. Les monômes $3x^2y$ et $3xy^2$ ont le même coefficient et le même degré. Pourtant, ils ne sont pas semblables car le premier contient le carré de $x$ et le second celui de $y$.

Deux monômes semblables sont **opposés** si leurs coefficients sont opposés, comme dans $5ab$ et $-5ab$. D’après la règle d’addition des monômes, la somme de deux monômes s’écrit sous la forme d’un seul monôme *seulement si* les deux termes sont semblables.
:::

## Opérations sur les monômes

:::richiamo{titolo="Propriétés des exposants"}
Pour toute paire de nombres $a$ et $b$ et d’exposants de nombres naturels $m$ et $n$, les propriétés suivantes sont maintenues :
$$
a^m \cdot a^n = a^{m + n} , \qquad \left( a^m \right)^n = a^{m \cdot n} , \qquad (a \cdot b)^n = a^n \cdot b^n .
$$
Si $a \neq 0$ et $m \geq n$, les propriétés suivantes sont également maintenues :
$$
\frac{a^m}{a^n} = a^{m - n} , \qquad a^0 = 1 .
$$
:::

:::richiamo{titolo="Distributivité"}
Pour tous les trois nombres $a$, $b$ et $c$, nous avons
$$
a \cdot (b + c) = a \cdot b + a \cdot c .
$$
:::

:::teorema{#somma-di-monomi titolo="Somme de monômes semblables"}
La somme de deux ou plusieurs monômes est un monôme avec la même partie littérale et un coefficient égal à la somme de leurs coefficients. Par exemple,
$$
3x^2 + 5x^2 = 8x^2 , \qquad 7ab - 9ab = -2ab .
$$
La règle découle de la **distributivité** parce que $3x^2 + 5x^2 = (3 + 5) \cdot x^2$. En d’autres termes, $3$ fois un nombre plus $5$ fois le même nombre équivaut à $8$ fois ce nombre. En effet, pour $x = 2$, nous avons $3 \cdot 4 + 5 \cdot 4 = 12 + 20 = 32$ et $8 \cdot 4 = 32$.

Si deux monômes ne sont pas semblables, par exemple $3x^2$ et $5x$, on laisse leur somme sous la forme $3x^2 + 5x$. La somme de deux monômes opposés vaut $0$. Par exemple, $4y - 4y = 0$.
:::

:::teorema{#prodotto-di-monomi titolo="Produit de monômes"}
Le produit de deux monômes est un monôme dont le coefficient est le produit des coefficients et dont chaque variable a pour exposant la somme de ses exposants dans les deux facteurs. Par exemple,
$$
\begin{aligned}
\left( 2a^2b \right) \cdot \left( -3ab^4 \right) &= 2 \cdot (-3) \cdot a^2 \cdot a \cdot b \cdot b^4 \\[6pt]
&= -6a^3b^5 .
\end{aligned}
$$
Les propriétés commutatives et associatives de la multiplication nous permettent de regrouper les facteurs numériques et les puissances de la même variable. La première règle d’exposant donne alors $a^2 \cdot a = a^{2 + 1} = a^3$ et $b \cdot b^4 = b^{1 + 4} = b^5$, et la règle du signe détermine le signe du coefficient. Le degré du produit est la somme des degrés des facteurs. Dans l’exemple, les facteurs ont des degrés $3$ et $5$, et le produit a un degré $8$.

On peut interpréter le produit de deux monômes comme l’aire d’un rectangle. Un rectangle avec des longueurs latérales $3x$ et $2x$ peut être divisé en carrés avec des longueurs latérales $x$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,4 0,4" linee="0,0 6,0 6,4 0,4 0,0;2,0 2,4;4,0 4,4;0,2 6,2" etichette="0.8,0.85,x²;2.8,0.85,x²;4.8,0.85,x²;0.8,2.85,x²;2.8,2.85,x²;4.8,2.85,x²;0.9,-0.55,x;2.9,-0.55,x;4.9,-0.55,x;-0.55,0.85,x;-0.55,2.85,x" xmin=-1 xmax=7 ymin=-1 ymax=5 titolo="Le rectangle avec des longueurs latérales $3x$ et $2x$ se compose de carrés $6$ avec des longueurs latérales $x$, de sorte que sa surface est $3x \cdot 2x = 6x^2$"}

:::

:::teorema{#potenza-di-un-monomio titolo="Puissance d’un monôme"}
Pour élever un monôme à une puissance, élever son coefficient à cette puissance et multiplier l’exposant de chaque variable par celui de la puissance. Par exemple,
$$
\left( -2x^3y \right)^2 = (-2)^2 \cdot \left( x^3 \right)^2 \cdot y^2 = 4x^6y^2 .
$$
La règle découle des propriétés des exposants $(a \cdot b)^n = a^n \cdot b^n$ et $\left( a^m \right)^n = a^{m \cdot n}$. En développant le produit, on retrouve le même résultat car $\left( -2x^3y \right) \cdot \left( -2x^3y \right) = 4x^6y^2$ d’après la règle de multiplication des monômes. Avec un exposant impair, le coefficient garde son signe moins, donc $\left( -a^2 \right)^3 = -a^6$.
:::

:::teorema{#quoziente-di-monomi titolo="Quotient de monômes"}
Soit $B$ un monôme non nul dont toutes les variables ont des valeurs non nulles. Si chaque variable de $B$ apparaît aussi dans le monôme $A$ avec un exposant supérieur ou égal, le quotient $\dfrac{A}{B}$ est un monôme. Son coefficient est le quotient des coefficients, et l’exposant de chaque variable est la différence de ses exposants. Par exemple, pour $x \neq 0$ et $y \neq 0$,
$$
\frac{12x^5y^3}{4x^2y} = \frac{12}{4} \cdot x^{5 - 2} \cdot y^{3 - 1} = 3x^3y^2 .
$$
Une variable qui a le même exposant dans les deux monômes n’apparaît pas dans le quotient car $\dfrac{a^2}{a^2} = a^0 = 1$. Par exemple, $\dfrac{6a^2b}{2a^2} = 3b$ pour $a \neq 0$. La division est l’inverse de la multiplication, et en effet $3x^3y^2 \cdot 4x^2y = 12x^5y^3$. Lorsqu’une variable a un exposant supérieur dans le diviseur, comme dans $\dfrac{x^2}{x^5}$, le quotient est une expression rationnelle, qui est étudiée dans le chapitre sur la factorisation.
:::

:::esempio{titolo="Une expression contenant des monômes"}
Pour $x \neq 0$ et $y \neq 0$, nous simplifions l’expression $\dfrac{\left( 2x^2y \right)^3}{4x^4y} - 3x^2y^2$.
$$
\begin{aligned}
\frac{\left( 2x^2y \right)^3}{4x^4y} - 3x^2y^2 &= \frac{8x^6y^3}{4x^4y} - 3x^2y^2 \\[6pt]
&= 2x^2y^2 - 3x^2y^2 \\[6pt]
&= -x^2y^2 .
\end{aligned}
$$
Comme dans les expressions numériques, nous évaluons d’abord la puissance, puis nous diviseons, et nous soustrayez finalement. Les monômes $2x^2y^2$ et $3x^2y^2$ sont semblables. Leur différence est donc le monôme de coefficient $2 - 3 = -1$.
:::

## Polynômes

:::definizione{#polinomio titolo="Polynôme"}
Un **polynôme** est une somme de monômes appelés **termes** du polynôme. Le signe moins fait partie du coefficient. Ainsi, $2x^2 - 3x + 1$ est la somme des monômes $2x^2$, $-3x$ et $1$. Un polynôme à deux termes est appelé un binôme, un avec trois termes un trinôme, et un avec quatre termes un quadrinomial. Un monôme est aussi un polynôme, avec un seul terme.

Nous évaluons un polynôme de la même manière que toute expression algébrique. Pour $x = 2$, le trinôme $2x^2 - 3x + 1$ est égal à $2 \cdot 4 - 3 \cdot 2 + 1 = 8 - 6 + 1 = 3$.
:::

:::definizione{#riduzione-dei-termini-simili titolo="Regrouper les termes semblables"}
Un polynôme est **simplifié** lorsqu’il ne contient pas de termes semblables. Pour simplifier, nous ajoutons ensemble des termes comme « **combinant des termes semblables** » (opération). Par exemple,
$$
\begin{aligned}
4x^2 + 3x - x^2 + 5 - 7x &= \left( 4x^2 - x^2 \right) + (3x - 7x) + 5 \\[6pt]
&= 3x^2 - 4x + 5 .
\end{aligned}
$$
Avant la simplification, le polynôme a cinq termes, et ensuite il a trois. Les deux polynômes ont la même valeur pour chaque valeur de $x$, et le polynôme simplifié nécessite moins de calculs. En effet, pour $x = 1$, la première équivaut à $4 + 3 - 1 + 5 - 7 = 4$ et la seconde à $3 - 4 + 5 = 4$.
:::

:::definizione{#grado-di-un-polinomio titolo="Degré d’un polynôme"}
Le **degré** d’un polynôme simplifié est le plus haut degré parmi ses termes. Le degré dans une variable est l’exposant le plus élevé de cette variable. Pour $x^3y + 5x^2y^3 - 2y$, les termes ont des degrés $4$, $5$ et $1$, de sorte que le polynôme a un degré $5$. Son degré en $x$ vaut $3$ et son degré en $y$ vaut aussi $3$.

On détermine le degré après avoir regroupé les termes semblables. En $x^2 + 3x - x^2$, les termes $x^2$ et $-x^2$ sont opposés et leur somme est $0$, donc le polynôme simplifié est $3x$ et a un degré $1$.
:::

:::definizione{#polinomio-ordinato titolo="Polynômes en ordre décroissant et polynômes complets"}
Un polynôme dans une variable est **par ordre décroissant** de puissances si ses termes sont écrits du plus haut au plus bas degré. C’est **terminée** s’il contient toutes les puissances de la variable du degré du polynôme vers le bas jusqu’au degré $0$. Le terme de degré $0$, le nombre sans variables, est appelé le **terme constant**.

- Le polynôme $5x^3 - 2x^2 + x - 4$ est en ordre décroissant et est complet, avec un terme constant $-4$.
- Le polynôme $x^4 + 3x^2 - 1$ est en ordre décroissant mais est incomplet car il ne contient aucun terme en $x^3$ ou $x$.

Dans un polynôme en ordre décroissant, le premier terme donne le degré et le terme constant vient en dernier. Pour cette raison, les résultats des calculs polynomiaux sont généralement écrits par ordre décroissant.
:::

## Produits de polynômes

:::teorema{#somma-di-polinomi titolo="Somme et différence des polynômes"}
Pour ajouter deux polynômes, écrivez tous leurs termes l’un après l’autre et combinez les termes comme. Pour soustraire un polynôme, changez le signe de *chacune* de ses termes et ajoutez-le. En d’autres termes, un signe plus avant un polynôme laisse les signes de ses termes inchangés, et un signe moins inverse tous. Avec $A = 3x^2 - 2x + 1$ et $B = x^2 + 5x - 4$, nous avons
$$
\begin{aligned}
A + B &= 3x^2 - 2x + 1 + x^2 + 5x - 4 \\[6pt]
&= 4x^2 + 3x - 3 ,
\end{aligned}
$$
$$
\begin{aligned}
A - B &= 3x^2 - 2x + 1 - x^2 - 5x + 4 \\[6pt]
&= 2x^2 - 7x + 5 .
\end{aligned}
$$
Un signe moins avant une expression est équivalent à une multiplication par $-1$. Par conséquent, par la propriété distributive, le signe moins inverse le signe de chaque terme de l’expression.
:::

:::attenzione
Dans $10 - (x - 4)$, le signe moins change les signes des *deux* termes, $x$ et $-4$, donnant $10 - x + 4 = 14 - x$. Changer seulement le signe de $x$ donnerait $10 - x - 4 = 6 - x$, qui est une expression différente. En effet, pour $x = 2$, nous avons $10 - (2 - 4) = 10 + 2 = 12$, alors que $6 - 2 = 4$.
:::

:::teorema{#monomio-per-polinomio titolo="Produit d’un monôme par un polynôme"}
Pour multiplier un monôme par un polynôme, multipliez le monôme par le terme *chacune* du polynôme et ajoutez les produits qui en résultent. Cette règle est la **distributivité**. Par exemple,
$$
\begin{aligned}
3x \left( 2x^2 - x + 4 \right) &= 3x \cdot 2x^2 + 3x \cdot (-x) + 3x \cdot 4 \\[6pt]
&= 6x^3 - 3x^2 + 12x .
\end{aligned}
$$
Chaque produit est calculé en utilisant la règle de multiplication des monômes. La propriété distributive a également une interprétation géométrique car un rectangle avec des longueurs latérales $a$ et $b + c$ peut être divisé en deux rectangles, l’un avec des longueurs latérales $a$ et $b$ et l’autre avec des longueurs latérales $a$ et $c$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 6,0 6,3 0,3 0,0;4,0 4,3" etichette="1.7,1.35,ab;4.75,1.35,ac;1.9,-0.55,b;4.9,-0.55,c;-0.55,1.35,a" xmin=-1 xmax=7 ymin=-1 ymax=4 titolo="Le rectangle avec des longueurs latérales $a$ et $b + c$ se compose de deux rectangles avec des aires $ab$ et $ac$, donc $a(b + c) = ab + ac$. Avec $a = 3$, $b = 4$ et $c = 2$, nous avons $3 \cdot 6 = 12 + 6 = 18$"}

:::

:::teorema{#prodotto-di-polinomi titolo="Produit de polynômes"}
Pour multiplier deux polynômes, multipliez le terme *chacune* du premier par le terme *chacune* du second, puis ajoutez les produits et combinez des termes semblables. Par exemple,
$$
\begin{aligned}
(x + 2)(3x - 5) &= x \cdot 3x + x \cdot (-5) + 2 \cdot 3x + 2 \cdot (-5) \\[6pt]
&= 3x^2 - 5x + 6x - 10 \\[6pt]
&= 3x^2 + x - 10 .
\end{aligned}
$$
La règle découle de l’application de la propriété distributive deux fois parce que $(x + 2)(3x - 5) = x\,(3x - 5) + 2\,(3x - 5)$ et chacun des deux terme de la sommes est le produit d’un monôme et d’un polynôme. Multiplier deux binômes donne quatre produits, et multiplier un binôme par un trinôme donne six. Pour $x = 1$, le produit original est égal à $3 \cdot (-2) = -6$ et le résultat est égal à $3 + 1 - 10 = -6$.

Dans la figure, les quatre produits en $(x + 2)(x + 3)$ sont les aires de quatre rectangles.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,4 7,4" etichette="1.65,1.85,x²;5.15,1.85,3x;1.65,4.85,2x;5.3,4.85,6;1.9,-0.55,x;5.4,-0.55,3;-0.55,1.85,x;-0.55,4.85,2" xmin=-1 xmax=8 ymin=-1 ymax=7 titolo="Le rectangle avec des longueurs latérales $x + 3$ et $x + 2$ se compose de quatre parties, donc $(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6$"}

:::

:::osservazione{#grado-del-prodotto titolo="Degré du produit"}
Pour les polynômes dans une variable, le degré du produit est la somme des degrés des facteurs, car le terme le plus élevé du produit est le produit des deux termes le plus élevé du degré. Par exemple, $(x - 1)\left( x^2 + x + 1 \right)$ a un degré $1 + 2 = 3$, et en effet
$$
\begin{aligned}
(x - 1)\left( x^2 + x + 1 \right) &= x^3 + x^2 + x - x^2 - x - 1 \\[6pt]
&= x^3 - 1 .
\end{aligned}
$$
Dans ce produit, les termes $x^2$ et $-x^2$ sont opposés, tout comme $x$ et $-x$, de sorte que seuls $x^3$ et $-1$ restent.
:::

## Carré d’un binôme et produit d’une somme et d’une différence

:::definizione{#prodotti-notevoli titolo="Identités remarquables"}
Certains produits de polynômes se produisent si souvent qu’il existe une formule pour leur résultat. Ces produits sont appelés **produits spéciaux**. Les formules tiennent pour toutes les valeurs des variables, et les nombres, les monômes ou d’autres polynômes peuvent être substitués aux variables. Les formules nous permettent d’élargir un produit sans écrire les produits individuels des termes. Lire de droite à gauche, les mêmes formules nous permettent d’écrire un polynôme comme produit, comme nous le verrons dans le chapitre sur la factorisation.
:::

::::teorema{#quadrato-di-un-binomio titolo="Carré d’un binôme"}
Pour toutes les valeurs de $a$ et $b$, les identités suivantes sont retenues :
$$
(a + b)^2 = a^2 + 2ab + b^2 , \qquad (a - b)^2 = a^2 - 2ab + b^2 .
$$
En d’autres termes, le carré d’un binôme est la somme du carré du premier terme, **deux fois le produit** des deux termes, et le carré du second terme. Deux fois le produit a un signe moins lorsque les deux termes ont des signes opposés. Par exemple,
$$
(x + 3)^2 = x^2 + 6x + 9 , \qquad (2y - 5)^2 = 4y^2 - 20y + 25 ,
$$
où $6x = 2 \cdot x \cdot 3$ et $-20y = 2 \cdot 2y \cdot (-5)$. Dans la figure, le carré avec la longueur du côté $a + b$ est divisé en quatre parties.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,4 6,4 6,6 4,6" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,4 6,4" etichette="1.65,1.85,a²;4.75,1.85,ab;1.65,4.85,ab;4.75,4.85,b²;1.9,-0.55,a;4.9,-0.55,b;-0.55,1.85,a;-0.55,4.85,b" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="Le carré avec la longueur du côté $a + b$ se compose de carrés avec les aires $a^2$ et $b^2$ et deux rectangles avec la surface $ab$, donc $(a + b)^2 = a^2 + 2ab + b^2$. Avec $a = 4$ et $b = 2$, les quatre aires sont $16$, $8$, $8$ et $4$, et leur somme est $36 = 6^2$"}

Pour trouver la surface du carré avec la longueur du côté $a - b$, commencez par un carré de la longueur du côté $a$ et soustrayez deux rectangles avec les longueurs latérales $a$ et $b$. Le carré avec la longueur du côté $b$ a ensuite été soustrait deux fois, alors ajoutez-le une fois.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="0.2,1.4,(a−b)²;3.3,1.4,b(a−b);0.2,3.9,b(a−b);3.7,3.9,b²;1.1,-0.6,a−b;3.8,-0.6,b;-1.2,1.4,a−b;-0.6,3.9,b" xmin=-2 xmax=6 ymin=-1 ymax=6 titolo="Le carré avec la longueur du côté $a$ se compose du carré avec la longueur du côté $a - b$, deux rectangles avec les longueurs latérales $b$ et $a - b$, et le carré avec la longueur du côté $b$. Avec $a = 5$ et $b = 2$, leurs aires sont $9$, $6$, $6$, et $4$, et $9 = 25 - 2 \cdot 10 + 4$"}

:::dimostrazione
Le carré d’un binôme est le produit du binôme et lui-même, de sorte que la règle pour multiplier les polynômes s’applique :
$$
\begin{aligned}
(a + b)^2 &= (a + b)(a + b) \\[6pt]
&= a^2 + ab + ba + b^2 \\[6pt]
&= a^2 + 2ab + b^2 .
\end{aligned}
$$
Les termes $ab$ et $ba$ sont égaux par les biens commutatifs, leur somme est donc $2ab$. Pour $(a - b)^2$, répéter le calcul avec $-b$ au lieu de $b$. Les deux termes croisés deviennent $-ab$ et $-ba$, alors que le carré du second terme est toujours $(-b)^2 = b^2$. Cela donne $a^2 - 2ab + b^2$.
:::
::::

:::attenzione
Le carré d’une somme diffère de la somme des carrés. Avec $a = 1$ et $b = 2$, nous avons $(1 + 2)^2 = 3^2 = 9$, alors que $1^2 + 2^2 = 1 + 4 = 5$. La différence entre les deux résultats est $4$, qui est le double du produit, $2 \cdot 1 \cdot 2$.
:::

::::teorema{#somma-per-differenza titolo="Produit d’une somme et d’une différence"}
Pour toutes les valeurs de $a$ et $b$, l’identité suivante est conservée :
$$
(a + b)(a - b) = a^2 - b^2 .
$$
En d’autres termes, le produit de la somme de deux termes et leur différence est égal à **différence des carrés** des deux termes. Par exemple,
$$
(x + 4)(x - 4) = x^2 - 16 , \qquad (3a - 2b)(3a + 2b) = 9a^2 - 4b^2 .
$$
La même formule peut être utilisée pour calculer mentalement certains produits numériques. Par exemple, $21 \cdot 19 = (20 + 1)(20 - 1) = 400 - 1 = 399$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 3,3 3,5 0,5;7,0 14,0 14,3 7,3" linee="0,0 5,0 5,3 3,3 3,5 0,5 0,0;0,3 3,3;7,0 14,0 14,3 7,3 7,0;12,0 12,3" segmenti="3,5,5,5;5,5,5,3" etichette="2.3,1.3,I;1.2,3.85,II;3.75,3.85,b²;2.4,-0.6,a;-0.6,3.85,b;1.1,5.3,a − b;5.2,1.4,a − b;9.3,1.3,I;12.75,1.3,II;9.4,-0.6,a;12.9,-0.6,b;14.2,1.4,a − b" xmin=-1 xmax=16 ymin=-1 ymax=6 titolo="La figure à gauche est un carré de longueur du côté $a$ avec le carré de longueur du côté $b$, donc sa surface est $a^2 - b^2$. La partie II rotative et la placer à côté de la partie I donne un rectangle avec des longueurs latérales $a + b$ et $a - b$. Avec $a = 5$ et $b = 2$, nous avons $25 - 4 = 7 \cdot 3 = 21$"}

:::dimostrazione
Multiplier chaque terme du premier binôme par chaque terme du second :
$$
\begin{aligned}
(a + b)(a - b) &= a^2 - ab + ba - b^2 \\[6pt]
&= a^2 - b^2 .
\end{aligned}
$$
Les termes $-ab$ et $ba$ sont opposés, leur somme est donc $0$ et seuls les deux carrés restent.
:::
::::

## Carré d’un trinôme et cube d’un binôme

::::teorema{#quadrato-di-un-trinomio titolo="Carré d’un trinôme"}
Pour toutes les valeurs de $a$, $b$ et $c$, l’identité suivante est conservée :
$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
$$
En d’autres termes, le carré d’un trinôme est la somme des carrés des trois termes et le double du produit de chaque paire de termes. Il existe trois produits de ce type parce que trois termes forment trois paires : $a$ et $b$, $a$ et $c$, et $b$ et $c$. Le signe de chaque produit doublé est déterminé par la règle du signe. Par exemple,
$$
(x + y - 2)^2 = x^2 + y^2 + 4 + 2xy - 4x - 4y ,
$$
où $2 \cdot x \cdot (-2) = -4x$ et $2 \cdot y \cdot (-2) = -4y$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5;5,5 6,5 6,6 5,6" linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;5,0 5,6;0,3 6,3;0,5 6,5" etichette="1.2,1.3,a²;3.7,1.3,ab;5.15,1.3,ac;1.2,3.85,ab;3.7,3.85,b²;5.15,3.85,bc;1.2,5.35,ac;3.7,5.35,bc;5.2,5.35,c²;1.4,-0.6,a;3.9,-0.6,b;5.4,-0.6,c;-0.6,1.3,a;-0.6,3.85,b;-0.6,5.35,c" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="Le carré avec la longueur du côté $a + b + c$ se compose de trois carrés avec les aires $a^2$, $b^2$, et $c^2$ et six rectangles disposés en trois paires de rectangles congruents. Avec $a = 3$, $b = 2$ et $c = 1$, nous avons $9 + 4 + 1 + 12 + 6 + 4 = 36 = 6^2$"}

:::dimostrazione
Multiplier le trinôme par lui-même, en prenant chaque terme fois chaque terme :
$$
\begin{aligned}
(a + b + c)(a + b + c) &= a^2 + ab + ac \\[6pt]
&\quad + ba + b^2 + bc \\[6pt]
&\quad + ca + cb + c^2 \\[6pt]
&= a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
\end{aligned}
$$
Les neuf produits sont trois carrés et six termes croisés. Par la propriété commutative, les termes croisés sont égaux en paires, donc ils donnent les trois produits doublés $2ab$, $2ac$ et $2bc$.
:::
::::

::::teorema{#cubo-di-un-binomio titolo="Cube d’un binôme"}
Pour toutes les valeurs de $a$ et $b$, les identités suivantes sont retenues :
$$
\begin{aligned}
(a + b)^3 &= a^3 + 3a^2b + 3ab^2 + b^3 , \\[6pt]
(a - b)^3 &= a^3 - 3a^2b + 3ab^2 - b^3 .
\end{aligned}
$$
En d’autres termes, le cube d’un binôme est la somme de quatre termes : le cube du premier terme, trois fois le carré des premiers fois le second, trois fois les premiers fois le carré du second, et le cube du second terme. Par exemple,
$$
\begin{aligned}
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 \\[6pt]
&= x^3 + 6x^2 + 12x + 8 .
\end{aligned}
$$
La même formule donne $11^3 = (10 + 1)^3 = 1000 + 300 + 30 + 1 = 1331$.

:::dimostrazione
Le cube d’un binôme est son carré multiplié par le binôme une fois de plus. Par conséquent, nous utilisons la formule pour le carré d’un binôme et ensuite la règle pour multiplier les polynômes :
$$
\begin{aligned}
(a + b)^3 &= (a + b)^2 (a + b) \\[6pt]
&= \left( a^2 + 2ab + b^2 \right)(a + b) \\[6pt]
&= a^3 + a^2b + 2a^2b + 2ab^2 + ab^2 + b^3 \\[6pt]
&= a^3 + 3a^2b + 3ab^2 + b^3 .
\end{aligned}
$$
Pour $(a - b)^3$, nous remplaçons $-b$ par $b$. Les termes $3a^2b$ et $b^3$ changent de signe parce qu’ils contiennent $b$ à une puissance impair, tandis que $3ab^2$ reste positif parce que $(-b)^2 = b^2$.
:::
::::

:::attenzione
Le cube d’une somme diffère de la somme des cubes. Avec $a = 1$ et $b = 2$, nous avons $(1 + 2)^3 = 3^3 = 27$, alors que $1^3 + 2^3 = 1 + 8 = 9$. La différence $18$ est la somme des deux produits avec un facteur de trois parce que $3 \cdot 1^2 \cdot 2 + 3 \cdot 1 \cdot 2^2 = 6 + 12 = 18$.
:::

## Diviser un polynôme par un monôme

:::teorema{#divisione-polinomio-monomio titolo="Diviser un polynôme par un monôme"}
Soit $M$ un monôme non nul. Pour diviser un polynôme par $M$, diviser le terme *chacune* du polynôme par $M$ et ajouter les quotients. Le résultat est un polynôme lorsque chaque terme est divisible par $M$, c’est-à-dire lorsque chaque variable de $M$ apparaît dans chaque terme avec un exposant égal ou plus grand. Par exemple, pour $x \neq 0$,
$$
\begin{aligned}
\frac{6x^3 - 9x^2 + 3x}{3x} &= \frac{6x^3}{3x} - \frac{9x^2}{3x} + \frac{3x}{3x} \\[6pt]
&= 2x^2 - 3x + 1 .
\end{aligned}
$$
La division par $3x$ équivaut à la multiplication par $\dfrac{1}{3x}$, de sorte que la règle est la **distributivité** appliquée à la division. La même règle s’applique aux nombres. Par exemple, $\dfrac{12 + 18}{6} = \dfrac{12}{6} + \dfrac{18}{6} = 2 + 3 = 5$, et en effet $\dfrac{30}{6} = 5$.
:::

:::esempio{titolo="Division avec deux variables"}
Pour $a \neq 0$ et $b \neq 0$, nous divisons $8a^3b^2 - 12a^2b^3 + 4a^2b^2$ par $4a^2b$.
$$
\begin{aligned}
&\frac{8a^3b^2 - 12a^2b^3 + 4a^2b^2}{4a^2b} \\[6pt]
&= \frac{8a^3b^2}{4a^2b} - \frac{12a^2b^3}{4a^2b} + \frac{4a^2b^2}{4a^2b} \\[6pt]
&= 2ab - 3b^2 + b .
\end{aligned}
$$
Chaque quotient est calculé en utilisant la règle de division des monômes. Dans la première, par exemple, $\dfrac{8}{4} = 2$, $a^{3 - 2} = a$ et $b^{2 - 1} = b$. La multiplication est l’inverse de la division, donc le produit du quotient et le diviseur est le polynôme original, et en effet $4a^2b\,\left( 2ab - 3b^2 + b \right) = 8a^3b^2 - 12a^2b^3 + 4a^2b^2$.
:::

:::attenzione
Lorsqu’on divise par un monôme, diviser le terme *chacune* du polynôme. Avec $x = 2$, nous avons $\dfrac{6x^3 - 9x^2 + 3x}{3x} = \dfrac{48 - 36 + 6}{6} = \dfrac{18}{6} = 3$, et en effet $2x^2 - 3x + 1$ égale $8 - 6 + 1 = 3$. Si le premier terme est divisé, il donne $2x^2 - 9x^2 + 3x$, ce qui pour $x = 2$ équivaut à $8 - 36 + 6 = -22$.
:::
