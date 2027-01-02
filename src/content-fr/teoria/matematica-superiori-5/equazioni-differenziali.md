---
titolo: "Équations différentielles"
sommario: "Distinguer solution générale, solution particulière et problème de Cauchy. Résoudre les équations à variables séparables, les équations linéaires du premier ordre et celles du deuxième ordre à coefficients constants. Modéliser la décroissance radioactive, la croissance d’une population, les circuits RC et le mouvement harmonique simple."
---

## Qu’est-ce qu’une équation différentielle ?

:::definizione{#equazione-differenziale titolo="Une équation différentielle et son ordre"}
Une **équation différentielle** est une équation dans laquelle l’inconnu est une fonction $y = y(x)$ et qui contient au moins une dérivée de $y$. L’**ordre** de l’équation est l’ordre de la dérivée le plus élevé qu’il contient. Par exemple,
$$
y' = 2x ,
\qquad
y' = 3y ,
\qquad
y'' + y = 0
$$
sont des équations de premier ordre, de premier ordre et de deuxième ordre, respectivement. Une **solution** sur un intervalle $I$ est une fonction qui est dérivable sur $I$ autant de fois que l’ordre de l’équation l’exige et qui, lorsqu’elle est substituée dans l’équation, en fait une identité pour chaque $x$ dans $I$.

Pour vérifier qu’une fonction est une solution, calculez ses dérivées et substituez-les à l’équation. La fonction $y = e^{3x}$ a une dérivée $y' = 3e^{3x}$, qui vaut $3y$ pour chaque $x$ réel, donc $y = e^{3x}$ est une solution de $y' = 3y$ sur $\mathbb{R}$.
:::

:::esempio{titolo="Vérification d’une solution par substitution"}
Nous vérifions que $y = \sin x + \cos x$ est une solution de $y'' + y = 0$. Ses dérivées sont
$$
y' = \cos x - \sin x ,
\qquad
y'' = -\sin x - \cos x ,
$$
donc $y'' + y = -\sin x - \cos x + \sin x + \cos x = 0$ pour chaque $x$. Pour la fonction $y = x^2$, cependant, nous avons $y'' + y = 2 + x^2$, qui diffère de $0$ pour chaque $x$. $x^2$ n’est donc *pas* une solution.
:::

:::definizione{#soluzione-generale-particolare titolo="Solutions générales et particulières"}
Résoudre une équation différentielle, c’est trouver toutes ses solutions. Les solutions d’une équation de premier ordre dépendent généralement d’une constante arbitraire $c$ et celles d’une équation de second ordre sur deux constantes, $c_1$ et $c_2$. L’expression qui contient les constantes et décrit toutes les solutions est appelée la **solution générale**. Chaque solution obtenue en attribuant des valeurs aux constantes est appelée une **solution particulière**. Le graphique d’une solution est appelé une **Courbe intégrale**.

Les solutions de l’équation $y' = 2x$ sont les primitives de $2x$, c’est-à-dire,
$$
y = x^2 + c ,
\qquad
c \in \mathbb{R} .
$$
C’est la solution générale. Poser $c = 2$ donne la solution particulière $y = x^2 + 2$, et le choix $c = -1$ donne la solution particulière $y = x^2 - 1$. Les courbes intégrales sont des paraboles qui sont des translations verticales les unes des autres.
:::

:::esempio{titolo="Résoudre une équation de second ordre en intégrant deux fois"}
Pour l’équation $y'' = 6x$, l’intégration une fois donne $y' = 3x^2 + c_1$. L’intégration donne à nouveau
$$
y = x^3 + c_1 x + c_2 ,
\qquad
c_1, c_2 \in \mathbb{R} .
$$
Il y a deux constantes, une pour chaque intégration, comme dans toute équation de second ordre. Les primitives sont calculés en utilisant les méthodes du chapitre sur les intégrales indéfinies.
:::

## Le problème de Cauchy

:::definizione{#problema-di-cauchy titolo="Problème de Cauchy"}
Pour sélectionner l’une des solutions infiniment nombreuses de la solution générale, nous spécifions **conditions initiales**. Pour une équation de premier ordre, nous spécifions la valeur $y_0$ de la solution à un point $x_0$. Pour une équation de second ordre, nous spécifions la valeur de la solution et la valeur de sa dérivée au même point. Le **problème de valeur initiale** est constitué de l’équation et des conditions initiales :
$$
\begin{cases}
y' = f(x, y) \\
y(x_0) = y_0
\end{cases}
\qquad\qquad
\begin{cases}
y'' = f(x, y, y') \\
y(x_0) = y_0 \\
y'(x_0) = y_1
\end{cases}
$$
Géométriquement, dans le cas du premier ordre, nous recherchons la courbe intégrale à travers le point $(x_0, y_0)$. Par exemple, pour résoudre $y' = 2x$, $y(1) = 3$, remplacer l’état initial dans la solution générale $y = x^2 + c$. Cela donne $3 = 1 + c$, donc $c = 2$ et la solution est $y = x^2 + 2$.

::grafico{f="x^2+2;x^2-1" punti="1,3,pieno,P" xmin=-3 xmax=3 ymin=-2 ymax=10 legenda="y = x^2 + 2;y = x^2 - 1" titolo="Deux courbes intégrales de $y' = 2x$. La solution du problème de valeur initiale avec $y(1) = 3$ est celle qui passe par $P(1, 3)$"}

:::

:::teorema{#esistenza-unicita titolo="Théorème d’existence et d’unicité"}
Une équation de premier ordre est en **forme normale** si elle est écrite sous la forme de $y' = f(x, y)$, c’est-à-dire si elle est résolue pour $y'$. Supposons que $f(x, y)$ et sa dérivée par rapport à $y$, calculés en traitant $x$ comme constante, soient continus dans un rectangle dans le plan contenant le point $(x_0, y_0)$. Ensuite, il y a un intervalle $I$ contenant $x_0$ sur lequel le problème de valeur initiale $y' = f(x, y)$, $y(x_0) = y_0$ a une solution *un seul et un seul*.

Un théorème analogue tient pour un problème de valeur initiale de deuxième ordre. En particulier, pour les équations linéaires de second ordre avec coefficients constants, le problème a une seule et unique solution définie sur l’ensemble de $\mathbb{R}$, pour tout $x_0$, $y_0$ et $y_1$.

Le théorème garantit que exactement une courbe intégrale passe par chaque point du rectangle. Pour $y' = 3y$, nous avons $f(x, y) = 3y$, qui est continu et dont la dérivée par rapport à $y$ est égale à $3$, donc le théorème s’applique à chaque point du plan. La preuve est fournie au niveau universitaire.
:::

:::esempio{titolo="Problème de Cauchy du second ordre"}
Nous résolvons le problème $y'' = 6x$, $y(0) = 1$, $y'(0) = 2$. La solution générale $y = x^3 + c_1 x + c_2$ donne $y' = 3x^2 + c_1$. La condition $y'(0) = 2$ donne $c_1 = 2$, et la condition $y(0) = 1$ donne $c_2 = 1$. La solution est donc
$$
y = x^3 + 2x + 1 .
$$
:::

## Équations à variables séparables

:::definizione{#variabili-separabili titolo="Équation à variables séparables"}
Une équation de premier ordre est **séparable** si elle peut être écrite dans la forme
$$
y' = g(x) \cdot h(y) ,
$$
c’est-à-dire que si la droite est le produit d’une fonction de $x$ seule et d’une fonction de $y$ seule. Par exemple, $y' = 2xy$ est séparable, avec $g(x) = 2x$ et $h(y) = y$. L’équation $y' = x^2 + 1$ est également séparable, avec $h(y) = 1$. L’équation $y' = x + y$ ne peut toutefois pas être écrite sous cette forme.

Le cas le plus simple est $y' = g(x)$. Les solutions sont les primitives de $g$, donc la solution générale est $y = \displaystyle\int g(x)\,dx$, comme dans l’exemple $y' = 2x$.
:::

:::teorema{#metodo-separazione titolo="Séparation des variables"}
Pour résoudre $y' = g(x) \cdot h(y)$, procédez en deux étapes.

- **Solutions constantes** : si $h(k) = 0$, la fonction constante $y = k$ est une solution car sa dérivée est $0$ et le côté droit est également égal à $g(x) \cdot 0 = 0$.
- Autres solutions : partout où $h(y) \neq 0$, écrire $y' = \dfrac{dy}{dx}$, diviser par $h(y)$, et intégrer chaque côté par rapport à sa propre variable :
$$
\int \frac{dy}{h(y)} = \int g(x)\,dx + c .
$$
Cela donne une relation entre $x$ et $y$, que nous résolvons pour $y$ lorsque c’est possible.

La méthode réduit la résolution de l’équation pour évaluer deux intégrales indéfinies. La première intégrale est prise en ce qui concerne $y$ et la seconde en ce qui concerne $x$, et la constante n’est écrite qu’une seule fois.
:::

:::esempio{titolo="L’équation y’= 2xy"}
Nous résolvons $y' = 2xy$ avec la condition $y(0) = 1$. Nous avons $h(y) = y$, qui s’annule pour $y = 0$, donc $y = 0$ est une solution constante. Pour $y \neq 0$, séparer les variables :
$$
\int \frac{dy}{y} = \int 2x\,dx
\qquad
\Longrightarrow
\qquad
\ln |y| = x^2 + c
\qquad
\Longrightarrow
\qquad
|y| = e^{c} \cdot e^{x^2} .
$$
Le nombre $e^{c}$ est positif, et la suppression de la valeur absolue donne $y = k\,e^{x^2}$ avec $k \neq 0$. Poser $k = 0$ récupère la solution constante, de sorte que la solution générale est $y = k\,e^{x^2}$ pour n’importe quel $k$. La condition $y(0) = 1$ donne $k = 1$, donc la solution du problème de valeur initiale est $y = e^{x^2}$.
:::

:::esempio{titolo="Une solution définie uniquement sur un intervalle"}
Nous résolvons le problème $y' = y^2$, $y(0) = 1$. La condition initiale est $y_0 = 1 \neq 0$, donc la solution constante $y = 0$ ne la satisfait pas. Séparer les variables donne
$$
\int \frac{dy}{y^2} = \int dx
\qquad
\Longrightarrow
\qquad
-\frac{1}{y} = x + c .
$$
Avec $x = 0$ et $y = 1$, nous trouvons $c = -1$, donc $-\dfrac{1}{y} = x - 1$, c’est-à-dire,
$$
y = \frac{1}{1 - x} .
$$
La fonction a un asymptote vertical à $x = 1$. La solution du problème de valeur initiale est définie sur $(-\infty, 1)$, l’intervalle de son domaine contenant $x_0 = 0$, même si l’équation $y' = y^2$ a du sens pour chaque $x$.

::grafico{f="1/(1-x)" punti="0,1,pieno" asintoti="x=1" xmin=-4 xmax=2 ymin=-1 ymax=9 titolo="La solution de $y' = y^2$ avec $y(0) = 1$ est $y = \dfrac{1}{1 - x}$, définie pour $x < 1$"}

:::

:::attenzione
La séparation par $h(y)$ perd les solutions constantes, qui doivent être trouvées séparément. Pour l’équation $y' = (y - 2)^2$, la séparation des variables donne $-\dfrac{1}{y - 2} = x + c$, c’est-à-dire $y = 2 - \dfrac{1}{x + c}$, et aucune valeur de $c$ ne donne la fonction constante $y = 2$. Pourtant, $y = 2$ est une solution parce que $h(2) = 0$, et c’est la solution du problème de valeur initiale avec $y(0) = 2$.
:::

## Équations linéaires du premier ordre

:::definizione{#equazione-lineare-primo-ordine titolo="Équation linéaire du premier ordre"}
Une équation de premier ordre est **linéaire** si elle peut être écrite dans la forme
$$
y' + a(x)\,y = b(x) ,
$$
avec des fonctions continues $a$ et $b$ sur un intervalle $I$. La fonction inconnue et sa dérivée ne se produisent qu’à la première puissance et ne sont pas multipliées l’une par l’autre. L’équation est **homogène** si $b(x) = 0$ pour chaque $x$ et **non homogène** autrement. Par exemple, $y' + y = x$ et $y' - \dfrac{y}{x} = x^2$ sont des équations linéaires non homogènes, alors que $y' = y^2$ n’est pas linéaire parce qu’il contient $y^2$.
:::

:::teorema{#formula-lineare-primo-ordine titolo="Solution générale d’une équation linéaire du premier ordre"}
Soient $a$ et $b$ continus sur l’intervalle $I$ et soit $A(x)$ une primitive de $a(x)$. La solution générale de $y' + a(x)\,y = b(x)$ sur $I$ est
$$
y = e^{-A(x)} \left( \int b(x)\,e^{A(x)}\,dx + c \right) ,
\qquad
c \in \mathbb{R} .
$$
Pour l’équation homogène, avec $b(x) = 0$, la formule se réduit à $y = c\,e^{-A(x)}$.

Pour obtenir la formule, multipliez l’équation par $e^{A(x)}$. La partie gauche devient $y'\,e^{A(x)} + a(x)\,e^{A(x)}\,y$, la dérivée du produit $y\,e^{A(x)}$, donc $y\,e^{A(x)}$ est une primitive de $b(x)\,e^{A(x)}$. La division par $e^{A(x)}$ donne $y$. Par exemple, pour $y' + 2y = 0$, nous avons $A(x) = 2x$, et la solution générale est $y = c\,e^{-2x}$.
:::

:::esempio{titolo="L’équation y’+ y = x"}
Nous résolvons le problème $y' + y = x$, $y(0) = 0$. Nous avons $a(x) = 1$ et $b(x) = x$, donc $A(x) = x$. L’intégration par parties donne
$$
\int x\,e^{x}\,dx = x\,e^{x} - \int e^{x}\,dx = (x - 1)\,e^{x} ,
$$
et la solution générale est
$$
y = e^{-x} \Big( (x - 1)\,e^{x} + c \Big) = x - 1 + c\,e^{-x} .
$$
La condition $y(0) = 0$ donne $-1 + c = 0$, c’est-à-dire $c = 1$, et la solution est $y = x - 1 + e^{-x}$. Comme $x \to +\infty$, le terme $e^{-x}$ approche $0$, de sorte que la droite $y = x - 1$ est un asymptote incliné de la solution.

::grafico{f="x-1+exp(-x);x-1" punti="0,0,pieno" xmin=-2 xmax=6 ymin=-3 ymax=6 legenda="y = x - 1 + e^{-x};y = x - 1" titolo="La solution de $y' + y = x$ avec $y(0) = 0$ approche l’asymptote $y = x - 1$ en inclinant lorsque $x \to +\infty$"}

:::

:::esempio{titolo="Une équation avec un coefficient variable"}
Nous résolvons $y' - \dfrac{y}{x} = x^2$ pour $x > 0$. Nous avons $a(x) = -\dfrac{1}{x}$, donc $A(x) = -\ln x$, et
$$
e^{A(x)} = e^{-\ln x} = \frac{1}{x} ,
\qquad
e^{-A(x)} = x .
$$
Comme $\displaystyle\int x^2 \cdot \frac{1}{x}\,dx = \int x\,dx = \frac{x^2}{2}$, la solution générale est
$$
y = x \left( \frac{x^2}{2} + c \right) = \frac{x^3}{2} + c\,x .
$$
:::

:::osservazione{#coefficienti-costanti-primo-ordine titolo="Équations avec coefficients constants"}
Lorsque $a$ et $b$ sont des constantes, avec $a \neq 0$, l’équation $y' + a\,y = b$ a une solution générale
$$
y = \frac{b}{a} + c\,e^{-a x} .
$$
La fonction constante $y = \dfrac{b}{a}$ est une solution car sa dérivée est zéro et $a \cdot \dfrac{b}{a} = b$. Si $a > 0$, chaque solution approche $\dfrac{b}{a}$ comme $x \to +\infty$ parce que $e^{-ax}$ approche $0$. Par exemple, les solutions de $y' + 3y = 6$ sont $y = 2 + c\,e^{-3x}$, et toutes les approches $2$. Les équations de ce type décrivent un condensateur de charge, un objet de refroidissement et un corps tombant avec une traînée visqueuse.
:::

## Équations linéaires homogènes du second ordre

:::definizione{#equazione-lineare-secondo-ordine titolo="équation linéaire de deuxième ordre avec coefficients constants"}
Une **équation linéaire de second ordre avec coefficients constants** est une équation de la forme
$$
a\,y'' + b\,y' + c\,y = r(x) ,
$$
où $a$, $b$ et $c$ sont des nombres réels avec $a \neq 0$, et $r$ est une fonction continue appelée **terme forçant**. Nous supposons $a > 0$, ce qui est toujours possible en changeant le signe de chaque terme. L’équation est **homogène** si $r(x) = 0$ pour chaque $x$. Par exemple, $y'' - y' - 2y = 0$ est homogène, alors que $y'' + 4y = 3\sin x$ ne l’est pas.
:::

:::teorema{#sovrapposizione titolo="Combinaison linéaire de solutions"}
Si $y_1$ et $y_2$ sont des solutions de l’équation homogène $a\,y'' + b\,y' + c\,y = 0$, alors $c_1 y_1 + c_2 y_2$ est aussi une solution pour tout choix de constantes $c_1$ et $c_2$.

En effet, la dérivée d’une combinaison linéaire est la même combinaison linéaire des dérivées, donc le remplacement de $c_1 y_1 + c_2 y_2$ par la gauche donne $c_1\,(a\,y_1'' + b\,y_1' + c\,y_1) + c_2\,(a\,y_2'' + b\,y_2' + c\,y_2) = c_1 \cdot 0 + c_2 \cdot 0 = 0$. Par exemple, $\sin x$ et $\cos x$ sont des solutions de $y'' + y = 0$, donc $2\sin x - 5\cos x$ est aussi une solution. On peut montrer que si aucune des deux fonctions $y_1$ et $y_2$ n’est multiple, les combinaisons $c_1 y_1 + c_2 y_2$ donnent *toutes* les solutions et forment ainsi la solution générale.
:::

:::definizione{#equazione-caratteristica titolo="Équation caractéristique"}
Nous cherchons des solutions de l’équation homogène de la forme $y = e^{\lambda x}$, où $\lambda$ est un nombre à déterminer. Comme $y' = \lambda\,e^{\lambda x}$ et $y'' = \lambda^2 e^{\lambda x}$, la substitution donne
$$
e^{\lambda x} \left( a\lambda^2 + b\lambda + c \right) = 0 .
$$
Le facteur $e^{\lambda x}$ est toujours positif, donc $y = e^{\lambda x}$ est une solution si et seulement si $\lambda$ satisfait à l’**équation caractéristique**
$$
a\lambda^2 + b\lambda + c = 0 ,
$$
avec $\Delta = b^2 - 4ac$ discriminant. Pour écrire l’équation caractéristique, remplacer $y''$ par $\lambda^2$, $y'$ par $\lambda$, et $y$ par $1$. Pour $y'' - y' - 2y = 0$, l’équation caractéristique est $\lambda^2 - \lambda - 2 = 0$, dont les racines sont $\lambda = 2$ et $\lambda = -1$. Ainsi, $e^{2x}$ et $e^{-x}$ sont des solutions.
:::

:::teorema{#soluzioni-omogenea titolo="Solution générale de l’équation homogène"}
La solution générale de $a\,y'' + b\,y' + c\,y = 0$, avec $a > 0$, dépend du signe du discriminant $\Delta$ de l’équation caractéristique.

- Si $\Delta > 0$, l’équation caractéristique a deux racines réelles distinctes $\lambda_1$ et $\lambda_2$, et
$$
y = c_1\,e^{\lambda_1 x} + c_2\,e^{\lambda_2 x} .
$$
- Si $\Delta = 0$, l’équation caractéristique a une double racine $\lambda = -\dfrac{b}{2a}$, et
$$
y = (c_1 + c_2\,x)\,e^{\lambda x} .
$$
- Si $\Delta < 0$, définissez $\alpha = -\dfrac{b}{2a}$ et $\beta = \dfrac{\sqrt{-\Delta}}{2a}$. Alors
$$
y = e^{\alpha x} \left( c_1 \cos \beta x + c_2 \sin \beta x \right) .
$$
Ceux qui connaissent les nombres complexes reconnaîtront $\alpha \pm i\beta$ comme les racines complexes de l’équation caractéristique.

Par ce théorème, la résolution de l’équation différentielle réduit à la résolution d’une équation du second degré. Par exemple, la solution générale de $y'' - y' - 2y = 0$ est $y = c_1\,e^{2x} + c_2\,e^{-x}$. La preuve complète est couverte au niveau universitaire.
:::

:::esempio{titolo="Cas d’un discriminant nul ou négatif"}
Pour $y'' - 4y' + 4y = 0$, l’équation caractéristique est $\lambda^2 - 4\lambda + 4 = (\lambda - 2)^2 = 0$, avec $\Delta = 0$ et double racine $\lambda = 2$. La solution générale est $y = (c_1 + c_2\,x)\,e^{2x}$.

Pour $y'' + 2y' + 5y = 0$, l’équation caractéristique est $\lambda^2 + 2\lambda + 5 = 0$, avec $\Delta = 4 - 20 = -16$. Ainsi $\alpha = -\dfrac{2}{2} = -1$ et $\beta = \dfrac{\sqrt{16}}{2} = 2$, et la solution générale est
$$
y = e^{-x} \left( c_1 \cos 2x + c_2 \sin 2x \right) .
$$
Les conditions $y(0) = 2$ et $y'(0) = 0$ donnent $c_1 = 2$. La dérivée est $y' = e^{-x} \big( (2c_2 - c_1) \cos 2x - (2c_1 + c_2) \sin 2x \big)$, donc $y'(0) = 2c_2 - c_1 = 0$ et $c_2 = 1$. La solution $y = e^{-x} \left( 2\cos 2x + \sin 2x \right)$ oscille entre deux limites qui s’approchent l’une l’autre au fil du temps, $-\sqrt{5}\,e^{-x}$ et $\sqrt{5}\,e^{-x}$, de sorte que son amplitude diminue.

::grafico{f="exp(-x)*(2*cos(2*x)+sin(2*x));sqrt(5)*exp(-x)" punti="0,2,pieno" xmin=0 xmax=5 ymin=-1 ymax=3 legenda="y = e^{-x}(2\cos 2x + \sin 2x);y = \sqrt{5}\,e^{-x}" titolo="La solution de $y'' + 2y' + 5y = 0$ avec $y(0) = 2$ et $y'(0) = 0$ oscille sous la courbe $y = \sqrt{5}\,e^{-x}$"}

:::

:::osservazione{#caso-delta-nullo titolo="Pourquoi le facteur x apparaît quand le discriminant est zéro"}
Si $\Delta = 0$, la méthode exponentielle ne donne qu’une seule solution, $e^{\lambda x}$. Nous pouvons vérifier que $y = x\,e^{\lambda x}$ est aussi une solution. Ses dérivées sont $y' = (1 + \lambda x)\,e^{\lambda x}$ et $y'' = (2\lambda + \lambda^2 x)\,e^{\lambda x}$, et la substitution donne
$$
a\,y'' + b\,y' + c\,y = e^{\lambda x} \Big( x \left( a\lambda^2 + b\lambda + c \right) + (2a\lambda + b) \Big) .
$$
Le premier terme est zéro parce que $\lambda$ satisfait à l’équation caractéristique, et le second terme est zéro parce que $\lambda = -\dfrac{b}{2a}$. Ainsi, pour $y'' - 4y' + 4y = 0$, nous avons la solution $x\,e^{2x}$ en plus de $e^{2x}$.
:::

## Équations linéaires non homogènes du second ordre

:::teorema{#soluzione-non-omogenea titolo="Solution générale d’une équation non homogène"}
Soit $\bar{y}$ une solution particulière de l’équation non homogène $a\,y'' + b\,y' + c\,y = r(x)$. La solution générale de l’équation non homogène est alors :
$$
y = y_0 + \bar{y} ,
$$
où $y_0$ est la solution générale de l’équation homogène $a\,y'' + b\,y' + c\,y = 0$ associée.

En effet, si $y$ est une solution, la différence $y - \bar{y}$ dans le côté gauche donne $r(x) - r(x) = 0$, donc la différence est une solution de l’équation homogène. Par exemple, la fonction $\bar{y} = 1$ résout $y'' + y = 1$, et l’équation homogène $y'' + y = 0$ a la solution générale $c_1 \cos x + c_2 \sin x$. Ainsi, la solution générale de $y'' + y = 1$ est $y = c_1 \cos x + c_2 \sin x + 1$.
:::

:::teorema{#metodo-somiglianza titolo="Méthode des coefficients indéterminés"}
Lorsque le terme forçage $r(x)$ est une fonction polynôme, exponentielle ou trigonométrique, nous cherchons une solution particulière $\bar{y}$ du même type, avec des coefficients à déterminer par substitution dans l’équation.

| $r(x)$ | Forme d’essai pour $\bar{y}$ | Cas particulier |
| --- | --- | --- |
| polynôme de degré $n$ | polynôme de degré $n$ | si $c = 0$ et $b \neq 0$, un polynôme de degré $n$ multiplié par $x$ |
| $k\,e^{\mu x}$ | $A\,e^{\mu x}$ | si $\mu$ satisfait à l’équation caractéristique, $A\,x\,e^{\mu x}$ ($\Delta > 0$) ou $A\,x^2 e^{\mu x}$ ($\Delta = 0$) |
| $p \cos \omega x + q \sin \omega x$ | $A \cos \omega x + B \sin \omega x$ | si $b = 0$ et $\omega^2 = \dfrac{c}{a}$, la même expression multipliée par $x$ |

La dernière colonne énumère les cas dans lesquels la fonction d’essai résout déjà l’équation homogène et ne peut donc pas produire le terme de forçage. Si le terme forçage est une somme des termes des types indiqués, trouvez une solution particulière pour chaque terme et ajoutez les résultats.
:::

:::esempio{titolo="Termes de forçage polynôme et exponentiel"}
Considérer l’équation $y'' - y' - 2y = r(x)$, dont l’équation homogène associée a la solution générale $c_1\,e^{2x} + c_2\,e^{-x}$.

- Pour $r(x) = 4x$, nous essayons $\bar{y} = Ax + B$. Comme $\bar{y}' = A$ et $\bar{y}'' = 0$, nous obtenons $-A - 2Ax - 2B = 4x$. L’équation des coefficients de $x$ donne $-2A = 4$, c’est-à-dire $A = -2$, et l’équation des termes constants donne $-A - 2B = 0$, c’est-à-dire $B = 1$. Ainsi, $\bar{y} = -2x + 1$.
- Pour $r(x) = 6\,e^{x}$, nous essayons $\bar{y} = A\,e^{x}$. Les dérivées sont tous deux égaux à $A\,e^{x}$, donc $A - A - 2A = 6$ et $A = -3$, c’est-à-dire $\bar{y} = -3\,e^{x}$.
- Pour $r(x) = 3\,e^{2x}$, le nombre $\mu = 2$ satisfait à l’équation caractéristique, donc nous essayons $\bar{y} = A\,x\,e^{2x}$. Nous avons $\bar{y}' = A\,(1 + 2x)\,e^{2x}$ et $\bar{y}'' = A\,(4 + 4x)\,e^{2x}$, et la substitution donne $A\,e^{2x} \big( 4 + 4x - 1 - 2x - 2x \big) = 3A\,e^{2x}$. La condition $3A = 3$ implique $A = 1$, donc $\bar{y} = x\,e^{2x}$.

Dans le premier cas, la solution générale est $y = c_1\,e^{2x} + c_2\,e^{-x} - 2x + 1$.
:::

:::esempio{titolo="Terme de forçage trigonométrique"}
Pour $y'' + 4y = 3\sin x$, nous essayons $\bar{y} = A \cos x + B \sin x$. Comme $\bar{y}'' = -A \cos x - B \sin x$, nous obtenons
$$
3A \cos x + 3B \sin x = 3 \sin x ,
$$
donc $A = 0$ et $B = 1$. La solution particulière est $\bar{y} = \sin x$ et la solution générale est $y = c_1 \cos 2x + c_2 \sin 2x + \sin x$.
:::

:::attenzione
Lorsque le terme forçage résout l’équation homogène, une fonction d’essai du même type ne donne pas de solution particulière. Pour $y'' + 4y = 4\cos 2x$, nous avons $b = 0$ et $\omega^2 = 4 = \dfrac{c}{a}$. La substitution de $A \cos 2x + B \sin 2x$ dans la partie gauche donne $0$, et aucune valeur de $A$ et $B$ ne donne $4 \cos 2x$. Nous essayons donc $\bar{y} = x\,(A \cos 2x + B \sin 2x)$, et la substitution donne $-4A \sin 2x + 4B \cos 2x = 4 \cos 2x$. Ainsi, $A = 0$, $B = 1$ et $\bar{y} = x \sin 2x$, une fonction qui oscille avec une amplitude croissante. En physique, ce phénomène s’appelle **résonance**.
:::

## Croissance, décroissance et refroidissement<span id="croissance-désintégration-et-refroidissement"></span>

:::definizione{#decadimento-radioattivo titolo="Décroissance radioactive"}
Dans un échantillon de matières radioactives, le nombre de noyaux qui se décomposent par unité de temps est proportionnel au nombre $N(t)$ de noyaux présents. $N(t)$ satisfait donc à l’équation
$$
N'(t) = -k\,N(t) ,
$$
où $k > 0$ est la **constante de désintégration**. C’est une équation linéaire homogène, et avec la condition $N(0) = N_0$ sa solution est $N(t) = N_0\,e^{-kt}$. Le **demi-vie** $T$ est le temps qu’il faut pour que le nombre de noyaux diminue de moitié. La condition $e^{-kT} = \dfrac{1}{2}$ donne
$$
T = \frac{\ln 2}{k} .
$$
La même loi s’applique à la masse de l’échantillon, qui est proportionnelle au nombre de noyaux. Pour un isotope avec $T = 8$ jours et une masse initiale $8\,\mathrm{g}$, nous avons $k = \dfrac{\ln 2}{8}$ et $m(t) = 8\,e^{-\frac{\ln 2}{8} t} = 8 \cdot 2^{-\frac{t}{8}}$. Après $24$ jours, c’est-à-dire trois demi-vies, $8 \cdot 2^{-3} = 1\,\mathrm{g}$ reste.

::grafico{f="8*exp(-log(2)*x/8)" punti="0,8,pieno;8,4,pieno;16,2,pieno;24,1,pieno" segmenti="8,0,8,4;16,0,16,2;24,0,24,1" xmin=0 xmax=40 ymin=-1 ymax=9 nomi="t,m" legenda="m = 8 \cdot 2^{-\frac{t}{8}}" titolo="La masse d’un isotope ayant une demi-vie de $8$ jours tombe de moitié tous les $8$ jours"}

:::

:::definizione{#crescita-popolazione titolo="Croissance démographique"}
Dans le **Modèle malthusien**, le taux de croissance d’une population est proportionnel au nombre de $P(t)$ d’individus, c’est-à-dire $P'(t) = k\,P(t)$ avec $k > 0$. La solution avec $P(0) = P_0$ est $P(t) = P_0\,e^{kt}$, qui pousse sans lien. Par exemple, une colonie de bactéries $500$ qui double toutes les $2$ heures a $k = \dfrac{\ln 2}{2}$ et $P(t) = 500 \cdot 2^{\frac{t}{2}}$.

Dans le **modèle logistique**, l’environnement peut supporter au plus des individus $M$, et la croissance ralentit lorsque $P$ approche de $M$ :
$$
P'(t) = k\,P(t) \left( 1 - \frac{P(t)}{M} \right) .
$$
Cette équation est séparable. La décomposition de $\dfrac{M}{P\,(M - P)} = \dfrac{1}{P} + \dfrac{1}{M - P}$ comme dans l’intégration des fonctions rationnelles donne la solution avec $P(0) = P_0$, $0 < P_0 < M$ :
$$
P(t) = \frac{M}{1 + \dfrac{M - P_0}{P_0}\,e^{-kt}} .
$$
Comme $t \to +\infty$, l’exponentielle approche $0$, donc $P(t)$ approche $M$. Les solutions constantes $P = 0$ et $P = M$ correspondent à une population absente et à une population qui a déjà atteint son maximum.

::grafico{f="10/(1+9*exp(-x/2))" punti="0,1,pieno" asintoti="y=10" xmin=0 xmax=20 ymin=-2 ymax=12 nomi="t,P" legenda="P = \dfrac{10}{1 + 9e^{-\frac{t}{2}}}" titolo="Solution logistique avec $M = 10$, $P_0 = 1$ et $k = \dfrac{1}{2}$, approchant la valeur maximale $M = 10$"}

:::

:::osservazione{#legge-raffreddamento titolo="La loi de Newton sur le refroidissement"}
Un objet à température $T(t)$ dans un environnement à température constante $T_a$ refroidit ou réchauffe à une vitesse proportionnelle à la différence de température :
$$
T'(t) = -k\,\big( T(t) - T_a \big) ,
\qquad
k > 0 .
$$
La fonction $u(t) = T(t) - T_a$ a une dérivée $u' = T'$, donc elle satisfait $u' = -k\,u$ et $u(t) = u(0)\,e^{-kt}$. Par conséquent
$$
T(t) = T_a + \big( T(0) - T_a \big)\,e^{-kt} ,
$$
et la température approche celle de l’environnement. Par exemple, une tasse à $90\,^{\circ}\mathrm{C}$ dans une pièce à $20\,^{\circ}\mathrm{C}$ a $T(t) = 20 + 70\,e^{-kt}$.
:::

## Circuits RC et mouvement harmonique simple<span id="circuits-rc-et-simple-mouvement-harmonique"></span>

:::definizione{#circuito-rc titolo="Charger un condensateur dans un circuit RC"}
Un condensateur de capacité $C$ initialement non chargé est connecté à une source de force électromotive $E$ par une résistance de résistance $R$. Soit $q(t)$ la charge sur les plaques. Le courant est $i(t) = q'(t)$, comme indiqué dans le chapitre sur les dérivées. Par la règle de boucle de Kirchhoff, la force électromotive est égale à la somme des différences potentielles entre la résistance et le condensateur, donc
$$
R\,q'(t) + \frac{q(t)}{C} = E .
$$
Il s’agit d’une équation linéaire avec des coefficients constants. La division par $R$ donne $q' + \dfrac{1}{RC}\,q = \dfrac{E}{R}$, et avec la condition $q(0) = 0$ nous trouvons
$$
q(t) = CE \left( 1 - e^{-\frac{t}{RC}} \right) ,
\qquad
i(t) = \frac{E}{R}\,e^{-\frac{t}{RC}} .
$$
Le produit $\tau = RC$ est appelé la **constante du temps** du circuit. Pour $R = 1000\,\Omega$, $C = 2\,\mathrm{mF}$ et $E = 6\,\mathrm{V}$, nous avons $\tau = 2\,\mathrm{s}$ et $CE = 12\,\mathrm{mC}$, donc $q(t) = 12 \left( 1 - e^{-\frac{t}{2}} \right)$ millicoulombs. La charge approche sa valeur finale $12\,\mathrm{mC}$, et après un temps $\tau$, elle a atteint la fraction $1 - e^{-1} \approx 63\%$ de cette valeur.

::grafico{f="12*(1-exp(-x/2))" asintoti="y=12" punti="2,7.59,pieno" segmenti="2,0,2,7.59" xmin=0 xmax=10 ymin=-2 ymax=14 nomi="t,q" legenda="q = 12\left(1 - e^{-\frac{t}{2}}\right)" titolo="Charge de capteur avec $\tau = RC = 2\,\mathrm{s}$. Au moment $t = \tau$, la charge est d’environ $63\%$ de la valeur finale $12\,\mathrm{mC}$"}

:::

:::osservazione{#attrito-viscoso titolo="Décharge et chute du condensateur avec traînée visqueuse"}
Si le condensateur a une charge initiale $Q_0$ et se décharge à travers la résistance sans source connectée, l’équation devient $R\,q' + \dfrac{q}{C} = 0$ et sa solution est $q(t) = Q_0\,e^{-\frac{t}{RC}}$, qui obéit à la même loi que la désintégration radioactive.

Un objet de masse $m$ tombant à travers un fluide est soumis à son poids $mg$ et à une force de traînée $-\gamma\,v$ proportionnelle à sa vitesse. La deuxième loi de Newton donne $m\,v' = mg - \gamma\,v$, une équation linéaire avec des coefficients constants dans $v$. Par l’observation sur les équations à coefficient constant, la vitesse approche de la **vitesse terminale** $v_L = \dfrac{mg}{\gamma}$, et avec $v(0) = 0$ nous avons $v(t) = v_L \left( 1 - e^{-\frac{\gamma}{m} t} \right)$.
:::

:::definizione{#moto-armonico titolo="Mouvement harmonique simple"}
Un objet de masse $m$ fixé à un ressort avec la constante de ressort $k$ se déplace le long de l’axe $x$ sans frottement. Sa position $x$ est mesurée à partir de la position d’équilibre $x = 0$. La force du printemps est $-k\,x$, et la seconde loi de Newton donne $m\,x''(t) = -k\,x(t)$. Poser $\omega = \sqrt{\dfrac{k}{m}}$ donne l’équation de **mouvement harmonique simple**
$$
x''(t) + \omega^2 x(t) = 0 .
$$
L’équation caractéristique $\lambda^2 + \omega^2 = 0$ a $\Delta = -4\omega^2 < 0$, avec $\alpha = 0$ et $\beta = \omega$, de sorte que la position en fonction du temps est
$$
x(t) = c_1 \cos \omega t + c_2 \sin \omega t .
$$
Il s’agit d’une fonction périodique avec la période $T = \dfrac{2\pi}{\omega}$. Il peut également être écrit dans la forme $x(t) = A \cos(\omega t + \varphi)$, avec **amplitude** $A = \sqrt{c_1^2 + c_2^2}$. La position et la vitesse initiales déterminent les constantes parce que $x(0) = c_1$ et $x'(0) = \omega\,c_2$.

Par exemple, avec $m = 0.5\,\mathrm{kg}$ et $k = 8\,\mathrm{N/m}$, nous avons $\omega = 4\,\mathrm{rad/s}$ et $T = \dfrac{\pi}{2}\,\mathrm{s}$. Si $x(0) = 2\,\mathrm{cm}$ et $x'(0) = 8\,\mathrm{cm/s}$, alors $c_1 = 2$ et $c_2 = \dfrac{8}{4} = 2$, c’est-à-dire $x(t) = 2 \cos 4t + 2 \sin 4t$, avec amplitude $A = \sqrt{8} = 2\sqrt{2}\,\mathrm{cm}$.

::grafico{f="2*cos(4*x)+2*sin(4*x)" punti="0,2,pieno" segmenti="0,2.83,4,2.83;0,-2.83,4,-2.83" xmin=0 xmax=4 ymin=-4 ymax=4 nomi="t,x" legenda="x = 2\cos 4t + 2\sin 4t" titolo="Mouvement harmonique simple avec $\omega = 4\,\mathrm{rad/s}$, période $T = \dfrac{\pi}{2}\,\mathrm{s}$, et amplitude $2\sqrt{2}\,\mathrm{cm}$"}

:::

:::osservazione{#oscillatore-smorzato titolo="Oscillations assommées et forcées"}
Si une force de traînée visqueuse $-\gamma\,x'$ agit également sur l’objet, l’équation devient $m\,x'' + \gamma\,x' + k\,x = 0$. Lorsque la traînée est petite, le discriminant $\gamma^2 - 4mk$ est négative et la solution a la forme $e^{\alpha t} \left( c_1 \cos \beta t + c_2 \sin \beta t \right)$ avec $\alpha = -\dfrac{\gamma}{2m} < 0$. L’objet oscille avec une amplitude qui diminue au fil du temps, comme dans la solution de $y'' + 2y' + 5y = 0$ dans le cas de discrimination négative. Si au contraire il n’y a pas de frottement et qu’une force périodique externe $F \cos \omega t$ agit sur l’objet à la même fréquence angulaire $\omega$ que le ressort, l’équation non homogène a des solutions avec une amplitude croissante, comme dans l’exemple de résonance.
:::
