---
titolo: "Intégrales doubles et triples"
sommario: "Calcul des intégrales doubles et triples par intégrations successives. Changements de variables pour simplifier le domaine d’intégration et applications au calcul des aires, volumes, masses et centres de masse."
---

## Intégration sur un rectangle

:::definizione{#integrale-doppio titolo="Intégrale double sur un rectangle"}
Soit $R = [a, b] \times [c, d]$ un rectangle et soit $f : R \to \mathbb{R}$ limité. Nous subdivisons $R$ en sous-rectangles $R_{ij}$ avec une grille de points, nous choisissons un point $(\xi_{ij}, \eta_{ij})$ dans chaque $R_{ij}$ et formons le **Riemann somme**
$$
S = \sum_{i,j} f(\xi_{ij}, \eta_{ij}) \, \operatorname{Area}(R_{ij}) .
$$
Si, comme les dimensions des sous-rectangles tendent vers $0$, les sommes tendent à un et le même nombre pour *chaque* choix de points, $f$ est **Intègrable** sur $R$ et ce nombre est le **double intégrale**
$$
\iint_R f(x, y)\, dx\, dy .
$$
Chaque fonction continue sur $R$ est intégrable, et l’intégrabilité est préservée si $f$ est continu sauf sur un nombre fini de courbes régulières. Pour $f \geq 0$, l’intégrale est le volume du solide entre le rectangle $R$ et le graphique de $f$, tout comme dans une variable, l’intégrale d’une fonction positive est l’aire sous le graphique.

::grafico{xmin=-0.3 xmax=5.4 ymin=-0.4 ymax=3.2 area="2;1.5;3.25;4" segmenti="1,0.5,1,2.5;1.75,0.5,1.75,2.5;2.5,0.5,2.5,2.5;3.25,0.5,3.25,2.5;4,0.5,4,2.5;1,0.5,4,0.5;1,1,4,1;1,1.5,4,1.5;1,2,4,2;1,2.5,4,2.5" punti="3.6,1.75" etichette="4.12,1.68,(ξᵢⱼ, ηᵢⱼ)" titolo="Subdivision du rectangle $R$ en sous-rectangles. Dans le sous-rectangle coloré $R_{ij}$, on choisit un point $(\xi_{ij}, \eta_{ij})$"}

:::

:::teorema{#teorema-di-fubini titolo="Théorème de Fubini et intégrales itérées sur un rectangle"}
Si $f$ est continu sur $R = [a, b] \times [c, d]$, alors
$$
\iint_R f(x, y)\, dx\, dy
= \int_a^b \left( \int_c^d f(x, y)\, dy \right) dx
= \int_c^d \left( \int_a^b f(x, y)\, dx \right) dy .
$$
Le théorème réduit la double intégrale à **deux intégrales successives** : dans l’intégrale interne, une variable est maintenue fixe et nous intégrons par rapport à l’autre, puis le résultat, qui est une fonction d’une seule variable, est intégré à son tour. La preuve est obtenue en regroupant les sommes Riemann par colonnes ou par lignes, et nous nous référons aux manuels standard pour elle. Les deux ordres d’intégration donnent le **même valeur**, donc nous choisissons l’ordre dans lequel les calculs sont plus simples.
:::

:::esempio{titolo="Réduction à des intégrales simples sur un rectangle"}
$$
\begin{aligned}
\iint_{[0,1] \times [0,2]} x y^2 \, dx\, dy
&= \int_0^1 \left( \int_0^2 x y^2 \, dy \right) dx
= \int_0^1 x \cdot \frac{8}{3} \, dx \\[6pt]
&= \frac{8}{3} \cdot \frac{1}{2} = \frac{4}{3}
\end{aligned}
$$
Dans l’intégrale interne $x$ est une **constante**, donc il peut être pris en compte hors de l’intégrale ; ce qui reste est $\displaystyle\int_0^2 y^2\, dy = \dfrac{8}{3}$.
:::

:::teorema{#variabili-separate titolo="Fonctions à variables séparées"}
Si $f(x, y) = g(x)\, h(y)$ avec $g$ continu sur $[a, b]$ et $h$ continu sur $[c, d]$, alors
$$
\iint_{[a,b] \times [c,d]} g(x)\, h(y)\, dx\, dy
= \left( \int_a^b g(x)\, dx \right) \left( \int_c^d h(y)\, dy \right) .
$$
Il découle de **Le théorème de Fubini**, car dans l’intégrale interne le facteur qui ne dépend pas de la variable d’intégration peut être pris en compte hors de l’intégrale. Le résultat ne tient *que* sur les rectangles : sur un domaine général, les limites de l’intégrale interne dépendent de l’autre variable et la factorisation n’est pas possible.
:::

## Domaines simples et formules de réduction

:::definizione{#dominio-normale titolo="Domaine simple"}
Un ensemble $D \subseteq \mathbb{R}^2$ est un **domaine normal** par rapport à l’axe $x$ s’il existe deux fonctions continues $g_1, g_2 : [a, b] \to \mathbb{R}$ avec $g_1 \leq g_2$ de telle sorte que
$$
D = \left\{ (x, y) :
\begin{cases}
a \leq x \leq b \\
g_1(x) \leq y \leq g_2(x)
\end{cases}
\right\} .
$$
Le domaine est normal par rapport à l’axe $y$ s’il est décrit de la même manière avec les rôles échangés : $c \leq y \leq d$ et $h_1(y) \leq x \leq h_2(y)$. Un domaine normal en ce qui concerne $x$ est traversé par des segments verticaux qui entrent par le graphique de $g_1$ et sortent par le graphique de $g_2$ ; cette description fournit directement les **limites d’intégration**. Le disque et le triangle sont normaux par rapport aux deux axes ; de nombreuses régions qui ne sont pas normales peuvent être divisées en une union de domaines normaux.

::grafico{xmin=-0.4 xmax=4.8 ymin=-0.6 ymax=3.6 area="2.6+0.5*sin(x);0.4+0.15*(x-2.5)^2;0.8;4" curve="t,0.4+0.15*(t-2.5)^2,0.8,4;2.2,t,0.4135,3.0043;t,2.6+0.5*sin(t),0.8,4" segmenti="0.8,0,0.8,2.959;4,0,4,2.222" etichette="0.75,-0.45,a;3.95,-0.45,b;2.9,0.75,y = g₁(x);2.9,3.05,y = g₂(x)" titolo="Domaine simple par rapport à l’axe $x$. À l’abscisse $x$, le segment vertical entre dans le domaine par la courbe de $g_1$ et en sort par celle de $g_2$"}

:::

:::teorema{#riduzione-domini-normali titolo="Formules de réduction sur les domaines simples"}
Soit $f$ une fonction continue sur $D$.

- Si $D$ est normal par rapport à l’axe $x$, avec $a \leq x \leq b$ et $g_1(x) \leq y \leq g_2(x)$, alors
$$
\iint_D f(x, y)\, dx\, dy
= \int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y)\, dy \right) dx .
$$
- Si $D$ est normal par rapport à l’axe $y$, avec $c \leq y \leq d$ et $h_1(y) \leq x \leq h_2(y)$, alors
$$
\iint_D f(x, y)\, dx\, dy
= \int_c^d \left( \int_{h_1(y)}^{h_2(y)} f(x, y)\, dx \right) dy .
$$

La variable externe s’étend sur un intervalle de *fixe*, tandis que les limites de l’intégrale interne sont des fonctions de la variable extérieure. La première étape de chaque exercice est donc la **description du domaine sous forme normale**, avec un croquis de la région pour lire les fonctions $g_1$ et $g_2$.
:::

:::esempio{titolo="Domaine compris entre une parabole et une droite"}
Soit $D$ la région située entre la parabole $y = x^2$ et la droite $y = x$. Les deux courbes se croisent où $x^2 = x$, c’est-à-dire à $x = 0$ et $x = 1$, et pour $0 \leq x \leq 1$, nous avons $x^2 \leq x$. Le domaine est **normale en ce qui concerne** $x$-axe :
$$
D = \left\{ (x, y) :
\begin{cases}
0 \leq x \leq 1 \\
x^2 \leq y \leq x
\end{cases}
\right\} ,
\qquad
\iint_D f \, dx\, dy = \int_0^1 \left( \int_{x^2}^{x} f(x, y)\, dy \right) dx .
$$

::grafico{xmin=-0.4 xmax=1.6 ymin=-0.3 ymax=1.5 uguale=1 f="x^2;x" area="x;x^2;0;1" segmenti="0.6,0.36,0.6,0.6" punti="0,0;1,1" etichette="1.2,0.95,y = x;0.9,1.38,y = x²" titolo="Domaine entre la parabole $y = x^2$ et la droite $y = x$. Chaque segment vertical y entre par la parabole et en sort par la droite"}

:::

:::osservazione{#scambio-ordine titolo="Inversion de l’ordre d’intégration"}
Lorsqu’un domaine est normal par rapport aux deux axes, les deux formules de réduction donnent la même valeur, donc l’**ordre d’intégration** peut être modifié en réécrivant le domaine sous l’autre forme. Le changement est utile lorsque l’intégrale interne donnée ne peut *pas* être calculée sous forme élémentaire : la fonction $e^{y^2}$ n’a pas d’primitive élémentaire par rapport à $y$, de sorte que l’intégrale $\displaystyle\int_0^1 \int_x^1 e^{y^2}\, dy\, dx$ est calculée en intégrant d’abord par rapport à $x$. Pour modifier l’ordre, nous esquissons la région décrite par les limites données et nous la décrivons à nouveau par rapport à l’autre axe ; les limites ne sont pas échangées mécaniquement.

::grafico{xmin=-0.4 xmax=1.6 ymin=-0.3 ymax=1.4 uguale=1 f="x" area="1;x;0;1" segmenti="0,1,1,1;0.35,0.35,0.35,1;0,0.7,0.7,0.7" etichette="1.1,0.85,y = x" titolo="Deux descriptions de la région $0 \leq x \leq 1$, $x \leq y \leq 1$. Le segment vertical va de $y = x$ à $y = 1$, le segment horizontal de $x = 0$ à $x = y$"}

:::

## Propriétés de l’intégrale double<span id="propriétés-de-la-double-intégrale"></span>

:::teorema{#proprieta-integrale titolo="Linéarité, additivité et monotonie"}
Soient $f$ et $g$ intégrables sur $D$ et laissez $\alpha, \beta \in \mathbb{R}$.

- **Linéarité**: $\displaystyle\iint_D (\alpha f + \beta g)\, dx\, dy = \alpha \iint_D f\, dx\, dy + \beta \iint_D g\, dx\, dy$.
- **Additif par rapport au domaine** : si $D = D_1 \cup D_2$ avec $D_1$ et $D_2$ n’ayant pas de points intérieurs en commun, alors $\displaystyle\iint_D f\, dx\, dy = \iint_{D_1} f\, dx\, dy + \iint_{D_2} f\, dx\, dy$.
- **Monotonie** : si $f \leq g$ sur $D$, puis $\displaystyle\iint_D f\, dx\, dy \leq \iint_D g\, dx\, dy$ ; en particulier $\displaystyle\left| \iint_D f\, dx\, dy \right| \leq \iint_D |f|\, dx\, dy$.

Les propriétés sont les mêmes que pour l’intégrale dans une variable et sont prouvées de la même manière sur les sommes de Riemann. La linéarité permet d’intégrer une somme terme par terme ; l’additivité permet de diviser une région non normale en une union de domaines normaux et chaque pièce à intégrer séparément ; la monotonicité fournit des estimations lorsqu’un calcul explicite n’est pas possible.
:::

## Changement de variables

:::teorema{#cambiamento-di-variabili titolo="Changement de variables et jacobien"}
Soit $\Phi(u, v) = \bigl( x(u, v),\, y(u, v) \bigr)$ une transformation de classe $C^1$, injecteur dans l’intérieur d’un domaine $D'$ du plan $uv$, avec l’image $D = \Phi(D')$, et laissez
$$
J(u, v) = \det
\begin{pmatrix}
\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[10pt]
\dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}
\end{pmatrix}
\neq 0
$$
à l’intérieur de $D'$. Ensuite, pour chaque $f$ continu sur $D$,
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f\bigl( x(u, v),\, y(u, v) \bigr)\, |J(u, v)|\, du\, dv .
$$
Le déterminant $J$ est appelé le **jacobien** de la transformation et sa valeur absolue mesure la façon dont la transformation **les zones d’étirement** : un petit rectangle de l’aire $du\, dv$ dans le plan $uv$ est cartographié vers une région de l’aire environ $|J|\, du\, dv$. Le théorème est l’analogue à deux variables de **intégration par changement de variable** et est utilisé lorsque de nouvelles variables transforment le domaine en rectangle ou simplifient la fonction : un domaine borné par les courbes $xy = 1$, $xy = 4$, $y = x$, $y = 4x$ devient le carré $[1, 4] \times [1, 4]$ dans les variables $u = xy$ et $v = \dfrac{y}{x}$. Pour la preuve, nous nous référons aux manuels scolaires standard.

::grafico{xmin=-0.3 xmax=3.5 ymin=-0.3 ymax=4.5 f="1/x;x;4*x" curve="t,4/t,0.85,3.5" area="4*x;1/x;0.5;1|4/x;x;1;2" punti="1,1;2,2;0.5,2;1,4" etichette="2.6,0.62,xy = 1;2.6,1.8,xy = 4;2.85,2.55,y = x;1.25,4.25,y = 4x" titolo="La région comprise entre les hyperboles $xy = 1$, $xy = 4$ et les droites $y = x$, $y = 4x$ devient, dans les variables $u = xy$ et $v = \dfrac{y}{x}$, le carré $[1, 4] \times [1, 4]$"}

:::

:::osservazione
Si les nouvelles variables sont données sous la forme $u = u(x, y)$, $v = v(x, y)$, le jacobin de la transformation inverse est obtenu sans inverser les formules, puisque les deux déterminants sont **réciproque**. En effet,
$$
\det \frac{\partial(x, y)}{\partial(u, v)} = \left( \det \frac{\partial(u, v)}{\partial(x, y)} \right)^{\!-1} ,
$$
où chaque expression indique le déterminant de la matrice des dérivées partielles indiqués. Nous calculons donc le déterminant le plus pratique et, si nécessaire, prenons son réciproque.
:::

:::esempio{titolo="Transformation linéaire pour une ellipse"}
Pour s’intégrer sur l’ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \leq 1$ nous avons défini $x = a u$, $y = b v$. La transformation map le disque unité $u^2 + v^2 \leq 1$ sur l’ellipse et son jacobin est
$$
J = \det
\begin{pmatrix}
a & 0 \\
0 & b
\end{pmatrix}
= ab ,
$$
donc $dx\, dy = ab\, du\, dv$. La **zone de l’ellipse** est $ab \cdot \pi = \pi a b$, puisque le disque unitaire a l’aire $\pi$.
:::

:::teorema{#coordinate-polari titolo="Coordonnées polaires"}
La transformation
$$
\begin{cases}
x = \rho \cos\theta \\
y = \rho \sin\theta
\end{cases}
\qquad \rho \geq 0, \quad \theta \in [0, 2\pi)
$$
a pour jacobien
$$
J = \det
\begin{pmatrix}
\cos\theta & -\rho \sin\theta \\
\sin\theta & \rho \cos\theta
\end{pmatrix}
= \rho ,
$$
donc
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f(\rho \cos\theta,\, \rho \sin\theta)\, \rho \, d\rho\, d\theta .
$$
Les **coordonnées polaires** sont pratiques lorsque le domaine est un disque, un annulaire ou un secteur circulaire, ou lorsque la fonction contient la quantité $x^2 + y^2$, puisque $x^2 + y^2 = \rho^2$. Un disque centré à l’origine avec le rayon $R$ devient le rectangle $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$.

::grafico{xmin=-2.6 xmax=2.6 ymin=-2.3 ymax=2.4 uguale=1 area="sqrt(abs(4-x^2));-sqrt(abs(4-x^2));-2;-1|sqrt(abs(4-x^2));sqrt(abs(1-x^2));-1;1|-sqrt(abs(1-x^2));-sqrt(abs(4-x^2));-1;1|sqrt(abs(4-x^2));-sqrt(abs(4-x^2));1;2" curve="2*cos(t),2*sin(t),0,6.29;0.6216*t,0.7833*t,0,1.5;0.45*cos(t),0.45*sin(t),0,0.9;cos(t),sin(t),0,6.29" punti="0.932,1.175,pieno,P" etichette="0.2,0.85,ρ;0.55,0.18,θ" titolo="Couronne $1 \leq \rho \leq 2$. Le point $P$ se trouve à la distance $\rho$ de l’origine et le segment $OP$ forme un angle $\theta$ avec le demi-axe positif $x$"}

:::

:::esempio{titolo="Intégrale sur un disque"}
$$
\begin{aligned}
\iint_{x^2 + y^2 \leq 1} e^{-(x^2 + y^2)} \, dx\, dy
&= \int_0^{2\pi} \left( \int_0^1 e^{-\rho^2} \rho \, d\rho \right) d\theta \\[6pt]
&= 2\pi \left[ -\frac{e^{-\rho^2}}{2} \right]_0^1
= \pi \left( 1 - \frac{1}{e} \right)
\end{aligned}
$$
Dans les coordonnées cartésiennes, la fonction $e^{-x^2}$ n’a *pas* d’primitive élémentaire ; dans les coordonnées polaires, le facteur $\rho$ fourni par le Jacobien fait **l’intégration immédiate**, puisque $\rho\, e^{-\rho^2}$ a une primitive $-\dfrac{e^{-\rho^2}}{2}$.
:::

:::attenzione
L’**élément de surface** en coordonnées polaires est $\rho\, d\rho\, d\theta$, *pas* $d\rho\, d\theta$. Sans le facteur $\rho$, l’aire du disque du rayon $R$ sortirait sous la forme de $\displaystyle\int_0^{2\pi} \int_0^R d\rho\, d\theta = 2\pi R$ au lieu de $\pi R^2$.
:::

## Symétries<span id="symmétries"></span>

::::teorema{#simmetrie titolo="Fonctions impaires sur des domaines symétriques"}
Soit $D$ symétrique par rapport à l’axe $y$, c’est-à-dire $(x, y) \in D$ *si et seulement si* $(-x, y) \in D$, et que $f$ soit continu sur $D$.

- Si $f$ est **impaire** par rapport à $x$, c’est-à-dire si $f(-x, y) = -f(x, y)$, alors $\displaystyle\iint_D f \, dx\, dy = 0$.
- Si $f$ est **paire** par rapport à $x$, c’est-à-dire si $f(-x, y) = f(x, y)$, alors $\displaystyle\iint_D f \, dx\, dy = 2 \iint_{D^+} f \, dx\, dy$, où $D^+$ est la partie de $D$ définie par $x \geq 0$.

Il en va de même pour les rôles de $x$ et $y$ échangés pour des domaines symétriques par rapport à l’axe $x$, et pour les trois intégrales avec des symétries par rapport aux plans de coordonnées. Le théorème permet d’éliminer des termes entiers *sans calcul*. Sur le disque unité tout entier, l’intégrale de $x^3 + 3$ vaut $0 + 3\pi$, car $x^3$ est impaire en $x$ et l’on intègre la constante $3$ sur une région d’aire $\pi$.

::grafico{xmin=-1.8 xmax=1.8 ymin=-1.3 ymax=1.5 uguale=1 curve="cos(t),sin(t),0,6.29" area="sqrt(abs(1-x^2));-sqrt(abs(1-x^2));0;1" segmenti="-0.55,0.45,0.55,0.45" punti="0.55,0.45;-0.55,0.45" etichette="0.28,0.58,(x, y);-0.72,0.58,(−x, y);0.35,-0.5,D⁺;-0.6,-0.5,D⁻" titolo="Un domaine symétrique par rapport à l’axe $y$ : le point $(x, y)$ appartient à $D$ si et seulement si $(-x, y)$ lui appartient ; en couleur, la partie $D^+$ avec $x \geq 0$"}

:::dimostrazione
Soient $D^+$ et $D^-$ soient les parties de $D$ avec $x \geq 0$ et $x \leq 0$ ; par additivité, l’intégrale sur $D$ est la somme des intégrales sur les deux parties. Le changement des variables $u = -x$, $v = y$ a un Jacobien de valeur absolue $1$ et les cartes $D^+$ sur $D^-$, donc
$$
\iint_{D^-} f(x, y)\, dx\, dy = \iint_{D^+} f(-u, v)\, du\, dv .
$$
Si $f$ est impaire en $x$, la dernière intégrale vaut $-\displaystyle\iint_{D^+} f(u, v)\, du\, dv$. La somme des deux contributions est donc **nulle**. Si $f$ est paire par rapport à $x$, les deux contributions sont égales et leur somme vaut **deux fois** fois l’intégrale sur $D^+$.
:::
::::

:::richiamo{titolo="Changement de variables"}
Si $\Phi : D' \to D$ est $C^1$, injecteur, avec Jacobien $J \neq 0$ à l’intérieur de $D'$, alors $\displaystyle\iint_D f\, dx\, dy = \iint_{D'} (f \circ \Phi)\, |J|\, du\, dv$.
:::

## Intégrales triples<span id="triples-intégrales"></span>

:::definizione{#integrale-triplo titolo="Triple intégrale"}
La **triple intégrale** $\displaystyle\iiint_E f(x, y, z)\, dx\, dy\, dz$ d’une fonction bornée sur une région $E \subseteq \mathbb{R}^3$ est définie par Riemann additionne les subdivisions en boîtes rectangulaires, comme pour la double intégrale, et chaque fonction continue sur une région fermée et bornée enfermée par des surfaces régulières est intégrable. Linéarité, additivité par rapport au domaine, monotonicité et le changement de variables théorème tiennent, avec le Jacobien donné par le déterminant de la matrice $3 \times 3$ des dérivées partielles. Pour $f = 1$, l’intégrale est le **volume** de $E$ ; avec $f$ égal à une densité, l’intégrale est la **masse** du solide.
:::

:::teorema{#integrazione-per-fili titolo="Intégration le long des verticales"}
Laisse-moi.
$$
E = \left\{ (x, y, z) :
\begin{cases}
(x, y) \in D \\
\alpha(x, y) \leq z \leq \beta(x, y)
\end{cases}
\right\}
$$
avec $D \subseteq \mathbb{R}^2$ et $\alpha, \beta$ continue sur $D$ avec $\alpha \leq \beta$. Puis, pour $f$ continu sur $E$,
$$
\iiint_E f(x, y, z)\, dx\, dy\, dz
= \iint_D \left( \int_{\alpha(x, y)}^{\beta(x, y)} f(x, y, z)\, dz \right) dx\, dy .
$$
Pour chaque point $(x, y)$ de la projection $D$, nous intégrons le long de la **droite verticale** qui entre $E$ par la surface $z = \alpha(x, y)$ et sort par la surface $z = \beta(x, y)$ ; le résultat est une fonction de $(x, y)$ qui est intégrée sur $D$ avec les techniques de double intégrales. C’est la réduction adaptée à **solides entre deux graphiques**, comme la région entre un paraboloide et un plan.

::grafico{xmin=-2 xmax=3.4 ymin=-0.4 ymax=2.6 uguale=1 nomi="x,z" area="2.2-0.3*x^2;0.3+0.25*x^2;-1.5;1.5" curve="t,0.3+0.25*t^2,-1.5,1.5;t,2.2-0.3*t^2,-1.5,1.5" segmenti="-1.5,0.8625,-1.5,1.525;1.5,0.8625,1.5,1.525" vettori="0.6,0.39,0.6,2.092" etichette="1.6,0.75,z = α(x, y);1.6,1.75,z = β(x, y)" titolo="Coupe verticale du solide $E$ compris entre deux surfaces. La droite verticale entre dans $E$ par la surface $z = \alpha(x, y)$ et en sort par la surface $z = \beta(x, y)$"}

:::

:::teorema{#integrazione-per-strati titolo="Intégration par tranches"}
Soit $E$ se trouve entre les plans $z = a$ et $z = b$ et, pour chaque $z \in [a, b]$, que $E_z = \{ (x, y) : (x, y, z) \in E \}$ soit la **section transversale** de $E$ à la hauteur $z$. Puis, pour $f$ continu sur $E$,
$$
\iiint_E f(x, y, z)\, dx\, dy\, dz
= \int_a^b \left( \iint_{E_z} f(x, y, z)\, dx\, dy \right) dz .
$$
Le solide est tranché avec des plans horizontaux et une double intégrale est calculée sur chaque tranche. **Réduction par tranches** est pratique lorsque les sections transversales ont une forme simple et la fonction dépend *uniquement* de $z$ : dans ce cas, l’intégrale interne est égale à $f(z) \cdot \operatorname{Area}(E_z)$ et le calcul se réduit à une seule intégrale. Pour $f = 1$, nous obtenons le volume comme l’intégrale des zones des sections transversales.
:::

:::esempio{titolo="Sections d’un paraboloïde"}
Soit $E = \{ (x, y, z) : x^2 + y^2 \leq z \leq 1 \}$. La section transversale à la hauteur $z \in [0, 1]$ est le disque $x^2 + y^2 \leq z$, de l’aire $\pi z$, donc
$$
\operatorname{Vol}(E) = \int_0^1 \pi z \, dz = \frac{\pi}{2} .
$$
L’intégrande est $1$ et dépend uniquement de $z$, donc la double intégrale sur chaque section est la **surface de la section transversale**.

::grafico{xmin=-1.8 xmax=1.8 ymin=-0.4 ymax=1.5 uguale=1 nomi="x,z" f="x^2;1+0*sqrt(1-x^2)" area="1;x^2;-1;1" segmenti="-0.7071,0.5,0.7071,0.5" punti="-0.7071,0.5;0.7071,0.5" etichette="0.82,0.42,(√z, z);-1.75,1.08,z = 1" titolo="Section du solide $E$ par le plan $y = 0$. À la hauteur $z$, la section est le disque $x^2 + y^2 \leq z$ de rayon $\sqrt{z}$"}

:::

## Coordonnées cylindriques et sphériques

:::teorema{#coordinate-cilindriche titolo="Coordonnées cylindriques"}
Les **coordonnées cylindriques** sont des coordonnées polaires dans le plan $xy$ avec la hauteur $z$ inchangée :
$$
\begin{cases}
x = \rho \cos\theta \\
y = \rho \sin\theta \\
z = z
\end{cases}
\qquad \rho \geq 0, \quad \theta \in [0, 2\pi) .
$$
Le Jacobien est $\rho$, la même que pour les coordonnées polaires, donc $dx\, dy\, dz = \rho\, d\rho\, d\theta\, dz$. Ils sont pratiques pour les solides avec un **axe de symétrie**, tels que les cylindres, cônes et paraboloïdes avec l’axe $z$ : le cylindre $x^2 + y^2 \leq R^2$, $0 \leq z \leq h$ devient la boîte $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$, $0 \leq z \leq h$, et le cône $z = \sqrt{x^2 + y^2}$ a l’équation $z = \rho$.
:::

:::teorema{#coordinate-sferiche titolo="Coordonnées sphériques"}
**Coordonnées sphériques** identifie un point par la distance $r$ de l’origine, le **latitude** $\varphi$ mesuré à partir de l’axe $z$ positif et le **longitude** $\theta$ :
$$
\begin{cases}
x = r \sin\varphi \cos\theta \\
y = r \sin\varphi \sin\theta \\
z = r \cos\varphi
\end{cases}
\qquad r \geq 0, \quad \varphi \in [0, \pi], \quad \theta \in [0, 2\pi) .
$$
La valeur absolue du jacobin est $r^2 \sin\varphi$, donc $dx\, dy\, dz = r^2 \sin\varphi\, dr\, d\varphi\, d\theta$. L’identité $x^2 + y^2 + z^2 = r^2$ tient, donc les coordonnées sphériques sont pratiques pour les sphères, les caps sphériques et les fonctions de la distance de l’origine : la boule $x^2 + y^2 + z^2 \leq R^2$ devient la boîte $0 \leq r \leq R$, $0 \leq \varphi \leq \pi$, $0 \leq \theta \leq 2\pi$, et la demi-boule avec $z \geq 0$ est obtenue avec $0 \leq \varphi \leq \dfrac{\pi}{2}$.

::grafico{xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.5 uguale=1 nomi="x,z" curve="2*cos(t),2*sin(t),0,6.29;0.5646*t,0.8253*t,0,2;0.6*cos(t),0.6*sin(t),0.9708,1.5708" segmenti="1.1293,1.6507,0,1.6507;1.1293,1.6507,1.1293,0" punti="1.1293,1.6507,pieno,P" etichette="0.72,0.62,r;0.1,0.72,φ" titolo="Coupe transversale avec le plan $y = 0$, dans le demi-plan $\theta = 0$ : le point $P$ est à la distance $r$ de l’origine et la colatitude $\varphi$ est mesurée à partir de l’axe positif $z$"}

:::

:::esempio{titolo="Volume de la boule"}
$$
\begin{aligned}
\operatorname{Vol}\bigl( x^2 + y^2 + z^2 \leq R^2 \bigr)
&= \int_0^{2\pi} \int_0^{\pi} \int_0^R r^2 \sin\varphi \, dr\, d\varphi\, d\theta \\[6pt]
&= 2\pi \cdot \bigl[ -\cos\varphi \bigr]_0^{\pi} \cdot \frac{R^3}{3}
= \frac{4}{3} \pi R^3
\end{aligned}
$$
L’intégrande $r^2 \sin\varphi$ est un produit de facteurs dans les variables séparées et les limites sont constantes, donc la triple intégrale est le **produit des trois intégrales simples**.
:::

## Applications au calcul d’aires, de volumes, de masses et de centres de masse

:::definizione{#area-e-volume titolo="Aire et volume exprimés par des intégrales"}
L’aire d’un domaine $D \subseteq \mathbb{R}^2$ et le volume d’une région $E \subseteq \mathbb{R}^3$ sont les **Intégrités de la fonction constante** $1$ :
$$
\operatorname{Area}(D) = \iint_D dx\, dy ,
\qquad
\operatorname{Vol}(E) = \iiint_E dx\, dy\, dz .
$$
Si $E$ est le solide situé entre le plan $xy$ et le graphique d’une fonction $f \geq 0$ sur $D$, l’intégration par des droites verticales donne
$$
\operatorname{Vol}(E) = \iint_D f(x, y)\, dx\, dy ,
$$
Ainsi, le volume sous un graphique est calculé avec une double intégrale. Le volume de la solide entre deux graphiques $g \leq f$ sur $D$ est l’**Intégrale de la différence** $f - g$.
:::

:::definizione{#massa-e-baricentro titolo="Masse et centre de masse"}
Soit $\delta(x, y) \geq 0$ la **densité de surface** d’une lamina plane $D$. Les **masse** et les **centre de masse** $(\bar{x}, \bar{y})$ de la lamina sont
$$
m = \iint_D \delta(x, y)\, dx\, dy ,
\qquad
\bar{x} = \frac{1}{m} \iint_D x\, \delta(x, y)\, dx\, dy ,
\qquad
\bar{y} = \frac{1}{m} \iint_D y\, \delta(x, y)\, dx\, dy .
$$
Pour un $E$ solide avec densité $\delta(x, y, z)$, les formules sont les mêmes avec trois intégrales et la troisième coordonnée $\bar{z}$. Si la lamina est homogène, c’est-à-dire *que* $\delta$ est constante, la densité annule entre numérateur et dénominateur et le centre de masse dépend uniquement de la forme : chaque coordonnée du centre de masse est la moyenne des valeurs de cette coordination sur le domaine. Si un domaine homogène est symétrique par rapport à une droite, son centre de masse se trouve sur cette droite, car l’intégrande correspondant à la coordonnée transversale est impair par rapport à cette symétrie.
:::

:::esempio{titolo="Centre de masse d’un rectangle de masse surfacique variable"}
La lamina $[0, 1] \times [0, 1]$ avec densité $\delta(x, y) = x$ a une masse
$$
m = \int_0^1 \int_0^1 x \, dy\, dx = \frac{1}{2} ,
\qquad
\bar{x} = \frac{1}{m} \int_0^1 \int_0^1 x \cdot x \, dy\, dx = 2 \cdot \frac{1}{3} = \frac{2}{3} .
$$
Le centre de masse a $\dfrac{2}{3} > \dfrac{1}{2}$-coordonné x, déplacé vers la partie droite de la lamina, où le **la densité est plus élevée** ; par la symétrie de la densité par rapport à la droite $y = \dfrac{1}{2}$, nous obtenons $\bar{y} = \dfrac{1}{2}$.
:::
