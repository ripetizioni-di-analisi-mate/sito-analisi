---
titolo: "Calcul différentiel et formule de Taylor"
sommario: "La dérivée comme limite du taux d’accroissement, les règles de dérivation et les théorèmes de Fermat, de Rolle et des accroissements finis. Applications de la règle de l’Hôpital et de la formule de Taylor."
---

## La dérivée

:::definizione{#derivata titolo="Dérivée et taux d’accroissement"}
Soit $f : A \to \mathbb{R}$. Soit $x_0$ un point intérieur à $A$. Le **taux d’accroissement** de $f$ en $x_0$ pour un accroissement $h \neq 0$ est
$$
\frac{f(x_0 + h) - f(x_0)}{h} ,
$$
la pente de la droite passant par les points $(x_0, f(x_0))$ et $(x_0 + h, f(x_0 + h))$ de la courbe représentative. $f$ est **dérivable** à $x_0$ si la limite suivante existe et est *finie* :
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}
= \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} ;
$$
les deux expressions coïncident avec la substitution $x = x_0 + h$. Si $f$ est dérivable en tout point d’un ensemble, la fonction $x \mapsto f'(x)$ est sa **fonction dérivée**. La dérivée mesure la vitesse de variation de $f$ au voisinage de $x_0$. Comme le montrent les théorèmes de ce chapitre, son signe permet d’étudier les variations de la fonction et d’en déterminer les maximums et les minimums.

::grafico{f="x^2;3*x-2" xmin=-1 xmax=3 ymin=-1.5 ymax=6 punti="1,1,pieno;2,4,pieno" segmenti="1,1,2,1;2,1,2,4" etichette="1.4,0.55,h;2.08,2.4,f(x₀ + h) − f(x₀)" titolo="Pour $f(x) = x^2$, $x_0 = 1$ et $h = 1$, le taux d’accroissement vaut $\dfrac{4 - 1}{1} = 3$. C’est la pente de la sécante $y = 3x - 2$ tracée en pointillés"}

:::

:::esempio{titolo="Dérivée de x² à partir de la définition"}
$$
\lim_{h \to 0} \frac{(x + h)^2 - x^2}{h}
= \lim_{h \to 0} \frac{2xh + h^2}{h}
= \lim_{h \to 0} (2x + h)
= 2x
$$
La limite existe et est finie pour chaque $x \in \mathbb{R}$, donc $f(x) = x^2$ est **dérivable** sur $\mathbb{R}$ et $f'(x) = 2x$.
:::

