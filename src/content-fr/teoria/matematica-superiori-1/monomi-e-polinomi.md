---
titolo: "Monômes et polynômes"
sommario: "Réduction des monômes et des polynômes, calcul du degré et opérations sur les polynômes. Utilisation du calcul littéral pour démontrer des identités et déterminer des mesures."
---

## Coefficient et partie littérale<span id="coefficient-et-partie-variable"></span>

:::definizione{#monomi titolo="Mono-messages"}
Dans l’algèbre, une lettre, comme $x$ ou $y$, représente un nombre qui n’a pas encore été choisi. Un **produit** est le résultat d’une multiplication, et les nombres multipliés sont appelés **Facteurs**. Une **puissance** est un produit de facteurs égaux. L’expression $x^2$ est libellée comme suit : « $x$ au carré » et signifie $x\cdot x$. Dans $x^2$, la lettre $x$ est la **base** et le nombre $2$ est l’**exposant**, c’est-à-dire le nombre de facteurs. Une lettre écrite sans exposant a un exposant, parce que $y=y^1$.

Un **monôme** est le produit d’un nombre et de puissances de lettres. Le nombre est appelé **coefficient** et est un nombre réel, c’est-à-dire n’importe quel nombre : un nombre entier, une fraction ou une décimale, positif, négatif ou égal à zéro. Les exposants des lettres sont des entiers non négatifs, c’est-à-dire, $0,1,2,3,\dots$ Le produit des puissances des lettres est appelé la **partie variable**.

Dans le $-3x^2y$ monôme :

- le coefficient est $-3$ ;
- la partie variable est $x^2y$ ;
- l’exposant de $x$ est deux et l’exposant de $y$ est un.

Le signe de multiplication entre le nombre et les lettres est laissé à l’écart, donc $-3x^2y$ signifie $(-3)\cdot x\cdot x\cdot y$. Substituer des nombres pour les lettres donne la valeur du monôme. Avec $x=2$ et $y=5$, la valeur est $(-3)\cdot2\cdot2\cdot5=-60$. La partie variable spécifie quels facteurs sont multipliés avant même que ces nombres ne soient connus.

Deux monômes sont **des termes similaires** s’ils ont la même partie variable, c’est-à-dire si chaque lettre a le même exposant dans les deux monômes. L’ordre dans lequel les lettres sont écrites n’a pas d’importance, car les facteurs de multiplication peuvent être échangés. Par exemple, $5yx^2$ et $-3x^2y$ sont des termes similaires parce que le produit $yx^2$ est égal à $x^2y$.

Le $x^2y$ monôme contient le facteur $x$ deux fois, tandis que $xy^2$ contient le facteur $y$ deux fois. Dans les deux cas, la somme des exposants, qui est appelée le degré total, est $2+1=3$. Les parties variables sont cependant différentes, de sorte que les deux monômes ne sont pas comme les termes.
:::

:::esempio{titolo="monômes et signes opposés"}
Le **opposé** d’un nombre est le nombre avec son signe changé. Le contraire de $12$ est $-12$. Deux monômes sont **opposé** s’ils ont la même partie variable et les mêmes coefficients opposés, comme $3x^2y$ et $-3x^2y$.

Poser $y=1$ transforme les deux monômes en $3x^2$ et $-3x^2$. Pour chaque valeur de $x$, la seconde est égale au contraire de la première.

La figure montre les deux monômes sur un plan à deux axes. L’axe horizontal donne la valeur de $x$, qui est appelée **abscisse**. L’axe vertical donne la valeur du monomerial, qui est appelé l’**ordonnée**. Chaque courbe est constituée des points dont la coordonnée horizontale est une valeur de $x$ et dont la coordination verticale est la valeur correspondante du monôme. Les deux points marqués ont la coordonnées horizontale $2$. Le point de la première courbe a la coordonnées verticale $3\cdot2^2=12$ et le point de la seconde a la coordonnées verticale $-3\cdot2^2=-12$. Les deux points sont également loin de l’axe horizontal et se trouvent de côté opposé.

::grafico{f="3*x^2;-3*x^2" xmin=-2.4 xmax=2.4 ymin=-14 ymax=14 punti="2,12;2,-12" legenda="y=3x^2;y=-3x^2" titolo="Les monômes opposés donnent des coordonnées verticales opposées"}
:::

:::osservazione{titolo="Constantes et monôme nul"}
Une **constante** est un nombre écrit sans lettres, comme $-7$. Une constante non nulle est une constante mono-matérielle. Sa partie variable est $1$, parce que $-7=-7\cdot1$. Son degré est zéro, car il n’y a pas de lettres.

Si le coefficient est zéro, le monôme est nul, quel que soit le nombre attribué aux lettres, car un produit dont le facteur est nul est zéro. Ainsi, $0x^4$, $0y^2$ et $0$ tous indiquent le même monôme, qui est appelé le **0 monôme**. Dans ce chapitre, on n’attribue aucun degré au monôme nul.

Un **quotient** est le résultat d’une division et est écrit en fraction. Le quotient $\dfrac{x}{3}$ est le produit $\dfrac13\cdot x$, donc il est mono-mial avec le coefficient $\dfrac13$.

Dans le quotient $\dfrac{3}{x}$, la lettre est dans le dénominateur, c’est-à-dire sous la barre de fraction. La division par zéro n’est pas définie, de sorte que l’expression n’a une valeur que pour $x\ne0$ (le symbole $\ne$ est « pas égal à »). Écrite comme un produit, l’expression devient $3x^{-1}$, où $x^{-1}$ signifie $\dfrac1x$. L’exposant $-1$ est négatif, alors que les exposants d’un monôme sont des entiers non négatifs. C’est pourquoi $\dfrac3x$ n’est pas un monôme.
:::

## Forme réduite et degré<span id="forme-et-degré-simplifiés"></span>

:::definizione{#grado titolo="Polynômes et leur degré"}
Un **polynôme** est une somme d’un nombre fini de monômes, qui sont appelés son **termes**. Par exemple, $3x^2+2x-1$ est la somme des trois termes $3x^2$, $2x$ et $-1$. Un polynôme avec deux termes, comme $x+3$, est appelé **binôme**. Un avec trois termes est appelé un **trinôme**.

Un polynôme est en **forme simplifiée** lorsqu’il contient un seul terme pour chaque partie variable. La forme simplifiée est obtenue en ajoutant les coefficients de termes similaires et en omettant les termes avec des coefficients zéro. Dans $5x+2x^2-3x$ les termes $5x$ et $-3x$ sont similaires et $5-3=2$, donc la forme simplifiée est $2x^2+2x$.

Le **terme constant** est le terme sans lettres, c’est-à-dire celui avec la partie variable $1$. Dans $3x^2+2x-1$ le terme constant est $-1$. Lorsque le terme sans lettres est absent, comme dans $2x^2+2x$, le terme constant est zéro.

Le **Diplôme total** d’un monôme non nul est la somme des exposants de ses variables. Son **diplôme dans une lettre donnée** est l’exposant de cette lettre, et il est zéro si la lettre est absente. Le $x^2y$ monôme a le degré total $2+1=3$, le degré deux en $x$ et le degré un en $y$.

Pour un polynôme non nul, les degrés sont lus à partir des termes laissés après simplification. Le degré total du polynôme est le plus grand des degrés totaux de ses termes. Le diplôme d’une lettre donnée est le plus grand exposant de cette lettre. Si tous les coefficients de la forme simplifiée sont nuls, le polynôme est le **0 polynôme** et, comme pour le monôme zéro, aucun degré ne lui est attribué.

Dans un polynôme dans la seule lettre $x$, les termes sont nommés d’après leur degré. Le terme avec $x$ est le terme **linéaire** (premier degré), celui avec $x^2$ est le terme **quadratique** (deuxième degré) et celui avec $x^3$ est le terme **cubique** (troisième degré).

Certains polynômes contiennent, en plus de $x$, un **paramètre**, c’est-à-dire une lettre comme $k$ qui représente un nombre fixe non encore choisi. Déterminer le degré « en fonction des variations du paramètre $k$ » signifie trouver le degré pour chaque valeur de $k$. Par exemple, $(k-1)x^2+3x$ a le degré deux pour $k\ne1$ et le degré un pour $k=1$, parce que pour $k=1$, le coefficient $k-1$ est nul.
:::

:::esempio{titolo="Exposants maximaux de chaque variable"}
La notation $P(x,y)$ est lue « $P$ de $x$ et $y$ » et est le nom d’un polynôme dans les lettres $x$ et $y$. Envisagez

$$
\begin{aligned}
P(x,y)&=2x^2y+5x^4-x^2y-5x^4+4\\[6pt]
      &=x^2y+4.
\end{aligned}
$$

Dans cette étape, les termes similaires sont ajoutés. Cela donne $2x^2y-x^2y=(2-1)x^2y=x^2y$ et $5x^4-5x^4=0$. Le terme en $x^4$ a le coefficient zéro sous la forme simplifiée, de sorte que son exposant $4$ ne saisisse pas le calcul des degrés.

Le degré total est de trois, des exposants $2$ et $1$ de $x^2y$. Le diplôme en $x$ est deux et le diplôme en $y$ est un. Dans cet exemple, la somme $2+1$ des degrés dans les lettres individuelles est égale au degré total, car les deux plus grands exposants se produisent dans le même monôme.

Dans le polynomial $x^3+y^4$, les plus grands exposants, trois pour $x$ et quatre pour $y$, se produisent en termes différents. Le premier terme est de degré total trois et le second de degré total quatre. Le degré total du polynôme est donc de quatre, tandis que la somme des degrés dans les deux lettres est de $3+4=7$.
:::

:::esempio{titolo="Annulation du terme principal"}
La notation $P(x)$ est lue « $P$ de $x$ » et est le nom d’un polynôme dans la lettre $x$. La notation $P(1)$ indique la valeur obtenue en remplaçant $1$ par $x$. Dans un polynôme en une seule lettre, le **terme avancé** est le terme le plus élevé.

Soit $P(x)=4x^3-2x+1$ et $Q(x)=-4x^3+x+6$. Les termes principaux sont $4x^3$ et $-4x^3$, qui sont opposés. La somme est calculée à la fois d’un degré à l’autre :

- le coefficient de $x^3$ est de $4-4=0$ ;
- le coefficient de $x$ est de $-2+1=-1$ ;
- le terme constant est $1+6=7$.

Cela donne $P(x)+Q(x)=-x+7$, de degré un, tandis que les deux polynômes originaux ont degré trois.

Le graphique montre les trois coordonnées verticales à $x=1$. Ici $P(1)=4-2+1=3$ et $Q(1)=-4+1+6=3$, alors que la somme est égale à $-1+7=6$. Le graphique d’un polynôme de premier degré est une droite. La somme est représentée par une droite parce que les termes cubiques annulent pour chaque valeur de $x$.

::grafico{f="4*x^3-2*x+1;-4*x^3+x+6;7-x" xmin=-1.45 xmax=1.45 ymin=-8 ymax=16 punti="1,3;1,6" legenda="P(x);Q(x);P(x)+Q(x)" titolo="La somme des deux polynômes cubiques est une droite droite"}
:::

:::osservazione{titolo="Quand une somme conserve le plus grand degré"}
Considérer deux polynômes non nuls en une seule lettre, qui est également appelée la **variable**. Si leur somme est non nulle, le degré de la somme est inférieur ou égal à la plus grande des deux degrés. La raison en est que la somme ne contient que des puissances déjà présents dans les deux polynômes.

Si les deux degrés diffèrent, le degré de la somme est égal à la plus grande des deux. Le terme de tête du polynôme de haut degré n’a pas de terme semblable dans l’autre polynôme, donc son coefficient est inchangé dans la somme. Par exemple, $(4x^3-2x+1)+(x^2+5)=4x^3+x^2-2x+6$ a un degré trois.
:::

## Sommes, différences et contraires

::::teorema{#somme titolo="Ajouter des termes similaires"}
Deux termes similaires sont ajoutés en ajoutant leurs coefficients et en laissant la partie variable inchangée. Par exemple, $4x^2y+3x^2y=(4+3)x^2y=7x^2y$.

Si $L$ est une partie variable et $a,b$ est deux coefficients, la somme de $aL$ et $bL$ est $(a+b)L$. Lorsque des polynômes sont ajoutés, cette règle combine tous les monômes avec la même partie variable en un seul terme.

:::dimostrazione
Les **additifs** sont les nombres ajoutés. Par le **biens de distribution**, multiplier une somme par un nombre est le même que multiplier chaque addend par ce nombre, puis ajouter les résultats. Par exemple, $(4+3)\cdot5=4\cdot5+3\cdot5=35$.

Appliqué à la somme $a+b$ et au facteur $L$, le bien distributif donne $(a+b)L=aL+bL$. La lecture de l’égalité de droite à gauche tourne $aL+bL$ en $(a+b)L$. Cette opération est appelée **sortie** le facteur commun $L$, c’est-à-dire le facteur présent dans les deux termes. Par exemple, $4x^2y-7x^2y=(4-7)x^2y=-3x^2y$.

Avec différentes parties variables, comme dans $4x^2y-7xy^2$, les coefficients $4$ et $-7$ multiplient différents facteurs. Les deux coefficients ne sont donc pas ajoutés et l’expression est déjà simplifiée.
:::
::::

:::esempio{titolo="Soustraire un polynôme entier"}
Soustraire un polynôme est le même que d’ajouter son contraire. Le contraire d’un polynôme est obtenu en multipliant chacun de ses termes par $-1$, c’est-à-dire en changeant le signe de chaque terme. Le contraire de $Q(x)=x^2-4x+5$ est $-x^2+4x-5$. Le terme $-4x$ devient donc $+4x$.

$$
\begin{aligned}
(3x^2+2x-1)-(x^2-4x+5)
&=3x^2+2x-1-x^2+4x-5\\[6pt]
&=(3-1)x^2+(2+4)x+(-1-5)\\[6pt]
&=2x^2+6x-6.
\end{aligned}
$$

Le tableau énumère les coefficients un à la fois, et la troisième ligne contient la somme des deux premières. Par exemple, le terme constant est $-1-5=-6$.

| Polynôme | Coefficient de $x^2$ | Coefficient de $x$ | Terme constant |
| --- | --- | --- | --- |
| $3x^2+2x-1$ | $3$ | $2$ | $-1$ |
| $-(x^2-4x+5)$ | $-1$ | $4$ | $-5$ |
| Différence | $2$ | $6$ | $-6$ |

Pour vérifier le calcul intégral, $Q$ est ajouté à la différence, ce qui rend les coefficients $2+1=3$, $6-4=2$ et $-6+5=-1$ de $3x^2+2x-1$.
:::

:::esempio{titolo="Une différence dans une autre différence"}
Considérer $P-(Q-R)$, où $P=x^2+2x-3$, $Q=3x^2-x+1$ et $R=2x^2-x-4$. Pour soustraire $Q-R$, son contraire est ajouté, c’est-à-dire que la différence entière est multipliée par $-1$, tant $Q$ que $-R$. Cela donne $-Q+R$, donc

$$
\begin{aligned}
P-(Q-R)&=P-Q+R\\[6pt]
&=(1-3+2)x^2+(2+1-1)x+(-3-1-4)\\[6pt]
&=2x-8.
\end{aligned}
$$

Le terme $-R$ à l’intérieur de la différence devient $+R$ lorsque l’inverse est pris. Les termes quadratiques annulent, parce que $1-3+2=0$, et le degré tombe à un. Le terme constant est vérifié avec un calcul séparé, en remplaçant zéro par chaque $x$. De $P$, $Q$ et $R$ il ne reste que les termes constants $-3$, $1$ et $-4$. Cela donne $-3-(1-(-4))=-3-5=-8$.
:::

## Produits et propriété distributive

::::teorema{#prodotti titolo="Produits de monômes et polynômes"}
Les produits sont calculés selon trois règles.

- **Les temps monômes sont monômes.** Les coefficients sont multipliés et, pour chaque lettre, les exposants des facteurs sont ajoutés.
- **Les temps monômes sont polynômes.** Le monôme multiplie chaque terme de la somme. Par exemple, $2x(x+3)=2x\cdot x+2x\cdot3=2x^2+6x$.
- **Temps polynomiaux polynomiaux.** Chaque terme du premier facteur multiplie chaque terme du second.

L’exécution d’un produit et l’écriture du résultat comme une somme de monômes est appelée **développement** le produit.

:::dimostrazione
Avec deux monômes, les facteurs numériques et les puissances de la même lettre sont regroupés. Le résultat ne change pas, car les facteurs d’un produit peuvent être échangés. Par exemple,

$$
(3x^2y)(-2xy^3)=(3\cdot(-2))(x^2\cdot x)(y\cdot y^3)=-6x^3y^4.
$$

Le produit $x^2\cdot x$ est $(x\cdot x)\cdot x$ et contient trois facteurs $x$, donc il est égal à $x^3$. C’est pourquoi les exposants sont ajoutés.

Pour deux binomiaux, la propriété distributive est appliquée d’abord aux termes du premier facteur, puis une fois à chacun des produits obtenus. Avec quatre symboles $A,B,C,D$, qui représentent quatre monômes, le calcul est

$$
\begin{aligned}
(A+B)(C+D)&=A(C+D)+B(C+D)\\[6pt]
          &=AC+AD+BC+BD.
\end{aligned}
$$

Dans la première rangée, la somme $C+D$ est traitée comme un seul facteur.
:::
::::

:::esempio{titolo="Un rectangle divisé en quatre zones"}
La surface d’un rectangle est le produit des longueurs de deux côtés adjacents. Au lieu de $x>0$ (le symbole $>$ est « plus grand que »), envisager un rectangle avec des longueurs latérales $x+3$ et $x+2$. Le côté horizontal est divisé en segments $x$ et $3$, le côté vertical en segments $x$ et $2$. Le rectangle est ainsi divisé en quatre régions représentées dans la figure, qui ont des zones :

- $x\cdot x=x^2$;
- $3\cdot x=3x$;
- $x\cdot2=2x$;
- $3\cdot2=6$.

Le nombre $6$ est le produit des deux longueurs constantes. Les deux zones du premier degré, $3x$ et $2x$, se ajoutent à $5x$ parce qu’elles sont comme des termes.

::struttura{poligoni="0,0 2,0 2,2 0,2;2,0 5,0 5,2 2,2;0,2 2,2 2,4 0,4;2,2 5,2 5,4 2,4" riferimento=0 etichette="1,-0.4,x;3.5,-0.4,3;-0.38,1,x;-0.38,3,2;1,1,x^2;3.5,1,3x;1,3,2x;3.5,3,6" titolo="Chacune des quatre régions correspond à un produit"}
$$
(x+3)(x+2)=x^2+3x+2x+6=x^2+5x+6.
$$

La figure nécessite des longueurs latérales positives. L’égalité des deux expressions découle de la propriété distributive, sans utiliser le chiffre, et détient pour chaque nombre réel $x$.
:::

::::teorema{titolo="Degré d’un produit dans une variable"}
Le degré de produit de deux polynômes non nuls dans une variable est la somme des degrés des deux facteurs. Un polynôme de degré deux multiplié par un polynôme de degré un donne un polynôme de degré $2+1=3$. Avec des lettres, si les deux polynômes ont des degrés $m$ et $n$, le produit a un degré $m+n$.

:::dimostrazione
Dans le produit chaque terme du premier polynôme multiplie chaque terme du second, et les exposants sont ajoutés. Pour obtenir l’exposant $m+n$, il faut choisir le terme de l’exposant le plus élevé dans chaque facteur, c’est-à-dire le terme principal. Si l’un ou l’autre des exposants est plus petit, leur somme est plus petite que $m+n$. Aucun autre produit n’est donc une expression similaire du produit des deux termes principaux.

Les coefficients des deux termes principaux sont non nuls, leur produit n’est donc pas nul. Le terme de degré $m+n$ reste donc dans la forme simplifiée. Par exemple, dans $(2x^2-1)(-3x+4)$, les termes principaux sont $2x^2$ et $-3x$. Le coefficient de $x^3$ est $2\cdot(-3)=-6$, donc le produit a degré 3.
:::
::::

## Division et valeurs exclues

::::teorema{#quozienti titolo="Simplifier un quotient de monômes"}
Le quotient de deux monômes est écrit en fraction, le premier monôme dans le numérateur (au-dessus de la barre de fraction) et le second dans le dénominateur (au-dessous). Pour simplifier, les coefficients sont divisés et, pour chaque lettre présente au-dessus et au-dessous, l’exposant dans le dénominateur est soustrait de l’exposant dans le numérateur. Par exemple, pour $x\ne0$,

$$
\frac{10x^5}{2x^2}=\frac{10}{2}\cdot x^{5-2}=5x^3.
$$

Le quotient n’a une valeur que si le dénominateur est différent de zéro. Il y a deux exigences, qui sont appelées les **restrictions** (ou conditions d’existence) du quotient :

- le coefficient du dénominateur est non nul ;
- Chaque lettre avec un exposant positif dans le dénominateur prend une valeur non nulle.

Si un exposant résultant est négatif, un facteur variable reste dans le dénominateur. Par exemple, pour $x\ne0$, dans $\dfrac{x^2}{x^5}$, la soustraction donne $2-5=-3$ et le résultat est $\dfrac1{x^3}$.

:::dimostrazione
Les coefficients sont séparés des facteurs variables. Chaque lettre non nul est simplifiée comme dans une fraction numérique, c’est-à-dire en divisant le numérateur et le dénominateur par le même facteur. Pour $x\ne0$,

$$
\frac{x^5}{x^2}=\frac{x\cdot x\cdot x\cdot x\cdot x}{x\cdot x}=x\cdot x\cdot x=x^3.
$$

Les deux facteurs $x$ du dénominateur annulent avec deux des cinq facteurs du numérateur, et $5-2=3$ d’entre eux restent.

Avec n’importe quel deux exposants $a$ et $b$, l’argument est le même. Soit $x\ne0$ et laissez $a\ge b$, c’est-à-dire $a$ plus ou plus de $b$. L’égalité $x^a=x^b x^{a-b}$ tient, parce que dans un produit les exposants sont ajoutés et $b+(a-b)=a$. La division des expressions sur les deux côtés du signe $=$ par $x^b$ donne $\dfrac{x^a}{x^b}=x^{a-b}$. Si $a<b$, $x^b$ est écrit sous la forme de $x^a x^{b-a}$. Annuler le facteur $x^a$ laisse $\dfrac{x^a}{x^b}=\dfrac1{x^{b-a}}$.
:::
::::

:::esempio{titolo="Une valeur exclue après annulation"}
Le quotient $\dfrac{12x^2}{3x}$ a la lettre $x$ dans le dénominateur, donc la restriction est $x\ne0$. Simplifier pour $x\ne0$ donne

$$
\frac{12x^2}{3x}=\frac{12}{3}\cdot\frac{x^2}{x}=4x.
$$

L’expression $4x$ est nul pour $x=0$. Le quotient original, cependant, a le dénominateur $3\cdot0=0$ pour $x=0$ et n’a donc aucune valeur. Le graphique du quotient est la droite $y=4x$ sans l’origine, c’est-à-dire le point où les deux axes se rencontrent. Dans la figure, l’origine est dessinée comme un point ouvert et le point rempli a une coordonnée horizontale $1$ et une coordonnée verticale $4$. La simplification permet de calculer les valeurs du quotient pour chaque $x$ autorisé et conserve la restriction $x\ne0$.

::grafico{f="4*x" xmin=-2.2 xmax=2.2 ymin=-8 ymax=8 punti="0,0,vuoto;1,4" legenda="y=4x,\ x\ne0" titolo="L’origine reste exclue après simplification"}
:::

:::osservazione{titolo="Les restrictions découlent du dénominateur"}
Dans la fraction $\dfrac{18x^2y^3}{6y^2}$ seulement $y$ se trouve dans le dénominateur, de sorte que la seule restriction est $y\ne0$. La valeur $x=0$ est permise car $x$ n’est présent que dans le numérateur. Le quotient est $\dfrac{18}{6}\,x^2y^{3-2}=3x^2y$ et est zéro pour $x=0$.

Dans le quotient $\dfrac{18x^2y}{6y^2}$, par contre, l’exposant de $y$ devient $1-2=-1$, donc un facteur $y$ reste dans le dénominateur. Cela donne $\dfrac{3x^2}{y}$, avec la même restriction $y\ne0$.

Dans les deux cas, le résultat est vérifié en le multipliant par le dénominateur original. Pour les valeurs autorisées, le produit récupère le numérateur. Dans le premier cas, par exemple, $3x^2y\cdot6y^2=18x^2y^3$.

La restriction sur $y$ est établie avant de simplifier. La raison en est que la simplification divise le numérateur et le dénominateur par une puissance de $y$, et la division n’est définie que pour un nombre non nul.
:::

## Puissances et signes

:::teorema{#potenze-di-monomi titolo="Une puissance d’un mono-"}
Une puissance d’un monôme est le produit de plusieurs facteurs égaux à ce monôme. Par exemple,

$$
(2x^3y)^2=(2x^3y)(2x^3y)=(2\cdot2)(x^3\cdot x^3)(y\cdot y)=4x^6y^2.
$$

Le coefficient $2$ est au carré et chaque exposant est multiplié par deux.

Avec des lettres, la règle est la suivante. Soit $k$ un entier positif et que $ax^my^n$ soit un monôme avec le coefficient $a$ et les exposants $m$ et $n$. Dans $(ax^my^n)^k$ :

- le coefficient devient $a^k$ ;
- l’exposant de $x$ devient $mk$, car dans le produit de $k$ des facteurs égaux $k$ copies de $m$ sont ajoutés ;
- De même, l’exposant de $y$ devient $nk$.

Un coefficient négatif élevé à un exposant pair donne un nombre positif. Élevé à une puissance impaire, il donne un nombre négatif. Dans le carré de $-2x$, le coefficient est $(-2)\cdot(-2)=4$ et l’exposant de $x$ est deux, donc $(-2x)^2=4x^2$. Dans le cube, le coefficient est $(-2)\cdot(-2)\cdot(-2)=-8$ et l’exposant est trois, donc $(-2x)^3=-8x^3$.

Si le coefficient est une fraction, le numérateur et le dénominateur sont tous deux portés à la puissance. Par exemple, $\left(-\dfrac23x\right)^3=-\dfrac{8}{27}x^3$, parce que $2^3=8$ et $3^3=27$.

Le graphique montre $4x^2$ et $-8x^3$. À $x=1$, les coordonnées verticales sont $4$ et $-8$. A $x=-1$ le cube est égal à $-8\cdot(-1)^3=-8\cdot(-1)=8$, car le facteur $x^3$ est également négatif.

::grafico{f="4*x^2;-8*x^3" xmin=-1.3 xmax=1.3 ymin=-14 ymax=14 punti="1,4;1,-8;-1,8" legenda="y=(-2x)^2;y=(-2x)^3" titolo="Carré et cube d’un même monôme"}
:::

## Valeurs numériques

:::esempio{#valore titolo="Substituer une valeur à chaque terme"}
La **valeur** d’un polynôme à un nombre donné est calculé en remplaçant ce nombre par la lettre à chaque terme. La valeur d’un terme unique est également appelée **Contribution** de ce terme. Pour $P(x)=2x^2-3x+4$, le terme quadratique $2x^2$, le terme linéaire $-3x$ et le terme constant $4$ sont calculés séparément.

Lorsque $x=-2$ :

- la contribution quadratique est $2\cdot(-2)^2=2\cdot4=8$ ;
- la contribution linéaire est $(-3)\cdot(-2)=6$ ;
- le terme constant est $4$.

La valeur finale est

$$
P(-2)=2(-2)^2-3(-2)+4=8+6+4=18.
$$

Pour $x=2$, la contribution quadratique est toujours $8$, parce que $2^2=(-2)^2=4$. La contribution linéaire est $(-3)\cdot2=-6$. Ainsi, $P(2)=8-6+4=6$.

Les deux valeurs $18$ et $6$ diffèrent par $12$. La différence dépend uniquement du terme linéaire, tandis que les deux autres termes ont la même valeur. Dans le graphique, les points $A$ et $B$ ont des coordonnées horizontales $-2$ et $2$, à la même distance de l’origine, et les coordonnées verticales $18$ et $6$.

::grafico{f="2*x^2-3*x+4" xmin=-2.8 xmax=3 ymin=-1 ymax=22 punti="-2,18,pieno,A;2,6,pieno,B;0,4" legenda="y=P(x)" titolo="Le même polynôme aux coordonnées horizontales $-2$ et $2$"}
:::

:::osservazione{titolo="L’évaluation à zéro donne le terme constant"}
Pour une variable, la valeur $P(0)$ est le terme constant. La raison est que chaque terme de degré positif contient un facteur $x$ et est nul pour $x=0$.

Si le polynôme est écrit comme produit, la même substitution donne le terme constant sans étendre le produit entier. Par exemple, $Q(x)=(x-3)(x+5)+2$ donne $Q(0)=(-3)\cdot5+2=-15+2=-13$.

Lorsqu’il y a plusieurs lettres, chaque valeur est remplacée par la lettre correspondante. Dans la notation $R(-1,2)$, le premier nombre est la valeur de $x$ et le second la valeur de $y$, dans l’ordre dans lequel les lettres apparaissent dans $R(x,y)$. Pour $R(x,y)=3x^2y-2xy^2$, en utilisant $x=-1$ et $y=2$, les deux contributions sont

$$
3x^2y=3\cdot(-1)^2\cdot2=6,\qquad -2xy^2=-2\cdot(-1)\cdot2^2=8.
$$

Par conséquent, $R(-1,2)=6+8=14$. L’échange des deux valeurs donne un calcul différent, $R(2,-1)=3\cdot4\cdot(-1)-2\cdot2\cdot1=-12-4=-16$.
:::

:::osservazione{titolo="L’évaluation à un ajoute les coefficients"}
Dans une variable, chaque puissance de $x$ est égale à une à $x=1$, car un produit de facteurs égal à une est un. Chaque terme est alors égal à son coefficient. $P(1)$ est donc la somme des coefficients sous forme simplifiée.

Pour $P(x)=x(x-2)(x+4)$, la substitution dans le produit donne $1\cdot(1-2)\cdot(1+4)=1\cdot(-1)\cdot5=-5$. L’expansion est $x(x^2+2x-8)=x^3+2x^2-8x$ et la somme de ses coefficients est $1+2-8=-5$, en accord avec la valeur trouvée.
:::

## Modélisation d’aires et de périmètres<span id="modèles-de-zone-et-de-périmètre"></span>

Un modèle est une expression avec des lettres qui donne une mesure, par exemple une aire, pour chaque valeur de $x$.

:::esempio{#modelli titolo="Mesures à partir d’une somme de régions"}
Le **périmètre** d’un rectangle est la somme des longueurs de ses quatre côtés. L’**aire** est le produit de la base et de la hauteur.

Un rectangle a la base $3x+2$ et la hauteur $x$, avec $x>0$. La division de la base en segments de longueurs $3x$ et $2$ donne deux régions de même hauteur $x$. Les zones partielles sont $3x\cdot x=3x^2$ et $2\cdot x=2x$. La figure est tracée avec $x=2$. La base mesure alors $8$ et les deux régions ont des zones $3\cdot2^2=12$ et $2\cdot2=4$.

::struttura{poligoni="0,0 6,0 6,2 0,2;6,0 8,0 8,2 6,2" riferimento=0 etichette="3,-0.4,3x;7,-0.4,2;-0.45,1,x" titolo="Deux régions de hauteur égale dans le rectangle"}

$$
\begin{aligned}
A&=x(3x+2)=3x^2+2x,\\[6pt]
P&=2((3x+2)+x)=8x+4.
\end{aligned}
$$

Dans le périmètre $P$, la base et la hauteur apparaissent deux fois, car les côtés opposés du rectangle sont égaux. Leur somme est $(3x+2)+x=4x+2$ et $2(4x+2)=8x+4$.

Le périmètre est calculé le long des quatre bords extérieurs. La droite qui divise les deux régions sert à calculer l’aire et ne fait pas partie du périmètre. Si les longueurs sont exprimées en centimètres, le périmètre est en centimètres et l’aire est en centimètres carrés, parce qu’il est le produit de deux longueurs.
:::

:::esempio{titolo="Une différence de zones avec une hauteur commune"}
Deux pièces rectangulaires de carte ont la même hauteur $2x$ et les bases $x+4$ et $x+1$, avec $x>0$. Les deux rectangles sont placés l’un sur le dessus de l’autre, alignés sur le bord gauche. Une bande du rectangle plus large, de base $(x+4)-(x+1)=x+4-x-1=3$ et de hauteur $2x$, reste à découvert. L’aire supplémentaire est donc $3\cdot2x=6x$.

Le même résultat est obtenu en élargissant les deux zones et en soustrayant le second du premier :

$$
\begin{aligned}
2x(x+4)&=2x^2+8x,\\[6pt]
2x(x+1)&=2x^2+2x,\\[6pt]
(2x^2+8x)-(2x^2+2x)&=6x.
\end{aligned}
$$

Les termes quadratiques s’annulent parce qu’ils décrivent des régions égales. Le terme $2x^2$ est l’aire de la région de base $x$ et de la hauteur $2x$, qui est présente dans les deux pièces de carte.

::struttura{linee="0,0 6,0 6,4 0,4 0,0;0,0 3,0 3,4 0,4 0,0" poligoni="3,0 6,0 6,4 3,4" riferimento=0 etichette="1.5,-0.45,x+1;4.5,-0.45,3;-0.55,2,2x" titolo="La différence de surface est la bande de base $3$"}
:::

:::osservazione{titolo="Effet d’un facteur d’échelle"}
Un **facteur d’échelle** est un nombre $k>0$ par lequel toutes les longueurs d’un chiffre sont multipliées. Si la base $b$ et la hauteur $h$ d’un rectangle sont multipliées par $k$, les mesures changent comme suit :

- le périmètre $P=2(b+h)$ devient $2(kb+kh)=k\cdot2(b+h)=kP$, car chaque côté de la somme reçoit le facteur $k$ ;
- l’aire $A=bh$ devient $(kb)(kh)=k^2bh=k^2A$, car les deux facteurs du produit reçoivent $k$.

Par exemple, doubler les côtés d’un rectangle avec l’aire $12$ donne une aire de $2^2\cdot12=4\cdot12=48$.
:::

## Identités et contre-exemples

:::definizione{#identita titolo="Identités polynomiales"}
Dans une égalité, l’expression à gauche du signe $=$ s’appelle **côté gauche** (ou côté gauche) et celle à droite s’appelle **côté droit** (ou côté droit). L’**ensemble de définition** est l’ensemble de valeurs permises pour les lettres. Pour les polynômes, le domaine est constitué de tous les nombres réels.

Une égalité est une **identité** s’il est vrai pour chaque valeur des lettres dans le domaine donné. Par exemple, $2(x+3)=2x+6$ est une identité.

Une identité entre les polynômes est prouvée en mettant les deux expressions sous la même forme simplifiée. Dans l’exemple, l’extension du côté gauche donne $2\cdot x+2\cdot3=2x+6$, qui est le côté droit.

Pour montrer qu’une égalité n’est pas une identité, une valeur unique autorisée à laquelle les deux parties diffèrent suffit. Une telle valeur est un **contre-exemple**. L’égalité $2(x+3)=2x+3$ n’est pas une identité, car pour $x=0$, le côté gauche est égal à $6$ et le côté droit est égal à $3$.
:::

:::attenzione
Les expressions $x^2$ et $x$ ont la même valeur à $x=0$ et à $x=1$. À $x=2$, leurs valeurs sont respectivement $4$ et $2$. La valeur $x=2$ est un contre-exemple, donc $x^2=x$ n’est pas une identité. L’accord à deux points à lui seul ne suffit pas pour conclure autrement.

Dans le graphique, les deux courbes se rencontrent aux points avec les coordonnées horizontales $0$ et $1$ et ont des coordonnées verticales différentes à la coordonnées horizontale $2$.

::grafico{f="x^2;x" xmin=-0.7 xmax=2.45 ymin=-1 ymax=5 punti="0,0;1,1;2,2;2,4" legenda="y=x^2;y=x" titolo="Deux intersections et un contre-exemple à $x=2$"}
:::

:::osservazione{titolo="Deux substitutions pour les expressions linéaires"}
Une expression **linéaire** dans $x$ a la forme $ax+b$, où $a$ et $b$ sont deux nombres. Son degré est au plus un, c’est-à-dire un ou zéro. Pour déterminer si $ax+b$ et $cx+d$ sont d’accord pour chaque $x$, les substitutions $x=0$ et $x=1$ sont suffisantes.

- Pour $x=0$ les deux expressions sont égales à $b$ et $d$. La première substitution nécessite donc $b=d$.
- Pour $x=1$ les deux expressions sont égales à $a+b$ et $c+d$. La seconde substitution nécessite $a+b=c+d$ et, comme les termes constants sont égaux, cela donne $a=c$.

Avec les deux coefficients égaux, les deux expressions sont d’accord pour chaque $x$.

L’hypothèse du degré au plus est ce qui fait que cet argument fonctionne, parce que dans ce cas il n’y a que deux coefficients à comparer. Pour les expressions du deuxième degré, comme $x^2$ et $x$, les deux substitutions ne suffisent pas.
:::

:::esempio{titolo="Un coefficient qui fait tenir une identité"}
Un nombre $c$ est recherché pour lequel $c(x+1)+2(x-1)=5x+1$ est vrai pour chaque nombre réel $x$. Le côté gauche est élargi :

$$
\begin{aligned}
c(x+1)+2(x-1)&=cx+c+2x-2\\[6pt]
&=(c+2)x+(c-2).
\end{aligned}
$$

Pour $x=0$, l’égalité devient $c-2=1$, donc $c=3$. Pour cette valeur, le coefficient de $x$ est $c+2=5$. Le côté gauche est alors $5x+1$, égal au côté droit, et l’identité est vérifiée pour chaque $x$.

Si le côté droit est $5x+4$, la condition sur le terme constant est $c-2=4$ et nécessite $c=6$. Pour cette valeur, le coefficient linéaire est $6+2=8$ et le côté gauche est $8x+4$. Pour $x=1$, le côté gauche est égal à $12$ et le côté droit est égal à $5+4=9$. Il n’y a donc aucune valeur de $c$ pour laquelle cette deuxième égalité est vraie pour chaque $x$.
:::
