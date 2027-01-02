---
titolo: "Équations différentielles et systèmes linéaires"
sommario: "Le problème de Cauchy et les méthodes de résolution des équations du premier ordre et des équations du second ordre à coefficients constants."
---

## Équations différentielles et problème de Cauchy

:::definizione{#equazione-differenziale titolo="équation différentielle, ordre, solution"}
Une **équation différentielle** est une équation dont l’inconnue est une *fonction* $y(x)$ et dans laquelle figurent une ou plusieurs dérivées de $y$. L’**ordre** de l’équation est l’ordre de dérivation le plus élevé qui apparaît dans l’équation. Ainsi, $y' = 2y$ est d’ordre $1$ et $y'' + y = 0$ est d’ordre $2$. Une **solution** (ou intégrale) sur un intervalle $I$ est une fonction $y : I \to \mathbb{R}$, différenciable sur $I$ autant de fois que l’ordre exige, qui, lorsqu’elle est substituée dans l’équation, la transforme en une identité pour chaque $x \in I$. Pour vérifier qu’une fonction est une solution, on calcule ses dérivées et on les substitue dans l’équation.
:::

:::esempio{titolo="Vérification d’une solution"}
$y = e^{3x}$ est une solution de $y' = 3y$ sur $\mathbb{R}$, puisque $y' = 3e^{3x} = 3y$. La fonction $y = C e^{3x}$ est également une solution pour *chaque* $C \in \mathbb{R}$ constant, car $y' = 3Ce^{3x} = 3y$.
:::

:::definizione{#integrale-generale titolo="Solution générale et solution particulière"}
La **solution générale** d’une équation différentielle est la famille de *toutes* ses solutions ; pour les équations de l’ordre $n$ traitées dans ce chapitre, elle dépend des constantes arbitraires de $n$. Une **solution particulière** est la solution unique obtenue en attribuant une valeur aux constantes. La solution générale de $y' = 3y$ est $y = Ce^{3x}$ avec $C \in \mathbb{R}$ ; pour $C = 1$, on obtient la solution particulière $y = e^{3x}$.
:::

:::definizione{#problema-di-cauchy titolo="Problème de Cauchy"}
Un **problème de Cauchy** pour une équation de premier ordre est le système
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
formé par l’équation et une **condition initiale**. Parmi l’infinité de solutions, la condition initiale sélectionne celle dont la courbe passe par le point $(x_0, y_0)$. On remplace les variables par $x_0$ et $y_0$ dans la solution générale et on détermine la constante.
:::

:::esempio{titolo="Résolution d’un problème de Cauchy"}
Pour le problème $y' = 3y$ avec $y(0) = 2$, la solution générale est $y = Ce^{3x}$. L’application de la condition initiale donne $y(0) = C = 2$, donc **solution** est $y = 2e^{3x}$.

::grafico{f="2*exp(3*x);exp(3*x);-exp(3*x)" punti="0,2,pieno" xmin=-2 xmax=1.2 ymin=-4 ymax=6 titolo="Trois solutions de $y' = 3y$. La courbe de $y = 2e^{3x}$ est en couleur, celle de $y = e^{3x}$ en pointillés et celle de $y = -e^{3x}$ en rouge. La condition $y(0) = 2$ sélectionne la solution dont la courbe passe par $(0, 2)$"}

:::

## Existence et unicité locales<span id="lexistence-et-lunicité-locales"></span>

:::teorema{#esistenza-unicita titolo="L’existence et l’unicité locales"}
Soit $f(x, y)$ une fonction définie sur un rectangle ouvert du plan contenant le point $(x_0, y_0)$. Si $f$ et la dérivée partielle $\dfrac{\partial f}{\partial y}$ sont continues sur le rectangle, le problème de Cauchy $y' = f(x, y)$ avec $y(x_0) = y_0$ admet **une *seule* et unique solution**, définie au voisinage de $x_0$. Le théorème garantit que le problème est bien posé avant tout calcul. L’adjectif *locaux* indique que la solution n’est garantie que près de $x_0$ : l’intervalle maximal sur lequel elle est définie peut être plus petit que celui sur lequel $f$ est défini, comme le montrent les exercices sur l’intervalle d’existence. La preuve exige des suites de fonctions et est reportée à des cours ultérieurs.
:::

:::attenzione
Sans la continuité de $\dfrac{\partial f}{\partial y}$, unicité **peut échouer**. Le problème de valeur initial $y' = 2\sqrt{|y|}$ avec $y(0) = 0$ a des solutions *au moins deux* sur $\mathbb{R}$ : la fonction nulle $y \equiv 0$ et la fonction $y = x\,|x|$, pour laquelle $y' = 2|x| = 2\sqrt{|y|}$. La fonction $f(x, y) = 2\sqrt{|y|}$ est continue, mais sa dérivée partielle par rapport à $y$ est non liée près de $y = 0$, donc l’hypothèse du théorème **n’est pas satisfait**.

::grafico{f="x*abs(x);0" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-2.5 ymax=2.5 titolo="Deux solutions du problème $y' = 2\sqrt{|y|}$, $y(0) = 0$. La courbe de $y = x|x|$, en couleur, et celle de $y = 0$, en pointillés, passent toutes deux par l’origine"}

:::

## Équations à variables séparables

:::definizione{#variabili-separabili titolo="Équation à variables séparables"}
Une équation de premier ordre est **séparable** si elle peut être écrite dans la forme
$$
y' = g(x)\, h(y)
$$
avec $g$ continu sur un intervalle et $h$ de la classe $C^1$. Le côté droit est le **produit** d’une fonction de $x$ *seul* et une fonction de $y$ seule : l’équation $y' = x y^2$ est séparable avec $g(x) = x$ et $h(y) = y^2$, alors que $y' = x + y$ ne l’est pas.
:::

::::teorema{#metodo-di-separazione titolo="Méthode de séparation des variables"}
Pour l’équation $y' = g(x)\,h(y)$, les faits suivants sont valables.

- Si $h(\bar{y}) = 0$, la fonction constante $y \equiv \bar{y}$ est une **solution**.
- Dans les régions où $h(y) \neq 0$, les solutions satisfont
$$
H(y(x)) = G(x) + C ,
$$
où $H$ est une primitive de $\dfrac{1}{h}$ et $G$ une primitive de $g$. On en déduit $y(x)$.

En pratique, on écrit $\dfrac{dy}{h(y)} = g(x)\,dx$ et on intègre chaque membre par rapport à sa propre variable. Il faut rechercher les **solutions constantes** *séparément*, car la division par $h(y)$ les exclut.

:::dimostrazione
La dérivée de la fonction constante $y \equiv \bar{y}$ est nulle. Comme $h(\bar{y}) = 0$, le second membre est également nul et l’équation est vérifiée. Maintenant, laissez $y$ être une solution avec $h(y(x)) \neq 0$ sur un intervalle. La division de l’équation par $h(y(x))$ donne
$$
\frac{y'(x)}{h(y(x))} = g(x) .
$$
D’après la règle de **dérivation d’une fonction composée**, le premier membre est la dérivée de $H(y(x))$, car $\dfrac{d}{dx} H(y(x)) = H'(y(x))\, y'(x) = \dfrac{y'(x)}{h(y(x))}$. Les fonctions $H(y(x))$ et $G(x)$ ont donc la même dérivée sur l’intervalle et **différent d’une constante**.
:::
::::

:::esempio{titolo="Séparation avec une solution constante"}
$y' = -2xy$. La fonction nulle $y \equiv 0$ est une **solution**. Pour $y \neq 0$, nous séparons :
$$
\int \frac{dy}{y} = \int (-2x)\, dx
\quad\implies\quad
\ln |y| = -x^2 + c
\quad\implies\quad
y = C e^{-x^2}
$$
avec $C = \pm e^{c} \neq 0$. La valeur $C = 0$ rend la solution zéro, donc la **solution générale** est $y = Ce^{-x^2}$ avec $C \in \mathbb{R}$.

::grafico{f="exp(-x*x)" xmin=-3 xmax=3 ymin=-0.3 ymax=1.3 titolo="La solution avec $C = 1$, c’est-à-dire $y = e^{-x^2}$"}

:::

:::osservazione
L’**intervalle d’existence** de la solution d’un problème de Cauchy est le plus grand intervalle contenant $x_0$ sur lequel la fonction obtenue est dérivable et vérifie l’équation. Il peut être limité même lorsque $f$ est défini sur l’ensemble du plan. Le problème $y' = 1 + y^2$ avec $y(0) = 0$ admet la solution $y = \tan x$, définie sur $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, l’intervalle contenant $0$ sur lequel la fonction tangente est dérivable. La solution tend vers l’infini en valeur absolue aux extrémités de cet intervalle.

::grafico{f="tan(x)+0*sqrt(2.4674-x*x)" asintoti="x=-1.5708;x=1.5708" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-5 ymax=5 titolo="La solution $y = \tan x$ du problème $y' = 1 + y^2$, $y(0) = 0$, est définie uniquement sur $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, même si l’équation a du sens sur l’ensemble du plan."}

:::

## Équations linéaires du premier ordre

:::definizione{#lineari-primo-ordine titolo="Équation linéaire du premier ordre"}
Une équation de premier ordre est **linéaire** si elle peut être écrite dans la forme
$$
y' + a(x)\, y = b(x)
$$
où $a$ et $b$ sont continues sur un intervalle $I$. Si $b \equiv 0$, l’équation est dite **homogène**. L’équation $y' + a(x)\,y = 0$ est l’**équation homogène associée**. La fonction inconnue et sa dérivée interviennent au *premier degré*. Ainsi, $y' + x y = e^x$ est linéaire et $y' = y^2$ ne l’est pas.
:::

::::teorema{#fattore-integrante titolo="Formule de résolution par facteur intégrant"}
Soit $A(x)$ une primitive de $a(x)$ sur $I$. La solution générale de l’équation $y' + a(x)\,y = b(x)$ est
$$
y(x) = e^{-A(x)} \left( C + \int b(x)\, e^{A(x)}\, dx \right), \qquad C \in \mathbb{R},
$$
où l’intégrale désigne une primitive de $b(x)\,e^{A(x)}$. *Toutes* les solutions sont définies sur l’ensemble de $I$. En pratique, on multiplie l’équation par le **facteur intégrant** $e^{A(x)}$. On reconnaît dans le premier membre la dérivée de $e^{A(x)} y$ et on intègre.

:::dimostrazione
Le facteur intégrant $e^{A(x)}$ ne s’annule jamais. En multipliant par ce facteur, on obtient donc une **équation équivalente**. Par la **règle du produit**,
$$
\left( e^{A(x)}\, y \right)' = e^{A(x)} y' + a(x)\, e^{A(x)} y = e^{A(x)} \bigl( y' + a(x)\, y \bigr),
$$
par conséquent, l’équation est équivalente à
$$
\left( e^{A(x)}\, y \right)' = e^{A(x)}\, b(x) .
$$
Deux primitives d’une même fonction sur un intervalle diffèrent d’une constante, d’où $e^{A(x)} y = \displaystyle\int b(x)\, e^{A(x)}\, dx + C$. On obtient la formule en divisant par $e^{A(x)}$. Toutes les étapes sont réversibles. La formule donne donc **tous et seulement** les solutions.
:::
::::

:::teorema{#struttura-primo-ordine titolo="Structure de la solution générale"}
La solution générale de $y' + a(x)\,y = b(x)$ est
$$
y = C e^{-A(x)} + y_p(x) ,
$$
où $Ce^{-A(x)}$ est la **solution générale de l’équation homogène associée** et $y_p$ est *n’importe lequel* **solution particulière** de l’équation avec second membre. Pour retrouver cette structure, il suffit de séparer dans la formule le terme contenant la constante $C$ de celui contenant la primitive. La même structure tient pour chaque équation linéaire, de n’importe quel ordre, et est reprise pour le second ordre.
:::

:::esempio
$y' + y = x$. Ici, $a(x) = 1$, donc $A(x) = x$ et le facteur intégrant vaut $e^{x}$ :
$$
\left( e^{x} y \right)' = x e^{x}
\quad\implies\quad
e^{x} y = (x - 1)e^{x} + C
\quad\implies\quad
y = x - 1 + Ce^{-x} ,
$$
où la primitive de $xe^{x}$ se calcule **par parties**. Le terme $Ce^{-x}$ est solution de l’équation homogène associée et le terme $x - 1$ est une **solution particulière** de l’équation avec second membre.

::grafico{f="x-1;x-1+3*exp(-x);x-1-3*exp(-x)" xmin=-1.5 xmax=6 ymin=-5 ymax=6 titolo="Solutions de $y' + y = x$. La solution particulière $y = x - 1$ est en couleur, celles avec $C = 3$ en pointillés et celle avec $C = -3$ en rouge. Lorsque $x \to +\infty$, le terme $Ce^{-x}$ tend vers $0$ et les courbes se rapprochent de la droite"}

:::

## Équations de Bernoulli

:::teorema{#bernoulli titolo="équation de Bernoulli"}
Une **équation de Bernoulli** a la forme
$$
y' + a(x)\, y = b(x)\, y^{\alpha}
$$
avec $a$, $b$ continu et $\alpha \in \mathbb{R}$, $\alpha \neq 0$, $\alpha \neq 1$ (pour $\alpha = 0$, l’équation est linéaire, pour $\alpha = 1$, elle est linéaire homogène). Si $\alpha > 0$, la fonction nulle $y \equiv 0$ est une **solution**. Dans les régions où $y \neq 0$ (avec $y > 0$ si $\alpha$ n’est pas un entier), la substitution
$$
z = y^{1 - \alpha}
$$
transforme l’équation en **équation linéaire**
$$
z' + (1 - \alpha)\, a(x)\, z = (1 - \alpha)\, b(x) .
$$
En effet, la division de l’équation originale par $y^{\alpha}$ donne $y^{-\alpha} y' + a(x)\, y^{1-\alpha} = b(x)$, et puisque $z' = (1 - \alpha)\, y^{-\alpha} y'$, la multiplication par $1 - \alpha$ produit l’équation linéaire écrite ci-dessus. On résout l’équation linéaire à l’aide du facteur intégrant puis on retrouve $y$ en revenant à la variable initiale.
:::

:::esempio
$y' - y = -y^2$, une équation de Bernoulli avec $\alpha = 2$. Les constantes $y \equiv 0$ et $y \equiv 1$ sont **solutions**. Pour $y \neq 0$, la substitution $z = y^{-1}$ donne $z' + z = 1$, une équation linéaire avec la solution générale $z = 1 + Ce^{-x}$, donc
$$
y = \frac{1}{1 + Ce^{-x}} .
$$
Pour $C = 0$ on récupère la **solution constante** $y \equiv 1$.

::grafico{f="1/(1+exp(-x));1;1/(1-0.5*exp(-x))+0*sqrt(x+0.6931)" xmin=-5 xmax=5 ymin=-0.5 ymax=3 titolo="Solutions de $y' - y = -y^2$. La courbe de $C = 1$ est en couleur et celle de $C = -\dfrac{1}{2}$ est en rouge. Lorsque $x \to +\infty$, toutes deux se rapprochent de la solution constante $y = 1$, tracée en pointillés, l’une par valeurs inférieures et l’autre par valeurs supérieures"}

:::

## Équations homogènes du second ordre à coefficients constants

:::definizione{#secondo-ordine-omogenea titolo="Équation du second ordre à coefficients constants"}
Une **équation linéaire de second ordre avec coefficients constants** a la forme
$$
y'' + a\, y' + b\, y = f(x)
$$
où $a, b \in \mathbb{R}$ et $f$ sont continues sur un intervalle $I$. Si $f \equiv 0$ l’équation est appelée **homogène** ; l’équation $y'' + a\, y' + b\, y = 0$ est l’équation homogène associée. Ces équations décrivent les systèmes oscillants de la physique, comme le ressort avec friction et le circuit électrique, dans lequel $f$ représente le terme de forçage externe.
:::

::::teorema{#equazione-caratteristica titolo="équation caractéristique"}
Avec l’équation homogène $y'' + a y' + b y = 0$ on associe l’**équation caractéristique**
$$
r^2 + a r + b = 0 ,
$$
obtenu en recherchant des solutions de la forme $y = e^{rx}$. En posant $\Delta = a^2 - 4b$, on obtient une solution générale qui dépend de la *nature des racines* :

- si $\Delta > 0$, les racines $r_1 \neq r_2$ sont réelles et distinctes et $y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$ ;
- si $\Delta = 0$, la racine $r$ est une vraie double racine et $y = (C_1 + C_2\, x)\, e^{r x}$ ;
- si $\Delta < 0$, les racines sont des conjugués complexes $\lambda \pm i\mu$ avec $\mu > 0$ et $y = e^{\lambda x} \bigl( C_1 \cos(\mu x) + C_2 \sin(\mu x) \bigr)$ ;

dans tous les cas, $C_1, C_2 \in \mathbb{R}$ sont des constantes arbitraires.

:::dimostrazione
Substituer $y = e^{rx}$ dans l’équation donne $(r^2 + ar + b)\, e^{rx} = 0$ et, puisque $e^{rx} > 0$, la fonction $e^{rx}$ est une solution *si et seulement si* $r$ est une **racine de l’équation caractéristique**. Pour $\Delta > 0$, cela fournit les deux solutions linéairement indépendantes $e^{r_1 x}$ et $e^{r_2 x}$. Pour $\Delta = 0$, la double racine est $r = -\dfrac{a}{2}$ et $x e^{rx}$ est aussi une solution : remplacer par $(r^2 + ar + b)\, x e^{rx} + (2r + a)\, e^{rx} = 0$, où $r^2 + ar + b = 0$ parce que $r$ est une racine et $2r + a = 0$ par le choix de $r$. Pour $\Delta < 0$, les racines sont $\lambda \pm i\mu$ et **Formule d’Euler**
$$
e^{(\lambda + i\mu)x} = e^{\lambda x} \bigl( \cos(\mu x) + i \sin(\mu x) \bigr) ;
$$
la partie réelle $e^{\lambda x}\cos(\mu x)$ et la partie imaginaire $e^{\lambda x}\sin(\mu x)$ sont des solutions réelles, parce que l’équation a des coefficients réels. Dans tous les cas, les combinaisons $C_1 y_1 + C_2 y_2$ sont des solutions par linéarité, et par le **théorème de structure de l’espace des solutions** il n’y en a *pas* d’autres.
:::
::::

:::teorema{#spazio-delle-soluzioni titolo="Structure de l’espace des solutions"}
Les solutions de l’équation homogène $y'' + ay' + by = 0$ forment un **espace vecteur de dimension** $2$. Si $y_1$ et $y_2$ sont deux solutions *linéairement indépendantes*, toute solution s’écrit de manière unique sous la forme $C_1 y_1 + C_2 y_2$. La solution générale de l’équation $y'' + ay' + by = f(x)$ non homogène est
$$
y = C_1 y_1 + C_2 y_2 + y_p ,
$$
où $y_p$ est une solution particulière de l’équation non homogène. La résolution comporte donc **deux étapes**. On détermine d’abord la solution générale de l’équation homogène à l’aide de l’équation caractéristique, puis une solution particulière par la méthode des coefficients indéterminés ou par la variation des constantes. La démonstration repose sur le théorème d’existence et d’unicité pour les équations du second ordre et sera abordée dans un cours ultérieur.
:::

:::esempio
$y'' - y = 0$ : l’équation caractéristique $r^2 - 1 = 0$ a des racines $\pm 1$, donc $y = C_1 e^{x} + C_2 e^{-x}$. $y'' + 4y = 0$ : l’équation caractéristique $r^2 + 4 = 0$ a des racines $\pm 2i$, donc $y = C_1 \cos(2x) + C_2 \sin(2x)$. $y'' + 2y' + 5y = 0$ : l’équation caractéristique $r^2 + 2r + 5 = 0$ a des racines $-1 \pm 2i$, donc $y = e^{-x} \bigl( C_1 \cos(2x) + C_2 \sin(2x) \bigr)$.

::grafico{f="exp(-x)*cos(2*x);exp(-x);-exp(-x)" xmin=-0.5 xmax=5 ymin=-1.2 ymax=1.2 titolo="Pour $y'' + 2y' + 5y = 0$, les racines sont $-1 \pm 2i$. La solution $y = e^{-x}\cos(2x)$ oscille entre $y = e^{-x}$ (en pointillés) et $y = -e^{-x}$ (en rouge), avec une amplitude qui tend vers $0$"}

:::

## Équations avec second membre et méthode des coefficients indéterminés

:::teorema{#somiglianza titolo="Méthode des coefficients indéterminés"}
Si le second membre $f(x)$ de $y'' + ay' + by = f(x)$ est de l’une des formes du tableau, l’équation admet une **solution particulière de la forme indiqué**. On détermine les coefficients de la fonction proposée *par substitution* dans l’équation, puis en identifiant les coefficients des termes correspondants.

| $f(x)$ | fonction d’essai $y_p$ |
| --- | --- |
| polynôme $p_n(x)$ de degré $n$ | polynôme $q_n(x)$ de degré $n$ |
| $A\, e^{\gamma x}$ | $a_0\, e^{\gamma x}$ |
| $A \cos(\omega x) + B \sin(\omega x)$ | $a_0 \cos(\omega x) + b_0 \sin(\omega x)$ |
| $p_n(x)\, e^{\gamma x}$ | $q_n(x)\, e^{\gamma x}$ |
| $e^{\gamma x} \bigl( A\cos(\omega x) + B\sin(\omega x) \bigr)$ | $e^{\gamma x} \bigl( a_0\cos(\omega x) + b_0\sin(\omega x) \bigr)$ |

**Règle de résonance**. À chaque ligne correspond un nombre, à savoir $0$ pour les polynômes, $\gamma$ pour l’exponentielle, $\pm i\omega$ pour le sinus et le cosinus et $\gamma \pm i\omega$ pour les produits. Si ce nombre est une racine de l’équation caractéristique, la fonction d’essai dans la table **doit être multiplié par** $x$ ; si c’est une racine *double*, par $x^2$. Si $f$ est une somme de termes de différentes lignes, on cherche une solution particulière pour chaque terme et on ajoute les résultats, par la **linéarité** de l’équation.
:::

:::esempio{titolo="Un cas avec résonance"}
$y'' + y = \cos x$. L’équation caractéristique $r^2 + 1 = 0$ a des racines $\pm i$, qui coïncident avec le nombre associé à $\cos x$, de sorte que la fonction d’essai $a_0 \cos x + b_0 \sin x$ **doit être multiplié par** $x$. La substitution de $y_p = x\,(a_0 \cos x + b_0 \sin x)$ donne $a_0 = 0$ et $b_0 = \dfrac{1}{2}$, donc $y_p = \dfrac{x \sin x}{2}$ et la **solution générale** est
$$
y = C_1 \cos x + C_2 \sin x + \frac{x \sin x}{2} .
$$

::grafico{f="x*sin(x)/2" xmin=-25 xmax=25 ymin=-13 ymax=13 titolo="$y = \dfrac{x \sin x}{2}$ : l’amplitude des oscillations augmente avec l’augmentation de $|x|$ (résonance)"}

:::

:::teorema{#variazione-delle-costanti titolo="Variation des constantes"}
Soient $y_1$ et $y_2$ deux solutions linéairement indépendantes de l’équation homogène associée. Posons
$$
W(x) = y_1(x)\, y_2'(x) - y_1'(x)\, y_2(x)
$$
être leur **Wronskien**, qui ne s’annule *jamais*. Une solution particulière de $y'' + ay' + by = f(x)$ est
$$
y_p(x) = -\,y_1(x) \int \frac{y_2(x)\, f(x)}{W(x)}\, dx \;+\; y_2(x) \int \frac{y_1(x)\, f(x)}{W(x)}\, dx .
$$
La méthode s’applique à *chaque* $f$ continu, y compris à ceux qui ne sont pas dans le tableau de la méthode des coefficients indéterminés, par exemple à $y'' + y = \dfrac{1}{\cos x}$. Le nom provient de la forme de la fonction d’essai $y_p = c_1(x)\, y_1 + c_2(x)\, y_2$, dans laquelle les constantes de la solution générale de l’équation homogène sont **remplacé par des fonctions** ; la formule est vérifiée par substitution directe dans l’équation.
:::

## Problème de Cauchy du second ordre et équations d’ordre n

:::teorema{#cauchy-secondo-ordine titolo="Problème de Cauchy du second ordre"}
Le problème
$$
\begin{cases}
y'' + a\, y' + b\, y = f(x) \\[4pt]
y(x_0) = y_0 \\[4pt]
y'(x_0) = v_0
\end{cases}
$$
$f$ continue sur $I$ et $x_0 \in I$, a **une seule et unique solution**, défini sur l’ensemble de $I$. La solution générale contient **deux constantes**, d’où les deux conditions initiales. Elles fixent en un même point les valeurs de la fonction et de sa dérivée, c’est-à-dire la position et la vitesse dans les modèles mécaniques. En pratique on écrit la solution générale, calcule sa dérivée, impose les deux conditions, et résout le système linéaire dans les constantes $C_1$ et $C_2$.
:::

:::esempio
Pour le problème $y'' + y = 0$ avec $y(0) = 0$ et $y'(0) = 1$, la solution générale est $y = C_1 \cos x + C_2 \sin x$. Dès la première condition $y(0) = C_1 = 0$ ; puisque $y' = C_2 \cos x$, puisque la seconde condition $y'(0) = C_2 = 1$. La **solution** est $y = \sin x$.

::grafico{f="sin(x);x;2*sin(x)" punti="0,0,pieno" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 titolo="La solution $y = \sin x$ (en couleur) part de $y(0) = 0$ avec une pente $y'(0) = 1$, celle de la droite en pointillés $y = x$. Pour $y'(0) = 2$, on obtient la solution $y = 2\sin x$ (en rouge)"}

:::

:::teorema{#ordine-n titolo="Équations linéaires d’ordre n à coefficients constants"}
Pour l’équation $y^{(n)} + a_{n-1}\, y^{(n-1)} + \cdots + a_1\, y' + a_0\, y = 0$, le *même régime* comme pour le second ordre est retenu. L’équation caractéristique est $r^n + a_{n-1} r^{n-1} + \cdots + a_1 r + a_0 = 0$ et les solutions forment un **espace vecteur de dimension** $n$. Chaque racine réelle $r$ de **multiplicité** $m$ fournit les solutions $e^{rx},\, x e^{rx},\, \dots,\, x^{m-1} e^{rx}$ ; chaque paire de racines complexes $\lambda \pm i\mu$ de multiplicité $m$ fournit $x^{k} e^{\lambda x} \cos(\mu x)$ et $x^{k} e^{\lambda x} \sin(\mu x)$ pour $k = 0, \dots, m-1$. La solution générale est la combinaison linéaire des solutions $n$ obtenues de cette manière : pour $y''' - y'' = 0$, l’équation caractéristique $r^3 - r^2 = 0$ a la double racine $0$ et la racine simple $1$, donc $y = C_1 + C_2\, x + C_3\, e^{x}$.
:::

## Systèmes linéaires d’équations différentielles

:::definizione{#sistema-lineare-costante titolo="Système linéaire homogène à coefficients constants"}
Dans le système $Y'=AY$, $Y(x)$ est le vecteur de fonctions inconnues et $A$ est la matrice de coefficients constants. Le problème de valeur initiale spécifie le vecteur $Y(x_0)=Y_0$. Si $Av=\lambda v$, avec $v\neq 0$, alors $Y(x)=e^{\lambda(x-x_0)}v$ est une solution, car la différenciation du facteur exponentiel équivaut à multiplier le vecteur $v$ par $A$.
:::

:::teorema{#sistema-per-diagonalizzazione titolo="Résolution d’un système linéaire par diagonalisation"}
Si $A=PDP^{-1}$ avec $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$, les colonnes de $P$ forment une base de vecteurs propres. Poser $Z=P^{-1}Y$ donne $Z'=DZ$, donc chaque coordonnées satisfait $z_i'=\lambda_i z_i$. Avec $Z_0=P^{-1}Y_0$, la solution est obtenue à partir de $z_i(x)=e^{\lambda_i(x-x_0)}(Z_0)_i$ et $Y(x)=PZ(x)$. Les coordonnées initiales doivent être exprimées dans la base de l’aiguillage avant d’appliquer les exponentielles.
:::

:::esempio{titolo="Conditions initiales quelconques en dimension deux"}
Pour $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, les vecteur propres $(1,1)$ et $(1,-1)$ ont des valeurs propres $4$ et $2$. Si $Y(0)=(a,b)$, écrivez
$$
(a,b)=\frac{a+b}{2}(1,1)+\frac{a-b}{2}(1,-1).
$$
Multiplier les deux composantes par leurs exponentielles correspondantes donne
$$
Y(x)=\frac{a+b}{2}e^{4x}(1,1)+\frac{a-b}{2}e^{2x}(1,-1).
$$
:::

## Exponentielle d’une matrice

:::definizione{#esponenziale-di-matrice titolo="Exponentielle d’une matrice"}
Pour une matrice carrée $A$, définir
$$
e^{tA}=I+tA+\frac{t^2A^2}{2!}+\cdots.
$$
La série converge pour chaque $t\in\mathbb R$. La différenciation de terme par terme donne $(e^{tA})'=Ae^{tA}$, avec $e^{0A}=I$. La solution au problème de valeur initiale est donc $Y(x)=e^{(x-x_0)A}Y_0$. Les colonnes de $e^{tA}$ sont obtenues en résolvant le système avec les vecteurs de base standard comme conditions initiales.
:::

:::teorema{#calcolo-esponenziale-matrice titolo="Calcul de l’exponentielle d’une matrice"}
Si $A=PDP^{-1}$ avec la diagonale $D$, alors pour chaque $k\ge 0$ nous avons $A^k=PD^kP^{-1}$. Substituer dans la série donne
$$
e^{tA}=P\,\operatorname{diag}(e^{t\lambda_1},\dots,e^{t\lambda_n})\,P^{-1}.
$$
Si $A=\lambda I+N$ et $N^2=0$, les deux terme de la sommes se déplacent et la série pour $e^{tN}$ s’arrête à $I+tN$. Ainsi, $e^{tA}=e^{t\lambda}(I+tN)$, même lorsqu’il n’y a pas de base de vecteur propre.
:::
