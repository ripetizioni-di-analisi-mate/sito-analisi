---
titolo: "Limites et continuité"
sommario: "Définition et calcul de la limite d’une fonction en un point ou à l’infini. Principaux théorèmes sur les limites et propriétés des fonctions continues."
---

## Voisinages et points d’accumulation

:::definizione{#intorno titolo="Voisinage d’un point"}
Pour $x_0 \in \mathbb{R}$ et $r > 0$, le **voisinage** de $x_0$ de rayon $r$ est l’intervalle ouvert
$$
I(x_0, r) = (x_0 - r,\; x_0 + r) = \{ x \in \mathbb{R} : |x - x_0| < r \}.
$$
Un voisinage de $+\infty$ contient une demi-droite $(a, +\infty)$ et un voisinage de $-\infty$ contient une demi-droite $(-\infty, a)$. Les expressions $|x - x_0| < r$ et $x \in (x_0 - r, x_0 + r)$ disent *la même chose*, et les deux apparaissent dans les définitions de limite.
:::

:::definizione{#punto-di-accumulazione titolo="Point d’accumulation"}
$x_0 \in \mathbb{R}$ est un **point d’accumulation** de $A \subseteq \mathbb{R}$ si *chaque* voisinage de $x_0$ contient *au moins un* point de $A$ autre *que* $x_0$. Ce point peut appartenir ou non à $A$. La limite lorsque $x \to x_0$ n’a de sens qu’à un point d’accumulation du domaine.

- $A = (0, 1)$ : les points d’accumulation sont tous les points de $[0, 1]$, y compris $0$ et $1$, qui n’appartiennent pas à $A$.
- $A = \{1, 2, 3\}$ : aucun point d’accumulation.
- $A = \mathbb{N}$ : pas de points d’accumulation dans $\mathbb{R}$ ; seul $x \to +\infty$ a du sens.
:::

## Définition de la limite

:::definizione{#limite-finito titolo="Limite finie en un point"}
Soit $f : A \to \mathbb{R}$ et soit $x_0$ un point d’accumulation de $A$. Nous écrivons $\displaystyle\lim_{x \to x_0} f(x) = L$, avec $L \in \mathbb{R}$, si pour chaque $\varepsilon > 0$, il existe $\delta > 0$ tel que, pour tout $x \in A$,
$$
0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon .
$$
Pour toute distance $\varepsilon$ de $L$, aussi petite que souhaitée, il existe un voisinage de $x_0$ dans lequel *toutes* les valeurs $f(x)$ se trouvent à une distance de $L$ strictement inférieure à $\varepsilon$ ; le rayon $\delta$ **dépend de** $\varepsilon$. La condition $0 < |x - x_0|$ exclut $x_0$, donc la valeur $f(x_0)$, même lorsqu’elle existe, **ne joue aucun rôle** dans la limite.
:::

:::esempio{titolo="Vérification à l’aide de la définition"}
$\displaystyle\lim_{x \to 2} (3x - 1) = 5$. Soit $\varepsilon > 0$, puisque $|(3x - 1) - 5| = 3|x - 2|$, il suffit de prendre $\delta = \dfrac{\varepsilon}{3}$ : si $|x - 2| < \dfrac{\varepsilon}{3}$ alors $3|x - 2| < \varepsilon$.

::cursore{tipo="epsilon-delta" titolo="Pour $|x - 2| < \delta$, avec $\delta = \dfrac{\varepsilon}{3}$, le graphique de $y = 3x - 1$ reste dans la bande $|y - 5| < \varepsilon$ (boîte ombragée)"}

:::

:::esempio{titolo="La limite ne dépend pas de la valeur au point"}
$f(x) = \dfrac{\sin x}{x}$ est défini pour $x \neq 0$ et $0$ est un point d’accumulation du domaine. Comme $x \to 0$, nous avons $f(x) \to 1$ (**limite usuelle du sinus**), même si $f(0)$ *n’existe pas* : le graphique a un trou à $(0, 1)$.

::grafico{f="sin(x)/x" xmin=-12 xmax=12 ymin=-0.5 ymax=1.3 punti="0,1,vuoto" titolo="$y = \dfrac{\sin x}{x}$ : le point $(0, 1)$ n’appartient pas au graphique"}

:::

:::definizione{#limite-infinito titolo="Limites infinies et limites à l’infini"}
On reprend la définition précédente en adaptant les voisinages.

- $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ si pour chaque $M > 0$ il existe $\delta > 0$ tel que $0 < |x - x_0| < \delta \implies f(x) > M$.
- $\displaystyle\lim_{x \to +\infty} f(x) = L$ (avec $A$ non majoré) si, pour tout $\varepsilon > 0$, il existe $K > 0$ tel que $x > K \implies |f(x) - L| < \varepsilon$.
- $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ si pour chaque $M > 0$ il existe $K > 0$ tel que $x > K \implies f(x) > M$.

Pour $-\infty$ on écrit $f(x) < -M$ ou $x < -K$. Dans tous les cas : pour chaque voisinage $V$ de la valeur limite il existe un voisinage $U$ de $x_0$ tel que $f(x) \in V$ pour chaque $x \in U \cap A$, $x \neq x_0$.
:::

:::esempio
$f(x) = \dfrac{1}{x^2}$. $x \to 0$ : $M > 0$ $\dfrac{1}{x^2} > M$ pour $0 < |x| < \dfrac{1}{\sqrt{M}}$, donc $f(x) \to +\infty$. $x \to +\infty$ : $\varepsilon > 0$ $\dfrac{1}{x^2} < \varepsilon$ pour $x > \dfrac{1}{\sqrt{\varepsilon}}$, donc $f(x) \to 0$.

::grafico{f="1/x^2" xmin=-4 xmax=4 ymin=-1 ymax=8 asintoti="x=0" titolo="$y = \dfrac{1}{x^2}$ : les valeurs croissent sans borne lorsque $x \to 0$ et approchent $0$ lorsque $x \to \pm\infty$"}

:::

:::definizione{#limite-destro-sinistro titolo="Limite à droite et limite à gauche"}
La **limite à droite** $\displaystyle\lim_{x \to x_0^+} f(x)$ est la limite de la restriction de $f$ aux points $x > x_0$ ; la **limite à gauche** $\displaystyle\lim_{x \to x_0^-} f(x)$ est la limite de sa restriction aux points $x < x_0$. Si $x_0$ est un point d’accumulation des deux côtés, la limite existe *si et seulement si* les deux limites latérales existent et **coïncident**. Ils sont nécessaires lorsque la fonction a des expressions différentes à droite et à gauche, ou lorsqu’un dénominateur change de signe au point.
:::

:::esempio
$\displaystyle\lim_{x \to 0^+} \frac{1}{x} = +\infty$ et $\displaystyle\lim_{x \to 0^-} \frac{1}{x} = -\infty$, donc la limite étant que $x \to 0$ n’existe pas.

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \dfrac{1}{x}$ : les deux limites à $0$ sont différentes"}

:::

## Premiers théorèmes sur les limites<span id="premier-théorème-sur-les-limites"></span>

::::teorema{#unicita-del-limite titolo="Unicité de la limite"}
Si la limite de $f$ est $x \to x_0$, elle est **unique**. C’est pourquoi on écrit $\lim f(x) = L$ avec un signe égal, et dans les calculs la limite est traitée comme un nombre.

:::dimostrazione
Supposons, pour contradiction, que $L_1 \neq L_2$ soit deux limites finies, et que $\varepsilon = \dfrac{|L_1 - L_2|}{2} > 0$. Il existe $\delta_1, \delta_2$ avec $|f(x) - L_i| < \varepsilon$ pour $0 < |x - x_0| < \delta_i$ ; pour $\delta = \min\{\delta_1, \delta_2\}$, il existe $x \in A$ avec $0 < |x - x_0| < \delta$, puisque $x_0$ est un point d’accumulation. Par conséquent
$$
|L_1 - L_2| \leq |L_1 - f(x)| + |f(x) - L_2| < 2\varepsilon = |L_1 - L_2| ,
$$
qui est une **contradiction**. Avec une limite infinie, le même argument fonctionne avec les voisinages correspondants.
:::
::::

::::teorema{#permanenza-del-segno titolo="Théorème de conservation du signe"}
Si $\displaystyle\lim_{x \to x_0} f(x) = L > 0$ (y compris $L = +\infty$), il existe un voisinage $U$ de $x_0$ avec $f(x) > 0$ pour chaque $x \in U \cap A$, $x \neq x_0$. De même avec $L < 0$ et $f(x) < 0$. Il est utilisé pour déduire le **signe** d’une fonction près d’un point de sa limite ; il est utilisé dans le théorème de Bolzano et dans l’étude de la monotonicité.

:::dimostrazione
Pour les $L$ finis, appliquer la définition avec $\varepsilon = \dfrac{L}{2} > 0$ : il existe $\delta$ de telle sorte que $|f(x) - L| < \dfrac{L}{2}$ pour $0 < |x - x_0| < \delta$, donc $f(x) > L - \dfrac{L}{2} = \dfrac{L}{2} > 0$. Pour $L = +\infty$, appliquer la définition de $M = 1$.
:::
::::

:::attenzione
Le théorème va de la limite au signe, *pas* du signe à la limite. De $f(x) > 0$ dans un voisinage et l’existence de la limite il s’ensuit *seulement* que $L \geq 0$ : $f(x) = x^2 > 0$ pour $x \neq 0$ et la limite à $0$ est $0$.
:::

::::teorema{#teorema-del-confronto titolo="Théorème des gendarmes"}
Si $g(x) \leq f(x) \leq h(x)$ dans un voisinage de $x_0$ (sauf éventuellement à $x_0$) et $g(x) \to L$, $h(x) \to L$ avec $L \in \mathbb{R}$, alors $f(x) \to L$. Avec des limites infinies, l’inégalité *une* suffit : si $f(x) \geq g(x)$ et $g(x) \to +\infty$, alors $f(x) \to +\infty$. Il permet de calculer une limite sans expression explicite de la fonction ; les **limites usuelles** est prouvée avec ce théorème.

::grafico{f="x*sin(1/x);abs(x);-abs(x)" xmin=-1 xmax=1 ymin=-1 ymax=1 titolo="$-|x| \leq x \sin \dfrac{1}{x} \leq |x|$ : les deux fonctions extérieures (en pointillés et rouge) tendent vers $0$ lorsque $x \to 0$, donc $x \sin \dfrac{1}{x}$ tend aussi à $0$"}

:::dimostrazione
$\varepsilon > 0$, pour $x$ assez proche de $x_0$, nous avons $L - \varepsilon < g(x)$ et $h(x) < L + \varepsilon$, donc
$$
L - \varepsilon < g(x) \leq f(x) \leq h(x) < L + \varepsilon ,
$$
c’est-à-dire, $|f(x) - L| < \varepsilon$.
:::
::::

:::teorema{#limitata-per-infinitesima titolo="Produit d’une fonction bornée et d’une fonction infinitésimale"}
Si $|f(x)| \leq C$ dans un voisinage de $x_0$ et $g(x) \to 0$, alors $f(x)\,g(x) \to 0$. Cela fait suite au **théorème des gendarmes** : $0 \leq |f(x) g(x)| \leq C\,|g(x)| \to 0$.
$$
\lim_{x \to +\infty} \frac{\sin x}{x} = 0 \qquad\text{car } |\sin x| \leq 1 \text{ et } \frac{1}{x} \to 0 .
$$
La limite de $\sin x$ comme $x \to +\infty$ n’existe pas ; le théorème exige *seulement* que $\sin x$ soit limité.

::grafico{f="sin(x)/x;1/x;-1/x" xmin=0 xmax=20 ymin=-0.6 ymax=1.2 titolo="$y = \dfrac{\sin x}{x}$ reste entre $-\dfrac{1}{x}$ (rouge) et $\dfrac{1}{x}$ (détérioré), qui ont tendance à $0$ lorsque $x \to +\infty$"}

:::

## Opérations sur les limites et formes indéterminées<span id="opérations-avec-limites-et-formulaires-pour-une-durée-indéterminée"></span>

:::teorema{#algebra-dei-limiti titolo="Limites de sommes, de produits et de quotients"}
Si $f(x) \to L$ et $g(x) \to M$ avec $L, M \in \mathbb{R}$, alors
$$
\begin{gathered}
f(x) + g(x) \to L + M, \qquad f(x)\,g(x) \to L M, \\[4pt]
\frac{f(x)}{g(x)} \to \frac{L}{M} \quad \text{si } M \neq 0 .
\end{gathered}
$$
Avec des limites infinies, les règles suivantes sont maintenues ($L \in \mathbb{R}$ ; $0^{+}$ indique une quantité qui tend vers $0$ tout en restant positive ; les cas avec les signes modifiés sont symétriques) :
$$
\begin{gathered}
L + \infty = +\infty, \qquad +\infty + \infty = +\infty, \\[4pt]
L \cdot (+\infty) = +\infty \ \ (L > 0), \qquad \frac{L}{\pm\infty} = 0, \\[6pt]
\frac{L}{0^{+}} = +\infty \ \ (L > 0).
\end{gathered}
$$
:::

:::definizione{#forme-indeterminate titolo="Formes non déterminées"}
$$
\begin{gathered}
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \\[6pt]
1^{\infty}, \qquad 0^{0}, \qquad \infty^{0}
\end{gathered}
$$
Dans ces cas, la valeur de la limite n’est *pas* déterminée par les limites des pièces et dépend des fonctions : comme $x \to +\infty$ les rapports $\dfrac{x}{x}$, $\dfrac{x^2}{x}$, $\dfrac{x}{x^2}$ sont tous de la forme $\dfrac{\infty}{\infty}$ et tendent vers $1$, $+\infty$, $0$. Le calcul se fait en transformant l’expression : factorisation, factorisation du terme dominant, rationalisation, limites fondamentales ; dans le chapitre sur les dérivées, la formule de Taylor et la règle de L’Hôpital.
:::

:::attenzione
$\dfrac{L}{0}$ avec $L \neq 0$ n’est *pas* une forme indéterminée : la limite est **infini** et son signe dépend du signe de $L$ et du signe avec lequel le dénominateur tend vers $0$. Par exemple $\displaystyle\lim_{x \to 1^{+}} \frac{2}{x - 1} = +\infty$ et $\displaystyle\lim_{x \to 1^{-}} \frac{2}{x - 1} = -\infty$.
:::

:::esempio{titolo="Facteurs déterminant le terme dominant"}
$$
\lim_{x \to +\infty} \frac{2x^3 - x}{5x^3 + x^2 + 1}
= \lim_{x \to +\infty} \frac{x^3\left(2 - \dfrac{1}{x^2}\right)}{x^3\left(5 + \dfrac{1}{x} + \dfrac{1}{x^3}\right)}
= \frac{2}{5}
$$
Après avoir annulé $x^3$, les termes $\dfrac{1}{x^2}$, $\dfrac{1}{x}$, $\dfrac{1}{x^3}$ tendent vers $0$. Dans un rapport de polynômes comme $x \to \pm\infty$, *seulement* la matière **terme le plus élevé**.
:::

:::teorema{#limite-funzione-composta titolo="Limite d’une fonction composite"}
Si $g(x) \to y_0$ comme $x \to x_0$, $f(y) \to L$ comme $y \to y_0$, et $g(x) \neq y_0$ dans un voisinage de $x_0$ (une condition qui est *non nécessaire* si $f$ est continu à $y_0$), alors $f(g(x)) \to L$ comme $x \to x_0$. Elle justifie la substitution $y = g(x)$ à l’intérieur d’une limite, c’est-à-dire le **changement de variable** par laquelle les limites fondamentales sont utilisées.
$$
\lim_{x \to 0} \frac{\sin 3x}{x}
= \lim_{x \to 0} 3 \cdot \frac{\sin 3x}{3x}
= 3 \cdot \lim_{y \to 0} \frac{\sin y}{y}
= 3
\qquad (y = 3x \to 0)
$$
:::

## Limites usuelles

::::teorema{#limite-notevole-seno titolo="Limite usuelle du sinus"}
$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1
$$
La seconde suit la première en multipliant par $1 + \cos x$ : $\dfrac{1 - \cos x}{x^2} = \left(\dfrac{\sin x}{x}\right)^2 \dfrac{1}{1 + \cos x} \to \dfrac{1}{2}$. La troisième est issue de $\dfrac{\tan x}{x} = \dfrac{\sin x}{x} \cdot \dfrac{1}{\cos x}$.

:::dimostrazione
Pour $0 < x < \dfrac{\pi}{2}$, dans le cercle de rayon $1$, le triangle avec sommets $O$, $(1,0)$, $(\cos x, \sin x)$ a l’aire $\dfrac{\sin x}{2}$, le secteur d’angle $x$ a l’aire $\dfrac{x}{2}$, et le triangle avec sommets $O$, $(1,0)$, $(1, \tan x)$ a l’aire $\dfrac{\tan x}{2}$ ; le premier se trouve à l’intérieur du secteur et le secteur se trouve à l’intérieur du deuxième triangle, donc $\sin x \leq x \leq \tan x$. Dividant par $\sin x > 0$ nous obtenons $1 \leq \dfrac{x}{\sin x} \leq \dfrac{1}{\cos x}$, c’est-à-dire,
$$
\cos x \leq \frac{\sin x}{x} \leq 1 .
$$
Lorsque $x \to 0^+$, on a $\cos x \to 1$. D’après le **théorème des gendarmes**, on obtient donc $\dfrac{\sin x}{x} \to 1$. La fonction étant **paire**, il en va de même lorsque $x \to 0^-$.

::grafico{curve="cos(t),sin(t),0,1.5708" xmin=-0.2 xmax=1.4 ymin=-0.2 ymax=1.2 uguale=1 segmenti="0,0,1,0.8423;1,0,1,0.8423;0.7648,0.6442,0.7648,0;0.7648,0.6442,1,0" punti="0.7648,0.6442,pieno;1,0.8423,pieno" etichette="0.6,0.25,sin x;1.04,0.4,tan x;0.2,0.06,x" titolo="Pour $0 < x < \dfrac{\pi}{2}$, le triangle avec des sommets $O$, $(1, 0)$, $(\cos x, \sin x)$ se trouve dans le secteur de l’angle $x$, qui se trouve à l’intérieur du triangle avec des sommets $O$, $(1, 0)$, $(1, \tan x)$"}

:::
::::

:::richiamo{titolo="Théorème des gendarmes"}
Si $g(x) \leq f(x) \leq h(x)$ dans un voisinage de $x_0$ et $g(x) \to L$, $h(x) \to L$, alors $f(x) \to L$.
:::

:::teorema{#limiti-notevoli-esponenziale titolo="Limites exponentielles et logarithmiques fondamentales"}
$$
\begin{gathered}
\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^{x} = e, \qquad
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \\[8pt]
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1, \qquad
\lim_{x \to 0} \frac{(1 + x)^{\alpha} - 1}{x} = \alpha \quad (\alpha \in \mathbb{R})
\end{gathered}
$$
La première est la définition du nombre $e$ étendu des suites aux fonctions, et c’est *(en milliers de dollars)*. La deuxième suit de la première avec $x = \dfrac{1}{t}$ : $\dfrac{\ln(1 + x)}{x} = \ln\left(\left(1 + \dfrac{1}{t}\right)^{t}\right) \to \ln e = 1$, par la **continuité du logarithme**. La troisième suit la deuxième avec $y = e^x - 1$, c’est-à-dire $x = \ln(1 + y)$ : $\dfrac{e^x - 1}{x} = \dfrac{y}{\ln(1 + y)} \to 1$. Le quatrième, pour $\alpha \neq 0$, suit en écrivant $(1 + x)^{\alpha} = e^{\alpha \ln(1 + x)}$ :
$$
\frac{(1 + x)^{\alpha} - 1}{x}
= \frac{e^{\alpha \ln(1 + x)} - 1}{\alpha \ln(1 + x)} \cdot \alpha \cdot \frac{\ln(1 + x)}{x}
\to 1 \cdot \alpha \cdot 1 ;
$$
pour $\alpha = 0$, le rapport est identiquement zéro.
:::

:::esempio
$$
\lim_{x \to 0} \frac{e^{2x} - 1}{\sin x}
= \lim_{x \to 0} \frac{e^{2x} - 1}{2x} \cdot \frac{x}{\sin x} \cdot 2
= 1 \cdot 1 \cdot 2 = 2
$$
Chaque facteur est réduit à une **limite fondamentale** avec la substitution appropriée : $2x \to 0$ dans le premier, la réciproque de la limite sinusale dans le second.
:::

:::attenzione
Les limites fondamentales tiennent lorsque l’argument tend vers $0$ (ou à l’infini, pour la limite définissant $e$). Le rapport $\dfrac{\sin x}{x}$ comme $x \to \pi$ n’est *pas* une limite fondamentale : le numérateur tend vers $0$ et le dénominateur à $\pi$, donc la limite est $0$ sans forme indéterminée.
:::

## Infiniment petits, infiniment grands et notations de Landau<span id="fonctions-infinitésimales-et-infiniment-grandes-et-notation-landau"></span>

:::definizione{#infinitesimo-infinito titolo="Fonction infinitissimale, fonction infiniment grande, little-o"}
$f$ est **infinitésimal** comme $x \to x_0$ si $f(x) \to 0$ ; il est **infiniment grande** si $|f(x)| \to +\infty$. Avec $g(x) \neq 0$ près de $x_0$, on écrit $f(x) = o(g(x))$ ($f$ est **Petit-o** de $g$) si
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = 0 .
$$
Pour les fonctions infinitésimales, $f = o(g)$ signifie que $f$ tend vers $0$ plus vite que $g$ ; pour les fonctions infiniment grandes, que $f$ tend vers l’infini plus lentement que $g$. Le symbole enregistre une approximation avec l’ordre de l’erreur : depuis la limite sinusale fondamentale, $\sin x = x + o(x)$ comme $x \to 0$, puisque $\dfrac{\sin x - x}{x} = \dfrac{\sin x}{x} - 1 \to 0$.
:::

:::definizione{#funzioni-asintotiche titolo="Fonctions asymptotiques équivalentes"}
$f(x) \sim g(x)$ comme $x \to x_0$ si $\dfrac{f(x)}{g(x)} \to 1$. Dans un produit ou un quotient, une fonction peut être remplacée par une fonction **équivalent asymptotique** sans changer la limite. Les limites fondamentales de cette forme, comme $x \to 0$ :
$$
\begin{gathered}
\sin x \sim x, \qquad 1 - \cos x \sim \frac{x^2}{2}, \qquad e^x - 1 \sim x, \\[6pt]
\ln(1 + x) \sim x, \qquad (1 + x)^{\alpha} - 1 \sim \alpha x .
\end{gathered}
$$
:::

:::attenzione
Le remplacement d’une fonction par une fonction asymptotiquement équivalente est légitime dans les produits et les quotients, et *non* dans les sommes et les différences. Comme $x \to 0$, nous avons $\sin x \sim x$, mais $\sin x - x$ n’est pas asymptotiquement équivalent à $x - x = 0$ : la limite de $\dfrac{\sin x - x}{x^3}$ équivaut à $-\dfrac{1}{6}$ (**Formule de Taylor**), alors que la substitution donnerait $0$.
:::

:::teorema{#gerarchia-degli-infiniti titolo="Croissances comparées"}
Pour $\alpha > 0$, $\beta > 0$, $a > 1$ :
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0, \qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
Comme $x \to +\infty$, les logarithmes grandissent plus lentement que *toutes* les puissances, et les puissances plus lentement que tous les exponentiels avec une base supérieure à $1$. Cela permet de calculer des formes $\dfrac{\infty}{\infty}$ avec des fonctions de différents types, où l’affacturage du plus haut degré ne s’applique pas. La preuve utilise un calcul différentiel et est reportée à ce chapitre.
$$
\lim_{x \to +\infty} \frac{x^3 + \ln x}{2^{x} + x^{5}}
= \lim_{x \to +\infty} \frac{x^{3}\left(1 + \dfrac{\ln x}{x^{3}}\right)}{2^{x}\left(1 + \dfrac{x^{5}}{2^{x}}\right)}
= \lim_{x \to +\infty} \frac{x^{3}}{2^{x}} \cdot \frac{1 + 0}{1 + 0} = 0
$$
Dans le numérateur et dans le dénominateur, on détermine le terme qui croît le plus rapidement selon l’**hiérarchie**.
:::

## Asymptotes

:::definizione{#definizione-asintoti titolo="Asymptotes"}
- $x = x_0$ est une **asymptote verticale** si *au moins une* des limites latérales de $f$ à $x_0$ est infinie.
- $y = L$ est une **asymptote horizontale** lorsque $x \to +\infty$ si $f(x) \to L \in \mathbb{R}$. On raisonne de même lorsque $x \to -\infty$.
- $y = mx + q$ avec $m \neq 0$ est une **asymptote oblique** lorsque $x \to +\infty$ si
$$
\begin{cases}
\displaystyle m = \lim_{x \to +\infty} \frac{f(x)}{x} \in \mathbb{R}, \ m \neq 0 \\[10pt]
\displaystyle q = \lim_{x \to +\infty} \bigl( f(x) - m x \bigr) \in \mathbb{R}
\end{cases}
$$
et de la même façon que $x \to -\infty$.

Les *deux* conditions de l’asymptote oblique doivent être vérifiées : si $m$ existe et est fini mais que $q$ est infini ou n’existe pas, l’asymptote oblique n’existe pas. Les asymptotes décrivent le graphique à la limite du domaine et sont utilisés à nouveau dans le croquis de courbe.

::grafico{f="x^2/(x-1);x+1" xmin=-5 xmax=6 ymin=-8 ymax=10 asintoti="x=1" titolo="$y = \dfrac{x^2}{x - 1}$ : asymptote vertical $x = 1$ et asymptote oblique $y = x + 1$ (en pointillés)"}

:::

:::esempio
$f(x) = \dfrac{x^2 + 1}{x}$:
$$
\begin{gathered}
m = \lim_{x \to \pm\infty} \frac{x^2 + 1}{x^2} = 1, \\[6pt]
q = \lim_{x \to \pm\infty} \left( \frac{x^2 + 1}{x} - x \right)
= \lim_{x \to \pm\infty} \frac{1}{x} = 0 ,
\end{gathered}
$$
Ainsi, $y = x$ est une **asymptote oblique** des deux côtés et $x = 0$ est une **asymptote verticale** car $f(x) \to +\infty$ lorsque $x \to 0^+$.

::grafico{f="(x*x+1)/x;x" xmin=-5 xmax=5 ymin=-6 ymax=6 asintoti="x=0" titolo="$y = \dfrac{x^2 + 1}{x}$ avec l’asymptote vertical $x = 0$ et l’asymptote oblique $y = x$ (en pointillés)"}

:::

## Fonctions continues

:::definizione{#funzione-continua titolo="Fonction continue"}
Soit $f : A \to \mathbb{R}$ et soit $x_0 \in A$ un point d’accumulation de $A$. La fonction $f$ est **continue** à $x_0$ si
$$
\lim_{x \to x_0} f(x) = f(x_0) ,
$$
c’est-à-dire *que* si $f(x_0)$ existe, la limite existe et est finie, et les deux valeurs coïncident. $f$ est continu sur $A$ s’il est continu à *chaque* point. Pour une fonction continue, la limite est calculée par **substitution**, de sorte que le calcul d’une limite ne nécessite que des travaux sous une forme indéterminée.
:::

:::teorema{#continuita-funzioni-elementari titolo="Continuité des fonctions élémentaires"}
Les polynômes, les fonctions rationnelles, les puissances, les exponentiels, les logarithmes, les fonctions trigonométriques et leurs inverses sont continus à chaque point de leur domaine. Les sommes, les produits, les quotients (avec dénominateur non nul) et les compositions de fonctions **continues** sont continus. La partie sur les opérations découle du théorème sur les limites des sommes, des produits et des quotients avec $L = f(x_0)$ et $M = g(x_0)$ ; la continuité des fonctions élémentaires dérive de leur construction et est assumée. La continuité d’une fonction donnée est reconnue à partir de son expression : $\dfrac{e^{x} \sin x}{x^2 + 1}$ est **continu** sur $\mathbb{R}$ car il s’agit d’un quotient de fonctions continues avec un dénominateur qui ne s’annule jamais.
:::

:::definizione{#discontinuita titolo="Points de discontinuité"}
Soit $x_0$ un point d’accumulation du domaine de $f$. Si $x_0$ n’appartient pas au domaine, ou si elle lui appartient et que $f$ n’est pas continu à $x_0$, le point est une discontinuité qui est

- **amovible**, si la limite existe et est finie et diffère de $f(x_0)$, ou $f(x_0)$ n’est pas définie ; elle est supprimée en attribuant à $x_0$ la valeur de la limite ;
- a **saute** (premier type), si les limites unilatérales existent, sont finies et sont différentes ;
- **du deuxième type**, dans tous les autres cas : au moins une limite unilatérale est infinie ou n’existe pas.

::grafico{f="(x^2-1)/(x-1)" xmin=-2 xmax=3 ymin=-1 ymax=4 punti="1,2,vuoto" titolo="$y = \dfrac{x^2 - 1}{x - 1}$ n’est pas défini à $x = 1$ et la limite est égale à $2$ : discontinuité amovible"}

:::

:::esempio
$\dfrac{\sin x}{x}$ à $0$ : **amovible**, la limite est égale à $1$. La fonction de signe, $\operatorname{sgn}(x) = \pm 1$ pour $x \gtrless 0$, à $0$ : **saute**, les limites latérales valent $1$ et $-1$. $\dfrac{1}{x}$ à $0$ : **deuxième**, les limites latérales sont infinies.

::grafico{f="x/abs(x)" xmin=-3 xmax=3 ymin=-2 ymax=2 punti="0,1,vuoto;0,-1,vuoto" titolo="$y = \operatorname{sgn}(x)$ : à $0$ les limites latérales valent $1$ et $-1$, discontinuité par saut"}

:::

## Théorèmes sur les fonctions continues<span id="théorèmes-sur-fonctions-continues"></span>

Ils tiennent pour $f$ continu sur un intervalle fermé et limité $[a, b]$ ; sans l’une des deux hypothèses, les conclusions *peut* échouent, comme le montrent les exemples.

::::teorema{#teorema-degli-zeri titolo="Théorème de Bolzano"}
Si $f$ est continu sur $[a, b]$ et $f(a)\, f(b) < 0$, il existe $c \in (a, b)$ avec $f(c) = 0$. Elle garantit une solution de $f(x) = 0$ *sans* résoudre l’équation : elle localise les racines des équations qui ne peuvent être résolues algébriquement, comme $x = \cos x$, et compte les zéros dans le dessin des courbes.
$$
x^3 + x - 1 = 0 \text{ a une solution dans } (0, 1): \quad f(0) = -1 < 0, \ f(1) = 1 > 0 .
$$

::grafico{f="x^3+x-1" xmin=-0.5 xmax=1.5 ymin=-2 ymax=2 punti="0,-1,pieno;1,1,pieno;0.6823,0,pieno,c" titolo="$f(x) = x^3 + x - 1$ est continu, $f(0) = -1 < 0$ et $f(1) = 1 > 0$ : le graphique traverse l’axe $x$ en un point $c \in (0, 1)$"}

:::dimostrazione
Soit $f(a) < 0 < f(b)$ (le cas inverse est analogue) et $E = \{ x \in [a, b] : f(x) < 0 \}$. $E$ contient $a$ et est limité par $b$, donc $c = \sup E \in [a, b]$ existe. Si $f(c) < 0$, alors par **préservation des signes** $f < 0$ dans un voisinage de $c$ ; puisque $f(b) > 0$, nous avons $c < b$, et le voisinage contiendrait des points de $E$ plus grands que $c$, en contradiction avec la définition de **borne supérieure**. Si $f(c) > 0$, alors $f > 0$ dans un voisinage $(c - \delta, c + \delta)$ ; puisque $f(a) < 0$, nous avons $c > a$, aucun point de $(c - \delta, c]$ ne se trouve dans $E$ et, puisque $c = \sup E$, aucun point plus grand que $c$ ne lui appartient, donc $c - \delta$ serait une borne supérieure de $E$ plus petit que $c$, une contradiction. Ainsi $f(c) = 0$ et $c \neq a, b$ puisque $f(a), f(b) \neq 0$.
:::
::::

:::richiamo{titolo="Théorème de conservation du signe"}
Si $f(x) \to L \neq 0$ comme $x \to x_0$, alors dans un voisinage de $x_0$, la fonction a le signe de $L$ (aux points autres que $x_0$).
:::

:::attenzione
Sans continuité, le théorème **ne s’applique pas** : $f(x) = -1$ pour $x \in [0, 1)$ et $f(x) = 1$ pour $x \in [1, 2]$ change de signe sur $[0, 2]$ et ne s’annule jamais.

::grafico{f="(x-1)/abs(x-1)+0*sqrt(x*(2-x))" xmin=-0.5 xmax=2.5 ymin=-1.6 ymax=1.6 punti="0,-1,pieno;1,-1,vuoto;1,1,pieno;2,1,pieno" titolo="La fonction est égale à $-1$ sur $[0, 1)$ et $1$ sur $[1, 2]$ : elle change de signe sans s’annuler, car elle n’est pas continue à $x = 1$"}

:::

::::teorema{#metodo-di-bisezione titolo="Méthode de dichotomie"}
Soit $f$ une fonction continue sur $[a, b]$ avec $f(a)\, f(b) < 0$. Définit les valeurs $a_0 = a$ et $b_0 = b$. Pour chaque $n \geq 0$, calculer le point médian
$$
c_n = \frac{a_n + b_n}{2} .
$$
Si $f(c_n) = 0$, alors $c_n$ est un zéro de $f$ et la procédure s’arrête. Sinon, $f$ présente des signes opposés aux valeurs de *exactement un* des intervalles $[a_n, c_n]$ et $[c_n, b_n]$. Prendre cet intervalle comme $[a_{n+1}, b_{n+1}]$. Si la procédure ne s’arrête jamais, les suites $(a_n)$ et $(b_n)$ convergent au même point $\xi \in [a, b]$, avec $f(\xi) = 0$ et
$$
|c_n - \xi| \leq \frac{b - a}{2^{n+1}} \qquad \text{pour tout } n .
$$
La méthode est approximative d’un zéro à toute précision souhaitée. Chaque étape réduit de moitié l’erreur liée. Pour déterminer combien d’étapes garantissent une erreur inférieure à $\varepsilon$, résolvez $\dfrac{b - a}{2^{n+1}} < \varepsilon$. L’argument donne également une deuxième preuve de l’existence d’un zéro.

:::dimostrazione
Par construction, pour chaque $n$ que nous avons
$$
a_n \leq a_{n+1} \leq b_{n+1} \leq b_n , \qquad b_n - a_n = \frac{b - a}{2^n} , \qquad f(a_n)\, f(b_n) < 0 .
$$
La suite $(a_n)$ est croissante au sens large et majorée par $b$, tandis que la suite $(b_n)$ est décroissante au sens large et minorée par $a$. Les deux convergent par le **théorème de convergence monotone**. Soient $\xi$ et $\eta$ soient leurs limites. Comme $b_n - a_n \to 0$, nous avons $\eta - \xi = 0$. Ainsi, les deux suites ont la même limite $\xi$, qui appartient à $[a, b]$. La fonction $f$ est continue à $\xi$, donc $f(a_n) \to f(\xi)$ et $f(b_n) \to f(\xi)$. Le produit $f(a_n)\, f(b_n)$ tend donc à $f(\xi)^2$. Chaque terme de la suite de produit est négatif, donc sa limite satisfait $f(\xi)^2 \leq 0$ et donc $f(\xi) = 0$. Enfin, $\xi$ et $c_n$ appartiennent tous deux à $[a_n, b_n]$, et $c_n$ est son point médian, donc
$$
|c_n - \xi| \leq \frac{b_n - a_n}{2} = \frac{b - a}{2^{n+1}} .
$$
:::
::::

:::richiamo{titolo="Théorème de convergence monotone"}
Chaque suite monotone bornée converge.
:::

:::esempio{titolo="Approcher une racine carrée"}
Le nombre $\sqrt{2}$ est le zéro positif de la fonction continue $f(x) = x^2 - 2$, avec $f(1) = -1 < 0$ et $f(2) = 2 > 0$. L’application de la bisection sur $[1, 2]$ donne
$$
\begin{aligned}
c_0 &= \frac{3}{2} , & f(c_0) &= \frac{1}{4} > 0 , & [a_1, b_1] &= \left[ 1, \frac{3}{2} \right] \\[8pt]
c_1 &= \frac{5}{4} , & f(c_1) &= -\frac{7}{16} < 0 , & [a_2, b_2] &= \left[ \frac{5}{4}, \frac{3}{2} \right] \\[8pt]
c_2 &= \frac{11}{8} , & f(c_2) &= -\frac{7}{64} < 0 , & [a_3, b_3] &= \left[ \frac{11}{8}, \frac{3}{2} \right] \\[8pt]
c_3 &= \frac{23}{16} , & f(c_3) &= \frac{17}{256} > 0 , & [a_4, b_4] &= \left[ \frac{11}{8}, \frac{23}{16} \right] \\[8pt]
c_4 &= \frac{45}{32} , & f(c_4) &= -\frac{23}{1024} < 0 , & [a_5, b_5] &= \left[ \frac{45}{32}, \frac{23}{16} \right]
\end{aligned}
$$
Après cinq étapes, $\dfrac{45}{32} \leq \sqrt{2} \leq \dfrac{23}{16}$, ou équivalent $1.40625 \leq \sqrt{2} \leq 1.4375$. Le point médian $c_5 = \dfrac{91}{64} \approx 1.4219$ est proche de $\sqrt{2}$ avec une erreur de $\dfrac{1}{64}$ au maximum. Pour garantir une erreur inférieure à $\dfrac{1}{1000}$ nous avons besoin de $2^{n+1} > 1000$, qui tient de $n = 9$ vers l’avant parce que $2^{10} = 1024$. L’application de la même procédure à $f(x) = x^2 - k$ avec $k > 0$ donne une approximation à $\sqrt{k}$.
:::

::::teorema{#teorema-di-weierstrass titolo="Théorème des bornes atteintes"}
Si $f$ est continu sur $[a, b]$, il atteint un **maximum et minimum**. En d’autres termes, il existe $x_m, x_M \in [a, b]$ tel que $f(x_m) \leq f(x) \leq f(x_M)$ pour chaque $x \in [a, b]$. Ce théorème garantit qu’une fonction continue sur un intervalle fermé et limité a les deux extrémités. Calcul différentiel nous dit où les chercher.

- $f(x) = x$ sur $(0, 1)$ : continu, sans maximum *ni* minimum, l’intervalle n’étant pas fermé.
- $f(x) = \dfrac{1}{x}$ sur $(0, 1]$ : continu, sans maximum, puisque l’intervalle n’est pas fermé à $0$ et que la fonction n’est pas liée.

:::dimostrazione
Nous construisons une suite de points où les valeurs de $f$ approchent la borne supérieure, puis extraient une suite convergente. Soit $M = \sup \{ f(x) : x \in [a, b] \}$, qui peut être fini ou $+\infty$. Par les propriétés de la borne supérieure, il existe une suite $(x_n)$ de points dans $[a, b]$ de telle sorte que $f(x_n) \to M$. La suite $(x_n)$ est bornée, de sorte que le **Théorème de Bolzano-Weierstrass** donne une suite de subséquence $(x_{n_k})$ convergent vers un point $x_M$. Passer à la limite de $a \leq x_{n_k} \leq b$ donne $a \leq x_M \leq b$, donc $x_M \in [a, b]$. Puisque $f$ est continu à $x_M$, nous avons $f(x_{n_k}) \to f(x_M)$. D’autre part, $\left( f(x_{n_k}) \right)$ est une sous-suite de $\left( f(x_n) \right)$, donc il tend vers $M$. Par **Unicité des limites**, $M = f(x_M)$. Ainsi la borne supérieure est fini et atteint par la fonction, donc c’est le maximum. Appliquer le même argument à $-f$ pour obtenir le minimum.
:::
::::

:::richiamo{titolo="Théorème de Bolzano-Weierstrass"}
Chaque suite bornée a une suite convergente. La preuve apparaît dans le chapitre sur les suites.
:::

::::teorema{#valori-intermedi titolo="Théorème des valeurs intermédiaires"}
Si $f$ est continu sur $[a, b]$ avec $m$ minimum et $M$ maximum pour chaque $y \in [m, M]$, il existe $x \in [a, b]$ avec $f(x) = y$ : l’**image** de $[a, b]$ est l’intervalle $[m, M]$. Une fonction continue sur un intervalle prend *toutes* les valeurs entre deux valeurs qu’elle prend ; c’est ainsi que l’image d’une fonction est déterminée et que les solutions de $f(x) = k$ sont comptées. Sans continuité, il ne tient pas : la fonction égale à $-1$ sur $[0, 1)$ et à $1$ sur $[1, 2]$ prend les valeurs $-1$ et $1$ mais pas la valeur $0$. Il ne tient pas non plus si le domaine n’est pas un intervalle : $\dfrac{1}{x}$ est continu sur le ensemble $[-1, 1] \setminus \{0\}$, prend les valeurs $-1$ et $1$ et ne prend pas la valeur $0$.

:::dimostrazione
Pour $y = m$ ou $y = M$, on retrouve la conclusion du **théorème des bornes atteintes**. Pour $m < y < M$, posons $g(x) = f(x) - y$. Cette fonction est continue et vérifie $g(x_m) = m - y < 0$ et $g(x_M) = M - y > 0$. D’après le **théorème de Bolzano** appliqué sur l’intervalle d’extrémités $x_m$ et $x_M$, il existe $x$ tel que $g(x) = 0$, soit $f(x) = y$.
:::
::::

:::richiamo{titolo="Théorème de Bolzano"}
Si $f$ est continu sur $[a, b]$ et $f(a)\, f(b) < 0$, il existe $c \in (a, b)$ avec $f(c) = 0$.
:::
