---
titolo: "Théorème de Cauchy-Lipschitz et dépendance continue des solutions"
sommario: "Formulation intégrale du problème de Cauchy et preuve de l’existence et de l’unicité locales par le théorème du point fixe. Itérations de Picard, entonnoir de Peano, solution maximale, existence globale, lemme de Grönwall et dépendance continue par rapport aux données."
---

## Problème de Cauchy et formulation intégrale

:::definizione{#problema-di-cauchy-e-soluzione titolo="Problème de Cauchy et solution"}
Soit $A \subseteq \mathbb{R}^2$, soit $f : A \to \mathbb{R}$ une fonction continue et laissez $(x_0, y_0) \in A$. Une **solution** du problème du Cauchy
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
est une fonction $y : I \to \mathbb{R}$, différenciable sur un intervalle $I$ qui contient $x_0$, de telle sorte que $y(x_0) = y_0$ et de telle sorte que $(x, y(x)) \in A$ et $y'(x) = f(x, y(x))$ pour chaque $x \in I$. L’intervalle $I$ fait partie de la solution. Le chapitre sur les équations différentielles fournit les méthodes de calcul des solutions de certaines classes d’équations. Ce chapitre établit, sans résoudre l’équation, s’il existe une solution, s’il est unique, sur quel intervalle elle est définie et comment elle change lorsque les données changent. Par exemple, le problème $y' = y^2$, $y(0) = 1$ a la solution $y(x) = \dfrac{1}{1 - x}$ sur l’intervalle $(-\infty, 1)$. La fonction $f(x, y) = y^2$ est définie sur l’ensemble du plan, alors que la solution n’est pas définie sur l’ensemble de $\mathbb{R}$.
:::

:::definizione{#sistemi-e-ordine-n titolo="Systèmes du premier ordre et équations d’ordre n"}
Un **système de premier ordre** sous forme vectorielle est un problème
$$
\begin{cases}
Y' = F(x, Y) \\[4pt]
Y(x_0) = Y_0
\end{cases}
$$
dans lequel l’inconnu est la fonction à valeur vectorielle $Y(x) = (y_1(x), \dots, y_n(x))$ et $F : A \to \mathbb{R}^n$ est continue sur $A \subseteq \mathbb{R} \times \mathbb{R}^n$. Une équation de l’ordre $n$ sous forme normale, $y^{(n)} = g\bigl(x, y, y', \dots, y^{(n-1)}\bigr)$, avec les conditions initiales $y(x_0) = c_0$, $y'(x_0) = c_1$, $\dots$, $y^{(n-1)}(x_0) = c_{n-1}$, se réduit à un système de premier ordre avec les inconnues $y_1 = y$, $y_2 = y'$, $\dots$, $y_n = y^{(n-1)}$ :
$$
\begin{cases}
y_1' = y_2 \\[2pt]
\ \ \vdots \\[2pt]
y_{n-1}' = y_n \\[4pt]
y_n' = g(x, y_1, \dots, y_n)
\end{cases}
\qquad
Y(x_0) = (c_0, c_1, \dots, c_{n-1}) .
$$
La fonction $y$ résout l’équation de l’ordre $n$ *si et seulement si* $Y = \bigl(y, y', \dots, y^{(n-1)}\bigr)$ résout le système. Par conséquent, les théorèmes sur les systèmes de premier ordre tiennent pour des équations de chaque ordre. Pour l’équation $y'' = -\sin y$ du pendule avec $y(0) = c_0$ et $y'(0) = c_1$, le système est $y_1' = y_2$, $y_2' = -\sin y_1$, c’est-à-dire $F(x, y_1, y_2) = (y_2, -\sin y_1)$ et $Y_0 = (c_0, c_1)$.
:::

::::teorema{#lemma-di-volterra titolo="Lemme de Volterra et formulation intégrale"}
Soit $f : A \to \mathbb{R}$ continu, que $I$ soit un intervalle qui contient $x_0$ et que $y : I \to \mathbb{R}$ soit une fonction avec $(x, y(x)) \in A$ pour chaque $x \in I$. Les deux énoncés suivants sont équivalents.

- La fonction $y$ est différentiable sur $I$ et résout le problème Cauchy $y' = f(x, y)$, $y(x_0) = y_0$.
- La fonction $y$ est continue sur $I$ et satisfait l’**Équation intégrale de Volterra**
$$
y(x) = y_0 + \int_{x_0}^{x} f(t, y(t))\,dt \qquad \text{pour tout } x \in I .
$$

L’équation intégrale contient la condition initiale et ne nécessite que la continuité de $y$. Les solutions du problème de Cauchy sont donc les points fixes de l’opérateur qui associe à une fonction continue $u$ la fonction $y_0 + \displaystyle\int_{x_0}^{x} f(t, u(t))\,dt$, et cette lecture permet d’appliquer le théorème de la conversion. Par exemple, le problème $y' = y$, $y(0) = 1$ est équivalent à $y(x) = 1 + \displaystyle\int_0^x y(t)\,dt$, et la fonction $e^x$ satisfait l’équation parce que $1 + \displaystyle\int_0^x e^t\,dt = 1 + (e^x - 1) = e^x$.

:::dimostrazione
Soit $y$ une solution du problème du Cauchy. La fonction $y$ est différentiable, donc continue, et la fonction $t \mapsto f(t, y(t))$ est continue sur $I$ car c’est une composition de fonctions continues. Comme $y'(t) = f(t, y(t))$, la dérivée $y'$ est continu, et par la formule fondamentale du calcul intégral
$$
y(x) - y(x_0) = \int_{x_0}^{x} y'(t)\,dt = \int_{x_0}^{x} f(t, y(t))\,dt .
$$
Comme $y(x_0) = y_0$, nous obtenons l’équation intégrale. Inversement, laissez $y$ être continu sur $I$ et une solution de l’équation intégrale. La fonction $t \mapsto f(t, y(t))$ est continue sur $I$, donc par le théorème fondamental du calcul la fonction intégrale $x \mapsto \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$ est différentiable et sa dérivée à $x$ égale $f(x, y(x))$. $y$ est donc différentiable et $y'(x) = f(x, y(x))$ pour chaque $x \in I$. Pour $x = x_0$ l’intégrale est zéro, donc $y(x_0) = y_0$.
:::
::::

:::osservazione
La lemme est valable pour les systèmes ayant la même preuve. La fonction $Y$ à valeur vectorielle résout $Y' = F(x, Y)$, $Y(x_0) = Y_0$ si et seulement si elle est continue et $Y(x) = Y_0 + \displaystyle\int_{x_0}^{x} F(t, Y(t))\,dt$, où l’intégrale est calculée composante par composante.
:::

## Fonctions lipschitziennes par rapport à y

:::definizione{#lipschitz-rispetto-a-y titolo="Fonction lipschitzienne par rapport à y"}
Une fonction $f : A \to \mathbb{R}$, avec $A \subseteq \mathbb{R}^2$, est **Lipschitz continu par rapport à $y$** sur $A$, uniformément par rapport à $x$, s’il existe une constante $L \geq 0$ telle que
$$
|f(x, y_1) - f(x, y_2)| \leq L\,|y_1 - y_2| \qquad \text{pour tout } (x, y_1),\ (x, y_2) \in A .
$$
Le nombre $L$ est une **Constante de Lipschitz**. Si $A$ est ouvert, $f$ est **localement Lipschitz continu par rapport à $y$** sur $A$ si chaque point de $A$ est le centre d’un rectangle fermé contenu dans $A$ sur lequel $f$ est Lipschitz continu par rapport à $y$, avec une constante qui peut dépendre du rectangle. La condition compare les valeurs de $f$ à deux points avec la même abscisse. Les quotients de différence par rapport à $y$ sont donc limités par $L$, avec la même constante pour toutes les valeurs de $x$. Par exemple, $f(x, y) = x^2 + 3y$ est continu Lipschitz par rapport à $y$ sur $\mathbb{R}^2$ avec $L = 3$, parce que $|f(x, y_1) - f(x, y_2)| = 3\,|y_1 - y_2|$.
:::

::::teorema{#criterio-derivata-parziale titolo="Critère de la dérivée partielle bornée"}
Soit $f$ une fonction définie sur le rectangle $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$. Si la dérivée partielle $\dfrac{\partial f}{\partial y}$ existe à chaque point de $R$ et satisfait $\left|\dfrac{\partial f}{\partial y}(x, y)\right| \leq L$ sur $R$, alors $f$ est **Lipschitz continu par rapport à $y$** sur $R$ avec $L$ constant. En particulier, si $f$ et $\dfrac{\partial f}{\partial y}$ sont continus sur un ensemble ouvert $A$, alors $f$ est localement continu Lipschitz par rapport à $y$ sur $A$. En effet, sur chaque rectangle fermé contenu dans $A$, la fonction continue $\left|\dfrac{\partial f}{\partial y}\right|$ a un maximum par le théorème de Weierstrass, et ce maximum est une constante de Lipschitz. Dans les exercices, l’hypothèse est vérifiée avec ce critère, en calculant $\dfrac{\partial f}{\partial y}$ et en limitant sa valeur absolue d’en haut.

:::dimostrazione
Soient $(x, y_1)$ et $(x, y_2)$ soient deux points de $R$ avec $y_1 < y_2$. La fonction d’une variable $\varphi(y) = f(x, y)$ est différentiable sur l’intervalle $[y_1, y_2]$, avec $\varphi'(y) = \dfrac{\partial f}{\partial y}(x, y)$. Par le **théorème des accroissements finis** il existe $\xi \in (y_1, y_2)$ de telle sorte que
$$
f(x, y_2) - f(x, y_1) = \frac{\partial f}{\partial y}(x, \xi)\,(y_2 - y_1) .
$$
Comme $(x, \xi) \in R$, la valeur absolue de la dérivée est au plus $L$, donc $|f(x, y_2) - f(x, y_1)| \leq L\,|y_2 - y_1|$.
:::
::::

:::esempio{titolo="Fonction lipschitzienne sur un rectangle mais pas sur une bande"}
Soit $f(x, y) = x^2 + y^2$. Sur le rectangle $[-1, 1] \times [-1, 1]$, nous avons $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, donc $f$ est Lipschitz continu par rapport à $y$ avec $L = 2$. Sur la bande $[-1, 1] \times \mathbb{R}$ le quotient
$$
\frac{|f(x, y) - f(x, 0)|}{|y - 0|} = |y|
$$
est non consolidé, donc aucune constante $L$ ne satisfait à la définition. La fonction est localement Lipschitz continue par rapport à $y$ sur $\mathbb{R}^2$, mais elle n’est pas globale.
:::

:::esempio{titolo="Une fonction lipschitzienne non dérivable"}
La fonction $f(x, y) = |y|$ satisfait $\bigl|\,|y_1| - |y_2|\,\bigr| \leq |y_1 - y_2|$ par l’inégalité de triangle, donc elle est continue par rapport à $y$ sur $\mathbb{R}^2$ avec $L = 1$, même si elle n’est pas différenciable par rapport à $y$ aux points avec $y = 0$. Le critère dérivée partielle est une condition *suffisante*, pas nécessaire.
:::

:::attenzione
Une fonction continue n’est pas nécessaire pour Lipschitz continu. Pour $f(x, y) = \sqrt{|y|}$ et $y > 0$, le taux d’accroissement entre les points $(x, y)$ et $(x, 0)$ est égal à
$$
\frac{\sqrt{y} - 0}{y - 0} = \frac{1}{\sqrt{y}} \xrightarrow[y \to 0^+]{} +\infty ,
$$
donc $f$ **n’est pas Lipschitz continu** par rapport à $y$ sur tout rectangle qui contient des points avec $y = 0$. Il en va de même pour $f(x, y) = y^{\frac{2}{3}}$, pour lequel le quotient est égal à $y^{-\frac{1}{3}}$. Sur un rectangle contenu dans le demi-plan $y \geq c$, avec $c > 0$, les deux fonctions sont continues Lipschitz. Pour le premier, en effet, $\left|\dfrac{\partial f}{\partial y}\right| = \dfrac{1}{2\sqrt{y}} \leq \dfrac{1}{2\sqrt{c}}$.

::grafico{f="sqrt(abs(x));abs(x)" legenda="f = \sqrt{|y|};f = |y|" nomi="y,f" xmin=-2 xmax=2 ymin=-0.4 ymax=2 uguale=1 titolo="$\sqrt{|y|}$, en couleur, admet une tangente verticale en $y = 0$. Ses taux d’accroissement ne sont donc pas bornés. La courbe de $|y|$, en pointillés, présente un point anguleux, mais ses taux d’accroissement restent compris entre $-1$ et $1$"}
:::

## Théorème d’existence et d’unicité locales

:::richiamo{titolo="Théorème du point fixe de Banach"}
Soit $(X, d)$ un espace métrique complet et soit $T : X \to X$ une fonction telle que $d(T(x), T(y)) \leq L\,d(x, y)$ pour chaque $x, y \in X$, avec $L \in [0, 1)$. $T$ a alors un point fixe unique $x^* \in X$, et pour chaque $x_0 \in X$, les itérations $x_{n+1} = T(x_n)$ convergent vers $x^*$.
:::

:::richiamo{titolo="Complétude de l’espace des fonctions continues"}
L’espace $C([\alpha, \beta])$ des fonctions continues sur $[\alpha, \beta]$, avec la distance de sup $d_\infty(u, v) = \|u - v\|_\infty = \displaystyle\max_{[\alpha, \beta]} |u - v|$, est un espace métrique complet. Un sous-ensemble fermé d’un espace métrique complet, avec la même distance, est complet.
:::

::::teorema{#cauchy-lipschitz titolo="Théorème de Cauchy-Lipschitz et existence et unicité locales"}
Soit $f$ une fonction continue sur le rectangle $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$ et Lipschitz continu par rapport à $y$ sur $R$ avec $L$ constant. Soit $M = \displaystyle\max_R |f|$ et soit $\delta > 0$ un nombre tel que
$$
\begin{cases}
\delta \leq a \\[4pt]
M\delta \leq b \\[4pt]
L\delta < 1
\end{cases}
$$
Ensuite, le problème de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ a **une seule et unique solution** défini sur l’intervalle $I_\delta = [x_0 - \delta, x_0 + \delta]$. Si $M > 0$, les deux premières conditions sont équivalentes à $\delta \leq \min\left\{a, \dfrac{b}{M}\right\}$. La première condition maintient $x$ à la base du rectangle. La seconde garde le graphique à l’intérieur du rectangle, car une solution a la pente $|y'| \leq M$ et donc sur $I_\delta$ elle s’éloigne de $y_0$ par au plus $M\delta$. Le troisième fait de l’opérateur intégral une contraction. Le théorème, également appelé théorème Picard-Lindelöf, assure que le problème a un sens avant tout calcul et fournit un intervalle explicite sur lequel la solution existe.

:::dimostrazione
Le problème est écrit comme une équation de point fixe pour un opérateur intégral, auquel le **théorème du point fixe** est appliqué.

*Première étape, l’espace.* Laissez $X$ être l’ensemble des fonctions $u \in C(I_\delta)$ de telle sorte que $|u(x) - y_0| \leq b$ pour chaque $x \in I_\delta$, avec la distance $d_\infty$. Le ensemble $X$ contient la fonction constante $y_0$. Si une suite $(u_n)$ d’éléments de $X$ converge uniformément à $u$, alors pour chaque $x$ nous passons à la limite dans l’inégalité $|u_n(x) - y_0| \leq b$ et obtenons $|u(x) - y_0| \leq b$. $X$ est donc fermé en $C(I_\delta)$, et donc complet. Comme $\delta \leq a$, le graphique de chaque $u \in X$ est contenu dans $R$.

*Deuxième étape, l’opérateur.* Pour $u \in X$, nous définissons
$$
(Tu)(x) = y_0 + \int_{x_0}^{x} f(t, u(t))\,dt , \qquad x \in I_\delta .
$$
La fonction $t \mapsto f(t, u(t))$ est continue sur $I_\delta$, donc $Tu$ est continue. De plus, puisque $|f| \leq M$ sur $R$ et $M\delta \leq b$,
$$
|(Tu)(x) - y_0| \leq \left| \int_{x_0}^{x} |f(t, u(t))|\,dt \right| \leq M\,|x - x_0| \leq M\delta \leq b .
$$
Donc $Tu \in X$, c’est-à-dire $T$ mapper $X$ en soi.

*Troisième étape, la contraction.* Laisser $u, v \in X$ et $x \in I_\delta$. Puisque $f$ est en continu à Lipschitz par rapport à $y$ sur $R$,
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq \left| \int_{x_0}^{x} |f(t, u(t)) - f(t, v(t))|\,dt \right| \\[4pt]
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,|x - x_0|\,\|u - v\|_\infty \leq L\delta\,\|u - v\|_\infty .
\end{aligned}
$$
En prenant le maximum sur $x \in I_\delta$ nous obtenons $d_\infty(Tu, Tv) \leq L\delta\,d_\infty(u, v)$. Comme $L\delta < 1$, l’opérateur $T$ est une contraction avec la constante $L\delta$, où $L$ est la constante Lipschitz de $f$.

*Quatrième étape, la conclusion.* Par le théorème de la contraction, $T$ a un point fixe unique $y \in X$. Une fonction définie sur $I_\delta$ avec son graphique en $R$ appartient à $X$ si et seulement si elle est continue. Par **Le nom de Volterra**, une tella fonction est une solution du problème Cauchy si et seulement si c’est un point fixe de $T$ dans $X$. Par conséquent, le point fixe $y$ est une solution, et c’est le seul.
:::
::::

::::teorema{#intervallo-di-esistenza titolo="L’intervalle d’existence ne dépend pas de la constante de Lipschitz"}
Selon les hypothèses du théorème de Cauchy-Lipschitz, la conclusion est valable pour chaque $\delta > 0$ qui ne satisfait qu’aux conditions $\delta \leq a$ et $M\delta \leq b$. En particulier, si $M > 0$, la solution existe et est unique sur l’intervalle $I_\delta$ avec
$$
\delta = \min\left\{a, \frac{b}{M}\right\} .
$$
La condition $L\delta < 1$ sert seulement à obtenir une contraction par rapport à la distance de sup. La preuve l’élimine en mesurant les fonctions avec une distance pondérée.

:::dimostrazione
Si $L = 0$ la condition $L\delta < 1$ est satisfaite, et la conclusion est le théorème précédent. Soit $L > 0$. Sur le même ensemble $X$, nous considérons la distance pondérée
$$
d_*(u, v) = \max_{x \in I_\delta} \, e^{-2L|x - x_0|}\,|u(x) - v(x)| .
$$
Les propriétés d’une distance suivent celles de la valeur absolue, car le poids est positif. Comme $e^{-2L\delta} \leq e^{-2L|x - x_0|} \leq 1$ sur $I_\delta$, nous avons
$$
e^{-2L\delta}\,d_\infty(u, v) \leq d_*(u, v) \leq d_\infty(u, v) .
$$
Une suite de cauchy par rapport à $d_*$ est donc une suite de cauchy par rapport à $d_\infty$, donc elle converge en $(X, d_\infty)$ vers une fonction $u \in X$, et par la seconde inégalité elle converge aussi vers $u$ par rapport à $d_*$. Par conséquent, $(X, d_*)$ est complet. Les deux premières étapes de la preuve précédente n’utilisent pas la condition $L\delta < 1$, donc $T$ mapper $X$ en soi. Soit $u, v \in X$. Selon la définition de $d_*$, il s’ensuit que $|u(t) - v(t)| \leq e^{2L|t - x_0|}\,d_*(u, v)$, et donc
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,d_*(u, v) \left| \int_{x_0}^{x} e^{2L|t - x_0|}\,dt \right| \\[4pt]
&= L\,d_*(u, v)\,\frac{e^{2L|x - x_0|} - 1}{2L}
\leq \frac{1}{2}\,e^{2L|x - x_0|}\,d_*(u, v) .
\end{aligned}
$$
Multiplier par $e^{-2L|x - x_0|}$ et prendre le maximum sur $I_\delta$ nous obtenons $d_*(Tu, Tv) \leq \dfrac{1}{2}\,d_*(u, v)$. $T$ est donc une contraction avec $\dfrac{1}{2}$ constant dans l’espace complet $(X, d_*)$, et la quatrième étape de la preuve précédente donne la conclusion.
:::
::::

:::esempio{titolo="Calcul de l’intervalle d’existence"}
Pour le problème $y' = x^2 + y^2$, $y(0) = 0$ nous choisissons le rectangle $R = [-1, 1] \times [-1, 1]$, c’est-à-dire $a = b = 1$. Le maximum de $|f|$ est atteint aux sommets et égale $M = 2$ ; en outre $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, donc $L = 2$. Les conditions $\delta \leq 1$ et $2\delta \leq 1$ donnent $\delta = \min\left\{1, \dfrac{1}{2}\right\} = \dfrac{1}{2}$, et donc la solution **existe et est unique** sur $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$. Avec $\delta = \dfrac{1}{2}$, nous avons $L\delta = 1$, donc le théorème de Cauchy-Lipschitz s’applique à chaque $\delta < \dfrac{1}{2}$, alors que la valeur $\delta = \dfrac{1}{2}$ est couverte par le théorème sur l’intervalle d’existence. Avec un rectangle de demi-hauteur $b$ et $a = 1$, nous avons $M = 1 + b^2$ et $\dfrac{b}{M} = \dfrac{b}{1 + b^2} \leq \dfrac{1}{2}$, avec égalité pour $b = 1$. Par conséquent, avec $a = 1$, aucune autre demi-hauteur ne donne un intervalle plus large. Un rectangle avec une base différente peut donner une plus grande valeur de $\delta$.

::grafico{f="(abs(x)<=1)?(x^3/3+x^7/63):NaN;2*x;-2*x" legenda="y = y₂(x), deuxième itérée de Picard;y = 2x;y = -2x" area="2*abs(x);-2*abs(x);-0.5;0.5" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" segmenti="0.5,-1,0.5,1;-0.5,-1,-0.5,1" etichette="0.58,0.84,x = δ;-0.98,0.84,x = −δ;1.1,1.12,R" xmin=-1.7 xmax=1.7 ymin=-1.45 ymax=1.45 uguale=1 titolo="Le rectangle $R$ avec $a = b = 1$ et les droites de pente $\pm M = \pm 2$. La courbe de la solution reste dans la région colorée, qui sort de $R$ en $|x| = \dfrac{b}{M} = \dfrac{1}{2}$"}
:::

:::osservazione
Le théorème est habituellement utilisé sous deux formes. Si $f$ est continu et local Lipschitz continu par rapport à $y$ sur un ensemble ouvert $A$, en particulier si $f$ et $\dfrac{\partial f}{\partial y}$ sont continus sur $A$, alors pour chaque $(x_0, y_0) \in A$ il existe $\delta > 0$ de sorte que le problème Cauchy a une et une seule solution sur $I_\delta$. En effet, le théorème s’applique sur un rectangle centré sur $(x_0, y_0)$ contenu dans $A$. C’est l’énoncé utilisé dans le chapitre sur les équations différentielles. Pour les systèmes $Y' = F(x, Y)$ la même proposition et la même preuve tiennent, avec la norme euclidienne de $\mathbb{R}^n$ à la place de la valeur absolue et avec l’hypothèse $\|F(x, Y_1) - F(x, Y_2)\| \leq L\,\|Y_1 - Y_2\|$, qui est satisfaite localement lorsque les dérivées partielles de $F$ par rapport à $y_1, \dots, y_n$ sont continus. Pour le pendule, $F(x, y_1, y_2) = (y_2, -\sin y_1)$ satisfait à l’hypothèse de $L = 1$, car $|\sin y_1 - \sin z_1| \leq |y_1 - z_1|$ ; d’où l’équation $y'' = -\sin y$ a une solution unique pour chaque choix de $y(0)$ et $y'(0)$.
:::

## Itérées de Picard

:::definizione{#iterate-di-picard titolo="Itérées de Picard"}
Le **Itérées de Picard** du problème $y' = f(x, y)$, $y(x_0) = y_0$ sont les fonctions définies récursivement par
$$
y_0(x) = y_0 , \qquad
y_{n+1}(x) = y_0 + \int_{x_0}^{x} f(t, y_n(t))\,dt .
$$
La première est la fonction constante égale à la valeur initiale, et chacune des fonctions suivantes est $y_{n+1} = T(y_n)$, où $T$ est l’opérateur dans la preuve du théorème de Cauchy-Lipschitz. Par la contraction mapping theorem, sous les hypothèses du théorème les itérations convergent à la solution à la distance de $X$, c’est-à-dire **uniformément** sur $I_\delta$. Les itérations donnent une procédure constructive, car chaque étape ne nécessite que le calcul d’une intégrale, même si l’équation ne peut pas être résolue sous forme fermée.
:::

:::esempio{titolo="Reconstitution de la fonction exponentielle par itérations"}
Pour le problème $y' = y$, $y(0) = 1$ nous avons $f(t, y) = y$ et
$$
\begin{aligned}
y_0(x) &= 1 \\[4pt]
y_1(x) &= 1 + \int_0^x 1\,dt = 1 + x \\[4pt]
y_2(x) &= 1 + \int_0^x (1 + t)\,dt = 1 + x + \frac{x^2}{2} \\[4pt]
y_3(x) &= 1 + \int_0^x \left(1 + t + \frac{t^2}{2}\right) dt = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}
\end{aligned}
$$
Par récurrence $y_n(x) = \displaystyle\sum_{k=0}^{n} \frac{x^k}{k!}$, le polynôme Taylor de l’ordre $n$ de $e^x$. Les itérations convergent donc vers la solution $y(x) = e^x$.

::grafico{f="exp(x);1+x;1+x+x^2/2" legenda="y = e^x;y = y_1(x);y = y_2(x)" xmin=-2 xmax=2 ymin=-1 ymax=6 punti="0,1,pieno" titolo="La solution $e^x$ en couleur et les itérées $y_1(x) = 1 + x$ en pointillés et $y_2(x) = 1 + x + \dfrac{x^2}{2}$ en rouge. Au voisinage de $x_0 = 0$, les itérées se confondent presque avec la solution"}
:::

:::esempio{titolo="Itérations pour une équation sans solution explicite sous forme fermée"}
Pour le problème $y' = x^2 + y^2$, $y(0) = 0$ nous avons $y_0(x) = 0$ et
$$
\begin{aligned}
y_1(x) &= \int_0^x t^2\,dt = \frac{x^3}{3} \\[4pt]
y_2(x) &= \int_0^x \left(t^2 + \frac{t^6}{9}\right) dt = \frac{x^3}{3} + \frac{x^7}{63} \\[4pt]
y_3(x) &= \int_0^x \left[t^2 + \left(\frac{t^3}{3} + \frac{t^7}{63}\right)^{2}\right] dt
= \frac{x^3}{3} + \frac{x^7}{63} + \frac{2x^{11}}{2079} + \frac{x^{15}}{59535}
\end{aligned}
$$
La solution ne peut pas être exprimée en termes de fonctions élémentaires, mais les itérations l’approximent sur l’intervalle $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$ garanti par le théorème. En $x = \dfrac{1}{2}$ nous trouvons $y_1 \approx 0.041667$, $y_2 \approx 0.041791$ et $y_3 \approx 0.041791$. A partir du second itérer vers l’avant la valeur arrondie à la sixième décimale ne change plus.
:::

## Théorème de Peano et entonnoir de Peano

:::teorema{#teorema-di-peano titolo="Théorème de Peano"}
Soit $f$ une fonction continue sur le rectangle $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$, avec $M = \displaystyle\max_R |f| > 0$, et laissez $\delta = \min\left\{a, \dfrac{b}{M}\right\}$. Ensuite, le problème de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ a **au moins une solution** défini sur $I_\delta$. La continuité de $f$ seule garantit donc l’existence, mais pas l’unicité. La preuve exige un théorème de compacité dans l’espace des fonctions continues, le théorème Ascoli-Arzelà, et il n’est pas effectué ici.
:::

::::teorema{#pennello-di-peano titolo="Entonnoir de Peano"}
Les solutions définies sur $\mathbb{R}$ du problème de Cauchy $y' = 2\sqrt{|y|}$, $y(0) = 0$ sont exactement les fonctions
$$
y_{\alpha, \beta}(x) =
\begin{cases}
-(x - \alpha)^2 & \text{si } x < \alpha \\[4pt]
0 & \text{si } \alpha \leq x \leq \beta \\[4pt]
(x - \beta)^2 & \text{si } x > \beta
\end{cases}
\qquad \text{avec } -\infty \leq \alpha \leq 0 \leq \beta \leq +\infty ,
$$
où la première branche est absente si $\alpha = -\infty$ et la troisième est absente si $\beta = +\infty$. La fonction $f(x, y) = 2\sqrt{|y|}$ est continue mais n’est pas continue par rapport à $y$ près de $y = 0$, et infiniment de nombreuses solutions passent par l’origine : la solution zéro ($\alpha = -\infty$, $\beta = +\infty$), la fonction $x|x|$ ($\alpha = \beta = 0$) et tous ceux qui restent zéro sur un intervalle $[\alpha, \beta]$ avant de quitter l’axe $x$. L’ensemble de leurs graphiques est le **Entonnoir de Peano**.

:::dimostrazione
Chaque $y_{\alpha, \beta}$ est une solution. Pour $x > \beta$, nous avons $y' = 2(x - \beta) = 2\sqrt{(x - \beta)^2} = 2\sqrt{|y|}$, parce que $x - \beta > 0$. Pour $x < \alpha$, nous avons $y' = -2(x - \alpha) = 2(\alpha - x) = 2\sqrt{(x - \alpha)^2} = 2\sqrt{|y|}$, parce que $\alpha - x > 0$. Sur $[\alpha, \beta]$, les deux membres sont zéro. Aux points $\alpha$ et $\beta$, les dérivées droit et gauche sont égaux à $0$, donc la fonction est différentiable et l’équation est satisfaite. Enfin $y_{\alpha, \beta}(0) = 0$, parce que $\alpha \leq 0 \leq \beta$.

Inversement, laissez $y$ être une solution sur $\mathbb{R}$. Puisque $y' = 2\sqrt{|y|} \geq 0$, la fonction $y$ est croissante au sens large. L’ensemble de points où $y$ s’annule contient $0$, est un intervalle par monotonicité et est fermé par continuité, donc c’est un intervalle $[\alpha, \beta]$ avec $-\infty \leq \alpha \leq 0 \leq \beta \leq +\infty$. Soit $\beta < +\infty$. Pour $x > \beta$, on a $y(x) > 0$, car $y$ est croissante au sens large et ne s’annule pas hors de $[\alpha, \beta]$. Donc
$$
\frac{d}{dx}\sqrt{y(x)} = \frac{y'(x)}{2\sqrt{y(x)}} = 1 ,
$$
et donc $\sqrt{y(x)} = x - c$ sur $(\beta, +\infty)$ pour une certaine constante $c$. Comme $x \to \beta^+$ le côté gauche tend vers $\sqrt{y(\beta)} = 0$, donc $c = \beta$ et $y(x) = (x - \beta)^2$. Soit $\alpha > -\infty$. Pour $x < \alpha$, nous avons $y(x) < 0$ et
$$
\frac{d}{dx}\sqrt{-y(x)} = \frac{-y'(x)}{2\sqrt{-y(x)}} = -1 ,
$$
donc $\sqrt{-y(x)} = c - x$ sur $(-\infty, \alpha)$. Comme $x \to \alpha^-$ nous obtenons $c = \alpha$, c’est-à-dire $y(x) = -(x - \alpha)^2$. Donc $y = y_{\alpha, \beta}$.
:::
::::

:::esempio{titolo="Trois solutions dans l’entonnoir"}
Les choix $(\alpha, \beta) = (0, 0)$, $(-1, 1)$ et $\left(-\dfrac{1}{2}, 2\right)$ donnent trois solutions différentes du même problème de Cauchy. Tous passent par l’origine avec une pente nulle.

::grafico{f="x*abs(x);max(x-1,0)^2-max(-1-x,0)^2;max(x-2,0)^2-max(-0.5-x,0)^2" legenda="\alpha = \beta = 0;\alpha = -1,\ \beta = 1;\alpha = -\tfrac{1}{2},\ \beta = 2" punti="0,0,pieno" xmin=-3 xmax=4 ymin=-4.5 ymax=4.5 titolo="Entonnoir de Peano pour $y' = 2\sqrt{|y|}$, $y(0) = 0$. Chaque solution coïncide avec l’axe $x$ sur l’intervalle $[\alpha, \beta]$ puis s’en écarte en suivant un arc de parabole"}
:::

## Conséquences de l’unicité

::::teorema{#soluzioni-non-si-incontrano titolo="Deux solutions distinctes ne se rencontrent pas"}
Soit $f$ continu et local Lipschitz continu par rapport à $y$ sur un ensemble ouvert $A$, et que $y$ et $z$ soient deux solutions de l’équation $y' = f(x, y)$ définie sur le même intervalle $I$. Si $y(x_1) = z(x_1)$ à un point $x_1 \in I$, alors $y(x) = z(x)$ pour **chaque** $x \in I$. Les graphiques de deux solutions différentes n’ont pas de points communs. Le théorème est l’outil d’analyse qualitative, car le graphique de chaque solution connue sépare le domaine en régions que les autres solutions ne quittent pas.

:::dimostrazione
Supposons par contradiction qu’il existe $x_2 \in I$ avec $y(x_2) \neq z(x_2)$ ; nous traitons l’affaire $x_2 > x_1$, l’autre étant analogue. Soit $s$ la borne supérieure des points $x \in [x_1, x_2]$ de telle sorte que $y = z$ sur $[x_1, x]$. Les deux fonctions coïncident avec $[x_1, s)$, donc par continuité $y(s) = z(s)$ ; nous indiquons cette valeur par $y_s$. Comme $y(x_2) \neq z(x_2)$, nous avons $s < x_2$. Le point $(s, y_s)$ appartient à $A$, donc c’est le centre d’un rectangle $R \subseteq A$, avec les demi-faces $a$ et $b$, sur lequel $f$ est Lipschitz continu par rapport à $y$ avec une constante $L$. Par la continuité de l’$y$ et de l’$z$ à l’$s$, il existe l’$\delta > 0$ de sorte que l’$\delta \leq a$, l’$s + \delta \leq x_2$, l’$L\delta < 1$ et
$$
|y(x) - y_s| \leq b , \qquad |z(x) - y_s| \leq b \qquad \text{pour tout } x \in [s, s + \delta] .
$$
Sur cet intervalle, les graphiques de $y$ et de $z$ sont contenus dans $R$. Par **Le nom de Volterra** avec le point initial $s$, pour chaque $x \in [s, s + \delta]$ que nous avons
$$
|y(x) - z(x)| = \left| \int_s^x \bigl[f(t, y(t)) - f(t, z(t))\bigr]\,dt \right| \leq L \int_s^x |y(t) - z(t)|\,dt \leq L\delta\,m ,
$$
où $m$ est le maximum de $|y - z|$ sur $[s, s + \delta]$. En prenant le maximum du côté gauche, nous obtenons $m \leq L\delta\,m$, c’est-à-dire $(1 - L\delta)\,m \leq 0$. Comme $L\delta < 1$, il s’ensuit que $m = 0$. Ainsi, $y = z$ sur $[x_1, s + \delta]$, ce qui contredit la définition de $s$.
:::
::::

:::proposizione{#soluzioni-costanti-barriere titolo="Solutions constantes comme barrières"}
Si $f(x, c) = 0$ pour chaque $x$, la fonction constante $y(x) = c$ est une solution de l’équation $y' = f(x, y)$. Selon les hypothèses du théorème précédent, une solution $y$ avec $y(x_0) > c$ satisfait $y(x) > c$ sur l’ensemble de son intervalle de définition. En effet, si $y(x_1) \leq c$ à un point $x_1$, par le théorème de Bolzano il y aurait un point où $y$ égal $c$, et alors $y$ coïnciderait avec la solution constante, contre l’hypothèse $y(x_0) > c$. Il en va de même pour les inégalités opposées. Pour l’équation logistique $y' = y(1 - y)$ les solutions constantes sont $y = 0$ et $y = 1$. Une solution avec $y(0) \in (0, 1)$ satisfait donc $0 < y(x) < 1$ pour chaque $x$, et donc $y' = y(1 - y) > 0$. La solution est donc **croissante**, et cette information est obtenue sans résoudre l’équation.

::grafico{f="1/(1+3*exp(-x));1/(1+exp(-x)/3);1/(1+19*exp(-x))" legenda="y(0) = \tfrac{1}{4};y(0) = \tfrac{3}{4};y(0) = \tfrac{1}{20}" asintoti="y=1" xmin=-5 xmax=7 ymin=-0.3 ymax=1.4 titolo="Trois solutions de $y' = y(1 - y)$ de valeur initiale dans $(0, 1)$. Elles sont croissantes et restent dans la bande comprise entre les solutions constantes $y = 0$ et $y = 1$ (en pointillés)"}
:::

:::attenzione
Sans unicité, les solutions constantes ne sont pas des obstacles. Pour l’équation $y' = 2\sqrt{|y|}$, la fonction nulle est une solution constante, mais la solution $y = x|x|$ la rencontre à l’origine et passe des valeurs négatives aux valeurs positives. Avant d’utiliser une solution constante comme barrière, on vérifie que $f$ est localement Lipschitz continu par rapport à $y$.
:::

## Prolongement et solution maximale

:::definizione{#soluzione-massimale titolo="Prolongement, solution maximale et intervalle maximal"}
Soient $y : I \to \mathbb{R}$ et $\tilde{y} : J \to \mathbb{R}$ deux solutions du même problème de Cauchy. La solution $\tilde{y}$ est une **extension** de $y$ si $I$ est strictement contenu dans $J$ et $\tilde{y} = y$ sur $I$. Une solution est **maximal** si elle n’a pas d’extensions, et son intervalle de définition est l’**Intervalle maximal** d’existence. Le théorème local fournit une solution sur un petit intervalle ; la solution maximale est celle définie sur l’intervalle le plus large possible. Pour le problème $y' = y^2$, $y(0) = 1$ la fonction $\dfrac{1}{1 - x}$ limitée à $\left(-\dfrac{1}{2}, \dfrac{1}{2}\right)$ est une solution, et la même formule sur $(-\infty, 1)$ est une extension de celle-ci. Ce dernier est maximal, car il tend vers $+\infty$ comme $x \to 1^-$ et ne peut donc pas être étendu en continu au point $x = 1$.
:::

::::teorema{#esistenza-soluzione-massimale titolo="Existence et unicité de la solution maximale"}
Soit $f$ une fonction continue et local Lipschitz continu par rapport à $y$ sur un ensemble ouvert $A$. Pour chaque $(x_0, y_0) \in A$ le problème de Cauchy a **une solution maximale unique**. Son intervalle de définition est ouvert, et il est indiqué par $(x_-, x_+)$. Toute autre solution du même problème est une restriction de la solution maximale. Dans les exercices, la solution maximale est celle obtenue de la solution générale en prenant le plus grand intervalle contenant $x_0$ sur lequel la formule définit une fonction différentiable avec son graphique en $A$.

:::dimostrazione
Nous considérons toutes les solutions du problème ; au moins une existe par le théorème de Cauchy-Lipschitz. Deux d’entre eux, définis sur $J$ et sur $K$, sont des solutions sur l’intervalle $J \cap K$ et ont la même valeur à $x_0$, donc ils coïncident sur $J \cap K$ parce que **deux solutions distinctes ne se rencontrent pas**. Soit $I_{\max}$ l’union de tous les intervalles de définition, qui est un intervalle parce qu’ils contiennent tous $x_0$. Nous définissons $y(x)$ comme la valeur commune à $x$ des solutions définies à $x$. Soit $[c, d] \subseteq I_{\max}$ un intervalle qui contient $x_0$. La fonction $y$ coïncide avec une solution sur $[c, x_0]$ et avec une autre sur $[x_0, d]$, elle est donc continue sur $[c, d]$ et satisfait à l’équation intégrale de Volterra à chaque point de $[c, d]$. Par lemme $y$ de Volterra est une solution sur $[c, d]$, donc sur $I_{\max}$. Chaque solution est une restriction de $y$ par construction, donc $y$ est maximum et est la seule solution maximale.

Il reste à prouver que $I_{\max}$ est ouvert. Supposons par contradiction que le bon paramètre $x_+$ appartient à $I_{\max}$. Le point $(x_+, y(x_+))$ appartient à $A$, donc par le théorème de Cauchy-Lipschitz il existe une solution $z$ de l’équation, définie sur $[x_+ - \delta, x_+ + \delta]$, avec $z(x_+) = y(x_+)$. En réduisant $\delta$ nous pouvons supposer $x_+ - \delta \in I_{\max}$. Les solutions $y$ et $z$ coïncident avec $x_+$, donc elles coïncident avec $[x_+ - \delta, x_+]$. La fonction égale à $y$ sur $I_{\max}$ et à $z$ sur $(x_+, x_+ + \delta]$ est ensuite différenciable et résout l’équation, c’est-à-dire, c’est une extension de $y$, qui contredit la maximalité. Le même argument est valable pour le paramètre gauche.
:::
::::

::::teorema{#comportamento-agli-estremi titolo="Comportement aux extrémités de l’intervalle maximal"}
Soit $f$ une fonction continue et localement Lipschitz continu par rapport à $y$ sur la bande $S = (c, d) \times \mathbb{R}$, avec $-\infty \leq c < d \leq +\infty$, et soit $y$ une solution maximale, définie sur $(x_-, x_+)$. Si $x_+ < d$, alors $y$ **n’est pas limité** sur $[x_0, x_+)$. Si $x_- > c$, alors $y$ n’est pas limité sur $(x_-, x_0]$. Sous forme contra positive, le théorème indique qu’une solution qui reste limitée est définie sur l’intervalle $(c, d)$.

:::dimostrazione
Supposons par contradiction que $x_+ < d$ et que $|y(x)| \leq K$ pour chaque $x \in [x_0, x_+)$. Le rectangle $Q = [x_0, x_+] \times [-K, K]$ est contenu dans $S$, et laisse $M_Q$ être le maximum de $|f|$ sur $Q$. La fonction $h(x) = y(x) + M_Q\,x$ a pour dérivée $h'(x) = f(x, y(x)) + M_Q \geq 0$ sur $[x_0, x_+)$. Elle est donc croissante au sens large et elle est bornée. $h$ a donc une limite finie comme $x \to x_+^-$, et la même limite pour $y(x) = h(x) - M_Q\,x$ ; laissez $\ell$ être la limite de $y$. Nous étendons $y$ en réglant $y(x_+) = \ell$. La fonction étendue est continue sur $(x_-, x_+]$ et pour $x < x_+$, elle satisfait à l’équation intégrale de Volterra. Comme $x \to x_+^-$ aux deux membres de l’équation ont une limite, parce que la fonction $t \mapsto f(t, y(t))$ est continue sur $[x_0, x_+]$ ; d’où l’équation intégrale tient aussi à $x_+$. Par **Le nom de Volterra** la fonction étendue est une solution sur $(x_-, x_+]$, c’est-à-dire une extension de $y$, qui contredit la maximalité. Le cas du critère $x_-$ est analogue.
:::
::::

:::osservazione
Si le domaine de $f$ n’est pas une bande, la solution maximale peut rester limitée même lorsque son intervalle est limité. Dans ce cas, le graphique approche de la limite du domaine. Pour le problème $y' = -\dfrac{x}{y}$, $y(0) = 1$, avec $f$ défini sur le demi-plan $y > 0$, la solution maximale est $y(x) = \sqrt{1 - x^2}$ sur $(-1, 1)$, et comme $x \to \pm 1$, il tend vers $0$, c’est-à-dire à la limite du demi-plan. En général, le graphique d’une solution maximale laisse à partir d’un certain rang chaque ensemble fermé et borné contenu dans le ensemble ouvert $A$.
:::

## Lemme de Grönwall

::::teorema{#lemma-di-gronwall titolo="Lemme de Grönwall"}
Soit $I$ un intervalle, $x_0 \in I$, $u : I \to \mathbb{R}$ une fonction continue avec $u \geq 0$, et $C \geq 0$, $L \geq 0$ deux constantes. Si
$$
u(x) \leq C + L \left| \int_{x_0}^{x} u(t)\,dt \right| \qquad \text{pour tout } x \in I ,
$$
alors
$$
u(x) \leq C\,e^{L|x - x_0|} \qquad \text{pour tout } x \in I .
$$
En particulier, si $C = 0$ alors $u$ est identiquement zéro. La lemme transforme une inégalité dans laquelle $u$ apparaît des deux côtés en une borne supérieure explicite. Par exemple, à partir de $u(x) \leq 2 + 3\displaystyle\int_0^x u(t)\,dt$ pour $x \geq 0$, il s’ensuit que $u(x) \leq 2e^{3x}$ et la fonction $u(x) = 2e^{3x}$ satisfont à l’hypothèse du signe d’égalité, de sorte que la borne supérieure ne peut pas être améliorée.

:::dimostrazione
Soit $x \geq x_0$. La fonction
$$
v(x) = C + L \int_{x_0}^{x} u(t)\,dt
$$
est différentiable avec $v'(x) = L\,u(x)$. Par hypothèse $u \leq v$, donc $v' \leq L\,v$, et
$$
\frac{d}{dx}\Bigl[ e^{-L(x - x_0)}\,v(x) \Bigr] = e^{-L(x - x_0)}\,\bigl( v'(x) - L\,v(x) \bigr) \leq 0 .
$$
La fonction $e^{-L(x - x_0)}\,v(x)$ est donc faiblement décroissante, et sa valeur à $x$ est au plus sa valeur à $x_0$, qui est $v(x_0) = C$. Il s’ensuit que $u(x) \leq v(x) \leq C\,e^{L(x - x_0)}$. Maintenant, laissez $x \leq x_0$. La fonction $w(s) = u(x_0 - s)$, définie pour les valeurs $s \geq 0$ avec $x_0 - s \in I$, est continue et non négative. Avec la substitution $t = x_0 - \sigma$ nous avons
$$
\left| \int_{x_0}^{x_0 - s} u(t)\,dt \right| = \int_{x_0 - s}^{x_0} u(t)\,dt = \int_0^s w(\sigma)\,d\sigma ,
$$
donc $w(s) \leq C + L \displaystyle\int_0^s w(\sigma)\,d\sigma$. Par le cas déjà prouvé, avec le point initial $0$, nous obtenons $w(s) \leq C\,e^{Ls}$, c’est-à-dire $u(x) \leq C\,e^{L(x_0 - x)}$.
:::
::::

## Existence globale et explosion en temps fini

::::teorema{#esistenza-globale titolo="Théorème d’existence globale"}
Soit $f$ une fonction continue et local Lipschitz continu par rapport à $y$ sur la bande $S = (c, d) \times \mathbb{R}$. Si pour chaque intervalle $[c', d'] \subset (c, d)$ il existe deux constantes $K_1, K_2 \geq 0$ de telle sorte que
$$
|f(x, y)| \leq K_1 + K_2\,|y| \qquad \text{pour tout } x \in [c', d'] \text{ et chaque } y \in \mathbb{R} ,
$$
puis chaque solution maximale est définie sur l’intervalle **entier** $(c, d)$. L’hypothèse, appelée *au maximum croissance linéaire*, est satisfaite en particulier si $f$ est limité sur chaque bande $[c', d'] \times \mathbb{R}$, ou si $f$ est continu par rapport à $y$ sur chaque bande avec une constante $L$. Dans ce deuxième cas, en effet, $|f(x, y)| \leq |f(x, 0)| + L\,|y|$ et $|f(x, 0)|$ ont un maximum sur $[c', d']$. Par exemple, $f(x, y) = x \sin y$ satisfait $|f(x, y)| \leq |x|$, donc toutes les solutions de $y' = x \sin y$ sont définies sur $\mathbb{R}$.

:::dimostrazione
Supposons par contradiction que $x_+ < d$. Nous appliquons l’hypothèse à l’intervalle $[x_0, x_+]$. Par le lemme de Volterra, pour chaque $x \in [x_0, x_+)$
$$
|y(x)| \leq |y_0| + \int_{x_0}^{x} \bigl( K_1 + K_2\,|y(t)| \bigr)\,dt
\leq |y_0| + K_1 (x_+ - x_0) + K_2 \int_{x_0}^{x} |y(t)|\,dt .
$$
Par **Lemme de Grönwall**, appliqué à $u = |y|$ sur l’intervalle $[x_0, x_+)$ avec $C = |y_0| + K_1(x_+ - x_0)$ et $L = K_2$,
$$
|y(x)| \leq \bigl( |y_0| + K_1 (x_+ - x_0) \bigr)\,e^{K_2 (x_+ - x_0)} \qquad \text{pour tout } x \in [x_0, x_+) .
$$
$y$ est donc limité sur $[x_0, x_+)$, ce qui contredit le théorème sur le comportement aux points d’arrêt. Par conséquent, $x_+ = d$, et de la même manière $x_- = c$.
:::
::::

::::teorema{#caso-lineare titolo="équations linéaires : existence globale"}
Soient $a(x)$ et $b(x)$ soient continus sur l’intervalle $(c, d)$. Pour chaque $x_0 \in (c, d)$ et chaque $y_0 \in \mathbb{R}$, le problème de Cauchy $y' = a(x)\,y + b(x)$, $y(x_0) = y_0$ a **une solution maximale unique**, défini sur l’ensemble de $(c, d)$. L’intervalle d’existence peut donc être lu à partir des coefficients, avant tout calcul. La même proposition vaut pour les systèmes linéaires $Y' = A(x)\,Y + B(x)$ avec des coefficients continus sur $(c, d)$, et donc pour les équations linéaires de l’ordre $n$. Par exemple, dans le problème $y' = (\tan x)\,y + 1$, $y(0) = 0$ les coefficients sont continus sur $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, et la solution $y = \tan x$ est définie sur l’ensemble de cet intervalle.

:::dimostrazione
La fonction $f(x, y) = a(x)\,y + b(x)$ est continue sur la bande $(c, d) \times \mathbb{R}$. Sur chaque bande $[c', d'] \times \mathbb{R}$ avec $[c', d'] \subset (c, d)$ nous avons
$$
|f(x, y_1) - f(x, y_2)| = |a(x)|\,|y_1 - y_2| \leq L\,|y_1 - y_2| , \qquad L = \max_{[c', d']} |a| .
$$
$f$ est donc continu en ce qui concerne $y$ sur chaque bande de ce genre, et la conclusion découle du **Théorème de l’existence mondiale**.
:::
::::

:::definizione{#esplosione-in-tempo-finito titolo="Un coup de feu à la fin"}
Une solution maximale d’une équation définie sur une bande $(c, d) \times \mathbb{R}$ **souffle dans le temps fini** si $x_+ < d$ ou $x_- > c$. Par le théorème sur le comportement aux points de départ, dans ce cas la solution est non limitée près de ce point de départ. Le phénomène peut survenir lorsque $f$ croît plus que linéairement dans $y$. Pour le problème $y' = y^2$, $y(0) = y_0$ avec $y_0 > 0$, la solution est
$$
y(x) = \frac{y_0}{1 - y_0\,x} , \qquad x \in \left(-\infty, \frac{1}{y_0}\right) ,
$$
et il tend vers $+\infty$ comme $x \to \left(\dfrac{1}{y_0}\right)^{-}$. Le point de décharge $\dfrac{1}{y_0}$ dépend de la valeur initiale. Pour le problème $y' = 1 + y^2$, $y(0) = 0$ la solution est $y = \tan x$ sur l’intervalle $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$. Dans les deux cas, $f$ est lisse sur l’ensemble du plan, mais l’hypothèse d’une croissance linéaire au maximum n’est pas satisfaite.

::grafico{curve="t,1/(1-t),-3,0.92;t,tan(t),-1.47,1.47" legenda="y = \dfrac{1}{1 - x};y = \tan x" asintoti="x=1;x=1.5708;x=-1.5708" punti="0,1,pieno;0,0,pieno" xmin=-3 xmax=2.4 ymin=-6 ymax=8 titolo="La solution de $y' = y^2$, $y(0) = 1$ souffle à $x = 1$ ; la solution de $y' = 1 + y^2$, $y(0) = 0$ souffle à $x = \pm\dfrac{\pi}{2}$"}
:::

:::attenzione
Au maximum, la croissance linéaire est une condition *suffisante*, pas nécessaire. Pour l’équation $y' = -y^3$, la fonction $f$ se développe comme un cube, mais la solution avec $y(0) = 1$ est $y(x) = \dfrac{1}{\sqrt{1 + 2x}}$, définie sur $\left(-\dfrac{1}{2}, +\infty\right)$. À droite, la solution est limitée et ne fait pas exploser, alors qu’elle fait exploser à $x_- = -\dfrac{1}{2}$.
:::

## Dépendance continue par rapport aux données<span id="dépendance-continue-des-données"></span>

::::teorema{#dipendenza-dal-dato-iniziale titolo="Dépendance continue à l’égard de la valeur initiale"}
Soit $f$ une fonction continue sur $A$ et Lipschitz continu par rapport à $y$ sur $A$ avec $L$ constant. Soient $y$ et $z$ soient deux solutions de l’équation $y' = f(x, y)$ définie sur le même intervalle $I$, avec $y(x_0) = y_0$ et $z(x_0) = z_0$. Alors
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} \qquad \text{pour tout } x \in I .
$$
Une petite erreur dans la valeur initiale produit donc une petite erreur dans la solution sur chaque intervalle borné. Sur $[x_0 - h, x_0 + h]$, en effet, l’écart est au plus $e^{Lh}\,|y_0 - z_0|$. Le facteur exponentiel augmente avec la distance de $x_0$, donc la garantie s’aggrave lorsque l’on s’éloigne du point initial. Pour $y_0 = z_0$, nous récupérons l’unicité.

:::dimostrazione
Par le lemme de Volterra, pour chaque $x \in I$
$$
y(x) - z(x) = y_0 - z_0 + \int_{x_0}^{x} \bigl[ f(t, y(t)) - f(t, z(t)) \bigr]\,dt .
$$
Soit $u(x) = |y(x) - z(x)|$, qui est une fonction continue et non négative. Puisque $f$ est Lipschitz continu par rapport à $y$,
$$
u(x) \leq |y_0 - z_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
La conclusion découle de **Lemme de Grönwall** avec $C = |y_0 - z_0|$.
:::
::::

:::esempio{titolo="Deux valeurs initiales à proximité"}
Pour l’équation $y' = \sin y$, nous avons $\left|\dfrac{\partial f}{\partial y}\right| = |\cos y| \leq 1$, donc $L = 1$ sur l’ensemble du plan. Les solutions avec $y(0) = 1$ et $z(0) = \dfrac{6}{5}$ satisfont $|y(x) - z(x)| \leq \dfrac{1}{5}\,e^{x}$ pour $x \geq 0$. L’estimation est une borne supérieure pour l’écart. L’écart réel est plus faible, car les deux solutions sont croissantes et tendent toutes deux vers $\pi$. Ainsi, lorsque $x \to +\infty$, leur différence tend vers $0$.

::grafico{f="2*atan(tan(0.5)*exp(x));2*atan(tan(0.6)*exp(x))" legenda="y(0) = 1;z(0) = \tfrac{6}{5}" area="2*atan(tan(0.5)*exp(x))+0.2*exp(x);2*atan(tan(0.5)*exp(x))-0.2*exp(x);0;3" punti="0,1,pieno;0,1.2,pieno" xmin=-0.4 xmax=3 ymin=-1.3 ymax=5.3 titolo="Deux solutions de $y' = \sin y$ : la solution $z$ (en pointillés) reste dans la région colorée, formée par les points dont la distance de $y(x)$ est au plus $\dfrac{1}{5}\,e^{x}$"}
:::

::::teorema{#dipendenza-dal-secondo-membro titolo="Dépendance continue du côté droit"}
Soient $f$ et $g$ continue sur $A$, avec $f$ Lipschitz en continu par rapport à $y$ sur $A$ avec $L > 0$, et soit $\varepsilon \geq 0$ tel que $|f(x, y) - g(x, y)| \leq \varepsilon$ sur $A$. Soit $y$ une solution de $y' = f(x, y)$ avec $y(x_0) = y_0$ et $z$ une solution de $z' = g(x, z)$ avec $z(x_0) = z_0$, définie sur le même intervalle $I$. Alors
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} + \frac{\varepsilon}{L}\,\bigl( e^{L|x - x_0|} - 1 \bigr) \qquad \text{pour tout } x \in I .
$$
L’estimation contrôle l’effet d’une erreur dans l’équation. Si la droite est connue à l’intérieur de $\varepsilon$ et que la valeur initiale est la même, la solution est connue à l’intérieur du second terme. L’hypothèse de Lipschitz n’est requise que pour $f$.

:::dimostrazione
Soit $u(x) = |y(x) - z(x)|$. Pour chaque $t \in I$, ajouter et soustraire $f(t, z(t))$,
$$
|f(t, y(t)) - g(t, z(t))| \leq |f(t, y(t)) - f(t, z(t))| + |f(t, z(t)) - g(t, z(t))| \leq L\,u(t) + \varepsilon .
$$
Soustraire les équations intégrales de $y$ et de $z$ nous obtenons
$$
u(x) \leq |y_0 - z_0| + \varepsilon\,|x - x_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
Soit $w(x) = u(x) + \dfrac{\varepsilon}{L}$, qui est continu et non négatif. Comme $L \left| \displaystyle\int_{x_0}^{x} w(t)\,dt \right| = L \left| \displaystyle\int_{x_0}^{x} u(t)\,dt \right| + \varepsilon\,|x - x_0|$, l’inégalité précédente devient
$$
w(x) \leq \left( |y_0 - z_0| + \frac{\varepsilon}{L} \right) + L \left| \int_{x_0}^{x} w(t)\,dt \right| .
$$
Par **Lemme de Grönwall**, nous obtenons $w(x) \leq \left( |y_0 - z_0| + \dfrac{\varepsilon}{L} \right) e^{L|x - x_0|}$, et soustraire $\dfrac{\varepsilon}{L}$ donne la conclusion.
:::
::::

:::esempio{titolo="Une équation proche d’une équation solvable"}
Le problème $z' = z + \dfrac{1}{100}\cos(xz)$, $z(0) = 1$ ne peut pas être résolu sous forme fermée. Le côté droit $g(x, z)$ diffère de $f(x, y) = y$ par au plus $\varepsilon = \dfrac{1}{100}$, et $f$ est Lipschitz continu par rapport à $y$ avec $L = 1$. La solution de $y' = y$, $y(0) = 1$ est $e^x$, donc pour $0 \leq x \leq 1$
$$
|z(x) - e^x| \leq \frac{1}{100}\,(e^{x} - 1) \leq \frac{e - 1}{100} \approx 0.017 .
$$
La solution $z$ est définie sur l’ensemble de $\mathbb{R}$ par le théorème de l’existence globale, parce que $|g(x, z)| \leq \dfrac{1}{100} + |z|$.
:::
