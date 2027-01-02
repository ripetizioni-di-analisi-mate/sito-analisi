---
titolo: "Nombres réels et radicaux"
sommario: "Déterminer les conditions d’existence des racines réelles, extraire des facteurs et rendre les dénominateurs rationnels. Manipuler les exposants rationnels en contrôlant les signes et les valeurs exactes."
---

## Nombres rationnels et irrationnels

:::definizione{#reali titolo="Nombres rationnels et irrationnels"}
Un nombre est **rationnel** s’il peut être écrit en fraction $\dfrac pq$, avec des entiers $p$ et $q$ et $q\ne0$. Par exemple, $\dfrac38$ est rationnel, et l’exécution de la division $3\div8$ donne son expansion décimale $0.375$. L’expansion décimale d’un nombre rationnel se termine, comme $0.375$, ou est **répéter**, c’est-à-dire qu’un groupe de chiffres se répète sans fin, comme dans $\dfrac13=0.333\ldots$

Les **nombres réels** sont tous des nombres qui ont une expansion décimale, se terminant ou infini. Les nombres réels qui ne sont pas rationnels sont appelés **Irrationnel**. Leur expansion décimale est infinie et ne se répète pas.

Un **radical** est une expression telle que $\sqrt2$, faite du signe racine et du nombre écrit sous celui-ci, qui est appelé le **radicande**. La **racine carrée** $\sqrt a$ d’un nombre $a\ge0$ (le symbole $\ge$ est « plus grand ou plus grand que ») est le nombre positif ou zéro dont le carré est $a$. Par exemple, $\sqrt9=3$, parce que $3\ge0$ et $3^2=9$.

La diagonale d’un carré avec côté $1$ a la longueur $\sqrt2$. En effet, la diagonale partage le carré en deux triangles rectangles dont les côtés de l’angle droit mesurent $1$. Par théorème de Pythagore, le carré de la diagonale est $1^2+1^2=2$, de sorte que la diagonale est le nombre positif dont le carré est $2$. Sa mesure exacte est le radical $\sqrt2$. Les nombres $1.41$ et $1.42$ sont une approximation inférieure et supérieure de celui-ci, car
$$
1.41^2=1.9881<2,\qquad 1.42^2=2.0164>2.
$$
De ces carrés, il s’ensuit que $1.41<\sqrt2<1.42$, parce que parmi les nombres non négatifs, celui avec le plus petit carré est aussi le nombre plus petit. Cette propriété est prouvée dans la dernière section du chapitre.

::struttura{linee="0,0 2,0 2,2 0,2 0,0;0,0 2,2" riferimento=0 etichette="1,-0.33,1;-0.32,1,1;1.07,1.42,√2" titolo="La diagonale d’un carré unitaire a une longueur $\sqrt2$"}
:::

::::teorema{titolo="Racines carrées d’entiers"}
Un entier est un **carré parfait** s’il est le carré d’un entier, comme $0$, $1$, $4$, $9$, $16$, $25$.

Pour un entier $m\ge0$, la racine $\sqrt m$ est rationnelle si et seulement si $m$ est un carré parfait. « Si et seulement si » signifie que les deux instructions sont à la fois vraies ou fausses. Par exemple, $\sqrt{25}=5$ est rationnel, tandis que $\sqrt2$, $\sqrt3$ et $\sqrt5$ sont irrationnels.
:::dimostrazione
Supposons que $\sqrt m$ soit rationnel. Ensuite, $\sqrt m=\dfrac pq$ avec $q>0$ et avec la fraction dans **les termes les plus bas**, c’est-à-dire avec $p$ et $q$ n’ayant pas de diviseur commun supérieur à $1$. Deux entiers avec cette propriété sont appelés **coprime**.

Le passage au carré donne $m=\dfrac{p^2}{q^2}$, donc $p^2=mq^2$. Donc $q^2$ divise $p^2$.

Les facteurs principaux d’un carré sont les mêmes que ceux de sa base. Puisque $p$ et $q$ n’ont pas de facteurs principaux communs, $p^2$ et $q^2$ n’en ont pas non plus. Un nombre positif qui divise $p^2$ sans partager aucun facteur principal avec $p^2$ est $1$, donc $q^2=1$ et $q=1$. Il s’ensuit que $m=p^2$, c’est-à-dire que $m$ est un carré parfait.

Inversement, si $m=p^2$ pour un entier $p$, alors $\sqrt m$ est le nombre non négatif entre $p$ et $-p$. Ce nombre entier est rationnel.
:::
::::

:::esempio{titolo="Comment la rationalité peut changer dans un calcul"}
La racine $\sqrt2$ est irrationnelle par le théorème précédent, car $2$ n’est pas un carré parfait. D’autres cas découlent de ce fait.

- Le numéro $3\sqrt2$ est irrationnel. Si elle était égale à un nombre rationnel $r$, alors $\sqrt2=\dfrac r3$ serait rationnel, parce que le quotient de deux nombres rationnels est rationnel.
- Le produit de deux nombres irrationnels peut être rationnel. Par exemple, $\sqrt8=2\sqrt2$ est irrationnel et $\sqrt2\cdot\sqrt8=\sqrt{16}=4$.
- La somme de deux nombres irrationnels peut également être rationnelle. En effet, $\sqrt2+(5-\sqrt2)=5$. Le deuxième **terme** (addition de la somme) $5-\sqrt2$ est irrationnel. Si elle était égale à un nombre rationnel $r$, alors $\sqrt2=5-r$ serait rationnel, parce que la différence de deux nombres rationnels est rationnelle, en contradiction avec la preuve précédente.
:::

## Racines d’indice pair ou impair<span id="racines-à-index-uniforme-et-impair"></span>

:::definizione{#definizione titolo="La valeur d’un radical réel"}
L’**indice** d’une racine est le $n\ge2$ entier écrit petit sur le signe racine, comme le $3$ dans $\sqrt[3]8$. Avec l’index $2$ l’index n’est pas écrit, donc $\sqrt a$ indique la racine carrée.

Si $n$ est pair et $a\ge0$, le symbole $\sqrt[n]{a}$ indique le numéro unique non négatif $r$ satisfaisant $r^n=a$. Il est aussi appelé la **racine principale**. Par exemple, $\sqrt[4]{16}=2$, parce que $2\ge0$ et $2^4=16$ ; aussi $(-2)^4=16$, mais la racine principale est la valeur non négative $2$. Si $a<0$, la racine d’index pair n’est pas un nombre réel, car une puissance égale d’un nombre réel est toujours supérieure ou égale à zéro, comme dans $(-3)^2=9$.

Si $n$ est impair, $\sqrt[n]{a}$ est le nombre réel unique $r$ avec $r^n=a$, et il est défini pour chaque nombre réel $a$. Le résultat est du même signe que $a$, car une puissance impaire conserve le signe de la base. Par exemple, $\sqrt[3]{-8}=-2$, parce que $(-2)^3=(-2)\cdot(-2)\cdot(-2)=-8$. La racine de zéro est zéro pour les indices à la fois paires et impairs.
:::

:::esempio{titolo="Une racine et les solutions d’une équation"}
L’équation $u^2=4$ a deux solutions, $-2$ et $2$, car $(-2)^2=4$ et $2^2=4$. La racine $\sqrt4$, par contre, est un seul nombre, $2$, à savoir la solution non négative.

Sur le graphique de $y=x^2$, les deux solutions sont les coordonnées **coordonnées horizontales** (coordonnées $x$) des points $A=(-2,4)$ et $B=(2,4)$, qui ont la même **ordonnée** (coordonné $y$), égale à $4$. Le graphique de $y=\sqrt x$ contient le point $C=(4,2)$, car $\sqrt4=2$. Le transfert des coordonnées de $B$ donne $C$, donc dans les figures $B$ et $C$ sont symétriques par rapport à la droite $y=x$. De la même manière, le graphique de la racine est la réflexion, au-delà de cette droite, de seulement la branche de la parabole avec $x\ge0$. C’est pourquoi la racine donne une valeur unique.

::grafico{f="x^2;sqrt(x);x" xmin=-2.6 xmax=4.8 ymin=-0.65 ymax=5.3 punti="-2,4,pieno,A;2,4,pieno,B;4,2,pieno,C" legenda="y=x^2;y=\sqrt{x};y=x" titolo="La racine carrée correspondant à $4$ est $2$"}
:::

## Conditions d’existence<span id="conditions-du-domaine"></span>

:::osservazione{#dominio titolo="Quelles expressions doivent être définies"}
L’**ensemble de définition** d’une expression contenant une variable $x$ est l’ensemble de nombres réels qui, substitués à $x$, donnent un nombre réel. Les conditions qui déterminent son nom sont **conditions de domaine**.

- Un radical à indice pair exige que son radicande soit défini et supérieur ou égal à zéro.
- Si ce radical est le dénominateur entier d’une fraction, sa valeur doit également être non nulle, car la division par zéro n’est pas définie. Une racine à indice pair n’est nulle que lorsque son radicande est nul, de sorte que la condition devient un radicande strictement positif ($>0$).
- Une racine d’indice impair n’impose aucune condition de signe au radicande, qui doit cependant être défini.

La racine $\sqrt{2x-6}$ existe lorsque le radicande est non négatif :
$$
2x-6\ge0\iff 2x\ge6\iff x\ge3.
$$
Le symbole $\iff$ est lu « est équivalent à ». Dans la deuxième étape $6$ est ajouté aux deux côtés, et dans la troisième les deux membres sont divisés par $2$, ce qui est positif. À $x=3$ la racine est égale à $\sqrt0=0$. La $\dfrac1{\sqrt{2x-6}}$ réciproque a la racine dans son dénominateur, donc elle nécessite $2x-6>0$, c’est-à-dire $x>3$. Dans la notation interval les deux domaines sont écrits $[3,+\infty)$ et $(3,+\infty)$. Le symbole $[$ indique que le paramètre $3$ est inclus, le symbole $($ qu’il est exclu, et $+\infty$ (plus l’infini) indique que l’intervalle continue sans fin à droite.

Dans la figure, le point $A=(3,0)$ appartient au graphique de la racine. La droite verticale en tirets $x=3$ marque la valeur exclue de la réciproque. Le point $B=\left(\dfrac72,1\right)$ appartient aux deux graphiques, car à $x=\dfrac72$ le radicande est égal à $7-6=1$, de sorte que la racine et sa réciproque sont les deux égaux à $1$.

::grafico{f="sqrt(2*x-6);1/sqrt(2*x-6)" xmin=-0.6 xmax=7.4 ymin=-0.6 ymax=3.6 punti="3,0,pieno,A;3.5,1,pieno,B" asintoti="x=3" legenda="y=\sqrt{2x-6};y=\dfrac1{\sqrt{2x-6}}" titolo="La racine est définie à $x=3$, alors que sa réciproque exclut cette valeur"}
:::

:::esempio{titolo="Un quotient sous le radical"}
Pour $\sqrt{\dfrac{x-1}{x+2}}$, le quotient doit être défini et être supérieur ou égal à zéro. Le dénominateur $x+2$ est zéro à $-2$, donc $x=-2$ est exclu. Le numérateur $x-1$ est zéro à $1$, où le dénominateur est égal à $3$ et le quotient est nul. Les nombres $-2$ et $1$ divisent la droite graduée en trois intervalles. Dans chacun des deux facteurs, les signes des deux facteurs sont lus. Le quotient est positif si les facteurs ont le même signe et négatif s’ils ont des signes opposés.

| Intervalle | $x-1$ | $x+2$ | Quotient |
| --- | --- | --- | --- |
| $x<-2$ | $-$ | $-$ | $+$ |
| $-2<x<1$ | $-$ | $+$ | $-$ |
| $x>1$ | $+$ | $+$ | $+$ |

Le domaine est $(-\infty,-2)\cup[1,+\infty)$. Le symbole $-\infty$ (infinité inférieure) indique que le premier intervalle continue sans fin à gauche, et le symbole $\cup$ (union) indique que les nombres des deux intervalles sont pris ensemble. La valeur $-2$ est exclue et $1$ est incluse. Par exemple, $x=-3$ appartient à la branche gauche et donne le point $(-3,2)$ dans la figure :
$$
\frac{-3-1}{-3+2}=\frac{-4}{-1}=4,\qquad\sqrt4=2.
$$
La droite verticale en tirets marque la valeur exclue $-2$. Pour $x$ très grand ou très négatif, le quotient se rapproche de $1$, et le graphique se rapproche de la droite horizontale en tirets $y=1$.

::grafico{f="sqrt((x-1)/(x+2))" xmin=-7 xmax=7 ymin=-0.5 ymax=3.2 punti="-3,2;1,0,pieno,A" asintoti="x=-2;y=1" legenda="y=\sqrt{\dfrac{x-1}{x+2}}" titolo="La racine est définie à gauche de $-2$ et à partir de $1$"}
:::

:::esempio{titolo="Conditions d’existence de deux racines imbriquées"}
Dans l’expression $\sqrt{2-\sqrt x}$, une racine est contenue dans l’autre.

- La racine interne $\sqrt x$ nécessite $x\ge0$.
- La racine externe nécessite $2-\sqrt x\ge0$, c’est-à-dire $\sqrt x\le2$.

Pour $x\ge0$, les deux côtés de $\sqrt x\le2$ sont non négatifs. Parmi les nombres non négatifs, le passage au carré préserve l’ordre, donc $\sqrt x\le2$ est équivalent à $x\le4$. Les deux conditions doivent être réunies :
$$
\begin{cases}
x\ge0\\
x\le4
\end{cases}
$$
Par conséquent, le domaine est l’intervalle $[0,4]$, les deux paramètres étant inclus. À $x=4$, la racine interne est égale à $2$ et la racine externe est égale à $\sqrt{2-2}=0$.
:::

:::osservazione{titolo="Un dénominateur peut contenir plus d’un terme"}
Lorsque le dénominateur est une somme ou une différence, la vérification se fait en deux étapes. La première vérifie que chaque radical existe, puis que le dénominateur entier est non nul.

- Dans $\dfrac1{\sqrt x+1}$ la racine nécessite $x\ge0$. Le dénominateur $\sqrt x+1$ est toujours plus grand ou égal à $1$, donc il n’est jamais zéro. La valeur de l’entrée $x=0$ est également autorisée, car le dénominateur y est égal à $1$.
- Dans $\dfrac1{\sqrt x-1}$ la racine nécessite à nouveau $x\ge0$. Le dénominateur est zéro lorsque $\sqrt x=1$, c’est-à-dire à $x=1$. $x=1$ est donc exclu, où la racine existe mais la différence est nulle.

Dans la $\dfrac1{\sqrt[3]{x-2}}$ réciproque, la racine a un indice impair, donc elle existe pour chaque $x$. Il suffit donc d’exclure $x=2$, où le dénominateur est égal à $\sqrt[3]0=0$. Par exemple, à $x=1$ la racine du dénominateur est $\sqrt[3]{-1}=-1$, de sorte que la valeur de la réciproque est $-1$.
:::

## Extraction de facteurs et réduction de l’indice<span id="enlevant-les-facteurs-et-en-réduisant-lindice"></span>

::::teorema{#semplificazione titolo="Facteurs carrés et valeur absolue"}
La **valeur absolue** (ou **module**) $|k|$ d’un nombre $k$ est le nombre lui-même sans son signe : $|k|=k$ si $k\ge0$ et $|k|=-k$ si $k<0$. Par exemple, $|5|=5$ et $|-5|=5$. Sur la droite graduée, $|k|$ est la distance de $k$ par rapport à $0$, et $|x-3|$ est la distance de $x$ par rapport à $3$.

Pour $a\ge0$ et tout nombre réel $k$ (dans les symboles $k\in\mathbb R$, où $\mathbb R$ indique l’ensemble des nombres réels),
$$
\sqrt{k^2a}=|k|\sqrt a.
$$
Apporter un facteur hors de la racine de cette façon est appelé **sortie** le facteur. En particulier, avec $a=1$, nous avons $\sqrt{x^2}=|x|$ pour chaque nombre réel $x$. Par exemple, $\sqrt{(-3)^2}=\sqrt9=3=|-3|$.
:::dimostrazione
Par définition, $\sqrt{k^2a}$ est le nombre unique non négatif dont le carré est $k^2a$. Deux faits concernant le numéro $|k|\sqrt a$ sont donc vérifiés.

- Il est non négatif, car il est le produit de deux nombres non négatifs.
- Son carré est $(|k|\sqrt a)^2=|k|^2(\sqrt a)^2=k^2a$, parce que $|k|^2=k^2$ et $(\sqrt a)^2=a$.

$|k|\sqrt a$ a donc les deux propriétés qui caractérisent la racine carrée de $k^2a$, donc il est égal à cette racine.
:::
::::

:::esempio{titolo="Sortie des constantes et changement de l’indice"}
Pour extraire un facteur, le radicande est écrit comme un produit contenant un carré. Comme $72=36\cdot2=6^2\cdot2$, nous avons
$$
\sqrt{72}=\sqrt{6^2\cdot2}=6\sqrt2.
$$
Si le facteur dépend de la variable, la valeur absolue apparaît en dehors de la racine :
$$
\sqrt{18x^2}=\sqrt{(3x)^2\cdot2}=|3x|\sqrt2=3|x|\sqrt2.
$$
À $x=-2$, cela équivaut à $3\cdot2\sqrt2=6\sqrt2$.

L’ordre des opérations donne des conditions différentes.

- Dans $(\sqrt x)^2$ la racine est prise en premier, donc $x$ est limité à $x\ge0$ et le résultat est $x$.
- Dans $\sqrt{x^2}$ le carré est pris en premier, et il est non négatif pour chaque $x$. L’expression est donc également définie à $x=-2$, où sa valeur est $\sqrt4=2$.

**Réduction de l’indice** signifie écrire un radical avec un index plus petit. Avec un radican positif, l’index et l’exposant du radican sont divisés par le même nombre. Par exemple, $\sqrt[4]9=\sqrt[4]{3^2}=\sqrt3$, parce que $\sqrt3$ est positif et $(\sqrt3)^4=3^2=9$.

Lorsque le radican contient une variable, un changement d’index est vérifié par rapport à la définition. La racine $\sqrt[3]{|x|}$ est non négative et sa sixième puissance est
$$
\left(\sqrt[3]{|x|}\right)^6=\left(\left(\sqrt[3]{|x|}\right)^3\right)^2=|x|^2=x^2.
$$
Il s’ensuit que $\sqrt[6]{x^2}=\sqrt[3]{|x|}$ pour chaque $x$ réel. La valeur absolue est nécessaire, car à $x=-8$ nous avons $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$, alors que $\sqrt[3]{-8}=-2$. Dans la figure, ces valeurs sont les points $A=(-8,2)$ et $B=(-8,-2)$. Pour $x\ge0$, les deux graphiques coïncident, comme au point $(8,2)$.

::grafico{f="cbrt(abs(x));cbrt(x)" xmin=-10 xmax=10 ymin=-2.8 ymax=2.8 punti="-8,2,pieno,A;-8,-2,pieno,B;8,2" legenda="y=\sqrt[6]{x^2};y=\sqrt[3]{x}" titolo="La sixième racine de $x^2$ est non négative même lorsque $x<0$"}
:::

:::attenzione{titolo="Un facteur zéro peut laisser un point isolé"}
Le radican $x^2(x-1)$ est le produit de $x^2$, qui est toujours supérieur ou égal à zéro, et $x-1$. Le produit est non négatif dans deux cas.

- Pour $x\ge1$, car les deux facteurs sont non négatifs.
- Pour $x=0$, parce que le facteur $x^2$ est zéro et que le produit est donc égal à $0\cdot(-1)=0$.

Enlevant le facteur $x^2$ donne la forme $|x|\sqrt{x-1}$, qui est défini uniquement pour $x\ge1$ parce qu’il contient $\sqrt{x-1}$. Les deux formes conviennent de cet intervalle, mais la formule originale permet également $x=0$. Dans la figure, c’est le point $A=(0,0)$, un **point isolé**, c’est-à-dire un point séparé du reste du graphique, qui commence à $B=(1,0)$.

::grafico{f="sqrt(x*x*(x-1))" xmin=-1.5 xmax=4.0 ymin=-0.65 ymax=7.5 punti="0,0,pieno,A;1,0,pieno,B;2,2" legenda="y=\sqrt{x^2(x-1)}" titolo="Le domaine inclut $0$ même si $x-1$ est négatif"}
:::

## Opérations avec des radicaux

::::teorema{#operazioni titolo="Produits et quotients de radicaux avec le même indice"}
Deux radicaux avec le même indice sont multipliés en multipliant leurs radicandes, comme dans $\sqrt3\cdot\sqrt{12}=\sqrt{36}=6$. Pour un indice pair $n$, supposons que $a,b\ge0$. Pour un indice impair, $a$ et $b$ peuvent être des nombres réels. Alors
$$
\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}.
$$
Si également $b\ne0$, alors $\dfrac{\sqrt[n]a}{\sqrt[n]b}=\sqrt[n]{\dfrac ab}$. Par exemple, $\dfrac{\sqrt{75}}{\sqrt3}=\sqrt{25}=5$.
:::dimostrazione
Le produit $\sqrt[n]a\sqrt[n]b$ est élevé à la puissance $n$. Par la règle $(xy)^n=x^ny^n$, cela donne $(\sqrt[n]a)^n(\sqrt[n]b)^n=ab$.

- Si $n$ est pair, les deux facteurs sont positifs ou nuls, donc leur produit aussi. Le seul nombre non négatif dont la puissance $n$ est $ab$ est $\sqrt[n]{ab}$, donc le produit l’égale.
- Si $n$ est impair, il existe un seul réel dont la puissance d’exposant $n$ vaut $ab$, à savoir $\sqrt[n]{ab}$. Le produit lui est donc égal.

Pour le quotient, le même argument s’applique à la règle $\left(\dfrac xy\right)^n=\dfrac{x^n}{y^n}$, après avoir confirmé que le dénominateur n’est pas zéro.
:::
::::

:::esempio{titolo="Regrouper les radicaux semblables après extraction des facteurs"}
Deux radicaux sont **comme des radicaux** s’ils ont le même indice et le même radicande, comme $4\sqrt3$ et $-2\sqrt3$. Les nombres $4$ et $-2$ qui les multiplient sont appelés **coefficients**. Comme les radicaux sont ajoutés en ajoutant leurs coefficients, tout comme les monômes sont. Les radicaux avec différents radicandes peuvent devenir comme des radicaux après avoir éliminé des facteurs :
$$
\begin{aligned}
\sqrt{48}-\sqrt{12}+\sqrt8
&=\sqrt{16\cdot3}-\sqrt{4\cdot3}+\sqrt{4\cdot2}\\[6pt]
&=4\sqrt3-2\sqrt3+2\sqrt2\\[6pt]
&=(4-2)\sqrt3+2\sqrt2\\[6pt]
&=2\sqrt3+2\sqrt2.
\end{aligned}
$$
Les termes en $\sqrt3$ ont des coefficients $4$ et $-2$ et sont combinés. Le terme en $\sqrt2$ a un radican différent, donc il forme un groupe séparé.

La racine d’une somme est différente de la somme des racines. Par exemple, $\sqrt{9+16}=\sqrt{25}=5$, alors que $\sqrt9+\sqrt{16}=3+4=7$.
:::

:::attenzione{titolo="La racine carrée d’un produit peut avoir un domaine plus large"}
Le produit $\sqrt{x-1}\sqrt{x+2}$ exige que les deux facteurs existent :
$$
\begin{cases}
x-1\ge0\\
x+2\ge0
\end{cases}
\iff
\begin{cases}
x\ge1\\
x\ge-2
\end{cases}
\iff x\ge1.
$$
Le radical $\sqrt{(x-1)(x+2)}$ ne nécessite que le produit $(x-1)(x+2)$ pour être non négatif. Cela se produit pour $x\ge1$ et aussi pour $x\le-2$, car sur cet intervalle les deux facteurs sont négatifs ou nuls et leur produit est non négatif. Par exemple, à $x=-3$ le produit est égal à $(-4)\cdot(-1)=4$ et sa racine carrée est $2$, alors que les deux racines séparées $\sqrt{-4}$ et $\sqrt{-1}$ ne sont pas réelles. Par conséquent, l’égalité $\sqrt{x-1}\sqrt{x+2}=\sqrt{(x-1)(x+2)}$ n’est valable que pour $x\ge1$.
:::

:::esempio{titolo="Le domaine d’un quotient après simplification"}
Dans le quotient $\dfrac{\sqrt{x^2-1}}{\sqrt{x-1}}$, le dénominateur est une racine, donc il nécessite $x-1>0$, c’est-à-dire $x>1$. Le numérateur est un facteur de différence de carrés, $x^2-1=(x-1)(x+1)$. Pour $x>1$ les deux facteurs sont positifs, de sorte que la condition $x>1$ est aussi suffisante pour le numérateur. Aux entrées autorisées, la règle du quotient est utilisée et le facteur $x-1$, qui est non nul, est annulé :
$$
\begin{aligned}
\frac{\sqrt{x^2-1}}{\sqrt{x-1}}
&=\sqrt{\frac{(x-1)(x+1)}{x-1}}\\[6pt]
&=\sqrt{x+1}.
\end{aligned}
$$
De son côté, le radical final serait défini pour $x\ge-1$. Le quotient original, cependant, n’est pas défini pour $x\le1$ ; par exemple, à $x=1$, le dénominateur $\sqrt{x-1}$ est nul. Par conséquent, les valeurs de la forme finale ne peuvent être utilisées que tout en conservant la restriction $x>1$.
:::

## Rationaliser un dénominateur contenant un seul radical<span id="rationaliser-un-seul-radical"></span>

:::definizione{#razionalizzazione titolo="Un facteur qui complète la puissance"}
Pour **rationalise** une fraction est de supprimer les radicaux de son dénominateur. Avec un dénominateur numérique, le but est une fraction équivalente, c’est-à-dire une fraction ayant la même valeur, qui a un dénominateur rationnel. Le numérateur et le dénominateur sont multipliés par le même facteur non nul, de sorte que la valeur du quotient est conservée. Par exemple, en multipliant par $\sqrt3$,
$$
\frac4{\sqrt3}=\frac{4\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{4\sqrt3}{3}.
$$

Pour l’indice $n$, considérer un dénominateur $\sqrt[n]{b^r}$ formé à partir d’une puissance d’un nombre rationnel positif $b$, avec $1\le r<n$. Il est multiplié par $\sqrt[n]{b^{n-r}}$. Le produit est
$$
\sqrt[n]{b^r}\cdot\sqrt[n]{b^{n-r}}=\sqrt[n]{b^{r+n-r}}=\sqrt[n]{b^n}=b,
$$
parce que les exposants ajoutent et leur somme est $n$. Par conséquent, le nouveau dénominateur est le nombre rationnel $b$.
:::

:::esempio{titolo="Rendre rationnel un dénominateur contenant une racine cubique"}
Le dénominateur est $\sqrt[3]9=\sqrt[3]{3^2}$. Sous la racine du cube, il y a deux facteurs de $3$, tandis que la troisième puissance $3^3$ a besoin de trois. Le facteur manquant est donc $\sqrt[3]3$, ce qui est positif. Le numérateur et le dénominateur sont tous deux multipliés par ce facteur.
$$
\begin{aligned}
\frac{5}{\sqrt[3]9}
&=\frac{5\sqrt[3]3}{\sqrt[3]{9\cdot3}}\\[6pt]
&=\frac{5\sqrt[3]3}{\sqrt[3]{27}}\\[6pt]
&=\frac{5\sqrt[3]3}{3}.
\end{aligned}
$$
Si le dénominateur dépend de $x$, on vérifie que le facteur choisi est défini et non nul pour chaque valeur du domaine, sinon la multiplication changerait le domaine. Par exemple, $\dfrac1{\sqrt x}$ est défini pour $x>0$. Sur ce domaine $\sqrt x\ne0$ et $\sqrt x\cdot\sqrt x=x$, $\dfrac1{\sqrt x}$ peut donc être réécrit en $\dfrac{\sqrt x}{x}$.
:::

:::esempio{titolo="Le signe d’un dénominateur d’indices impairs"}
Pour le dénominateur $\sqrt[3]{-2}$, le facteur $\sqrt[3]4$ est choisi, car $(-2)\cdot4=-8=(-2)^3$ est un cube. Le nouveau dénominateur est la racine cube de $-8$, qui est $-2$.
$$
\frac1{\sqrt[3]{-2}}
=\frac{\sqrt[3]4}{\sqrt[3]{-8}}
=\frac{\sqrt[3]4}{-2}
=-\frac{\sqrt[3]4}{2}.
$$
Le facteur choisi est positif, de sorte que le résultat a le même signe que le quotient original. Les deux sont négatifs, parce que $\sqrt[3]{-2}<0$. La méthode utilise la racine cube du nombre négatif $-8$, qui existe parce que l’index est impair.
:::

## Le conjugué

::::teorema{#coniugato titolo="Multiplier une somme par sa différence"}
Soient $u$ et $v$ soient des expressions réelles. La somme $u+v$ et la différence $u-v$ sont appelées **conjugués** lors de la rationalisation d’un dénominateur. Par exemple, $\sqrt5+\sqrt2$ et $\sqrt5-\sqrt2$ sont des conjugués. Leur produit est
$$
(u+v)(u-v)=u^2-v^2.
$$
Lorsque $u$ et $v$ sont des racines carrées, les carrés $u^2$ et $v^2$ ne contiennent plus de racines, donc ce produit enlève les radicaux d’un dénominateur fait de deux termes.
:::dimostrazione
Par la propriété distributive, chaque terme de la première expression est multiplié par chaque terme de la seconde :
$$
(u+v)(u-v)=u^2-uv+vu-v^2.
$$
Les termes mixtes $-uv$ et $vu$ sont opposés et annulés. Les termes $u^2$ et $-v^2$ demeurent. Si $u=\sqrt a$ et $v=\sqrt b$ avec $a,b\ge0$, alors $u^2=a$ et $v^2=b$, le résultat est $a-b$.
:::
::::

:::esempio{titolo="Une différence de racines dans le dénominateur"}
Pour $\dfrac1{\sqrt5-\sqrt2}$, le conjugué du dénominateur est $\sqrt5+\sqrt2$, ce qui est positif et donc non nul. Le numérateur et le dénominateur sont multipliés par ce chiffre :
$$
\frac1{\sqrt5-\sqrt2}
=\frac{\sqrt5+\sqrt2}{(\sqrt5-\sqrt2)(\sqrt5+\sqrt2)}
=\frac{\sqrt5+\sqrt2}{5-2}
=\frac{\sqrt5+\sqrt2}{3}.
$$
La même méthode fonctionne pour chaque dénominateur non nul $\sqrt a-\sqrt b$. Dans ce cas, $\sqrt a\ne\sqrt b$, donc au moins une des deux racines est positive. Leur somme est alors positive, donc il est un facteur non nul pour chaque entrée dans le domaine de la fraction.
:::

:::attenzione{titolo="Le conjugué d’une somme peut être zéro"}
La fraction $\dfrac1{\sqrt x+2}$ est définie pour $x\ge0$, car le dénominateur $\sqrt x+2$ est au moins $2$. Le conjugué $\sqrt x-2$, par contre, est zéro à $x=4$, parce que $\sqrt4=2$. À ce moment, la fraction originale est égale à $\dfrac1{2+2}=\dfrac14$. Pour $x\ge0$ et $x\ne4$,
$$
\frac1{\sqrt x+2}
=\frac{\sqrt x-2}{(\sqrt x+2)(\sqrt x-2)}
=\frac{\sqrt x-2}{x-4}.
$$
La nouvelle formule n’est pas définie à $x=4$, où le dénominateur $x-4$ est zéro. La forme avec le dénominateur $x-4$ a donc besoin de la valeur séparée $\dfrac14$ à $x=4$ pour représenter l’ensemble de la fonction originale. Dans la figure, le point ouvert $A=\left(4,\dfrac14\right)$ marque la valeur manquante de la formule réécrite de sa propre façon. Le point $B=\left(0,\dfrac12\right)$ est la valeur à $x=0$, où le dénominateur original est égal à $2$.

::grafico{f="1/(sqrt(x)+2)" xmin=-1.25 xmax=11 ymin=-0.09 ymax=0.65 punti="4,0.25,vuoto,A;0,0.5,pieno,B" legenda="y=\dfrac{\sqrt{x}-2}{x-4}\quad(x\ge0,\ x\ne4)" titolo="Le quotient avec le dénominateur $x-4$ omet le point $(4,\dfrac14)$"}
:::

## Exposants rationnels<span id="exponents-rationnels"></span>

::::teorema{#potenze titolo="Une puissance pour chaque exposant rationnel"}
Un exposant fractionnaire indique une racine. Le dénominateur de l’exposant est l’index de la racine et le numérateur est l’exposant du radicande. Pour $a>0$, un entier $p$ et un entier positif $q$, définir
$$
a^{\frac pq}=\sqrt[q]{a^p}=(\sqrt[q]a)^p.
$$
Par exemple, $4^{\frac32}=(\sqrt4)^3=2^3=8$. Pour $q=1$, c’est la puissance entière habituelle $a^p$. La valeur dépend uniquement du nombre $\dfrac pq$ et est indépendante de la fraction utilisée pour l’écrire. Par exemple, $8^{\frac13}=\sqrt[3]8=2$ et $8^{\frac26}=\sqrt[6]{64}=2$.
:::dimostrazione
Les deux formes contenant une racine sont des nombres positifs. Levé à la puissance $q$, les deux donnent $a^p$ :
$$
\left(\sqrt[q]{a^p}\right)^q=a^p,\qquad
\left((\sqrt[q]a)^p\right)^q=\left((\sqrt[q]a)^q\right)^p=a^p.
$$
Il n’y a qu’un seul nombre positif dont la puissance $q$ est $a^p$ (unité de la racine positive), de sorte que les deux formes coïncident.

Si $\dfrac pq=\dfrac rs$ avec $s>0$, alors $ps=rq$ et $a^{\frac rs}$ sont positifs aussi. La mise en valeur des deux puissances à $qs$ donne
$$
\left(a^{\frac pq}\right)^{qs}=\left(\left(a^{\frac pq}\right)^q\right)^s=(a^p)^s=a^{ps},\qquad
\left(a^{\frac rs}\right)^{qs}=\left(\left(a^{\frac rs}\right)^s\right)^q=(a^r)^q=a^{rq}.
$$
Comme $ps=rq$, les deux résultats sont égaux. Par l’unicité de la racine positive de l’indice $qs$, $a^{\frac pq}$ et $a^{\frac rs}$ sont également égaux.
:::
::::

:::esempio{titolo="Un exposant négatif et le choix de la base"}
Un exposant négatif indique la réciproque, c’est-à-dire $a^{-m}=\dfrac1{a^m}$. Le calcul de $27^{-\frac23}$ prend la réciproque d’abord, puis la racine de cube $\sqrt[3]{27}=3$ et enfin le carré :
$$
27^{-\frac23}=\frac1{27^{\frac23}}=\frac1{\left(\sqrt[3]{27}\right)^2}=\frac1{3^2}=\frac19.
$$
La définition peut être étendue à zéro de base pour les exposants positifs, en réglant $0^{\frac pq}=0$ lorsque $p>0$ et $q>0$. Un exposant négatif avec la base zéro nécessiterait la réciproque de zéro, qui n’est pas définie.

La preuve précédente utilise une base positive, et cette restriction est nécessaire. En utilisant $\sqrt[q]{a^p}$ de toute façon avec $a=-8$, les fractions équivalentes $\dfrac13$ et $\dfrac26$ donneraient des valeurs différentes. En effet,
$$
\sqrt[3]{-8}=-2,\qquad\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2.
$$
:::

:::esempio{titolo="Comparaison de deux puissances d’une même base"}
Pour $x>0$, nous avons $x^{\frac32}=\sqrt{x^3}=\sqrt{x^2\cdot x}=x\sqrt x$. Ainsi, $x^{\frac32}$ est obtenu en multipliant $\sqrt x=x^{\frac12}$ par $x$.

- Si $0<x<1$, en multipliant le nombre positif $\sqrt x$ par $x$, il est plus petit, car $x$ est inférieur à $1$. Par conséquent, $x^{\frac32}<x^{\frac12}$.
- Si $x>1$, se multipliant par $x$, il est plus grand. Par conséquent, $x^{\frac32}>x^{\frac12}$.
- À $x=1$ les deux puissances sont égales à $1$ et sur le graphique elles se rencontrent au point $A=(1,1)$.

Par exemple, à $x=2.25$, nous avons $\sqrt{2.25}=1.5$ et $2.25\cdot1.5=3.375$ ; ce sont les deux points marqués à droite. L’origine appartient aux deux graphiques, car pour les exposants positifs, nous avons défini $0^{\frac pq}=0$.

::grafico{f="sqrt(x);x*sqrt(x)" xmin=-0.35 xmax=2.85 ymin=-0.3 ymax=4.75 punti="0,0,pieno;1,1,pieno,A;2.25,1.5,pieno;2.25,3.375,pieno" legenda="y=x^{\frac12};y=x^{\frac32}" titolo="Les deux puissances s’accordent à $x=1$ et leur ordre s’y inverse"}
:::

:::osservazione{titolo="Une puissance élevée à une autre puissance rationnelle"}
Avec des exposants rationnels aussi, une puissance d’une puissance est calculée en multipliant les exposants. Par exemple, $8^{\frac23}=(\sqrt[3]8)^2=2^2=4$ et $\left(8^{\frac23}\right)^{\frac12}=\sqrt4=2$. Multiplier les exposants donne $\dfrac23\cdot\dfrac12=\dfrac13$, donc directement $8^{\frac13}=2$.

En général, laissez $a>0$ et laissez $\dfrac pq$ et $\dfrac rs$ être deux exposants avec $q,s>0$. Les deux nombres positifs $(a^{\frac pq})^{\frac rs}$ et $a^{\frac{pr}{qs}}$ donnent tous deux $a^{pr}$ quand ils sont élevés à la puissance $qs$. Pour la deuxième, cela découle de la définition. Le premier, élevé à la puissance $s$, donne $(a^{\frac pq})^r$ ; le premier, élevé à la puissance $q$ donne $(a^p)^r=a^{pr}$. Par l’unicité de la racine positive de l’index $qs$, les deux expressions sont égales.
:::

## Ordre et comparaisons exactes<span id="commande-et-comparaisons-exactes"></span>

:::osservazione{#confronti titolo="Comparaison des carrés après vérification des signes"}
Parmi les nombres non négatifs, le passage au carré préserve l’ordre. Si $0\le u<v$, alors
$$
v^2-u^2=(v-u)(v+u)>0,
$$
parce que les deux facteurs sont positifs. En effet, $v-u>0$ puisque $u<v$, et $v+u>0$ puisque $v>0$. Par conséquent, $u^2<v^2$.

L’inverse tient aussi. Si $u^2<v^2$ pour deux nombres non négatifs, alors $u<v$. En effet, $u\ge v$ est impossible, car par la règle précédente, il donnerait $u^2\ge v^2$.

Avec cette règle, deux radicaux positifs peuvent être comparés sans les approximations. Par exemple, $2\sqrt3<3\sqrt2$, parce que les carrés sont $(2\sqrt3)^2=4\cdot3=12$ et $(3\sqrt2)^2=9\cdot2=18$, et $12<18$.

Pour commander les nombres négatifs $-2\sqrt3$ et $-3\sqrt2$, commencer par la comparaison de leurs opposés positifs, $2\sqrt3<3\sqrt2$. Multiplier les deux côtés d’une inégalité par $-1$ inverse sa direction, donc $-2\sqrt3>-3\sqrt2$.
:::

:::osservazione{titolo="Comparaison par câlin"}
La cubage préserve l’ordre parmi tous les nombres réels.

- Si $0\le u<v$, le produit $(v-u)(v^2+uv+u^2)$ est égal à $v^3-u^3$. Le premier facteur est positif et le second est positif, car $v^2>0$ et les deux autres termes sont non négatifs. Par conséquent, $u^3<v^3$.
- Pour deux nombres négatifs, prenez leurs contraires positifs, comparez leurs cubes, et changez les signes à nouveau, puisque $(-u)^3=-u^3$.
- Si les nombres sont sur les côtés opposés de zéro, le cube du nombre négatif est négatif et le cube de l’autre est non négatif, de sorte que l’ordre est préservé.

Il en va de même pour les racines de cubes, car le cube de $\sqrt[3]a$ est $a$. Par exemple, $\sqrt[3]{-9}<-2$, parce que le cube de $\sqrt[3]{-9}$ est $-9$, le cube de $-2$ est $-8$, et $-9<-8$.
:::

:::esempio{titolo="Encadrer une somme de deux racines"}
La somme $\sqrt7+\sqrt2$ peut être placée entre $4$ et $5$ sans arrondir.

- Comme $7<9$, nous avons $\sqrt7<\sqrt9=3$. Comme $2<4$, nous avons $\sqrt2<\sqrt4=2$. Ajout, $\sqrt7+\sqrt2<3+2=5$.
- Pour la borne inférieure, le carré de la somme est calculé avec la formule pour le carré d’un binomial, $(u+v)^2=u^2+2uv+v^2$ :
$$
(\sqrt7+\sqrt2)^2=7+2\sqrt7\sqrt2+2=9+2\sqrt{14}.
$$
Maintenant $2\sqrt{14}>7$, parce que les deux nombres sont positifs et leurs carrés sont $4\cdot14=56$ et $49$. Le carré de la somme est donc supérieur à $9+7=16=4^2$. Comme la somme est positive, il s’ensuit que $\sqrt7+\sqrt2>4$.
:::

:::esempio{titolo="Comparaison des différences de racines"}
La différence entre deux racines voisines peut être réécrite en utilisant le conjugué. Pour $x\ge0$, la somme $\sqrt{x+1}+\sqrt x$ est positive, de sorte que le numérateur et le dénominateur peuvent être multipliés par elle :
$$
\begin{aligned}
\sqrt{x+1}-\sqrt x
&=\frac{(\sqrt{x+1}-\sqrt x)(\sqrt{x+1}+\sqrt x)}{\sqrt{x+1}+\sqrt x}\\[6pt]
&=\frac{(x+1)-x}{\sqrt{x+1}+\sqrt x}\\[6pt]
&=\frac1{\sqrt{x+1}+\sqrt x}.
\end{aligned}
$$
Avec l’augmentation de $x$, les deux racines du dénominateur augmentent, de sorte que le dénominateur augmente et que la réciproque diminue. Par exemple, $\sqrt5-\sqrt4$ correspond à $x=4$ et $\sqrt{50}-\sqrt{49}$ à $x=49$. Comme $4<49$, nous avons $\sqrt5-\sqrt4>\sqrt{50}-\sqrt{49}$. Le point $A$ du graphique correspond à $x=0$, où la différence est $\sqrt1-\sqrt0=1$.

::grafico{f="sqrt(x+1)-sqrt(x)" xmin=-0.7 xmax=12 ymin=-0.25 ymax=1.23 punti="0,1,pieno,A" legenda="y=\sqrt{x+1}-\sqrt{x}" titolo="La différence est positive et diminue parce que le dénominateur dans sa forme équivalente augmente"}
:::
