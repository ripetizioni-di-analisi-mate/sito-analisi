---
titolo: "Dérivées, fonctions marginales et élasticité"
sommario: "Définir et calculer les dérivées. Interpréter le coût marginal, la recette marginale, le bénéfice marginal et l’élasticité-prix de la demande. Étudier les théorèmes de Fermat, de Rolle et des accroissements finis, ainsi que la règle de L’Hôpital."
---

## Taux d’accroissement et dérivée

:::definizione{#derivata titolo="Dérivée en un point"}
Soit $f$ une fonction définie sur un intervalle ouvert contenant $x_0$. Le **taux d’accroissement** de $f$ entre $x_0$ et $x_0 + h$, pour $h \neq 0$, est
$$
\frac{f(x_0 + h) - f(x_0)}{h} ,
$$
c’est-à-dire le changement de $f$ divisé par le changement de son entrée. Sur le graphique, c’est la pente de la droite de séquent à travers les points avec les coordonnées x $x_0$ et $x_0 + h$. La fonction est **dérivable** à $x_0$ si la limite
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} ,
$$
existe et est fini. Cette limite est la **dérivée** de $f$ à $x_0$ et est également indiquée par $\dfrac{df}{dx}(x_0)$. Pour $f(x) = x^2$ et $x_0 = 3$, le taux d’accroissement est $\dfrac{(3 + h)^2 - 9}{h} = \dfrac{6h + h^2}{h} = 6 + h$. Il tend vers $6$, donc $f'(3) = 6$. La fonction $x \mapsto f'(x)$, définie partout où $f$ est dérivable, est appelée la **fonction dérivée**.
:::

