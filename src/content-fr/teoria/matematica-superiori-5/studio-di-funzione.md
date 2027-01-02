---
titolo: "Extremums, points d’inflexion et tracé de courbes"
sommario: "Utiliser la dérivée première pour rechercher les extremums et la dérivée seconde pour étudier la convexité et les points d’inflexion. Mener une étude complète de fonction et tracer sa courbe. Résoudre des problèmes d’optimisation, étudier graphiquement des équations à paramètre et approcher numériquement les solutions d’une équation."
---

## Maxima et minima

:::definizione{#massimi-minimi-assoluti titolo="Maximum absolu et minimum absolu"}
Soit $f$ une fonction avec le domaine $D$, et que $x_0$ soit un point dans $D$. Le nombre $f(x_0)$ est le **maximum absolu** de $f$ si
$$
f(x) \leq f(x_0) \qquad \text{pour tout } x \in D ,
$$
et dans ce cas, $x_0$ est appelé un point de maximum absolu. L’inégalité $f(x) \geq f(x_0)$ définit le **minimum absolu** et un point de minimum absolu. Le maximum, s’il existe, est un seul nombre, bien que la fonction puisse l’atteindre à plus d’un point. Par exemple, $f(x) = \sin x$ a un maximum absolu de $1$, atteint à chaque point $x = \dfrac{\pi}{2} + 2k\pi$, et un minimum absolu de $-1$. La fonction $f(x) = x^2$ a un minimum absolu de $0$, atteint à $x = 0$, et n’a pas de maximum car elle prend des valeurs arbitrairement grandes.
:::

:::definizione{#massimi-minimi-relativi titolo="Maximum local et minimum local"}
Un maximum local compare la valeur à $x_0$ seulement avec les valeurs à des points proches de $x_0$. Un point $x_0$ de $D$ est un **point de la limite locale maximale** de $f$ s’il existe un voisinage $I(x_0)$ tel que
$$
f(x) \leq f(x_0) \qquad \text{pour tout } x \in I(x_0) \cap D .
$$
De même, l’inégalité $f(x) \geq f(x_0)$ définit un **point de minimum local**. Maxima et les minima sont collectivement appelés **extrême**. Chaque maximum absolu est aussi un maximum local, alors qu’un maximum local n’est pas nécessaire. La fonction $f(x) = x^3 - 6x^2 + 9x$ a un maximum local à $x = 1$, avec $f(1) = 4$, car près de $1$ ses valeurs sont inférieures à $4$. Ce maximum n’est pas absolu car, par exemple, $f(5) = 20$.

::grafico{f="x^3-6*x^2+9*x" punti="1,4,pieno;3,0,pieno;5,20,pieno" segmenti="1,0,1,4;5,0,5,20" xmin=-1 xmax=6 ymin=-3 ymax=21 titolo="La fonction $f(x) = x^3 - 6x^2 + 9x$ a un maximum local à $(1, 4)$ et un minimum local à $(3, 0)$. Ni l’absolu, puisque, par exemple, $f(5) = 20 > 4$"}

:::

:::richiamo{titolo="Théorème de Fermat"}
Soit $f$ une fonction définie sur un intervalle $I$, et soit $x_0$ un point intérieur de $I$ où la fonction atteint un maximum ou un minimum local. Si $f$ est dérivable à $x_0$, alors $f'(x_0) = 0$.
:::

:::osservazione{#punti-stazionari titolo="Points stationnaires et candidats aux extremums"}
Un point $x_0$ où $f'(x_0) = 0$ est appelé **point fixe** parce que la tangente au graphique est horizontale là. Par le théorème de Fermat, un point intérieur où $f$ est dérivable peut être un *seulement si* extrême, la dérivée est zéro là. Par conséquent, pour une fonction définie sur un intervalle, les candidats pour les extrèmes sont

- points fixes à l’intérieur de l’intervalle,
- points intérieurs où $f$ n’est pas dérivable,
- les paramètres de l’intervalle qui appartiennent au domaine.

Les trois cas se produisent. Pour $f(x) = x^3 - 6x^2 + 9x$, la dérivée est $f'(x) = 3x^2 - 12x + 9 = 3\,(x - 1)(x - 3)$, de sorte que les points fixes sont $x = 1$ et $x = 3$. La fonction $|x|$ a un minimum à $0$, où elle n’est pas dérivable. La fonction $f(x) = x$ sur l’intervalle $[0, 2]$ atteint son maximum au point final $x = 2$, où sa dérivée est égale à $1$. Les points énumérés ne sont que des candidats. Les tests suivants déterminent s’ils sont extrêmes.
:::

## Déterminer les extremums à l’aide de la dérivée première

:::richiamo{titolo="Critère de monotonie"}
Soit $f$ une fonction continue sur un intervalle $I$ et dérivable aux points intérieurs de $I$. Si $f'(x) > 0$ à chaque point intérieur, alors $f$ est strictement croissante sur $I$. Si $f'(x) < 0$ à chaque point intérieur, alors $f$ est strictement décroissante sur $I$.
:::

:::teorema{#criterio-derivata-prima titolo="Critère de la dérivée première"}
Soit $f$ une fonction continue sur un intervalle $(a, b)$ contenant $x_0$ et dérivable sur $(a, b)$, sauf éventuellement à $x_0$.

- Si $f'(x) > 0$ sur $(a, x_0)$ et $f'(x) < 0$ sur $(x_0, b)$, alors $x_0$ est un point de **maximum local**.
- Si $f'(x) < 0$ sur $(a, x_0)$ et $f'(x) > 0$ sur $(x_0, b)$, alors $x_0$ est un point de **minimum local**.
- Si $f'$ a le même signe sur $(a, x_0)$ et sur $(x_0, b)$, alors $x_0$ n’est *pas* un extrémum.

Dans le premier cas, le test de monotonicité montre que $f$ augmente sur $(a, x_0]$ et diminue sur $[x_0, b)$, donc $f(x) < f(x_0)$ pour chaque $x \neq x_0$ dans l’intervalle. Les autres cas sont similaires. Pour appliquer le test, utilisez un tableau de bord pour la dérivée. Pour $f(x) = x^3 - 6x^2 + 9x$, la dérivée est $f'(x) = 3\,(x - 1)(x - 3)$, et

| | $x < 1$ | $1 < x < 3$ | $x > 3$ |
| --- | --- | --- | --- |
| $f'(x)$ | $+$ | $-$ | $+$ |
| $f$ | croissante | décroissante | croissante |

$x = 1$ est donc un point de maximum local, avec $f(1) = 4$, et $x = 3$ est un point de minimum local, avec $f(3) = 0$.
:::

:::esempio{titolo="Un minimum lorsque la fonction n’est pas dissociable"}
La fonction $f(x) = \sqrt[3]{x^2}$ est continue sur $\mathbb{R}$ et pour $x \neq 0$ a dérivée
$$
f'(x) = \frac{2}{3\sqrt[3]{x}} .
$$
La dérivée est négatif pour $x < 0$ et positif pour $x > 0$. Par le premier test dérivée, $x = 0$ est donc un point de **minimum local**, avec $f(0) = 0$, même si à $0$ la fonction n’est pas dérivable. Comme le montre le chapitre sur les dérivées, le graphique a une point de rebroussement à l’origine.
:::

:::attenzione
Un point stationnaire n’est *pas* nécessairement un extrémum. La fonction $f(x) = x^3$ satisfait $f'(0) = 0$, mais $f'(x) = 3x^2$ est positive des deux côtés de $0$. Lors du premier test dérivée, $x = 0$ n’est pas un extrémum. En effet, $x^3$ augmente sur l’ensemble de $\mathbb{R}$.
:::

## Maxima et minima absolus

:::richiamo{titolo="Théorème des bornes atteintes"}
Soit $f$ une fonction continue sur l’intervalle fermé et limité $[a, b]$. $f$ atteint alors un maximum absolu et un minimum absolu sur $[a, b]$.
:::

:::teorema{#estremi-intervallo-chiuso titolo="Maximum et minimum absolus sur un intervalle fermé"}
Soit $f$ une fonction continue sur $[a, b]$ et dérivable sur $(a, b)$, sauf à quelques points. Par le théorème de la valeur extrême, le maximum absolu et minimum de $f$ sur $[a, b]$ existent et sont atteints parmi les points énumérés ci-dessous.

- les paramètres $a$ et $b$,
- les points fixes de $f$ en $(a, b)$,
- les points de $(a, b)$ où $f$ n’est pas dérivable.

En effet, un extrémum absolu atteint à un point intérieur où $f$ est dérivable est aussi un extrémum local, et par le théorème de Fermat ce point est stationnaire. Pour trouver le maximum et le minimum, évaluer $f$ à chacun de ces points et comparer les valeurs. Pour $f(x) = x^3 - 6x^2 + 9x$ sur $[-1, 4]$, les points fixes sont $1$ et $3$, et
$$
f(-1) = -16 ,
\qquad
f(1) = 4 ,
\qquad
f(3) = 0 ,
\qquad
f(4) = 4 .
$$
Le maximum absolu est donc $4$, atteint à $x = 1$ et $x = 4$, et le minimum absolu est $-16$, atteint à $x = -1$.

::grafico{f="x^3-6*x^2+9*x+0*sqrt((x+1)*(4-x))" punti="-1,-16,pieno;1,4,pieno;3,0,pieno;4,4,pieno" segmenti="-1,0,-1,-16;4,0,4,4" xmin=-2 xmax=5 ymin=-18 ymax=6 titolo="Sur $[-1, 4]$, la fonction $x^3 - 6x^2 + 9x$ a un maximum de $4$, atteint à $x = 1$ et au point d’évaluation $x = 4$, et un minimum de $-16$, atteint à l’point d’évaluation $x = -1$"}

:::

:::teorema{#unico-punto-stazionario titolo="Extremums absolus sur un intervalle quelconque"}
Soit $f$ une fonction dérivable sur un intervalle $I$, qui peut être ouvert ou non, et soit $x_0$ un point intérieur de $I$ tel que $f'(x) < 0$ pour $x < x_0$ et $f'(x) > 0$ pour $x > x_0$, avec $x$ dans $I$. $x_0$ est alors le point de **minimum absolu** de $f$ sur $I$. Si les signes sont inversés, $x_0$ est le point de maximum absolu.

Par le test de monotonicité, $f$ diminue sur toute la partie de $I$ à gauche de $x_0$ et augmente sur toute la partie à droite, donc aucune valeur n’est inférieure à $f(x_0)$. Ce théorème s’applique lorsque l’intervalle n’est pas fermé et que le théorème de valeur extrême ne peut pas être utilisé. Pour $f(x) = x^2 + \dfrac{16}{x}$ sur $(0, +\infty)$, la dérivée est
$$
f'(x) = 2x - \frac{16}{x^2} = \frac{2\,(x^3 - 8)}{x^2} ,
$$
qui est négatif pour $0 < x < 2$ et positif pour $x > 2$. Le minimum absolu est donc $f(2) = 4 + 8 = 12$.
:::

## Convexité et points d’inflexion

:::definizione{#concavita titolo="Fonctions convexes et fonctions concaves"}
Le graphique de $x^2$ se trouve au-dessus de chacune de ses droites tangente, tandis que le graphique de $-x^2$ se trouve au-dessous de chacune de ses droites tangente. Soit $f$ une fonction dérivable sur un intervalle $I$. Le graphique de $f$ est **concavez-vous** sur $I$ si à chaque point de $I$ le graphique se trouve sur ou au-dessus de la droite tangente à ce point, c’est-à-dire si pour chaque $x_0$ dans $I$
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{pour tout } x \in I .
$$
Le graphique est **concave vers le bas** si l’inégalité est maintenue avec $\leq$. Une fonction qui est concave up est également appelée **convexe**, et une fonction qui est concave down est appelée **concave**. Pour $f(x) = x^2$, la différence entre la fonction et sa droite tangente à $x_0$ est
$$
x^2 - \big( x_0^2 + 2x_0\,(x - x_0) \big) = x^2 - 2x_0 x + x_0^2 = (x - x_0)^2 \geq 0 ,
$$
donc le graphique de $x^2$ est concave vers le haut sur l’ensemble de $\mathbb{R}$.
:::

:::teorema{#concavita-derivata-seconda titolo="Signe de la dérivée seconde et convexité"}
Soit $f$ deux fois dérivable sur un intervalle $I$.

- Si $f''(x) > 0$ pour chaque $x$ à l’intérieur de $I$, alors le graphique de $f$ est **concavez-vous** sur $I$.
- Si $f''(x) < 0$ pour chaque $x$ à l’intérieur de $I$, alors le graphique de $f$ est **concave vers le bas** sur $I$.

Le seconde dérivée est la dérivée de $f'$, la pente de la droite tangente. Si le seconde dérivée est positif, la pente de la droite tangente augmente avec l’augmentation de $x$. Ce théorème permet d’analyser la concavité de la même manière que la monotonicité, en utilisant un tableau de signe pour $f''$. Par exemple, $e^{x}$ est concave vers le haut sur $\mathbb{R}$ parce que $\left( e^{x} \right)'' = e^{x} > 0$, et $\ln x$ est concave vers le bas sur $(0, +\infty)$ parce que $(\ln x)'' = -\dfrac{1}{x^2} < 0$. La preuve est fournie au niveau universitaire.
:::

:::definizione{#punto-di-flesso titolo="Point d’inflexion"}
Soit $f$ une fonction continue au voisinage de $x_0$. Le point $x_0$ est un **point d’inflexion** si le graphique est concave vers le haut d’un côté de $x_0$ et concave vers le bas de l’autre, et si le graphique a une droite tangente à $\big( x_0, f(x_0) \big)$. Au point d’inflexion, le graphique traverse cette droite, appelée **tangent au point d’inflexion**. Un point d’inflexion s’appelle

- **horizontal** si la tangente est horizontale, c’est-à-dire si $f'(x_0) = 0$, comme pour $x^3$ à l’origine,
- **oblique** si $f'(x_0)$ est un nombre autre que $0$,
- **vertical** si la tangente est verticale, comme pour $\sqrt[3]{x}$ à l’origine dans le chapitre sur les dérivées.
:::

:::teorema{#condizioni-flesso titolo="Dérivée seconde et points d’inflexion"}
Soit $f$ une fonction deux fois dérivable au voisinage de $x_0$.

- Pour que $x_0$ soit un point d’inflexion, il est *nécessaire* que $f''(x_0) = 0$.
- Si $f''(x_0) = 0$ et $f''$ ont un signe à gauche de $x_0$ et le signe opposé à droite, cela suffit pour que $x_0$ soit un point d’inflexion.

La seconde condition découle du théorème sur le signe du seconde dérivée. Par conséquent, recherchez des points d’inflexion parmi les zéros de $f''$ et vérifiez si le signe change à chacun. Pour $f(x) = x^3 - 6x^2 + 9x$, le deuxième dérivée est $f''(x) = 6x - 12$, ce qui est négatif pour $x < 2$ et positif pour $x > 2$. Par conséquent, $x = 2$ est un **point d’inflexion avec une tangente oblique**, avec $f(2) = 2$ et $f'(2) = -3$, et la tangente au point d’inflexion est
$$
y - 2 = -3\,(x - 2) ,
\qquad
\text{c’est-à-dire}
\qquad
y = -3x + 8 .
$$

::grafico{f="x^3-6*x^2+9*x;-3*x+8" punti="2,2,pieno" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = -3x + 8" titolo="Au point d’inflexion $(2, 2)$, le graphique de $x^3 - 6x^2 + 9x$ passe de concave vers le bas à concave vers le haut et traverse sa droite tangente $y = -3x + 8$"}

:::

:::attenzione
Un zéro du seconde dérivée n’est *pas* nécessaire pour être un point d’inflexion. La fonction $f(x) = x^4$ satisfait $f''(0) = 0$, mais $f''(x) = 12x^2$ est positive des deux côtés de $0$, donc le graphique est concave vers le haut sur l’ensemble de $\mathbb{R}$. À $x = 0$, la fonction a un point minimal et non un point d’inflexion.
:::

:::teorema{#criterio-derivata-seconda titolo="Critère de la dérivée seconde pour les extremums"}
Soit $f$ une fonction deux fois dérivable au voisinage de $x_0$, avec $f''$ continue. Supposons que $f'(x_0) = 0$.

- Si $f''(x_0) > 0$, alors $x_0$ est un point de **minimum local**.
- Si $f''(x_0) < 0$, alors $x_0$ est un point de **maximum local**.

Si $f''(x_0) > 0$, le théorème de conservation du signe garantit que $f''$ est strictement positif au voisinage de $x_0$. Dans ce voisinage, le graphique est concave vers le haut et se trouve au-dessus de la tangente horizontale $y = f(x_0)$, donc $x_0$ est un point de minimum. Ce test classe un point stationnaire avec un seul calcul. Pour $f(x) = x^3 - 6x^2 + 9x$, le seconde dérivée satisfait $f''(1) = -6 < 0$ et $f''(3) = 6 > 0$, de sorte que la fonction a un maximum à $x = 1$ et un minimum à $x = 3$, tout comme le tableau de signe pour $f'$ le montre. Si $f''(x_0) = 0$, le test n’est pas concluant. Les fonctions $x^4$, $-x^4$ et $x^3$ ont toutes zéro première et deuxième dérivées à $0$, et à $0$ elles ont un minimum, un maximum et un point d’inflexion avec une tangente horizontale, respectivement. Dans ce cas, retourner au signe de $f'$.
:::

## Étapes du tracé d’une courbe

:::osservazione{#schema-studio-di-funzione titolo="Étapes du tracé d’une courbe"}
Pour dessiner le graphique d’une fonction, trouvez ses propriétés dans l’ordre suivant.

1. Déterminer l’**ensemble de définition** en utilisant les conditions du chapitre sur les fonctions.
2. Vérifier **symétrie et périodicité** en déterminant si $f$ est paire, impaire ou périodique.
3. Déterminer le **Interceptés et signe** en résolvant $f(x) = 0$ et $f(x) > 0$ et en évaluant $f(0)$ si $0$ appartient au domaine.
4. Déterminer **limites et asymptotes** en évaluant les limites aux paramètres du domaine et en recherchant des asymptotes verticaux, horizontaux et obliques, comme dans le chapitre sur la continuité et les asymptotes.
5. Utiliser le **première dérivée** pour identifier les points où la fonction n’est pas dérivable et utiliser le signe de $f'$ pour trouver les intervalles d’augmentation et de diminution et les maxima et minima locaux.
6. Utiliser le **deuxième dérivée** pour déterminer la concavité et localiser les points d’inflexion à partir du signe de $f''$. À chaque point d’inflexion, écrivez l’équation de la droite tangente si demandé.
7. Pour dessiner la **courbe**, tracez les asymptotes et les points trouvés, et dessinez la courbe de façon à être en accord avec toutes ces propriétés.

Ces propriétés peuvent être vérifiées les unes contre les autres. Par exemple, si le tableau de bord de $f'$ indique un maximum à un point où le signe de $f$ et les limites exigent un minimum, il y a une erreur de calcul.
:::

:::esempio{titolo="Analyser une fonction rationnelle"}
Considérer $f(x) = \dfrac{x^2}{x - 1}$.

1. Le dénominateur est zéro pour $x = 1$, donc $D = (-\infty, 1) \cup (1, +\infty)$.
2. Le domaine contient $-1$ mais exclut $1$. Il n’est donc pas symétrique par rapport à $0$, et $f$ n’est ni paire ni impaire.
3. Le numérateur est positif pour $x \neq 0$, donc $f$ a le même signe que $x - 1$. La fonction est négative pour $x < 1$, avec $x \neq 0$, et positive pour $x > 1$. Le graphique passe par l’origine.
4. Comme $x \to 1^-$, le numérateur tend vers $1$ et le dénominateur à $0^-$, donc $f(x) \to -\infty$. Comme $x \to 1^+$, nous avons $f(x) \to +\infty$. La droite $x = 1$ est donc un asymptote vertical. Le degré du numérateur dépasse celui du dénominateur par un, donc nous cherchons un asymptote oblique en utilisant
$$
m = \lim_{x \to \pm\infty} \frac{f(x)}{x} = \lim_{x \to \pm\infty} \frac{x^2}{x^2 - x} = 1 ,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{x^2}{x - 1} - x \right) = \lim_{x \to \pm\infty} \frac{x}{x - 1} = 1 .
$$
La droite $y = x + 1$ est l’asymptote oblique, à la fois comme $x \to +\infty$ et comme $x \to -\infty$.
5. Par la règle du quotient,
$$
f'(x) = \frac{2x\,(x - 1) - x^2}{(x - 1)^2} = \frac{x\,(x - 2)}{(x - 1)^2} .
$$
Le dénominateur est positif, donc $f'$ est positif pour $x < 0$ et pour $x > 2$, et négatif pour $0 < x < 1$ et pour $1 < x < 2$. Au premier test dérivée, $x = 0$ est un point de maximum local, avec $f(0) = 0$, et $x = 2$ est un point de minimum local, avec $f(2) = 4$.
6. La différenciation donne à nouveau $f''(x) = \dfrac{2}{(x - 1)^3}$, ce qui est négatif pour $x < 1$ et positif pour $x > 1$. Le graphique est concave vers le bas sur $(-\infty, 1)$ et concave vers le haut sur $(1, +\infty)$. Le point $x = 1$ est en dehors du domaine, donc la fonction n’a pas de points d’inflexion.

::grafico{f="x^2/(x-1);x+1" punti="0,0,pieno;2,4,pieno" asintoti="x=1" xmin=-4 xmax=6 ymin=-6 ymax=10 legenda="y = \dfrac{x^2}{x - 1};y = x + 1" titolo="Graphique de $f(x) = \dfrac{x^2}{x - 1}$ avec asymptote vertical $x = 1$, asymptote oblique $y = x + 1$, maximum local à $(0, 0)$ et minimum local à $(2, 4)$"}

La valeur maximale locale, $0$, est inférieure à la valeur minimale locale, $4$. Ceci est possible parce que les deux points se trouvent dans des intervalles différents du domaine, séparés par l’asymptote vertical.
:::

## Fonctions transcendantes et fonctions comportant des valeurs absolues<span id="fonctions-transcendantales-et-fonctions-impliquant-des-valeurs-absolues"></span>

:::esempio{titolo="Analyser une fonction exponentielle"}
Considérer $f(x) = \dfrac{e^{x}}{x}$, défini pour $x \neq 0$. La fonction n’est ni paire ni impaire car $f(-1) = -\dfrac{1}{e}$ et $f(1) = e$. Le numérateur est toujours positif, donc $f$ a le même signe que $x$ et le graphique ne se croise pas dans les deux axes.

Comme $x \to 0^-$, nous avons $f(x) \to -\infty$, et comme $x \to 0^+$, nous avons $f(x) \to +\infty$, donc $x = 0$ est un asymptote vertical. Comme $x \to -\infty$, le numérateur tend vers $0$ et le dénominateur à $-\infty$, de sorte que $f(x) \to 0$ et $y = 0$ est un asymptote horizontal sur la gauche. Comme $x \to +\infty$, l’exponentielle croît plus vite que $x$, donc $f(x) \to +\infty$. Aussi, $\dfrac{f(x)}{x} = \dfrac{e^{x}}{x^2}$ tend vers $+\infty$, donc il n’y a pas d’asymptote oblique.

Les premier et deuxième dérivées sont :
$$
f'(x) = \frac{e^{x}\,(x - 1)}{x^2} ,
\qquad
f''(x) = \frac{e^{x}\,\left( x^2 - 2x + 2 \right)}{x^3} .
$$
Le première dérivée est négatif pour $x < 1$, avec $x \neq 0$, et positif pour $x > 1$, donc $x = 1$ est un point de minimum local, avec $f(1) = e$. Le trinôme $x^2 - 2x + 2$ a une discrimination négative et est toujours positif, donc $f''$ a le même signe que $x^3$. Le graphique est concave vers le bas pour $x < 0$ et concave vers le haut pour $x > 0$, et il n’y a pas de points d’inflexion.

::grafico{f="exp(x)/x" punti="1,2.718,pieno" asintoti="x=0;y=0" xmin=-4 xmax=4 ymin=-6 ymax=10 titolo="Graphique de $f(x) = \dfrac{e^{x}}{x}$ avec asymptotes $x = 0$ et $y = 0$ et un minimum local à $(1, e)$"}

:::

:::osservazione{#funzioni-valore-assoluto titolo="Fonctions comportant des valeurs absolues"}
Pour analyser une fonction impliquant une valeur absolue, écrivez-la en forme de pièce, en supprimant la valeur absolue sur chaque intervalle selon le signe de son argument. Le graphique de $y = |g(x)|$ coïncide avec le graphique de $g$ où $g(x) \geq 0$ et est sa réflexion sur l’axe $x$ où $g(x) < 0$. Aux points où $g(x_0) = 0$ et $g'(x_0) \neq 0$, les dérivées de droite et de gauche de $|g|$ sont opposés, de sorte que le graphique a un **coin**. Pour $g(x) = x^3 - 6x^2 + 9x = x\,(x - 3)^2$, nous avons $g(x) < 0$ uniquement pour $x < 0$, et $g'(0) = 9$. $|g|$ a donc un coin à $x = 0$, avec dérivée de gauche $-9$ et dérivée de droite $9$, et a un minimum local là.
:::

:::osservazione{#funzioni-goniometriche titolo="Fonctions trigonométriques"}
Si $f$ est périodique avec la période $T$, son graphique se répète sur chaque intervalle de longueur $T$, il suffit donc de l’analyser sur une seule période, par exemple $[0, T]$. Pour $f(x) = \sin^2 x$, nous avons $\sin^2 (x + \pi) = (-\sin x)^2 = \sin^2 x$, donc la période est $\pi$. Les dérivées sont
$$
f'(x) = 2 \sin x \cos x = \sin (2x) ,
\qquad
f''(x) = 2 \cos (2x) .
$$
Sur $[0, \pi]$, le première dérivée est positif pour $0 < x < \dfrac{\pi}{2}$ et négatif pour $\dfrac{\pi}{2} < x < \pi$, donc $x = \dfrac{\pi}{2}$ est un point de maximum, avec $f\left( \dfrac{\pi}{2} \right) = 1$, alors que sur $0$ et $\pi$, la fonction atteint sa valeur minimale de $0$. Le second signe de variation dérivée aux $x = \dfrac{\pi}{4}$ et $x = \dfrac{3\pi}{4}$, donnant des points d’inflexion avec la coordonnées verticale $\dfrac{1}{2}$.
:::

## Problèmes d’optimisation

:::osservazione{#problemi-massimo-minimo titolo="Mise en place d’un problème d’optimisation"}
Un problème d’optimisation demande la valeur d’une quantité qui maximise ou minimise une autre, comme une aire, un volume, un temps ou une puissance de sortie. Les étapes suivantes ont mis en place et résoudre le problème.

1. Choisir une variable $x$ et indiquer ce qu’elle représente, y compris son unité de mesure.
2. Exprimer la quantité à maximiser ou à minimiser en fonction de $x$ seul, en utilisant l’information donnée pour éliminer les autres variables.
3. Déterminer l’intervalle des valeurs admissibles de $x$ dans la géométrie ou la physique du problème.
4. Déterminer le maximum absolu ou le minimum sur cet intervalle en utilisant la méthode à intervalles fermés ou le théorème sur l’extrémité absolue sur un intervalle arbitraire.
5. Répondez à la question en calculant toutes les quantités demandées.

Un point stationnaire en dehors de l’intervalle admissible n’est pas une solution au problème, donc déterminer l’intervalle avant de chercher l’extreme.
:::

:::esempio{titolo="Rectangle inscrit dans un segment parabolique"}
Nous recherchons le rectangle de la plus grande zone avec sa base sur l’axe $x$ et ses deux sommets supérieurs sur la parabole $y = 12 - x^2$. Soit $x$ la coordonnée horizontale du sommet supérieur droit, avec $x > 0$. Le rectangle est symétrique autour de l’axe $y$, sa base a une longueur $2x$ et sa hauteur est $12 - x^2$. La hauteur est positive pour $x < \sqrt{12}$, donc l’aire est
$$
A(x) = 2x\,\left( 12 - x^2 \right) = 24x - 2x^3 ,
\qquad
0 \leq x \leq \sqrt{12} ,
$$
où les paramètres correspondent à des rectangles dégénérés de l’aire zéro. La dérivée $A'(x) = 24 - 6x^2$ s’annule dans $(0, \sqrt{12})$ seulement à $x = 2$. La méthode de l’intervalle fermé compare $A(0) = 0$, $A(\sqrt{12}) = 0$ et $A(2) = 4 \cdot 8 = 32$. La plus grande surface est donc $32$, avec la base $4$ et la hauteur $8$.

::grafico{f="12-x^2" poligoni="-2,0 -2,8 2,8 2,0" punti="2,8,pieno,P" xmin=-4 xmax=4 ymin=-2 ymax=14 titolo="Le rectangle de la plus grande zone inscrite sous la parabole $y = 12 - x^2$ a le sommet $P(2, 8)$, la base $4$ et la hauteur $8$"}

:::

:::esempio{titolo="Puissance maximale fournie par un générateur"}
Un générateur à force électromotive $12\,\mathrm{V}$ et résistance interne $r = 2\,\Omega$ fournit une résistance de résistance $R$. Par la loi d’Ohm pour le circuit complet, le courant est $i = \dfrac{12}{R + 2}$, donc la puissance dissipée dans la résistance est
$$
P(R) = R\,i^2 = \frac{144\,R}{(R + 2)^2} ,
\qquad
R > 0 .
$$
Par la règle du quotient,
$$
P'(R) = \frac{144\,(R + 2)^2 - 144\,R \cdot 2\,(R + 2)}{(R + 2)^4} = \frac{144\,(2 - R)}{(R + 2)^3} .
$$
La dérivée est positive pour $0 < R < 2$ et négative pour $R > 2$, donc par le théorème sur extrema absolu sur un intervalle arbitraire, la puissance est **plus grand** pour $R = 2\,\Omega$, c’est-à-dire lorsque la résistance externe est égale à la résistance interne. La puissance maximale est $P(2) = \dfrac{288}{16} = 18\,\mathrm{W}$.
:::

## Du graphique d’une fonction au graphique de sa dérivée

:::osservazione{#grafico-derivata titolo="Quel lien existe-t-il entre les courbes de f et de f’ ?"}
La valeur $f'(x)$ est la pente de la tangente au graphique de $f$ au point avec la coordonnée horizontale $x$. Le graphique de $f$ donne donc des propriétés du graphique de $f'$, et inversement.

- Lorsque $f$ augmente, le graphique de $f'$ se situe au-dessus de l’axe $x$. Lorsque $f$ diminue, le graphique de sa dérivée se trouve sous l’axe.
- Aux maxima et minima locaux de $f$ où $f$ est dérivable, le graphique de $f'$ traverse l’axe $x$.
- Lorsque le graphique de $f$ est concave vers le haut, $f'$ augmente. Lorsque le graphique est concave vers le bas, $f'$ est décroissante.
- Aux points d’inflexion de $f$, la dérivée $f'$ a un maximum local ou un minimum local.

Pour $f(x) = x^3 - 6x^2 + 9x$, le graphique de la dérivée $f'(x) = 3x^2 - 12x + 9$ est une parabole. La parabole répond à l’axe $x$ aux coordonnées horizontales $1$ et $3$ du maximum et du minimum de $f$, et se trouve en dessous de l’axe entre eux, où $f$ diminue. Son sommet a la coordination horizontale $2$, la coordination horizontale du point d’inflexion $f$, et la coordination verticale $f'(2) = -3$, la pente de la tangente au point d’inflexion.

::grafico{f="x^3-6*x^2+9*x;3*x^2-12*x+9" punti="1,0,pieno;3,0,pieno;2,-3,pieno" segmenti="1,0,1,4;2,-3,2,2" xmin=-1 xmax=5 ymin=-6 ymax=10 legenda="y = f(x);y = f'(x)" titolo="Le graphique de $f'(x) = 3x^2 - 12x + 9$ répond à l’axe $x$ aux coordonnées horizontales du maximum et du minimum de $f(x) = x^3 - 6x^2 + 9x$, et la coordonnée horizontale de son sommet est $2$, celle du point d’inflexion"}

:::

## Analyse graphique des équations avec un paramètre

:::osservazione{#discussione-grafica titolo="Analyse graphique d’une équation"}
Une équation impliquant un paramètre $k$ qui peut être écrit dans la forme $f(x) = k$ peut être analysée à l’aide du graphique de $f$. Ses solutions sont les coordonnées horizontales des intersections du graphique de $y = f(x)$ avec la droite horizontale $y = k$. Le nombre de solutions change lorsque la droite passe par un maximum local ou un minimum de $f$ ou atteint la hauteur d’un asymptote horizontal. Ces valeurs de $k$ peuvent être trouvées en analysant la fonction.
:::

:::esempio{titolo="Nombre de solutions d’une équation cubique"}
Comme $k$ varie, nous déterminons le nombre de solutions réelles de l’équation $x^3 - 6x^2 + 9x = k$. La fonction $f(x) = x^3 - 6x^2 + 9x$ a un maximum local de $4$ à $x = 1$ et un minimum local de $0$ à $x = 3$. Il augmente, diminue et augmente, respectivement, sur les trois intervalles $(-\infty, 1]$, $[1, 3]$ et $[3, +\infty)$. $f(x) \to -\infty$ comme $x \to -\infty$ et $f(x) \to +\infty$ comme $x \to +\infty$. Par conséquent, la droite $y = k$ correspond au graphique

- à un moment si $k < 0$ ou $k > 4$,
- en deux points si $k = 0$ ou $k = 4$, dans lesquels une solution est la coordonnée horizontale du minimum ou du maximum,
- en trois points si $0 < k < 4$.

::grafico{f="x^3-6*x^2+9*x;2" segmenti="-1,4,5,4" punti="1,4,pieno;3,0,pieno" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = 2" titolo="Pour $0 < k < 4$, la droite $y = k$ ci-dessous sous la forme de $y = 2$, correspond au graphique en trois points. Pour $k = 0$ et pour $k = 4$ il y a deux intersections"}

:::

## Trouver des solutions approximatives aux équations

:::richiamo{titolo="Théorème de Bolzano"}
Soit $f$ une fonction continue sur l’intervalle fermé $[a, b]$, avec $f(a)$ et $f(b)$ de signes opposés. Ensuite, il y a au moins un point $c$ dans $(a, b)$ tel que $f(c) = 0$.
:::

:::teorema{#unicita-zero titolo="Unicité d’un zéro"}
Soit $f$ continuer sur $[a, b]$, avec $f(a)$ et $f(b)$ de signes opposés. Supposer que $f'(x) > 0$ pour chaque $x$ en $(a, b)$, ou que $f'(x) < 0$ pour chaque $x$ en $(a, b)$. Ensuite, l’équation $f(x) = 0$ a une solution **un seul et un seul** sur $(a, b)$.

L’existence découle du théorème de Bolzano. Par le test de monotonicité, $f$ est strictement monotonique sur $[a, b]$, donc il prend chaque valeur au plus une fois et son zéro est unique. Pour $f(x) = x^3 + x - 1$, nous avons $f(0) = -1$, $f(1) = 1$ et $f'(x) = 3x^2 + 1 > 0$, de sorte que l’équation $x^3 + x - 1 = 0$ a une solution unique $\alpha$ entre $0$ et $1$. Le théorème nous permet de **isolat** les solutions, c’est-à-dire de trouver des intervalles que chacun contient une solution, avant des approximer.
:::

:::esempio{#metodo-bisezione titolo="Approximation par dichotomie"}
La méthode de bisection est décrite dans le chapitre sur la continuité et les asymptotes. Pour $f(x) = x^3 + x - 1$ sur $[0, 1]$, les points médians successifs donnent $f(0.5) < 0$, $f(0.75) > 0$, $f(0.625) < 0$ et $f(0.6875) > 0$. Après quatre étapes, la solution se situe donc dans l’intervalle $[0.625;\ 0.6875]$, de largeur $\dfrac{1}{16}$. À quatre décimales, la solution est $\alpha \approx 0.6823$.
:::

:::osservazione{#metodo-tangenti titolo="Méthode des tangentes"}
Dans la méthode **méthode tangente**, également appelée Newton, le graphique de $f$ est remplacé par une de ses droites tangentes. Commencez par une valeur $x_0$ proche de la solution et dessiner la tangente vers le graphique à $\big( x_0, f(x_0) \big)$, dont l’équation est $y = f(x_0) + f'(x_0)\,(x - x_0)$. Si $f'(x_0) \neq 0$, la tangente rencontre l’axe $x$ au point avec une coordonnée horizontale
$$
x_1 = x_0 - \frac{f(x_0)}{f'(x_0)} ,
$$
qui est considéré comme la nouvelle approximation. La répétition de cette étape donne $x_2$, $x_3$ et ainsi de suite. Si $f'$ et $f''$ ne s’annulent jamais sur $[a, b]$, choisissez comme $x_0$ le point d’arrivée où $f$ et $f''$ ont le même signe. Les approximations approchent alors la solution. Pour $f(x) = x^3 + x - 1$ sur l’intervalle $[0.5;\ 1]$, qui contient la solution, nous avons $f'(x) = 3x^2 + 1 > 0$, $f''(x) = 6x > 0$ et $f(1) = 1 > 0$, donc le point de départ est $x_0 = 1$.
$$
x_1 = 1 - \frac{f(1)}{f'(1)} = 1 - \frac{1}{4} = 0.75 ,
\qquad
x_2 = 0.75 - \frac{f(0.75)}{f'(0.75)} = 0.75 - \frac{0.171875}{2.6875} \approx 0.6860 .
$$
Après seulement deux étapes, l’erreur est inférieure à $0.004$, tandis que la bisection nécessite plus de étapes pour atteindre la même précision.

::grafico{f="x^3+x-1;4*x-3" punti="1,1,pieno;0.75,0,pieno;0.682,0,vuoto" segmenti="1,0,1,1" etichette="1.05,-0.35,x₀;0.7,-0.35,x₁" xmin=-1 xmax=2 ymin=-2 ymax=4 legenda="y = x^3 + x - 1;y = 4x - 3" titolo="La tangente au graphique de $x^3 + x - 1$ au point avec la coordonnée horizontale $x_0 = 1$ correspond à l’axe $x$ à $x_1 = 0.75$, plus près de la solution $\alpha \approx 0.68$ (cercle ouvert)"}

:::
