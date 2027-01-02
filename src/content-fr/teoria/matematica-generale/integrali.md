---
titolo: "Calcul intégral et applications économiques"
sommario: "Déterminer des primitives à l’aide des intégrales usuelles, du changement de variable, de l’intégration par parties et de la décomposition en éléments simples. Définir l’intégrale définie et la fonction intégrale, énoncer le théorème de la moyenne pour les intégrales et le théorème fondamental de l’analyse. Utiliser des intégrales pour calculer des aires, des coûts totaux, des surplus et des valeurs actuelles."
---

## Primitives et intégrale indéfinie

:::definizione{#primitiva titolo="Primitive"}
La dérivation donne la pente de la tangente à la courbe d’une fonction. On effectue ici l’opération inverse en cherchant une fonction dont on connaît la dérivée. Soit $f$ une fonction définie sur un intervalle $I$. Une fonction $F$ dérivable sur $I$ est une **primitive** de $f$ sur $I$ si
$$
F'(x) = f(x) \qquad \text{pour tout } x \in I .
$$
Par exemple, $F(x) = x^3$ est une primitive de $f(x) = 3x^2$ sur $\mathbb{R}$ parce que $\left( x^3 \right)' = 3x^2$. Les fonctions $x^3 + 5$ et $x^3 - 2$ sont également des primitives de $3x^2$ parce que la dérivée d’une constante est zéro. Une fonction avec une primitive a donc infiniment beaucoup.
:::

::::teorema{#primitive-di-una-funzione titolo="Primitives d’une même fonction"}
Soit $F$ une primitive de $f$ sur l’intervalle $I$. Ensuite, les primitives de $f$ sur $I$ sont *précisément* les fonctions
$$
F(x) + c, \qquad c \in \mathbb{R} .
$$
Les graphiques des primitives sont des translations verticales les uns des autres, et la constante est fixée en attribuant la valeur à un point. La primitive de $2x$ qui vaut $3$ à $x = 1$ est $x^2 + c$ avec $1 + c = 3$, c’est-à-dire $x^2 + 2$.

::grafico{f="x^2;x^2+2" segmenti="1,1,1,3;-1.5,2.25,-1.5,4.25" punti="1,3,pieno" xmin=-3 xmax=3 ymin=-1 ymax=9 legenda="y = x^2;y = x^2 + 2" titolo="Deux primitives de $2x$. Les graphiques de $x^2$ et $x^2 + 2$ sont des unités $2$ séparées verticalement pour chaque $x$, avec la même pente à chaque coordonnées x. Le point $(1, 3)$ identifie le graphique de $x^2 + 2$"}

:::dimostrazione
Chaque fonction $F + c$ est une primitive de $f$, car $(F + c)' = F' + 0 = f$.

Inversement, laissez $G$ être un autre primitive de $f$ sur $I$ et laissez $H = G - F$. La fonction $H$ est dérivable sur $I$ et
$$
H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0 \qquad \text{pour tout } x \in I .
$$
Puisque $I$ est un intervalle, par le théorème sur le **signe de la dérivée et de la monotonicité**, la fonction $H$ est constante sur $I$. Il y a donc $c \in \mathbb{R}$ avec $H(x) = c$ pour chaque $x \in I$, c’est-à-dire $G(x) = F(x) + c$.
:::
::::

:::richiamo{titolo="Signe de la dérivée et sens de variation"}
Si $f$ est dérivable sur les intervalles $I$ et $f'(x) = 0$ pour chaque $x \in I$, alors $f$ est constant sur $I$.
:::

:::definizione{#integrale-indefinito titolo="Intégrale indéfinie"}
L’**intégrale indéfinie** de $f$ est l’ensemble de tous ses primitives, et il est écrit
$$
\int f(x)\,dx = F(x) + c ,
$$
où $F$ est une primitive et $c$ est une constante arbitraire. La fonction $f$ est la **intégrande**, et $dx$ indique la variable d’intégration. Les règles pour différencier une somme et un multiple constant donnent **linéarité** pour $h, k \in \mathbb{R}$.
$$
\int \big( h\,f(x) + k\,g(x) \big)\,dx = h \int f(x)\,dx + k \int g(x)\,dx .
$$
Par exemple, $\displaystyle\int \left( 3x^2 - 4x + 5 \right) dx = x^3 - 2x^2 + 5x + c$, comme on peut le vérifier en différenciant le résultat. La différenciation peut être utilisée pour vérifier toute intégrale indéfinie.
:::

## Intégrales usuelles

:::teorema{#integrali-immediati titolo="Intégrales usuelles"}
La révision des formules dérivées pour les fonctions élémentaires donne les intégrales suivantes sur les intervalles où les fonctions sont définies.

| $f(x)$ | $\displaystyle\int f(x)\,dx$ |
| --- | --- |
| $x^{a}$, avec $a \neq -1$ | $\dfrac{x^{a + 1}}{a + 1} + c$ |
| $\dfrac{1}{x}$ | $\ln \lvert x \rvert + c$ |
| $e^{x}$ | $e^{x} + c$ |
| $a^{x}$, avec $a > 0$ et $a \neq 1$ | $\dfrac{a^{x}}{\ln a} + c$ |
| $\sin x$ | $-\cos x + c$ |
| $\cos x$ | $\sin x + c$ |

La valeur absolue dans la primitive de $\dfrac{1}{x}$ est nécessaire pour $x < 0$, puisque pour $x < 0$, nous avons $\big( \ln(-x) \big)' = \dfrac{-1}{-x} = \dfrac{1}{x}$. La règle de la puissance d’intégration s’applique aux racines et aux réciproques une fois qu’elles sont écrites comme des puissances.
$$
\int \left( \sqrt{x} + \frac{1}{x^2} \right) dx
= \int \left( x^{\frac{1}{2}} + x^{-2} \right) dx
= \frac{2}{3}\,x^{\frac{3}{2}} - \frac{1}{x} + c .
$$
:::

:::teorema{#integrali-forma-composta titolo="Intégrales usuelles de fonctions composées"}
Soit $g$ une fonction dérivable sur un intervalle. La règle de la chaîne donne les formules suivantes.
$$
\int g(x)^{a}\,g'(x)\,dx = \frac{g(x)^{a + 1}}{a + 1} + c \quad (a \neq -1),
\qquad
\int \frac{g'(x)}{g(x)}\,dx = \ln \lvert g(x) \rvert + c,
\qquad
\int e^{g(x)}\,g'(x)\,dx = e^{g(x)} + c .
$$
Ces formes s’appliquent lorsque l’intégrande contient une fonction $g$ et un facteur proportionnel à sa dérivée $g'$. Un multiplicateur constant explique toute différence. Par exemple,
$$
\int \frac{2x}{x^2 + 3}\,dx = \ln\left( x^2 + 3 \right) + c,
\qquad
\int x \left( x^2 + 1 \right)^3 dx = \frac{1}{2} \int 2x \left( x^2 + 1 \right)^3 dx = \frac{\left( x^2 + 1 \right)^4}{8} + c ,
$$
et la valeur absolue est omise dans le premier cas parce que $x^2 + 3 > 0$. Dans la deuxième intégrale, le facteur $2$ de la dérivée de $x^2 + 1$ est manquant, donc nous multiplions et nous diviseons par $2$. Avec $g(x) = 3x$ nous obtenons également $\displaystyle\int e^{3x}\,dx = \dfrac{e^{3x}}{3} + c$.
:::

## Intégration par substitution et par parties

:::teorema{#integrazione-per-sostituzione titolo="Intégration par changement de variable"}
Soit $f$ une fonction continu, et soit $\varphi$ inversible et continuellement dérivable. Ensuite, la substitution $x = \varphi(t)$ donne
$$
\int f(x)\,dx = \int f\big( \varphi(t) \big)\,\varphi'(t)\,dt ,
$$
Retour à la variable $x$ en utilisant la fonction réciproque $t = \varphi^{-1}(x)$. Dans la pratique, une nouvelle variable $t$ est choisie pour simplifier l’intégrande. Les deux $x$ et $dx = \varphi'(t)\,dt$ sont exprimés en termes de $t$ avant l’intégration, puis la variable originale est remplacée. La formule découle de la règle de la chaîne. Si $G(t)$ est une primitive du côté droit, la dérivée de $G\big( \varphi^{-1}(x) \big)$ est $f(x)$. Par exemple, la substitution $t = \sqrt{x}$ donne $x = t^2$ et $dx = 2t\,dt$, donc pour $x > 0$
$$
\int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx = \int \frac{e^{t}}{t}\,2t\,dt = 2 \int e^{t}\,dt = 2\,e^{\sqrt{x}} + c .
$$
:::

::::teorema{#integrazione-per-parti titolo="Intégration par parties"}
Soit les valeurs $f$ et $g$ être dérivables avec les dérivées continus. Alors
$$
\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx .
$$
Le facteur $g'$ est le *facteur à intégrer* car une primitive est nécessaire. Le facteur $f$ est le *facteur de différenciation* parce que sa dérivée est nécessaire. La formule est utile lorsque $f'$ est plus simple que $f$, comme avec les polynômes et $\ln x$, et $g'$ a une primitive simple, comme avec $e^{x}$. Par exemple, avec $f(x) = x$ et $g'(x) = e^{x}$,
$$
\int x\,e^{x}\,dx = x\,e^{x} - \int e^{x}\,dx = (x - 1)\,e^{x} + c .
$$
Pour $\displaystyle\int \ln x\,dx$, nous choisissons $f(x) = \ln x$ et $g'(x) = 1$, et nous obtenons $x \ln x - \displaystyle\int x \cdot \dfrac{1}{x}\,dx = x \ln x - x + c$.

:::dimostrazione
La règle de produit donne $(f g)' = f' g + f g'$, donc $f g$ est une primitive de $f' g + f g'$. L’intégration des deux côtés et l’utilisation de la linéarité donne $f g = \displaystyle\int f' g\,dx + \displaystyle\int f g'\,dx$, qui donne la formule.
:::
::::

## Intégrales de fractions rationnelles

:::teorema{#razionali-primo-grado titolo="Fonctions rationnelles avec dénominateur de premier degré"}
Considérer $\dfrac{N(x)}{x - a}$ avec $N$ comme un polynôme. Nous divisons $N(x)$ par $x - a$, obtenant le quotient $Q(x)$ et le reste constant $r = N(a)$, et nous écrivons
$$
\frac{N(x)}{x - a} = Q(x) + \frac{r}{x - a},
\qquad
\int \frac{N(x)}{x - a}\,dx = \int Q(x)\,dx + r \ln \lvert x - a \rvert + c .
$$
La première intégrale est l’intégrale d’un polynôme. La deuxième est directement issue d’une intégrale standard. Par exemple, $2x + 3 = 2\,(x + 1) + 1$, donc
$$
\int \frac{2x + 3}{x + 1}\,dx = \int \left( 2 + \frac{1}{x + 1} \right) dx = 2x + \ln \lvert x + 1 \rvert + c .
$$
Avec un dénominateur $m x + k$, nous calculons $m$ et nous réduisons à la même case.
:::

:::teorema{#razionali-secondo-grado titolo="Fonctions rationnelles avec dénominateur de deuxième degré"}
Considérer $\dfrac{N(x)}{D(x)}$ où $D$ est un quadratique avec des racines réelles et $N$ a un degré inférieur à $2$. Si le degré de $N$ est au moins aussi grand, la division polynôme est la première, comme dans le cas du dénominateur linéaire. Il y a des constantes $A$ et $B$ telles que

- si $D(x) = (x - x_1)(x - x_2)$ avec $x_1 \neq x_2$, nous avons $\dfrac{N(x)}{D(x)} = \dfrac{A}{x - x_1} + \dfrac{B}{x - x_2}$ ;
- si $D(x) = (x - x_1)^2$, nous avons $\dfrac{N(x)}{D(x)} = \dfrac{A}{x - x_1} + \dfrac{B}{(x - x_1)^2}$.

Les fractions du côté droit sont appelées **éléments simples**. Les primitives de $\dfrac{1}{x - x_1}$ et $\dfrac{1}{(x - x_1)^2}$ sont $\ln \lvert x - x_1 \rvert$ et $-\dfrac{1}{x - x_1}$. Pour trouver les constantes, placez le côté droit sur un dénominateur commun et assimilez les numérateurs. Si le numérateur est la dérivée du dénominateur, comme dans $\dfrac{2x - 3}{x^2 - 3x + 2}$, la forme composite donne directement $\ln \lvert x^2 - 3x + 2 \rvert + c$, il n’est donc pas nécessaire de procéder à une décomposition. Si $D$ n’a pas de racines réelles, la primitive implique l’arctangente, comme discuté dans le chapitre intégral de l’analyse mathématique 1.
:::

:::esempio{titolo="Décomposition en éléments simples"}
Le dénominateur de $\dfrac{x + 5}{x^2 + x - 2}$ a des racines $1$ et $-2$, donc $x^2 + x - 2 = (x - 1)(x + 2)$ et
$$
\frac{x + 5}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}
\iff
x + 5 = A\,(x + 2) + B\,(x - 1) .
$$
L’identité polynôme est pour chaque $x$. Avec $x = 1$ nous obtenons $6 = 3A$, donc $A = 2$. Substituer $x = -2$ donne $3 = -3B$, donc $B = -1$. Par conséquent
$$
\int \frac{x + 5}{x^2 + x - 2}\,dx = 2 \ln \lvert x - 1 \rvert - \ln \lvert x + 2 \rvert + c .
$$
Avec la double racine, $\dfrac{x}{(x - 1)^2} = \dfrac{(x - 1) + 1}{(x - 1)^2} = \dfrac{1}{x - 1} + \dfrac{1}{(x - 1)^2}$, et l’intégrale est $\ln \lvert x - 1 \rvert - \dfrac{1}{x - 1} + c$.
:::

## L’intégrale définie

:::definizione{#somme-di-riemann titolo="Sommes de Riemann"}
Les rectangles se rapprochent de l’aire entre le graphique d’une fonction positive et l’axe $x$. Soit $f$ une fonction définie sur l’intervalle $[a, b]$. Diviser $[a, b]$ en $n$ parties égales de la largeur $\Delta x = \dfrac{b - a}{n}$ en utilisant les points de partition
$$
x_k = a + k\,\Delta x, \qquad k = 0, 1, \ldots, n ,
$$
et dans chaque sous-intervalle $[x_{k-1}, x_k]$, nous choisissons un point $\xi_k$. Le **Riemann somme** est
$$
S_n = \sum_{k=1}^{n} f(\xi_k)\,\Delta x ,
$$
c’est-à-dire la somme des zones des rectangles avec la base $\Delta x$ et la hauteur $f(\xi_k)$, lorsque $f$ est positif. Pour $f(x) = 4 - x^2$ sur $[0, 2]$, avec $n = 4$ et $\xi_k$ égaux au point final gauche, nous avons $\Delta x = \dfrac{1}{2}$ et
$$
S_4 = \frac{1}{2} \left( 4 + \frac{15}{4} + 3 + \frac{7}{4} \right) = \frac{25}{4} .
$$

::grafico{f="4-x^2+0*sqrt(x*(2-x))" area="4-(floor(2*x)/2)^2;0;0;1.999" segmenti="0.5,0,0.5,4;1,0,1,3.75;1.5,0,1.5,3;2,0,2,1.75" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = 4 - x^2" titolo="Les quatre rectangles de la somme $S_4 = \dfrac{25}{4}$ pour $y = 4 - x^2$ sur $[0, 2]$ ont des hauteurs prises aux valeurs de gauche. L’aire sous le graphique est $\dfrac{16}{3}$"}

:::

:::definizione{#integrale-definito titolo="Intégrale définie"}
Soit $f$ une fonction continue sur $[a, b]$. Avec l’augmentation de $n$, les sommes de Riemann approchent une limite finie indépendamment du choix des points $\xi_k$. Cette limite est l’**intégrale définie** de $f$ de $a$ à $b$.
$$
\int_a^b f(x)\,dx = \lim_{n \to +\infty} \sum_{k=1}^{n} f(\xi_k)\,\Delta x .
$$
Les nombres $a$ et $b$ sont les **limites d’intégration**. Analyse mathématique 1 prouve que la limite existe pour chaque fonction continue. Le résultat est également valable pour les fonctions bornées avec un nombre fini de discontinuités. Pour $f(x) = x$ sur $[0, 1]$ avec $\xi_k = x_k = \dfrac{k}{n}$, la somme des termes d’une progression arithmétique, couverte dans le chapitre sur les suites, les progressions et les séries, donne
$$
S_n = \sum_{k=1}^{n} \frac{k}{n} \cdot \frac{1}{n} = \frac{1}{n^2} \cdot \frac{n\,(n + 1)}{2} = \frac{n + 1}{2n} \to \frac{1}{2} ,
$$
$\displaystyle\int_0^1 x\,dx = \dfrac{1}{2}$, qui est l’aire du triangle avec les sommets $(0, 0)$, $(1, 0)$ et $(1, 1)$. Nous avons également défini $\displaystyle\int_a^a f(x)\,dx = 0$ et $\displaystyle\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$.
:::

:::teorema{#proprieta-integrale-definito titolo="Propriétés de l’intégrale définie"}
Soient $f$ et $g$ continus sur un intervalle qui contient les points $a$, $b$, $c$, avec $a < b$ dans les deux dernières propriétés, et laissez $h, k \in \mathbb{R}$.

- **Linéarité**: $\displaystyle\int_a^b \big( h\,f(x) + k\,g(x) \big)\,dx = h \int_a^b f(x)\,dx + k \int_a^b g(x)\,dx$.
- **Additif par rapport à l’intervalle**: $\displaystyle\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.
- **Monotonie** : si $f(x) \leq g(x)$ sur $[a, b]$, alors $\displaystyle\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.
- **Comparaison avec les constantes** : si $m \leq f(x) \leq M$ sur $[a, b]$, alors $m\,(b - a) \leq \displaystyle\int_a^b f(x)\,dx \leq M\,(b - a)$.

Les trois premières propriétés suivent en prenant des limites dans les identités correspondantes et les inégalités pour Riemann sommes. La dernière applique la monotonicité aux fonctions constantes $m$ et $M$. La comparaison limite une intégrale sans l’évaluer. Par exemple, sur $[0, 1]$, nous avons $1 \leq e^{x^2} \leq e$, donc $1 \leq \displaystyle\int_0^1 e^{x^2}\,dx \leq e$.
:::

:::osservazione{#integrale-e-area titolo="Intégrale et aire"}
Si $f \geq 0$ sur $[a, b]$, l’intégrale $\displaystyle\int_a^b f(x)\,dx$ est l’aire entre le graphique et l’axe $x$. Lorsque $f < 0$, les termes $f(\xi_k)\,\Delta x$ sont négatifs, les zones sous l’axe entrent donc dans la *avec un signe moins* intégrale. L’aire géométrique se trouve en divisant l’intervalle où $f$ change de signe et inverse les signes des intégrales sur les parties où la fonction est négative. Pour $f(x) = x^2 - 1$ sur $[0, 2]$, la formule d’évaluation intégrale définie donne
$$
\int_0^2 \left( x^2 - 1 \right) dx = \frac{2}{3},
\qquad
\text{aire} = \int_0^1 \left( 1 - x^2 \right) dx + \int_1^2 \left( x^2 - 1 \right) dx = \frac{2}{3} + \frac{4}{3} = 2 .
$$

::grafico{f="x^2-1" area="x^2-1;0;0;2" etichette="0.45,-0.45,−;1.65,1.1,+" xmin=-1 xmax=3 ymin=-2 ymax=4 legenda="y = x^2 - 1" titolo="Sur $[0, 2]$, les zones au-dessous et au-dessus de l’axe sont respectivement $\dfrac{2}{3}$ et $\dfrac{4}{3}$. L’intégrale est égale à leur différence, $\dfrac{2}{3}$, et l’aire totale à leur somme, $2$"}

:::

## Théorème de la moyenne pour les intégrales et théorème fondamental de l’analyse<span id="the-mean-value-theorem-and-the-fundamental-theorem-of-calculus"></span>

:::richiamo{titolo="Théorème des bornes atteintes de Weierstrass"}
Si $f$ est continu sur l’intervalle fermé et limité $[a, b]$, alors $f$ atteint sur $[a, b]$ à la fois un $m$ minimum et un $M$ maximum.
:::

:::richiamo{titolo="Théorème des valeurs intermédiaires"}
Si $f$ est continu sur l’intervalle $[a, b]$, alors $f$ prend toutes les valeurs entre $f(a)$ et $f(b)$.
:::

::::teorema{#teorema-della-media titolo="Théorème de la moyenne pour les intégrales"}
Soit $f$ une fonction continue sur $[a, b]$. Il existe au moins un point $c \in [a, b]$ tel que
$$
\frac{1}{b - a} \int_a^b f(x)\,dx = f(c) .
$$
Le numéro à gauche est **valeur moyenne** de $f$ sur $[a, b]$. Si $f \geq 0$, le rectangle avec la base $[a, b]$ et la hauteur $f(c)$ a la même zone que la région sous le graphique. Pour $f(x) = x^2$ sur $[0, 3]$, la moyenne est $\dfrac{1}{3} \cdot 9 = 3$, et $c^2 = 3$ avec $c \in [0, 3]$ donne $c = \sqrt{3}$.

::grafico{f="x^2" area="x^2;0;0;3" segmenti="0,3,3,3;3,0,3,3;1.732,0,1.732,3" punti="1.732,3,pieno" xmin=-1 xmax=4 ymin=-1 ymax=9 legenda="y = x^2" titolo="La région sous $y = x^2$ sur $[0, 3]$ et le rectangle de hauteur en tirets $3$ ont la même surface, $9$. La hauteur est la valeur de $f$ à $c = \sqrt{3}$"}

:::dimostrazione
La moyenne se situe entre le minimum et le maximum de $f$, donc $f$ l’atteint. Par le théorème de la valeur extrême, $f$ atteint un minimum de $m$ et un maximum de $M$ sur $[a, b]$, ce qui donne $m \leq f(x) \leq M$. La comparaison avec les constantes donne
$$
m\,(b - a) \leq \int_a^b f(x)\,dx \leq M\,(b - a),
\qquad
\text{par conséquent}
\qquad
m \leq \frac{1}{b - a} \int_a^b f(x)\,dx \leq M .
$$
La valeur moyenne est donc une valeur entre le minimum et le maximum de $f$. Soient $x_1$ et $x_2$ soient deux points de $[a, b]$ avec $f(x_1) = m$ et $f(x_2) = M$. Par le théorème de valeur intermédiaire, appliqué à l’intervalle avec les paramètres $x_1$ et $x_2$, la fonction prend chaque valeur entre $m$ et $M$, il existe donc $c$ dans cet intervalle, et donc dans $[a, b]$, où $f(c)$ est égal à la valeur moyenne.
:::
::::

:::definizione{#funzione-integrale titolo="Fonction d’accumulation"}
Soit $f$ une fonction continue sur l’intervalle $I$ et laisser $a \in I$. La **fonction d’accumulation** de $f$ commençant par $a$ est
$$
F(x) = \int_a^x f(t)\,dt, \qquad x \in I .
$$
La variable d’intégration est $t$ car $x$ indique la limite supérieure. Si $f \geq 0$ et $x > a$, la valeur $F(x)$ est l’aire sous le graphique de $f$ de $a$ à $x$, et cette zone augmente lorsque $x$ se déplace à droite. Nous avons toujours $F(a) = 0$. Pour $f(t) = \dfrac{1}{t}$ et $a = 1$, la valeur $F(x)$ pour $x > 1$ est l’aire sous l’hyperbole de $1$ à $x$. La formule d’évaluation intégrale précise donne $F(x) = \ln x$.

::grafico{f="1/x+0*sqrt(x)" area="1/x;0;1;3" punti="1,0,pieno;3,0,pieno,x" nomi="t,y" xmin=-1 xmax=5 ymin=-1 ymax=3 legenda="y = \dfrac{1}{t}" titolo="La fonction d’accumulation $F(x) = \int_1^x \dfrac{1}{t}\,dt$ à $x = 3$ est l’aire colorée sous le graphique de $\dfrac{1}{t}$ entre $1$ et $3$, et elle est égale à $\ln 3$"}

:::

::::teorema{#teorema-fondamentale titolo="Théorème fondamental de l’analyse"}
Soit $f$ une fonction continue sur l’intervalle $I$, soit $a \in I$ et laissez $F(x) = \displaystyle\int_a^x f(t)\,dt$. $F$ est ensuite dérivable sur $I$ et
$$
F'(x) = f(x) \qquad \text{pour tout } x \in I .
$$
La fonction d’accumulation est une primitive de $f$, de sorte que chaque fonction continue sur un intervalle a une primitive. Le théorème permet d’étudier une fonction d’accumulation sans en évaluer l’intégrale. Par exemple, $F(x) = \displaystyle\int_0^x e^{-t^2}\,dt$ a dérivée $F'(x) = e^{-x^2} > 0$ et augmente donc sur $\mathbb{R}$, même si $e^{-t^2}$ n’a pas d’primitive élémentaire. Si la limite supérieure est une fonction différente $g(x)$, la règle de dérivation des fonctions composées donne $\dfrac{d}{dx} \displaystyle\int_a^{g(x)} f(t)\,dt = f\big( g(x) \big)\,g'(x)$.

:::dimostrazione
La preuve exprime le taux d’accroissement de $F$ comme valeur moyenne. Soient $x \in I$ et $h \neq 0$ avec $x + h \in I$. Additif donne
$$
F(x + h) - F(x) = \int_a^{x + h} f(t)\,dt - \int_a^{x} f(t)\,dt = \int_x^{x + h} f(t)\,dt .
$$
Par le théorème moyen de la valeur pour les intégrales sur l’intervalle avec les paramètres $x$ et $x + h$, il y a un point $c_h$ entre $x$ et $x + h$ tel que $\displaystyle\int_x^{x + h} f(t)\,dt = h\,f(c_h)$. L’identité est également valable pour $h < 0$ car inverser les limites change le signe de l’intégrale et de la largeur. Par conséquent
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Comme $h \to 0$, le point $c_h$ entre $x$ et $x + h$ approche $x$. Puisque $f$ est continu, $f(c_h) \to f(x)$. La limite du taux d’accroissement est donc $f(x)$, donc $F'(x) = f(x)$.
:::
::::

::::teorema{#formula-fondamentale titolo="Formule de calcul d’une intégrale définie"}
Soit $f$ une fonction continue sur $[a, b]$ et soit $G$ tout primitive de $f$ sur $[a, b]$. Alors
$$
\int_a^b f(x)\,dx = G(b) - G(a) = \Big[ G(x) \Big]_a^b .
$$
La formule évalue une intégrale définie en trouvant une primitive, sans calculer les sommes de Riemann. Par exemple,
$$
\int_1^3 (2x + 1)\,dx = \Big[ x^2 + x \Big]_1^3 = 12 - 2 = 10,
\qquad
\int_0^2 \left( 4 - x^2 \right) dx = \left[ 4x - \frac{x^3}{3} \right]_0^2 = 8 - \frac{8}{3} = \frac{16}{3} ,
$$
et la deuxième valeur est l’aire approximative des sommes Riemann. La constante d’intégration annule dans la différence $G(b) - G(a)$.

:::dimostrazione
Par le théorème fondamental, la fonction d’accumulation $F(x) = \displaystyle\int_a^x f(t)\,dt$ est une primitive de $f$. Deux primitives de la même fonction sur un intervalle diffèrent par une constante, donc $G(x) = F(x) + k$ pour chaque $x \in [a, b]$. Alors
$$
G(b) - G(a) = \big( F(b) + k \big) - \big( F(a) + k \big) = F(b) - F(a) = \int_a^b f(t)\,dt - 0 ,
$$
parce que $F(a) = 0$.
:::
::::

:::osservazione{#sostituzione-integrale-definito titolo="Changement de variable dans une intégrale définie"}
La substitution dans une intégrale précise modifie également les limites de l’intégration. Si $x$ fonctionne de $a$ à $b$, la nouvelle variabla fonctionne de $\varphi^{-1}(a)$ à $\varphi^{-1}(b)$, de sorte que le calcul peut être effectué dans la nouvelle variable sans revenir à $x$. Avec $t = x^2$, nous avons $dt = 2x\,dx$. La variable $t$ fonctionne de $0$ à $1$ alors que $x$ fonctionne de $0$ à $1$, donc
$$
\int_0^1 x\,e^{x^2}\,dx = \frac{1}{2} \int_0^1 e^{t}\,dt = \frac{e - 1}{2} .
$$
:::

## Aires entre deux courbes

:::teorema{#area-tra-curve titolo="Superficie entre deux courbes"}
Soient $f$ et $g$ continus sur $[a, b]$ avec $f(x) \geq g(x)$ pour chaque $x \in [a, b]$. L’aire de la région entre les deux graphiques et les droites $x = a$ et $x = b$ est
$$
A = \int_a^b \big( f(x) - g(x) \big)\,dx .
$$
Si les fonctions sont positives, l’aire est la différence entre les zones sous $f$ et $g$. Sinon, ajouter la même constante à ces deux mouvements, tout en préservant son aire et la différence $f - g$. Pour une région bornée par les deux seuls graphiques, les limites $a$ et $b$ sont les coordonnées x de leurs intersections, qui résolvent $f(x) = g(x)$. Si les graphiques se croisent dans l’intervalle, diviser l’intervalle à chaque croisement et soustraire la fonction inférieure de la fonction supérieure de chaque partie.
:::

:::esempio{titolo="Région comprise entre une parabole et une droite"}
Nous calculons l’aire de la région bornée par $y = 4 - x^2$ et $y = x + 2$. Les intersections sont les solutions de
$$
4 - x^2 = x + 2
\iff
x^2 + x - 2 = 0
\iff
x = -2 \ \text{ ou } \ x = 1 .
$$
Au point intermédiaire $x = 0$, la parabole a la valeur $4$ et la droite a la valeur $2$. La parabole se trouve donc au-dessus de la droite entre $-2$ et $1$, et
$$
\begin{aligned}
A
&= \int_{-2}^{1} \left( 2 - x - x^2 \right) dx
= \left[ 2x - \frac{x^2}{2} - \frac{x^3}{3} \right]_{-2}^{1} \\[6pt]
&= \left( 2 - \frac{1}{2} - \frac{1}{3} \right) - \left( -4 - 2 + \frac{8}{3} \right)
= \frac{7}{6} + \frac{10}{3}
= \frac{9}{2} .
\end{aligned}
$$

::grafico{f="4-x^2;x+2" area="4-x^2;x+2;-2;1" punti="-2,0,pieno;1,3,pieno" xmin=-4 xmax=3 ymin=-3 ymax=5 legenda="y = 4 - x^2;y = x + 2" titolo="La région entre la parabole $y = 4 - x^2$ et la droite $y = x + 2$, avec les intersections $(-2, 0)$ et $(1, 3)$ ; son aire est $\dfrac{9}{2}$"}

:::

## Intégrales impropres

:::definizione{#integrale-improprio titolo="Intégrale impropre sur une demi-droite"}
Une intégrale précise nécessite un intervalle borné. Sur une demi-droite, l’intégrale est définie en utilisant une limite. Soit $f$ une fonction continue sur $[a, +\infty)$. Si la limite suivante existe,
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx ,
$$
l’intégrale est appelée une **intégrale impropre**. L’intégrale **converge** si la limite est finie et **diverge** si la limite est $+\infty$ ou $-\infty$. Pour $f \geq 0$, une intégrale convergente donne l’aire finie d’une région non bornée. Par exemple,
$$
\int_0^{+\infty} e^{-x}\,dx = \lim_{t \to +\infty} \Big[ -e^{-x} \Big]_0^{t} = \lim_{t \to +\infty} \left( 1 - e^{-t} \right) = 1 .
$$
:::

::::teorema{#impropri-potenze titolo="Intégrale impropre d’une fonction puissance"}
Soit $a$ un vrai numéro. Alors
$$
\int_1^{+\infty} \frac{1}{x^{a}}\,dx =
\begin{cases}
\dfrac{1}{a - 1} & \text{si } a > 1 \\[8pt]
+\infty & \text{si } a \leq 1
\end{cases}
$$
Ainsi l’intégrale converge *si et seulement si* $a > 1$. Par exemple, $\displaystyle\int_1^{+\infty} \dfrac{1}{x^2}\,dx = 1$, alors que $\displaystyle\int_1^{+\infty} \dfrac{1}{x}\,dx$ diverge. Pour les grands $x$, les deux graphiques sont proches de l’axe $x$, mais $\dfrac{1}{x^2}$ approche à zéro assez rapidement pour donner une aire finie tandis que $\dfrac{1}{x}$ approche à zéro trop lentement.

::grafico{f="1/x^2+0*sqrt(x);1/x+0*sqrt(x)" area="1/x^2;0;1;9" segmenti="1,0,1,1" xmin=-1 xmax=9 ymin=-1 ymax=2 legenda="y = \dfrac{1}{x^2};y = \dfrac{1}{x}" titolo="La région non bornée sous $y = \dfrac{1}{x^2}$ pour $x \geq 1$ a une surface $1$ ; sous $y = \dfrac{1}{x}$, l’aire est infinie"}

:::dimostrazione
Pour $a \neq 1$, une primitive de $x^{-a}$ est $\dfrac{x^{1 - a}}{1 - a}$, donc
$$
\int_1^{t} x^{-a}\,dx = \frac{t^{1 - a} - 1}{1 - a} .
$$
Si $a > 1$ l’exposant $1 - a$ est négatif, donc $t^{1 - a} \to 0$ et l’intégrale tend vers $\dfrac{-1}{1 - a} = \dfrac{1}{a - 1}$. Si $a < 1$ l’exposant est positif, donc $t^{1 - a} \to +\infty$ et l’intégrale divergent. Si $a = 1$ nous avons $\displaystyle\int_1^{t} \dfrac{1}{x}\,dx = \ln t \to +\infty$.
:::
::::

:::teorema{#impropri-esponenziale titolo="Intégrale impropre d’une exponentielle"}
Soit $k > 0$. Alors
$$
\int_0^{+\infty} e^{-kx}\,dx = \frac{1}{k} .
$$
En effet, $\displaystyle\int_0^{t} e^{-kx}\,dx = \left[ -\frac{e^{-kx}}{k} \right]_0^{t} = \dfrac{1 - e^{-kt}}{k}$ et $e^{-kt} \to 0$ comme $t \to +\infty$ parce que $k > 0$. Par exemple, $\displaystyle\int_0^{+\infty} e^{-2x}\,dx = \dfrac{1}{2}$. Pour $k \leq 0$, l’intégrale diverge parce que l’intégrande est au moins $1$, donc $\displaystyle\int_0^{t} e^{-kx}\,dx \geq t$. Cette intégrale donne la valeur actuelle d’un flux de paiement perpétuel, comme discuté dans les applications économiques. Les entiers tels que $\displaystyle\int_0^{+\infty} x\,e^{-x}\,dx$ sont évalués par intégration par parties, la limite restante étant déterminée par comparaison des taux de croissance.
:::

## Applications économiques

:::teorema{#costo-dal-marginale titolo="Déduire le coût total du coût marginal"}
Soit $C(q)$ le coût total, avec un coût marginal continu $C'(q)$. Puisque $C$ est une primitive de $C'$, la formule d’évaluation intégrale définie donne
$$
C(q) = C(0) + \int_0^{q} C'(x)\,dx,
\qquad
C(q_2) - C(q_1) = \int_{q_1}^{q_2} C'(q)\,dq ,
$$
où $C(0)$ est le coût fixe. La deuxième partie intégrante est le coût supplémentaire de l’augmentation de la production de $q_1$ à $q_2$. Sur le graphique des coûts marginaux, c’est l’aire sous la courbe de $q_1$ à $q_2$. Les revenus sont obtenus à partir de revenus marginaux de la même manière, avec $R(0) = 0$. Un coût marginal de $C'(q) = 10 + 2q$ et un coût fixe de $500$ euros donnent $C(q) = 500 + 10q + q^2$. Augmentation de la production de $5$ à $15$
$$
\int_5^{15} (10 + 2q)\,dq = \Big[ 10q + q^2 \Big]_5^{15} = 375 - 75 = 300 \text{ euros} .
$$

::grafico{f="10+2*x+0*sqrt(x)" area="10+2*x;0;5;15" segmenti="5,0,5,20;15,0,15,40" xmin=-2 xmax=17 ymin=-5 ymax=45 nomi="q,C′" legenda="C'(q) = 10 + 2q" titolo="La surface sous la courbe de coût marginal $C'(q) = 10 + 2q$ de $q = 5$ à $q = 15$ donne le coût supplémentaire de $300$ euros"}

:::

:::definizione{#valore-medio titolo="Valeur moyenne d’une quantité"}
La **valeur moyenne** d’une quantité $f(t)$ qui varie continue sur l’intervalle de temps $[t_1, t_2]$ est donnée par la moyenne intégrale
$$
\bar{f} = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} f(t)\,dt .
$$
C’est la valeur constante qui donnerait le même total sur l’ensemble de l’intervalle. Par le théorème moyen de valeur pour les intégrales, $f$ prend cette valeur au moins une fois. Si, pendant les premières heures de travail $4$ d’un poste, une usine produit des unités $q(t) = 40 + 12t - 3t^2$ par heure, sa production horaire moyenne est de
$$
\bar{q} = \frac{1}{4} \int_0^4 \left( 40 + 12t - 3t^2 \right) dt = \frac{1}{4} \Big[ 40t + 6t^2 - t^3 \Big]_0^4 = \frac{192}{4} = 48 .
$$
Pour le coût marginal, la définition donne $\dfrac{C(q_2) - C(q_1)}{q_2 - q_1}$, le coût moyen par unité supplémentaire. Dans l’exemple précédent, c’est $\dfrac{300}{10} = 30$ euros.
:::

:::definizione{#surplus titolo="Surplus du consommateur et du producteur"}
Soit $p_d(q)$ la fonction de demande inverse décroissante, que $p_s(q)$ soit la fonction d’offre inverse croissante et que $(q^*, p^*)$ soit l’équilibre du marché. Les consommateurs sont prêts à payer $p_d(q)$ pour la $q$-ème unité, mais le prix du marché qu’ils paient est $p^*$. L’ajout de ces différences sur les unités échangées donne le **excédent des consommateurs**
$$
S_C = \int_0^{q^*} \big( p_d(q) - p^* \big)\,dq ,
$$
et de la même façon que le **excédent des producteurs**, c’est-à-dire le gain aux producteurs qui auraient vendu à un prix inférieur à $p^*$ :
$$
S_P = \int_0^{q^*} \big( p^* - p_s(q) \big)\,dq .
$$
Avec la quantité sur l’axe horizontal, $S_C$ est l’aire entre la courbe de demande et la droite $p = p^*$, et $S_P$ est l’aire entre la droite $p = p^*$ et la courbe d’offre.
:::

:::esempio{titolo="Surplus avec demande quadratique et offre affine"}
La demande inverse est $p_d(q) = 84 - q^2$ et l’offre inverse est $p_s(q) = 4 + 2q$. À l’équilibre
$$
84 - q^2 = 4 + 2q
\iff
q^2 + 2q - 80 = 0
\iff
q = 8 \ \text{ ou } \ q = -10 ,
$$
et la solution avec $q \geq 0$ est $q^* = 8$, avec $p^* = 4 + 16 = 20$. Les excédents sont
$$
S_C = \int_0^8 \left( 64 - q^2 \right) dq = 512 - \frac{512}{3} = \frac{1024}{3} \approx 341{,}33,
\qquad
S_P = \int_0^8 (16 - 2q)\,dq = 128 - 64 = 64 ,
$$
en euros. La deuxième valeur est vérifiée avec l’aire du triangle avec la base $8$ et la hauteur $16$, ce qui équivaut à $64$.

::grafico{f="84-x^2+0*sqrt(x);4+2*x+0*sqrt(x)" area="84-x^2;20;0;8|20;4+2*x;0;8" punti="8,20,pieno" segmenti="0,20,10,20;8,0,8,20" xmin=-2 xmax=10 ymin=-10 ymax=90 nomi="q,p" legenda="p = 84 - q^2;p = 4 + 2q" titolo="L’excédent des consommateurs est l’aire entre la courbe de la demande et la droite $p = 20$ et correspond à $\dfrac{1024}{3}$. L’excédent producteur est l’aire entre la droite $p = 20$ et la courbe d’offre et équivaut à $64$"}

:::

:::definizione{#valore-attuale-flusso titolo="Valeur actuelle d’un flux de trésorerie continu"}
Un investissement génère un **flux de trésorerie continu** à un taux $f(t)$, en euros par an, pour $0 \leq t \leq T$. Sur le court intervalle $[t, t + \Delta t]$ il rapporte donc environ $f(t)\,\Delta t$ euros. En capitalisation continue à la force d’intérêt $\delta > 0$, un euro disponible à la date $t$ vaut aujourd’hui $e^{-\delta t}$ euros. L’ajout des valeurs actuelles des petits reçus $f(t)\,e^{-\delta t}\,\Delta t$ donne une somme de Riemann. Sa limite est la **valeur actuelle** du flux de trésorerie.
$$
V = \int_0^{T} f(t)\,e^{-\delta t}\,dt .
$$
Pour un flux constant de $1000$ euros par an pour $5$ ans, avec $\delta = 0{,}05$,
$$
V = 1000 \int_0^5 e^{-0{,}05\,t}\,dt = \frac{1000}{0{,}05} \left( 1 - e^{-0{,}25} \right) = 20\,000 \left( 1 - e^{-0{,}25} \right) \approx 4423{,}98 \text{ euros},
$$
moins que les $5000$ euros reçus au total parce que les paiements futurs sont actualisés. Pour un flux perpétuel, la valeur actuelle est donnée par l’intégrale impropre $\displaystyle\int_0^{+\infty} 1000\,e^{-0{,}05\,t}\,dt = \dfrac{1000}{0{,}05} = 20\,000$ euros. La capitalisation continue est couverte dans le chapitre des mathématiques financières.
:::