:::teorema{#retta-tangente titolo="Droite tangente"}
Si $f$ est dérivable à $x_0$, la **droite tangente** au graphique au point $(x_0, f(x_0))$ est
$$
y = f(x_0) + f'(x_0)\,(x - x_0) .
$$
Comme $h$ tend vers $0$, le deuxième point définissant la sécante approche le premier. Le sécant tend à la droite à travers $(x_0, f(x_0))$ avec la pente $f'(x_0)$. La formule donne la droite à travers un point avec une pente spécifiée. Pour $f(x) = x^2$ à $x_0 = 3$, la droite tangente est $y = 9 + 6\,(x - 3) = 6x - 9$.

::grafico{f="x^2;6*x-9;5*x-6" punti="3,9,pieno;2,4,pieno" xmin=-1 xmax=5 ymin=-2 ymax=18 legenda="y = x^2;y = 6x - 9;y = 5x - 6" titolo="Le passage à travers les points avec les coordonnées x $2$ et $3$ a la pente $5$. Lorsque le point de déplacement approche de $3$, la sécante tend à la droite tangente $y = 6x - 9$, avec la pente $f'(3) = 6$"}

:::

::::teorema{#derivabile-continua titolo="Dérivabilité et continuité"}
Si $f$ est dérivable à $x_0$, alors $f$ est continu à $x_0$.

L’inverse est faux. Par exemple, $f(x) = |x|$ est continu à $0$. Le taux d’accroissement $\dfrac{|h|}{h}$ est égal à $1$ pour $h > 0$ et $-1$ pour $h < 0$, donc il n’a pas de limite et la fonction n’est pas dérivable à $0$. Le graphique a un **coin** à $(0, 0)$, où les pentes de droite et de gauche diffèrent.

::grafico{f="abs(x)" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="Le graphique de $|x|$ a la pente $-1$ à gauche de $0$ et la pente $1$ à droite. Ainsi, il a un coin à $(0, 0)$ et la fonction n’est pas dérivable à $0$"}

:::dimostrazione
La différence $f(x_0 + h) - f(x_0)$ peut être exprimée comme le produit du taux d’accroissement et $h$.
$$
f(x_0 + h) - f(x_0) = \frac{f(x_0 + h) - f(x_0)}{h} \cdot h \to f'(x_0) \cdot 0 = 0 ,
$$
parce que le premier facteur tend au nombre fini $f'(x_0)$ et le second à $0$. Par conséquent, $f(x_0 + h) \to f(x_0)$, c’est-à-dire $f$ est continu à $x_0$.
:::
::::

## Dérivées des fonctions élémentaires

:::teorema{#derivate-elementari titolo="Dérivées des fonctions élémentaires"}
Les formules suivantes tiennent chaque fonction sur son domaine.

| $f(x)$ | $f'(x)$ |
| --- | --- |
| $k$ (constante) | $0$ |
| $x^{a}$, avec $a$ réel | $a\,x^{a-1}$ |
| $e^{x}$ | $e^{x}$ |
| $a^{x}$, avec $a > 0$ | $a^{x} \ln a$ |
| $\ln x$ | $\dfrac{1}{x}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |

Les formules sont dérivées de la définition en utilisant les limites standard. Pour l’exponentielle
$$
\frac{e^{x + h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} \to e^{x} ,
$$
et pour le logarithme, avec $x > 0$,
$$
\frac{\ln(x + h) - \ln x}{h} = \frac{1}{x} \cdot \frac{\ln\left( 1 + \dfrac{h}{x} \right)}{\dfrac{h}{x}} \to \frac{1}{x} .
$$
La formule de puissance comprend les racines et les réciproques : $\left( \sqrt{x} \right)' = \left( x^{\frac{1}{2}} \right)' = \dfrac{1}{2\sqrt{x}}$ et $\left( \dfrac{1}{x} \right)' = \left( x^{-1} \right)' = -\dfrac{1}{x^2}$. La fonction $\sqrt{x}$ n’est pas dérivable à $0$, où $\dfrac{1}{2\sqrt{x}}$ n’est pas défini.
:::

## Règles de dérivation

::::teorema{#regole-di-derivazione titolo="Règles de dérivation"}
Soient $f$ et $g$ dérivables à $x$ et soit $k$ un nombre réel. Alors

- $(k f)' = k f'$ et $(f + g)' = f' + g'$ ;
- **Règle du produit**: $(f g)' = f' g + f g'$;
- **règle du quotient** : $\left( \dfrac{f}{g} \right)' = \dfrac{f' g - f g'}{g^2}$, où $g(x) \neq 0$ ;
- **dérivation d’une fonction composée** : si $f$ est dérivable à $g(x)$, alors $\big( f(g(x)) \big)' = f'(g(x)) \cdot g'(x)$.

La règle de dérivation des fonctions composées multiplie la dérivée de la fonction extérieure, évaluée à la valeur de la fonction interne, par la dérivée de la fonction interne. Par exemple,
$$
\left( x^2 e^{x} \right)' = 2x\,e^{x} + x^2 e^{x},
\qquad
\left( \frac{x}{x + 1} \right)' = \frac{(x + 1) - x}{(x + 1)^2} = \frac{1}{(x + 1)^2},
\qquad
\left( e^{-x^2} \right)' = -2x\,e^{-x^2} .
$$

:::dimostrazione
Les deux premières règles découlent des lois limites. Pour le produit, l’ajout et la soustraction de $f(x + h)\,g(x)$ dans le numérateur divisent le taux d’accroissement en deux termes.
$$
\begin{aligned}
\frac{f(x + h)\,g(x + h) - f(x)\,g(x)}{h}
&= f(x + h)\,\frac{g(x + h) - g(x)}{h} + g(x)\,\frac{f(x + h) - f(x)}{h} \\[6pt]
&\to f(x)\,g'(x) + g(x)\,f'(x) ,
\end{aligned}
$$
Ici $f(x + h) \to f(x)$ parce que la différenciation de $f$ implique une continuité. La règle du quotient suit en appliquant la règle du produit à $f \cdot \dfrac{1}{g}$, avec $\left( \dfrac{1}{g} \right)' = -\dfrac{g'}{g^2}$ par la règle de la chaîne. Pour la règle de la chaîne, voir le chapitre sur le calcul différentiel dans l’analyse mathématique 1.
:::
::::

:::definizione{#derivate-successive titolo="Dérivées d’ordre supérieur"}
Si la fonction dérivée $f'$ est elle-même dérivable, sa dérivée est la **deuxième dérivée**, indiquée par $f''$. Le troisième dérivée $f'''$ et les dérivées supérieurs sont définis de la même manière. Le seconde dérivée mesure les changements de pente. Pour $f(x) = x^3$, le première dérivée est $f'(x) = 3x^2$ et le seconde dérivée est $f''(x) = 6x$. Le signe du seconde dérivée détermine la concavité du graphique, comme on l’a vu dans le chapitre sur le dessin et l’optimisation des courbes.
:::

## Fonctions marginales

:::definizione{#funzioni-marginali titolo="Coût marginal, recette marginale et bénéfice marginal"}
Que le coût $C(q)$, le chiffre d’affaires $R(q)$ et le bénéfice $\pi(q) = R(q) - C(q)$ soient des fonctions différentes de la quantité $q$. Leurs dérivées sont les **Coût marginal** $C'(q)$, **Recettes marginales** $R'(q)$ et **bénéfice marginal** $\pi'(q) = R'(q) - C'(q)$. Le coût marginal est le taux de variation du coût à mesure que la production augmente. Pour une petite augmentation $\Delta q$, l’approximation suivante est maintenue.
$$
C(q + \Delta q) - C(q) \approx C'(q)\,\Delta q ;
$$
Avec $\Delta q = 1$, le coût marginal est approximatif du coût de production d’une unité de plus. Pour $C(q) = 1000 + 20q + 0{,}01\,q^2$, la dérivée est $C'(q) = 20 + 0{,}02\,q$. Ainsi, $C'(100) = 22$ euros, alors que le coût réel de la 101e unité est $C(101) - C(100) = 22{,}01$ euros. Pour la fonction de demande inverse $p = 100 - 0{,}5\,q$, le revenu est $R(q) = 100q - 0{,}5\,q^2$ et le revenu marginal est $R'(q) = 100 - q$. À $q = 60$, une unité de plus apporte donc environ $40$ euros, en dessous du prix de $70$, car la vente de l’unité supplémentaire nécessite une baisse du prix de chaque unité.

::grafico{f="1000+20*x+0.01*x^2+0*sqrt(x);22*x+900+0*sqrt(x)" punti="100,3100,pieno" segmenti="100,0,100,3100" xmin=-40 xmax=360 ymin=-1000 ymax=9000 nomi="q,C" legenda="C(q) = 1000 + 20q + 0{,}01\,q^2;y = 22q + 900" titolo="Le coût marginal $C'(100) = 22$ est la pente de la tangente au graphique de coût au point $(100, 3100)$"}
:::

:::osservazione{#marginale-e-medio titolo="Coût marginal et coût moyen"}
Le coût moyen $\bar{C}(q) = \dfrac{C(q)}{q}$ et le coût marginal mesurent différentes quantités. Le coût moyen est le coût unitaire de la production totale. Le coût marginal est le coût de l’unité supplémentaire. La règle du quotient donne
$$
\bar{C}'(q) = \frac{C'(q)\,q - C(q)}{q^2} = \frac{1}{q} \left( C'(q) - \bar{C}(q) \right) ,
$$
Ainsi, le coût moyen augmente lorsque le coût marginal est supérieur à celui-ci et diminue lorsque le coût marginal est inférieur. Une unité qui coûte plus que la moyenne augmente la moyenne. Une unité qui coûte moins cher la réduit. Les deux coûts sont égaux à un point de coût moyen minimum, s’il y en a un. Le chapitre sur le croquis et l’optimisation des courbes complète l’argument.
:::

## Élasticité

:::definizione{#elasticita titolo="Élasticité"}
Soit $f$ une fonction dérivable avec $f(x) \neq 0$. Le **élasticité** de $f$ au point $x$ est
$$
\varepsilon_f(x) = \frac{x}{f(x)}\,f'(x) .
$$
Pour un petit changement $\Delta x$ dans l’entrée, $\dfrac{\Delta f}{f} \approx \varepsilon_f(x)\,\dfrac{\Delta x}{x}$ parce que $\Delta f \approx f'(x)\,\Delta x$. L’élasticité est donc approximativement le pourcentage de variation de $f$ causé par un changement de $1\%$ dans l’entrée. Il est sans dimension et indépendant des unités de mesure. Pour une fonction de demande $q(p)$, la **élasticité de la demande par rapport aux prix** $\varepsilon(p) = \dfrac{p}{q(p)}\,q'(p)$ est généralement négative. La demande est de

- **inélastique** (inélastique des prix) si $|\varepsilon| < 1$, donc la variation en pourcentage de la quantité est inférieure à celle du prix en valeur absolue.
- **élastique** si $|\varepsilon| > 1$, donc la variation en pourcentage de la quantité est plus grande que celle du prix en valeur absolue.
- **Unité élastique** si $|\varepsilon| = 1$.

Pour la fonction de demande $q(p) = 200 - 4p$, l’élasticité est $\varepsilon(p) = \dfrac{-4p}{200 - 4p}$. Au prix de $20$, il est égal à $-\dfrac{2}{3}$ et la demande est inélastique. Au prix de $30$, il est égal à $-\dfrac{3}{2}$ et la demande est élastique. A un prix de $25$, la demande est élastique unitaire.
:::

::::teorema{#elasticita-e-ricavo titolo="Élasticité et recettes"}
Soit $q(p)$ une fonction de demande différente avec $q(p) > 0$, et soit $R(p) = p\,q(p)$ indiquer des revenus en fonction du prix. Alors
$$
R'(p) = q(p)\,\big( 1 + \varepsilon(p) \big) .
$$
Comme $q > 0$, une augmentation des prix augmente les revenus si la demande est inélastique ($-1 < \varepsilon < 0$) et la réduit si la demande est élastique ($\varepsilon < -1$). Les revenus sont fixes, la demande étant élastique. Pour la fonction de demande $q(p) = 200 - 4p$, le revenu $R(p) = 200p - 4p^2$ atteint son maximum à $p = 25$, où $\varepsilon = -1$.

:::dimostrazione
Par la règle de produit $R'(p) = q(p) + p\,q'(p)$. La factorisation de $q(p)$ donne
$$
R'(p) = q(p) \left( 1 + \frac{p}{q(p)}\,q'(p) \right) = q(p)\,\big( 1 + \varepsilon(p) \big) ,
$$
parce que l’expression $\dfrac{p}{q(p)}\,q'(p)$ est l’élasticité de la demande par rapport aux prix.
:::
::::

## Théorèmes de Fermat et de Rolle, théorème des accroissements finis<span id="fermats-rolles-and-lagranges-theorems"></span>

::::teorema{#teorema-di-fermat titolo="Théorème de Fermat"}
Soit $f$ défini sur un intervalle $I$ et que $x_0$ un point intérieur de $I$ où $f$ a un maximum ou un minimum local, soit $f(x_0) \geq f(x)$, ou $f(x_0) \leq f(x)$, pour chaque $x$ près de $x_0$. Si $f$ est dérivable à $x_0$, alors
$$
f'(x_0) = 0 .
$$
Les points où la dérivée est zéro sont appelés **points fixes**. Par le théorème, un maximum ou un minimum local intérieur d’une fonction dérivable se produit à un point stationnaire. La condition est *nécessaire* mais *pas suffisant*. Par exemple, $f(x) = x^3$ satisfait $f'(0) = 0$ et n’a ni maximum ni minimum à $0$.

::grafico{f="x^3" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-4 ymax=4 titolo="Le graphique de $x^3$ a une tangente horizontale à $0$ parce que $f'(0) = 0$. La fonction augmente, donc $0$ n’est ni un point maximum ni un point minimum"}

:::dimostrazione
Supposons que la fonction ait un maximum local à $x_0$. La preuve d’un minimum local est analogue. Pour les petits $h$, $f(x_0 + h) - f(x_0) \leq 0$. Pour $h > 0$, le taux d’accroissement est donc $\leq 0$, et sa limite à droite, qui est $f'(x_0)$, est $\leq 0$. Pour $h < 0$, le taux d’accroissement est $\geq 0$, car le numérateur et le dénominateur sont à la fois non positifs et sa limite à gauche, encore une fois $f'(x_0)$, est $\geq 0$. Les deux inégalités donnent ensemble $f'(x_0) = 0$.
:::
::::

::::teorema{#teorema-di-lagrange titolo="Théorème de Rolle et théorème des accroissements finis"}
Soit $f$ une fonction continue sur $[a, b]$ et dérivable sur $(a, b)$.

- **Théorème des accroissements finis** : il y a un point $c \in (a, b)$ tel que $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
- **Théorème de Rolle** : si $f(a) = f(b)$ est aussi en place, il y a un point $c \in (a, b)$ tel que $f'(c) = 0$.

Le théorème des accroissements finis indique qu’au moins une tangente a la même pente que la sécante à travers les paramètres. Le théorème de Rolle est le cas où la sécante est horizontal. Le lien entre le signe de la dérivée et la monotonicité, indiqué ci-après, découle du théorème moyen de la valeur. Pour $f(x) = x^3$ sur $[0, 2]$, la pente moyenne est $\dfrac{8 - 0}{2} = 4$. Le fait de résoudre $3c^2 = 4$ donne $c = \dfrac{2}{\sqrt{3}} \approx 1{,}15$.

::grafico{f="x^3;4*x-3.0792" segmenti="0,0,2,8" punti="0,0,pieno;2,8,pieno;1.1547,1.5396,pieno" xmin=-1 xmax=3 ymin=-2 ymax=10 legenda="y = x^3;y = 4x - \dfrac{16}{3\sqrt{3}}" titolo="Pour $x^3$ sur $[0, 2]$, la sécante en tirets passant par $(0, 0)$ et $(2, 8)$ a la pente $4$. La tangente à $c = \dfrac{2}{\sqrt{3}}$ a la même pente et est parallèle au secant"}

::grafico{f="x*(x-3)^2" segmenti="-0.5,4,2.5,4" punti="0,0,pieno;3,0,pieno;1,4,pieno" xmin=-1 xmax=4 ymin=-1 ymax=6 titolo="La fonction $x\,(x - 3)^2$ est égale à $0$ à $0$ et à $3$. Par le théorème de Rolle, il a une tangente horizontale au point intérieur $c = 1$, où sa valeur est $4$"}

:::dimostrazione
Le théorème de Rolle est prouvé en premier. Puisque $f$ est continu sur $[a, b]$, par le **théorème de valeur extrême** $f$ atteint une valeur maximale $M$ et une valeur minimale $m$ sur $[a, b]$.

- Si $M = m$, la fonction est constante sur $[a, b]$, donc $f'(c) = 0$ pour chaque $c \in (a, b)$.
- Si $M > m$, au moins une des deux valeurs diffère de $f(a) = f(b)$, il est donc atteint à un point $c$ à l’intérieur de l’intervalle. Le point $c$ est un extrémum local intérieur et $f$ est dérivable à $c$, donc par **Théorème de Fermat** $f'(c) = 0$.

Pour le théorème des accroissements finis, définir
$$
g(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}\,(x - a) ,
$$
la différence entre $f$ et la droite de séparation par $(a, f(a))$ et $(b, f(b))$. La fonction $g$ est continue sur $[a, b]$ et dérivable sur $(a, b)$, car c’est la somme de $f$ et un polynôme de degré un. De plus, $g(a) = 0$ et $g(b) = f(b) - f(a) - \bigl( f(b) - f(a) \bigr) = 0$. Les hypothèses de **Théorème de Rolle** sont donc satisfaites, et il y a $c \in (a, b)$ avec $g'(c) = 0$. Depuis
$$
g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a} ,
$$
la condition $g'(c) = 0$ donne $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::
::::

:::richiamo{titolo="Théorème des bornes atteintes"}
Si $f$ est continu sur l’intervalle fermé et limité $[a, b]$, alors $f$ atteint un maximum et un minimum sur $[a, b]$.
:::

:::richiamo{titolo="Théorème de Fermat"}
Si $x_0$ est un point intérieur de maximum local ou minimum pour $f$ et $f$ est dérivable à $x_0$, alors $f'(x_0) = 0$.
:::

::::teorema{#monotonia-e-derivata titolo="Signe de la dérivée et sens de variation"}
Soit $f$ une fonction dérivable sur un intervalle $I$.

- Si $f'(x) > 0$ pour chaque $x \in I$, alors $f$ augmente sur $I$.
- Si $f'(x) < 0$ pour chaque $x \in I$, alors $f$ est décroissante sur $I$.
- Si $f'(x) = 0$ pour chaque $x \in I$, alors $f$ est constant sur $I$.

Ce critère identifie les intervalles d’augmentation et de diminution lors de la conception d’un graphique. L’hypothèse selon laquelle $I$ est un intervalle est nécessaire. Par exemple, $\dfrac{1}{x}$ a une dérivée négatif sur son domaine, mais il ne diminue pas sur l’ensemble du domaine parce que $\dfrac{1}{-1} < \dfrac{1}{1}$.

::grafico{f="x^3-3*x;3*x^2-3" punti="-1,2,pieno;1,-2,pieno" segmenti="-1,0,-1,2;1,0,1,-2" xmin=-3 xmax=3 ymin=-4 ymax=6 legenda="y = x^3 - 3x;y = 3x^2 - 3" titolo="La dérivée $3x^2 - 3$ est positif pour $x < -1$ et pour $x > 1$, où $x^3 - 3x$ augmente, et est négatif sur $(-1, 1)$, où $x^3 - 3x$ diminue"}

:::dimostrazione
Soit $x_1 < x_2$ deux points de $I$. Puisque $I$ est un intervalle, $[x_1, x_2] \subseteq I$, donc $f$ est continu sur $[x_1, x_2]$ et dérivable sur $(x_1, x_2)$. Par le **théorème des accroissements finis** il y a $c \in (x_1, x_2)$ de telle sorte que
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
Le facteur $x_2 - x_1$ est positif, donc $f(x_2) - f(x_1)$ a le signe de $f'(c)$.

- Si $f' > 0$ sur $I$, alors $f(x_2) > f(x_1)$, donc $f$ augmente sur $I$.
- Si $f' < 0$ sur $I$, alors $f(x_2) < f(x_1)$, $f$ diminue sur $I$.
- Si $f' = 0$ sur $I$, alors $f(x_2) = f(x_1)$ ; puisque $x_1$ et $x_2$ sont deux points de $I$, $f$ est constant sur $I$.
:::
::::

:::richiamo{titolo="Théorème des accroissements finis"}
Si $f$ est continu sur $[a, b]$ et dérivable sur $(a, b)$, il y a $c \in (a, b)$ avec $f(b) - f(a) = f'(c)\,(b - a)$.
:::

## Règle de l’Hôpital<span id="de-lhôpitals-rule"></span>

:::teorema{#de-l-hopital titolo="Règle de L’Hôpital"}
Laisser les $f$ et $g$ être dérivables près de $x_0$, sauf éventuellement à $x_0$, avec $g'(x) \neq 0$. Supposons que la limite $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$ comporte la forme $\dfrac{0}{0}$ ou $\dfrac{\infty}{\infty}$ indéterminée. Si la limite du quotient des dérivées existe, alors
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)} .
$$
La règle s’applique également aux limites $x_0 = \pm\infty$ et aux limites unilatérales. Le numérateur et le dénominateur sont différenciés *séparément*, sans différencier le quotient lui-même. La règle peut être appliquée à nouveau lorsque le nouveau quotient a encore une forme indéterminée.
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2} = \lim_{x \to 0} \frac{e^{x} - 1}{2x} = \lim_{x \to 0} \frac{e^{x}}{2} = \frac{1}{2},
\qquad
\lim_{x \to +\infty} \frac{\ln x}{x} = \lim_{x \to +\infty} \frac{\dfrac{1}{x}}{1} = 0 .
$$
Le deuxième exemple confirme les taux de croissance relatifs discutés dans Limites et continuité. La preuve utilise une variante du théorème des accroissements finis. Voir le chapitre sur le calcul différentiel dans l’analyse mathématique 1.
:::

## Approximation linéaire

:::teorema{#approssimazione-lineare titolo="Approximation linéaire"}
Soit $f$ une fonction dérivable à $x_0$. Pour les petits $h$
$$
f(x_0 + h) \approx f(x_0) + f'(x_0)\,h ,
$$
et l’erreur divisée par $h$ tend vers $0$ comme $h \to 0$. Près de $x_0$, la droite tangente est donc approximative de la fonction. Le terme $f'(x_0)\,h$ est le **différentiel** de $f$ à $x_0$. Par exemple, $\sqrt{4{,}1} \approx \sqrt{4} + \dfrac{1}{2\sqrt{4}} \cdot 0{,}1 = 2{,}025$, comparé à la valeur $2{,}0248\ldots$. Pour une fonction de coût $C(q)$, la même formule donne $C(q + \Delta q) \approx C(q) + C'(q)\,\Delta q$, l’estimation en utilisant le coût marginal.

::grafico{f="sqrt(x);x/4+1" punti="4,2,pieno" xmin=-1 xmax=9 ymin=-1 ymax=4 legenda="y = \sqrt{x};y = \dfrac{x}{4} + 1" titolo="Près de $x_0 = 4$ le graphique de $\sqrt{x}$ et la tangente $y = \dfrac{x}{4} + 1$ se chevauchent presque, donc $\sqrt{4{,}1} \approx \dfrac{4{,}1}{4} + 1 = 2{,}025$"}
:::
