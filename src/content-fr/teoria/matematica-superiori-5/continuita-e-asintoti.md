---
titolo: "Continuité et asymptotes"
sommario: "Étudier la continuité en un point et sur un intervalle, classer les discontinuités et appliquer les théorèmes des bornes atteintes, des valeurs intermédiaires et de Bolzano. Approcher un zéro par dichotomie, déterminer les asymptotes verticales, horizontales ou obliques et tracer la courbe représentative."
---

## Fonctions continues

:::definizione{#continuita-punto titolo="Continuité en un point"}
Soit $f$ une fonction définie dans un voisinage $I(x_0)$ de $x_0$, y compris au point $x_0$ lui-même. La fonction $f$ est **continue** à $x_0$ si
$$
\lim_{x \to x_0} f(x) = f(x_0) .
$$
Cette égalité exige trois conditions à respecter simultanément :
$$
\begin{cases}
f(x_0) \text{ existe} \\[4pt]
\displaystyle\lim_{x \to x_0} f(x) \text{ existe et est fini} \\[4pt]
\displaystyle\lim_{x \to x_0} f(x) = f(x_0)
\end{cases}
$$
Par définition d’une limite du chapitre sur les limites, la continuité à $x_0$ signifie que pour chaque $\varepsilon > 0$ il y a un $\delta > 0$ tel que $|f(x) - f(x_0)| < \varepsilon$ pour chaque $x$ satisfaisant $|x - x_0| < \delta$. En d’autres termes, si $x$ est proche de $x_0$, alors $f(x)$ est proche de $f(x_0)$. Par exemple, $f(x) = x^2 + 1$ est continu à $x_0 = 2$ parce que $f(2) = 5$ et $\displaystyle\lim_{x \to 2} \left( x^2 + 1 \right) = 5$.
:::

:::definizione{#continuita-destra-sinistra titolo="Continuité à droite et à gauche"}
Soit $f$ une fonction définie à $x_0$ et à droite de $x_0$. La fonction est **continu de droite** à $x_0$ si $\displaystyle\lim_{x \to x_0^+} f(x) = f(x_0)$. De même, la limite à gauche définit **continuité à partir de la gauche**. Une limite existe si et seulement si les limites de droite et de gauche existent et sont égales. Par conséquent, $f$ est continu à $x_0$ si et *seulement si* il est continu à partir de la droite et de la gauche.

Cette définition est utile pour les fonctions à la pièce. Pour la fonction égale à $x^2$ lorsque $x \leq 1$ et $2x$ lorsque $x > 1$, nous avons $f(1) = 1$. La limite à gauche en $1$ vaut $1$. La fonction est donc continue à gauche. La limite à droite est $2$, donc la fonction n’est *pas* continue de la droite et est donc discontinue à $1$.
:::

:::definizione{#continuita-intervallo titolo="Continuité sur un intervalle"}
Une fonction est **continu sur un intervalle** si elle est **continue** à chaque point de l’intervalle. À un point final qui appartient à l’intervalle, seule une continuité unilatérale est nécessaire. Par exemple, $f$ est continu sur $[a, b]$ s’il est continu à chaque point de $(a, b)$, continu à droite à $a$ et continu à gauche à $b$. Une fonction qui est continue à chaque point de son domaine est simplement appelée continue.

Le graphique d’une fonction continue sur un intervalle peut être dessiné sans soulever le crayon de la page. La fonction $\sqrt{x}$ est continue sur $[0, +\infty)$, et à $0$ elle est continue à partir de la droite parce que $\displaystyle\lim_{x \to 0^+} \sqrt{x} = 0 = \sqrt{0}$.
:::

:::teorema{#continuita-funzioni-elementari titolo="Continuité des fonctions élémentaires et de leurs combinaisons"}
Les fonctions élémentaires sont continues à chaque point de leur domaine. Il s’agit notamment de polynômes, de fonctions rationnelles, de racines, de puissances, de fonctions exponentielles et logarithmiques, de fonctions trigonométriques et de fonctions trigonométriques inverses. De plus, si $f$ et $g$ sont continus à $x_0$, alors les éléments suivants sont également continus à $x_0$ :
$$
f + g ,
\qquad
f - g ,
\qquad
f \cdot g ,
\qquad
\frac{f}{g} \quad \text{si } g(x_0) \neq 0 .
$$
Si $g$ est continu à $x_0$ et $f$ est continu à $g(x_0)$, alors la fonction composite $f\big( g(x) \big)$ est continue à $x_0$.

Le théorème nous permet de trouver la limite d’une fonction continue par substitution, c’est-à-dire en évaluant la fonction au point. Par exemple,
$$
\lim_{x \to 2} \frac{x^2 + 1}{x + 3} = \frac{4 + 1}{2 + 3} = 1 ,
\qquad
\lim_{x \to \pi} x \cos x = \pi \cos \pi = -\pi .
$$
Pour les polynômes et les fonctions rationnelles, le théorème découle des lois limites pour les sommes, les produits et les quotients. La preuve des autres fonctions est fournie au niveau universitaire.
:::

:::esempio{titolo="Limite d’une fonction composée"}
Nous évaluons $\displaystyle\lim_{x \to 0} e^{\frac{\sin x}{x}}$. Par la limite standard du chapitre sur les limites, l’exposant $\dfrac{\sin x}{x}$ approche $1$. La fonction exponentielle est continue à $1$, donc
$$
\lim_{x \to 0} e^{\frac{\sin x}{x}} = e^{1} = e .
$$
:::

## Points de discontinuité

:::definizione{#punto-discontinuita titolo="Point de discontinuité"}
Soit $f$ une fonction définie au voisinage de $x_0$, sauf éventuellement en $x_0$. Le point $x_0$ est un **point de discontinuité** de $f$ si $f$ n’est pas continu à $x_0$. Cela se produit dans deux cas :

- $f$ est défini à $x_0$, mais la limite étant que $x \to x_0$ n’existe pas, est infinie ou diffère de $f(x_0)$.
- $f$ n’est pas défini à $x_0$ mais est défini à tous les points voisins autres que $x_0$.

Par exemple, la fonction $\dfrac{1}{x}$ n’est pas définie à $0$, mais est définie à tous les autres points. Par conséquent, $0$ est un point de discontinuité. Les discontinuités se répartissent en trois catégories selon les limites de droite et de gauche.
:::

:::definizione{#discontinuita-prima-specie titolo="Discontinuité de première espèce"}
Le point $x_0$ est une **discontinuité du premier genre** si les limites de droite et de gauche de $f$ à $x_0$ existent, sont finies et sont inégales :
$$
\lim_{x \to x_0^-} f(x) = \ell_1 ,
\qquad
\lim_{x \to x_0^+} f(x) = \ell_2 ,
\qquad
\ell_1 \neq \ell_2 .
$$
Le nombre $|\ell_2 - \ell_1|$ est la taille de la **saute** de la fonction à $x_0$. Sur le graphique, la courbe se brise et reprend à une hauteur différente. Pour la fonction égale à $x + 1$ lorsque $x < 1$ et $x - 2$ lorsque $x \geq 1$, nous avons $\ell_1 = 2$ et $\ell_2 = -1$. Ainsi, à $x_0 = 1$ il y a une discontinuité du premier genre avec un saut de taille $|-1 - 2| = 3$.

::grafico{f="x+1-3*(sign(x-1)+1)/2+0*sqrt(abs(x-1)-0.01)" punti="1,2,vuoto;1,-1,pieno" segmenti="1,-1,1,2" xmin=-3 xmax=4 ymin=-3 ymax=4 legenda=0 titolo="La fonction est égale à $x + 1$ lorsque $x < 1$ et $x - 2$ lorsque $x \geq 1$. Au $x = 1$ la limite à gauche est $2$, la limite à droite est $-1$ et le saut a la taille $3$"}

:::

:::definizione{#discontinuita-seconda-specie titolo="Discontinuité de seconde espèce"}
Le point $x_0$ est une **discontinuité du second genre** si *au moins une* des deux limites unidirectionnelles est infinie ou n’existe pas. Pour $f(x) = e^{\frac{1}{x}}$ et $x_0 = 0$, nous obtenons ce qui suit :

- comme $x \to 0^+$, l’exposant $\dfrac{1}{x}$ approche $+\infty$, donc $f(x) \to +\infty$.
- comme $x \to 0^-$, l’exposant approche $-\infty$, donc $f(x) \to 0$.

La limite à droite est infinie, donc $0$ est une discontinuité de la seconde espèce. La fonction $\dfrac{1}{x}$ a également une discontinuité du second type à $0$ car les deux limites sont $+\infty$ et $-\infty$. Pour la fonction $\sin \dfrac{1}{x}$, il n’existe aucune limite unilatérale à $0$ car les valeurs oscillent de plus en plus rapidement entre $-1$ et $1$.

::grafico{f="exp(1/x)" punti="0,0,vuoto" asintoti="x=0" xmin=-4 xmax=4 ymin=-1 ymax=7 legenda="y = e^{\frac{1}{x}}" titolo="La fonction $e^{\frac{1}{x}}$ approche $0$ lorsque $x \to 0^-$ et $+\infty$ lorsque $x \to 0^+$, donc à $0$ elle a une discontinuité du second genre"}

:::

:::definizione{#discontinuita-terza-specie titolo="Arrêt du troisième type ou discontinuité amovible"}
Le point $x_0$ est une **discontinuité du troisième type**, ou une **discontinuité amovible**, si la limite de $f$ est $x \to x_0$ et est finie, mais que $f$ soit non défini à $x_0$ ou $f(x_0)$ diffère de la limite. Dans ce cas, nous pouvons définir une nouvella fonction qui égale $f$ lorsque $x \neq x_0$ et égale la limite à $x_0$, ce qui la rend continue à $x_0$. Nous supprimons la discontinuité par **extension de la fonction par continuité**.

Par exemple, $f(x) = \dfrac{\sin x}{x}$ n’est pas défini à $0$, et la limite standard donne $\displaystyle\lim_{x \to 0} \dfrac{\sin x}{x} = 1$. Par conséquent, $0$ est une discontinuité amovible, et la fonction qui est égale à $\dfrac{\sin x}{x}$ lorsque $x \neq 0$ et $1$ lorsque $x = 0$ est continu sur $\mathbb{R}$.

::grafico{f="sin(x)/x" punti="0,1,vuoto" xmin=-12 xmax=12 ymin=-1 ymax=2 legenda="y = \dfrac{\sin x}{x}" titolo="Le graphique de $\dfrac{\sin x}{x}$ approche du point $(0, 1)$, qui n’appartient pas au graphique. La discontinuité à $0$ est amovible"}

:::

:::osservazione{#ricerca-discontinuita titolo="Où chercher les discontinuités"}
Par le théorème sur la continuité des fonctions élémentaires, une fonction donnée par une seule expression élémentaire est continue sur son domaine. Par conséquent, nous cherchons des discontinuités

- aux points exclus du domaine où la fonction est définie à proximité, tels que les zéros d’un dénominateur,
- aux points où la formule d’une fonction à la pièce change.

À chaque point, nous calculons les limites de droite et de gauche. Pour $f(x) = \dfrac{x^2 - 4}{x - 2}$, le seul point exclu est $2$. Pour $x \neq 2$, nous avons $f(x) = \dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$, qui approche $4$, donc $2$ est une discontinuité amovible.
:::

## Théorèmes sur les fonctions continues

:::teorema{#teorema-weierstrass titolo="Théorème des bornes atteintes"}
Soit $f$ une fonction continue sur un intervalle fermé et limité $[a, b]$. Ensuite, $f$ atteint à la fois une valeur maximale et une valeur minimale sur $[a, b]$. Il y a donc deux points $x_1$ et $x_2$ dans $[a, b]$ de sorte que
$$
f(x_1) \leq f(x) \leq f(x_2) \qquad \text{pour tout } x \in [a, b] .
$$
Le théorème garantit que le maximum et le minimum existent, mais il ne nous dit pas où ils se produisent. On peut les localiser en utilisant des dérivées, comme dans le chapitre sur maxima, minima, points d’inflexion et croquis de courbe. Par exemple, $f(x) = x^3 - 3x$ est continu sur $[-2, 2]$. Sa valeur maximale est $2$, atteinte aux niveaux $x = -1$ et $x = 2$, et sa valeur minimale est $-2$, atteinte aux niveaux $x = -2$ et $x = 1$. La preuve du théorème est couverte au niveau universitaire.

::grafico{f="x^3-3*x+0*sqrt(4-x^2)" punti="-2,-2,pieno;-1,2,pieno;1,-2,pieno;2,2,pieno" segmenti="-2,2,2,2;-2,-2,2,-2" xmin=-3 xmax=3 ymin=-3 ymax=3 legenda="y = x^3 - 3x" titolo="Sur $[-2, 2]$, la fonction $x^3 - 3x$ a une valeur maximale $2$, atteinte à $x = -1$ et $x = 2$, et une valeur minimale $-2$, atteinte à $x = -2$ et $x = 1$"}

:::

:::attenzione
Si une hypothèse de la valeur extrême théorème échoue, le maximum ou le minimum peut ne pas exister.

- L’intervalle $(0, 1]$ n’est *pas* fermé. La fonction $\dfrac{1}{x}$ est continue sur $(0, 1]$, mais elle prend des valeurs arbitrairement grandes près de $0$, donc elle n’a pas de maximum.
- La fonction est égale à $x$ lorsque $0 \leq x < 1$ et $0$ lorsque $x = 1$ est défini sur l’intervalle fermé $[0, 1]$ mais est discontinue à $1$. Il prend chaque valeur en $[0, 1)$ et n’a jamais atteint $1$, donc il n’a *pas* de maximum.
:::

:::teorema{#teorema-esistenza-zeri titolo="Théorème de Bolzano"}
Soit $f$ une fonction continue sur un intervalle fermé et limité $[a, b]$, avec $f(a)$ et $f(b)$ de signes opposés, c’est-à-dire $f(a) \cdot f(b) < 0$. Ensuite, il y a au moins un point $c$ dans $(a, b)$ tel que $f(c) = 0$.

Sur le graphique, les points $\big( a, f(a) \big)$ et $\big( b, f(b) \big)$ se trouvent sur les côtés opposés de l’axe $x$. La courbe qui les relie n’a pas de rupture, elle traverse donc l’axe $x$. Le théorème peut montrer qu’une équation $f(x) = 0$ a une solution même si nous ne savons pas comment la résoudre. Par exemple, $f(x) = x^3 - x - 1$ est un polynôme, donc il est continu sur $[1, 2]$, et $f(1) = -1 < 0$, $f(2) = 5 > 0$. Par conséquent, l’équation $x^3 - x - 1 = 0$ a une solution entre $1$ et $2$, environ $1.32$. La preuve du théorème est couverte au niveau universitaire.

::grafico{f="x^3-x-1" punti="1,-1,pieno;2,5,pieno;1.3247,0,vuoto" segmenti="1,0,1,-1;2,0,2,5" xmin=-1 xmax=3 ymin=-3 ymax=6 legenda="y = x^3 - x - 1" titolo="La fonction $x^3 - x - 1$ est négative à $1$ et positive à $2$, donc elle est nulle à un point $c$ dans $(1, 2)$, avec $c \approx 1.32$"}

:::

:::attenzione
Le théorème nécessite une continuité tout au long de l’intervalle. La fonction $\dfrac{1}{x}$, considérée sur $[-1, 1]$, prend la valeur $-1$ à $-1$ et $1$ à $1$, mais elle n’est *jamais* nulle car elle n’est pas définie à $0$ et n’est donc pas continue sur $[-1, 1]$. De plus, l’état du signe est suffisant mais non nécessaire. La fonction $f(x) = x^2$ sur $[-1, 1]$ satisfait $f(-1) = f(1) = 1$ et est zéro à $0$.
:::

:::osservazione{#unicita-zero titolo="Unicité du zéro"}
Le théorème de Bolzano garantit *au moins* un zéro. Si $f$ augmente ou diminue strictement sur $[a, b]$, alors le zéro est *unique* car une fonction strictement monotonique prend chaque valeur au plus une fois. Par exemple, $g(x) = e^{x} + x - 2$ est continu sur $[0, 1]$, avec $g(0) = -1$ et $g(1) = e - 1 > 0$. De plus, $g$ est strictement croissante car c’est la somme des fonctions $e^{x}$ et $x - 2$ qui augmentent strictement. Par conséquent, l’équation $e^{x} = 2 - x$ a une solution *exactement un* dans $(0, 1)$.
:::

:::teorema{#teorema-valori-intermedi titolo="Théorème des valeurs intermédiaires"}
Soit $f$ une fonction continue sur un intervalle fermé et limité $[a, b]$, avec un minimum de $m$ et un maximum de $M$. Ensuite, $f$ prend chaque valeur entre $m$ et $M$. C’est-à-dire que pour chaque $y_0$ satisfaisant $m \leq y_0 \leq M$, il y a au moins un point $c$ dans $[a, b]$ de telle sorte que $f(c) = y_0$.

Le théorème suit en appliquant le théorème de Bolzano à la fonction $f(x) - y_0$. Par exemple, $f(x) = x^2 + x$ augmente sur $[0, 2]$, donc son minimum est $f(0) = 0$ et son maximum est $f(2) = 6$. La valeur $3$ se situe entre $0$ et $6$, donc il y a un point $c$ dans $(0, 2)$ tel que $c^2 + c = 3$. La résolution de l’équation donne $c = \dfrac{-1 + \sqrt{13}}{2} \approx 1.30$.

::grafico{f="x^2+x+0*sqrt(x*(2-x))" punti="0,0,pieno;2,6,pieno;1.3028,3,pieno" segmenti="0,3,1.3028,3;1.3028,0,1.3028,3" xmin=-1 xmax=3 ymin=-1 ymax=7 legenda="y = x^2 + x" titolo="Sur $[0, 2]$ la fonction $x^2 + x$ prend toutes les valeurs entre $0$ et $6$. Il atteint $3$ à $c = \dfrac{-1 + \sqrt{13}}{2}$"}

:::

:::attenzione
Sans continuité, une fonction peut manquer certaines valeurs intermédiaires. Considérer la fonction égale à $x + 1$ lorsque $x < 1$ et $x - 2$ lorsque $x \geq 1$. Sur $[0, 2]$, il prend les valeurs $1$ et $0$ aux points de vente, mais il ne prend *pas* la valeur $\dfrac{1}{2}$. En effet, pour $0 \leq x < 1$ ses valeurs se situent entre $1$ et $2$, alors que pour $1 \leq x \leq 2$, elles se situent entre $-1$ et $0$.
:::

## Méthode de dichotomie

:::definizione{#metodo-bisezione titolo="Méthode de dichotomie"}
La **méthode bisection** est à peu près un zéro d’une fonction $f$ continue sur $[a, b]$, avec $f(a) \cdot f(b) < 0$. Par le théorème de Bolzano, $f$ a un zéro dans $(a, b)$. Les étapes sont les suivantes :

1. Évaluer $f$ au point médian $m = \dfrac{a + b}{2}$.
2. Si $f(m) = 0$, le zéro est $m$.
3. Sinon, choisissez la moitié, $[a, m]$ ou $[m, b]$, aux points d’arrêt dont $f$ a des signes opposés, et répétez la procédure sur cette moitié.

À chaque étape, l’intervalle contenant le zéro est réduit de moitié. Après $n$ pas sa longueur est
$$
\frac{b - a}{2^n} ,
$$
Ainsi, tout point de l’intervalle est approximatif du zéro avec une erreur inférieure à cette longueur. Pour trouver le nombre d’étapes nécessaires pour que l’erreur tombe sous une valeur prescrite, résolvez l’inégalité $\dfrac{b - a}{2^n} < \text{erreur}$.
:::

:::esempio{titolo="Estimation $\sqrt{2}$"}
Le nombre $\sqrt{2}$ est le zéro positif de $f(x) = x^2 - 2$. Comme $f(1) = -1 < 0$ et $f(2) = 2 > 0$, le zéro se trouve dans $(1, 2)$. Chaque rangée du tableau indique l’intervalle, son point médian et le signe de $f$ au point médian.

| intervalle | $m$ | $f(m)$ | nouvel intervalle |
| --- | --- | --- | --- |
| $[1, 2]$ | $1.5$ | $0.25 > 0$ | $[1;\ 1.5]$ |
| $[1;\ 1.5]$ | $1.25$ | $-0.4375 < 0$ | $[1.25;\ 1.5]$ |
| $[1.25;\ 1.5]$ | $1.375$ | $-0.109\ldots < 0$ | $[1.375;\ 1.5]$ |
| $[1.375;\ 1.5]$ | $1.4375$ | $0.066\ldots > 0$ | $[1.375;\ 1.4375]$ |

Après quatre étapes, le zéro se situe dans un intervalle de longueur $\dfrac{1}{2^4} = \dfrac{1}{16} = 0.0625$, et en effet $\sqrt{2} = 1.414\ldots$ appartient à $[1.375;\ 1.4375]$. Pour garder l’erreur sous $0.001$, nous avons besoin de $2^n > 1000$, ou de $n \geq 10$, parce que $2^{10} = 1024$.

::grafico{f="x^2-2" punti="1,-1,pieno;2,2,pieno;1.5,0.25,pieno;1.25,-0.4375,pieno;1.375,-0.1094,pieno;1.4142,0,vuoto" segmenti="1.5,0,1.5,0.25;1.25,0,1.25,-0.4375;1.375,0,1.375,-0.1094" xmin=0 xmax=2 ymin=-2 ymax=2 legenda="y = x^2 - 2" titolo="Les points médians $1.5$, $1.25$ et $1.375$ rétrécissent l’intervalle contenant le $\sqrt{2}$ zéro de $x^2 - 2$"}

:::

## Asymptotes verticales

:::definizione{#asintoto-verticale titolo="Asymptote verticale"}
Une **asymptote** du graphique d’une fonction est une droite que le graphique approche arbitrairement de près. La droite $x = x_0$ est une **asymptote vertical** du graphique de $f$ si *au moins une* des deux limites
$$
\lim_{x \to x_0^-} f(x) ,
\qquad
\lim_{x \to x_0^+} f(x)
$$
est $+\infty$ ou $-\infty$. Nous recherchons des asymptotes verticaux à des points exclus du domaine et à des points d’arrêt qui n’appartiennent pas au domaine. Pour $f(x) = \dfrac{3}{x - 2}$, le point exclu est $2$. Comme $x \to 2^+$, le dénominateur approche $0$ par des valeurs positives, donc $f(x) \to +\infty$. Comme $x \to 2^-$, le dénominateur est négatif, donc $f(x) \to -\infty$. Par conséquent, la droite $x = 2$ est un asymptote vertical.

::grafico{f="3/(x-2)" asintoti="x=2" xmin=-4 xmax=8 ymin=-6 ymax=6 legenda="y = \dfrac{3}{x - 2}" titolo="Le graphique de $\dfrac{3}{x - 2}$ s’s’approche de la droite $x = 2$, montant à droite de la droite et tombant à gauche"}

:::

:::osservazione{#asintoto-verticale-un-lato titolo="Asymptotes verticales d’un seul côté"}
Un asymptote vertical peut se produire d’un seul côté. La fonction $\ln x$ est définie uniquement pour $x > 0$, et $\displaystyle\lim_{x \to 0^+} \ln x = -\infty$, de sorte que l’axe $y$ est un asymptote vertical lorsque nous approchons $0$ de la droite. La fonction $e^{\frac{1}{x}}$ approche $+\infty$ sous $x \to 0^+$ et $0$ sous $x \to 0^-$, de sorte que la droite $x = 0$ est un asymptote vertical seulement depuis la droite.
:::

:::attenzione
Un point exclu du domaine ne donne *pas* toujours un asymptote vertical. La fonction $\dfrac{x^2 - 1}{x - 1}$ n’est pas définie à $1$, mais pour $x \neq 1$, elle est égale à $x + 1$, qui approche $2$. La limite est finie, de sorte que la droite $x = 1$ n’est pas un asymptote vertical, et le point $1$ est une discontinuité amovible.
:::

## Asymptotes horizontales

:::definizione{#asintoto-orizzontale titolo="Asymptote horizontale"}
Soit $f$ une fonction définie sur un intervalle non limité à droite. La droite $y = \ell$, où $\ell$ est un nombre réel, est une **asymptote horizontal à droite** du graphique de $f$ si
$$
\lim_{x \to +\infty} f(x) = \ell .
$$
De même, la limite de $x \to -\infty$ définit une **asymptote horizontal à gauche**. Lorsque les deux limites sont d’accord, nous appelons simplement la droite un asymptote horizontal. Par exemple,
$$
\lim_{x \to \pm\infty} \frac{2x^2 + x}{x^2 + 1} = 2 ,
$$
parce que la division du numérateur et du dénominateur par $x^2$ donne $\dfrac{2 + \dfrac{1}{x}}{1 + \dfrac{1}{x^2}}$, qui approche $2$. Par conséquent, la droite $y = 2$ est un asymptote horizontal. La fonction $e^{x}$ a l’asymptote horizontal $y = 0$ à gauche parce que $\displaystyle\lim_{x \to -\infty} e^{x} = 0$, et n’a pas d’asymptote horizontal à droite parce que $\displaystyle\lim_{x \to +\infty} e^{x} = +\infty$.
:::

:::osservazione{#grafico-incontra-asintoto titolo="Une courbe peut couper une asymptote horizontale"}
Le graphique d’une fonction peut croiser son asymptote horizontal, même plus d’une fois. Pour trouver les points d’intersection, résolvez $f(x) = \ell$. Pour $f(x) = \dfrac{2x^2 + x}{x^2 + 1}$, l’équation $\dfrac{2x^2 + x}{x^2 + 1} = 2$ devient $2x^2 + x = 2x^2 + 2$ ou $x = 2$. Ainsi, le graphique répond à l’asymptote $y = 2$ à $(2, 2)$. De plus, $f(x) - 2 = \dfrac{x - 2}{x^2 + 1}$, donc pour $x > 2$, le graphique se trouve au-dessus de l’asymptote, et pour $x < 2$, il se trouve au-dessous.

::grafico{f="(2*x^2+x)/(x^2+1)" punti="2,2,pieno" asintoti="y=2" xmin=-8 xmax=12 ymin=-1 ymax=3 legenda="y = \dfrac{2x^2 + x}{x^2 + 1}" titolo="Le graphique de $\dfrac{2x^2 + x}{x^2 + 1}$ répond à son asymptote horizontal $y = 2$ au point $(2, 2)$"}

:::

## Asymptotes obliques

:::definizione{#asintoto-obliquo titolo="Asymptote oblique"}
Soit $f$ une fonction définie sur un intervalle non limité à droite. La droite $y = mx + q$, avec $m \neq 0$, est un **oblique asymptote à droite** du graphique de $f$ si
$$
\lim_{x \to +\infty} \big( f(x) - (mx + q) \big) = 0 ,
$$
c’est-à-dire si la distance verticale entre le graphique et la droite approche $0$. Un asymptote oblique à gauche est défini de la même manière, comme $x \to -\infty$. Un asymptote oblique ne peut se produire que si $f(x)$ approche $+\infty$ ou $-\infty$, car $mx + q$ approche $\pm\infty$. Par exemple, $f(x) = \dfrac{x^2 + 1}{x} = x + \dfrac{1}{x}$ a oblique asymptote $y = x$ parce que $f(x) - x = \dfrac{1}{x}$ approche $0$ comme $x \to \pm\infty$.

::grafico{f="(x^2+1)/x;x" asintoti="x=0" xmin=-6 xmax=6 ymin=-6 ymax=6 legenda="y = \dfrac{x^2 + 1}{x};y = x" titolo="Le graphique de $\dfrac{x^2 + 1}{x}$ a une asymptote verticale $x = 0$ et une asymptote oblique $y = x$"}

:::

:::teorema{#formule-asintoto-obliquo titolo="Déterminer une asymptote oblique"}
Soit $f$ une fonction définie sur un intervalle non limité à droite. La droite $y = mx + q$ est un asymptote oblique à droite du graphique de $f$ si et seulement si, avec $m \neq 0$, les deux limites suivantes existent et sont finies :
$$
m = \lim_{x \to +\infty} \frac{f(x)}{x} ,
\qquad
q = \lim_{x \to +\infty} \big( f(x) - mx \big) .
$$
Il en va de même pour $x \to -\infty$. La formule pour $m$ découle de la définition. Si $f(x) - mx - q$ approche $0$, puis après division par $x$, l’expression $\dfrac{f(x)}{x} - m - \dfrac{q}{x}$ approche également $0$, et puisque $\dfrac{q}{x} \to 0$, nous obtenons $\dfrac{f(x)}{x} \to m$. La formule pour $q$ découle de la définition, car dire que $f(x) - mx - q$ approche $0$ équivaut à dire que $f(x) - mx$ approche $q$.

Ces formules sont utiles lorsque l’asymptote n’est pas apparent par inspection. Pour $f(x) = \dfrac{2x^2 - 3x}{x + 1}$, nous avons
$$
m = \lim_{x \to \pm\infty} \frac{2x^2 - 3x}{x\,(x + 1)} = 2 ,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{2x^2 - 3x}{x + 1} - 2x \right) = \lim_{x \to \pm\infty} \frac{-5x}{x + 1} = -5 ,
$$
Ainsi, la droite $y = 2x - 5$ est un asymptote oblique à droite et à gauche.
:::

:::osservazione{#asintoti-funzioni-razionali titolo="Asymptotes de fonctions rationnelles"}
Soit $f(x) = \dfrac{N(x)}{D(x)}$, où $N$ et $D$ sont des polynômes sans zéros communs. Les asymptotes horizontaux et obliques dépendent des degrés des deux polynômes :

- Si le degré de $N$ est inférieur à celui de $D$, l’asymptote horizontal est $y = 0$.
- Si les degrés sont égaux, l’asymptote horizontal est $y = \dfrac{a}{b}$, où $a$ et $b$ sont les coefficients de tête de $N$ et $D$.
- Si le degré de $N$ est exactement $1$ plus grand que celui de $D$, il y a un asymptote oblique, que nous trouvons par division polynomiale.
- Si le degré de $N$ est au moins $2$ supérieur à celui de $D$, il n’y a ni asymptote horizontal ni asymptote oblique.

Les asymptotes verticaux sont les droites $x = x_0$ où $x_0$ est un zéro du dénominateur. Quand il y a un asymptote oblique, diviser $N$ par $D$ donne un quotient $Q(x) = mx + q$ et un reste $R(x)$, et nous avons $f(x) = mx + q + \dfrac{R(x)}{D(x)}$. Le degré du reste est inférieur à celui de $D$, donc la dernière fraction approche $0$. Pour $\dfrac{2x^2 - 3x}{x + 1}$, la division donne $2x^2 - 3x = (x + 1)(2x - 5) + 5$, donnant à nouveau l’asymptote $y = 2x - 5$.
:::

:::attenzione
Une limite finie $m$ différente de $0$ n’est pas suffisante car un asymptote oblique exige également que $q$ soit fini. Pour la fonction $f(x) = x + \ln x$ nous avons
$$
m = \lim_{x \to +\infty} \left( 1 + \frac{\ln x}{x} \right) = 1 ,
\qquad
\lim_{x \to +\infty} \big( f(x) - x \big) = \lim_{x \to +\infty} \ln x = +\infty ,
$$
Le graphique n’a donc *pas* d’asymptote oblique. De plus, les asymptotes à droite et à gauche peuvent différer. Pour $\sqrt{x^2 + 1}$, nous trouvons $y = x$ à droite et $y = -x$ à gauche car $\sqrt{x^2 + 1}$ est proche de $|x|$ lorsque $|x|$ est grand.
:::

## Esquisser la courbe représentative d’une fonction

:::osservazione{#grafico-probabile titolo="Étapes du tracé d’une courbe"}
Un **croquis** du graphique d’une fonction est approximatif de sa forme sans utiliser de dérivées. Déterminer ce qui suit dans l’ordre :

1. le domaine $D$,
2. les symétries éventuelles ($f$ est paire si $f(-x) = f(x)$ et impaire si $f(-x) = -f(x)$),
3. les intersections,
4. le signe de $f$, qui indique où le graphique se trouve au-dessus ou au-dessous de l’axe $x$,
5. les limites aux points d’extrémité du domaine et aux points exclus, et donc les asymptotes et les points de discontinuité.

Utiliser ces informations pour dessiner le graphique, en joignant les pièces d’une manière qui est d’accord avec le signe et les limites. Les dérivées localisent les maxima et les minima et déterminent la concavité, comme dans le chapitre sur les maxima, les minima, les points d’inflexion et les courbes. Par conséquent, un croquis peut être imprécis à cet égard.
:::

:::esempio{titolo="Esquisser la courbe d’une fonction rationnelle"}
Considérer $f(x) = \dfrac{x^2 - 4}{x - 1}$.

- **Ensemble de définition.** Le dénominateur est zéro à $x = 1$, donc $D = \mathbb{R} \setminus \{1\}$. Le domaine n’est pas symétrique par rapport à l’origine. La fonction n’est donc ni paire ni impaire.
- **Des interceptes.** Le numérateur est zéro à $x = \pm 2$, de sorte que le graphique correspond à l’axe $x$ aux $(-2, 0)$ et $(2, 0)$. De plus, $f(0) = \dfrac{-4}{-1} = 4$, de sorte que le graphique répond à l’axe $y$ à $(0, 4)$.
- **Signez.** Le numérateur est positif pour $x < -2$ et pour $x > 2$, et le dénominateur est positif pour $x > 1$. Par les règles de signe, $f(x) > 0$ pour $-2 < x < 1$ et $x > 2$, alors que $f(x) < 0$ pour $x < -2$ et $1 < x < 2$.

**Limites et asymptotes.** Comme $x \to 1$, le numérateur approche $-3$ et le dénominateur approche $0$. $f(x) \to +\infty$ comme $x \to 1^-$, où le dénominateur est négatif, et $f(x) \to -\infty$ comme $x \to 1^+$. La droite $x = 1$ est un asymptote vertical. Le numérateur a le degré $2$ et le dénominateur a le degré $1$, et la division donne $x^2 - 4 = (x - 1)(x + 1) - 3$, donc
$$
f(x) = x + 1 - \frac{3}{x - 1} .
$$
La droite $y = x + 1$ est un asymptote oblique à droite et à gauche. Pour $x > 1$, la fraction $\dfrac{3}{x - 1}$ est positive, donc le graphique se trouve sous l’asymptote. Pour $x < 1$, il est au-dessus.

::grafico{f="(x^2-4)/(x-1);x+1" punti="-2,0,pieno;2,0,pieno;0,4,pieno" asintoti="x=1" xmin=-6 xmax=8 ymin=-12 ymax=16 legenda="y = \dfrac{x^2 - 4}{x - 1};y = x + 1" titolo="Graphique de $\dfrac{x^2 - 4}{x - 1}$ avec asymptote vertical $x = 1$ et asymptote oblique $y = x + 1$"}

:::
