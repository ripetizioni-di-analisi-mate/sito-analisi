---
titolo: "Théorèmes du calcul différentiel"
sommario: "Interpréter géométriquement les théorèmes de Fermat, de Rolle, de Lagrange et de Cauchy. Déduire du théorème des accroissements finis le critère de monotonie et les propriétés des fonctions de dérivée nulle. Lever des formes indéterminées à l’aide de la règle de L’Hôpital."
---

## Théorème de Fermat

:::definizione{#estremi-relativi titolo="Maxima et minima locaux"}
Soit $f$ une fonction définie sur un intervalle $I$, et soit $x_0$ un point dans $I$. Le point $x_0$ est un **point maximal local** de $f$ s’il existe un voisinage $I(x_0)$ tel que
$$
f(x) \leq f(x_0) \qquad \text{pour tout } x \text{ dans } I(x_0) \text{ qui appartient à } I .
$$
L’inégalité $f(x) \geq f(x_0)$ définit un **point minimum local**. En d’autres termes, la valeur $f(x_0)$ n’est comparée qu’avec les valeurs de $f$ en des points proches de $x_0$. Pour $f(x) = x^3 - 3x$, nous avons $f(-1) = 2$, et à des points proches de $-1$, la fonction prend des valeurs inférieures à $2$, donc $x_0 = -1$ est un point maximum local. Cependant, $2$ n’est pas la plus grande valeur de $f$ puisque, par exemple, $f(3) = 18$. Les maxima et minima locaux et absolus sont étudiés en détail dans le chapitre sur les maxima, les minima, les points d’inflexion et les courbes. Ils sont utilisés pour déclarer le théorème de Fermat.
:::

:::richiamo{titolo="Conservation du signe et limites"}
Si $\displaystyle\lim_{h \to 0} g(h) = \ell$ et $g(h) \geq 0$ au voisinage de $0$, sauf éventuellement en $h = 0$, alors $\ell \geq 0$. Il en va de même avec $\leq$ à la place de $\geq$, et pour les limites de droite et de gauche.
:::

::::teorema{#teorema-fermat titolo="Théorème de Fermat"}
Soit $f$ une fonction définie sur un intervalle $I$, et soit $x_0$ un point intérieur de $I$ auquel $f$ a un maximum local ou un minimum. Si $f$ est dérivable à $x_0$, alors
$$
f'(x_0) = 0 .
$$
Un point où la dérivée est zéro est appelé un **point fixe**. Géométriquement, le théorème dit qu’à un maximum local intérieur ou minimum la droite tangente est horizontale si elle existe. Pour $f(x) = x^3 - 3x$, nous avons $f'(x) = 3x^2 - 3$, et en effet au maximum local $x = -1$ et au minimum local $x = 1$, la dérivée est égal à $3 - 3 = 0$. Le théorème aide à localiser les maxima et les minima d’une fonction différente car il restreint la recherche aux points où $f'(x) = 0$.

::grafico{f="x^3-3*x" punti="-1,2,pieno;1,-2,pieno" segmenti="-2,2,0,2;0,-2,2,-2" xmin=-3 xmax=3 ymin=-4 ymax=4 titolo="Au maximum local $(-1, 2)$ et au minimum local $(1, -2)$ de $f(x) = x^3 - 3x$, les droites tangentes pointillées sont horizontales parce que $f'(-1) = f'(1) = 0$"}

:::dimostrazione
L’idée est d’examiner le signe du taux d’accroissement à droite et à gauche de $x_0$. Supposons que $x_0$ soit un point maximum local. Le cas d’un minimum est similaire. Puisque $x_0$ est un point intérieur de $I$, pour un $h$ suffisamment petit, positif ou négatif, le point $x_0 + h$ se trouve dans le voisinage dans la définition, donc
$$
f(x_0 + h) - f(x_0) \leq 0 .
$$
Pour $h > 0$, le taux d’accroissement $\dfrac{f(x_0 + h) - f(x_0)}{h}$ a le numérateur $\leq 0$ et le dénominateur positif, donc il est $\leq 0$. Par la conservation du signe, sa limite à droite est $\leq 0$, c’est-à-dire $f'_+(x_0) \leq 0$.

Pour $h < 0$, le numérateur est toujours $\leq 0$ et le dénominateur est négatif, de sorte que le taux d’accroissement est $\geq 0$. De même, sa limite à gauche vaut $\geq 0$, c’est-à-dire $f'_-(x_0) \geq 0$.

Puisque $f$ est dérivable à $x_0$, les dérivées de droite et de gauche sont tous deux égaux à $f'(x_0)$. Ainsi, $f'(x_0) \leq 0$ et $f'(x_0) \geq 0$, et donc $f'(x_0) = 0$.
:::
::::

:::attenzione
Un point stationnaire n’est pas nécessaire pour un maximum ou un minimum. La fonction $f(x) = x^3$ satisfait $f'(0) = 0$, mais elle augmente parce que $x_1 < x_2$ implique $x_1^3 < x_2^3$. Il n’a donc ni un maximum local ni un minimum local à $0$. L’hypothèse selon laquelle $x_0$ est un *point intérieur* est également nécessaire. La fonction $f(x) = x$ sur l’intervalle $[0, 1]$ a son maximum au point final $x_0 = 1$, mais sa dérivée est égale à $1$ partout.
:::

## Théorème de Rolle

:::richiamo{titolo="Théorème des bornes atteintes"}
Si $f$ est continu sur l’intervalle fermé et limité $[a, b]$, alors $f$ atteint sur $[a, b]$ à la fois une valeur maximale $M$ et une valeur minimale $m$.
:::

::::teorema{#teorema-rolle titolo="Théorème de Rolle"}
Soit $f$ une fonction telle que
$$
\begin{cases}
f \text{ est continu sur } [a, b] \\
f \text{ est dérivable sur } (a, b) \\
f(a) = f(b)
\end{cases}
$$
Ensuite, il y a au moins un point $c$ dans $(a, b)$ tel que $f'(c) = 0$.

Ceci a une interprétation géométrique. Si les points du graphique avec les coordonnées horizontales $a$ et $b$ ont la même coordonnées verticales, la droite qui les relie est horizontale, et à un certain point intérieur, la tangente au graphique est également horizontale. Par exemple, $f(x) = x^2 - 4x + 3$ est un polynôme, donc il est continu et dérivable sur $\mathbb{R}$, et sur l’intervalle $[0, 4]$, nous avons $f(0) = f(4) = 3$. Les hypothèses tiennent, et en effet $f'(x) = 2x - 4$ est zéro à $c = 2$, qui appartient à $(0, 4)$.

::grafico{f="x^2-4*x+3" punti="0,3,pieno,A;4,3,pieno,B;2,-1,pieno" segmenti="0,3,4,3;1,-1,3,-1" xmin=-1 xmax=5 ymin=-2 ymax=5 titolo="Pour $f(x) = x^2 - 4x + 3$, nous avons $f(0) = f(4) = 3$, donc le segment $AB$ est horizontal. En $c = 2$, la tangente est également horizontale"}

:::dimostrazione
L’idée est de montrer que $f$ atteint son maximum ou son minimum à un point intérieur, puis applique le théorème de Fermat. Puisque $f$ est continu sur $[a, b]$, le théorème de valeur extrême garantit que $f$ atteint sur $[a, b]$ à la fois une valeur maximale $M$ et une valeur minimale $m$. Il y a deux affaires.

- Si $M = m$, les valeurs maximales et minimales coïncident, $f$ est donc constante sur $[a, b]$. Ensuite, $f'(x) = 0$ pour chaque $x$ dans $(a, b)$, et pour $c$, nous pouvons choisir n’importe quel point dans $(a, b)$.
- Si $M \neq m$, au moins une des deux valeurs diffère de la valeur commune $f(a) = f(b)$. Supposons que $M$ diffère. Le cas de $m$ est similaire. Ensuite, $M$ est atteint à un point $c$ autre que $a$ ou $b$, c’est-à-dire à un point intérieur de l’intervalle. Le point $c$ est un point maximum pour $f$ sur tout $[a, b]$, donc c’est aussi un point maximum local. De plus, $f$ est dérivable à $c$ car $c$ appartient à $(a, b)$. **Théorème de Fermat** donne donc $f'(c) = 0$.
:::
::::

:::attenzione
Si l’une des hypothèses échoue, le point $c$ peut ne *pas* exister. La fonction $f(x) = |x|$ sur l’intervalle $[-1, 1]$ est continue et satisfait $f(-1) = f(1) = 1$, mais elle n’est pas dérivable à $0$. Sa dérivée est égal à $-1$ pour $x < 0$ et $1$ pour $x > 0$, donc il ne s’annule nulle part. De même, la fonction qui est égale à $x$ pour $0 \leq x < 1$ et $0$ pour $x = 1$ satisfait $f(0) = f(1) = 0$ et est dérivable sur $(0, 1)$, mais elle est discontinue à $1$. Sa dérivée sur $(0, 1)$ est toujours égal à $1$.
:::

:::esempio{titolo="Vérifier les hypothèses et trouver les points"}
Considérer $f(x) = \sin x + \cos x$ sur l’intervalle $\left[ 0, \dfrac{\pi}{2} \right]$. La fonction est continue et dérivable sur $\mathbb{R}$ car c’est la somme des fonctions continues et dérivables. Aussi,
$$
f(0) = 0 + 1 = 1 ,
\qquad
f\left( \frac{\pi}{2} \right) = 1 + 0 = 1 ,
$$
Donc le théorème de Rolle s’applique. La dérivée est $f'(x) = \cos x - \sin x$, et l’équation $\cos x = \sin x$ a exactement une solution dans $\left( 0, \dfrac{\pi}{2} \right)$, à savoir $c = \dfrac{\pi}{4}$, où sinus et cosinus sont tous les deux égaux à $\dfrac{\sqrt{2}}{2}$.
:::

## Théorème des accroissements finis de Lagrange

::::teorema{#teorema-lagrange titolo="Théorème des accroissements finis de Lagrange"}
Soit $f$ une fonction telle que
$$
\begin{cases}
f \text{ est continu sur } [a, b] \\
f \text{ est dérivable sur } (a, b)
\end{cases}
$$
Ensuite, il y a au moins un point $c$ dans $(a, b)$ de telle sorte que
$$
f'(c) = \frac{f(b) - f(a)}{b - a} .
$$
Le théorème est aussi appelé le **théorème des accroissements finis**. Le quotient $\dfrac{f(b) - f(a)}{b - a}$ est la pente de la droite reliant les points $A\big( a, f(a) \big)$ et $B\big( b, f(b) \big)$ sur le graphique. Géométriquement, cela signifie donc qu’à un certain point intérieur, la tangente au graphique est *parallèle* à la droite $AB$. Le théorème de Rolle est le cas particulier dans lequel $f(a) = f(b)$.

Par exemple, $f(x) = \sqrt{x}$ est continu sur $[0, 4]$ et dérivable sur $(0, 4)$ même s’il n’est pas dérivable sur $0$. La droite $AB$ a la pente $\dfrac{2 - 0}{4 - 0} = \dfrac{1}{2}$, et l’équation $f'(c) = \dfrac{1}{2\sqrt{c}} = \dfrac{1}{2}$ donne $c = 1$. La tangente à $(1, 1)$ a l’équation $y = \dfrac{x}{2} + \dfrac{1}{2}$.

::grafico{f="sqrt(x);x/2+1/2" punti="0,0,pieno,A;4,2,pieno,B;1,1,pieno" segmenti="0,0,4,2" xmin=-1 xmax=5 ymin=-1 ymax=3 uguale=1 legenda="y = \sqrt{x};y = \dfrac{x}{2} + \dfrac{1}{2}" titolo="Le segment $AB$ à $(0, 0)$ et $(4, 2)$ a la pente $\dfrac{1}{2}$. La tangente au graphique de $\sqrt{x}$ au point avec la coordonnée horizontale $c = 1$ a la même pente et est parallèle à $AB$"}

:::dimostrazione
L’idée est de prendre la différence entre $f$ et la fonction linéaire définissant $AB$ et d’appliquer le théorème de Rolle à la différence. Soit $m = \dfrac{f(b) - f(a)}{b - a}$. La droite $AB$ a l’équation $y = f(a) + m\,(x - a)$, et nous avons défini
$$
g(x) = f(x) - f(a) - m\,(x - a) .
$$
La fonction $g$ est continue sur $[a, b]$ et dérivable sur $(a, b)$ car c’est la différence entre $f$ et un polynôme de degré un. Aux points d’arrêt, nous avons
$$
g(a) = f(a) - f(a) - 0 = 0 ,
\qquad
g(b) = f(b) - f(a) - \frac{f(b) - f(a)}{b - a}\,(b - a) = 0 .
$$
Ainsi, $g(a) = g(b)$, et $g$ satisfont les hypothèses du théorème de Rolle. Il y a donc un point $c$ dans $(a, b)$ avec $g'(c) = 0$. Comme $g'(x) = f'(x) - m$, l’égalité $g'(c) = 0$ signifie que $f'(c) = m$, comme on l’a prétendu.
:::
::::

:::esempio{titolo="Le point donné par le théorème moyen de valeur pour une parabole"}
Pour $f(x) = x^2$ sur l’intervalle $[1, 3]$, les hypothèses sont maintenues parce que $f$ est un polynôme. La pente de la droite $AB$ est $\dfrac{9 - 1}{3 - 1} = 4$, et l’équation $f'(c) = 2c = 4$ donne $c = 2$, le point médian de l’intervalle. Pour chaque parabole $y = px^2 + qx + r$ le point donné par le théorème moyen de valeur est le point médian de $[a, b]$ parce que $\dfrac{f(b) - f(a)}{b - a} = p\,(a + b) + q$ et $f'(c) = 2pc + q$.
:::

:::osservazione{#lagrange-velocita titolo="Interprétation physique du théorème des accroissements finis"}
Soit $s(t)$ la position d’une voiture le long d’une route au moment $t$. Le quotient $\dfrac{s(t_2) - s(t_1)}{t_2 - t_1}$ est sa vitesse moyenne entre les fois $t_1$ et $t_2$, tandis que $s'(t)$ est sa vitesse instantanée. La position de la voiture est continue et dérivable, de sorte que le théorème des accroissements finis garantit un temps entre $t_1$ et $t_2$ à laquelle sa vitesse instantanée égale sa vitesse moyenne. Par exemple, si une voiture voyage $150\,\mathrm{km}$ en $2$ heures, à un moment donné le compteur de vitesse lit $75\,\mathrm{km/h}$. L’application de la vitesse moyenne sur route est fondée sur ce fait.
:::

:::esempio{titolo="Estimation d’une racine carrée avec le théorème des accroissements finis"}
Le théorème peut également être écrit sous la forme de $f(b) - f(a) = f'(c)\,(b - a)$, qui peut être utilisé pour estimer une différence entre les valeurs de fonction. Pour $f(x) = \sqrt{x}$ sur l’intervalle $[100, 101]$, il y a un point $c$ dans $(100, 101)$ avec
$$
\sqrt{101} - \sqrt{100} = \frac{1}{2\sqrt{c}} \cdot (101 - 100) = \frac{1}{2\sqrt{c}} .
$$
Comme $c > 100$, nous avons $\sqrt{c} > 10$, donc $\dfrac{1}{2\sqrt{c}} < \dfrac{1}{20}$. Il s’ensuit que $\sqrt{101} < 10 + \dfrac{1}{20} = 10.05$. La valeur réelle est $\sqrt{101} = 10.0498\ldots$
:::

## Conséquences du théorème des accroissements finis

::::teorema{#derivata-nulla titolo="Fonctions de dérivée nulle"}
Supposons que $f$ soit dérivable sur un intervalle $I$, avec $f'(x) = 0$ pour chaque $x$ en $I$. Alors $f$ est constant sur $I$.

L’inverse est familier du chapitre sur les dérivées, puisque la dérivée d’une constante est $0$. Le théorème peut être utilisé pour prouver l’identité entre les fonctions. Par exemple, la fonction $f(x) = \sin^2 x + \cos^2 x$ a une dérivée $2\sin x \cos x - 2\cos x \sin x = 0$ sur $\mathbb{R}$, donc elle est constante et sa valeur est $f(0) = 0 + 1 = 1$.

:::dimostrazione
Soient $x_1$ et $x_2$ soient deux points dans $I$ avec $x_1 < x_2$. La fonction $f$ est dérivable sur $I$, donc elle est continue sur $[x_1, x_2]$ et dérivable sur $(x_1, x_2)$. Par le **théorème des accroissements finis**, il y a un point $c$ dans $(x_1, x_2)$ avec
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
Comme $f'(c) = 0$, le côté droit est zéro, et donc $f(x_2) = f(x_1)$. Les deux points sont arbitraires, donc $f$ prend la même valeur à chaque point de $I$.
:::
::::

:::teorema{#stessa-derivata titolo="Fonctions de même dérivée"}
Supposons que $f$ et $g$ soient dérivables sur un intervalle $I$, avec $f'(x) = g'(x)$ pour chaque $x$ dans $I$. Puis il y a une constante $k$ telle que
$$
f(x) = g(x) + k \qquad \text{pour tout } x \text{ dans } I .
$$
La conclusion suit en appliquant le théorème sur les fonctions avec dérivée zéro à la différence $f - g$, dont la dérivée est $f' - g' = 0$. Par exemple, les fonctions dont la dérivée est $2x$ sur $\mathbb{R}$ sont précisément les fonctions $x^2 + k$. Parmi eux, celui qui vaut $5$ à $x = 1$ est $x^2 + 4$. Ce théorème sera utilisé dans le chapitre sur les intégrales indéfinies.
:::

:::attenzione
L’hypothèse selon laquelle $I$ est un *intervalle* est nécessaire. La fonction $f(x) = \arctan x + \arctan \dfrac{1}{x}$ est définie pour $x \neq 0$ et a une dérivée
$$
f'(x) = \frac{1}{1 + x^2} + \frac{1}{1 + \dfrac{1}{x^2}} \cdot \left( -\frac{1}{x^2} \right) = \frac{1}{1 + x^2} - \frac{1}{x^2 + 1} = 0 .
$$
Cependant, $f$ n’est pas constant parce que $f(1) = \dfrac{\pi}{4} + \dfrac{\pi}{4} = \dfrac{\pi}{2}$ et $f(-1) = -\dfrac{\pi}{2}$. Le domaine de $f$ se compose de deux intervalles, et $f$ est constant sur chacun d’eux.

::grafico{f="atan(x)+atan(1/x)" legenda="y = \arctan x + \arctan \dfrac{1}{x}" punti="0,1.5708,vuoto;0,-1.5708,vuoto" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="La fonction $\arctan x + \arctan \dfrac{1}{x}$ a une dérivée zéro à chaque point de son domaine, mais elle est égale à $\dfrac{\pi}{2}$ pour $x > 0$ et $-\dfrac{\pi}{2}$ pour $x < 0$"}

:::

::::teorema{#criterio-monotonia titolo="Critère de monotonie"}
Soit $f$ une fonction dérivable sur un intervalle $I$.

- Si $f'(x) > 0$ pour chaque $x$ dans $I$, alors $f$ est **augmentation stricte** sur $I$, c’est-à-dire $x_1 < x_2$ implique $f(x_1) < f(x_2)$.
- Si $f'(x) < 0$ pour chaque $x$ dans $I$, alors $f$ est **baisse stricte** sur $I$, c’est-à-dire $x_1 < x_2$ implique $f(x_1) > f(x_2)$.

Le test identifie les intervalles sur lesquels une fonction augmente ou diminue par rapport au signe de sa dérivée. Pour $f(x) = x^3 - 6x^2 + 9x$, nous avons
$$
f'(x) = 3x^2 - 12x + 9 = 3\,(x - 1)(x - 3) .
$$
Le trinôme est positif pour $x < 1$ et pour $x > 3$ et négatif pour $1 < x < 3$. Ainsi, $f$ augmente sur $(-\infty, 1]$ et sur $[3, +\infty)$ et diminue sur $[1, 3]$. Les paramètres $1$ et $3$ peuvent être inclus dans ces intervalles, car le test s’applique également à une fonction continue sur $[a, b]$ et dont la dérivée est positive, ou négative, sur $(a, b)$. Le test est toujours valable si $f'$ est zéro à seulement finiement plusieurs points de $I$, comme cela se passe pour $x^3$ à $0$.

::grafico{f="x^3-6*x^2+9*x;3*x^2-12*x+9" punti="1,4,pieno;3,0,pieno" segmenti="1,0,1,4" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = 3x^2 - 12x + 9" titolo="La dérivée $f'(x) = 3x^2 - 12x + 9$ est négatif entre $1$ et $3$, où $f(x) = x^3 - 6x^2 + 9x$ diminue, et positif en dehors de $[1, 3]$, où $f$ augmente"}

:::dimostrazione
Nous prouvons la première affaire. La seconde est similaire. Soient $x_1$ et $x_2$ soient deux points dans $I$, avec $x_1 < x_2$. La fonction $f$ est continue sur $[x_1, x_2]$ et dérivable sur $(x_1, x_2)$, donc par le **théorème des accroissements finis** il y a un point $c$ dans $(x_1, x_2)$ avec
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
Le facteur $f'(c)$ est positif par hypothèse, et le facteur $x_2 - x_1$ est positif parce que $x_1 < x_2$. Le produit est donc positif, donc $f(x_2) > f(x_1)$.
:::
::::

:::osservazione{#monotonia-derivata-segno titolo="Réciproque du critère"}
Si $f$ est dérivable et augmente sur un intervalle, alors $f'(x) \geq 0$ à chaque point. En effet, pour $h > 0$ et $h < 0$, le numérateur et le dénominateur du taux d’accroissement $\dfrac{f(x + h) - f(x)}{h}$ ont le même signe, de sorte que le quotient est $\geq 0$ et, par conservation du signe, sa limite est $\geq 0$. Cependant, la dérivée d’une fonction strictement croissante peut être nulle à certains points, comme cela se produit pour $x^3$ à $0$. Le test de différenciation dont il est question dans le chapitre sur les dérivées découle également du théorème des accroissements finis.
:::

:::attenzione
Le test de monotonicité nécessite un *intervalle*. La fonction $f(x) = \dfrac{1}{x}$ a une dérivée $-\dfrac{1}{x^2} < 0$ à chaque point de son domaine, mais elle ne diminue pas sur son domaine parce que $-1 < 1$ et $f(-1) = -1 < f(1) = 1$. La fonction diminue sur chacun des intervalles $(-\infty, 0)$ et $(0, +\infty)$ séparément.
:::

## Théorème des accroissements finis généralisé de Cauchy

:::teorema{#teorema-cauchy titolo="Théorème des accroissements finis généralisé de Cauchy"}
Soient $f$ et $g$ soient deux fonctions telles que
$$
\begin{cases}
f \text{ et } g \text{ sont continus sur } [a, b] \\
f \text{ et } g \text{ sont dérivables sur } (a, b) \\
g'(x) \neq 0 \text{ pour tout } x \text{ dans } (a, b)
\end{cases}
$$
Puis $g(b) \neq g(a)$, et il y a au moins un point $c$ dans $(a, b)$ de telle sorte que
$$
\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)} .
$$
Le théorème des accroissements finis est le cas spécial $g(x) = x$, puisque $g(b) - g(a) = b - a$ et $g'(c) = 1$. Le théorème de Rolle implique que $g(b) \neq g(a)$ parce que sinon $g'$ s’annulerait à un moment dans $(a, b)$. La conclusion suit en appliquant le théorème de Rolle à la fonction
$$
h(x) = f(x)\,\big( g(b) - g(a) \big) - g(x)\,\big( f(b) - f(a) \big) ,
$$
qui, à $a$ et $b$, prend la même valeur $f(a)\,g(b) - g(a)\,f(b)$. Le théorème des accroissements finis de Cauchy peut être utilisé pour prouver la règle de L’Hôpital.
:::

:::esempio{titolo="Le point dans le théorème des accroissements finis de Cauchy pour deux fonctions de puissance"}
Soient $f(x) = x^2$ et $g(x) = x^3$ sur l’intervalle $[1, 2]$. Les deux fonctions sont polynômes, et $g'(x) = 3x^2$ diffère de $0$ sur $(1, 2)$, de sorte que les hypothèses tiennent. On a
$$
\frac{f(2) - f(1)}{g(2) - g(1)} = \frac{4 - 1}{8 - 1} = \frac{3}{7} ,
\qquad
\frac{f'(c)}{g'(c)} = \frac{2c}{3c^2} = \frac{2}{3c} .
$$
L’équation $\dfrac{2}{3c} = \dfrac{3}{7}$ donne $9c = 14$, c’est-à-dire $c = \dfrac{14}{9} \approx 1.56$, qui se trouve dans $(1, 2)$.
:::

## Règle de L’Hôpital

:::teorema{#teorema-de-l-hopital titolo="Règle de L’Hôpital"}
Supposons que $f$ et $g$ soient dérivables dans un voisinage $I(x_0)$, sauf au point $x_0$, avec $g'(x) \neq 0$ dans ce voisinage. Supposons que la limite $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$ comporte la forme $\dfrac{0}{0}$ ou $\dfrac{\infty}{\infty}$ indéterminée. Si la limite du quotient des dérivées existe, qu’elle soit finie ou infinie, alors
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)} .
$$
La règle s’applique également aux limites de droite et de gauche ainsi qu’aux limites de $x \to +\infty$ et $x \to -\infty$. Le numérateur et le dénominateur sont différenciés *séparément*. La règle du quotient n’est pas appliquée à $\dfrac{f}{g}$. Par exemple, la limite $\displaystyle\lim_{x \to 1} \frac{\ln x}{x^2 - 1}$ a la forme $\dfrac{0}{0}$, et
$$
\lim_{x \to 1} \frac{\ln x}{x^2 - 1} = \lim_{x \to 1} \frac{\dfrac{1}{x}}{2x} = \lim_{x \to 1} \frac{1}{2x^2} = \frac{1}{2} .
$$
Dans le cas $\dfrac{0}{0}$ avec $x_0$ fini, la preuve découle du théorème moyen de valeur de Cauchy. Le cas général est étudié au niveau universitaire.
:::

:::esempio{titolo="Application répétée de la règle"}
Si la limite de $\dfrac{f'}{g'}$ a également une forme indéterminée, la règle s’applique à nouveau, cette fois à l’aide des deuxièmes dérivées. La limite
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2}
$$
a la forme $\dfrac{0}{0}$. La différenciation du numérateur et du dénominateur donne $\dfrac{e^{x} - 1}{2x}$, qui, comme $x \to 0$, a encore la forme $\dfrac{0}{0}$. La différenciation donne encore $\dfrac{e^{x}}{2}$, qui tend vers $\dfrac{1}{2}$. Ainsi, l’application de la règle de L’Hôpital deux fois montre que la limite originale est égale à $\dfrac{1}{2}$.
:::

:::attenzione
Avant d’appliquer la règle, vérifiez que la limite a vraiment l’un des formes $\dfrac{0}{0}$ ou $\dfrac{\infty}{\infty}$. La limite $\displaystyle\lim_{x \to 0} \frac{x + 1}{x + 2}$ n’a *pas* de forme indéterminée et équivaut à $\dfrac{1}{2}$ par substitution. Le quotient des dérivées est cependant $\dfrac{1}{1} = 1$, une valeur incorrecte pour la limite. De plus, la règle ne donne la limite que si la limite de $\dfrac{f'}{g'}$ existe. Pour $\displaystyle\lim_{x \to +\infty} \frac{x + \sin x}{x}$, le quotient des dérivées est $1 + \cos x$, qui n’a pas de limite. Néanmoins, la limite originale existe et est égale à $1$ parce que $\dfrac{x + \sin x}{x} = 1 + \dfrac{\sin x}{x}$ et $\dfrac{\sin x}{x}$ tendent vers $0$.
:::

:::teorema{#confronto-infiniti titolo="Taux de croissance relatifs à l’infini"}
Pour chaque $a > 0$ et chaque nombre naturel $n$ avec $n \geq 1$, les limites suivantes sont maintenues :
$$
\lim_{x \to +\infty} \frac{\ln x}{x^{a}} = 0 ,
\qquad
\lim_{x \to +\infty} \frac{x^{n}}{e^{x}} = 0 .
$$
En d’autres termes, comme $x \to +\infty$ le logarithme croît plus lentement que chaque puissance de $x$, et chaque puissance de $x$ croît plus lentement que $e^{x}$. Les deux limites ont la forme $\dfrac{\infty}{\infty}$. Pour la première, la règle de L’Hôpital donne
$$
\lim_{x \to +\infty} \frac{\dfrac{1}{x}}{a\,x^{a-1}} = \lim_{x \to +\infty} \frac{1}{a\,x^{a}} = 0 .
$$
Pour la seconde, chaque application de la règle soustrait $1$ de l’exposant de $x$ et laisse $e^{x}$ dans le dénominateur. Après les applications $n$, le résultat est $\dfrac{n!}{e^{x}}$, qui tend vers $0$. Par exemple, $\displaystyle\lim_{x \to +\infty} \frac{x^2}{e^{x}} = \lim_{x \to +\infty} \frac{2x}{e^{x}} = \lim_{x \to +\infty} \frac{2}{e^{x}} = 0$. Cela prouve, pour la base $e$, les limites utilisées pour comparer les taux de croissance dans le chapitre sur les limites.
:::

## Formes indéterminées 0 · ∞ et ∞ − ∞

:::osservazione{#forma-zero-per-infinito titolo="Forme indéterminée zéro fois l’infini"}
Supposons que $\displaystyle\lim_{x \to x_0} f(x) = 0$ et $\displaystyle\lim_{x \to x_0} g(x) = \infty$. Le produit $f \cdot g$ peut être écrit comme un quotient de deux façons :
$$
f \cdot g = \frac{f}{\dfrac{1}{g}}
\qquad \text{ou} \qquad
f \cdot g = \frac{g}{\dfrac{1}{f}} ,
$$
le premier de la forme $\dfrac{0}{0}$ et le second de la forme $\dfrac{\infty}{\infty}$. La règle de L’Hôpital s’applique alors au quotient. Pour $\displaystyle\lim_{x \to 0^+} x \ln x$, déplacer $x$ au dénominateur :
$$
\lim_{x \to 0^+} x \ln x = \lim_{x \to 0^+} \frac{\ln x}{\dfrac{1}{x}} = \lim_{x \to 0^+} \frac{\dfrac{1}{x}}{-\dfrac{1}{x^2}} = \lim_{x \to 0^+} (-x) = 0 .
$$
Choisir la forme avec les dérivées plus simples. Dans l’autre forme, $\dfrac{x}{\dfrac{1}{\ln x}}$, la dérivée du dénominateur est $-\dfrac{1}{x \ln^2 x}$, et le quotient des dérivées est plus compliqué que l’expression originale.

::grafico{f="x*log(x)" punti="0,0,vuoto" xmin=-1 xmax=3 ymin=-1 ymax=3 titolo="La courbe de $x \ln x$ s’approche de l’origine lorsque $x \to 0^+$ parce que la limite de la forme $0 \cdot \infty$ équivaut à $0$. La valeur minimale est $-\dfrac{1}{e}$ à $x = \dfrac{1}{e}$"}

:::

:::osservazione{#forma-infinito-meno-infinito titolo="Forme indéterminée infini moins infini"}
La différence de deux fonctions qui tendent toutes deux à $+\infty$ ou les deux à $-\infty$ peut être écrite comme un quotient, généralement en plaçant les fractions sur un dénominateur commun. La limite $\displaystyle\lim_{x \to 0^+} \left( \frac{1}{x} - \frac{1}{e^{x} - 1} \right)$ a la forme $\infty - \infty$. L’utilisation du dénominateur commun donne
$$
\lim_{x \to 0^+} \frac{e^{x} - 1 - x}{x\,\left( e^{x} - 1 \right)} ,
$$
qui a la forme $\dfrac{0}{0}$. La différenciation du numérateur et du dénominateur donne $\dfrac{e^{x} - 1}{e^{x} - 1 + x\,e^{x}}$, toujours de la forme $\dfrac{0}{0}$. La différenciation donne encore
$$
\frac{e^{x}}{2e^{x} + x\,e^{x}} = \frac{1}{2 + x} ,
$$
qui tend vers $\dfrac{1}{2}$. La limite est donc $\dfrac{1}{2}$ et la même valeur est obtenue pour $x \to 0^-$.
:::

## Formes indéterminées 1^∞, 0^0 et ∞^0

:::osservazione{#forme-esponenziali titolo="Formes indéterminées avec la variable dans l’exposant"}
Pour évaluer une limite de la forme $\displaystyle\lim_{x \to x_0} f(x)^{g(x)}$ avec $f(x) > 0$, écrire la puissance comme exponentielle avec la base $e$ :
$$
f(x)^{g(x)} = e^{\,g(x) \ln f(x)} .
$$
Si l’exposant $g(x) \ln f(x)$ tend vers $L$, alors $f(x)^{g(x)}$ tend vers $e^{L}$ parce que la fonction exponentielle est continue. La limite est donc réduite à la limite de l’exposant. Pour les formes $1^{\infty}$, $0^{0}$ et $\infty^{0}$, l’exposant a la forme $0 \cdot \infty$. Pour évaluer sa limite, écrivez-la comme un quotient et appliquez la règle de L’Hôpital.

- Forme $0^{0}$ : pour $\displaystyle\lim_{x \to 0^+} x^{x}$, l’exposant est $x \ln x$, ce qui tend vers $0$, donc la limite est $e^{0} = 1$.
- Forme $1^{\infty}$ : pour $\displaystyle\lim_{x \to 0} (\cos x)^{\frac{1}{x^2}}$, l’exposant est $\dfrac{\ln \cos x}{x^2}$, qui a la forme $\dfrac{0}{0}$. Par la règle de L’Hôpital, sa limite est égale à celle de $\dfrac{-\dfrac{\sin x}{\cos x}}{2x} = -\dfrac{1}{2 \cos x} \cdot \dfrac{\sin x}{x}$, qui tend vers $-\dfrac{1}{2}$. Ainsi, la limite est $e^{-\frac{1}{2}} = \dfrac{1}{\sqrt{e}}$.
- Forme $\infty^{0}$ : pour $\displaystyle\lim_{x \to +\infty} x^{\frac{1}{x}}$, l’exposant est $\dfrac{\ln x}{x}$, qui tend vers $0$ par les taux de croissance relatifs à l’infini. Ainsi, la limite est $e^{0} = 1$.

::grafico{f="x^x" punti="0,1,vuoto" xmin=-1 xmax=2 ymin=-1 ymax=4 titolo="Le graphique de $x^{x}$ pour $x > 0$ approche $(0, 1)$ parce que la limite de la forme $0^{0}$ équivaut à $1$. Pour $x = 2$ la fonction est égale à $2^{2} = 4$"}

:::

:::attenzione
Les formes $1^{\infty}$, $0^{0}$ et $\infty^{0}$ sont évalués en utilisant la limite de l’exposant, et le résultat peut être n’importe quel nombre. La limite $\displaystyle\lim_{x \to 0} (\cos x)^{\frac{1}{x^2}}$ a la forme $1^{\infty}$ et égale $\dfrac{1}{\sqrt{e}}$, *pas* $1$. La limite $\displaystyle\lim_{x \to +\infty} \left( 1 + \frac{1}{x} \right)^{x}$, de la même forme, est égale à $e$, comme indiqué dans le chapitre sur les limites.
:::
