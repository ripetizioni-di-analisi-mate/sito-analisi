---
titolo: "Limites et continuité"
sommario: "Définir et calculer les limites, lever les formes indéterminées et déterminer les asymptotes. Étudier la continuité, le théorème de Bolzano et le théorème des bornes atteintes."
---

## Limite finie en un point

:::definizione{#limite-finito titolo="Limite finie en un point"}
Soit $f$ une fonction définie sur un intervalle ouvert contenant $x_0$, sauf éventuellement au point $x_0$ lui-même. Nous écrivons
$$
\lim_{x \to x_0} f(x) = L
$$
si pour chaque $\varepsilon > 0$ il existe $\delta > 0$ de telle sorte que pour chaque $x$ dans le domaine,
$$
0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon .
$$
En d’autres termes, $f(x)$ se situe aussi près de $L$ que désiré, dans la tolérance $\varepsilon$, à condition que $x$ soit suffisamment proche de $x_0$, dans la distance $\delta$. La condition $0 < |x - x_0|$ exclut le point $x_0$, de sorte que la valeur $f(x_0)$, si elle existe, n’affecte pas la limite. Pour $\displaystyle\lim_{x \to 1} (2x + 3) = 5$, corriger $\varepsilon$. $|(2x + 3) - 5| = 2\,|x - 1|$ est alors inférieur à $\varepsilon$ chaque fois que $|x - 1| < \dfrac{\varepsilon}{2}$. $\delta = \dfrac{\varepsilon}{2}$ suffit donc.

::grafico{f="2*x+3" area="6;4;0.5;1.5" segmenti="-1,4,3,4;-1,6,3,6;0.5,0,0.5,4;1.5,0,1.5,6" punti="1,5,pieno" xmin=-1 xmax=3 ymin=-1 ymax=9 legenda="y = 2x + 3" titolo="Avec $\varepsilon = 1$ et $\delta = \dfrac{1}{2}$, pour $0 < |x - 1| < \dfrac{1}{2}$, la valeur $2x + 3$ se trouve dans la bande $4 < y < 6$"}

:::

:::definizione{#limite-destro-sinistro titolo="Limite à droite et limite à gauche"}
Restreindre la définition d’une limite à $x > x_0$ donne la **limite à droite** $\displaystyle\lim_{x \to x_0^+} f(x)$. Restreindre à $x < x_0$ donne la **limite à gauche** $\displaystyle\lim_{x \to x_0^-} f(x)$. La limite existe *si et seulement si* les limites de droite et de gauche existent et sont égales. Des limites unilatérales sont utilisées pour les fonctions définies à la pièce aux points où la formule change. Si la fonction est égale à $5$ pour $0 < x \leq 2$ et $8$ pour $x > 2$, sa limite à gauche à $2$ est $5$ et sa limite à droite à $8$. Par conséquent, la limite à $2$ n’existe pas.

::grafico{linee="0,5 2,5;2,8 5,8" punti="0,5,vuoto;2,5,pieno;2,8,vuoto" segmenti="2,0,2,5" xmin=-1 xmax=5 ymin=-1 ymax=9 titolo="La fonction est égale à $5$ pour $0 < x \leq 2$ et $8$ pour $x > 2$, donc à $x = 2$ la limite à gauche est $5$ et la limite à droite est $8$"}

:::

## Limites infinies et limites à l’infini

:::definizione{#limiti-infiniti titolo="Limites infinies et limites à l’infini"}
Les autres cas sont définis de la même manière, avec des demi-droites à la place de voisinages d’un nombre.

- $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ si pour chaque $M$ il existe $\delta > 0$ de telle sorte que $f(x) > M$ pour $0 < |x - x_0| < \delta$, c’est-à-dire si près de $x_0$ les valeurs de $f$ dépassent tout seuil. La limite $-\infty$ est définie de la même manière.
- $\displaystyle\lim_{x \to +\infty} f(x) = L$ si pour chaque $\varepsilon > 0$ il existe $N$ de telle sorte que $|f(x) - L| < \varepsilon$ pour $x > N$, c’est-à-dire si pour les grandes valeurs de la variable les valeurs de $f$ restent proches de $L$. La limite de $x \to -\infty$ est définie de la même manière.
- $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ si pour chaque $M$ il existe $N$ de telle sorte que $f(x) > M$ pour $x > N$.

Par exemple, $\dfrac{1}{x} \to 0$ comme $x \to +\infty$, et $\dfrac{1}{x^2} \to +\infty$ comme $x \to 0$. La fonction $\dfrac{1}{x}$ tend vers $+\infty$ comme $x \to 0^+$ et à $-\infty$ comme $x \to 0^-$. Dans les modèles économiques, la limite comme $x \to +\infty$ décrit ce qui se passe en grandes quantités. Par exemple, le coût moyen $\dfrac{200}{q} + 12$ tend vers $12$ comme $q \to +\infty$.

::grafico{f="1/x" xmin=-5 xmax=5 ymin=-5 ymax=5 legenda="y = \dfrac{1}{x}" titolo="$\dfrac{1}{x}$ tend vers $0$ lorsque $x \to \pm\infty$, de sorte que l’axe $x$ est une asymptote horizontale. Il tend vers $+\infty$ lorsque $x \to 0^+$ et à $-\infty$ lorsque $x \to 0^-$"}

:::

## Opérations sur les limites et formes indéterminées<span id="rules-of-computation-and-indeterminate-forms"></span>

:::teorema{#algebra-dei-limiti titolo="Règles de calcul des limites"}
Si $f(x) \to A$ et $g(x) \to B$, avec des nombres réels $A$ et $B$, alors
$$
f(x) \pm g(x) \to A \pm B,
\qquad
f(x)\,g(x) \to A\,B,
\qquad
\frac{f(x)}{g(x)} \to \frac{A}{B} \quad (B \neq 0) .
$$
Les lois limites s’étendent aux limites infinies avec les conventions $+\infty + \infty = +\infty$, $a + \infty = +\infty$ pour les $a$, $a \cdot (+\infty) = +\infty$ pour les $a > 0$, $\dfrac{a}{\pm\infty} = 0$ et $\dfrac{a}{0^{+}} = +\infty$ pour les $a > 0$. Pour les **formes indéterminées**
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0},
$$
le résultat dépend des fonctions impliquées. Évaluer ces limites en réécrivant l’expression. Aux points intérieurs de leurs domaines, les fonctions élémentaires (polynomiaux, racines, exponentielles, logarithmes et fonctions trigonométriques) ont des limites égales à leurs valeurs. La limite à un tel point peut donc être trouvée par **substitution**, comme dans $\displaystyle\lim_{x \to 2} (x^2 + 1) = 5$.
:::

:::osservazione{#tecniche-forme-indeterminate titolo="Méthodes pour lever une forme indéterminée"}
Trois techniques traitent les formes indéterminées les plus courantes.

- **Factorisation** gère la forme $\dfrac{0}{0}$ pour les quotients de polynômes. Le numérateur et le dénominateur s’annulent tous les deux à $x_0$, donc les deux contiennent le facteur commun $x - x_0$, qui annule. Par exemple, $\dfrac{x^2 - 9}{x - 3} = \dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$ pour $x \neq 3$, et la limite comme $x \to 3$ est $6$.
- **Démarrage** la puissance la plus élevée gère la forme $\dfrac{\infty}{\infty}$ comme $x \to \pm\infty$, comme dans $\dfrac{2x^2 + 1}{x^2 - 3x} = \dfrac{2 + \dfrac{1}{x^2}}{1 - \dfrac{3}{x}} \to 2$. Comme pour les suites, la limite d’un quotient de polynômes à l’infini dépend de la comparaison de leurs degrés.
- **Rationalisation** gère la forme $+\infty - \infty$ avec des radicaux. Le multipliage et la division par la somme font du numérateur une différence de carrés. Par exemple,
$$
\sqrt{x^2 + x} - x = \frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \dfrac{1}{x}} + 1} \to \frac{1}{2} \quad (x \to +\infty) .
$$
:::

## Limites usuelles et croissances comparées<span id="standard-limits-and-comparison-of-infinities"></span>

:::teorema{#limiti-notevoli titolo="Limites usuelles"}
Les limites suivantes sont maintenues
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{1}{x} \right)^{x} = e,
\qquad
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1,
\qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1,
\qquad
\lim_{x \to 0} \frac{\sin x}{x} = 1 .
$$
La première limite, prise comme indiqué ici, étend la limite définissant $e$ dans le chapitre sur les suites et les séries aux fonctions. La deuxième suit de la première en réglant $x = \dfrac{1}{t}$, et la troisième suit de la seconde en réglant $y = e^{x} - 1$. La quatrième est traitée dans le chapitre sur les limites de l’analyse mathématique 1. Une substitution met l’expression dans l’une de ces formes standard. Par exemple, pour $r > 0$ et avec $t = \dfrac{x}{r}$,
$$
\lim_{x \to +\infty} \left( 1 + \frac{r}{x} \right)^{x} = \lim_{t \to +\infty} \left[ \left( 1 + \frac{1}{t} \right)^{t} \right]^{r} = e^{r} ,
$$
qui est le facteur de capitalisation continue au taux $r$. Les limites standard seront utilisées pour calculer les dérivées de $\ln x$, $e^{x}$ et $\sin x$.
:::

:::teorema{#gerarchia-infiniti titolo="Croissances comparées"}
Comme $x \to +\infty$, avec $a > 1$, $\alpha > 0$ et $\beta > 0$,
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0,
\qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
En d’autres termes, chaque exponentielle avec une base supérieure à $1$ croît plus vite que chaque puissance, et chaque puissance augmente plus vite que toute puissance du logarithme. Dans un quotient ou une somme de termes tendant à l’infini, tenir compte du terme qui croît le plus rapidement, comme dans $\dfrac{x^3 + 2^{x}}{3 \cdot 2^{x}} = \dfrac{\dfrac{x^3}{2^{x}} + 1}{3} \to \dfrac{1}{3}$.

::grafico{f="x^3;exp(x)" punti="1.857,6.406,pieno;4.536,93.35,pieno" segmenti="4.536,0,4.536,93.35" xmin=-1 xmax=6 ymin=-20 ymax=180 legenda="y = x^3;y = e^{x}" titolo="Les graphiques de $x^3$ et $e^{x}$ se croisent aux $x \approx 1{,}86$ et $x \approx 4{,}54$. Pour $x > 4{,}54$ (environ), $e^{x}$ est supérieur à $x^3$, et $\dfrac{x^3}{e^{x}} \to 0$"}

:::

## Asymptotes

:::definizione{#asintoti titolo="Asymptotes verticales, horizontales et obliques"}
Une **asymptote** est une droite que le graphique approche indéfiniment.

- La droite $x = x_0$ est une **asymptote vertical** si au moins une des limites latérales de $f$, $x \to x_0^+$ ou $x \to x_0^-$ est infinie. Recherchez des asymptotes verticaux à des points exclus du domaine et à ses paramètres ouverts.
- La droite $y = L$ est une **asymptote horizontal** (à droite) si $\displaystyle\lim_{x \to +\infty} f(x) = L$ ; également à $-\infty$.
- La droite $y = m x + q$ avec $m \neq 0$ est une **asymptote oblique** (à droite) si $\displaystyle\lim_{x \to +\infty} \big( f(x) - m x - q \big) = 0$.

Pour trouver l’asymptote oblique, quand $f(x) \to \pm\infty$ comme $x \to +\infty$, nous calculons
$$
m = \lim_{x \to +\infty} \frac{f(x)}{x},
\qquad
q = \lim_{x \to +\infty} \big( f(x) - m x \big) ,
$$
et l’asymptote existe si les deux limites sont finies et $m \neq 0$. Les formules sont tirées de la définition. Si $f(x) - m x - q \to 0$, divisé par $x$, donne $\dfrac{f(x)}{x} - m \to 0$.
:::

:::esempio{titolo="Asymptotes d’une fonction rationnelle"}
La fonction $f(x) = \dfrac{x^2 + 1}{x - 1}$ est définie pour $x \neq 1$. Au point exclu, le numérateur est égal à $2$ et le dénominateur tend vers $0$, positif de droite et négatif de gauche, de sorte que $f(x) \to +\infty$ comme $x \to 1^+$ et $f(x) \to -\infty$ comme $x \to 1^-$, donc la droite $x = 1$ est un asymptote vertical. Comme $x \to \pm\infty$ la fonction diverge, parce que le numérateur a un degré plus élevé, il n’y a donc pas d’asymptotes horizontaux. Pour l’asymptote oblique
$$
m = \lim_{x \to \pm\infty} \frac{x^2 + 1}{x\,(x - 1)} = 1,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{x^2 + 1}{x - 1} - x \right) = \lim_{x \to \pm\infty} \frac{x + 1}{x - 1} = 1 ,
$$
Ainsi la droite $y = x + 1$ est un asymptote oblique à droite et à gauche.

::grafico{f="(x^2+1)/(x-1)" asintoti="x=1" segmenti="-6,-5,8,9" xmin=-6 xmax=8 ymin=-12 ymax=16 titolo="Graphique de $f(x) = \dfrac{x^2 + 1}{x - 1}$ avec asymptotes pointillés à $x = 1$ (vertical) et $y = x + 1$ (oblique)"}

:::

## Continuité

:::definizione{#continuita titolo="Fonction continue"}
Une fonction $f$ définie sur un intervalle contenant $x_0$ est **continue** à $x_0$ si
$$
\lim_{x \to x_0} f(x) = f(x_0) ,
$$
c’est-à-dire que, si la limite existe, elle est finie et égale la valeur de la fonction. Une fonction est continue sur un intervalle si elle est continue à chaque point de l’intervalle. À un point d’arrêt fermé, on utilise la limite à droite ou de gauche pertinente. Les fonctions élémentaires sont continues sur leurs domaines. Sommes, produits, quotients où le dénominateur n’est pas zéro, et compositions de fonctions continues sont continus. Le graphique d’une fonction continue sur un intervalle peut être tracé sans soulever le crayon.
:::

:::definizione{#discontinuita titolo="Points de discontinuité"}
Si $f$ n’est pas continu à $x_0$, alors le point est une **discontinuité**. Il y a trois cas.

- **Révocable**. La limite existe et est finie, et $f$ a soit une valeur à $x_0$ différente de la limite, soit aucune valeur là-bas. Le réglage de $f(x_0)$ égal à la limite rend la fonction continue. Par exemple, $\dfrac{x^2 - 1}{x - 1}$ n’est pas défini à $1$, mais sa limite est $2$.
- **Sauter**. Les limites de droite et de gauche existent et sont finies. Leurs valeurs diffèrent, et leur différence donne la taille du saut.
- **de la deuxième espèce**. Au moins une des limites de droite et de gauche est infinie ou ne peut exister, comme pour $\dfrac{1}{x}$ à $0$.

La fonction égale à $5$ pour $0 < x \leq 2$ et à $8$ pour $x > 2$ a une discontinuité de saut à $x = 2$ de la taille $8 - 5 = 3$.

::grafico{f="x+1" punti="1,2,vuoto" segmenti="1,0,1,2" xmin=-2 xmax=4 ymin=-1 ymax=5 legenda="y = \dfrac{x^2 - 1}{x - 1}" titolo="Le graphique de $\dfrac{x^2 - 1}{x - 1}$ est la droite $y = x + 1$ sans le point $(1, 2)$, d’où la discontinuité à $x = 1$ est amovible"}

:::

## Théorèmes sur les fonctions continues

::::teorema{#teorema-degli-zeri titolo="Théorème de Bolzano"}
Soit $f$ une fonction continue sur l’intervalle fermé $[a, b]$, avec $f(a)$ et $f(b)$ du signe opposé. Ensuite, il existe au moins un point $c \in (a, b)$ tel que $f(c) = 0$.

Le graphique relie un point d’un côté de l’axe $x$ à un point de l’autre sans rupture, donc il rencontre l’axe. Le théorème garantit une solution même si nous n’avons pas de méthode pour résoudre l’équation. La **méthode bisection** utilise ce résultat pour approximer la solution. Évaluer $f$ au milieu de l’intervalle, garder la moitié sur laquelle $f$ a des signes opposés aux points de départ, et répéter. Pour $f(x) = x^3 + x - 1$, nous avons $f(0) = -1$ et $f(1) = 1$, donc il y a un zéro dans $(0, 1)$. Comme $f\left( \dfrac{1}{2} \right) = -\dfrac{3}{8}$ et $f\left( \dfrac{3}{4} \right) = \dfrac{11}{64}$, le zéro se trouve dans $\left( \dfrac{1}{2}, \dfrac{3}{4} \right)$ et est environ $0{,}682$.

::grafico{f="x^3+x-1" punti="0,-1,pieno;1,1,pieno;0.5,-0.375,pieno;0.75,0.1719,pieno;0.6823,0,vuoto" segmenti="0.5,0,0.5,-0.375;0.75,0,0.75,0.1719" xmin=-0.5 xmax=1.5 ymin=-1.5 ymax=2 titolo="$f(x) = x^3 + x - 1$ change le signe entre $0$ et $1$, puis entre $\dfrac{1}{2}$ et $\dfrac{3}{4}$ ; le zéro est environ $0{,}682$"}

:::dimostrazione
Supposons $f(a) < 0 < f(b)$ ; le cas inverse est analogue. Laisse-moi.
$$
E = \{ x \in [a, b] : f(x) < 0 \} .
$$
Le ensemble $E$ contient $a$ et est borné ci-dessus par $b$, de sorte que par le **l’exhaustivité des nombres réels** il existe $c = \sup E$ et $c \in [a, b]$.

- Supposons que $f(c) < 0$. Par le **bien de préservation de la signature** $f$ est négatif dans un voisinage de $c$. Comme $f(b) > 0$, nous avons $c < b$, donc le voisinage contient des points de $E$ supérieurs à $c$. C’est impossible, car $c$ est une borne supérieure de $E$.
- Supposons que $f(c) > 0$. Par le **bien de préservation de la signature** $f$ est positif sur un intervalle $(c - \delta, c + \delta)$. Comme $f(a) < 0$, nous avons $c > a$. Aucun point de $(c - \delta, c]$ n’appartient à $E$, et aucun point supérieur à $c$ n’appartient à $E$ parce que $c = \sup E$. $c - \delta$ est donc une borne supérieure de $E$ inférieure à $c$, ce qui contredit le fait que $c$ est la borne supérieure la moins élevée.

Par conséquent, $f(c) = 0$. Enfin $c \neq a$ et $c \neq b$, parce que $f(a) \neq 0$ et $f(b) \neq 0$, donc $c \in (a, b)$.
:::
::::

:::richiamo{titolo="Complétude de l’ensemble des nombres réels"}
Tout ensemble non vide de nombres réels qui est limité ci-dessus a une borne supérieure, c’est-à-dire une borne supérieure inférieure ou égale à toute autre borne supérieure.
:::

:::richiamo{titolo="Propriété de conservation du signe"}
Si $f$ est continu à $x_0$ et $f(x_0) \neq 0$, alors $f$ a le signe de $f(x_0)$ à chaque point d’un voisinage de $x_0$.
:::

::::teorema{#valori-intermedi titolo="Théorème des valeurs intermédiaires"}
Soit $f$ une fonction continue sur l’intervalle $[a, b]$. Ensuite, $f$ prend chaque valeur entre $f(a)$ et $f(b)$.

Le théorème montre qu’une équation $f(x) = k$ a une solution et détermine l’image d’une fonction continue. Par exemple, $f(x) = x^2$ est continu sur $[1, 3]$, avec $f(1) = 1$ et $f(3) = 9$. Il prend donc la valeur $5$ à un point de $(1, 3)$, à savoir $\sqrt{5}$.

:::dimostrazione
Soit $y_0$ une valeur entre $f(a)$ et $f(b)$. Si $y_0 = f(a)$ ou $y_0 = f(b)$, la valeur est prise à un point final. Sinon, $y_0$ se situe strictement entre $f(a)$ et $f(b)$ ; définir
$$
g(x) = f(x) - y_0 .
$$
La fonction $g$ est continue sur $[a, b]$, car c’est la différence entre $f$ et une constante. Les nombres $g(a) = f(a) - y_0$ et $g(b) = f(b) - y_0$ ont des signes opposés, donc par **Théorème de Bolzano** il y a $c \in (a, b)$ avec $g(c) = 0$, c’est-à-dire $f(c) = y_0$.
:::
::::

:::richiamo{titolo="Théorème de Bolzano"}
Si $f$ est continu sur $[a, b]$ et $f(a)$ et $f(b)$ ont des signes opposés, il y a $c \in (a, b)$ avec $f(c) = 0$.
:::

:::teorema{#weierstrass titolo="Théorème des bornes atteintes"}
Soit $f$ une fonction continue sur l’intervalle fermé et limité $[a, b]$. $f$ a un maximum et un minimum sur $[a, b]$, c’est-à-dire qu’il existe $x_1, x_2 \in [a, b]$ de telle sorte que
$$
f(x_1) \leq f(x) \leq f(x_2) \qquad \text{pour tout } x \in [a, b] .
$$
Chaque hypothèse est nécessaire pour garantir les deux extrêmes. Sur un intervalle ouvert, le maximum peut ne pas exister ; par exemple $f(x) = x$ sur $(0, 1)$ prend des valeurs aussi proches de $1$ que nous le voulons, mais jamais de la valeur $1$. Sans continuité, le maximum peut ne pas exister même sur un intervalle fermé, comme pour la fonction égale à $x$ pour $0 \leq x < 1$ et à $0$ à $x = 1$. Le théorème garantit l’existence du maximum et du minimum, et le chapitre sur le dessin et l’optimisation des courbes explique comment les trouver en utilisant des dérivées. Ce théorème est également prouvé en utilisant l’exhaustivité des nombres réels.

::grafico{f="x+0*sqrt(x*(1-x))" punti="0,0,vuoto;1,1,vuoto" segmenti="0,1,1,1;1,0,1,1" xmin=-1 xmax=2 ymin=-1 ymax=2 legenda="y = x" titolo="Sur $(0, 1)$, la fonction $f(x) = x$ prend des valeurs aussi proches que nous le voulons de $1$, mais pas la valeur $1$, donc elle n’a pas de maximum. Il n’a pas de minimum non plus"}

:::
