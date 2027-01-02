---
titolo: "Limites"
sommario: "Définir les voisinages et les points d’accumulation et distinguer les quatre cas de limite d’une fonction. Appliquer les théorèmes d’unicité, de conservation du signe et des gendarmes. Calculer des limites à l’aide des règles opératoires et des limites usuelles, comparer les grandeurs qui tendent vers zéro ou vers l’infini et étudier la limite d’une suite."
---

## Intervalles et voisinages

:::definizione{#intervalli titolo="Intervalles"}
Soient $a$ et $b$ soient deux nombres réels avec $a < b$. Un **intervalle** est l’ensemble des nombres réels entre $a$ et $b$, avec un paramètre inclus ou exclu :

| notation | nombres $x$ dans l’intervalle | nom |
| --- | --- | --- |
| $[a, b]$ | $a \leq x \leq b$ | intervalle fermé |
| $(a, b)$ | $a < x < b$ | intervalle ouvert |
| $[a, b)$ | $a \leq x < b$ | fermé à gauche et ouvert à droite |
| $(a, b]$ | $a < x \leq b$ | ouvert à gauche et fermé à droite |

Les nombres $a$ et $b$ sont les **les paramètres** de l’intervalle, et la différence $b - a$ est sa longueur. Les intervalles non limites sont écrits en utilisant les symboles $+\infty$ et $-\infty$. Par exemple, $[a, +\infty)$ est l’ensemble des nombres $x \geq a$, $(-\infty, b)$ est l’ensemble des nombres $x < b$, et le ensemble $\mathbb{R}$ peut également être écrit sous la forme de $(-\infty, +\infty)$.

Les intervalles décrivent les domaines de fonctions et les ensembles de solutions des inégalités. La solution de l’inégalité $x^2 < 4$ est l’intervalle ouvert $(-2, 2)$ de longueur $4$, et la solution de l’inégalité $2x - 6 \geq 0$ est l’intervalle non consolidé $[3, +\infty)$.
:::

:::definizione{#intorni titolo="Voisinages d’un point"}
Soit $x_0$ un nombre réel et $\delta$ un nombre positif. Le **voisinage symétrique** de $x_0$ de rayon $\delta$ est l’intervalle ouvert $(x_0 - \delta, x_0 + \delta)$ centré sur $x_0$. Ses points sont les nombres $x$ dont la distance de $x_0$ est inférieure à $\delta$, c’est-à-dire ceux qui satisfont à l’inégalité
$$
|x - x_0| < \delta .
$$
Plus généralement, un **voisinage** de $x_0$, indiqué par $I(x_0)$, est tout intervalle ouvert contenant $x_0$. L’intervalle $[x_0, x_0 + \delta)$ est appelé un voisinage de droite de $x_0$, et l’intervalle $(x_0 - \delta, x_0]$ est appelé un voisinage de gauche.

La notion de voisinage permet de préciser ce que signifie « un nombre $x$ est proche de $x_0$ ». Plus le rayon $\delta$ est petit, plus les points dans le voisinage sont proches de $x_0$. Par exemple, le voisinage symétrique de $3$ de rayon $0.1$ est l’intervalle $(2.9;\ 3.1)$, car l’inégalité $|x - 3| < 0.1$ est équivalente à $-0.1 < x - 3 < 0.1$, ou $2.9 < x < 3.1$.
:::

:::definizione{#intorni-infinito titolo="Voisinages de l’infini"}
Soit $a$ un vrai numéro. Un **voisinage de l’infini positif** est un intervalle $(a, +\infty)$, et un voisinage d’infinis négatifs est un intervalle $(-\infty, a)$. Pour $a > 0$, le ensemble $(-\infty, -a) \cup (a, +\infty)$ est appelé un voisinage d’infini sans spécifier un signe. Ses points sont les nombres qui satisfont $|x| > a$.

Ces voisinages donnent une signification précise à l’affirmation qu’un nombre $x$ est très grand ou a une très grande valeur absolue. Par exemple, l’intervalle $(1000, +\infty)$ est un voisinage de $+\infty$, et les chiffres satisfaisant $|x| > 10$ forment un voisinage d’infini.
:::

:::definizione{#punti-accumulazione titolo="Points d’accumulation et points isolés"}
Soit $A$ un ensemble de nombres réels. Un nombre $x_0$ est un **point d’accumulation** de $A$ si chaque voisinage de $x_0$ contient au moins un point de $A$ autre que $x_0$. Le nombre $x_0$ peut ou non appartenir à $A$. Un point $x_0$ de $A$ est un **point isolé** de $A$ si un voisinage de $x_0$ ne contient aucun autre point de $A$. Par exemple, pour le ensemble $A = (0, 1] \cup \{2\}$ :

- $0$ est un point d’accumulation de $A$ qui n’appartient pas à $A$, car chaque voisinage $(-\delta, \delta)$ avec $\delta < 1$ contient le point $\dfrac{\delta}{2}$, qui appartient à $(0, 1]$.
- $2$ est un point isolé de $A$, car le voisinage $(1.5;\ 2.5)$ ne contient aucun autre point de $A$.

La limite d’une fonction lorsque $x$ approche $x_0$ est définie seulement lorsque $x_0$ est un point d’accumulation du domaine $D$, car $x$ doit pouvoir approcher $x_0$ tout en restant dans $D$. Par exemple, la fonction $f(x) = \sqrt{x^3 - x^2}$ est définie lorsque $x^2 (x - 1) \geq 0$, c’est-à-dire pour $x = 0$ et pour $x \geq 1$. Son domaine est donc $D = \{0\} \cup [1, +\infty)$. Le point $0$ est isolé, de sorte que la limite comme $x \to 0$ est indéfinie, alors que le point $1$ est un point d’accumulation.
:::

## Limites finies lorsque x tend vers un réel

:::definizione{#limite-finito titolo="Limite finie en un point"}
L’idée est que les valeurs $f(x)$ se rapprochent arbitrairement d’un nombre $\ell$ alors que $x$ approche de $x_0$. Pour que cette précision soit donnée, choisissez une petite distance $\varepsilon$ et exigez que la distance entre $f(x)$ et $\ell$ soit inférieure à $\varepsilon$ pour tous les $x$ suffisamment proches de $x_0$.

Soit $f$ une fonction avec le domaine $D$, soit $x_0$ un point d’accumulation de $D$, et soit $\ell$ un nombre réel. Nous disons que $f(x)$ **approches** $\ell$ lorsque $x$ approche $x_0$, et écrire
$$
\lim_{x \to x_0} f(x) = \ell ,
$$
si pour chaque nombre $\varepsilon > 0$ il y a un nombre $\delta > 0$ tel que
$$
|f(x) - \ell| < \varepsilon \qquad \text{pour tout } x \text{ dans } D \text{ avec } 0 < |x - x_0| < \delta .
$$
En d’autres termes, la distance entre $f(x)$ et $\ell$ est inférieure au nombre choisi $\varepsilon$, à condition que la distance entre $x$ et $x_0$ soit inférieure à un $\delta$ approprié. La condition $0 < |x - x_0|$ exclut le point $x_0$, de sorte que la valeur $f(x_0)$ ne joue aucun rôle dans la définition, et la fonction n’a même pas besoin d’être définie à $x_0$. Sur le graphique, l’inégalité $|f(x) - \ell| < \varepsilon$ signifie que le point $\big( x, f(x) \big)$ se trouve dans la bande horizontale $\ell - \varepsilon < y < \ell + \varepsilon$.

Pour $f(x) = 2x + 1$ et $x_0 = 1$, la limite est $\ell = 3$. En effet, $|f(x) - 3| = |2x - 2| = 2\,|x - 1|$ et l’inégalité $2\,|x - 1| < \varepsilon$ sont équivalentes à $|x - 1| < \dfrac{\varepsilon}{2}$. Par conséquent, pour chaque $\varepsilon > 0$, le nombre $\delta = \dfrac{\varepsilon}{2}$ satisfait à la définition. Avec $\varepsilon = 1$, nous avons $\delta = \dfrac{1}{2}$, et pour $\dfrac{1}{2} < x < \dfrac{3}{2}$, les valeurs de $f$ se situent entre $2$ et $4$.

::grafico{f="2*x+1" area="4;2;0.5;1.5" segmenti="-1,2,3,2;-1,4,3,4;0.5,0,0.5,2;1.5,0,1.5,4" punti="1,3,pieno" xmin=-1 xmax=3 ymin=-1 ymax=7 legenda="y = 2x + 1" titolo="Avec $\varepsilon = 1$ et $\delta = \dfrac{1}{2}$, pour $\dfrac{1}{2} < x < \dfrac{3}{2}$, le graphique de $y = 2x + 1$ se trouve dans la bande $2 < y < 4$"}

:::

:::esempio{titolo="Limite en un point hors de l’ensemble de définition"}
La fonction $f(x) = \dfrac{x^2 - 4}{x - 2}$ a le domaine $D = \mathbb{R} \setminus \{2\}$, et $2$ est un point d’accumulation de $D$. Pour $x \neq 2$, le facteur numérateur et annuler le facteur commun :
$$
\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2 .
$$
Pour vérifier que la limite en tant que $x \to 2$ est $4$, notez que pour $x \neq 2$, nous avons $|f(x) - 4| = |x + 2 - 4| = |x - 2|$. Par conséquent, l’inégalité $|f(x) - 4| < \varepsilon$ tient pour $0 < |x - 2| < \varepsilon$, et nous pouvons prendre $\delta = \varepsilon$. Le graphique de $f$ est la droite $y = x + 2$ avec le point $(2, 4)$ enlevé. La fonction n’est pas définie à $2$, mais sa limite existe et égale $4$.

::grafico{f="(x^2-4)/(x-2)" punti="2,4,vuoto" segmenti="2,0,2,4;0,4,2,4" xmin=-3 xmax=4 ymin=-2 ymax=7 legenda="y = \dfrac{x^2 - 4}{x - 2}" titolo="Le graphique de $f(x) = \dfrac{x^2 - 4}{x - 2}$ est la droite $y = x + 2$ avec le point $(2, 4)$ enlevé, et la limite de $f$ lorsque $x \to 2$ est $4$"}

:::

:::definizione{#limite-destro-sinistro titolo="Limites à droite et à gauche"}
Si la définition d’une limite est limitée aux points avec $x > x_0$, c’est-à-dire à la condition $x_0 < x < x_0 + \delta$, elle donne la **limite à droite**, écrite $\displaystyle\lim_{x \to x_0^+} f(x)$. Le limiter aux points avec $x < x_0$, c’est-à-dire à la condition $x_0 - \delta < x < x_0$, donne la **limite à gauche** $\displaystyle\lim_{x \to x_0^-} f(x)$. La limite est la suivante : $x \to x_0$ existe et égale $\ell$ si et *seulement si* les limites de droite et de gauche existent et les deux sont égales à $\ell$.

Par exemple, la fonction qui équivaut à $x + 1$ pour $x < 1$ et $4 - x$ pour $x \geq 1$ a une limite de $x_0 = 1$ à gauche de $2$, parce que pour $x < 1$, les valeurs $x + 1$ approchent $2$, et une limite de $3$ à droite, parce que pour $x > 1$, les valeurs $4 - x$ approchent $3$. Les deux limites diffèrent, de sorte que la limite comme $x \to 1$ n’existe *pas*.

::grafico{linee="-2,-1 1,2;1,3 4,0" punti="1,2,vuoto;1,3,pieno" segmenti="1,0,1,3" xmin=-2 xmax=4 ymin=-2 ymax=4 titolo="La fonction est égale à $x + 1$ pour $x < 1$ et $4 - x$ pour $x \geq 1$, donc à $x_0 = 1$ la limite à gauche est $2$ et la limite à droite est $3$"}

:::

## Limites infinies lorsque x tend vers un réel

:::definizione{#limite-infinito titolo="Limite infinie en un point"}
L’idée est que les valeurs $f(x)$ dépassent un nombre donné lorsque $x$ approche $x_0$. Soit $f$ une fonction avec le domaine $D$, et soit $x_0$ un point d’accumulation de $D$. Nous écrivons
$$
\lim_{x \to x_0} f(x) = +\infty
$$
si pour chaque nombre $M > 0$ il y a un nombre $\delta > 0$ tel que $f(x) > M$ pour chaque $x$ dans $D$ avec $0 < |x - x_0| < \delta$. Le nombre $M$ est un seuil arbitrairement important que les valeurs de $f$ dépassent chaque fois que $x$ est suffisamment proche de $x_0$. La limite est $-\infty$ si la condition $f(x) > M$ est remplacée par $f(x) < -M$ dans la même définition.

Pour $f(x) = \dfrac{1}{x^2}$ et $x_0 = 0$, la limite est $+\infty$. En effet, pour $x \neq 0$, l’inégalité $\dfrac{1}{x^2} > M$ est équivalente à $x^2 < \dfrac{1}{M}$, ou $|x| < \dfrac{1}{\sqrt{M}}$, donc nous pouvons prendre $\delta = \dfrac{1}{\sqrt{M}}$. Avec $M = 4$ nous obtenons $\delta = \dfrac{1}{2}$, et avec $M = 100$ nous obtenons $\delta = \dfrac{1}{10}$.

::grafico{f="1/x^2" asintoti="x=0" segmenti="-3,4,3,4;-0.5,0,-0.5,4;0.5,0,0.5,4" xmin=-3 xmax=3 ymin=-1 ymax=9 legenda="y = \dfrac{1}{x^2}" titolo="Avec $M = 4$ et $\delta = \dfrac{1}{2}$, pour $0 < |x| < \dfrac{1}{2}$, le graphique de $y = \dfrac{1}{x^2}$ se situe au-dessus de la droite $y = 4$"}

Si l’on considère seulement $x > x_0$ ou $x < x_0$ seul, on obtient les limites infinies de droite et de gauche. Par exemple, $\dfrac{1}{x}$ approche $+\infty$ comme $x \to 0^+$ et $-\infty$ comme $x \to 0^-$, car pour $x$ positif près de $0$, le quotient $\dfrac{1}{x}$ est grand et positif, alors que pour $x$ négatif, il est négatif. Chaque fois qu’au moins une des deux limites à $x_0$ est infinie, la droite $x = x_0$ est appelée asymptote vertical du graphique. Les asymptotes sont étudiés dans le chapitre sur la continuité et les asymptotes.
:::

## Limites lorsque x tend vers l’infini

:::definizione{#limite-finito-all-infinito titolo="Limite finie à l’infini"}
Soit $f$ une fonction dont le domaine $D$ contient un voisinage de $+\infty$. Nous écrivons
$$
\lim_{x \to +\infty} f(x) = \ell
$$
si pour chaque nombre $\varepsilon > 0$ il y a un nombre $N > 0$ tel que $|f(x) - \ell| < \varepsilon$ pour chaque $x$ dans $D$ avec $x > N$. Le nombre $N$ joue le rôle que $\delta$ a joué dans la limite en un point, car la condition $x > N$ dit que $x$ se trouve dans le voisinage $(N, +\infty)$. Pour $x \to -\infty$, la condition $x > N$ est remplacée par $x < -N$. Lorsque $f(x)$ approche d’un nombre $\ell$ comme $x \to +\infty$ ou $x \to -\infty$, la droite $y = \ell$ est un asymptote horizontal du graphique.

Pour $f(x) = \dfrac{2x + 1}{x}$, la limite comme $x \to +\infty$ est $2$. En effet, $f(x) = 2 + \dfrac{1}{x}$, et pour $x > 0$, nous avons $|f(x) - 2| = \dfrac{1}{x}$. L’inégalité $\dfrac{1}{x} < \varepsilon$ est équivalente à $x > \dfrac{1}{\varepsilon}$, donc nous pouvons prendre $N = \dfrac{1}{\varepsilon}$. Avec $\varepsilon = \dfrac{1}{2}$, nous avons $N = 2$, et pour $x > 2$, les valeurs de $f$ se situent entre $2$ et $\dfrac{5}{2}$.

::grafico{f="(2*x+1)/x" area="2.5;1.5;2;10" asintoti="y=2" segmenti="0,2.5,10,2.5;0,1.5,10,1.5;2,0,2,2.5" xmin=0 xmax=10 ymin=0 ymax=5 legenda="y = \dfrac{2x + 1}{x}" titolo="Avec $\varepsilon = \dfrac{1}{2}$ et $N = 2$, pour $x > 2$, le graphique de $y = \dfrac{2x + 1}{x}$ se trouve dans la bande $\dfrac{3}{2} < y < \dfrac{5}{2}$"}

:::

:::definizione{#limite-infinito-all-infinito titolo="Limite infinie à l’infini"}
Soit $f$ une fonction dont le domaine $D$ contient un voisinage de $+\infty$. Nous écrivons
$$
\lim_{x \to +\infty} f(x) = +\infty
$$
si pour chaque nombre $M > 0$ il y a un nombre $N > 0$ tel que $f(x) > M$ pour chaque $x$ dans $D$ avec $x > N$. Les définitions de $-\infty$ sont obtenues en remplaçant $f(x) > M$ par $f(x) < -M$ ou $x > N$ par $x < -N$.

Par exemple, $\sqrt{x}$ approche $+\infty$ sous la forme de $x \to +\infty$. En effet, l’inégalité $\sqrt{x} > M$ est équivalente à $x > M^2$, donc nous pouvons prendre $N = M^2$. Avec $M = 10$, nous obtenons $N = 100$, et pour $x > 100$, nous avons $\sqrt{x} > 10$.
:::

:::osservazione{#quattro-definizioni titolo="Comparaison des quatre définitions"}
Les quatre définitions ont la même structure. Précisez d’abord la condition sur $f(x)$ pour un $\varepsilon$ ou $M$ arbitraire. Ensuite, trouvez une condition sur $x$, en utilisant $\delta$ ou $N$, qui le garantit.

| limite | condition $f(x)$ | condition $x$ |
| --- | --- | --- |
| $\displaystyle\lim_{x \to x_0} f(x) = \ell$ | $\lvert f(x) - \ell \rvert < \varepsilon$ | $0 < \lvert x - x_0 \rvert < \delta$ |
| $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ | $f(x) > M$ | $0 < \lvert x - x_0 \rvert < \delta$ |
| $\displaystyle\lim_{x \to +\infty} f(x) = \ell$ | $\lvert f(x) - \ell \rvert < \varepsilon$ | $x > N$ |
| $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ | $f(x) > M$ | $x > N$ |

Pour vérifier une limite, commencez par l’inégalité pour $f(x)$ et résolvez-la pour $x$. La limite est vérifiée si la solution contient un voisinage de $x_0$ avec au plus $x_0$ supprimé, ou un voisinage de $+\infty$.
:::

## Théorèmes sur les limites

::::teorema{#unicita-limite titolo="Unicité des limites"}
Si la limite de $f(x)$ est la limite de $x \to x_0$, alors elle est unique.

Le théorème nous permet de parler de la limite *le* d’une fonction. Il permet également de prouver qu’une limite n’existe pas. Si l’approche de $x_0$ de deux façons différentes donne deux valeurs différentes, la limite n’existe pas. Par exemple, $\dfrac{|x|}{x}$ équivaut à $1$ pour $x > 0$ et $-1$ pour $x < 0$, donc à $0$ la limite à droite est $1$ et la limite à gauche est $-1$, et la limite comme $x \to 0$ n’existe pas. Le théorème tient aussi pour $x \to +\infty$, pour $x \to -\infty$ et pour des limites infinies.

:::dimostrazione
L’idée est que deux bandes horizontales suffisamment étroites centrées sur deux nombres différents n’ont pas de points communs. Nous démontrons le cas de deux limites finies par contradiction. Supposons que $f(x)$ approche à la fois $\ell_1$ et $\ell_2$, avec $\ell_1 < \ell_2$, et choisissez
$$
\varepsilon = \frac{\ell_2 - \ell_1}{2} ,
$$
C’est-à-dire la moitié de la distance entre les deux nombres. Comme $f(x)$ approche $\ell_1$, il y a un $\delta_1 > 0$ tel que $|f(x) - \ell_1| < \varepsilon$ pour $0 < |x - x_0| < \delta_1$, et en particulier $f(x) < \ell_1 + \varepsilon$. Comme $f(x)$ approche $\ell_2$, il y a un $\delta_2 > 0$ tel que $|f(x) - \ell_2| < \varepsilon$ pour $0 < |x - x_0| < \delta_2$, et en particulier $f(x) > \ell_2 - \varepsilon$.

Soit $\delta$ le plus petit de $\delta_1$ et $\delta_2$. Puisque $x_0$ est un point d’accumulation du domaine, il y a un point $x$ dans le domaine avec $0 < |x - x_0| < \delta$, et les deux inégalités tiennent à ce point. Notre choix de $\varepsilon$ donne
$$
\ell_1 + \varepsilon = \ell_2 - \varepsilon = \frac{\ell_1 + \ell_2}{2} ,
$$
Donc, $f(x) < \dfrac{\ell_1 + \ell_2}{2}$ et $f(x) > \dfrac{\ell_1 + \ell_2}{2}$ devraient tenir, ce qui est impossible. Par conséquent, $\ell_1 = \ell_2$.
:::
::::

::::teorema{#permanenza-segno titolo="Théorème de conservation du signe"}
Si $\displaystyle\lim_{x \to x_0} f(x) = \ell$ avec $\ell \neq 0$, il y a un voisinage $I(x_0)$ dans lequel $f(x)$ a le même signe que $\ell$ pour chaque $x$ dans le domaine autre que $x_0$.

Le théorème donne le signe d’une fonction près de $x_0$ du signe de sa limite sans nous obliger à résoudre une inégalité. Par exemple, $\displaystyle\lim_{x \to 2} \left( x^3 - 3x \right) = 8 - 6 = 2$, qui est strictement positif. On a donc $x^3 - 3x > 0$ au voisinage de $2$. Le théorème est également en possession de $x \to \pm\infty$.

:::dimostrazione
Nous prouvons l’affaire $\ell > 0$. L’idée est d’utiliser une distance $\varepsilon$ inférieure à $\ell$ dans la définition d’une limite de sorte que la bande autour de $\ell$ se trouve entièrement au-dessus de l’axe $x$. Avec $\varepsilon = \dfrac{\ell}{2}$ il y a un $\delta > 0$ tel que, pour chaque $x$ dans le domaine avec $0 < |x - x_0| < \delta$,
$$
|f(x) - \ell| < \frac{\ell}{2} ,
\qquad
\text{c’est-à-dire}
\qquad
\ell - \frac{\ell}{2} < f(x) < \ell + \frac{\ell}{2} .
$$
En particulier, $f(x) > \dfrac{\ell}{2} > 0$, donc $f(x)$ est strictement positif dans le voisinage $(x_0 - \delta, x_0 + \delta)$, sauf éventuellement en $x_0$. Pour $\ell < 0$, choisissez $\varepsilon = -\dfrac{\ell}{2}$ et obtenez $f(x) < \dfrac{\ell}{2} < 0$ de la même manière.
:::
::::

:::attenzione
Une fonction positive près de $x_0$ peut avoir une limite $0$. La fonction $x^2$ est positive pour chaque $x \neq 0$, et $\displaystyle\lim_{x \to 0} x^2 = 0$. Ainsi, si $f(x) > 0$ au voisinage de $x_0$ et si la limite $\ell$ existe, on peut seulement conclure que $\ell \geq 0$. En effet, si $\ell < 0$, le théorème de préservation du signe impliquerait que la fonction était négative près de $x_0$.
:::

::::teorema{#teorema-confronto titolo="Théorème des gendarmes"}
Soit $f$, $g$ et $h$ soient trois fonctions définies dans un voisinage de $x_0$, à l’exception possible de $x_0$, de telle sorte que
$$
g(x) \leq f(x) \leq h(x)
$$
pour tout $x$ de ce voisinage distinct de $x_0$. Si $\displaystyle\lim_{x \to x_0} g(x) = \lim_{x \to x_0} h(x) = \ell$, alors $\displaystyle\lim_{x \to x_0} f(x) = \ell$ aussi.

Le théorème, également connu sous le nom de théorème des deux policiers, donne la limite d’une fonction bornée entre deux fonctions avec la même limite. Il est également valable pour $x \to \pm\infty$. Par exemple, pour calculer $\displaystyle\lim_{x \to +\infty} \frac{\sin x}{x}$, commencer par $-1 \leq \sin x \leq 1$. Pour $x > 0$, diviser les trois expressions par $x$ pour obtenir
$$
-\frac{1}{x} \leq \frac{\sin x}{x} \leq \frac{1}{x} .
$$
Les deux fonctions de délimitation approchent $0$ comme $x \to +\infty$, de sorte que par le **Presser le théorème** $\dfrac{\sin x}{x}$ approche également $0$.

::grafico{f="sin(x)/x;1/x;-1/x" xmin=0 xmax=20 ymin=-1 ymax=1.5 legenda="y = \dfrac{\sin x}{x};y = \dfrac{1}{x};y = -\dfrac{1}{x}" titolo="Pour $x > 0$, le graphique de $y = \dfrac{\sin x}{x}$ se situe entre les graphiques de $y = -\dfrac{1}{x}$ et $y = \dfrac{1}{x}$, qui approchent tous deux $0$ lorsque $x \to +\infty$"}

:::dimostrazione
L’idée est que $f$ se situe entre deux fonctions qui, près de $x_0$, restent toutes les deux dans la bande $\ell - \varepsilon < y < \ell + \varepsilon$. Correction de $\varepsilon > 0$. Puisque $g(x)$ approche $\ell$, il y a un $\delta_1 > 0$ tel que $\ell - \varepsilon < g(x)$ pour $0 < |x - x_0| < \delta_1$. Puisque $h(x)$ approche $\ell$, il y a un $\delta_2 > 0$ tel que $h(x) < \ell + \varepsilon$ pour $0 < |x - x_0| < \delta_2$. Choisir $\delta$ pas plus grand que $\delta_1$ ou $\delta_2$ et assez petit pour que l’intervalle $(x_0 - \delta, x_0 + \delta)$ se trouve dans le voisinage spécifié dans l’hypothèse. Pour $0 < |x - x_0| < \delta$ les trois inégalités se maintiennent alors simultanément, et
$$
\ell - \varepsilon < g(x) \leq f(x) \leq h(x) < \ell + \varepsilon .
$$
Par conséquent, $|f(x) - \ell| < \varepsilon$. Le nombre $\varepsilon$ est arbitraire, donc $f(x)$ approche $\ell$.
:::
::::

:::osservazione{#confronto-infinito titolo="Comparaison avec une limite infinie"}
Si $f(x) \geq g(x)$ au voisinage de $x_0$ et si $g(x)$ tend vers $+\infty$, alors $f(x)$ tend également vers $+\infty$. En effet, chaque fois que $g(x) > M$, nous avons aussi $f(x) \geq g(x) > M$. Ici, une fonction de délimitation suffit. Par exemple, $x + \sin x \geq x - 1$, parce que $\sin x \geq -1$ et $x - 1$ approchent $+\infty$ comme $x \to +\infty$, donc $\displaystyle\lim_{x \to +\infty} (x + \sin x) = +\infty$. De même, si $f(x) \leq g(x)$ et $g(x)$ approchent $-\infty$, alors $f(x)$ approche aussi $-\infty$.
:::

## Calcul de limites et formes indéterminées

:::teorema{#limiti-funzioni-elementari titolo="Limites des fonctions élémentaires"}
Soit $f$ une fonction élémentaire (une fonction polynomiale, rationnelle, racine, exponentielle, logarithme ou trigonométrique), ou une fonction obtenue à partir de ces fonctions par des sommes, des produits, des quotients et des compositions. Si $x_0$ appartient au domaine de $f$ et est un point d’accumulation de ce domaine, alors
$$
\lim_{x \to x_0} f(x) = f(x_0) .
$$
Dans ces cas, la limite peut donc être calculée en remplaçant $x_0$ par $x$. Par exemple,
$$
\lim_{x \to 2} \left( x^3 - x + 1 \right) = 7 ,
\qquad
\lim_{x \to \frac{\pi}{3}} \cos x = \frac{1}{2} ,
\qquad
\lim_{x \to e} \ln x = 1 .
$$
Cette propriété est appelée continuité et est étudiée dans le chapitre sur la continuité et les asymptotes. Aux points d’entrée du domaine, les limites peuvent être lues à partir des graphiques des fonctions élémentaires étudiés dans le chapitre sur les fonctions et leurs propriétés :

| $f(x)$ | limites aux paramètres du domaine |
| --- | --- |
| $x^n$, avec $n$ un nombre naturel, $n \geq 1$ | $+\infty$ comme $x \to +\infty$. Comme $x \to -\infty$, $+\infty$ si $n$ est pair et $-\infty$ si $n$ est impair |
| $\sqrt{x}$ | $+\infty$ comme $x \to +\infty$ |
| $a^{x}$, avec $a > 1$ | $+\infty$ comme $x \to +\infty$, $0$ comme $x \to -\infty$ |
| $a^{x}$, avec $0 < a < 1$ | $0$ comme $x \to +\infty$, $+\infty$ comme $x \to -\infty$ |
| $\log_a x$, avec $a > 1$ | $+\infty$ comme $x \to +\infty$, $-\infty$ comme $x \to 0^+$ |
| $\log_a x$, avec $0 < a < 1$ | $-\infty$ comme $x \to +\infty$, $+\infty$ comme $x \to 0^+$ |
| $\tan x$ | $+\infty$ comme $x \to \left( \dfrac{\pi}{2} \right)^-$, $-\infty$ comme $x \to \left( \dfrac{\pi}{2} \right)^+$ |
| $\arctan x$ | $\dfrac{\pi}{2}$ comme $x \to +\infty$, $-\dfrac{\pi}{2}$ comme $x \to -\infty$ |

Les fonctions $\sin x$ et $\cos x$ n’ont pas de limite en tant que $x \to \pm\infty$, car elles prennent chaque valeur entre $-1$ et $1$ infiniment souvent.
:::

:::teorema{#operazioni-limiti titolo="Limites de sommes, de produits et de quotients"}
Supposons que $\displaystyle\lim_{x \to x_0} f(x) = \ell$ et $\displaystyle\lim_{x \to x_0} g(x) = m$, où $\ell$ et $m$ sont des nombres réels. Alors
$$
\lim_{x \to x_0} \big( f(x) + g(x) \big) = \ell + m ,
\qquad
\lim_{x \to x_0} f(x)\,g(x) = \ell\,m ,
\qquad
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \frac{\ell}{m} \quad \text{si } m \neq 0 .
$$
Les mêmes résultats sont valables pour $x \to \pm\infty$. Le théorème nous permet de calculer la limite d’une expression à partir des limites de ses parties. Par exemple,
$$
\lim_{x \to 0} \frac{e^{x} + \cos x}{x + 2} = \frac{1 + 1}{0 + 2} = 1 .
$$
Les preuves utilisent la définition d’une limite et sont étudiées au niveau universitaire.
:::

:::teorema{#operazioni-infinito titolo="Opérations avec des limites infinies"}
Lorsque au moins une des limites de $f$ et $g$ est infinie, les règles suivantes s’appliquent. Ici $\ell$ est un nombre réel, et le signe du résultat suit les règles habituelles de signe.

- Somme : $\ell + (\pm\infty) = \pm\infty$, $\ (+\infty) + (+\infty) = +\infty$, $\ (-\infty) + (-\infty) = -\infty$.
- Produit : $\ell \cdot (\pm\infty) = \pm\infty$ si $\ell > 0$, avec le signe opposé si $\ell < 0$. Pour $\ (\pm\infty) \cdot (\pm\infty) = \pm\infty$, utilisez les règles de signe.
- Quotient : $\dfrac{\ell}{\pm\infty} = 0$, $\ \dfrac{\pm\infty}{\ell} = \pm\infty$ si $\ell \neq 0$, $\ \dfrac{\ell}{0} = \infty$ si $\ell \neq 0$.

Ces expressions sont courtes. Par exemple, $\dfrac{\ell}{\pm\infty} = 0$ signifie que si $f(x)$ approche $\ell$ et $g(x)$ approche $+\infty$ ou $-\infty$, alors $\dfrac{f(x)}{g(x)}$ approche $0$. Dans la règle pour $\dfrac{\ell}{0}$, le signe dépend du signe de $g(x)$ près de $x_0$. Nous écrivons $0^+$ si $g(x)$ approche $0$ par des valeurs positives et $0^-$ si elle approche $0$ par des valeurs négatives. Par exemple,
$$
\lim_{x \to 1^+} \frac{2}{x - 1} = \frac{2}{0^+} = +\infty ,
\qquad
\lim_{x \to 1^-} \frac{2}{x - 1} = \frac{2}{0^-} = -\infty ,
\qquad
\lim_{x \to +\infty} \frac{3}{x^2 + 1} = \frac{3}{+\infty} = 0 .
$$
:::

:::teorema{#limite-funzione-composta titolo="Limite d’une fonction composée"}
Supposons que $\displaystyle\lim_{x \to x_0} g(x) = t_0$, avec $g(x) \neq t_0$ pour tout $x \neq x_0$ d’un voisinage de $x_0$, et que $\displaystyle\lim_{t \to t_0} F(t) = L$. Alors
$$
\lim_{x \to x_0} F\big( g(x) \big) = L .
$$
Le théorème est aussi maintenu lorsque $x_0$, $t_0$ ou $L$ est infini. Il nous permet de calculer une limite en utilisant le **changement de variable** $t = g(x)$. Sa preuve est étudiée au niveau universitaire. Par exemple, pour $x \to 0^+$, définissez $t = \dfrac{1}{x}$, qui approche $+\infty$. Comme $e^{t}$ approche $+\infty$, nous avons $\displaystyle\lim_{x \to 0^+} e^{\frac{1}{x}} = +\infty$. Pour $x \to 0^-$, par contre, $t = \dfrac{1}{x}$ approche $-\infty$ et $e^{t}$ approche $0$, donc $\displaystyle\lim_{x \to 0^-} e^{\frac{1}{x}} = 0$.
:::

:::definizione{#forme-indeterminate titolo="Formes indéterminées"}
Dans certains cas, les lois limites ne déterminent pas le résultat, car la limite dépend des fonctions particulières en cause. Ces cas sont appelés **formes indéterminées**. Il y en a sept :
$$
+\infty - \infty ,
\qquad
0 \cdot \infty ,
\qquad
\frac{0}{0} ,
\qquad
\frac{\infty}{\infty} ,
\qquad
1^{\infty} ,
\qquad
0^{0} ,
\qquad
\infty^{0} .
$$
Par exemple, comme $x \to 0$, les quotients $\dfrac{x}{x}$, $\dfrac{x^2}{x}$ et $\dfrac{x}{x^3}$ ont tous la forme $\dfrac{0}{0}$, mais leurs limites sont $1$, $0$ et $+\infty$. Pour calculer une limite avec une forme indéterminée, réécrire l’expression en factorisant, en prenant un facteur commun ou en rationalisant, ou en utilisant des limites standard. La règle de L’Hôpital, qui s’applique aux formes $\dfrac{0}{0}$ et $\dfrac{\infty}{\infty}$, est étudiée dans le chapitre sur les théorèmes de calcul différentiel.
:::

:::esempio{titolo="Lever une forme indéterminée par factorisation"}
La limite
$$
\lim_{x \to 3} \frac{x^2 - 9}{x^2 - 2x - 3}
$$
a la forme $\dfrac{0}{0}$ parce que le numérateur et le dénominateur s’annulent à $x = 3$. Par le théorème des facteurs, les deux polynômes sont divisibles par $x - 3$, et nous avons
$$
\frac{x^2 - 9}{x^2 - 2x - 3} = \frac{(x - 3)(x + 3)}{(x - 3)(x + 1)} = \frac{x + 3}{x + 1} \qquad \text{pour } x \neq 3 .
$$
L’annulation est valide parce que le point $x = 3$ est exclu lorsque nous calculons la limite. L’expression finale est une fonction rationnelle définie à $3$, de sorte que la limite est égale à $\dfrac{6}{4} = \dfrac{3}{2}$.
:::

:::teorema{#limiti-razionali-infinito titolo="Limites des polynômes et des fonctions rationnelles à l’infini"}
Comme $x \to \pm\infty$, un polynôme a la même limite que son terme principal. Pour une fonction rationnelle $\dfrac{P(x)}{Q(x)}$, où $P$ a un degré $p$ et un coefficient de tête $a$, et $Q$ a un degré $q$ et un coefficient de tête $b$ :

- si $p < q$, la limite est $0$.
- si $p = q$, la limite est $\dfrac{a}{b}$.
- si $p > q$, la limite est infinie avec le signe de $\dfrac{a\,x^{p}}{b\,x^{q}}$.

Ces règles suivent en faisant abstraction de la puissance la plus élevée. Par exemple, comme $x \to +\infty$,
$$
x^3 - 5x^2 + 2 = x^3 \left( 1 - \frac{5}{x} + \frac{2}{x^3} \right) \to +\infty ,
\qquad
\frac{3x^2 - x}{2x^2 + 5} = \frac{x^2 \left( 3 - \dfrac{1}{x} \right)}{x^2 \left( 2 + \dfrac{5}{x^2} \right)} \to \frac{3}{2} .
$$
Dans le premier cas, la forme $+\infty - \infty$ disparaît parce que le facteur $1 - \dfrac{5}{x} + \dfrac{2}{x^3}$ approche $1$. Dans la seconde, la forme $\dfrac{\infty}{\infty}$ disparaît après l’annulation de $x^2$. De même, $\dfrac{x + 1}{x^2 + 4}$ approche $0$.
:::

:::esempio{titolo="Formes indéterminées impliquant des radicaux"}
La limite $\displaystyle\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$ a la forme $\dfrac{0}{0}$. Le fait de multiplier le numérateur et le dénominateur par $\sqrt{x} + 2$ donne la différence entre les carrés $x - 4$ et le numérateur :
$$
\frac{\sqrt{x} - 2}{x - 4} = \frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)} = \frac{x - 4}{(x - 4)(\sqrt{x} + 2)} = \frac{1}{\sqrt{x} + 2} ,
$$
donc la limite est $\dfrac{1}{4}$.

La limite $\displaystyle\lim_{x \to +\infty} \left( \sqrt{x^2 + 4x} - x \right)$ a la forme $+\infty - \infty$. Multiplier et diviser par $\sqrt{x^2 + 4x} + x$ puis calculer $x$, ce qui est positif :
$$
\begin{aligned}
\sqrt{x^2 + 4x} - x
&= \frac{x^2 + 4x - x^2}{\sqrt{x^2 + 4x} + x} \\[6pt]
&= \frac{4x}{x \left( \sqrt{1 + \dfrac{4}{x}} + 1 \right)} \\[6pt]
&= \frac{4}{\sqrt{1 + \dfrac{4}{x}} + 1} .
\end{aligned}
$$
Comme $x \to +\infty$ le dénominateur approche $2$, donc la limite est égale à $2$.
:::

:::attenzione
Pour prendre $x$ à l’extérieur d’une racine carrée, utilisez l’identifiant $\sqrt{x^2} = |x|$. Pour $x < 0$, cela donne $\sqrt{x^2} = -x$. Par exemple, pour $x \to -\infty$, nous avons $\sqrt{x^2 + 1} = |x| \sqrt{1 + \dfrac{1}{x^2}} = -x \sqrt{1 + \dfrac{1}{x^2}}$, donc
$$
\lim_{x \to -\infty} \frac{\sqrt{x^2 + 1}}{x} = \lim_{x \to -\infty} \left( -\sqrt{1 + \frac{1}{x^2}} \right) = -1 ,
$$
considérant que pour $x \to +\infty$ la même limite est égale à $1$. Le résultat $-1$ est en accord avec le signe de la fonction, qui est négatif pour $x < 0$.
:::

## Limites usuelles

::::teorema{#limite-notevole-seno titolo="Limite usuelle faisant intervenir le sinus"}
Lorsque $x$ est mesuré en radians,
$$
\lim_{x \to 0} \frac{\sin x}{x} = 1 .
$$
La limite a la forme $\dfrac{0}{0}$ et ne peut être trouvée par manipulation algébrique. Le résultat indique que pour $x$ proche de $0$, le sinus de $x$ est presque égal à $x$. Par exemple, $\sin 0.1 = 0.0998\ldots$. Cette limite est utilisée pour trouver la dérivée de $\sin x$ dans le chapitre sur les dérivées.

::grafico{f="sin(x)/x" punti="0,1,vuoto" xmin=-10 xmax=10 ymin=-1 ymax=2 legenda="y = \dfrac{\sin x}{x}" titolo="La fonction $y = \dfrac{\sin x}{x}$ n’est pas définie à $0$, et sa limite étant $x \to 0$ est $1$"}

:::dimostrazione
Premièrement, examinez $0 < x < \dfrac{\pi}{2}$. Sur le cercle de l’unité avec le centre $O$ et le rayon $1$, laissez $A(1, 0)$ et laissez $P(\cos x, \sin x)$ être le point sur le cercle pour lequel l’angle $A\widehat{O}P$ mesure $x$ radians. Soit $T(1, \tan x)$ le point où la droite $OP$ rencontre la tangente au cercle à $A$. L’idée est de comparer les zones de trois figures, chacune contenue dans le prochain : triangle $OAP$, secteur circulaire $OAP$ et triangle $OAT$.

::grafico{curve="cos(t),sin(t),0,1.5708" segmenti="0,0,1,0.8423;1,0,1,0.8423;0.7648,0.6442,1,0;0.7648,0.6442,0.7648,0" punti="0,0,pieno,O;1,0,pieno,A;0.7648,0.6442,pieno,P;1,0.8423,pieno,T" etichette="0.62,0.3,sin x;1.05,0.42,tan x" xmin=-0.2 xmax=1.4 ymin=-0.2 ymax=1.2 uguale=1 legenda=0 titolo="Pour $0 < x < \dfrac{\pi}{2}$, le triangle $OAP$ est contenu dans le secteur circulaire $OAP$, qui est contenu dans le triangle $OAT$"}

- Triangle $OAP$ a la base $OA = 1$ et la hauteur égale à la coordonnée verticale de $P$, à savoir $\sin x$, de sorte que sa surface est $\dfrac{\sin x}{2}$.
- Le secteur circulaire a rayon $1$ et angle $x$. L’aire d’un secteur est proportionnelle à son angle, et l’ensemble du disque, avec l’angle $2\pi$, a l’aire $\pi$. Par conséquent, l’aire du secteur est $\dfrac{x}{2}$.
- Triangle $OAT$ a base $OA = 1$ et hauteur $AT = \tan x$, donc son aire est $\dfrac{\tan x}{2}$.

Chaque figure est contenue dans la suivante, donc $\dfrac{\sin x}{2} < \dfrac{x}{2} < \dfrac{\tan x}{2}$. Multiplier par $2$ donne
$$
\sin x < x < \frac{\sin x}{\cos x} .
$$
Comme $\sin x > 0$, les trois expressions peuvent être divisées par $\sin x$ sans inverser les inégalités :
$$
1 < \frac{x}{\sin x} < \frac{1}{\cos x} .
$$
Les trois expressions sont positives, et la prise de leurs réciproques inverse les inégalités :
$$
\cos x < \frac{\sin x}{x} < 1 .
$$
Comme $x \to 0^+$ nous avons $\cos x \to 1$, et la constante $1$ approche $1$. Le **Presser le théorème** donne donc $\displaystyle\lim_{x \to 0^+} \frac{\sin x}{x} = 1$.

Pour $x < 0$, on remarque que $\dfrac{\sin(-x)}{-x} = \dfrac{-\sin x}{-x} = \dfrac{\sin x}{x}$ car le sinus est une fonction impaire. La fonction $\dfrac{\sin x}{x}$ est donc uniforme, et sa limite à gauche à $0$ égale sa limite à droite. Ainsi, la limite comme $x \to 0$ est $1$.
:::
::::

:::teorema{#limiti-goniometrici titolo="Limites déduites de la limite usuelle du sinus"}
Avec $x$ dans les radians, nous avons
$$
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2} ,
\qquad
\lim_{x \to 0} \frac{1 - \cos x}{x} = 0 ,
\qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1 .
$$
Pour la première limite, multipliez le numérateur et le dénominateur par $1 + \cos x$ et utilisez l’identité $1 - \cos^2 x = \sin^2 x$ :
$$
\frac{1 - \cos x}{x^2} = \frac{1 - \cos^2 x}{x^2 (1 + \cos x)} = \left( \frac{\sin x}{x} \right)^2 \cdot \frac{1}{1 + \cos x} ,
$$
qui approche $1^2 \cdot \dfrac{1}{2} = \dfrac{1}{2}$. La deuxième limite suit la première parce que $\dfrac{1 - \cos x}{x} = \dfrac{1 - \cos x}{x^2} \cdot x$ approche $\dfrac{1}{2} \cdot 0 = 0$. La troisième est issue de $\dfrac{\tan x}{x} = \dfrac{\sin x}{x} \cdot \dfrac{1}{\cos x}$, qui approche $1 \cdot 1 = 1$.

Par le théorème sur les limites des fonctions composites, les limites standard tiennent également lorsque $x$ est remplacé par une fonction $g(x)$ qui approche $0$. Par exemple, avec $t = 5x$,
$$
\lim_{x \to 0} \frac{\sin (5x)}{x} = \lim_{x \to 0} 5 \cdot \frac{\sin (5x)}{5x} = 5 \cdot 1 = 5 .
$$
:::

:::esempio{titolo="Une limite comportant deux limites trigonométriques standard"}
La limite $\displaystyle\lim_{x \to 0} \frac{1 - \cos (2x)}{x \sin x}$ a la forme $\dfrac{0}{0}$. Multiplier et diviser par $4x^2 = (2x)^2$ pour faire ressortir la limite standard de cosinus avec $t = 2x$ :
$$
\frac{1 - \cos (2x)}{x \sin x} = \frac{1 - \cos (2x)}{(2x)^2} \cdot \frac{4x^2}{x \sin x} = \frac{1 - \cos (2x)}{(2x)^2} \cdot 4 \cdot \frac{x}{\sin x} .
$$
Le premier facteur approche $\dfrac{1}{2}$ et le dernier $1$, donc la limite est $\dfrac{1}{2} \cdot 4 \cdot 1 = 2$.
:::

:::teorema{#limite-notevole-e titolo="Limite usuelle définissant e"}
On a
$$
\lim_{x \to +\infty} \left( 1 + \frac{1}{x} \right)^{x} = e ,
\qquad
\lim_{x \to -\infty} \left( 1 + \frac{1}{x} \right)^{x} = e ,
$$
où $e = 2.71828\ldots$ est le numéro d’Euler, la base du logarithme népérien. La limite a la forme $1^{\infty}$ parce que la base approche $1$ et l’exposant approche l’infini. Les valeurs de la fonction approchent $e$ à mesure que $x$ augmente :

| $x$ | $1$ | $10$ | $100$ | $1000$ |
| --- | --- | --- | --- | --- |
| $\left( 1 + \dfrac{1}{x} \right)^{x}$ | $2$ | $2.5937\ldots$ | $2.7048\ldots$ | $2.7169\ldots$ |

La preuve est étudiée au niveau universitaire. Cette limite donne les limites exponentielles et logarithmiques standard utilisées pour calculer les dérivées de $e^{x}$ et $\ln x$.

::grafico{f="(1+1/x)^x" asintoti="y=2.71828" xmin=0 xmax=20 ymin=0 ymax=4 legenda="y = \left( 1 + \dfrac{1}{x} \right)^{x}" titolo="Pour $x \to +\infty$ la fonction $y = \left( 1 + \dfrac{1}{x} \right)^{x}$ augmente et s’s’approche de la droite $y = e$"}

:::

:::teorema{#limiti-esponenziali-logaritmici titolo="Limites dérivées de la limite définissant e"}
Pour chaque nombre réel $k$ et chaque $a > 0$, nous avons
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{k}{x} \right)^{x} = e^{k} ,
\qquad
\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e ,
$$
$$
\lim_{x \to 0} \frac{\ln (1 + x)}{x} = 1 ,
\qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1 ,
\qquad
\lim_{x \to 0} \frac{a^{x} - 1}{x} = \ln a ,
\qquad
\lim_{x \to 0} \frac{(1 + x)^{k} - 1}{x} = k .
$$
Ces limites sont suivies d’un changement de variable.

- Pour $k \neq 0$, définissez $t = \dfrac{x}{k}$, qui tend vers l’infini. Ensuite, $\left( 1 + \dfrac{k}{x} \right)^{x} = \left[ \left( 1 + \dfrac{1}{t} \right)^{t} \right]^{k}$, qui approche $e^{k}$. Pour $k = 0$ la fonction est égale à $1 = e^{0}$.
- Avec $t = \dfrac{1}{x}$, qui tend vers l’infini comme $x \to 0$, nous obtenons $(1 + x)^{\frac{1}{x}} = \left( 1 + \dfrac{1}{t} \right)^{t}$, qui approche $e$.
- Par les propriétés des logarithmes, $\dfrac{\ln(1 + x)}{x} = \ln (1 + x)^{\frac{1}{x}}$, qui approche $\ln e = 1$.
- Avec $t = e^{x} - 1$, qui approche $0$, nous avons $x = \ln (1 + t)$, donc $\dfrac{e^{x} - 1}{x} = \dfrac{t}{\ln(1 + t)}$, qui approche $1$.
- Comme $a^{x} = e^{x \ln a}$, pour $a \neq 1$, nous avons $\dfrac{a^{x} - 1}{x} = \dfrac{e^{x \ln a} - 1}{x \ln a} \cdot \ln a$, qui approche $\ln a$. Pour $a = 1$ la fonction est égale à $0 = \ln 1$.
- Comme $(1 + x)^{k} = e^{k \ln (1 + x)}$, pour $k \neq 0$, nous avons $\dfrac{(1 + x)^{k} - 1}{x} = \dfrac{e^{k \ln(1 + x)} - 1}{k \ln (1 + x)} \cdot k \cdot \dfrac{\ln (1 + x)}{x}$, qui approche $1 \cdot k \cdot 1 = k$.

Par exemple, $\displaystyle\lim_{x \to 0} \frac{\ln (1 + 3x)}{x} = \lim_{x \to 0} 3 \cdot \frac{\ln (1 + 3x)}{3x} = 3$, et $\displaystyle\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x} = \frac{1}{2}$, avec $k = \dfrac{1}{2}$.
:::

:::esempio{titolo="Une forme indéterminée du type 1 élevé à l’infini"}
La limite $\displaystyle\lim_{x \to +\infty} \left( \frac{x + 2}{x} \right)^{3x}$ a la forme $1^{\infty}$ parce que la base approche $1$. Écrire la base comme $1 + \dfrac{2}{x}$ et utiliser les lois des exposants :
$$
\left( \frac{x + 2}{x} \right)^{3x} = \left( 1 + \frac{2}{x} \right)^{3x} = \left[ \left( 1 + \frac{2}{x} \right)^{x} \right]^{3} .
$$
Par la limite standard avec $k = 2$, la puissance $\left( 1 + \dfrac{2}{x} \right)^{x}$ approche $e^{2}$, donc la limite est égale à $\left( e^{2} \right)^{3} = e^{6}$.
:::

## Infiniment petits et infiniment grands

:::definizione{#infinitesimi titolo="Infiniment petits et infiniment grands"}
Une fonction $f$ est une **infinitésimal** comme $x \to x_0$ si $\displaystyle\lim_{x \to x_0} f(x) = 0$, et une **infiniment grande** comme $x \to x_0$ si la limite est $+\infty$, $-\infty$ ou infini sans signe spécifié. La même définition s’applique à $x \to \pm\infty$. Par exemple, comme $x \to 0$, les fonctions $x^2$, $\sin x$, $1 - \cos x$ et $e^{x} - 1$ sont infinitésimales, tandis que $\dfrac{1}{x^2}$ est infiniment grande. Comme $x \to +\infty$, les fonctions $e^{x}$ et $\ln x$ sont infiniment grandes et $\dfrac{1}{x}$ est infinitésimal. Le quotient de deux infinitésimaux a la forme $\dfrac{0}{0}$, et le quotient de deux fonctions infiniment grandes a la forme $\dfrac{\infty}{\infty}$. Pour cette raison, les infinitésimaux ou les fonctions infiniment grandes sont comparés en utilisant la limite de leur quotient.
:::

:::definizione{#confronto-infinitesimi titolo="Comparer des infiniment petits"}
Soient $f$ et $g$ deux infinitésimaux comme $x \to x_0$, avec $g(x) \neq 0$ pour $x \neq x_0$ proche de $x_0$. Considérer la limite $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$.

- Si la limite est $0$, alors $f$ est un infinitésimal d’**ordre supérieur** par rapport à $g$, ce qui signifie qu’il approche $0$ plus rapidement.
- Si la limite est un nombre $\ell \neq 0$, alors $f$ et $g$ sont des infinitésimaux du même ordre. En particulier, si $\ell = 1$, alors $f$ et $g$ sont **équivalent**, et nous écrivons $f(x) \sim g(x)$.
- Si la limite est infinie, alors $f$ est un infinitésimal d’ordre inférieur à $g$.
- Si la limite n’existe pas, les deux infinitésimaux ne peuvent pas être comparés de cette manière.

Un $f$ infinitésimal est de l’ordre $\alpha > 0$ par rapport à $x$ comme $x \to 0$ si $\dfrac{f(x)}{x^{\alpha}}$ approche d’un nombre autre que $0$. Il découle des limites standard que $x \to 0$,
$$
\sin x \sim x ,
\qquad
\tan x \sim x ,
\qquad
\ln (1 + x) \sim x ,
\qquad
e^{x} - 1 \sim x ,
\qquad
1 - \cos x \sim \frac{x^2}{2} .
$$
$1 - \cos x$ est donc un infinitésimal de l’ordre $2$, c’est-à-dire d’ordre supérieur à $x$, et $\sin x$ est un infinitésimal de l’ordre $1$.

::grafico{f="x;1-cos(x)" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda="y = x;y = 1 - \cos x" titolo="Pour $x$ proche de $0$, les valeurs de $1 - \cos x$ sont beaucoup plus faibles que celles de $x$ car $1 - \cos x$ est un infinitésimal de l’ordre $2$"}

:::

:::teorema{#sostituzione-infinitesimi titolo="Remplacement par des infiniment petits équivalents"}
Supposons que $f \sim f_1$ et $g \sim g_1$ soient $x \to x_0$. Alors
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f_1(x)}{g_1(x)} ,
$$
dans le sens que si l’une ou l’autre limite existe, l’autre existe également et les deux limites sont égales. En effet,
$$
\frac{f(x)}{g(x)} = \frac{f(x)}{f_1(x)} \cdot \frac{f_1(x)}{g_1(x)} \cdot \frac{g_1(x)}{g(x)} ,
$$
et le premier et dernier facteurs approche $1$. De plus, en somme, les termes de l’ordre supérieur peuvent être négligés. Par exemple, $x + 3x^2 \sim x$ comme $x \to 0$ parce que $\dfrac{x + 3x^2}{x} = 1 + 3x$ approche $1$.

Ce principe permet de remplacer chaque infinitésimal par un principe plus simple. Par exemple, puisque $\sin (3x) \sim 3x$ et $e^{2x} - 1 \sim 2x$,
$$
\lim_{x \to 0} \frac{\sin (3x)}{e^{2x} - 1} = \lim_{x \to 0} \frac{3x}{2x} = \frac{3}{2} .
$$
:::

:::attenzione
Cette substitution s’applique aux facteurs d’un produit ou d’un quotient, mais pas aux termes d’une différence. Dans la limite $\displaystyle\lim_{x \to 0} \frac{\tan x - \sin x}{x^3}$, remplacer $\tan x$ et $\sin x$ par $x$ donnerait $\dfrac{0}{x^3} = 0$, ce qui est incorrect. Au lieu de cela, écrivez le numérateur comme un produit :
$$
\tan x - \sin x = \frac{\sin x}{\cos x} - \sin x = \frac{\sin x \, (1 - \cos x)}{\cos x} = \tan x \, (1 - \cos x) \sim x \cdot \frac{x^2}{2} ,
$$
donc la limite est $\dfrac{1}{2}$.
:::

:::definizione{#confronto-infiniti titolo="Comparaison des fonctions infiniment grandes"}
Soient $f$ et $g$ soient des fonctions infiniment grandes comme $x \to x_0$ ou $x \to \pm\infty$. Si $\dfrac{f(x)}{g(x)}$ tend vers l’infini, alors $f$ est infiniment grand et d’**ordre supérieur** à $g$. Si le quotient approche d’un nombre autre que $0$, les deux fonctions ont le même ordre. Si elle approche $0$, alors $f$ est d’ordre inférieur. Comme $x \to +\infty$, un polynôme de degré $n$ est infiniment grand de l’ordre $n$ par rapport à $x$. Par exemple, $x^2 + 1$ est d’ordre supérieur à $x$ parce que $\dfrac{x^2 + 1}{x}$ approche $+\infty$.

En somme, les fonctions infiniment grandes, les termes de l’ordre inférieur peuvent être négligés. La règle de la limite des fonctions rationnelles à l’infini est un cas particulier de ce principe. Par exemple, comme $x \to +\infty$ la fonction $\dfrac{x^3 + x}{2x^3 - 5}$ a la même limite que $\dfrac{x^3}{2x^3} = \dfrac{1}{2}$.
:::

:::teorema{#gerarchia-infiniti titolo="Croissances comparées"}
Comme $x \to +\infty$, avec $\alpha > 0$ et $a > 1$, nous avons
$$
\lim_{x \to +\infty} \frac{\ln x}{x^{\alpha}} = 0 ,
\qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
Par conséquent, comme $x \to +\infty$, le logarithme croît plus lentement que chaque puissance de $x$, et chaque puissance de $x$ croît plus lentement que chaque exponentielle avec une base supérieure à $1$. De deux exponentielles avec $1 < a < b$, celui avec la base plus grande croît plus vite parce que $\dfrac{a^{x}}{b^{x}} = \left( \dfrac{a}{b} \right)^{x}$ approche $0$. Les deux limites sont prouvées en utilisant la règle de L’Hôpital dans le chapitre sur les théorèmes de calcul différentiel.

Par exemple, diviser le numérateur et le dénominateur par $2^{x}$ donne
$$
\lim_{x \to +\infty} \frac{x^3 + 2^{x}}{3 \cdot 2^{x} - x^5} = \lim_{x \to +\infty} \frac{\dfrac{x^3}{2^{x}} + 1}{3 - \dfrac{x^5}{2^{x}}} = \frac{0 + 1}{3 - 0} = \frac{1}{3} .
$$
:::

## Limites de suites

:::definizione{#successioni titolo="Suites"}
Une **suite** est une fonction qui attribue à chaque nombre naturel $n$ un nombre réel $a_n$, appelé le terme $n$ de la suite. Habituellement, $n$ commence par $0$ ou $1$. Par exemple, la suite $a_n = \dfrac{1}{n}$, avec $n \geq 1$, a des termes $1, \dfrac{1}{2}, \dfrac{1}{3}, \dfrac{1}{4}, \ldots$, et les termes de la suite $a_n = (-1)^n$ alternent entre $1$ et $-1$.
:::

:::definizione{#limite-successione titolo="Limite d’une suite"}
La variable $n$ ne prend que des valeurs de nombre naturelles, de sorte que la seula limite considérée pour une suite est la limite comme $n \to +\infty$. Nous écrivons $\displaystyle\lim_{n \to +\infty} a_n = \ell$ si pour chaque $\varepsilon > 0$ il y a un nombre $N$ tel que $|a_n - \ell| < \varepsilon$ pour chaque $n > N$. Dans ce cas, la suite s’appelle **convergente**. Si $a_n$ approche soit $+\infty$ soit $-\infty$, avec une définition analogue, la suite se distingue par l’infini. Si sa limite n’existe pas, la suite est appelée oscillatoire.

Par exemple, $a_n = \dfrac{2n + 1}{n} = 2 + \dfrac{1}{n}$ converge vers $2$. En effet, $|a_n - 2| = \dfrac{1}{n}$ et l’inégalité $\dfrac{1}{n} < \varepsilon$ sont valables pour $n > \dfrac{1}{\varepsilon}$. Avec $\varepsilon = \dfrac{1}{100}$, chaque terme avec $n > 100$ est dans le centième de $2$. La suite $(-1)^n$ oscille parce que ses termes continuent de alterner entre $1$ et $-1$.
:::

:::teorema{#successioni-funzioni titolo="Limites de suites et limites de fonctions"}
Soit $a_n = f(n)$, où $f$ est une fonction définie au voisinage de $+\infty$. Si $\displaystyle\lim_{x \to +\infty} f(x) = L$, fini ou infini, alors $\displaystyle\lim_{n \to +\infty} a_n = L$.

Le théorème permet de calculer la limite d’une suite en utilisant les lois limites et les limites standard pour les fonctions. La preuve est étudiée au niveau universitaire. Par exemple,
$$
\lim_{n \to +\infty} \frac{n^2 + 1}{3n^2} = \frac{1}{3} ,
\qquad
\lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} = e ,
\qquad
\lim_{n \to +\infty} \frac{\ln n}{n} = 0 .
$$
:::

:::teorema{#progressioni titolo="Limites des suites arithmétiques et géométriques"}
Une suite arithmétique avec différence commune $d$ a des termes $a_n = a_1 + (n - 1)\,d$. Comme $n \to +\infty$, il diverge à $+\infty$ si $d > 0$, diverge à $-\infty$ si $d < 0$, et est constant si $d = 0$.

Une suite géométrique avec premier terme $a_1 \neq 0$ et rapport commun $q$ a des termes $a_n = a_1\,q^{\,n-1}$, donc sa limite dépend de la limite de $q^n$ :

- si $q > 1$, alors $q^n$ approche $+\infty$.
- si $q = 1$, puis $q^n = 1$ pour chaque $n$.
- si $-1 < q < 1$, alors $q^n$ approche $0$.
- si $q \leq -1$, alors $q^n$ n’a pas de limite parce que ses termes changent signe à chaque étape.

Pour $q \neq 1$, la somme des premiers termes $n$ d’une suite géométrique est
$$
S_n = a_1 \cdot \frac{1 - q^n}{1 - q} .
$$
Si $-1 < q < 1$, le terme $q^n$ approche $0$, alors $S_n$ approche $\dfrac{a_1}{1 - q}$. Par exemple, avec $a_1 = 1$ et $q = \dfrac{1}{2}$, la somme $1 + \dfrac{1}{2} + \dfrac{1}{4} + \ldots + \dfrac{1}{2^{n-1}}$ équivaut à $S_n = 2 \left( 1 - \dfrac{1}{2^n} \right)$ et s’approche de $2$ comme $n \to +\infty$.
:::