:::definizione{#derivate-laterali titolo="Dérivées à droite et à gauche"}
La **dérivée à droite** et la **dérivée à gauche** de $f$ en $x_0$ sont les limites à droite et à gauche du taux d’accroissement :
$$
f'_{+}(x_0) = \lim_{h \to 0^{+}} \frac{f(x_0 + h) - f(x_0)}{h} , \qquad
f'_{-}(x_0) = \lim_{h \to 0^{-}} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
$f$ est dérivable à $x_0$ *si et seulement si* les deux dérivées unidirectionnels existent, sont finis et **coïncident**. On les utilise aux points de raccordement des fonctions définies par morceaux et aux points où une valeur absolue change d’expression.
:::

:::definizione{#retta-tangente titolo="Tangente à la courbe représentative"}
Si $f$ est dérivable en $x_0$, la **droite tangente** à la courbe représentative de $f$ au point $(x_0, f(x_0))$ a pour équation
$$
y = f(x_0) + f'(x_0)\,(x - x_0) .
$$
Lorsque $h \to 0$, le point $(x_0 + h, f(x_0 + h))$ se rapproche de $(x_0, f(x_0))$ et la sécante passant par ces deux points tend vers la tangente. La pente de la sécante étant le taux d’accroissement, celle de la tangente vaut $f'(x_0)$. C’est le **sens géométrique** de la dérivée.

::cursore{tipo="secante" titolo="Pour $f(x) = x^2$, la sécante passant par $(1, 1)$ et $(1 + h, (1 + h)^2)$, en rouge, a pour pente le taux d’accroissement $2 + h$. Lorsque $h \to 0$, elle tend vers la tangente $y = 2x - 1$ tracée en pointillés, de pente $f'(1) = 2$"}

::grafico{f="x*x;2*x-1" xmin=-2.5 xmax=2.5 ymin=-1 ymax=5 punti="1,1" titolo="$y = x^2$. Au point $(1, 1)$, la tangente en pointillés a pour équation $y = 2x - 1$, car $f'(1) = 2$"}

:::

:::esempio{titolo="La vitesse instantanée comme dérivée"}
Une particule se déplace en ligne droite. $s(t)$ donne sa position à l’instant $t$. Entre les instants $t_0$ et $t_0 + h$, son déplacement vaut $s(t_0 + h) - s(t_0)$. Sa **vitesse moyenne** sur cet intervalle de temps est le taux d’accroissement
$$
\frac{s(t_0 + h) - s(t_0)}{h} .
$$
La **vitesse instantanée** à l’instant $t_0$ est la limite de la vitesse moyenne lorsque $h \to 0$, autrement dit la dérivée $v(t_0) = s'(t_0)$. De même, **accélération** est la dérivée de la vitesse, $a(t_0) = v'(t_0)$. Pour un corps en chute libre à partir du repos, la distance est $s(t) = \dfrac{1}{2}\, g\, t^2$, où $g$ est constant. Puisque la dérivée de $t^2$ est $2t$, la vitesse est $v(t) = g\,t$ et l’accélération est $a(t) = g$. Plus généralement, si une grandeur $y$ dépend d’une grandeur $x$, la dérivée $y'(x_0)$ est le **taux de variation** de $y$ par rapport à $x$ au point $x_0$. Par exemple, la puissance est la dérivée de l’énergie par rapport au temps, et le courant électrique est la dérivée de la charge par rapport au temps.
:::

## Dérivabilité et continuité

::::teorema{#derivabile-implica-continua titolo="Toute fonction dérivable est continue"}
Si $f$ est dérivable en $x_0$, alors $f$ est **continue** en $x_0$. C’est pourquoi l’étude de la différenciation commence par la continuité : à un moment où $f$ n’est *pas* continu, $f$ **n’est pas dérivable**.

:::dimostrazione
Pour $x \neq x_0$, l’identité est la suivante :
$$
f(x) - f(x_0) = \frac{f(x) - f(x_0)}{x - x_0} \cdot (x - x_0) .
$$
Lorsque $x \to x_0$, le premier facteur tend vers $f'(x_0)$ et le second vers $0$. D’après la règle de la **limite d’un produit**, $f(x) - f(x_0) \to f'(x_0) \cdot 0 = 0$, soit $f(x) \to f(x_0)$, ce qui exprime la continuité en $x_0$.
:::
::::

:::attenzione
L’implication ne s’inverse *pas* : $f(x) = |x|$ est **continu** à $0$ mais **n’est pas dérivable** à $0$. Le taux d’accroissement $\dfrac{|h|}{h}$ est égal à $1$ pour $h > 0$ et $-1$ pour $h < 0$, donc les dérivées à sens unique existent et sont **différents**.
:::

:::definizione{#punti-di-non-derivabilita titolo="Points d’angle, cuspes, points d’inflexion à tangente verticale"}
Soit $f$ une fonction continue à $x_0$ mais *non* dérivable à $x_0$. On classe ce point selon les limites à droite et à gauche du taux d’accroissement.

- **Point anguleux** : les dérivées à face unique existent, sont différents et *au moins un* est fini. Exemple : $f(x) = |x|$ en $0$, avec pour dérivées unilatérales $-1$ et $1$.
- **Point de rebroussement** : le taux d’accroissement tend vers $+\infty$ d’un côté et à $-\infty$ de l’autre. Exemple : $f(x) = \sqrt{|x|}$ à $0$ : le quotient est égal à $\dfrac{1}{\sqrt{h}}$ pour $h > 0$ et $-\dfrac{1}{\sqrt{-h}}$ pour $h < 0$.
- **Point d’inflexion à tangente verticale** : le taux d’accroissement tend vers $+\infty$ ou à $-\infty$ des deux côtés. Exemple : $f(x) = \sqrt[3]{x}$ en $0$, où le quotient $\dfrac{\sqrt[3]{h}}{h} = \dfrac{1}{\sqrt[3]{h^2}}$ tend vers $+\infty$. La tangente est la droite verticale $x = x_0$.

::grafico{f="abs(x)" xmin=-3 xmax=3 ymin=-0.8 ymax=3 punti="0,0" titolo="$y = |x|$ : point d’angle à $0$"}

::grafico{f="sqrt(abs(x))" xmin=-4 xmax=4 ymin=-0.6 ymax=2.4 punti="0,0" titolo="$y = \sqrt{|x|}$ : point de rebroussement à $0$"}

::grafico{f="sign(x)*abs(x)^(1/3)" xmin=-3 xmax=3 ymin=-2 ymax=2 punti="0,0" titolo="$y = \sqrt[3]{x}$ : point d’inflexion avec tangente verticale à $0$"}

:::

## Règles de dérivation

::::teorema{#regole-di-derivazione titolo="Dérivée d’une somme, d’un produit et d’un quotient"}
Si $f$ et $g$ sont dérivables à $x$, alors, avec $c \in \mathbb{R}$ :
$$
\begin{gathered}
(f + g)'(x) = f'(x) + g'(x), \qquad (c\,f)'(x) = c\, f'(x), \\[6pt]
(f\,g)'(x) = f'(x)\, g(x) + f(x)\, g'(x), \\[6pt]
\left( \frac{f}{g} \right)'(x) = \frac{f'(x)\, g(x) - f(x)\, g'(x)}{g(x)^2} \quad \text{si } g(x) \neq 0 .
\end{gathered}
$$
Avec ces règles et la table des dérivées élémentaires, chaque fonction construite avec les quatre opérations peut être différenciée *sans* revenir à la définition.

:::dimostrazione
Pour le produit, ajouter et soustraire $f(x)\,g(x+h)$ dans le numérateur du taux d’accroissement :
$$
\frac{f(x+h)\,g(x+h) - f(x)\,g(x)}{h}
= \frac{f(x+h) - f(x)}{h}\; g(x+h) + f(x)\; \frac{g(x+h) - g(x)}{h} .
$$
Comme $h \to 0$ le taux d’accroissement de $f$ tend vers $f'(x)$ et celui de $g$ à $g'(x)$ ; de plus $g$ est dérivable à $x$, donc **continue** à $x$, donc $g(x+h) \to g(x)$. Par le **algèbre des limites** l’expression tend vers $f'(x)\,g(x) + f(x)\,g'(x)$. Pour établir la règle de dérivation d’une somme, on décompose le taux d’accroissement en la somme de ceux de $f$ et de $g$. Pour un quotient, on applique la **règle du produit** à $f \cdot \dfrac{1}{g}$, en calculant la dérivée de $\dfrac{1}{g}$ par la règle de dérivation des fonctions composées.
:::
::::

:::richiamo{titolo="Toute fonction dérivable est continue"}
Si $f$ est dérivable en $x_0$, alors $f$ est continue en $x_0$.
:::

::::teorema{#derivata-della-composta titolo="Dérivée d’une fonction composée"}
Si $g$ est dérivable à $x$ et $f$ est dérivable à $g(x)$, alors $f \circ g$ est dérivable à $x$ et
$$
(f \circ g)'(x) = f'(g(x)) \cdot g'(x) .
$$
On dérive la **fonction extérieure** sans modifier son argument, puis on multiplie par la **dérivée de l’argument**. La dérivée de $e^{x^2}$ est donc $e^{x^2} \cdot 2x$. Pour plusieurs compositions successives, la règle s’applique **en chaîne**, de l’extérieur vers l’intérieur.

:::dimostrazione
Posons $y_0 = g(x)$. On écrit l’accroissement de $f$ comme le produit de l’accroissement de son argument par une fonction qui tend vers $f'(y_0)$. Cela évite de diviser par $g(x + h) - g(x)$, qui peut s’annuler. Définir
$$
\varphi(y) =
\begin{cases}
\dfrac{f(y) - f(y_0)}{y - y_0} & \text{si } y \neq y_0 \\[10pt]
f'(y_0) & \text{si } y = y_0
\end{cases}
$$
Puisque $f$ est dérivable à $y_0$, nous avons $\varphi(y) \to f'(y_0) = \varphi(y_0)$ comme $y \to y_0$, donc $\varphi$ est **continu** à $y_0$. De plus, pour chaque $y$ nous avons $f(y) - f(y_0) = \varphi(y)\,(y - y_0)$. Pour $y \neq y_0$, ceci découle de la définition de $\varphi$, et pour $y = y_0$, les deux membres sont zéro. Prise de $y = g(x + h)$ et division par $h \neq 0$ donne
$$
\frac{f(g(x + h)) - f(g(x))}{h} = \varphi(g(x + h)) \cdot \frac{g(x + h) - g(x)}{h} .
$$
La fonction $g$ est dérivable en $x$ et donc continue en $x$. Ainsi $g(x + h) \to y_0$ comme $h \to 0$. Puisque $\varphi$ est continu à $y_0$, nous avons $\varphi(g(x + h)) \to \varphi(y_0) = f'(g(x))$. Le deuxième facteur tend vers $g'(x)$. Par les **règles de calcul des limites**, le taux d’accroissement de $f \circ g$ tend vers $f'(g(x)) \cdot g'(x)$.
:::
::::

:::teorema{#derivata-dell-inversa titolo="Dérivée de la fonction réciproque"}
Soit $f$ une fonction bijective et **dérivable** en $x_0$, avec $f'(x_0) \neq 0$, dont la réciproque $f^{-1}$ est continue en $y_0 = f(x_0)$. $f^{-1}$ est ensuite dérivable à $y_0$ et
$$
(f^{-1})'(y_0) = \frac{1}{f'(x_0)} .
$$
Ce théorème permet de dériver les réciproques des fonctions usuelles. Pour $f(x) = \tan x$ et $y = \tan x$, on obtient
$$
(\arctan)'(y) = \frac{1}{1 + \tan^2 x} = \frac{1}{1 + y^2} .
$$
:::

:::teorema{#derivate-elementari titolo="Dérivées des fonctions usuelles"}
$$
\begin{array}{ll|ll}
f(x) & f'(x) & f(x) & f'(x) \\
\hline
x^{\alpha} & \alpha\, x^{\alpha - 1} & \cos x & -\sin x \\[6pt]
e^{x} & e^{x} & \tan x & \dfrac{1}{\cos^2 x} = 1 + \tan^2 x \\[6pt]
a^{x} & a^{x} \ln a & \arcsin x & \dfrac{1}{\sqrt{1 - x^2}} \\[6pt]
\ln x & \dfrac{1}{x} & \arccos x & -\dfrac{1}{\sqrt{1 - x^2}} \\[6pt]
\sin x & \cos x & \arctan x & \dfrac{1}{1 + x^2}
\end{array}
$$
La dérivée d’une fonction constante est **zéro**, puisque le taux d’accroissement est identiquement zéro. Chaque formule est valable aux *points intérieurs* de l’ensemble de définition. On obtient les dérivées de l’exponentielle, du logarithme et du sinus à partir de la définition et des **limites usuelles**. Par exemple,
$$
\frac{e^{x+h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} \to e^{x} .
$$
Les dérivées des fonctions réciproques découlent du théorème précédent.
:::

## Extrema et théorèmes des accroissements finis

:::definizione{#estremi-locali titolo="Maximum local et minimum local"}
$x_0 \in A$ est un **point de maximum local** de $f : A \to \mathbb{R}$ s’il existe un voisinage $U$ de $x_0$ tel que $f(x) \leq f(x_0)$ pour chaque $x \in U \cap A$ ; c’est un **point de minimum local** si l’inégalité opposée est maintenue. Un point absolu maximum ou minimum, c’est-à-dire que l’inégalité tient sur l’ensemble de $A$, est *aussi* local. La recherche des extrema locaux est l’un des objectifs du calcul différentiel. Le théorème de Fermat indique où les chercher.
:::

::::teorema{#teorema-di-fermat titolo="Théorème de Fermat"}
Si $x_0$ est un point local maximum ou minimum de $f$, intérieur au domaine, et $f$ est dérivable à $x_0$, alors $f'(x_0) = 0$. Les points où la dérivée s’annule sont appelés **points stationnaires**. Ce théorème ramène la recherche des extrema sur un intervalle à l’examen de plusieurs **candidats**, à savoir les points stationnaires, les points de non-dérivabilité et les extrémités de l’intervalle.

::grafico{f="sin(x)" xmin=-4 xmax=4 ymin=-1.6 ymax=1.6 punti="1.5708,1,pieno;-1.5708,-1,pieno" segmenti="0.6,1,2.54,1;-2.54,-1,-0.6,-1" titolo="$y = \sin x$ : au point maximal $\dfrac{\pi}{2}$ et au point minimum $-\dfrac{\pi}{2}$, la tangente est horizontale"}

:::dimostrazione
Soit $x_0$ un point maximum local ; pour le minimum, l’argument utilise les inégalités opposées. Puisque $x_0$ est intérieur au domaine, pour $|h|$ assez petit, le point $x_0 + h$ appartient au domaine et $f(x_0 + h) - f(x_0) \leq 0$. Pour $h > 0$, le taux d’accroissement a le numérateur $\leq 0$ et le dénominateur $> 0$, donc il est $\leq 0$ ; puisque la limite préserve les inégalités *au sens large*, comme $h \to 0^{+}$ on obtient $f'(x_0) \leq 0$. Pour $h < 0$, le quotient a le numérateur $\leq 0$ et le dénominateur $< 0$, c’est donc $\geq 0$, et comme $h \to 0^{-}$ on obtient $f'(x_0) \geq 0$. Il ressort des deux inégalités que $f'(x_0) = 0$.
:::
::::

:::attenzione
La condition $f'(x_0) = 0$ est *nécessaire* pour avoir un extremum local en un point intérieur, mais *non suffisante*. En effet, la dérivée de $f(x) = x^3$ s’annule en $0$ et, en $0$, la fonction **n’admet ni maximum local ni minimum local**, car elle est strictement croissante. De plus, $x_0$ doit être **intérieur** : $f(x) = x$ sur $[0, 1]$ a un maximum à $x = 1$ avec $f'(1) = 1 \neq 0$.
:::

::::teorema{#teorema-di-rolle titolo="Théorème de Rolle"}
Soit $f$ une fonction continue sur $[a, b]$ et dérivable sur $(a, b)$, avec $f(a) = f(b)$. Ensuite il existe $c \in (a, b)$ tel que $f'(c) = 0$. Entre deux points de même ordonnée sur la courbe, il existe donc un point où la courbe admet une **tangente horizontale**. Le théorème des accroissements finis se déduit du théorème de Rolle.

::grafico{f="x^3-4*x+1+0*sqrt(4-x^2)" xmin=-2.6 xmax=2.6 ymin=-3 ymax=5.5 punti="-2,1,pieno,A;2,1,pieno,B;-1.1547,4.0792,pieno,c₁;1.1547,-2.0792,pieno,c₂" segmenti="-2,1,2,1;-1.9,4.0792,-0.4,4.0792;0.4,-2.0792,1.9,-2.0792" titolo="$f(x) = x^3 - 4x + 1$ sur $[-2, 2]$ a $f(-2) = f(2) = 1$ : aux points $c = \pm\dfrac{2}{\sqrt{3}}$, la tangente est horizontale"}

:::dimostrazione
Comme $f$ est continue sur $[a, b]$, le **théorème des bornes atteintes** garantit que $f$ atteint sur $[a, b]$ son maximum $M$ et son minimum $m$.

- Si $M = m$, la fonction est **constante** sur $[a, b]$, donc $f'(c) = 0$ pour chaque $c \in (a, b)$.
- Si $M > m$, *au moins une* des deux valeurs est différente de $f(a) = f(b)$, elle est donc atteinte à un point $c$ intérieur à l’intervalle. Le point $c$ est un extrémum local intérieur et $f$ est dérivable à $c$, donc par **Théorème de Fermat** $f'(c) = 0$.
:::
::::

:::richiamo{titolo="Théorème des bornes atteintes"}
Si $f$ est continu sur $[a, b]$, alors $f$ atteint un maximum et un minimum sur $[a, b]$.
:::

::::teorema{#teorema-di-lagrange titolo="Théorème des accroissements finis"}
Soit $f$ une fonction continue sur $[a, b]$ et dérivable sur $(a, b)$. Ensuite il existe $c \in (a, b)$ tel que
$$
f'(c) = \frac{f(b) - f(a)}{b - a} .
$$
Le quotient de droite est la pente de la droite qui joint les deux extrémités de la courbe. Il existe donc un point où la tangente est **parallèle** à cette droite. Ce théorème relie le signe de la dérivée au sens de variation et fournit des estimations de la forme $|f(b) - f(a)| \leq K\,|b - a|$ lorsque $|f'| \leq K$ sur l’intervalle.

::grafico{f="sqrt(x)+0*sqrt(4-x);x/2+0*sqrt(x*(4-x));x/2+1/2" xmin=-0.5 xmax=5 ymin=-0.5 ymax=3 uguale=1 punti="0,0,pieno;4,2,pieno;1,1,pieno,c" titolo="$f(x) = \sqrt{x}$ sur $[0, 4]$ : la corde (en pointillés) a la pente $\dfrac{2 - 0}{4 - 0} = \dfrac{1}{2}$ et à $c = 1$ la tangente (rouge) est parallèle à la corde"}

:::dimostrazione
Définir la **fonction auxiliaire**
$$
g(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}\,(x - a) ,
$$
la différence entre $f$ et la fonction affine dont la courbe passe par les points $(a, f(a))$ et $(b, f(b))$. $g$ est continu sur $[a, b]$ et dérivable sur $(a, b)$, car il s’agit de la somme de $f$ et d’un polynôme de premier degré ; en outre $g(a) = 0$ et $g(b) = f(b) - f(a) - \bigl( f(b) - f(a) \bigr) = 0$. Les hypothèses de **Théorème de Rolle** sont donc **satisfait** et il existe $c \in (a, b)$ avec $g'(c) = 0$. Depuis
$$
g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a} ,
$$
de $g'(c) = 0$ il s’ensuit que $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::
::::

:::richiamo{titolo="Théorème de Rolle"}
Si $f$ est continu sur $[a, b]$, dérivable sur $(a, b)$ et $f(a) = f(b)$, alors il existe $c \in (a, b)$ avec $f'(c) = 0$.
:::

::::teorema{#teorema-di-cauchy titolo="Théorème des accroissements finis généralisé de Cauchy"}
Soient $f$ et $g$ deux fonctions continues sur $[a, b]$ et dérivables sur $(a, b)$. Ensuite il existe $c \in (a, b)$ tel que
$$
\bigl( f(b) - f(a) \bigr)\, g'(c) = \bigl( g(b) - g(a) \bigr)\, f'(c) .
$$
Si en outre $g'(x) \neq 0$ sur $(a, b)$, alors $g(b) \neq g(a)$ par **Théorème de Rolle** et l’égalité peut être écrit
$$
\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)} .
$$
Prise de $g(x) = x$ récupère le **théorème des accroissements finis**. Le théorème de Cauchy est une étape clé pour prouver la règle de L’Hôpital.

:::dimostrazione
La fonction
$$
h(x) = \bigl( f(b) - f(a) \bigr)\, g(x) - \bigl( g(b) - g(a) \bigr)\, f(x)
$$
est continu sur $[a, b]$ et dérivable sur $(a, b)$ car il s’agit d’une combinaison linéaire de $f$ et $g$. En développant les produits, on constate que la fonction prend la même valeur aux deux extrémités.
$$
h(a) = f(b)\, g(a) - g(b)\, f(a) = h(b) .
$$
Les hypothèses de la tenue **Théorème de Rolle**, il y a donc un point $c \in (a, b)$ avec $h'(c) = 0$. En d’autres termes,
$$
\bigl( f(b) - f(a) \bigr)\, g'(c) - \bigl( g(b) - g(a) \bigr)\, f'(c) = 0 ,
$$
qui donne la première égalité. Supposons maintenant que $g'(x) \neq 0$ soit sur $(a, b)$. Si $g(b) = g(a)$, le théorème de Rolle appliqué à $g$ donnerait un point dans $(a, b)$ où $g'$ s’annule, ce qui contredit l’hypothèse. Ainsi, $g(b) \neq g(a)$. La division par $g'(c)\, \bigl( g(b) - g(a) \bigr)$ donne la deuxième égalité.
:::
::::

## Conséquences du théorème des accroissements finis

::::teorema{#monotonia-e-derivata titolo="Monotonie et signe de la dérivée"}
Soit $f$ une fonction dérivable sur un intervalle $I$.

- $f'(x) \geq 0$ pour chaque $x \in I$ *si et seulement si* $f$ est **croissante** sur $I$ ; de même, $f'(x) \leq 0$ sur $I$ si et seulement si $f$ est **décroissante** sur $I$.
- Si $f'(x) > 0$ pour chaque $x \in I$, alors $f$ est **strictement croissante** sur $I$. Cette condition est *suffisante*, mais *non nécessaire*. En effet, $x^3$ est strictement croissante sur $\mathbb{R}$ et sa dérivée s’annule en $0$.

L’étude du signe de $f'$ permet de déterminer les intervalles de monotonie et, avec le théorème de Fermat, de classer les points stationnaires. On peut alors esquisser la courbe.

:::dimostrazione
Soit $f'(x) \geq 0$ sur $I$ et soit $x_1 < x_2$ dans $I$. Par le **théorème des accroissements finis** sur $[x_1, x_2]$, il existe $c \in (x_1, x_2)$ avec
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) \geq 0 ,
$$
$f(x_1) \leq f(x_2)$ et $f$ sont donc **croissante** sur $I$ ; si $f' > 0$ sur $I$, l’inégalité est stricte et la monotonicité est stricte. Réciproquement, supposons $f$ croissante sur $I$ et soit $x_0 \in I$. Pour tout $x \neq x_0$, le numérateur et le dénominateur du quotient $\dfrac{f(x) - f(x_0)}{x - x_0}$ sont de même signe. Le quotient est donc $\geq 0$ et sa limite $f'(x_0)$ est elle aussi $\geq 0$.
:::
::::

:::richiamo{titolo="Théorème des accroissements finis"}
Si $f$ est continu sur $[a, b]$ et dérivable sur $(a, b)$, il existe $c \in (a, b)$ avec $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::

::::teorema{#derivata-nulla-costante titolo="Dérivée nulle sur un intervalle"}
Si $f$ est dérivable sur un intervalle $I$ et $f'(x) = 0$ pour chaque $x \in I$, alors $f$ est **constante** sur $I$. Par conséquent, deux fonctions avec la même dérivée sur un intervalle diffèrent par une **constante** ; le calcul des primitives, traité dans le chapitre sur les intégrales, est basé sur ce fait.

:::dimostrazione
Soit $x_1 < x_2$ deux points de $I$. Par le **théorème des accroissements finis** sur $[x_1, x_2]$ il existe $c \in (x_1, x_2)$ avec $f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) = 0$, donc $f(x_1) = f(x_2)$. Les valeurs de $f$ à n’importe quel point coïncident, donc $f$ est **constante** sur $I$.
:::
::::

:::attenzione
L’hypothèse selon laquelle le domaine est un intervalle *ne peut pas* est abandonnée : $f(x) = \dfrac{|x|}{x}$ a une dérivée zéro à chaque point de $\mathbb{R} \setminus \{0\}$, égal $-1$ pour les arguments négatifs et $1$ pour les arguments positifs, donc il **n’est pas constant**. Le théorème applique *séparément* à chacun des deux intervalles $(-\infty, 0)$ et $(0, +\infty)$.
:::

:::teorema{#limite-della-derivata titolo="Limite de la dérivée"}
Soit $f$ une fonction continue à $x_0$ et **dérivable** dans un voisinage de $x_0$, sauf éventuellement à $x_0$. Si $f'(x) \to L \in \mathbb{R}$ comme $x \to x_0$, alors $f$ est dérivable aux $x_0$ et $f'(x_0) = L$ ; la version avec des limites à face unique donne les dérivées à face unique. Il est prouvé en appliquant le **théorème des accroissements finis** sur l’intervalle avec les paramètres $x_0$ et $x$. Ce critère est utilisé pour étudier la dérivation des fonctions à la pièce : on différencie chaque expression et calcule les limites latérales de la dérivée aux points de jonction. Si la limite de $f'$ n’existe pas, le critère **ne donne aucune information** et l’un d’eux reviennent au taux d’accroissement.
:::

:::definizione{#funzione-lipschitziana titolo="Continuité lipschitzienne"}
Une fonction $f : I \to \mathbb{R}$, où $I$ est un intervalle, est **Lipschitzienne** sur $I$ s’il y a une constante $K \geq 0$ telle que
$$
|f(x_1) - f(x_2)| \leq K\,|x_1 - x_2| \qquad \text{pour tout } x_1, x_2 \in I .
$$
Toute $K$ avec cette propriété est une **Constante de Lipschitz** pour $f$. Pour $x_1 \neq x_2$, la condition est $\left| \dfrac{f(x_1) - f(x_2)}{x_1 - x_2} \right| \leq K$, de sorte que les valeurs absolues des pentes de toutes les droites sécantes au graphique sont limitées par $K$. Une fonction Lipschitz est **continue** parce que $|f(x) - f(x_0)| \leq K\,|x - x_0|$ implique $f(x) \to f(x_0)$ comme $x \to x_0$. Une fonction Lipschitz n’a pas besoin d’être dérivable. Par exemple, $|x|$ est Lipschitz continu sur $\mathbb{R}$ avec $K = 1$ par l’inégalité $\bigl|\, |x_1| - |x_2| \,\bigr| \leq |x_1 - x_2|$, mais il n’est pas dérivable à $0$. La continuité lipschitzienne fait partie des hypothèses du théorème d’existence et d’unicité pour le problème de Cauchy.
:::

::::teorema{#lipschitzianita-e-derivata titolo="Dérivée bornée et continuité lipschitzienne"}
Soit $f$ une fonction dérivable sur un intervalle $I$ et laisser $K \geq 0$. $f$ est ensuite Lipschitz continu sur $I$ avec $K$ constant *si et seulement si*
$$
|f'(x)| \leq K \qquad \text{pour tout } x \in I .
$$
Ce critère réduit le problème de lier la dérivée. Comme $|\cos x| \leq 1$, la fonction $\sin x$ est Lipschitz continue sur $\mathbb{R}$ avec $K = 1$, ce qui donne $|\sin x_1 - \sin x_2| \leq |x_1 - x_2|$. La dérivée de $x^2$ est $2x$. Sa valeur absolue est limitée par $2$ sur $[-1, 1]$ et non limitée sur $\mathbb{R}$. $x^2$ est donc Lipschitz continu sur $[-1, 1]$ avec $K = 2$ et **n’est pas lipschitzienne** sur $\mathbb{R}$.

:::dimostrazione
Supposons que $|f'(x)| \leq K$ sur $I$ et que $x_1 < x_2$ soit des points dans $I$. Par le **théorème des accroissements finis** sur $[x_1, x_2]$ il existe $c \in (x_1, x_2)$ tel que $f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1)$, donc
$$
|f(x_2) - f(x_1)| = |f'(c)|\,|x_2 - x_1| \leq K\,|x_2 - x_1| .
$$
À l’inverse, supposons que $f$ soit Lipschitz continu avec $K$ constant et laisse $x_0 \in I$. Pour chaque $x \in I$ avec $x \neq x_0$, le taux d’accroissement satisfait $\left| \dfrac{f(x) - f(x_0)}{x - x_0} \right| \leq K$. Comme $x \to x_0$, le quotient tend vers $f'(x_0)$ et sa valeur absolue tend vers $|f'(x_0)|$. Comme une inégalité non-stricte est préservée dans la limite, $|f'(x_0)| \leq K$.
:::
::::

:::attenzione
Une fonction continue sur un intervalle fermé et limité *n’est pas nécessaire* soit Lipschitz continu. Pour $f(x) = \sqrt{x}$ sur $[0, 1]$, le taux d’accroissement aux points $0$ et $x > 0$ est
$$
\frac{\sqrt{x} - \sqrt{0}}{x - 0} = \frac{1}{\sqrt{x}} ,
$$
et tend vers $+\infty$ comme $x \to 0^{+}$. Ainsi, aucune constante $K$ ne satisfait à la définition. Conformément au critère, la dérivée $\dfrac{1}{2\sqrt{x}}$ n’est pas lié sur $(0, 1]$.
:::

## La règle de L’Hôpital

::::teorema{#de-l-hopital titolo="La règle de L’Hôpital"}
Soit $x_0 \in \mathbb{R} \cup \{\pm\infty\}$ et soit $U$ un voisinage de $x_0$. Si
$$
\begin{cases}
f \text{ et } g \text{ dérivable sur } U \setminus \{x_0\}, \text{ avec } g'(x) \neq 0 \text{ dans } U \setminus \{x_0\} \\[4pt]
f(x) \to 0 \text{ et } g(x) \to 0 \text{ lorsque } x \to x_0, \text{ ou } |f(x)| \to +\infty \text{ et } |g(x)| \to +\infty \\[4pt]
\displaystyle \lim_{x \to x_0} \frac{f'(x)}{g'(x)} = L \in \mathbb{R} \cup \{\pm\infty\}
\end{cases}
$$
alors
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = L .
$$
Il en va de même pour les limites unilatérales. La règle s’applique aux **formes indéterminées** $\dfrac{0}{0}$ et $\dfrac{\infty}{\infty}$. Les manipulations algébriques réduisent les $0 \cdot \infty$ et $\infty - \infty$ à ces formes, tandis que les formes exponentielles $1^{\infty}$, $0^{0}$ et $\infty^{0}$ peuvent être traitées en écrivant $f(x)^{g(x)} = e^{g(x) \ln f(x)}$. Nous prouvons la règle en utilisant le théorème des accroissements finis de Cauchy pour la forme $\dfrac{0}{0}$ avec $x_0$ fini. La règle de L’Hôpital prouve également le **croissances comparées** énoncé dans le chapitre sur les limites.

:::dimostrazione
Soit $x_0 \in \mathbb{R}$, avec $f(x) \to 0$ et $g(x) \to 0$ comme $x \to x_0$. La limite du quotient est indépendante des valeurs de la fonction à $x_0$, donc nous pouvons définir $f(x_0) = g(x_0) = 0$. Cela rend $f$ et $g$ **continues** à $x_0$. Prendre $x \in U$ avec $x > x_0$. Les deux fonctions sont continues sur $[x_0, x]$ et dérivables sur $(x_0, x)$, où $g'$ ne s’annule jamais. Par **Théorème des accroissements finis généralisé de Cauchy**, il existe $c_x \in (x_0, x)$ de telle sorte que
$$
\frac{f(x)}{g(x)} = \frac{f(x) - f(x_0)}{g(x) - g(x_0)} = \frac{f'(c_x)}{g'(c_x)} .
$$
Soit $V$ un voisinage de $L$, c’est-à-dire un intervalle $(L - \varepsilon, L + \varepsilon)$ si $L$ est fini ou une demi-droite si $L = \pm\infty$. Par l’hypothèse de la limite de $\dfrac{f'}{g'}$, il y a un $\delta > 0$ tel que $\dfrac{f'(t)}{g'(t)} \in V$ pour chaque $t$ satisfaisant $0 < |t - x_0| < \delta$. Si $x_0 < x < x_0 + \delta$, alors $c_x$ satisfait aussi $x_0 < c_x < x_0 + \delta$, alors
$$
\frac{f(x)}{g(x)} = \frac{f'(c_x)}{g'(c_x)} \in V .
$$
Par définition d’une limite, $\dfrac{f(x)}{g(x)} \to L$ comme $x \to x_0^{+}$. Pour $x < x_0$, le même argument sur $[x, x_0]$ donne la même limite à partir de la gauche. Ainsi, la limite comme $x \to x_0$ existe et égale $L$. Le cas $x_0 = \pm\infty$ se réduit à celui qui vient d’être prouvé par la substitution $x = \dfrac{1}{t}$. Le cas $\dfrac{\infty}{\infty}$ découle également du théorème moyen de valeur de Cauchy avec une estimation plus longue, que nous omettons.
:::
::::

:::richiamo{titolo="Théorème des accroissements finis généralisé de Cauchy"}
Si $f$ et $g$ sont continus sur $[a, b]$ et dérivables sur $(a, b)$, avec $g'(x) \neq 0$ sur $(a, b)$, il existe $c \in (a, b)$ tel que $\dfrac{f'(c)}{g'(c)} = \dfrac{f(b) - f(a)}{g(b) - g(a)}$.
:::

:::esempio
Comme $x \to +\infty$, le rapport $\dfrac{x}{e^{x}}$ est de la forme $\dfrac{\infty}{\infty}$, avec $f$ et $g$ dérivables et $g'(x) = e^{x} \neq 0$. Comme le rapport des dérivées satisfait
$$
\lim_{x \to +\infty} \frac{1}{e^{x}} = 0 ,
$$
les théorèmes **est applicable** et $\displaystyle\lim_{x \to +\infty} \frac{x}{e^{x}} = 0$.
:::

:::attenzione
Le théorème exige *toutes* ses hypothèses.

- Si le rapport n’est *pas* une forme indéterminée, le remplacer par le rapport des dérivées **modifie le résultat** : $\displaystyle\lim_{x \to 0} \frac{x + 1}{x + 2} = \frac{1}{2}$, alors que le rapport des dérivées est égal à $1$.
- Si la limite de $\dfrac{f'}{g'}$ n’existe pas, le théorème **ne s’applique pas** et la limite doivent être calculés d’une autre manière : comme $x \to +\infty$, nous avons $\dfrac{x + \sin x}{x} \to 1$, alors que le rapport des dérivées $\dfrac{1 + \cos x}{1}$ n’a pas de limite.
:::

## Dérivées d’ordre supérieur

:::definizione{#derivate-successive titolo="Dérivées d’ordre supérieur et classes de régularité"}
Si la fonction dérivée $f'$ est elle-même dérivable, sa dérivée $f'' = (f')'$ est la **dérivée seconde** de $f$ ; itération, on définit le $n$-ème dérivée $f^{(n)}$, avec la convention $f^{(0)} = f$. $f$ est **de la classe** $C^{n}$ sur un intervalle s’il est différent $n$ fois et $f^{(n)}$ est continu ; il est de classe $C^{\infty}$ s’il a des dérivées de *chaque* ordre. Les fonctions élémentaires sont $C^{\infty}$ aux points intérieurs de leur domaine. Le seconde dérivée est utilisé dans l’étude de la concavité, traitée dans le chapitre sur le croquis de courbe ; les dérivées de l’ordre supérieur construisent le polynôme Taylor.
:::

:::esempio
Pour $f(x) = \sin x$, nous avons $f'(x) = \cos x$, $f''(x) = -\sin x$, $f'''(x) = -\cos x$, $f^{(4)}(x) = \sin x$, et à partir de là sur les dérivées répéter avec la période $4$. A $x = 0$, ils sont égaux à $0, 1, 0, -1$, puis à nouveau à $0, 1, 0, -1$ : ce sont les coefficients qui apparaissent dans le **Développement de Maclaurin** du sinus.
:::

## Formule de Taylor

:::teorema{#formula-di-taylor titolo="Formule de Taylor avec reste de Peano"}
Soit $f$ une fonction dérivable $n$ fois à $x_0$. Puis, comme $x \to x_0$,
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + o\bigl((x - x_0)^n\bigr) .
$$
Le polynomial $T_n(x) = \displaystyle\sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k$ est le **Polynôme de Taylor** de l’ordre $n$ de $f$ centré sur $x_0$ ; pour $x_0 = 0$, on parle de la formule **Mélaurin** et du polynomial. Le reste de $o\bigl((x - x_0)^n\bigr)$ indique que l’erreur tend vers $0$ plus rapidement que $(x - x_0)^n$, donc le polynôme environ $f$ près de $x_0$ jusqu’à une erreur qui est négligeable par rapport à la dernière puissance écrite. Pour $n = 1$, la formule devient $f(x) = f(x_0) + f'(x_0)(x - x_0) + o(x - x_0)$, l’approximation par **droite tangente**. Cette forme du reste est utilisée pour calculer les limites ; la preuve applique la règle de L’Hôpital à plusieurs reprises au rapport $f(x) - T_n(x)$-$(x - x_0)^n$ et est omise.

::cursore{tipo="taylor" funzione="exp" titolo="$y = e^x$ avec le polynôme de Maclaurin $T_n(x) = 1 + x + \dfrac{x^2}{2} + \dots + \dfrac{x^n}{n!}$ (désorcelé) : près de $0$, l’approximation s’améliore avec l’ordre $n$ augmente"}

:::

:::teorema{#resto-di-lagrange titolo="Formule de Taylor avec reste de Lagrange"}
Soit $f$ une fonction $n + 1$ fois dérivable sur un intervalle $I$ et soient $x_0, x \in I$ avec $x \neq x_0$. Ensuite, il existe $c$ *strictement* entre $x_0$ et $x$ de sorte que
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}\,(x - x_0)^{n+1} .
$$
Pour $n = 0$, on retrouve le **théorème des accroissements finis**. Le point $c$ n’est *pas* connu ; cependant, si $|f^{(n+1)}| \leq K$ sur $I$, la formule donne l’estimation
$$
\bigl| f(x) - T_n(x) \bigr| \leq \frac{K}{(n+1)!}\,|x - x_0|^{n+1} ,
$$
qui est utilisé pour calculer des valeurs approximatives d’une fonction avec une **erreur contrôlée**.
:::

:::teorema{#sviluppi-di-mclaurin titolo="Développements de Maclaurin des fonctions usuelles"}
Comme $x \to 0$ :
$$
\begin{gathered}
e^{x} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots + \frac{x^n}{n!} + o(x^n) , \\[6pt]
\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} + o(x^6) , \qquad
\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^5) , \\[6pt]
\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3) , \qquad
(1 + x)^{\alpha} = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}\,x^2 + o(x^2) , \\[6pt]
\frac{1}{1 - x} = 1 + x + x^2 + \dots + x^n + o(x^n) , \qquad
\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} + o(x^6) .
\end{gathered}
$$
Chaque développement s’obtient à partir de **Formule de Taylor** en calculant les dérivées successives en $0$. Les termes suivants obéissent à la même règle. Pour le sinus et l’arctangente, *seules* apparaissent les puissances impaires, avec des signes alternés. Pour le cosinus, seules apparaissent les puissances paires. Arrêté au premier ordre utile, les extensions donnent les **limites usuelles** : $\sin x = x + o(x)$ est équivalent à $\dfrac{\sin x}{x} \to 1$.

::grafico{f="cos(x);1-x^2/2;1-x^2/2+x^4/24" xmin=-5 xmax=5 ymin=-2 ymax=2 titolo="$y = \cos x$ avec $T_2(x) = 1 - \dfrac{x^2}{2}$ (en pointillés) et $T_4(x) = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$ (en rouge). La fonction cosinus est paire et ses polynômes de Maclaurin ne contiennent que des puissances paires"}

:::

:::definizione{#algebra-degli-o-piccolo titolo="Règles de calcul sur les petits o"}
Dans les calculs comme $x \to 0$ les autres se combinent selon des règles fixes ($m, n$ nombre entiers positifs, $c \neq 0$) :
$$
\begin{gathered}
o(x^n) + o(x^n) = o(x^n) , \qquad c \cdot o(x^n) = o(x^n) , \\[6pt]
x^m \cdot o(x^n) = o(x^{m+n}) , \qquad o(x^m) \cdot o(x^n) = o(x^{m+n}) , \\[6pt]
o(x^m) = o(x^n) \quad \text{pour } m > n .
\end{gathered}
$$
Chaque égalité est lue *de gauche à droite* : la somme de deux quantités négligeables par rapport à $x^n$ est négligeable par rapport à $x^n$, et également pour les autres. La dernière règle **diminue l’ordre** d’un reste pour la correspondre aux autres termes. Dans les fonctions composites on remplace l’**expansion de la fonction interne** par la variable de l’expansion externe, comme le montrent les exemples travaillés sur les expansions des fonctions composites.
:::

:::esempio{titolo="Calcul d’une limite avec la formule de Taylor"}
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2}
= \lim_{x \to 0} \frac{\left( 1 + x + \dfrac{x^2}{2} + o(x^2) \right) - 1 - x}{x^2}
= \lim_{x \to 0} \frac{\dfrac{x^2}{2} + o(x^2)}{x^2}
= \frac{1}{2}
$$
Les termes $1$ et $x$ de l’extension **annuler** avec ceux soustraits, donc le premier terme restant dans le numérateur est $\dfrac{x^2}{2}$ ; puisque $\dfrac{o(x^2)}{x^2} \to 0$, la limite est $\dfrac{1}{2}$.
:::

:::attenzione
L’ordre de l’expansion doit être choisi de manière à ce qu’un terme *non nul* reste dans le numérateur. Dans la limite $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3}$, l’extension $\sin x = x + o(x)$ ne laisse que $o(x)$ dans le numérateur, qui est l’information **insuffisant** par rapport à $x^3$ ; avec $\sin x = x - \dfrac{x^3}{6} + o(x^3)$, le numérateur devient $-\dfrac{x^3}{6} + o(x^3)$ et la limite est égale à $-\dfrac{1}{6}$.
:::
