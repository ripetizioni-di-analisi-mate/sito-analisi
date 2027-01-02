---
titolo: "Fonctions et propriétés"
sommario: "Définir et classer les fonctions. Déterminer le domaine, le signe et les intersections avec les axes, puis étudier la parité, la périodicité, le sens de variation, l’injectivité et la surjectivité. Construire des fonctions réciproques et composées. Tracer les courbes des fonctions usuelles et leurs transformées par translation, symétrie, changement d’échelle ou passage à la valeur absolue."
---

## Fonctions, ensemble de définition et ensemble d’arrivée<span id="fonctions-domaine-et-codomaine"></span>

:::definizione{#funzione titolo="Fonction"}
Soient $A$ et $B$ deux ensembles non vides. Une **fonction** $f$ de $A$ à $B$ est une règle qui attribue à *chacune* l’élément $x$ de $A$ *exactement un* l’élément $y$ de $B$. Nous écrivons $f : A \to B$ et $y = f(x)$. Le ensemble $A$ est appelé l’**ensemble de définition** de la fonction, et le ensemble $B$ est appelé son **ensemble d’arrivée**. Dans ce chapitre $A$ et $B$ sont des ensembles de nombres réels, nous avons donc affaire à des fonctions réelles d’une variable réelle. Ici $x$ est la variable indépendante et $y$ est la variable dépendante.

Par exemple, la règle $f(x) = 2x - 1$, de $\mathbb{R}$ à $\mathbb{R}$, massique le nombre $3$ à $f(3) = 2 \cdot 3 - 1 = 5$ et le nombre $-2$ à $f(-2) = -5$. La règle qui attribue à chaque nombre réel $x$ les nombres $y$ de telle sorte que $y^2 = x$ n’est *pas* une fonction, parce qu’elle attribue à $x = 4$ deux nombres, $2$ et $-2$.
:::

:::definizione{#immagine titolo="Image et image"}
Soit $f : A \to B$. Le numéro $f(x)$ est appelé l’**image** de $x$. Si $y = f(x)$, le numéro $x$ est appelé un *Préimage* de $y$. L’ensemble de toutes les images
$$
f(A) = \{ f(x) \mid x \in A \}
$$
est appelé l’**ensemble image** de $f$ et est un sous-ensemble du ensemble d’arrivée.

Pour $f : \mathbb{R} \to \mathbb{R}$ avec $f(x) = x^2$, l’image de $-3$ est $9$, et le nombre $9$ a deux préimages, $3$ et $-3$. L’image est de $[0, +\infty)$ car un carré est toujours plus grand ou égal à $0$ et chaque nombre $y \geq 0$ est le carré de $\sqrt{y}$. Le nombre $-1$ appartient au ensemble d’arrivée $\mathbb{R}$ et n’a pas de préimages, donc dans ce cas, l’image est un sous-ensemble strict du ensemble d’arrivée.
:::

:::definizione{#grafico-funzione titolo="Graphique d’une fonction"}
La **courbe** d’une fonction $f$ avec domaine $A$ est le ensemble de points dans le plan cartésien avec les coordonnées $\big( x, f(x) \big)$, où $x$ appartient à $A$. Un point $P(x_0, y_0)$ se trouve sur le graphique si et *seulement si* $x_0$ appartient au domaine et $y_0 = f(x_0)$. Pour $f(x) = x^2 - 3$, le point $(2, 1)$ se trouve sur le graphique parce que $2^2 - 3 = 1$, alors que le point $(1, 1)$ ne se trouve pas parce que $1^2 - 3 = -2$.

Chaque $x$ du domaine correspond à une valeur unique $f(x)$, de sorte qu’une droite verticale corresponde au graphique d’une fonction en un point *au plus*. Cette propriété nous permet de dire à partir d’un dessin si une courbe est le graphique d’une fonction. La parabole $x = y^2$ répond à la droite $x = 4$ aux deux points $(4, 2)$ et $(4, -2)$, donc ce n’est pas le graphique d’une fonction $y = f(x)$. La partie de la parabole avec $y \geq 0$, dont l’équation est $y = \sqrt{x}$, est le graphique d’une fonction.

::grafico{f="sqrt(x)" curve="t^2,t,-3,3" segmenti="4,-3,4,3" punti="4,2,pieno;4,-2,pieno" xmin=-2 xmax=8 ymin=-3 ymax=3 uguale=1 legenda="y = \sqrt{x};x = y^2" titolo="La droite $x = 4$ répond à la parabole $x = y^2$ en deux points, de sorte que la parabole n’est pas le graphique d’une fonction. La droite correspond au graphique de $y = \sqrt{x}$ à un seul point"}

:::

:::definizione{#classificazione titolo="Fonctions algébriques et transcendantales"}
Une fonction donnée par une formule est appelée **algébrique** si les seules opérations impliquant la variable $x$ dans la formule sont l’addition, la soustraction, la multiplication, la division, l’élévation à une puissance entière, et la prise de racines. Les fonctions algébriques se répartissent en trois types.

- Fonctions polynomiales, également appelées fonctions rationnelles intégrales, si $x$ n’apparaît ni dans un dénominateur ni sous un signe radical, comme dans $y = x^3 - 2x + 1$.
- Fonctions rationnelles avec un dénominateur variable, si $x$ apparaît dans le dénominateur et non sous un signe radical, comme dans $y = \dfrac{x + 1}{x^2 - 4}$.
- Fonctions radicales, si $x$ apparaît sous un signe radical, comme dans $y = \sqrt{x - 1}$ ou $y = \sqrt[3]{x^2 + x}$.

Une fonction qui n’est pas algébrique est appelée **transcendantal**. Les fonctions transcendantales comprennent des fonctions exponentielles telles que $y = 2^{x}$, des fonctions logarithmiques telles que $y = \ln(x + 1)$, des fonctions trigonométriques telles que $y = \sin x$, et des fonctions les impliquant, telles que $y = x\,e^{x}$. Le type de fonction indique les conditions à imposer pour trouver son domaine.
:::

## Déterminer le domaine de définition<span id="trouver-le-domaine"></span>

:::definizione{#dominio titolo="Ensemble de définition naturel"}
Lorsqu’une fonction est donnée uniquement par sa formule $y = f(x)$, son domaine est l’ensemble des nombres réels $x$ pour lesquels la formule donne un nombre réel. Cet ensemble est appelé **domaine naturel**, ou domaine de définition, et est désigné par $D$. Les conditions à imposer sont les suivantes.

- Chaque dénominateur doit différer de $0$.
- Le radicande d’une racine à indice pair doit être supérieur ou égal à $0$. Les racines d’indice impair n’imposent aucune restriction.
- L’argument d’un logarithme doit être supérieur à $0$.
- Dans une puissance $\big( f(x) \big)^{g(x)}$ dont l’exposant dépend de $x$, la base doit être supérieure à $0$.
- L’argument de $\tan x$ doit différer de $\dfrac{\pi}{2} + k\pi$, où $k$ est un entier. L’argument de $\arcsin x$ ou $\arccos x$ doit se situer entre $-1$ et $1$, inclusivement.

Les polynômes, les fonctions exponentielles avec une base constante positive, sinus, cosinus et arctangente sont définis pour chaque $x$. Quand il y a plusieurs conditions, elles doivent toutes tenir à la fois, donc nous résolvons un système et le domaine est l’intersection des ensembles de solutions. Par exemple, $y = \dfrac{1}{x - 2}$ a le domaine $D = \mathbb{R} \setminus \{2\}$, et $y = \sqrt{6 - 2x}$ a le domaine $D = (-\infty, 3]$ parce que $6 - 2x \geq 0$ est équivalent à $x \leq 3$.
:::

:::esempio{titolo="Domaine d’un quotient impliquant un radical"}
Pour $f(x) = \dfrac{\sqrt{x + 3}}{x^2 - 1}$, la racine carrée nécessite $x + 3 \geq 0$ et le dénominateur nécessite $x^2 - 1 \neq 0$. Les deux conditions doivent rester réunies, donc nous résolvons le système
$$
\begin{cases}
x + 3 \geq 0 \\[4pt]
x^2 - 1 \neq 0
\end{cases}
\iff
\begin{cases}
x \geq -3 \\[4pt]
x \neq -1, \quad x \neq 1 .
\end{cases}
$$
Le domaine est donc $D = [-3, -1) \cup (-1, 1) \cup (1, +\infty)$. Le nombre $-3$ appartient au domaine car $f(-3) = \dfrac{\sqrt{0}}{8} = 0$.
:::

:::esempio{titolo="Domaine d’une fonction logarithmique"}
Pour $f(x) = \ln \dfrac{x - 1}{x + 2}$, l’argument du logarithme doit être positif, donc nous résolvons l’inégalité rationnelle $\dfrac{x - 1}{x + 2} > 0$. Le numérateur est positif pour $x > 1$ et le dénominateur est positif pour $x > -2$. Une fraction est positive lorsque le numérateur et le dénominateur ont le même signe, qui se produit pour $x < -2$ et pour $x > 1$. Le domaine est donc $D = (-\infty, -2) \cup (1, +\infty)$. Le nombre $-2$ est également exclu car il fait zéro.
:::

:::attenzione
Les lois des logarithmes ne tiennent que lorsque les arguments sont positifs, donc l’application de ces lois à une formule peut produire une avec un domaine différent. La fonction $f(x) = \ln \left( x^2 \right)$ a le domaine $\mathbb{R} \setminus \{0\}$ parce que $x^2 > 0$ pour chaque $x \neq 0$, alors que la fonction $g(x) = 2 \ln x$ a le domaine $(0, +\infty)$. Par exemple, $f(-1) = \ln 1 = 0$, alors que $g(-1)$ n’existe *pas*. Les deux fonctions sont donc différentes, même si $\ln \left( x^2 \right) = 2 \ln x$ pour chaque $x > 0$.
:::

## Signe et intersections avec les axes<span id="signalisation-et-interception"></span>

:::definizione{#segno-intersezioni titolo="Zéros, signe et interception"}
Soit $f$ une fonction avec le domaine $D$. Un nombre $x_0$ dans $D$ est appelé un **zéro** de $f$ si $f(x_0) = 0$. Les zéros sont les coordonnées horizontales des points où le graphique rencontre l’axe $x$. On peut les trouver en résolvant l’équation $f(x) = 0$. Si $0$ appartient à $D$, le graphique correspond à l’axe $y$ au point $\big( 0, f(0) \big)$ et là seulement, parce que $x = 0$ correspond à une seule valeur.

Pour étudier le **signe** de $f$, nous trouvons les valeurs de $x$ dans $D$ pour lesquelles $f(x) > 0$, ce qui signifie que le graphique se trouve au-dessus de l’axe $x$ et celles pour lesquelles $f(x) < 0$, ce qui signifie que le graphique se trouve au-dessous de l’axe $x$. Pour $f(x) = x^2 - 4$, les zéros sont $-2$ et $2$ et le graphique correspond à l’axe $y$ au point $(0, -4)$. La parabole s’ouvre vers le haut, de sorte que la fonction est positive pour $x < -2$ et pour $x > 2$ et négative pour $-2 < x < 2$.
:::

:::esempio{titolo="Signe d’une fonction rationnelle"}
Considérer la fonction $f(x) = \dfrac{x^2 - x - 2}{x - 3}$, dont le domaine est $D = \mathbb{R} \setminus \{3\}$. Les facteurs de numérateur comme $(x + 1)(x - 2)$, de sorte que les zéros sont $-1$ et $2$, et le graphique répond à l’axe $x$ aux $(-1, 0)$ et $(2, 0)$. Comme $f(0) = \dfrac{-2}{-3} = \dfrac{2}{3}$, le graphique correspond à l’axe $y$ à $\left( 0, \dfrac{2}{3} \right)$.

Le signe de la fraction est tiré des signes des trois facteurs, indiqués dans le tableau. Dans chaque intervalle, le signe de $f$ est le produit des signes de cette colonne.

| | $x < -1$ | $-1 < x < 2$ | $2 < x < 3$ | $x > 3$ |
| --- | --- | --- | --- | --- |
| $x + 1$ | $-$ | $+$ | $+$ | $+$ |
| $x - 2$ | $-$ | $-$ | $+$ | $+$ |
| $x - 3$ | $-$ | $-$ | $-$ | $+$ |
| $f(x)$ | $-$ | $+$ | $-$ | $+$ |

La fonction est donc positive pour $-1 < x < 2$ et pour $x > 3$ et négative pour $x < -1$ et pour $2 < x < 3$. Dans le graphique, la droite $x = 3$ sépare deux parties de la courbe parce que le nombre $3$ n’appartient pas au domaine.

::grafico{f="(x^2-x-2)/(x-3)" punti="-1,0,pieno;2,0,pieno;0,0.667,pieno" asintoti="x=3" xmin=-4 xmax=8 ymin=-12 ymax=18 titolo="Le graphique de $f(x) = \dfrac{x^2 - x - 2}{x - 3}$ se situe au-dessus de l’axe $x$ pour $-1 < x < 2$ et pour $x > 3$ et au-dessous de l’axe $x$ sur les autres intervalles du domaine"}

:::

## Fonctions paires, impaires et périodiques<span id="fonctions-paires-impairs-et-périodiques"></span>

:::definizione{#funzioni-pari-dispari titolo="Fonctions paires et impaires"}
Soit $f$ une fonction dont le domaine $D$ est symétrique à propos de $0$, ce qui signifie que $-x$ appartient à $D$ pour chaque $x$ de $D$. La fonction est appelée

- même si $f(-x) = f(x)$ pour chaque $x$ en $D$,
- **impaire** si $f(-x) = -f(x)$ pour tout $x$ dans $D$.

La courbe d’une fonction paire est symétrique par rapport à l’axe $y$ car, chaque fois qu’elle contient le point $(x, y)$, elle contient aussi le point $(-x, y)$. Le graphique d’une fonction impair est symétrique quant à l’origine car chaque fois qu’il contient le point $(x, y)$, il contient également le point $(-x, -y)$. Les fonctions $x^2$, $x^4$, $|x|$ et $\cos x$ sont paires, et $x$, $x^3$, $\dfrac{1}{x}$ et $\sin x$ sont impairs. Une fonction impaire définie en $0$ prend la valeur $0$ en $0$ car $f(0) = -f(0)$. Pour une fonction paire ou impaire, il suffit d’étudier le cas $x \geq 0$, puis de compléter la courbe par symétrie.
:::

:::esempio{titolo="Reconnaître une fonction paire ou impaire"}
- La fonction $f(x) = x^3 - 4x$ est définie sur $\mathbb{R}$, et $f(-x) = (-x)^3 - 4\,(-x) = -x^3 + 4x = -f(x)$. La fonction $f$ est donc **impaire**.
- La fonction $g(x) = \dfrac{x^2}{x^2 + 1}$ est définie sur $\mathbb{R}$, et $g(-x) = \dfrac{(-x)^2}{(-x)^2 + 1} = \dfrac{x^2}{x^2 + 1} = g(x)$. Donc $g$ est pair.
- Pour la fonction $h(x) = x^2 + x$ nous avons $h(1) = 2$ et $h(-1) = 0$. Comme $h(-1) \neq h(1)$, la fonction n’est pas paire. Comme $h(-1) \neq -h(1)$, elle n’est pas impaire non plus.
:::

:::attenzione
Une fonction qui vaut $0$ en $0$ n’est *pas* nécessairement impaire. Pour $f(x) = x^2 - 2x$, nous avons $f(0) = 0$, mais $f(1) = -1$ et $f(-1) = 3$. Puisque $f(-1) \neq -f(1)$, la fonction n’est pas impaire.
:::

:::definizione{#funzioni-periodiche titolo="Fonctions périodiques"}
Une fonction $f$ avec le domaine $D$ est appelée **périodique** s’il y a un nombre $T > 0$ tel que, pour chaque $x$ dans $D$, le nombre $x + T$ appartient également à $D$ et
$$
f(x + T) = f(x) .
$$
Le plus petit nombre $T > 0$ avec cette propriété est appelé la **période** de la fonction. Le graphique d’une fonction périodique se répète sur des intervalles de longueur $T$, donc il suffit du dessiner sur un intervalle comme $[0, T]$ puis du répéter. Les fonctions $\sin x$ et $\cos x$ ont la période $2\pi$, et la fonction $\tan x$ a la période $\pi$.

Un autre exemple est la fonction *partie fractionnée* $y = x - [x]$, où $[x]$ est la partie entière de $x$, c’est-à-dire la plus grande entier inférieure ou égale à $x$. Par exemple, $[2.7] = 2$ et $[-0.5] = -1$, de sorte que la partie fractionnelle est $0.7$ à $2.7$ et $0.5$ à $-0.5$. Cette fonction a la période $1$.

::grafico{linee="-3,0 -2,1;-2,0 -1,1;-1,0 0,1;0,0 1,1;1,0 2,1;2,0 3,1" punti="-3,0,pieno;-2,0,pieno;-1,0,pieno;0,0,pieno;1,0,pieno;2,0,pieno;-2,1,vuoto;-1,1,vuoto;0,1,vuoto;1,1,vuoto;2,1,vuoto;3,1,vuoto" xmin=-3 xmax=3 ymin=-1 ymax=2 uguale=1 titolo="La fonction fractionnaire $y = x - [x]$ est périodique avec la période $1$, de sorte que son graphique entre $0$ et $1$ répète entre chaque paire d’entiers consécutifs"}

:::

:::teorema{#periodo-sin-kx titolo="Périodes de fonctions trigonométriques avec argument kx"}
Soit $k > 0$. Les fonctions $\sin (kx)$ et $\cos (kx)$ ont la période $\dfrac{2\pi}{k}$, et la fonction $\tan (kx)$ a la période $\dfrac{\pi}{k}$. Pour le sinus, ceci découle du calcul
$$
\sin \left( k \left( x + \frac{2\pi}{k} \right) \right) = \sin (kx + 2\pi) = \sin (kx) ,
$$
et le même argument s’applique à le cosinus et à la tangente. Par exemple, $\sin (3x)$ a la période $\dfrac{2\pi}{3}$, et $\tan \dfrac{x}{2}$ a la période $\dfrac{\pi}{\frac{1}{2}} = 2\pi$.

Si deux fonctions périodiques ont des périodes $T_1$ et $T_2$ et un nombre $T$ est un multiple de $T_1$ et $T_2$, alors leur somme satisfait également $f(x + T) = f(x)$. La fonction $y = \sin (2x) + \cos (3x)$ est la somme de deux fonctions avec les périodes $\pi$ et $\dfrac{2\pi}{3}$. Le nombre $2\pi$ est égal à la fois à $2 \cdot \pi$ et $3 \cdot \dfrac{2\pi}{3}$ et est le multiple le moins commun des deux périodes. Dans ce cas, $2\pi$ est la période de la somme.
:::

## Fonctions croissantes et décroissantes

:::definizione{#funzioni-monotone titolo="Fonctions croissantes et décroissantes"}
Soit $f$ une fonction définie sur un intervalle $I$. La fonction est appelée

- **croissante** sur $I$ si, pour chaque $x_1$ et $x_2$ dans $I$ avec $x_1 < x_2$, nous avons $f(x_1) < f(x_2)$,
- **décroissante** sur $I$ si, pour chaque $x_1$ et $x_2$ dans $I$ avec $x_1 < x_2$, nous avons $f(x_1) > f(x_2)$.

Une fonction croissante préserve donc l’ordre des nombres, et une fonction décroissante l’inverse. En suivant le graphique de gauche à droite, une fonction croissante augmente et une fonction décroissante diminue. Lorsque les inégalités entre les valeurs sont non-strictes, $f(x_1) \leq f(x_2)$ ou $f(x_1) \geq f(x_2)$, la fonction augmente ou diminue *au sens faible*. Pour distinguer les cas, les fonctions de la définition sont également appelées strictement croissantes ou décroissante stricte. Une fonction qui augmente ou diminue sur $I$ est appelée **monotone** sur $I$.

Par exemple, $f(x) = 3x - 2$ augmente sur $\mathbb{R}$. En effet, si $x_1 < x_2$, se multipliant par $3$ donne $3x_1 < 3x_2$, et soustrayant $2$ donne $f(x_1) < f(x_2)$. Dans le chapitre sur les théorèmes de calcul différentiel, on retrouve les intervalles sur lesquels une fonction augmente ou diminue par rapport au signe de sa dérivée.
:::

:::esempio{titolo="Monotonicité de la fonction réciproque"}
La fonction $f(x) = \dfrac{1}{x}$ diminue sur l’intervalle $(0, +\infty)$. Soit $0 < x_1 < x_2$. Alors
$$
f(x_1) - f(x_2) = \frac{1}{x_1} - \frac{1}{x_2} = \frac{x_2 - x_1}{x_1\,x_2} > 0 ,
$$
parce que le numérateur et le dénominateur sont positifs. Ainsi, $f(x_1) > f(x_2)$. Le même calcul montre que $f$ diminue également sur $(-\infty, 0)$ car, pour $x_1 < x_2 < 0$, le produit $x_1\,x_2$ est toujours positif.
:::

:::attenzione
Une fonction qui diminue à deux intervalles distincts n’a *pas* besoin de diminuer sur leur union. La fonction $\dfrac{1}{x}$ diminue sur $(-\infty, 0)$ et sur $(0, +\infty)$, mais $-1 < 1$ et $f(-1) = -1 < 1 = f(1)$. $\dfrac{1}{x}$ ne diminue donc pas sur son domaine $\mathbb{R} \setminus \{0\}$.
:::

## Fonctions injectives, surjectives et bijectives

:::definizione{#iniettiva-suriettiva titolo="Fonctions injectives, surjectives et bijectives"}
Soit $f : A \to B$.

- $f$ est **injective** si différents éléments de $A$ ont des images différentes, c’est-à-dire si $x_1 \neq x_2$ implique $f(x_1) \neq f(x_2)$. Chaque élément de $B$ possède *au plus* une préimage.
- $f$ est **surjectif** si chaque élément de $B$ a une préimage *au moins*, c’est-à-dire si l’image est égale au ensemble d’arrivée.
- $f$ est **bijectif**, ou une correspondance un à un, si elle est à la fois injective et surjective, c’est-à-dire si chaque élément de $B$ a une préimage *exactement un*.

En termes de graphique, $f$ est injective si chaque droite horizontale $y = k$, avec $k$ dans $B$, répond au graphique au plus une fois, et il est surjectif si chaque droite correspond au moins une fois. La fonction $f : \mathbb{R} \to \mathbb{R}$ avec $f(x) = x^2$ n’est pas injective car $f(-2) = f(2) = 4$, et elle n’est pas surjective parce que le nombre $-1$ n’est pas le carré d’un nombre réel. La même formule, avec domaine et ensemble d’arrivée égal à $[0, +\infty)$, définit une fonction bijective. Les trois propriétés dépendent donc du choix du domaine et du ensemble d’arrivée et aident à déterminer si une fonction a une inverse.

::grafico{f="x^2;4" punti="-2,4,pieno;2,4,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 legenda="y = x^2;y = 4" titolo="La droite $y = 4$ coupe la courbe de $y = x^2$ en deux points. La fonction $x^2$ n’est donc pas injective sur $\mathbb{R}$. Les droites $y = k$ avec $k < 0$ ne correspondent pas au graphique"}

:::

:::teorema{#monotona-iniettiva titolo="Toute fonction strictement monotone est injective"}
Si $f$ est strictement croissante ou strictement décroissante sur un intervalle $I$, alors $f$ est injective sur $I$. En effet, si $x_1 \neq x_2$, l’un des deux nombres est inférieur à l’autre, disons $x_1 < x_2$. Si $f$ augmente, alors $f(x_1) < f(x_2)$, et si elle diminue, alors $f(x_1) > f(x_2)$. Dans les deux cas, $f(x_1) \neq f(x_2)$.

Le théorème nous permet d’établir l’injectivité sans résoudre les équations. Par exemple, $y = x^3$ et $y = 2^{x}$ sont strictement croissantes sur $\mathbb{R}$ et sont donc injectives sur $\mathbb{R}$.
:::

:::attenzione
Une fonction injective n’est *pas* nécessairement monotone. La fonction $\dfrac{1}{x}$ est injective sur son domaine puisque $\dfrac{1}{x_1} = \dfrac{1}{x_2}$ implique $x_1 = x_2$, mais elle n’est pas monotone sur $\mathbb{R} \setminus \{0\}$. Il ne diminue pas parce que $-1 < 1$ et $f(-1) = -1 < 1 = f(1)$, et il n’augmente pas parce que $1 < 2$ et $f(1) = 1 > \dfrac{1}{2} = f(2)$.
:::

## Fonctions réciproques et composées

:::definizione{#funzione-inversa titolo="Fonction réciproque"}
Soit $f : A \to B$ bijectif. Ensuite, chaque $y$ de $B$ possède exactement une préimage $x$ de $A$. La **fonction réciproque** de $f$ est la fonction $f^{-1} : B \to A$ qui assigne à chaque $y$ de $B$ sa préimage :
$$
f^{-1}(y) = x \iff f(x) = y .
$$
Pour trouver une formule pour $f^{-1}$, résolvez l’équation $y = f(x)$ pour $x$, puis échangez les deux lettres afin que la variable indépendante soit appelée à nouveau $x$. Pour $f(x) = 2x + 6$, de $\mathbb{R}$ à $\mathbb{R}$, l’équation $y = 2x + 6$ donne $x = \dfrac{y - 6}{2}$, donc
$$
f^{-1}(x) = \frac{x - 6}{2} .
$$
Comme un chèque, $f(1) = 8$ et $f^{-1}(8) = \dfrac{8 - 6}{2} = 1$. Appliquer $f$ puis $f^{-1}$ retourne toujours le numéro d’origine.
:::

:::attenzione
Le symbole $f^{-1}$ indique la fonction réciproque, qui diffère de la fonction réciproque $\dfrac{1}{f(x)}$. Pour $f(x) = 2x + 6$, nous avons $f^{-1}(8) = 1$, alors que $\dfrac{1}{f(8)} = \dfrac{1}{22}$.
:::

:::teorema{#grafico-inversa titolo="Courbe de la fonction réciproque"}
Le graphique de $f^{-1}$ est le reflet du graphique de $f$ sur la droite qui sépare les premier et troisième quadrants, à savoir $y = x$. En effet, le point $(a, b)$ se trouve sur le graphique de $f$ si et seulement si $f(a) = b$, ou équivalent si et seulement si $f^{-1}(b) = a$, ce qui signifie que le point $(b, a)$ se trouve sur le graphique de $f^{-1}$. Les points $(a, b)$ et $(b, a)$ sont des reflets les uns des autres à travers la droite $y = x$.

La fonction $f(x) = x^2$ avec domaine et ensemble d’arrivée $[0, +\infty)$ est bijective, et l’équation $y = x^2$ avec $x \geq 0$ donne $x = \sqrt{y}$. Par conséquent, $f^{-1}(x) = \sqrt{x}$. Le point $(2, 4)$ se trouve sur le graphique de $x^2$ et le point $(4, 2)$ se trouve sur le graphique de $\sqrt{x}$.

::grafico{f="x^2+0*sqrt(x);sqrt(x)" punti="2,4,pieno;4,2,pieno" segmenti="-1,-1,5,5;2,4,4,2" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda="y = x^2 \text{ avec } x \geq 0;y = \sqrt{x}" titolo="Les graphiques de $y = x^2$ avec $x \geq 0$ et son inverse $y = \sqrt{x}$ sont des reflets les uns des autres à travers la droite $y = x$. Les points $(2, 4)$ et $(4, 2)$ correspondent à cette réflexion"}

:::

:::osservazione{#restrizione titolo="Réciproque d’une restriction de fonction"}
Une fonction qui n’est pas injective n’a pas d’inverse, mais par le théorème sur les fonctions monotone, sa restriction à un intervalle où il est strictement monotone est injective. Restreindre le ensemble d’arrivée à l’image donne aussi une fonction bijective, qui a un inverse.

- $y = x^2$ limité à $[0, +\infty)$ a inversement $y = \sqrt{x}$.
- $y = \sin x$ limité à $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, avec le ensemble d’arrivée $[-1, 1]$, a inversement $y = \arcsin x$. Par exemple, $\arcsin \dfrac{1}{2} = \dfrac{\pi}{6}$ parce que $\sin \dfrac{\pi}{6} = \dfrac{1}{2}$ et $\dfrac{\pi}{6}$ appartiennent à l’intervalle.
- $y = \tan x$ limité à $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ a inversement $y = \arctan x$, défini sur $\mathbb{R}$.
:::

:::definizione{#funzione-composta titolo="Fonction composée"}
Soient $f$ et $g$ deux fonctions. La **Fonction composite** $f \circ g$, se lisant comme suit : « $f$ composé de $g$ », est obtenu en appliquant d’abord $g$ puis $f$ :
$$
(f \circ g)(x) = f\big( g(x) \big) .
$$
La fonction $g$ est appelée la fonction interne et $f$ la fonction externe. Le domaine de $f \circ g$ est composé des nombres $x$ dans le domaine de $g$ pour lesquels $g(x)$ appartient au domaine de $f$.

Pour $f(x) = \sqrt{x}$ et $g(x) = x - 1$, nous avons $(f \circ g)(x) = \sqrt{x - 1}$ avec le domaine $[1, +\infty)$, et $(g \circ f)(x) = \sqrt{x} - 1$ avec le domaine $[0, +\infty)$. Les deux composites sont différents, de sorte que l’ordre de composition change le résultat. Une fonction comme $y = \ln \left( x^2 + 1 \right)$ peut être écrite comme une composition de $g(x) = x^2 + 1$ et $f(x) = \ln x$. Cette décomposition est utilisée pour trouver sa dérivée, comme le montre le chapitre sur les dérivées.
:::

## Graphiques des fonctions élémentaires

:::definizione{#potenze-radici titolo="Puissances et racines"}
Soit $n$ un nombre naturel avec $n \geq 2$. La fonction de puissance $y = x^n$ est définie sur $\mathbb{R}$ et son graphique passe par $(0, 0)$ et $(1, 1)$.

- Si $n$ est pair, la fonction est pair, diminue sur $(-\infty, 0]$ et augmente sur $[0, +\infty)$, et a une image de $[0, +\infty)$. Son graphique passe par $(-1, 1)$.
- Si $n$ est impair, la fonction est impair, augmente sur $\mathbb{R}$, et a une image $\mathbb{R}$. Son graphique passe par $(-1, -1)$.

Pour $0 < x < 1$, les puissances diminuent à mesure que l’exposant augmente, et pour $x > 1$ ils augmentent. Par exemple, $0.5^2 = 0.25$ et $0.5^3 = 0.125$, alors que $2^2 = 4$ et $2^3 = 8$.

La fonction **racine** $y = \sqrt[n]{x}$ est l’inverse de la fonction de puissance $x^n$. Si $n$ est pair, la racine est définie sur $[0, +\infty)$ et c’est la réciproque de la restriction de $x^n$ à $[0, +\infty)$. Si $n$ est impair, la racine est définie sur $\mathbb{R}$. Par exemple, $\sqrt[3]{-8} = -2$ parce que $(-2)^3 = -8$. La fonction $y = \dfrac{1}{x}$ a le domaine $\mathbb{R} \setminus \{0\}$, et son graphique est une hyperbole rectangulaire centrée à l’origine.

::grafico{f="x^2;x^3" punti="1,1,pieno;-1,1,pieno;-1,-1,pieno;0,0,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="y = x^2;y = x^3" titolo="Courbes de la fonction paire $y = x^2$ et de la fonction impaire $y = x^3$. Entre $0$ et $1$ le cube est inférieur au carré, et au-delà de $1$ il est plus grand"}

:::

:::definizione{#esponenziali-logaritmi titolo="Fonctions exponentielles et logarithmiques"}
Soit $a > 0$ avec $a \neq 1$. La fonction **exponentielle** $y = a^{x}$ est définie sur $\mathbb{R}$, a une image $(0, +\infty)$, et son graphique passe par $(0, 1)$ et $(1, a)$. Il augmente si $a > 1$ et diminue si $0 < a < 1$.

La fonction **logarithmique** $y = \log_a x$ est l’inverse de la fonction exponentielle avec la base $a$. Elle est définie sur $(0, +\infty)$, a une image $\mathbb{R}$, et son graphique passe par $(1, 0)$ et $(a, 1)$. Il augmente si $a > 1$ et diminue si $0 < a < 1$. Par le théorème sur le graphique d’une fonction réciproque, les graphiques de $a^{x}$ et $\log_a x$ sont des reflets les uns des autres sur $y = x$. La base la plus courante est le nombre $e \approx 2.718$, et le logarithme avec la base $e$ est indiqué par $\ln x$.

Par exemple, $2^{3} = 8$ et $2^{-1} = \dfrac{1}{2}$, donc $\log_2 8 = 3$ et $\log_2 \dfrac{1}{2} = -1$.

::grafico{f="2^x;log(x)/log(2)" punti="0,1,pieno;1,2,pieno;1,0,pieno;2,1,pieno" segmenti="-3,-3,5,5" xmin=-3 xmax=5 ymin=-3 ymax=5 uguale=1 legenda="y = 2^{x};y = \log_2 x" titolo="Les graphiques de $y = 2^{x}$ et $y = \log_2 x$ sont des reflets les uns des autres sur $y = x$, et le point $(1, 2)$ du premier graphique correspond à $(2, 1)$ du second"}

:::

:::definizione{#funzioni-goniometriche titolo="Fonctions trigonométriques"}
Avec $x$ mesuré en radians, les fonctions $y = \sin x$ et $y = \cos x$ sont définies sur $\mathbb{R}$ et ont une image $[-1, 1]$ et une période $2\pi$. Le sinus est impair et s’annule en $x = k\pi$. Le cosinus est pair et s’annule en $x = \dfrac{\pi}{2} + k\pi$, où $k$ est un entier.

La fonction $y = \tan x$ est définie pour $x \neq \dfrac{\pi}{2} + k\pi$, a une image $\mathbb{R}$ et la période $\pi$, est impair, et s’annule à $x = k\pi$. Par exemple, $\sin \dfrac{\pi}{6} = \dfrac{1}{2}$, $\cos \pi = -1$ et $\tan \dfrac{\pi}{4} = 1$.

Pour chaque $x$, nous avons $\cos x = \sin \left( x + \dfrac{\pi}{2} \right)$, donc le graphique de cosinus est obtenu en déplaçant le graphique de sinus $\dfrac{\pi}{2}$ vers la gauche.

::grafico{f="sin(x);cos(x)" punti="0,0,pieno;1.571,1,pieno;0,1,pieno" xmin=-8 xmax=8 ymin=-2 ymax=2 legenda="y = \sin x;y = \cos x" titolo="Les graphiques des $y = \sin x$ et $y = \cos x$ ont la période $2\pi$. Le maximum de sinus à $x = \dfrac{\pi}{2}$ correspond au maximum de cosinus à $x = 0$"}

:::

## Transformations géométriques des courbes

:::teorema{#traslazioni titolo="Translations"}
Soit $y = f(x)$ une fonction, et soit $a$ et $b$ être des nombres réels.

- Le graphique de $y = f(x - a)$ est obtenu en déplaçant le graphique de $f$ horizontalement par $a$, à droite si $a > 0$ et à gauche si $a < 0$.
- Le graphique de $y = f(x) + b$ est obtenu en déplaçant le graphique de $f$ verticalement par $b$, vers le haut si $b > 0$ et vers le bas si $b < 0$.

Pour la première règle, si le point $(x_0, y_0)$ se trouve sur le graphique de $f$, alors le point $(x_0 + a, y_0)$ se trouve sur le graphique de $f(x - a)$ parce que $f\big( (x_0 + a) - a \big) = f(x_0) = y_0$. Pour la deuxième règle, il suffit d’ajouter $b$ à chaque coordonnée verticale.

Par exemple, remplir le carré donne $y = x^2 - 4x + 5 = (x - 2)^2 + 1$. Le graphique est donc la parabole $y = x^2$ décalée $2$ vers la droite et $1$ vers le haut, et son sommet est le point $(2, 1)$.

::grafico{f="x^2;(x-2)^2+1" punti="0,0,pieno;2,1,pieno,V" vettori="0,0,2,1" xmin=-3 xmax=5 ymin=-1 ymax=7 legenda="y = x^2;y = (x - 2)^2 + 1" titolo="La parabole $y = (x - 2)^2 + 1$ est obtenue à partir de $y = x^2$ par la translation qui prend l’origine au sommet $V(2, 1)$"}

:::

:::attenzione
Dans une translation horizontale, le signe à l’intérieur de l’argument est opposé à la direction du changement. Le graphique de $y = \sqrt{x + 3}$ est le graphique de $\sqrt{x}$ déplacé $3$ vers le *gauche* parce que $x + 3 = x - (-3)$. En effet, son domaine est $[-3, +\infty)$ et le graphique commence à $(-3, 0)$.
:::

:::teorema{#simmetrie titolo="Réflexions à travers les axes et à travers l’origine"}
Soit $y = f(x)$ une fonction.

- Le graphique de $y = f(-x)$ est le reflet du graphique de $f$ dans l’axe $y$.
- Le graphique de $y = -f(x)$ est le reflet du graphique de $f$ dans l’axe $x$.
- Le graphique de $y = -f(-x)$ est le reflet du graphique de $f$ à l’origine.

En effet, si $(x_0, y_0)$ se trouve sur le graphique de $f$, alors $(-x_0, y_0)$, $(x_0, -y_0)$ et $(-x_0, -y_0)$ se trouvent sur les graphiques respectifs. Par exemple, le graphique de $y = 2^{-x} = \left( \dfrac{1}{2} \right)^{x}$ est le reflet du graphique de $2^{x}$ dans l’axe $y$. Le point $(1, 2)$ sur le graphique de $2^{x}$ correspond à $(-1, 2)$ parce que $2^{-(-1)} = 2$. Le graphique de $y = -\ln x$ est le reflet de celui de $\ln x$ dans l’axe $x$.
:::

:::teorema{#dilatazioni titolo="Changements d’échelle"}
Soit $y = f(x)$ une fonction et laissez $k > 0$.

- Le graphique de $y = k\,f(x)$ est obtenu en multipliant par $k$ les coordonnées verticales des points sur le graphique de $f$. Pour $k > 1$, cela donne un étirement vertical, et pour $0 < k < 1$ une compression verticale.
- Le graphique de $y = f(kx)$ est obtenu en divisant par $k$ les coordonnées horizontales des points sur le graphique de $f$. Pour $k > 1$, cela donne une compression horizontale, et pour $0 < k < 1$ un étirement horizontal.

La deuxième règle suit parce que si $(x_0, y_0)$ se trouve sur le graphique de $f$, alors $f\left( k \cdot \dfrac{x_0}{k} \right) = f(x_0) = y_0$, donc le point $\left( \dfrac{x_0}{k}, y_0 \right)$ se trouve sur le graphique de $f(kx)$. Par exemple, $y = 3 \sin x$ a une image $[-3, 3]$ et une période $2\pi$, alors que $y = \sin (2x)$ a une image $[-1, 1]$ et une période $\pi$. Le maximum de $\sin x$ à $x = \dfrac{\pi}{2}$ devient, pour $\sin (2x)$, un maximum à $x = \dfrac{\pi}{4}$.

::grafico{f="sin(x);sin(2*x)" punti="1.571,1,pieno;0.785,1,pieno" xmin=-1 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x;y = \sin (2x)" titolo="Le graphique de $y = \sin (2x)$ est obtenu à partir du graphique de $y = \sin x$ en réduisant de moitié les coordonnées horizontales, de sorte que la période passe de $2\pi$ à $\pi$"}

:::

:::teorema{#valore-assoluto titolo="Graphiques comportant une valeur absolue"}
Soit $y = f(x)$ une fonction.

- Le graphique de $y = |f(x)|$ est en accord avec le graphique de $f$ où que ce soit $f(x) \geq 0$. Partout où $f(x) < 0$, c’est la réflexion du graphique de $f$ à travers l’axe $x$. Cela découle de la définition de la valeur absolue, puisque $|f(x)| = f(x)$ si $f(x) \geq 0$ et $|f(x)| = -f(x)$ si $f(x) < 0$.
- Le graphique de $y = f(|x|)$ est en accord avec le graphique de $f$ pour $x \geq 0$. La fonction $f(|x|)$ est paire car $|-x| = |x|$. Pour $x < 0$, on obtient donc la courbe en prenant le symétrique par rapport à l’axe $y$ de la partie correspondant à $x \geq 0$.

Par exemple, $f(x) = x^2 - 4x + 3 = (x - 1)(x - 3)$ est négatif pour $1 < x < 3$ et a sa valeur minimale $-1$ au sommet $(2, -1)$. Dans le graphique de $y = \left| x^2 - 4x + 3 \right|$, l’arc entre $1$ et $3$ est remplacé par sa réflexion à travers l’axe $x$ et le sommet devient le point $(2, 1)$. Le graphique de $y = x^2 - 4|x| + 3$ est en accord avec la parabole pour $x \geq 0$ et, par symétrie, il relie l’axe $x$ aux quatre points avec les coordonnées horizontales $-3$, $-1$, $1$ et $3$.

::grafico{f="abs(x^2-4*x+3);x^2-4*x+3" punti="2,1,pieno;2,-1,vuoto;1,0,pieno;3,0,pieno" xmin=-2 xmax=6 ymin=-2 ymax=6 legenda="y = \left| x^2 - 4x + 3 \right|;y = x^2 - 4x + 3" titolo="Le graphique de $y = \left| x^2 - 4x + 3 \right|$ est obtenu à partir de la parabole en reflétant l’arc entre $x = 1$ et $x = 3$ situé sous l’axe $x$"}

:::

:::esempio{titolo="Une suite de transformations"}
Pour dessiner le graphique de $y = \left| \ln (x - 1) \right|$, commencez par le graphique de $\ln x$.

- Le graphique de $y = \ln (x - 1)$ est le graphique de $\ln x$ déplacé $1$ à droite. Le domaine devient $(1, +\infty)$ et le zéro se déplace de $x = 1$ à $x = 2$.
- La fonction $\ln (x - 1)$ est négative pour $1 < x < 2$ car sur cet intervalle, l’argument $x - 1$ se situe entre $0$ et $1$. Dans le graphique de $\left| \ln (x - 1) \right|$, l’arc avec $1 < x < 2$ est donc remplacé par sa réflexion à travers l’axe $x$.

La fonction résultante est supérieure ou égale à $0$ dans tout son domaine, s’annule uniquement à $x = 2$, et, par exemple, prend la valeur $\left| \ln \dfrac{1}{2} \right| = \ln 2$ à $x = \dfrac{3}{2}$ et la valeur $\ln 2$ à $x = 3$.

::grafico{f="abs(log(x-1));log(x-1)" punti="2,0,pieno;1.5,0.693,pieno;3,0.693,pieno" asintoti="x=1" xmin=-1 xmax=7 ymin=-3 ymax=3 legenda="y = \left| \ln (x - 1) \right|;y = \ln (x - 1)" titolo="Le graphique de $y = \left| \ln (x - 1) \right|$ est obtenu en déplaçant le graphique de $\ln x$ par $1$ vers la droite, puis en réfléchissant à travers l’axe $x$ l’arc avec $1 < x < 2$"}

:::
