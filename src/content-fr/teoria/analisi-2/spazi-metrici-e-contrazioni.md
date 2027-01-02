---
titolo: "Espaces métriques et théorème du point fixe de Banach"
sommario: "Distances, espaces métriques, suites de Cauchy et complétude. Le théorème du point fixe de Banach permet d’estimer l’erreur et de résoudre des équations scalaires, des systèmes linéaires et des équations intégrales."
---

## Distance et espace métrique

:::definizione{#distanza titolo="Distance et espace métrique"}
Soit $X$ un ensemble non vide. Une **distance** sur $X$ est une fonction $d : X \times X \to [0, +\infty)$ qui, pour chaque $x, y, z \in X$, satisfait aux trois conditions suivantes :
$$
\begin{cases}
d(x, y) = 0 \iff x = y & \text{(identité des indiscriminables)} \\[4pt]
d(x, y) = d(y, x) & \text{(symétrie)} \\[4pt]
d(x, y) \leq d(x, z) + d(z, y) & \text{(inégalités triangulaires)}
\end{cases}
$$
La paire $(X, d)$ est appelée un **espace métrique** et les éléments de $X$ sont appelés points, même lorsqu’ils sont des vecteurs ou des fonctions. Les trois conditions sont les propriétés de la valeur absolue $|x - y|$ utilisée dans l’analyse mathématique 1 pour définir les limites et la continuité ; avec eux les mêmes notions se transmettent à des ensembles de vecteurs et de fonctions. Dans les exercices, la condition qui nécessite un calcul est presque toujours l’inégalité triangle.
:::

:::esempio{titolo="La droite réelle et les trois distances sur ℝⁿ"}
Sur $\mathbb{R}$, la fonction $d(x, y) = |x - y|$ est une distance. Sur $\mathbb{R}^n$, pour $x = (x_1, \dots, x_n)$ et $y = (y_1, \dots, y_n)$, on utilise la **Distance euclidienne**, la **distance totale** et la **distance maximale** :
$$
\begin{aligned}
d_2(x, y) &= \sqrt{\sum_{i=1}^{n} (x_i - y_i)^2} \\[4pt]
d_1(x, y) &= \sum_{i=1}^{n} |x_i - y_i| \\[4pt]
d_\infty(x, y) &= \max_{1 \leq i \leq n} |x_i - y_i|
\end{aligned}
$$
Pour $P = (1, 2)$ et $Q = (4, 6)$, les différences de coordonnées sont $3$ et $4$, donc
$$
d_2(P, Q) = \sqrt{9 + 16} = 5, \qquad d_1(P, Q) = 7, \qquad d_\infty(P, Q) = 4 .
$$
Pour $d_1$ et $d_\infty$, l’inégalité triangle découle de celle de la valeur absolue appliquée à chaque coordonnée ; pour $d_2$, elle découle de l’inégalité Cauchy-Schwarz. Les trois distances sont liées par les inégalités
$$
d_\infty(x, y) \leq d_2(x, y) \leq d_1(x, y) \leq n \, d_\infty(x, y) .
$$
:::

:::esempio{titolo="métrique discrète"}
Sur un ensemble arbitraire $X$ la fonction
$$
d(x, y) =
\begin{cases}
0 & \text{si } x = y \\[4pt]
1 & \text{si } x \neq y
\end{cases}
$$
est une distance, appelée **métrique discrète**. Pour l’inégalité de triangle, si $x = y$ le côté gauche est $0$ ; si $x \neq y$, le point $z$ est différent d’au moins un des $x$ et $y$, donc $d(x, z) + d(z, y) \geq 1 = d(x, y)$. Dans cet espace, la balle avec centre $x_0$ et rayon $1$ ne contient que le point $x_0$, et une suite converge seulement si elle est à partir d’un certain rang constante.
:::

:::definizione{#spazio-normato titolo="Normalisation et distance induite"}
Soit $V$ un véritable espace vectoriel. Une **norme** sur $V$ est une fonction $\| \cdot \| : V \to [0, +\infty)$ telle que, pour chaque $u, v \in V$ et chaque $\lambda \in \mathbb{R}$,
$$
\begin{cases}
\|v\| = 0 \iff v = 0 \\[4pt]
\|\lambda v\| = |\lambda| \, \|v\| \\[4pt]
\|u + v\| \leq \|u\| + \|v\|
\end{cases}
$$
La paire $(V, \|\cdot\|)$ s’appelle un **Espace normalisé**. Chaque espace normalisé est un espace métrique avec la **distance induite** $d(u, v) = \|u - v\|$. L’identité des indiscriminables découle de la première propriété, de la symétrie de la seconde avec $\lambda = -1$, et de l’inégalité du triangle de la troisième :
$$
\|u - v\| = \|(u - w) + (w - v)\| \leq \|u - w\| + \|w - v\| .
$$
Les distances $d_2$, $d_1$, $d_\infty$ sur $\mathbb{R}^n$ sont induites par les normes $\|x\|_2$, $\|x\|_1$, $\|x\|_\infty$. La métrique discrète sur $\mathbb{R}$ n’est pas induite par aucune norme, car une distance induite satisfait $d(2u, 2v) = 2\,d(u, v)$, alors que dans la métrique discrète $d(2, 0) = d(1, 0) = 1$.
:::

:::definizione{#distanze-su-c titolo="Distance de montée et distance intégrale sur C([a, b])"}
Soit $C([a, b])$ l’espace vecteur des fonctions continues $f : [a, b] \to \mathbb{R}$. Les **norme de soutien** et les **distance de sup** sont
$$
\|f\|_\infty = \max_{x \in [a, b]} |f(x)|, \qquad
d_\infty(f, g) = \|f - g\|_\infty ,
$$
où le maximum existe par le théorème de Weierstrass. La **Distance intégrale** est
$$
d_1(f, g) = \int_a^b |f(x) - g(x)| \, dx .
$$
Les deux sont induits par une norme. Pour l’identité des indiscriminables de $d_1$ on utilise la continuité, car une fonction continue non négative avec intégrale zéro est identiquement zéro. Le nombre $d_\infty(f, g)$ est l’écart vertical maximal entre les deux graphiques, tandis que $d_1(f, g)$ est l’aire entre les deux graphiques. Par le critère borne supérieure du chapitre sur les suites de fonctions, $f_n \to f$ uniformément sur $[a, b]$ si et seulement si $d_\infty(f_n, f) \to 0$.
:::

:::esempio{titolo="Deux distances entre les mêmes fonctions"}
Dans $C([0, 1])$ laissez $f(x) = x$ et $g(x) = x^2$. Sur $[0, 1]$, nous avons $x - x^2 \geq 0$ et la dérivée $1 - 2x$ s’annule à $x = \dfrac{1}{2}$, ce qui est le point maximum. Par conséquent
$$
d_\infty(f, g) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}, \qquad
d_1(f, g) = \int_0^1 (x - x^2)\,dx = \frac{1}{6} .
$$

::grafico{f="x;x^2" legenda="y = x;y = x^2" area="x;x^2;0;1" xmin=0 xmax=1.15 ymin=0 ymax=1.15 uguale=1 segmenti="0.5,0.25,0.5,0.5" punti="0.5,0.25,pieno;0.5,0.5,pieno" titolo="Le segment en tirets a une longueur $d_\infty(f, g) = \dfrac{1}{4}$ ; la surface ombragée est égale à $d_1(f, g) = \dfrac{1}{6}$"}
:::

:::attenzione
L’inégalité des triangles ne découle pas des deux autres conditions. La fonction $d(x, y) = (x - y)^2$ sur $\mathbb{R}$ est non négative, symétrique et zéro seulement pour $x = y$, mais
$$
d(0, 2) = 4 > 2 = d(0, 1) + d(1, 2) ,
$$
donc il **n’est pas une distance**.
:::

## Boules, ouverts et fermés

:::definizione{#palla titolo="Boule ouverte et boule fermée"}
Soit $(X, d)$ un espace métrique, $x_0 \in X$ et $r > 0$. Les **bille ouverte** et les **Balle fermée** avec centre $x_0$ et rayon $r$ sont
$$
B(x_0, r) = \{ x \in X : d(x, x_0) < r \}, \qquad
\overline{B}(x_0, r) = \{ x \in X : d(x, x_0) \leq r \} .
$$
Sur la droite réelle, la balle $B(x_0, r)$ est l’intervalle $(x_0 - r, x_0 + r)$. Dans un autre espace, sa forme dépend de la distance. Dans $\mathbb{R}^2$ la balle $B(O, 1)$ centrée à l’origine est le disque $x^2 + y^2 < 1$ pour $d_2$, le carré $|x| + |y| < 1$ pour $d_1$ et le carré $\max\{|x|, |y|\} < 1$ pour $d_\infty$. Dans $C([a, b])$ avec $d_\infty$, la boule $B(f, r)$ se compose des fonctions continues dont le graphique est contenu dans la bande ouverte entre $f - r$ et $f + r$.

::grafico{curve="cos(t),sin(t),0,6.29" legenda=0 linee="1,0 0,1 -1,0 0,-1 1,0;1,1 -1,1 -1,-1 1,-1 1,1" xmin=-1.7 xmax=1.7 ymin=-1.5 ymax=1.5 uguale=1 etichette="0.2,0.3,d₁;0.74,0.82,d₂;1.12,1.15,d∞" titolo="Frontière de la boule $B(O, 1)$ dans $\mathbb{R}^2$. On obtient un carré dont les sommets sont sur les axes pour $d_1$, un cercle pour $d_2$ et un carré aux côtés parallèles aux axes pour $d_\infty$"}
:::

:::definizione{#aperti-e-chiusi titolo="Ensembles ouverts, ensembles fermés et adhérence"}
Soit $A$ un sous-ensemble d’un espace métrique $(X, d)$.

- $A$ est **ouvert** si pour chaque $x \in A$ il existe $r > 0$ de telle sorte que $B(x, r) \subseteq A$.
- $A$ est **fermé** si le complément $X \setminus A$ est ouvert.
- Un point $x \in X$ est un **point d’accumulation** de $A$ si chaque boule $B(x, r)$ contient un point de $A$ différent de $x$.
- Le **fermeture** $\overline{A}$ est l’union de $A$ et de ses points d’accumulation.

Dans $\mathbb{R}$ avec la distance habituelle $(0, 1)$ est ouvert, $[0, 1]$ est fermé et $(0, 1]$ n’est ni ouvert ni fermé ; la fermeture de $(0, 1)$ est $[0, 1]$. Un ensemble est fermé si et seulement s’il contient tous ses points d’accumulation. Les ensembles fermés entrent dans le théorème de la contraction en mappant l’exhaustivité, car un sous-ensemble fermé d’un espace complet est complet.
:::

:::proposizione{#palla-aperta-e-aperta titolo="Toute boule ouverte est un ouvert"}
Dans chaque espace métrique, la boule ouverte $B(x_0, r)$ est un ensemble ouvert. En effet, pour $x \in B(x_0, r)$, on définit $\rho = r - d(x, x_0)$, ce qui est positif. Pour tout $y \in B(x, \rho)$, l’inégalité triangulaire donne
$$
d(y, x_0) \leq d(y, x) + d(x, x_0) < \rho + d(x, x_0) = r ,
$$
donc $B(x, \rho) \subseteq B(x_0, r)$. Le même argument appliqué aux points avec $d(x, x_0) > r$ prouve que la balle fermée $\overline{B}(x_0, r)$ est un ensemble fermé. Le chapitre sur l’existence du cauchy et le théorème unique applique le théorème de la contraction mapping sur une boule fermée de $C([a, b])$.
:::

## Suites convergentes et suites de Cauchy

:::definizione{#successione-convergente titolo="Suite convergente"}
Une suite $(x_n)$ de points de $(X, d)$ **converge** vers $x \in X$ si la suite numérique des distances tend vers zéro,
$$
\lim_{n \to +\infty} d(x_n, x) = 0 ,
$$
c’est-à-dire, si pour chaque $\varepsilon > 0$ il existe $N$ tel que $d(x_n, x) < \varepsilon$ pour chaque $n \geq N$. On écrit $x_n \to x$. La définition réduit la convergence dans un espace arbitraire à une limite de nombres réels. Dans $\mathbb{R}^n$ avec $d_\infty$, on obtient une convergence coordonnée et dans $C([a, b])$ avec une convergence uniforme $d_\infty$.
:::

::::teorema{#unicita-del-limite titolo="Unicité de la limite"}
Si $x_n \to x$ et $x_n \to y$ dans $(X, d)$, alors $x = y$. Le théorème permet d’identifier deux points en montrant qu’ils sont des limites de la même suite ; de cette façon, la preuve du théorème de la contraction montre que $T(x^*) = x^*$.

:::dimostrazione
Pour chaque $n$, l’inégalité du triangle et la symétrie donnent
$$
0 \leq d(x, y) \leq d(x, x_n) + d(x_n, y) .
$$
Le côté droit tend vers $0$ comme $n \to +\infty$, alors que $d(x, y)$ ne dépend pas de $n$. Par conséquent, $d(x, y) = 0$, et par l’identité des indiscriminables $x = y$.
:::
::::

:::definizione{#successione-di-cauchy titolo="Suite de Cauchy"}
Une suite $(x_n)$ dans $(X, d)$ est une **Suite de Cauchy** si pour chaque $\varepsilon > 0$ il existe $N$ de telle sorte que
$$
d(x_n, x_m) < \varepsilon \qquad \text{pour tout } n, m \geq N .
$$
La condition concerne les distances entre les termes de la suite et ne contient aucune limite. Pour cette raison, il peut être vérifié même lorsque la limite n’est pas connue, comme cela se produit pour les itérations d’une contraction.
:::

::::teorema{#convergente-implica-cauchy titolo="Toute suite convergente est une suite de Cauchy"}
Si $x_n \to x$ dans $(X, d)$, alors $(x_n)$ est une suite Cauchy. Par conséquent, une suite qui n’est pas une suite de Cauchy ne converge pas.

:::dimostrazione
$\varepsilon > 0$ existe, il existe $N$ de telle sorte que $d(x_n, x) < \dfrac{\varepsilon}{2}$ pour chaque $n \geq N$. Pour $n, m \geq N$, l’inégalité triangulaire donne
$$
d(x_n, x_m) \leq d(x_n, x) + d(x, x_m) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon .
$$
:::
::::

:::attenzione
Une suite de cauchy n’a pas besoin de converger. Dans $X = (0, 1]$ avec la distance habituelle, la suite $x_n = \dfrac{1}{n}$ est une suite Cauchy, car elle converge dans $\mathbb{R}$ et les distances dans $X$ sont les mêmes que dans $\mathbb{R}$. Dans $X$, cependant, il **ne converge pas**. En effet, si elle converge vers un point $x \in (0, 1]$, elle convergerait vers $x$ dans $\mathbb{R}$, et par l’unicité de la limite, nous aurions $x = 0$, qui n’appartient pas à $X$.
:::

## Espaces métriques complets

:::definizione{#spazio-completo titolo="Espace métrique complet"}
Un espace métrique $(X, d)$ est **terminée** si chaque suite de points de Cauchy de $X$ converge vers un point de $X$. Un espace normalisé qui est complet par rapport à la distance induite est appelé un **Espace pour les Banachs**. Dans un espace complet, la condition de Cauchy, qui est contrôlée sur les termes de la seule suite, garantit l’existence de la limite. Dans la preuve de la contraction du théorème de cartographie, le point fixe est obtenu de cette manière, comme limite d’une suite de Cauchy.
:::

:::teorema{#completezza-di-rn titolo="Complétude de ℝⁿ"}
$\mathbb{R}$ avec la distance habituelle est complète par le critère de Cauchy de l’analyse mathématique 1, et $\mathbb{R}^n$ est complète par rapport à chacune des distances $d_2$, $d_1$, $d_\infty$. En effet, si $(P_k)$ est une suite Cauchy pour $d_\infty$, chaque coordonnée de $P_k$ est une suite Cauchy dans $\mathbb{R}$, donc elle converge, et le point $P$ dont les coordonnées sont les limites satisfait $d_\infty(P_k, P) \to 0$. Pour les deux autres distances, on utilise les inégalités $d_\infty \leq d_2 \leq d_1 \leq n \, d_\infty$. L’intervalle $(0, 1)$ n’est pas complet, car dans ce cas la suite Cauchy $x_n = \dfrac{1}{n+1}$ a une limite $0 \notin (0, 1)$ et ni la série $\mathbb{Q}$ des nombres rationnels, dans laquelle la suite des troncations décimales $1$, $1.4$, $1.41$, $1.414$, $\dots$ est une suite Cauchy et a une limite $\sqrt{2} \notin \mathbb{Q}$.
:::

::::teorema{#chiuso-di-un-completo titolo="Tout fermé d’un espace complet est complet"}
Soit $(X, d)$ un espace métrique complet et $C \subseteq X$ un sous-ensemble fermé non vide. Ensuite, $(C, d)$ est complet. Le théorème fournit les espaces sur lesquels le théorème de la cartographie de contraction est appliqué : les intervalles fermés $[a, b]$ et $[a, +\infty)$ de $\mathbb{R}$, les boules fermées de $\mathbb{R}^n$ et de $C([a, b])$.

:::dimostrazione
Soit $(x_n)$ une suite de points de Cauchy de $C$. C’est une suite Cauchy également dans $X$, qui est complète, donc elle converge vers un point $x \in X$. Nous prouvons que $x \in C$. Par contradiction, laissez $x \in X \setminus C$. $C$ étant fermé, $X \setminus C$ est ouvert, il existe donc $r > 0$ tel que $B(x, r) \subseteq X \setminus C$. Par la convergence il existe $N$ tel que $d(x_N, x) < r$, c’est-à-dire $x_N \in B(x, r)$. Ensuite, $x_N \notin C$, ce qui contredit l’hypothèse selon laquelle les termes de la suite appartiennent à $C$. Par conséquent, $x \in C$ et la suite convergent dans $C$.
:::
::::

::::teorema{#completezza-di-c titolo="Complétude de C([a, b]) pour la distance uniforme"}
L’espace $C([a, b])$ avec la distance $d_\infty$ est complet. Dans cet espace on cherche les solutions des équations intégrales et, dans le chapitre sur l’existence du cauchy et le théorème unique, des équations différentielles.

:::dimostrazione
Soit $(f_n)$ une suite Cauchy dans $(C([a, b]), d_\infty)$. $\varepsilon > 0$, il existe $N$ de telle sorte que $d_\infty(f_n, f_m) < \varepsilon$ pour $n, m \geq N$, c’est-à-dire,
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{pour tout } n, m \geq N \text{ et pour chaque } x \in [a, b] .
$$
Par les **Conditions de cauchy pour une convergence uniforme**, $(f_n)$ converge uniformément sur $[a, b]$ vers une fonction $f$. Par le théorème sur la **continuité de la limite uniforme**, $f$ est continu, donc $f \in C([a, b])$. Par le critère borne supérieure, la convergence uniforme est équivalente à $d_\infty(f_n, f) \to 0$, donc $f_n \to f$ dans l’espace $(C([a, b]), d_\infty)$.
:::
::::

:::richiamo{titolo="Critère de Cauchy et continuité de la limite uniforme"}
Si pour chaque $\varepsilon > 0$ il existe $N$ de telle sorte que $|f_n(x) - f_m(x)| < \varepsilon$ pour chaque $n, m \geq N$ et pour chaque $x \in A$, alors $(f_n)$ converge uniformément sur $A$. Si le $f_n$ est continu sur $A$ et $f_n \to f$ uniformément sur $A$, alors $f$ est continu sur $A$.
:::

::::teorema{#distanza-integrale-non-completa titolo="L’espace C([a, b]) n’est pas complet pour la distance intégrale"}
L’espace $C([-1, 1])$ avec la distance $d_1$ n’est pas complet. La suite
$$
f_n(x) =
\begin{cases}
0 & \text{si } -1 \leq x \leq 0 \\[4pt]
n x & \text{si } 0 < x < \dfrac{1}{n} \\[8pt]
1 & \text{si } \dfrac{1}{n} \leq x \leq 1
\end{cases}
$$
est une suite Cauchy pour $d_1$ et ne converge à aucune fonction continue par rapport à $d_1$. L’exhaustivité dépend donc de la distance et non de l’ensemble seul.

::grafico{f="min(1,max(0,2*x));min(1,max(0,6*x))" legenda="y = f_2(x);y = f_6(x)" xmin=-1.1 xmax=1.25 ymin=-0.25 ymax=1.35 area="min(1,max(0,6*x));min(1,max(0,2*x));0;0.5" titolo="Les fonctions $f_2$ et $f_6$ délimitent une zone colorée d’aire $d_1(f_2, f_6) = \dfrac{1}{4} - \dfrac{1}{12} = \dfrac{1}{6}$"}

:::dimostrazione
Chaque $f_n$ est continu et son intégrale sur $[-1, 1]$, la somme de la surface d’un triangle avec base $\dfrac{1}{n}$ et d’un rectangle avec base $1 - \dfrac{1}{n}$, les deux de hauteur $1$, égale $1 - \dfrac{1}{2n}$. Pour $n \leq m$, nous avons $f_n \leq f_m$, donc
$$
d_1(f_n, f_m) = \int_{-1}^{1} (f_m - f_n)\,dx = \frac{1}{2n} - \frac{1}{2m} \leq \frac{1}{2n} ,
$$
et la suite est une suite Cauchy. Par contradiction, supposons qu’il existe $f \in C([-1, 1])$ de telle sorte que $d_1(f_n, f) \to 0$. Sur $[-1, 0]$ chaque $f_n$ est zéro, donc
$$
\int_{-1}^{0} |f(x)|\,dx \leq d_1(f_n, f) \to 0 .
$$
L’intégrale du côté gauche ne dépend pas de $n$, donc elle est nulle ; puisque $|f|$ est continu et non négatif, $f = 0$ sur $[-1, 0]$. Maintenant, laissez $a \in (0, 1)$. Pour $n \geq \dfrac{1}{a}$ nous avons $f_n = 1$ sur $[a, 1]$, donc
$$
\int_{a}^{1} |1 - f(x)|\,dx \leq d_1(f_n, f) \to 0 ,
$$
et pour la même raison $f = 1$ sur $[a, 1]$. $a$ étant arbitraire, $f = 1$ sur $(0, 1]$. Ensuite $f(0) = 0$ et $\displaystyle\lim_{x \to 0^+} f(x) = 1$, ce qui contredit la continuité de $f$ à $0$.
:::
::::

:::definizione{#compattezza titolo="Compacité séquentielle"}
Un espace métrique $(X, d)$ est **compact** si chaque suite de points de $X$ a une subséquence qui converge vers un point de $X$. Dans $\mathbb{R}^n$, les ensembles compacts sont les ensembles fermés et bornés. Chaque espace métrique compact est complet ; l’inverse ne tient pas, puisque $\mathbb{R}$ est complet et que la suite $x_n = n$ n’a pas de sous-suites convergentes. Le théorème de la conversion nécessite l’exhaustivité seule, et pour cette raison il s’applique également aux espaces non compacts tels que $\mathbb{R}$ et $C([a, b])$.
:::

## Fonctions continues, fonctions lipschitziennes et contractions

:::definizione{#funzione-continua titolo="Fonction continue entre espaces métriques"}
Soit les $(X, d_X)$ et $(Y, d_Y)$ être des espaces métriques. Une fonction $f : X \to Y$ est **continue** à $x_0 \in X$ si pour chaque $\varepsilon > 0$ il existe $\delta > 0$ de telle sorte que
$$
d_X(x, x_0) < \delta \implies d_Y(f(x), f(x_0)) < \varepsilon .
$$
C’est la définition de l’analyse mathématique 1 avec les distances en lieu et place des valeurs absolues. Comme sur la droite réelle, $f$ est continu à $x_0$ si et seulement si $x_n \to x_0$ implique $f(x_n) \to f(x_0)$ ; dans cette continuité de forme permet d’échanger $f$ avec la limite d’une suite.
:::

:::definizione{#funzione-lipschitziana titolo="Fonction lipschitzienne"}
Une fonction $f : X \to Y$ est **Lipschitz** s’il existe une constante $L \geq 0$, appelée **Constante de Lipschitz**, telle que
$$
d_Y(f(x), f(y)) \leq L \, d_X(x, y) \qquad \text{pour tout } x, y \in X .
$$
L’état limite le facteur par lequel $f$ peut étirer les distances. Une fonction Lipschitz est continue. En effet, si $L > 0$ et $\varepsilon > 0$, avec $\delta = \dfrac{\varepsilon}{L}$, l’inégalité $d_X(x, x_0) < \delta$ implique $d_Y(f(x), f(x_0)) \leq L \, d_X(x, x_0) < \varepsilon$ ; si $L = 0$ la fonction est constante. L’inverse ne tient pas. Par exemple, $f(x) = \sqrt{x}$ est continu sur $[0, 1]$, mais le rapport $\dfrac{\sqrt{x} - \sqrt{0}}{x - 0} = \dfrac{1}{\sqrt{x}}$ n’est pas limité comme $x \to 0^+$, de sorte qu’aucune constante $L$ ne satisfait à la définition.
:::

:::definizione{#contrazione titolo="Contraction et point fixe"}
Soit $(X, d)$ un espace métrique. Une fonction $T : X \to X$ est une **contraction** si c’est Lipschitz avec une constante *inférieur à* $1$, c’est-à-dire s’il existe $L \in [0, 1)$ de telle sorte que
$$
d(T(x), T(y)) \leq L \, d(x, y) \qquad \text{pour tout } x, y \in X .
$$
Un point $x^* \in X$ est un **point fixe** de $T$ si $T(x^*) = x^*$. La résolution d’une équation de la forme $x = T(x)$ équivaut à la recherche d’un point fixe de $T$, et les équations scalaires, les systèmes linéaires, les équations intégrales et les équations différentielles sont écrites sous cette forme. Par exemple, $T(x) = \dfrac{x}{2} + 1$ est une contraction de $\mathbb{R}$ avec $L = \dfrac{1}{2}$, puisque $|T(x) - T(y)| = \dfrac{1}{2}\,|x - y|$, et son point fixe est $x^* = 2$. À partir de $x_0 = 0$ et en appliquant $T$ à plusieurs reprises, on obtient $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$, et à chaque étape la distance de $2$ est réduite de moitié.
:::

## Le théorème du point fixe

::::teorema{#teorema-delle-contrazioni titolo="Théorème du point fixe de Banach-Caccioppoli"}
Soit $(X, d)$ un espace métrique **terminée** et $T : X \to X$ une **contraction** avec $L \in [0, 1)$ constant. Alors :

- $T$ a un point fixe $x^* \in X$, et c’est *unique* ;
- pour chaque point initial $x_0 \in X$, la suite des itérations $x_{n+1} = T(x_n)$ converge vers $x^*$.

Le théorème donne en même temps l’existence et l’unicité de la solution de $x = T(x)$ et une procédure pour l’informatique, appelée la **méthode d’approximations successives**.

:::dimostrazione
Les distances entre deux itérés consécutifs sont majorées par les termes d’une suite géométrique de raison $L$. Il en résulte que la suite des itérés est une suite de Cauchy.

Étape 1, il y a des itérations consécutives. Pour chaque $n \geq 1$,
$$
d(x_{n+1}, x_n) = d(T(x_n), T(x_{n-1})) \leq L \, d(x_n, x_{n-1}) .
$$
Appliquer l’inégalité $n$ fois qu’on obtient $d(x_{n+1}, x_n) \leq L^n \, d(x_1, x_0)$.

Étape 2, état de cauchy. Pour $m > n$, l’inégalité de triangle, appliquée le long des itérations intermédiaires, et la somme de la série géométrique donnent
$$
\begin{aligned}
d(x_m, x_n)
&\leq \sum_{k=n}^{m-1} d(x_{k+1}, x_k)
\leq d(x_1, x_0) \sum_{k=n}^{m-1} L^k \\[4pt]
&\leq d(x_1, x_0) \sum_{k=n}^{\infty} L^k
= \frac{L^n}{1 - L} \, d(x_1, x_0) .
\end{aligned}
$$
Comme $0 \leq L < 1$, nous avons $L^n \to 0$. Par conséquent, pour chaque $\varepsilon > 0$, il existe $N$ de telle sorte que la dernière expression est inférieure à $\varepsilon$ pour $n \geq N$, et $(x_n)$ est une suite Cauchy.

Étape 3, existence. Puisque $X$ est complet, $(x_n)$ converge vers un point $x^* \in X$. La fonction $T$ est Lipschitz, donc continue, donc $T(x_n) \to T(x^*)$. D’autre part, $T(x_n) = x_{n+1} \to x^*$. Par l’**unicité de la limite**, $T(x^*) = x^*$.

Étape 4, unicité. Si $x^*$ et $y^*$ sont des points fixes de $T$, alors
$$
d(x^*, y^*) = d(T(x^*), T(y^*)) \leq L \, d(x^*, y^*) ,
$$
c’est-à-dire, $(1 - L)\, d(x^*, y^*) \leq 0$. Comme $1 - L > 0$, il s’ensuit que $d(x^*, y^*) = 0$, donc $x^* = y^*$.
:::
::::

::::teorema{#stime-dell-errore titolo="Estimations de l’erreur a priori et a posteriori"}
Selon les hypothèses de la contraction du théorème de cartographie, pour chaque $n \geq 1$ le **a priori** et le **a Montant estimatif postérieur** tiennent :
$$
d(x_n, x^*) \leq \frac{L^n}{1 - L} \, d(x_1, x_0), \qquad
d(x_n, x^*) \leq \frac{L}{1 - L} \, d(x_n, x_{n-1}) .
$$
La première utilise uniquement l’itération $x_1$ et permet d’établir, avant le calcul, combien d’itérations garantissent une tolérance donnée. La seconde utilise les deux derniers itérations calculées, est généralement plus précise et sert de critère d’arrêt.

:::dimostrazione
Pour l’estimation a priori on utilise l’inégalité de l’étape 2 de la preuve de la contraction du théorème de cartographie, valide pour $m > n$. L’inégalité triangulaire donne
$$
d(x_n, x^*) \leq d(x_n, x_m) + d(x_m, x^*) \leq \frac{L^n}{1 - L}\, d(x_1, x_0) + d(x_m, x^*) .
$$
Comme $m \to +\infty$ avec $n$ corrigé, nous avons $d(x_m, x^*) \to 0$, et la première estimation suit. Pour la seconde, puisque $x_n = T(x_{n-1})$ et $x^* = T(x^*)$,
$$
d(x_n, x^*) \leq L \, d(x_{n-1}, x^*) \leq L \bigl[ d(x_{n-1}, x_n) + d(x_n, x^*) \bigr] .
$$
Le déplacement du terme $L \, d(x_n, x^*)$ vers la gauche donne $(1 - L)\, d(x_n, x^*) \leq L \, d(x_n, x_{n-1})$, et le divisant par $1 - L > 0$ on obtient la deuxième estimation.
:::
::::

:::esempio{titolo="Itérées et estimations de l’erreur"}
Soit $T(x) = 2 + \dfrac{1}{2}\cos x$ sur $\mathbb{R}$, qui est complet. Par le théorème des accroissements finis $|\cos x - \cos y| \leq |x - y|$, parce que $|\sin c| \leq 1$ pour chaque $c$ ; donc $T$ est une contraction avec $L = \dfrac{1}{2}$ et l’équation $x = 2 + \dfrac{1}{2}\cos x$ a **Une seule solution** $x^*$. À partir de $x_0 = 0$ on obtient
$$
x_1 = 2.5, \qquad x_2 \approx 1.5994, \qquad x_3 \approx 1.9857, \qquad x_4 \approx 1.7985 .
$$
Comme $d(x_1, x_0) = \dfrac{5}{2}$, l’estimation a priori est
$$
|x_n - x^*| \leq \frac{\left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} \cdot \frac{5}{2} = \frac{5}{2^n} ,
$$
l’erreur est donc inférieure à $10^{-3}$ pour $n \geq 13$, étant donné que $2^{12} = 4096 < 5000 < 8192 = 2^{13}$. L’estimation a posteriori avec $n = 4$ donne $|x_4 - x^*| \leq |x_4 - x_3| \approx 0.187$. Le point fixe est $x^* \approx 1.8582$ et l’erreur réelle de $x_4$ est d’environ $0.060$.

::grafico{f="2+cos(x)/2;x" legenda="y = 2 + \dfrac{1}{2}\cos x;y = x" linee="0,0 0,2.5 2.5,2.5 2.5,1.5994 1.5994,1.5994 1.5994,1.9857 1.9857,1.9857 1.9857,1.7985 1.7985,1.7985" punti="1.8582,1.8582,pieno" xmin=-0.4 xmax=3.3 ymin=-0.4 ymax=3.3 uguale=1 titolo="Itérations à partir de $x_0 = 0$. La ligne polygonale passe de la courbe de $T$ à la droite $y = x$ en s’enroulant autour du point fixe $x^* \approx 1.86$"}
:::

## Nécessité des hypothèses du théorème et contre-exemples

Aucune des hypothèses de la contraction mapping théorème ne peut être omise, comme le montrent les exemples suivants.

:::esempio{titolo="Exemple d’espace non complet"}
Soit $X = (0, 1]$ avec la distance habituelle et $T(x) = \dfrac{x}{2}$. La fonction $T$ mapper $X$ en elle-même et est une contraction avec $L = \dfrac{1}{2}$, mais l’équation $x = \dfrac{x}{2}$ a la seule solution $x = 0$, qui n’appartient pas à $X$. Par conséquent, $T$ **ne comporte pas de points fixes** dans $X$. Les itérations $x_n = \dfrac{x_0}{2^n}$ forment une suite Cauchy dont la limite $0$ n’appartient pas à $X$, ce qui n’est en effet pas complet.
:::

:::esempio{titolo="Constante de Lipschitz égale à 1"}
Soit $X = \mathbb{R}$ et $T(x) = x + 1$. Nous avons $|T(x) - T(y)| = |x - y|$, donc l’inégalité de la définition est satisfaite de $L = 1$ et sans plus petite constante. L’équation $x = x + 1$ n’a pas de solution, donc $T$ **ne comporte pas de points fixes**. La fonction $T(x) = x$ satisfait la même égalité et chaque point de $\mathbb{R}$ en est un point fixe, donc avec $L = 1$ il n’y a même pas unicité garantie.
:::

:::attenzione
La condition $d(T(x), T(y)) < d(x, y)$ pour chaque $x \neq y$ est plus faible que la définition de contraction et **ne garantit pas** l’existence du point fixe. Soit $X = [1, +\infty)$, qui est complet parce qu’il est fermé en $\mathbb{R}$, et laissez $T(x) = x + \dfrac{1}{x}$, qui map $X$ en lui-même. Pour $x \neq y$ dans $X$, nous avons $xy > 1$, donc
$$
|T(x) - T(y)| = \left| (x - y) - \frac{x - y}{x y} \right| = |x - y| \left( 1 - \frac{1}{x y} \right) < |x - y| ,
$$
mais l’équation $x = x + \dfrac{1}{x}$ n’a pas de solution. Le facteur $1 - \dfrac{1}{xy}$ tend vers $1$ comme $x$ et $y$ tend vers $+\infty$, donc aucune constante $L < 1$ ne satisfait à la définition de contraction.

::grafico{f="x+1/x;x" legenda="y = x + \dfrac{1}{x};y = x" xmin=0 xmax=8.5 ymin=0 ymax=8.5 uguale=1 punti="1,2,pieno" titolo="Sur $[1, +\infty)$, la courbe de $T$ se rs’approche de la droite $y = x$ sans la rencontrer"}
:::

## Critères fondés sur la dérivée et contractions des itérées

::::teorema{#criterio-della-derivata titolo="Critère de la dérivée"}
Soit $I \subseteq \mathbb{R}$ un intervalle fermé, borné ou non, et que $f : I \to \mathbb{R}$ soit continu sur $I$ et différenciable aux points intérieurs, de sorte que
$$
\begin{cases}
f(I) \subseteq I \\[4pt]
|f'(x)| \leq L < 1 \ \text{ pour tout } x \text{ dans l’intérieur de } I
\end{cases}
$$
$f$ est alors une contraction de $I$ avec $L$ constant et l’équation $x = f(x)$ a une et une seule solution dans $I$, la limite des itérations $x_{n+1} = f(x_n)$ pour chaque $x_0 \in I$. La plus petite constante est $L = \sup |f'|$, qui est déterminée par l’étude de $f'$ sur $I$. La première condition est indépendante de la seconde. Par exemple, $f(x) = \dfrac{x}{2} + 1$ a une dérivée $\dfrac{1}{2}$, mais il massique $[0, 1]$ en $\left[1, \dfrac{3}{2}\right]$ et n’a pas de points fixes dans $[0, 1]$.

:::dimostrazione
Soit $x, y \in I$ avec $x < y$. Par le **théorème des accroissements finis** il existe $c \in (x, y)$ de telle sorte que $f(y) - f(x) = f'(c)(y - x)$. Puisque $c$ est à l’intérieur de $I$,
$$
|f(x) - f(y)| = |f'(c)| \, |x - y| \leq L \, |x - y| .
$$
Avec l’hypothèse $f(I) \subseteq I$, cela prouve que $f : I \to I$ est une contraction. L’intervalle $I$ est un sous-ensemble fermé de $\mathbb{R}$, qui est complet, donc $I$ est complet. Le **théorème du point fixe** donne la conclusion.
:::
::::

:::richiamo{titolo="Théorème des accroissements finis"}
Si $f$ est continu sur $[a, b]$ et différenciable sur $(a, b)$, il existe $c \in (a, b)$ de telle sorte que $f(b) - f(a) = f'(c)(b - a)$.
:::

:::teorema{#criterio-della-jacobiana titolo="Critère de la matrice jacobienne dans ℝⁿ"}
Soit $K \subseteq \mathbb{R}^n$ un ensemble convexe fermé et que $F : K \to K$ soit la restriction d’une fonction de classe $C^1$ sur un ensemble ouvert contenant $K$, avec la matrice jacobin $J_F$. Si $L < 1$ existe, de telle sorte que
$$
\|J_F(x)\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} \left| \frac{\partial F_i}{\partial x_j}(x) \right| \leq L \qquad \text{pour tout } x \in K ,
$$
$F$ est alors une contraction de $(K, d_\infty)$ avec $L$ constant et a un point fixe unique dans $K$. La quantité $\|A\|_\infty$ est la somme maximale des valeurs absolues des entrées de chaque ligne de $A$. Avec la distance $d_1$ le critère tient avec les montants de la colonne. La preuve, qui est omise, applique le théorème des accroissements finis à chaque composant de $F$ le long du segment reliant deux points de $K$.
:::

:::esempio{titolo="Une contraction de ℝ²"}
Soit $F(x, y) = \left( \dfrac{1}{3}\cos y, \ \dfrac{1}{2}\sin x + 1 \right)$ sur $\mathbb{R}^2$. La matrice jacobienne est
$$
J_F(x, y) =
\begin{pmatrix}
0 & -\dfrac{1}{3}\sin y \\[8pt]
\dfrac{1}{2}\cos x & 0
\end{pmatrix} ,
$$
et les montants de ligne sont $\dfrac{1}{3}|\sin y| \leq \dfrac{1}{3}$ et $\dfrac{1}{2}|\cos x| \leq \dfrac{1}{2}$. $F$ est donc une contraction de $(\mathbb{R}^2, d_\infty)$ avec $L = \dfrac{1}{2}$, et le système $x = \dfrac{1}{3}\cos y$, $y = \dfrac{1}{2}\sin x + 1$ a **Une seule solution**.
:::

::::teorema{#contrazione-delle-iterate titolo="Corollaire pour les itérées"}
Soit $(X, d)$ un espace métrique complet et $T : X \to X$ une fonction telle que, pour un entier $m \geq 1$, l’itérée $T^m = T \circ \dots \circ T$ ($m$ fois) soit une contraction. $T$ a alors un point fixe $x^*$, et il est unique ; de plus, les itérations $x_{n+1} = T(x_n)$ convergent à $x^*$ pour chaque $x_0 \in X$. Le corollaire s’applique aux fonctions qui ne sont pas des contractions et deviennent des contractions après quelques compositions, comme les opérateurs des équations intégrales de Volterra.

:::dimostrazione
Par le théorème de la conversion, $T^m$ a un point fixe unique $x^*$. Comme $T^m \circ T = T \circ T^m$,
$$
T^m(T(x^*)) = T(T^m(x^*)) = T(x^*) ,
$$
$T(x^*)$ est donc un point fixe de $T^m$. Par unicité, $T(x^*) = x^*$. Si $y^*$ est un point fixe de $T$, l’application de $T$ $m$ fois donne $T^m(y^*) = y^*$, donc $y^*$ est un point fixe de $T^m$ et $y^* = x^*$. Pour la convergence, laissez $r \in \{0, 1, \dots, m - 1\}$. Les termes $x_{km + r}$, avec $k = 0, 1, 2, \dots$, sont les itérations de la contraction $T^m$ à partir de $x_r$, donc ils convergent vers $x^*$ comme $k \to +\infty$. La suite $(x_n)$ est l’union de ces sous-suites $m$, toutes convergent vers $x^*$, donc $x_n \to x^*$.
:::
::::

:::esempio{titolo="Le cosinus sur ℝ"}
La fonction $T(x) = \cos x$ sur $\mathbb{R}$ n’est pas une contraction. En effet $T'\!\left(\dfrac{\pi}{2}\right) = -1$, donc le rapport $\dfrac{|T(x) - T(y)|}{|x - y|}$ prend des valeurs arbitrairement proches de $1$. L’itéré $T^2(x) = \cos(\cos x)$ a une dérivée $\sin(\cos x)\,\sin x$. Puisque $\cos x \in [-1, 1]$ et que le sinus est croissant sur $[-1, 1]$, on a $|\sin(\cos x)| \leq \sin 1$, donc $|(T^2)'(x)| \leq \sin 1 \approx 0.84$. Par **critère dérivée** $T^2$ est une contraction de $\mathbb{R}$, et par le corollaire l’équation $x = \cos x$ a **Une seule solution** parmi les nombres réels, $x^* \approx 0.7391$.
:::

## Applications aux équations scalaires et aux systèmes linéaires

:::esempio{titolo="Approximations successives pour une équation algébrique"}
L’équation $x^3 + 4x - 1 = 0$ est réécrite sous la forme $x = f(x)$ avec $f(x) = \dfrac{1 - x^3}{4}$. Sur le segment $I = \left[0, \dfrac{1}{2}\right]$, la fonction $f$ est décroissante, donc $f(I) = \left[\dfrac{7}{32}, \dfrac{1}{4}\right] \subseteq I$. La dérivée est $f'(x) = -\dfrac{3x^2}{4}$ et sur $I$, nous avons $|f'(x)| \leq \dfrac{3}{16}$. Par le **critère dérivée** $f$ est une contraction de $I$ avec $L = \dfrac{3}{16}$, de sorte que l’équation n’a qu’une seule solution $x^*$ dans $I$. À partir de $x_0 = 0$ on obtient
$$
x_1 = 0.25, \qquad x_2 \approx 0.24609, \qquad x_3 \approx 0.24627 .
$$
L’estimation a posteriori donne
$$
|x_3 - x^*| \leq \frac{L}{1 - L}\,|x_3 - x_2| \approx \frac{3}{13} \cdot 0.00018 \approx 0.00004 .
$$
La forme $x = f(x)$ d’une équation n’est pas unique. La même équation, écrite comme $x = 1 - x^3 - 3x$, conduit à une fonction avec $|f'(x)| = 3x^2 + 3 \geq 3$, qui n’est pas une contraction sur aucun intervalle.
:::

::::teorema{#sistemi-lineari titolo="Systèmes linéaires sous forme de point fixe"}
Soit $A = (a_{ij})$ une matrice $n \times n$ et $b \in \mathbb{R}^n$. Si
$$
L = \|A\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} |a_{ij}| < 1 ,
$$
$T(x) = Ax + b$ est alors une contraction de $(\mathbb{R}^n, d_\infty)$ avec $L$ constant. Par conséquent, le système linéaire $x = Ax + b$ a une seule et unique solution, la limite des itérations de $T$ à partir d’un vecteur initial arbitraire. Le critère garantit la solvabilité du système sans calculer les déterminants.

:::dimostrazione
Soit $x, y \in \mathbb{R}^n$. Le $i$-ème composant de $T(x) - T(y) = A(x - y)$ est $\displaystyle\sum_{j=1}^{n} a_{ij}(x_j - y_j)$. Comme $|x_j - y_j| \leq d_\infty(x, y)$ pour chaque $j$,
$$
\left| \sum_{j=1}^{n} a_{ij}(x_j - y_j) \right|
\leq \left( \sum_{j=1}^{n} |a_{ij}| \right) d_\infty(x, y)
\leq L \, d_\infty(x, y) .
$$
Le fait de prendre le maximum sur $i$ obtient $d_\infty(T(x), T(y)) \leq L \, d_\infty(x, y)$. L’espace $(\mathbb{R}^n, d_\infty)$ est complet, donc le **théorème du point fixe** donne la conclusion.
:::
::::

:::esempio{titolo="Un système linéaire 2 × 2"}
Dans le système
$$
\begin{cases}
x = \dfrac{1}{2}\,y + 1 \\[8pt]
y = \dfrac{1}{4}\,x + 1
\end{cases}
$$
les sommes de ligne des coefficients sont $\dfrac{1}{2}$ et $\dfrac{1}{4}$, donc $L = \dfrac{1}{2}$. À partir de $P_0 = (0, 0)$ les itéréats sont
$$
P_1 = (1, 1), \qquad P_2 = \left( \frac{3}{2}, \frac{5}{4} \right), \qquad P_3 = \left( \frac{13}{8}, \frac{11}{8} \right) .
$$
La solution exacte, calculée par substitution, est $P^* = \left( \dfrac{12}{7}, \dfrac{10}{7} \right)$. Comme $d_\infty(P_1, P_0) = 1$, l’estimation a priori donne $d_\infty(P_3, P^*) \leq \dfrac{1}{4}$ ; l’erreur réelle est $\dfrac{12}{7} - \dfrac{13}{8} = \dfrac{5}{56}$.
:::

## Applications aux équations intégrales

Dans une équation intégrale, l’inconnu est une fonction $y$ qui apparaît sous le signe intégral. L’espace dans lequel on travaille est $C([a, b])$ avec la distance de sup, qui est complète.

::::teorema{#equazione-di-fredholm titolo="Équation intégrale de Fredholm"}
Soit $g \in C([a, b])$, $K$ une fonction continue sur les carrés $[a, b] \times [a, b]$, $M = \max |K|$ et $\lambda \in \mathbb{R}$. Si
$$
|\lambda| \, M \, (b - a) < 1 ,
$$
l’**équation de Fredholm**
$$
y(x) = g(x) + \lambda \int_a^b K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
a une seule et unique solution $y \in C([a, b])$. C’est la limite uniforme des itérations $y_{n+1} = T(y_n)$, où $T(y)$ est le côté droit de l’équation, à partir d’un $y_0 \in C([a, b])$ arbitraire.

:::dimostrazione
Pour $y \in C([a, b])$ laissez $T(y)$ être la fonction définie par le côté droit ; les solutions continues de l’équation sont les points fixes de $T$. La fonction $T(y)$ est continue. En effet, $K$ est uniformément continu sur le carré par le théorème Heine–Cantor. $\varepsilon > 0$ existe donc $\delta > 0$ de telle sorte que $|K(x, t) - K(x', t)| < \varepsilon$ pour $|x - x'| < \delta$ et pour chaque $t$, et ensuite
$$
\left| \int_a^b \bigl[ K(x, t) - K(x', t) \bigr]\, y(t)\,dt \right| \leq \varepsilon \, (b - a)\, \|y\|_\infty .
$$
Puisque $g$ est aussi continu, $T(y)$ est continu et $T$ maps $C([a, b])$ en soi. Pour $y, z \in C([a, b])$ et pour chaque $x \in [a, b]$,
$$
|T(y)(x) - T(z)(x)|
\leq |\lambda| \int_a^b |K(x, t)|\,|y(t) - z(t)|\,dt
\leq |\lambda| \, M \, (b - a)\, d_\infty(y, z) .
$$
Le maximum de $x$ obtenu est $d_\infty(T(y), T(z)) \leq L\, d_\infty(y, z)$ avec $L = |\lambda| \, M \, (b - a) < 1$. Puisque $(C([a, b]), d_\infty)$ est complet, le **théorème du point fixe** donne la conclusion, et la convergence en ce qui concerne $d_\infty$ est une convergence uniforme.
:::
::::

:::esempio{titolo="Une équation de Fredholm et les premières itérées"}
Dans l’équation
$$
y(x) = x + \frac{1}{2}\int_0^1 x\,t\,y(t)\,dt, \qquad x \in [0, 1] ,
$$
Nous avons $K(x, t) = x t$, $M = 1$, $\lambda = \dfrac{1}{2}$ et $b - a = 1$, donc $L = \dfrac{1}{2}$ et la solution existe et est unique. À partir de $y_0 = 0$ on obtient
$$
y_1(x) = x, \qquad
y_2(x) = x + \frac{x}{2}\int_0^1 t^2\,dt = \frac{7}{6}\,x, \qquad
y_3(x) = \frac{43}{36}\,x .
$$
Pour la solution exacte on définit $c = \displaystyle\int_0^1 t\,y(t)\,dt$, qui est un nombre. L’équation devient $y(x) = \left(1 + \dfrac{c}{2}\right) x$ et la substitution dans la définition de $c$ donne $c = \dfrac{1}{3}\left(1 + \dfrac{c}{2}\right)$, donc $c = \dfrac{2}{5}$ et $y(x) = \dfrac{6}{5}\,x$. Les coefficients $1$, $\dfrac{7}{6} \approx 1.167$, $\dfrac{43}{36} \approx 1.194$ de l’itération approchent $\dfrac{6}{5} = 1.2$.
:::

::::teorema{#equazione-di-volterra titolo="Équation intégrale de Volterra"}
Soit $g \in C([a, b])$, $K$ une fonction continue sur les carrés $[a, b] \times [a, b]$, $M = \max|K|$ et $\lambda \in \mathbb{R}$. L’**équation de Volterra**
$$
y(x) = g(x) + \lambda \int_a^x K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
possède une seule et même solution $y \in C([a, b])$ pour *chaque* valeur de $\lambda$, la limite uniforme des itérations. Par rapport à l’équation de Fredholm, la limite supérieure d’intégration est la variable $x$, et aucune condition sur $\lambda$, $M$ et $b - a$ n’est requise.

:::dimostrazione
Soit $T(y)$ la fonction définie par le côté droit. La continuité se démontre comme dans le cas de Fredholm. La différence $T(y)(x) - T(y)(x')$ comporte en outre l’intégrale entre $x'$ et $x$, majorée par $|\lambda| \, M \, \|y\|_\infty \, |x - x'|$. En général, $T$ n’est pas une contraction, et on prouve que l’un de ses itérations est. Pour $y, z \in C([a, b])$, $x \in [a, b]$ et $m \geq 1$, nous avons
$$
|T^m(y)(x) - T^m(z)(x)| \leq \frac{(|\lambda| M)^m \, (x - a)^m}{m!}\; d_\infty(y, z) .
$$
L’inégalité se prouve par l’induction sur $m$. Pour $m = 1$,
$$
|T(y)(x) - T(z)(x)| \leq |\lambda| \int_a^x M \, |y(t) - z(t)|\,dt \leq |\lambda| M \,(x - a)\, d_\infty(y, z) .
$$
Si l’inégalité tient pour $m$, alors
$$
\begin{aligned}
|T^{m+1}(y)(x) - T^{m+1}(z)(x)|
&\leq |\lambda| M \int_a^x |T^m(y)(t) - T^m(z)(t)|\,dt \\[4pt]
&\leq |\lambda| M \int_a^x \frac{(|\lambda| M)^m (t - a)^m}{m!}\,dt \; d_\infty(y, z) \\[4pt]
&= \frac{(|\lambda| M)^{m+1} (x - a)^{m+1}}{(m+1)!}\; d_\infty(y, z) .
\end{aligned}
$$
Prise du maximum sur $x \in [a, b]$,
$$
d_\infty(T^m(y), T^m(z)) \leq \frac{\bigl[ |\lambda| M (b - a) \bigr]^m}{m!}\; d_\infty(y, z) .
$$
Puisque $\dfrac{c^m}{m!} \to 0$ pour chaque $c \geq 0$, il existe $m$ pour lequel le coefficient est inférieur à $1$, et pour ce $m$, l’itérée $T^m$ est une contraction. Le **corollaire pour les itérations** donne la conclusion.
:::
::::

:::esempio{titolo="Une équation de Volterra et la fonction exponentielle"}
Dans l’équation
$$
y(x) = 1 + \int_0^x y(t)\,dt, \qquad x \in [0, b] ,
$$
les itérations $y_{n+1}(x) = 1 + \displaystyle\int_0^x y_n(t)\,dt$ à partir de $y_0 = 1$ sont
$$
y_1(x) = 1 + x, \qquad
y_2(x) = 1 + x + \frac{x^2}{2}, \qquad
y_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} ,
$$
c’est-à-dire les sommes partielles de la série exponentielle. Ils convergent uniformément sur $[0, b]$ à $y(x) = e^x$, qui est la solution, puisque $1 + \displaystyle\int_0^x e^t\,dt = e^x$. La différenciation de l’équation donne $y' = y$ et le choix $x = 0$ donne $y(0) = 1$, donc l’équation intégrale est équivalente au problème de Cauchy $y' = y$, $y(0) = 1$.
:::

:::osservazione
Le problème de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ est équivalent à l’équation intégrale $y(x) = y_0 + \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$, qui a la structure d’une équation Volterra avec une dépendance à $y$ qui est en général non linéaire. Dans le chapitre sur l’existence du cauchy et théorème unique, le théorème de la contraction mapping, appliqué à l’opérateur défini par la droite sur une boule fermée de $C([x_0 - \delta, x_0 + \delta])$, donne l’existence locale et unicité de la solution.
:::
