---
titolo: "Formulaire d’analyse I"
sommario: "Formules et conditions d’application pour les fonctions usuelles, la trigonométrie, les nombres complexes, les limites, les dérivées, les développements de Taylor, les intégrales, les intégrales impropres, les séries et les équations différentielles."
descrizione: "Formulaire d’analyse I en PDF. Limites usuelles, dérivées, développements de Maclaurin, primitives usuelles, séries et équations différentielles."
---

## Ensembles, récurrence et formule du binôme

Les preuves et les exemples sont présentés au chapitre [Ensembles, raisonnement par récurrence et fonctions usuelles](/fr/analisi-1/insiemi/teoria).

:::formula{#caratterizzazione-sup-inf titolo="Caractérisation des bornes supérieure et inférieure par epsilon"}
$$
L = \sup A \iff
\begin{cases}
a \leq L \quad \text{pour tout } a \in A \\[4pt]
\text{pour tout } \varepsilon > 0 \text{ il existe } a \in A \text{ tel que } a > L - \varepsilon
\end{cases}
$$
$$
\ell = \inf A \iff
\begin{cases}
a \geq \ell \quad \text{pour tout } a \in A \\[4pt]
\text{pour tout } \varepsilon > 0 \text{ il existe } a \in A \text{ tel que } a < \ell + \varepsilon
\end{cases}
$$
Ces caractérisations valent pour tout ensemble non vide $A \subseteq \mathbb{R}$ et pour $L, \ell \in \mathbb{R}$. Si $A$ n’est pas majoré, on pose $\sup A = +\infty$. Pour tout $M > 0$, il existe alors $a \in A$ tel que $a > M$. Le maximum de $A$ existe *si et seulement si* $\sup A \in A$ et vaut alors $\sup A$.
:::

:::formula{#principio-di-induzione titolo="Principe de récurrence"}
$$
\begin{cases}
P(n_0) \ \text{est vrai} \\[4pt]
P(n) \implies P(n+1) \quad \text{pour tout } n \geq n_0
\end{cases}
\qquad \implies \qquad P(n) \ \text{est vrai pour chaque } n \geq n_0
$$
La première condition est le cas de base, la seconde l’étape d’hérédité, dans laquelle $P(n)$ est l’hypothèse de récurrence. La conclusion exige que les *deux* conditions soient remplies.
:::

:::formula{#somme-notevoli titolo="Sommes usuelles"}
$$
\begin{gathered}
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \qquad
\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}, \\[8pt]
\sum_{k=1}^{n} k^3 = \left( \frac{n(n+1)}{2} \right)^{2}, \qquad
\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1)
\end{gathered}
$$
Les trois premières identités valent pour tout $n \geq 1$, la somme géométrique pour tout $n \in \mathbb{N}$ et tout $q \neq 1$. Pour $q = 1$, la somme vaut $n + 1$. On les démontre par récurrence sur $n$.
:::

:::formula{#disuguaglianza-di-bernoulli titolo="L’inégalité de Bernoulli"}
$$
(1 + x)^n \geq 1 + nx
$$
Cette propriété est valable pour chaque $x \geq -1$ et chaque $n \in \mathbb{N}$. Avec $x = 1$ on obtient $2^n \geq 1 + n$.
:::

:::formula{#fattoriale-binomiale titolo="Factorielle et coefficient binomial"}
$$
\begin{gathered}
n! = n \cdot (n-1) \cdots 2 \cdot 1, \qquad 0! = 1, \qquad (n+1)! = (n+1) \cdot n!, \\[8pt]
\binom{n}{k} = \frac{n!}{k!\,(n-k)!} = \frac{n(n-1)\cdots(n-k+1)}{k!}
\end{gathered}
$$
Le coefficient binomial est défini pour $n, k \in \mathbb{N}$ avec $0 \leq k \leq n$. Il compte les sous-ensembles à $k$ éléments d’un ensemble à $n$ éléments. La relation de récurrence permet de simplifier les facteurs. Par exemple, $\dfrac{10!}{8!} = 10 \cdot 9 = 90$.
:::

:::formula{#proprieta-coefficienti-binomiali titolo="Propriétés des coefficients binomiaux"}
$$
\begin{gathered}
\binom{n}{0} = \binom{n}{n} = 1, \qquad \binom{n}{k} = \binom{n}{n-k}, \\[8pt]
\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1} \quad (0 \leq k \leq n-1), \\[8pt]
\sum_{k=0}^{n} \binom{n}{k} = 2^n, \qquad \sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0 \quad (n \geq 1)
\end{gathered}
$$
La deuxième ligne donne la relation de Pascal, qui permet de construire le triangle de Pascal. Les deux sommes de la troisième ligne découlent de la formule du binôme pour $a = b = 1$ puis pour $a = 1$, $b = -1$.
:::

:::formula{#binomio-di-newton titolo="Formule du binôme de Newton"}
$$
\begin{gathered}
(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^{k}
= a^n + n\,a^{n-1} b + \binom{n}{2} a^{n-2} b^2 + \cdots + b^n, \\[8pt]
(a+b)^2 = a^2 + 2ab + b^2, \qquad (a+b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3
\end{gathered}
$$
La propriété est vraie pour chaque $a, b \in \mathbb{R}$ et chaque $n \in \mathbb{N}$. Le terme du développement qui contient $b^k$ est $\dbinom{n}{k} a^{n-k} b^k$.
:::

## Fonctions élémentaires et domaine naturel

Les propriétés des fonctions élémentaires et les règles du domaine sont dans le chapitre [Ensembles, raisonnement par récurrence et fonctions usuelles](/fr/analisi-1/insiemi/teoria).

:::formula{#proprieta-delle-potenze titolo="Propriétés des puissances"}
$$
\begin{gathered}
a^{x}\,a^{y} = a^{x+y}, \qquad \frac{a^{x}}{a^{y}} = a^{x-y}, \qquad (a^{x})^{y} = a^{xy}, \\[8pt]
(ab)^{x} = a^{x}\,b^{x}, \qquad a^{-x} = \frac{1}{a^{x}}, \qquad a^{0} = 1, \qquad a^{\frac{m}{n}} = \sqrt[n]{a^{m}}
\end{gathered}
$$
Ces règles valent pour $a, b > 0$ et $x, y \in \mathbb{R}$. La dernière suppose $m \in \mathbb{Z}$ et $n \geq 1$. Les exposants entiers permettent aussi des bases négatives. Une base nulle exige des exposants strictement positifs.
:::

:::formula{#radici-e-valore-assoluto titolo="Racines et valeur absolue"}
$$
\begin{gathered}
\sqrt{x^2} = |x|, \qquad \left( \sqrt{x} \right)^2 = x \ \ (x \geq 0), \qquad \sqrt{a\,b} = \sqrt{a}\,\sqrt{b} \ \ (a, b \geq 0), \\[8pt]
\sqrt[n]{x^n} = |x| \ \ (n \text{ pair}), \qquad \sqrt[n]{x^n} = x \ \ (n \text{ impair})
\end{gathered}
$$
La première vaut pour tout $x \in \mathbb{R}$. Pour $x = -3$, on a $\sqrt{9} = 3 = |-3|$. Les racines d’indice impair sont définies sur $\mathbb{R}$, celles d’indice pair sur $[0, +\infty)$.
:::

:::formula{#valore-assoluto titolo="Valeur absolue et inégalités"}
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\[2pt]
-x & \text{si } x < 0
\end{cases}
\qquad
|xy| = |x|\,|y|, \qquad |x + y| \leq |x| + |y|
$$
$$
\begin{gathered}
|f(x)| < a \iff -a < f(x) < a, \\[6pt]
|f(x)| > a \iff f(x) < -a \ \ \text{ou} \ \ f(x) > a
\end{gathered}
$$
Les deux équivalences sont valables pour $a > 0$. Pour $a < 0$ la première inégalité n’a pas de solutions et la seconde est satisfaite à chaque point du domaine de $f$.
:::

:::formula{#logaritmo titolo="Logarithme et ses propriétés"}
$$
\begin{gathered}
y = \log_a x \iff a^{y} = x, \qquad a^{\log_a x} = x, \qquad \log_a a^{x} = x, \\[8pt]
\log_a (xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \\[8pt]
\log_a x^{\alpha} = \alpha \log_a x, \qquad \log_a 1 = 0, \qquad \log_a a = 1
\end{gathered}
$$
Ces relations sont valables pour $a > 0$, $a \neq 1$, $x, y > 0$ et $\alpha \in \mathbb{R}$ ; dans l’identité $\log_a a^x = x$, la variable $x$ est n’importe quel nombre réel. Le logarithme à la base $e$ est indiqué par $\ln x$.
:::

:::formula{#cambio-di-base titolo="Changement de base et exponentielle de base e"}
$$
\log_a x = \frac{\log_b x}{\log_b a} = \frac{\ln x}{\ln a}, \qquad
a^{x} = e^{x \ln a}, \qquad
f(x)^{g(x)} = e^{\,g(x) \ln f(x)}
$$
La formule de changement de base vaut pour $a, b > 0$, $a \neq 1$, $b \neq 1$ et $x > 0$. L’écriture de $f(x)^{g(x)}$ comme exponentielle nécessite $f(x) > 0$ et est utilisée dans les limites et les dérivées de puissances à base et exposant variables.
:::

:::attenzione
Le logarithme d’une somme est différent de la somme des logarithmes. Par exemple $\ln(1 + 1) = \ln 2$, alors que $\ln 1 + \ln 1 = 0$. De plus, l’égalité $\log_a x^2 = 2 \log_a x$ nécessite $x > 0$ ; pour $x \neq 0$, on écrit $\log_a x^2 = 2 \log_a |x|$, car avec $x = -2$, on a $\log_2 4 = 2$ et $\log_2(-2)$ n’est pas défini.
:::

:::formula{#equazioni-esponenziali titolo="Équations et inéquations exponentielles"}
$$
\begin{gathered}
a^{x} = b \iff x = \log_a b \quad (b > 0), \\[8pt]
a^{f(x)} > a^{g(x)} \iff f(x) > g(x) \quad (a > 1), \\[6pt]
a^{f(x)} > a^{g(x)} \iff f(x) < g(x) \quad (0 < a < 1)
\end{gathered}
$$
Ces formules valent pour $a > 0$ et $a \neq 1$. Pour $b \leq 0$, l’équation $a^x = b$ n’a pas de solution, car l’exponentielle est strictement positive. Sa stricte monotonie justifie les équivalences entre les inéquations.
:::

:::formula{#disequazioni-logaritmiche titolo="Inéquations logarithmiques"}
$$
a > 1: \quad \log_a f(x) > \log_a g(x) \iff
\begin{cases}
f(x) > g(x) \\[2pt]
g(x) > 0
\end{cases}
$$
$$
0 < a < 1: \quad \log_a f(x) > \log_a g(x) \iff
\begin{cases}
f(x) < g(x) \\[2pt]
f(x) > 0
\end{cases}
$$
Le système impose la condition de définition du plus petit argument. Celle de l’autre en découle grâce à l’inégalité. Avec un nombre $c$ au second membre, on écrit $c = \log_a a^{c}$. Pour $a > 1$, l’inéquation $\log_a f(x) > c$ équivaut donc à $f(x) > a^{c}$.
:::

:::formula{#dominio-naturale titolo="Conditions de définition"}
$$
\begin{array}{ll}
\dfrac{N(x)}{D(x)} & D(x) \neq 0 \\[12pt]
\sqrt[n]{g(x)}, \ n \text{ pair} & g(x) \geq 0 \\[6pt]
\log_a g(x) & g(x) > 0 \\[6pt]
\tan g(x) & g(x) \neq \dfrac{\pi}{2} + k\pi, \ k \in \mathbb{Z} \\[12pt]
\arcsin g(x), \ \arccos g(x) & -1 \leq g(x) \leq 1 \\[6pt]
f(x)^{g(x)} & f(x) > 0
\end{array}
$$
Toutes les conditions de définition doivent être vérifiées simultanément. On les réunit dans un système dont les solutions forment le domaine de définition. Les racines d’indice impair, les exponentielles, $\sin$, $\cos$ et $\arctan$ n’imposent aucune restriction à leur argument.
:::

:::formula{#simmetrie-e-periodicita titolo="Symétries et périodicité"}
$$
\begin{gathered}
f(-x) = f(x) \ \ \text{(paire)}, \qquad f(-x) = -f(x) \ \ \text{(impaire)}, \\[6pt]
f(x + T) = f(x) \ \ \text{(périodique de période } T\text{)}, \\[8pt]
\sin(\omega x), \ \cos(\omega x) \ \text{ont pour période} \ \frac{2\pi}{|\omega|}, \qquad \tan(\omega x) \ \text{a pour période} \ \frac{\pi}{|\omega|}
\end{gathered}
$$
La parité et l’imparité exigent un domaine symétrique par rapport à l’origine. La courbe d’une fonction paire est symétrique par rapport à l’axe des $y$, celle d’une fonction impaire par rapport à l’origine. Les périodes de la deuxième ligne sont les périodes fondamentales et sont valables pour $\omega \neq 0$.
:::

:::formula{#trasformazioni-del-grafico titolo="Transformations de la courbe"}
$$
\begin{array}{ll}
f(x) + k & \text{translation verticale de } k \\[4pt]
f(x - k) & \text{translation horizontale de } k \\[4pt]
a\,f(x) & \text{étirement vertical par un facteur de } a \\[4pt]
f(ax) & \text{compression horizontale par un facteur de } a \\[4pt]
-f(x), \ \ f(-x) & \text{symétrie par rapport à l’axe } x, \text{ respectivement à l’axe } y \\[4pt]
|f(x)| & \text{la partie où } f(x) < 0 \text{ est remplacée par sa symétrique par rapport à l’axe } x \\[4pt]
f(|x|) & \text{la partie où } x \geq 0 \text{ est conservée et complétée par symétrie par rapport à l’axe } y
\end{array}
$$
Les translations sont vers le haut et vers la droite pour $k > 0$, vers le bas et vers la gauche pour $k < 0$. L’étirement et la compression se réfèrent à $a > 1$ ; pour $0 < a < 1$, les deux effets sont échangés.
:::

## Formules trigonométriques

Les définitions des fonctions trigonométriques et des principales identités figurent au chapitre [Ensembles, raisonnement par récurrence et fonctions usuelles](/fr/analisi-1/insiemi/teoria).

:::formula{#valori-notevoli titolo="Valeurs remarquables du sinus, du cosinus et de la tangente"}
$$
\begin{array}{c|cccccc}
x & 0 & \dfrac{\pi}{6} & \dfrac{\pi}{4} & \dfrac{\pi}{3} & \dfrac{\pi}{2} & \pi \\[8pt]
\hline
\sin x & 0 & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} & 1 & 0 \\[10pt]
\cos x & 1 & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} & 0 & -1 \\[10pt]
\tan x & 0 & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{non définie} & 0
\end{array}
$$
Les angles sont mesurés en radians, et l’angle de $180^\circ$ correspond à $\pi$. Les valeurs des autres quadrants sont obtenues avec les formules de réduction.
:::

:::formula{#identita-pitagorica titolo="Identité pythagoréenne et tangente"}
$$
\sin^2 x + \cos^2 x = 1, \qquad
\tan x = \frac{\sin x}{\cos x}, \qquad
1 + \tan^2 x = \frac{1}{\cos^2 x}
$$
La première identité vaut pour tout $x \in \mathbb{R}$, les deux autres pour $x \neq \dfrac{\pi}{2} + k\pi$ avec $k \in \mathbb{Z}$. Le sinus et le cosinus prennent leurs valeurs dans $[-1, 1]$ et ont pour période $2\pi$. La tangente a pour période $\pi$.
:::

:::formula{#archi-associati titolo="Formules de réduction"}
$$
\begin{gathered}
\sin(-x) = -\sin x, \qquad \cos(-x) = \cos x, \qquad \tan(-x) = -\tan x, \\[6pt]
\sin(\pi - x) = \sin x, \qquad \cos(\pi - x) = -\cos x, \\[6pt]
\sin(\pi + x) = -\sin x, \qquad \cos(\pi + x) = -\cos x, \\[6pt]
\sin\left( \frac{\pi}{2} - x \right) = \cos x, \qquad \cos\left( \frac{\pi}{2} - x \right) = \sin x
\end{gathered}
$$
Ces identités valent pour tout $x \in \mathbb{R}$, dans le domaine de définition de la tangente pour celles qui la concernent. Le sinus et la tangente sont impairs, le cosinus est pair.
:::

:::formula{#formule-di-addizione titolo="Formules d’addition et de soustraction"}
$$
\begin{gathered}
\sin(x \pm y) = \sin x \cos y \pm \cos x \sin y, \\[6pt]
\cos(x \pm y) = \cos x \cos y \mp \sin x \sin y, \\[6pt]
\tan(x \pm y) = \frac{\tan x \pm \tan y}{1 \mp \tan x \tan y}
\end{gathered}
$$
Les deux premières formules valent pour tout $x, y \in \mathbb{R}$, la troisième lorsque $\tan x$, $\tan y$ et $\tan(x \pm y)$ sont définis.
:::

:::formula{#duplicazione-e-linearizzazione titolo="Formules de duplication et de réduction des puissances"}
$$
\begin{gathered}
\sin 2x = 2 \sin x \cos x, \qquad
\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x, \\[8pt]
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}, \qquad
\tan 2x = \frac{2 \tan x}{1 - \tan^2 x}
\end{gathered}
$$
Ces formules valent pour tout $x \in \mathbb{R}$, la dernière lorsque $\tan x$ et $\tan 2x$ sont définis. En exprimant $\sin^2 x$ et $\cos^2 x$ en fonction de $\cos 2x$, on réduit le degré, ce qui facilite le calcul des intégrales.
:::

:::formula{#formule-parametriche titolo="Changement de variable par la tangente de l’angle moitié"}
$$
t = \tan \frac{x}{2}: \qquad
\sin x = \frac{2t}{1 + t^2}, \qquad
\cos x = \frac{1 - t^2}{1 + t^2}, \qquad
\tan x = \frac{2t}{1 - t^2}
$$
Ces relations valent pour $x \neq \pi + 2k\pi$ avec $k \in \mathbb{Z}$. La troisième exige aussi $t^2 \neq 1$, soit $x \neq \dfrac{\pi}{2} + k\pi$. Elles transforment une expression rationnelle en $\sin x$ et $\cos x$ en une expression rationnelle en $t$.
:::

:::formula{#combinazione-di-seno-e-coseno titolo="Combinaison linéaire de sinus et de cosinus"}
$$
a \sin x + b \cos x = R \sin(x + \varphi), \qquad
R = \sqrt{a^2 + b^2}, \quad \cos\varphi = \frac{a}{R}, \quad \sin\varphi = \frac{b}{R}
$$
Cette formule s’applique pour $a, b \in \mathbb{R}$ non tous deux nuls. Elle ramène une équation linéaire en sinus et en cosinus, comme $\sin x + \cos x = 1$, à une équation élémentaire. Dans cet exemple, $\sin x + \cos x = \sqrt{2} \sin\left( x + \dfrac{\pi}{4} \right)$.
:::

:::formula{#equazioni-goniometriche titolo="Équations trigonométriques élémentaires"}
$$
\begin{gathered}
\sin x = m \iff x = \arcsin m + 2k\pi \ \ \text{ou} \ \ x = \pi - \arcsin m + 2k\pi, \\[6pt]
\cos x = m \iff x = \pm \arccos m + 2k\pi, \qquad
\tan x = m \iff x = \arctan m + k\pi
\end{gathered}
$$
Les deux premières équations n’admettent de solutions *que* pour $-1 \leq m \leq 1$, la troisième pour tout $m \in \mathbb{R}$. Dans tous les cas, $k \in \mathbb{Z}$. On résout les inéquations sur le cercle trigonométrique sur une période, puis on étend les solutions par périodicité.
:::

:::formula{#funzioni-goniometriche-inverse titolo="Arcsinus, arccosinus et arctangente"}
$$
\begin{gathered}
\arcsin : [-1, 1] \to \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right], \qquad
\arccos : [-1, 1] \to [0, \pi], \qquad
\arctan : \mathbb{R} \to \left( -\frac{\pi}{2}, \frac{\pi}{2} \right), \\[8pt]
\arcsin x + \arccos x = \frac{\pi}{2}, \qquad
\arctan x + \arctan \frac{1}{x} = \pm \frac{\pi}{2}
\end{gathered}
$$
La première identité vaut pour $x \in [-1, 1]$. Dans la seconde, on choisit le signe $+$ pour $x > 0$ et le signe $-$ pour $x < 0$. De plus, $\sin(\arcsin x) = x$ pour tout $x \in [-1, 1]$, mais $\arcsin(\sin x) = x$ *seulement* pour $x \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$.
:::

:::formula{#funzioni-iperboliche titolo="Fonctions hyperboliques"}
$$
\sinh x = \frac{e^{x} - e^{-x}}{2}, \qquad
\cosh x = \frac{e^{x} + e^{-x}}{2}, \qquad
\cosh^2 x - \sinh^2 x = 1
$$
Ces fonctions sont définies sur $\mathbb{R}$. La fonction $\sinh x$ est impaire et a pour image $\mathbb{R}$. La fonction $\cosh x$ est paire et a pour image $[1, +\infty)$. La fonction réciproque du sinus hyperbolique est $\ln\left( x + \sqrt{x^2 + 1} \right)$.
:::

## Nombres complexes

Le chapitre [Nombres complexes](/fr/analisi-1/numeri-complessi/teoria) contient les preuves et les exemples.

:::formula{#operazioni-in-forma-algebrica titolo="Opérations sous forme algébrique"}
$$
\begin{gathered}
z = a + ib, \qquad i^2 = -1, \qquad \operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b, \\[6pt]
(a + ib)(c + id) = (ac - bd) + i(ad + bc), \\[6pt]
\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{c^2 + d^2} = \frac{ac + bd}{c^2 + d^2} + i\,\frac{bc - ad}{c^2 + d^2}
\end{gathered}
$$
Ces relations sont valables pour $a, b, c, d \in \mathbb{R}$, et le quotient pour $c + id \neq 0$. Les puissances de $i$ se répètent avec la période $4$, puisque $i^2 = -1$, $i^3 = -i$, $i^4 = 1$ ; donc $i^n = i^r$, où $r$ est le reste de la division de $n$ par $4$.
:::

:::formula{#coniugato-e-modulo titolo="Conjugaison et module"}
$$
\begin{gathered}
\bar{z} = a - ib, \qquad |z| = \sqrt{a^2 + b^2}, \qquad z\,\bar{z} = |z|^2, \qquad \frac{1}{z} = \frac{\bar{z}}{|z|^2}, \\[6pt]
z + \bar{z} = 2\operatorname{Re}(z), \qquad z - \bar{z} = 2i\operatorname{Im}(z), \qquad
\overline{z + w} = \bar{z} + \bar{w}, \qquad \overline{zw} = \bar{z}\,\bar{w}, \\[6pt]
|zw| = |z|\,|w|, \qquad \left| \frac{z}{w} \right| = \frac{|z|}{|w|}, \qquad |z + w| \leq |z| + |w|
\end{gathered}
$$
Ces propriétés valent pour tous nombres complexes $z = a + ib$ et $w$, avec $z \neq 0$ dans la formule pour l’inverse et $w \neq 0$ dans le quotient. Le nombre $z$ est réel *si et seulement si* $z = \bar{z}$.
:::

:::formula{#forma-trigonometrica titolo="Forme trigonométrique et argument principal"}
$$
z = \rho\,(\cos\theta + i \sin\theta), \qquad \rho = |z|, \qquad \cos\theta = \frac{a}{\rho}, \quad \sin\theta = \frac{b}{\rho}
$$
$$
\theta =
\begin{cases}
\arctan \dfrac{b}{a} & \text{si } a > 0 \\[10pt]
\arctan \dfrac{b}{a} + \pi & \text{si } a < 0, \ b \geq 0 \\[10pt]
\arctan \dfrac{b}{a} - \pi & \text{si } a < 0, \ b < 0 \\[10pt]
\dfrac{\pi}{2} & \text{si } a = 0, \ b > 0 \\[10pt]
-\dfrac{\pi}{2} & \text{si } a = 0, \ b < 0
\end{cases}
$$
Cette propriété est valable pour $z = a + ib \neq 0$. La formule donne l’argument principal $\theta \in (-\pi, \pi]$, et chaque autre argument diffère de $\theta$ par un multiple entier de $2\pi$.
:::

:::formula{#formula-di-eulero titolo="Formule d’Euler et forme exponentielle"}
$$
\begin{gathered}
e^{i\theta} = \cos\theta + i \sin\theta, \qquad z = \rho\, e^{i\theta}, \qquad \bar{z} = \rho\, e^{-i\theta}, \\[6pt]
\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}
\end{gathered}
$$
Ces relations sont valables pour $\theta \in \mathbb{R}$ et $\rho = |z| > 0$. Les exponentielles $e^{i\theta}$ et $e^{i\varphi}$ coïncident *si et seulement si* $\theta - \varphi$ est un multiple entier de $2\pi$. Les valeurs fréquemment utilisées sont $e^{i\pi} = -1$ et $e^{i\frac{\pi}{2}} = i$.
:::

:::formula{#prodotto-e-de-moivre titolo="Produit, quotient et formule de De Moivre"}
$$
\begin{gathered}
z\,w = \rho\sigma\, e^{i(\theta + \varphi)}, \qquad \frac{z}{w} = \frac{\rho}{\sigma}\, e^{i(\theta - \varphi)}, \\[6pt]
z^n = \rho^n e^{in\theta} = \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr)
\end{gathered}
$$
Ces relations sont valables pour $z = \rho e^{i\theta}$ et $w = \sigma e^{i\varphi}$ avec $\rho, \sigma > 0$, et pour chaque entier $n \geq 1$. Dans le produit, les modules sont multipliés et les arguments ajoutés.
:::

:::formula{#radici-n-esime titolo="Racines n-ièmes"}
$$
z^n = w \iff z = z_k = \sqrt[n]{\sigma}\; e^{\,i\frac{\varphi + 2k\pi}{n}}, \qquad k = 0, 1, \dots, n - 1
$$
Pour $w = \sigma e^{i\varphi} \neq 0$ et un entier $n \geq 1$, il existe *exactement* $n$ solutions. Elles ont pour module $\sqrt[n]{\sigma}$ et forment les sommets d’un polygone régulier à $n$ côtés centré à l’origine. Les racines $n$-ièmes de l’unité sont $e^{\,i\frac{2k\pi}{n}}$. Pour $n = 4$, on obtient $1$, $i$, $-1$ et $-i$.
:::

:::formula{#equazioni-di-secondo-grado titolo="Équations du second degré dans le corps des complexes"}
$$
a z^2 + b z + c = 0, \qquad \Delta = b^2 - 4ac < 0, \qquad z = \frac{-b \pm i\sqrt{-\Delta}}{2a}
$$
Cette propriété est valable pour $a, b, c \in \mathbb{R}$ avec $a \neq 0$, et les deux solutions sont des conjugués complexes. Avec des coefficients complexes, les solutions sont $z = \dfrac{-b \pm \delta}{2a}$, où $\delta$ est l’une des deux racines carrées complexes de $\Delta$.
:::

:::formula{#equazioni-con-coniugato-e-modulo titolo="Équations avec conjugué et module"}
$$
z = x + iy, \qquad \bar{z} = x - iy, \qquad |z| = \sqrt{x^2 + y^2}, \qquad
A = B \iff
\begin{cases}
\operatorname{Re}(A) = \operatorname{Re}(B) \\[2pt]
\operatorname{Im}(A) = \operatorname{Im}(B)
\end{cases}
$$
Cette méthode s’applique aux équations contenant $\bar{z}$, $|z|$, $\operatorname{Re}(z)$ ou $\operatorname{Im}(z)$. En posant $z = x + iy$ avec $x, y \in \mathbb{R}$, on ramène l’égalité des deux membres $A$ et $B$ à un système de deux équations réelles d’inconnues $x$ et $y$.
:::

:::formula{#luoghi-geometrici titolo="Lieux géométriques dans le plan complexe"}
$$
\begin{gathered}
|z - z_0| = r \ \ \text{cercle de centre } z_0 \text{ et de rayon } r, \\[6pt]
|z - z_0| \leq r \ \ \text{disque de centre } z_0 \text{ et de rayon } r, \\[6pt]
|z - z_1| = |z - z_2| \ \ \text{médiatrice du segment d’extrémités } z_1, z_2, \\[6pt]
\operatorname{Re}(z) = k \ \ \text{droite } x = k, \qquad \operatorname{Im}(z) = k \ \ \text{droite } y = k
\end{gathered}
$$
Ces relations sont valables pour $r > 0$, $z_1 \neq z_2$ et $k \in \mathbb{R}$. Le nombre $|z - w|$ est la distance entre les points $z$ et $w$.
:::

:::formula{#fattorizzazione-dei-polinomi titolo="Théorème fondamental de l’algèbre et factorisation réelle"}
$$
\begin{gathered}
p(z) = a_n (z - z_1)(z - z_2) \cdots (z - z_n), \\[6pt]
(z - z_0)(z - \bar{z}_0) = z^2 - 2\alpha z + \alpha^2 + \beta^2 \quad (z_0 = \alpha + i\beta)
\end{gathered}
$$
Tout polynôme de degré $n \geq 1$ à coefficients complexes possède $n$ racines $z_1, \dots, z_n$ comptées avec leur multiplicité. Si les coefficients sont réels, les racines non réelles sont conjuguées deux à deux avec la même multiplicité. Le produit de deux facteurs conjugués est un trinôme réel du second degré de discriminant $-4\beta^2 < 0$.
:::

## Limites, formes indéterminées et continuité

Les définitions et les théorèmes sont dans le chapitre [Limites et continuité](/fr/analisi-1/limiti/teoria).

:::formula{#operazioni-con-gli-infiniti titolo="Opérations avec des limites infinies"}
$$
\begin{gathered}
L + (\pm\infty) = \pm\infty, \qquad (+\infty) + (+\infty) = +\infty, \qquad (-\infty) + (-\infty) = -\infty, \\[6pt]
L \cdot (\pm\infty) = \pm\infty \ \ (L > 0), \qquad L \cdot (\pm\infty) = \mp\infty \ \ (L < 0), \qquad (+\infty) \cdot (\pm\infty) = \pm\infty, \\[6pt]
\frac{L}{\pm\infty} = 0, \qquad \frac{L}{0^{+}} = +\infty \ \ (L > 0), \qquad \frac{L}{0^{-}} = -\infty \ \ (L > 0)
\end{gathered}
$$
Ici $L \in \mathbb{R}$ est la limite de l’un des deux termes, et $0^{+}$, $0^{-}$ désignent une fonction qui tend vers $0$ tout en restant positive ou négative ; pour $L < 0$, les signes des deux derniers sont échangés. Si $f \to L$ et $g \to M$ avec $L, M \in \mathbb{R}$, les limites de la somme, du produit et du quotient sont calculées avec les opérations sur $L$ et $M$, avec $M \neq 0$ dans le quotient.
:::

:::formula{#forme-indeterminate titolo="Formes indéterminées"}
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0}
$$
Dans ces cas, la limite dépend des fonctions et non seulement des limites des différents termes. Les trois dernières se ramènent à $0 \cdot \infty$ avec $f(x)^{g(x)} = e^{\,g(x) \ln f(x)}$, valide pour $f(x) > 0$. Le quotient $\dfrac{L}{0}$ avec $L \neq 0$ donne une limite infinie, avec le signe déterminé par le signe de $L$ et par celui du dénominateur.
:::

:::formula{#limiti-delle-funzioni-elementari titolo="Limites des fonctions élémentaires"}
$$
\begin{gathered}
\lim_{x \to +\infty} e^{x} = +\infty, \qquad \lim_{x \to -\infty} e^{x} = 0, \qquad
\lim_{x \to 0^{+}} \ln x = -\infty, \qquad \lim_{x \to +\infty} \ln x = +\infty, \\[6pt]
\lim_{x \to +\infty} x^{\alpha} = +\infty \ \ (\alpha > 0), \qquad \lim_{x \to +\infty} x^{\alpha} = 0 \ \ (\alpha < 0), \qquad
\lim_{x \to \pm\infty} \arctan x = \pm\frac{\pi}{2}, \\[6pt]
\lim_{x \to +\infty} a^{x} = +\infty \ \ (a > 1), \qquad \lim_{x \to +\infty} a^{x} = 0 \ \ (0 < a < 1), \qquad
\lim_{x \to 0^{\pm}} \frac{1}{x} = \pm\infty
\end{gathered}
$$
Pour $x \to -\infty$ on a $a^x \to 0$ si $a > 1$ et $a^x \to +\infty$ si $0 < a < 1$. Chaque fonction élémentaire est continue sur son domaine, donc à un point du domaine la limite est la valeur de la fonction.
:::

:::formula{#rapporti-di-polinomi titolo="Polynômes et quotients de polynômes à l’infini"}
$$
\lim_{x \to \pm\infty} \frac{a_n x^n + \cdots + a_0}{b_m x^m + \cdots + b_0}
= \lim_{x \to \pm\infty} \frac{a_n x^n}{b_m x^m}
=
\begin{cases}
\dfrac{a_n}{b_m} & \text{si } n = m \\[10pt]
0 & \text{si } n < m \\[4pt]
\pm\infty & \text{si } n > m
\end{cases}
$$
Cette propriété vaut pour $a_n \neq 0$ et $b_m \neq 0$, parce que pour $x \to \pm\infty$ un polynôme est asymptotique à son terme de plus haut degré. Pour $n > m$, le signe de l’infini est le signe de $\dfrac{a_n}{b_m}\, x^{\,n-m}$.
:::

:::formula{#scomposizioni-e-ruffini titolo="Factorisations et critère de divisibilité"}
$$
\begin{gathered}
a^2 - b^2 = (a - b)(a + b), \qquad
a^3 \mp b^3 = (a \mp b)(a^2 \pm ab + b^2), \\[6pt]
a^n - b^n = (a - b)\left( a^{n-1} + a^{n-2} b + \cdots + a b^{n-2} + b^{n-1} \right), \\[6pt]
a x^2 + b x + c = a\,(x - x_1)(x - x_2)
\end{gathered}
$$
La dernière formule vaut pour $a \neq 0$ et $\Delta = b^2 - 4ac \geq 0$. Les racines $x_1$ et $x_2$ du trinôme coïncident si $\Delta = 0$. D’après le **critère de divisibilité**, si $P(x_0) = 0$, le polynôme $P(x)$ est divisible par $x - x_0$. Dans une limite de forme $\dfrac{0}{0}$ pour un quotient de polynômes lorsque $x \to x_0$, on met $x - x_0$ en facteur puis on simplifie.
:::

:::formula{#razionalizzazione titolo="Rationalisation"}
$$
\begin{gathered}
\sqrt{A} - \sqrt{B} = \frac{A - B}{\sqrt{A} + \sqrt{B}}, \qquad
\sqrt[3]{A} - \sqrt[3]{B} = \frac{A - B}{\sqrt[3]{A^2} + \sqrt[3]{A B} + \sqrt[3]{B^2}}, \\[8pt]
\lim_{x \to +\infty} \left( \sqrt{x^2 + bx + c} - x \right) = \frac{b}{2}
\end{gathered}
$$
La première identité vaut pour $A, B \geq 0$ non tous deux nuls, la deuxième pour $A, B$ réels non tous deux nuls et la troisième pour tout $b, c \in \mathbb{R}$. Elles servent à lever les formes $+\infty - \infty$ et $\dfrac{0}{0}$ avec des racines. Pour $x \to -\infty$, on a $\sqrt{x^2} = |x| = -x$, donc $\sqrt{x^2 + bx + c} \sim -x$.
:::

:::formula{#cambio-di-variabile-nei-limiti titolo="Changement de variable dans une limite"}
$$
\lim_{x \to x_0} f(g(x)) = \lim_{y \to y_0} f(y) = L
$$
La formule vaut si $g(x) \to y_0$ lorsque $x \to x_0$, si $f(y) \to L$ lorsque $y \to y_0$ et si $g(x) \neq y_0$ dans un voisinage de $x_0$, sauf éventuellement en $x_0$. Cette dernière condition est inutile si $f$ est continue en $y_0$. Par exemple, $\displaystyle\lim_{x \to 0} \frac{\sin 3x}{3x} = \lim_{y \to 0} \frac{\sin y}{y} = 1$ avec $y = 3x$.
:::

:::formula{#teorema-del-confronto titolo="Théorème des gendarmes"}
$$
\begin{gathered}
g(x) \leq f(x) \leq h(x), \quad g(x) \to L, \quad h(x) \to L \implies f(x) \to L, \\[6pt]
|f(x)| \leq C, \quad g(x) \to 0 \implies f(x)\, g(x) \to 0
\end{gathered}
$$
Les inégalités sont nécessaires dans un voisinage de $x_0$, sauf éventuellement à $x_0$, avec $L \in \mathbb{R}$ et $C$ une constante. Avec une limite infinie, une inégalité suffit, car à partir de $f(x) \geq g(x)$ et $g(x) \to +\infty$ il s’ensuit que $f(x) \to +\infty$. De la deuxième ligne, il suit, par exemple, que $\dfrac{\sin x}{x} \to 0$ pour $x \to +\infty$.
:::

:::formula{#continuita-e-discontinuita titolo="Continuité et points de discontinuité"}
$$
f \ \text{continue en } x_0 \iff \lim_{x \to x_0} f(x) = f(x_0)
$$
Cette caractérisation vaut pour $x_0$ appartenant au domaine et point d’accumulation de celui-ci. Une discontinuité en $x_0$ est dite

- éliminable si la limite existe, est finie et diffère de $f(x_0)$, ou si $f(x_0)$ n’est pas définie en ce point,
- de première espèce (saut) si les limites à gauche et à droite existent, sont finies et diffèrent,
- de la seconde espèce, si *au moins une* des limites unilatérales est infinie ou n’existe pas.
:::

:::formula{#teoremi-sulle-funzioni-continue titolo="Théorème de Bolzano, théorème des bornes atteintes et théorème des valeurs intermédiaires"}
$$
\begin{gathered}
f(a)\, f(b) < 0 \implies \text{il existe } c \in (a, b) \text{ tel que } f(c) = 0, \\[6pt]
\text{il existe } x_m, x_M \in [a, b] \text{ tel que } f(x_m) \leq f(x) \leq f(x_M) \ \text{pour tout } x \in [a, b], \\[6pt]
f\bigl( [a, b] \bigr) = [m, M]
\end{gathered}
$$
Les trois énoncés supposent $f$ continue sur le segment $[a, b]$. À la troisième ligne, $m$ et $M$ sont le minimum et le maximum de $f$ sur $[a, b]$. Le théorème de Bolzano permet de localiser les solutions de $f(x) = 0$. Le théorème des bornes atteintes garantit l’existence du maximum et du minimum.
:::

:::formula{#asintoti titolo="Asymptotes verticales, horizontales et obliques"}
$$
\begin{gathered}
x = x_0 \ \text{verticale :} \quad \lim_{x \to x_0^{+}} f(x) = \pm\infty \ \ \text{ou} \ \ \lim_{x \to x_0^{-}} f(x) = \pm\infty, \\[8pt]
y = L \ \text{horizontale :} \quad \lim_{x \to +\infty} f(x) = L \in \mathbb{R}, \\[8pt]
y = mx + q \ \text{oblique :} \quad
\begin{cases}
\displaystyle m = \lim_{x \to +\infty} \frac{f(x)}{x} \in \mathbb{R}, \ m \neq 0 \\[10pt]
\displaystyle q = \lim_{x \to +\infty} \bigl( f(x) - mx \bigr) \in \mathbb{R}
\end{cases}
\end{gathered}
$$
Pour $x \to -\infty$, les définitions sont analogues, et les asymptotes peuvent être différentes des deux côtés. L’asymptote oblique existe *si et seulement si* les deux limites existent et sont finies, avec $m \neq 0$. De même, une fonction a au plus une asymptote horizontale ou oblique.
:::

## Limites usuelles et croissances comparées

Les limites usuelles sont prouvées au chapitre [Limites et continuité](/fr/analisi-1/limiti/teoria).

:::formula{#limiti-notevoli-goniometrici titolo="Limites trigonométriques usuelles"}
$$
\begin{gathered}
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1, \\[8pt]
\lim_{x \to 0} \frac{\arcsin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{\arctan x}{x} = 1
\end{gathered}
$$
Ces formules s’appliquent lorsque $x$ est mesuré en radians. On peut remplacer $x$ par une fonction $f(x)$ telle que $f(x) \to 0$ lorsque $x \to x_0$ et $f(x) \neq 0$ au voisinage de $x_0$. Par exemple, $\displaystyle\lim_{x \to x_0} \frac{\sin f(x)}{f(x)} = 1$. Elles servent à lever les formes $\dfrac{0}{0}$ en trigonométrie.
:::

:::formula{#limiti-notevoli-con-e titolo="Limites usuelles faisant intervenir le nombre e"}
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{1}{x} \right)^{x} = e, \qquad
\lim_{x \to \pm\infty} \left( 1 + \frac{a}{x} \right)^{x} = e^{a}, \qquad
\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e
$$
La seconde formule vaut pour tout $a \in \mathbb{R}$. Le nombre $e = 2{,}71828\ldots$ est la base des logarithmes népériens. Ces limites permettent de lever les formes $1^{\infty}$.
:::

:::formula{#limiti-notevoli-esponenziali titolo="Limites usuelles des exponentielles et des logarithmes"}
$$
\begin{gathered}
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1, \qquad
\lim_{x \to 0} \frac{(1 + x)^{\alpha} - 1}{x} = \alpha, \\[8pt]
\lim_{x \to 0} \frac{a^{x} - 1}{x} = \ln a, \qquad
\lim_{x \to 0} \frac{\log_a (1 + x)}{x} = \frac{1}{\ln a}
\end{gathered}
$$
Ces relations valent pour $\alpha \in \mathbb{R}$ et $a > 0$, avec $a \neq 1$ dans la dernière. Quant aux limites trigonométriques, à la place de $x$, on peut écrire une fonction qui tend vers $0$ et ne s’annule pas près du point.
:::

:::formula{#forma-uno-alla-infinito titolo="Forme indéterminée 1 à la puissance infinie"}
$$
\lim_{x \to x_0} f(x)^{g(x)} = e^{\,L}, \qquad L = \lim_{x \to x_0} g(x)\,\bigl( f(x) - 1 \bigr)
$$
La formule vaut si $f(x) > 0$, $f(x) \to 1$, $g(x) \to \pm\infty$ et si la limite $L$ existe et est finie. Si $L = +\infty$, la limite vaut $+\infty$ et si $L = -\infty$, elle vaut $0$. Cette formule découle de $f(x)^{g(x)} = e^{\,g(x) \ln f(x)}$ et de $\ln f(x) \sim f(x) - 1$.
:::

:::formula{#funzioni-asintotiche titolo="Équivalents lorsque x tend vers 0"}
$$
\begin{gathered}
\sin x \sim x, \qquad \tan x \sim x, \qquad \arcsin x \sim x, \qquad \arctan x \sim x, \qquad 1 - \cos x \sim \frac{x^2}{2}, \\[8pt]
e^{x} - 1 \sim x, \qquad a^{x} - 1 \sim x \ln a, \qquad \ln(1 + x) \sim x, \qquad (1 + x)^{\alpha} - 1 \sim \alpha x
\end{gathered}
$$
Ces équivalences valent pour $x \to 0$, avec $a > 0$, $a \neq 1$ et $\alpha \neq 0$, et à la place de $x$, on peut écrire une fonction infinitésimale. Dans un produit ou dans un quotient, un facteur peut être remplacé par une fonction asymptotiquement équivalente sans changer la limite. La notation $f \sim g$ signifie $\dfrac{f(x)}{g(x)} \to 1$, la notation $f = o(g)$ signifie $\dfrac{f(x)}{g(x)} \to 0$.
:::

:::attenzione
On peut remplacer un facteur par un équivalent dans un produit ou un quotient. Dans une somme ou une différence, la substitution peut fausser le résultat. Pour $x \to 0$, on a $\sin x \sim x$ et $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3} = -\frac{1}{6}$, alors que remplacer $x$ par $\sin x$ donnerait $0$. On utilise alors des développements de Taylor.
:::

:::formula{#gerarchia-degli-infiniti titolo="Croissances comparées"}
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0, \qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0, \qquad
\lim_{x \to 0^{+}} x^{\alpha}\, |\ln x|^{\beta} = 0
$$
Ces relations valent pour $\alpha > 0$, $\beta > 0$ et $a > 1$. Pour $x \to +\infty$, le logarithme croît moins vite que toute puissance, et toute puissance moins vite que toute exponentielle de base supérieure à $1$. Dans les formes $\dfrac{\infty}{\infty}$, on met en facteur le terme dominant au numérateur et au dénominateur.
:::

:::formula{#gerarchia-per-le-successioni titolo="Hiérarchie des taux de croissance des suites"}
$$
\lim_{n \to +\infty} \frac{(\ln n)^{\beta}}{n^{\alpha}} = 0, \qquad
\lim_{n \to +\infty} \frac{n^{\alpha}}{a^{n}} = 0, \qquad
\lim_{n \to +\infty} \frac{a^{n}}{n!} = 0, \qquad
\lim_{n \to +\infty} \frac{n!}{n^{n}} = 0
$$
Pour $\alpha > 0$, $\beta > 0$ et $a > 1$, les suites divergentes se classent de la plus lente à la plus rapide. On obtient successivement $(\ln n)^{\beta}$, $n^{\alpha}$, $a^n$, $n!$, $n^n$.
:::

:::formula{#limiti-notevoli-di-successioni titolo="Limites usuelles de suites"}
$$
\begin{gathered}
\lim_{n \to +\infty} \sqrt[n]{n} = 1, \qquad
\lim_{n \to +\infty} \sqrt[n]{a} = 1, \qquad
\lim_{n \to +\infty} \left( 1 + \frac{a}{n} \right)^{n} = e^{a}, \\[8pt]
\lim_{n \to +\infty} q^{n} =
\begin{cases}
0 & \text{si } |q| < 1 \\[2pt]
1 & \text{si } q = 1 \\[2pt]
+\infty & \text{si } q > 1
\end{cases}
\end{gathered}
$$
La deuxième limite vaut pour $a > 0$, la troisième pour tout $a \in \mathbb{R}$. Pour $q \leq -1$, la suite $q^n$ n’a pas de limite. La première limite découle de $\sqrt[n]{n} = e^{\frac{\ln n}{n}}$ et des croissances comparées.
:::

## Dérivées

Les règles de dérivation sont prouvées dans le chapitre [Calcul différentiel et formule de Taylor](/fr/analisi-1/derivate/teoria).

:::formula{#derivata-e-retta-tangente titolo="Dérivée, dérivées à gauche et à droite et équation de la tangente"}
$$
\begin{gathered}
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}, \qquad
f'_{\pm}(x_0) = \lim_{h \to 0^{\pm}} \frac{f(x_0 + h) - f(x_0)}{h}, \\[8pt]
y = f(x_0) + f'(x_0)\,(x - x_0)
\end{gathered}
$$
La fonction $f$ est dérivable au point $x_0$ intérieur à son domaine si la première limite existe et est *finie*. Cela équivaut à l’existence de dérivées à gauche et à droite finies et égales. La troisième formule donne l’équation de la tangente au point $(x_0, f(x_0))$. Une fonction dérivable en $x_0$ est continue en $x_0$.
:::

:::formula{#regole-di-derivazione titolo="Règles de dérivation"}
$$
\begin{gathered}
(f + g)' = f' + g', \qquad (c\,f)' = c\,f', \qquad (f\,g)' = f'\,g + f\,g', \\[8pt]
\left( \frac{f}{g} \right)' = \frac{f'\,g - f\,g'}{g^2}, \qquad \left( \frac{1}{g} \right)' = -\frac{g'}{g^2}
\end{gathered}
$$
Ces règles valent aux points où $f$ et $g$ sont dérivables, avec $c \in \mathbb{R}$ et $g \neq 0$ pour les deux dernières.
:::

:::formula{#derivata-composta-e-inversa titolo="Dérivée d’une composée et d’une fonction réciproque"}
$$
(f \circ g)'(x) = f'(g(x))\, g'(x), \qquad (f^{-1})'(y_0) = \frac{1}{f'(x_0)} \quad (y_0 = f(x_0))
$$
La première règle suppose $g$ dérivable en $x$ et $f$ dérivable en $g(x)$. On l’applique de l’extérieur vers l’intérieur en cas de compositions successives. La seconde suppose $f$ inversible et dérivable en $x_0$ avec $f'(x_0) \neq 0$, et $f^{-1}$ continue en $y_0$.
:::

:::formula{#derivate-elementari titolo="Dérivées des fonctions usuelles"}
$$
\begin{array}{ll|ll}
f(x) & f'(x) & f(x) & f'(x) \\
\hline
x^{\alpha} & \alpha\, x^{\alpha - 1} & \cos x & -\sin x \\[8pt]
e^{x} & e^{x} & \tan x & \dfrac{1}{\cos^2 x} = 1 + \tan^2 x \\[10pt]
a^{x} & a^{x} \ln a & \arcsin x & \dfrac{1}{\sqrt{1 - x^2}} \\[10pt]
\ln x & \dfrac{1}{x} & \arccos x & -\dfrac{1}{\sqrt{1 - x^2}} \\[10pt]
\sin x & \cos x & \arctan x & \dfrac{1}{1 + x^2}
\end{array}
$$
Ces formules valent aux points intérieurs du domaine, avec $a > 0$ et, pour $\arcsin$ et $\arccos$, avec $-1 < x < 1$. Celle de $x^{\alpha}$ vaut pour $x > 0$ et tout $\alpha \in \mathbb{R}$, sur tout $\mathbb{R}$ si $\alpha$ est un entier positif et pour $x \neq 0$ si $\alpha$ est un entier négatif. La dérivée d’une constante vaut $0$.
:::

:::formula{#altre-derivate titolo="Autres dérivées usuelles"}
$$
\begin{array}{ll|ll}
f(x) & f'(x) & f(x) & f'(x) \\
\hline
\sqrt{x} & \dfrac{1}{2\sqrt{x}} & \log_a x & \dfrac{1}{x \ln a} \\[10pt]
\dfrac{1}{x} & -\dfrac{1}{x^2} & \ln |x| & \dfrac{1}{x} \\[10pt]
|x| & \dfrac{x}{|x|} & \sinh x & \cosh x \\[10pt]
\sqrt[3]{x} & \dfrac{1}{3\sqrt[3]{x^2}} & \cosh x & \sinh x
\end{array}
$$
Ces formules valent pour $x > 0$ dans la racine carrée et en $\log_a x$, avec $a > 0$ et $a \neq 1$ ; pour $x \neq 0$ dans $\dfrac{1}{x}$, $\ln|x|$, $|x|$ et $\sqrt[3]{x}$ ; pour chaque $x$ dans les fonctions hyperboliques. Au point $0$, les fonctions $|x|$ et $\sqrt[3]{x}$ ne sont pas dérivables.
:::

:::formula{#derivate-di-funzioni-composte titolo="Dérivées de fonctions composées usuelles"}
$$
\begin{gathered}
\left( [f(x)]^{\alpha} \right)' = \alpha\, [f(x)]^{\alpha - 1} f'(x), \qquad
\left( \sqrt{f(x)} \right)' = \frac{f'(x)}{2\sqrt{f(x)}}, \\[8pt]
\left( e^{f(x)} \right)' = e^{f(x)} f'(x), \qquad
\left( \ln |f(x)| \right)' = \frac{f'(x)}{f(x)}, \\[8pt]
\left( \sin f(x) \right)' = \cos f(x)\; f'(x), \qquad
\left( \arctan f(x) \right)' = \frac{f'(x)}{1 + [f(x)]^2}
\end{gathered}
$$
Ces formules découlent de la règle de dérivation d’une composée. Elles supposent $f$ dérivable et la fonction extérieure dérivable en $f(x)$. En particulier, il faut $f(x) > 0$ pour la racine, $f(x) \neq 0$ pour le logarithme et, pour une puissance d’exposant réel quelconque $\alpha$, il faut $f(x) > 0$.
:::

:::formula{#derivata-di-f-alla-g titolo="Dérivée d’une puissance à base et exposant variables"}
$$
\left( f(x)^{g(x)} \right)' = f(x)^{g(x)} \left( g'(x) \ln f(x) + g(x)\, \frac{f'(x)}{f(x)} \right)
$$
Cette formule s’applique lorsque $f(x) > 0$ et que $f$ et $g$ sont dérivables. On l’obtient en dérivant $e^{\,g(x) \ln f(x)}$. Par exemple, $\left( x^{x} \right)' = x^{x} (\ln x + 1)$ pour $x > 0$.
:::

:::formula{#derivate-n-esime titolo="Dérivées n-ièmes usuelles"}
$$
\begin{gathered}
\left( e^{ax} \right)^{(n)} = a^{n} e^{ax}, \qquad
(\sin x)^{(n)} = \sin\left( x + \frac{n\pi}{2} \right), \qquad
(\cos x)^{(n)} = \cos\left( x + \frac{n\pi}{2} \right), \\[8pt]
\left( \frac{1}{1 - x} \right)^{(n)} = \frac{n!}{(1 - x)^{n+1}}, \qquad
\bigl( \ln(1 + x) \bigr)^{(n)} = \frac{(-1)^{n-1} (n-1)!}{(1 + x)^{n}}
\end{gathered}
$$
Ces formules valent pour tout $n \geq 1$ et tout $a \in \mathbb{R}$, avec $x \neq 1$ dans la quatrième et $x > -1$ dans la cinquième. Elles donnent les coefficients $\dfrac{f^{(n)}(0)}{n!}$ des polynômes de Maclaurin.
:::

:::formula{#punti-di-non-derivabilita titolo="Points anguleux, points de rebroussement et points d’inflexion à tangente verticale"}
$$
\begin{gathered}
\text{point anguleux :} \quad f'_{-}(x_0) \neq f'_{+}(x_0), \ \text{au moins une dérivée finie}, \\[6pt]
\text{Point de rebroussement :} \quad f'_{-}(x_0) = \pm\infty, \ \ f'_{+}(x_0) = \mp\infty, \\[6pt]
\text{point d’inflexion avec tangente verticale :} \quad f'_{-}(x_0) = f'_{+}(x_0) = +\infty \ \ \text{ou} \ \ -\infty
\end{gathered}
$$
La classification concerne les points où $f$ est continue et non dérivable, et les dérivées latérales sont les limites latérales du taux d’accroissement. Au point $0$, la fonction $|x|$ a un point anguleux, $\sqrt{|x|}$ un point de rebroussement, $\sqrt[3]{x}$ un point d’inflexion avec tangente verticale.
:::

## Théorèmes de calcul différentiel

Les théorèmes avec leurs preuves sont dans le chapitre [Calcul différentiel et formule de Taylor](/fr/analisi-1/derivate/teoria).

:::formula{#teorema-di-fermat titolo="Théorème de Fermat"}
$$
x_0 \ \text{est un point d’extremum local} \implies f'(x_0) = 0
$$
Ce théorème s’applique si $x_0$ est intérieur au domaine et $f$ est dérivable en $x_0$. La condition $f'(x_0) = 0$ est *nécessaire* mais insuffisante, car la dérivée de $x^3$ s’annule en $0$ alors que la fonction est strictement croissante.
:::

:::formula{#teorema-di-rolle titolo="Théorème de Rolle"}
$$
f(a) = f(b) \implies \text{il existe } c \in (a, b) \text{ tel que } f'(c) = 0
$$
Le théorème suppose $f$ continue sur $[a, b]$ et dérivable sur $(a, b)$.
:::

:::formula{#teorema-di-lagrange titolo="Théorème des accroissements finis (Lagrange)"}
$$
\begin{gathered}
\text{il existe } c \in (a, b) \text{ tel que } f'(c) = \frac{f(b) - f(a)}{b - a}, \\[8pt]
|f'(x)| \leq K \ \text{sur } (a, b) \implies |f(b) - f(a)| \leq K\,(b - a)
\end{gathered}
$$
Le théorème suppose $f$ continue sur $[a, b]$ et dérivable sur $(a, b)$. L’estimation de la deuxième ligne découle de la première et sert à démontrer des inégalités.
:::

:::formula{#teorema-di-cauchy titolo="Théorème des accroissements finis généralisé de Cauchy"}
$$
\text{il existe } c \in (a, b) \text{ tel que } \frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}
$$
Il faut que $f$ et $g$ soient continues sur $[a, b]$ et dérivables sur $(a, b)$, avec $g'(x) \neq 0$ pour tout $x \in (a, b)$. Pour $g(x) = x$, on retrouve le théorème des accroissements finis.
:::

:::formula{#monotonia-e-segno-della-derivata titolo="Monotonie et signe de la dérivée"}
$$
\begin{gathered}
f' \geq 0 \ \text{sur } I \iff f \ \text{croissante au sens large sur } I, \\[6pt]
f' \leq 0 \ \text{sur } I \iff f \ \text{décroissante au sens large sur } I, \\[6pt]
f' > 0 \ \text{sur } I \implies f \ \text{strictement croissante sur } I, \\[6pt]
f' = 0 \ \text{sur } I \implies f \ \text{constante sur } I
\end{gathered}
$$
Ces critères valent pour $f$ dérivable sur un *intervalle* $I$. Sur une union d’intervalles, ils sont appliqués séparément à chaque intervalle. Par exemple, la fonction $\dfrac{1}{x}$ a une dérivée négative sur $\mathbb{R} \setminus \{0\}$, mais elle vérifie $f(-1) < f(1)$. Elle n’est donc pas décroissante sur $\mathbb{R} \setminus \{0\}$.
:::

:::formula{#limite-della-derivata titolo="Limite de la dérivée"}
$$
\lim_{x \to x_0} f'(x) = L \in \mathbb{R} \implies f \ \text{dérivable en } x_0 \ \text{et} \ f'(x_0) = L
$$
Le critère suppose $f$ continue en $x_0$ et dérivable au voisinage de $x_0$, sauf éventuellement en $x_0$. Les limites latérales de $f'$ donnent les dérivées à gauche et à droite. On l’utilise aux raccords des fonctions définies par morceaux. Si la limite de $f'$ n’existe pas, le critère ne permet pas de conclure. On revient alors au taux d’accroissement.
:::

:::formula{#teorema-di-de-l-hopital titolo="La règle de L’Hôpital"}
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)}
$$
Elle est valable si les conditions suivantes sont remplies
$$
\begin{cases}
f, g \ \text{dérivables sur } U \setminus \{x_0\}, \ \ g'(x) \neq 0 \ \text{sur } U \setminus \{x_0\} \\[4pt]
f, g \to 0 \ \ \text{ou} \ \ |f|, |g| \to +\infty \\[4pt]
\text{la limite de } \dfrac{f'}{g'} \ \text{existe, finie ou infinie}
\end{cases}
$$
où $U$ désigne un voisinage de $x_0 \in \mathbb{R} \cup \{\pm\infty\}$. La règle vaut aussi pour les limites latérales. Les formes $0 \cdot \infty$ et $\infty - \infty$ se ramènent à un quotient, de même que les formes $1^{\infty}$, $0^{0}$, $\infty^{0}$ en utilisant $f^{g} = e^{\,g \ln f}$.
:::

## Développements de Taylor et de Maclaurin

Les formules de Taylor et les développements des fonctions élémentaires sont démontrés au chapitre [Calcul différentiel et formule de Taylor](/fr/analisi-1/derivate/teoria).

:::formula{#formula-di-taylor-peano titolo="Formule de Taylor avec reste de Peano"}
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + o\bigl( (x - x_0)^n \bigr) \qquad (x \to x_0)
$$
La formule suppose $f$ dérivable $n$ fois en $x_0$. Pour $x_0 = 0$, c’est la formule de Maclaurin. Le reste est négligeable devant la dernière puissance écrite, ce qui facilite le calcul des limites.
:::

:::formula{#resto-di-lagrange titolo="Reste de Lagrange et majoration de l’erreur"}
$$
\begin{gathered}
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}\,(x - x_0)^{n+1}, \\[8pt]
\bigl| f(x) - T_n(x) \bigr| \leq \frac{K}{(n+1)!}\,|x - x_0|^{n+1}
\end{gathered}
$$
La formule suppose $f$ dérivable $n + 1$ fois sur un intervalle $I$ contenant $x_0$ et $x$, avec $c$ strictement compris entre $x_0$ et $x$. Ici, $T_n$ désigne le polynôme de Taylor d’ordre $n$. L’estimation de la deuxième ligne exige $|f^{(n+1)}| \leq K$ sur $I$.
:::

:::formula{#mclaurin-esponenziale-seno-coseno titolo="Développements de Maclaurin de l’exponentielle, du sinus et du cosinus"}
$$
\begin{aligned}
e^{x} &= 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots + \frac{x^n}{n!} + o(x^n), \\[6pt]
\sin x &= x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots + \frac{(-1)^n x^{2n+1}}{(2n+1)!} + o(x^{2n+2}), \\[6pt]
\cos x &= 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots + \frac{(-1)^n x^{2n}}{(2n)!} + o(x^{2n+1})
\end{aligned}
$$
Ces développements valent pour $x \to 0$ et chaque $n \in \mathbb{N}$. Le sinus ne contient *que* des puissances impaires et le cosinus que des puissances paires. On peut donc écrire le reste à un ordre supérieur à celui du dernier terme.
:::

:::formula{#mclaurin-iperboliche titolo="Développements de Maclaurin du sinus et du cosinus hyperboliques"}
$$
\begin{aligned}
\sinh x &= x + \frac{x^3}{6} + \frac{x^5}{120} + \cdots + \frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2}), \\[6pt]
\cosh x &= 1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots + \frac{x^{2n}}{(2n)!} + o(x^{2n+1})
\end{aligned}
$$
Ces développements valent pour $x \to 0$ et tout $n \in \mathbb{N}$. Les coefficients sont ceux du sinus et du cosinus, avec des signes tous positifs.
:::

:::formula{#mclaurin-logaritmo-e-geometrica titolo="Développements de Maclaurin du logarithme et de la fonction géométrique"}
$$
\begin{aligned}
\ln(1 + x) &= x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots + \frac{(-1)^{n+1} x^n}{n} + o(x^n), \\[6pt]
\frac{1}{1 - x} &= 1 + x + x^2 + \cdots + x^n + o(x^n), \\[6pt]
\frac{1}{1 + x} &= 1 - x + x^2 - \cdots + (-1)^n x^n + o(x^n)
\end{aligned}
$$
Ces relations sont valables pour $x \to 0$ et $n \geq 1$. Avec $-x$ à la place de $x$ on obtient $\ln(1 - x) = -x - \dfrac{x^2}{2} - \cdots - \dfrac{x^n}{n} + o(x^n)$.
:::

:::formula{#mclaurin-potenza-binomiale titolo="Développement de Maclaurin d’une puissance binomiale"}
$$
\begin{gathered}
(1 + x)^{\alpha} = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}\, x^2 + \cdots + \binom{\alpha}{n} x^n + o(x^n), \\[8pt]
\binom{\alpha}{n} = \frac{\alpha(\alpha - 1) \cdots (\alpha - n + 1)}{n!}, \\[8pt]
\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + o(x^2), \qquad
\frac{1}{\sqrt{1 + x}} = 1 - \frac{x}{2} + \frac{3x^2}{8} + o(x^2)
\end{gathered}
$$
Ces relations sont valables pour $x \to 0$ et chaque $\alpha \in \mathbb{R}$. Le coefficient binomial généralisé $\dbinom{\alpha}{n}$ coïncide avec le coefficient ordinaire pour $\alpha \in \mathbb{N}$.
:::

:::formula{#mclaurin-arcotangente-tangente-arcoseno titolo="Développements de Maclaurin de l’arctangente, de la tangente et de l’arcsinus"}
$$
\begin{aligned}
\arctan x &= x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots + \frac{(-1)^n x^{2n+1}}{2n+1} + o(x^{2n+2}), \\[6pt]
\tan x &= x + \frac{x^3}{3} + \frac{2x^5}{15} + o(x^6), \\[6pt]
\arcsin x &= x + \frac{x^3}{6} + \frac{3x^5}{40} + o(x^6)
\end{aligned}
$$
Ces relations sont valables pour $x \to 0$. Les trois fonctions sont impaires. Leurs développements ne contiennent donc que des puissances impaires.
:::

:::formula{#algebra-degli-o-piccolo titolo="Règles de calcul sur les petits o"}
$$
\begin{gathered}
o(x^n) \pm o(x^n) = o(x^n), \qquad c \cdot o(x^n) = o(x^n), \\[6pt]
x^m \cdot o(x^n) = o(x^{m+n}), \qquad o(x^m) \cdot o(x^n) = o(x^{m+n}), \\[6pt]
\frac{o(x^n)}{x^m} = o(x^{n-m}) \ \ (m \leq n), \qquad o(x^m) = o(x^n) \ \ (m > n)
\end{gathered}
$$
Ces règles valent pour $x \to 0$, avec $m, n$ entiers positifs et $c \neq 0$. On les lit de gauche à droite. La dernière permet d’abaisser l’ordre du reste pour l’adapter aux autres termes. De même, une puissance $x^m$ avec $m > n$ est $o(x^n)$.
:::

:::formula{#sviluppi-composti-e-centrati titolo="Développements de fonctions composées et développements en un point"}
$$
\begin{gathered}
f(t) = T_n(t) + o(t^n), \quad g(x) \to 0 \implies f(g(x)) = T_n(g(x)) + o\bigl( g(x)^n \bigr), \\[8pt]
\ln x = (x - 1) - \frac{(x - 1)^2}{2} + o\bigl( (x - 1)^2 \bigr) \quad (x \to 1), \\[8pt]
e^{x} = e^{x_0} \sum_{k=0}^{n} \frac{(x - x_0)^k}{k!} + o\bigl( (x - x_0)^n \bigr) \quad (x \to x_0)
\end{gathered}
$$
À la première ligne, $t \to 0$ et $x \to x_0$. Si de plus $x_0 = 0$ et $g(x) \sim c\,x^{k}$ pour $x \to 0$, avec $c \neq 0$, alors le reste $o\bigl( g(x)^n \bigr)$ est $o(x^{kn})$. Les développements centrés en $x_0 \neq 0$ se déduisent de ceux de Maclaurin par le changement de variable $t = x - x_0$.
:::

## Étude et représentation graphique de fonctions

Les critères pour les maxima, les minima, la convexité et les points d’inflexion sont dans le chapitre [Étude et représentation graphique de fonctions](/fr/analisi-1/studio-di-funzione/teoria).

:::formula{#criterio-della-derivata-prima titolo="Critère de la dérivée première"}
$$
\begin{gathered}
f' > 0 \ \text{à gauche}, \ \ f' < 0 \ \text{à droite de } x_0 \implies x_0 \ \text{est un point de maximum local}, \\[6pt]
f' < 0 \ \text{à gauche}, \ \ f' > 0 \ \text{à droite de } x_0 \implies x_0 \ \text{est un point de minimum local}
\end{gathered}
$$
Le critère suppose $f$ continue en $x_0$ et dérivable au voisinage de $x_0$, sauf éventuellement en $x_0$. La dérivabilité en $x_0$ n’est pas nécessaire. Le critère vaut donc aussi aux points anguleux et aux points de rebroussement. Si $f'$ garde le même signe des deux côtés, $x_0$ n’est ni un maximum ni un minimum.
:::

:::formula{#criterio-della-derivata-seconda titolo="Critère de la dérivée seconde"}
$$
\begin{gathered}
f'(x_0) = 0, \ \ f''(x_0) > 0 \implies x_0 \ \text{est un point minimum local}, \\[6pt]
f'(x_0) = 0, \ \ f''(x_0) < 0 \implies x_0 \ \text{est un point maximal local}
\end{gathered}
$$
Le critère suppose $f$ deux fois dérivable en $x_0$. Pour $f''(x_0) = 0$, il ne permet pas de conclure. Les fonctions $x^4$, $-x^4$ et $x^3$ présentent en $0$ respectivement un minimum, un maximum et un point d’inflexion.
:::

:::formula{#criterio-delle-derivate-successive titolo="Critère des dérivées d’ordre supérieur"}
$$
f'(x_0) = f''(x_0) = \cdots = f^{(n-1)}(x_0) = 0, \qquad f^{(n)}(x_0) \neq 0
$$
Le critère suppose $f$ $n$ fois dérivable en $x_0$, avec $n \geq 2$. Si $n$ est pair, $x_0$ est un point de minimum local pour $f^{(n)}(x_0) > 0$ et un point de maximum local pour $f^{(n)}(x_0) < 0$. Si $n$ est impair, $x_0$ est un point d’inflexion avec tangente horizontale.
:::

:::formula{#massimo-e-minimo-assoluto titolo="Maximum et minimum absolus sur un segment"}
$$
\begin{gathered}
\max_{[a, b]} f = \max \bigl\{ f(a),\ f(b),\ f(x_1), \dots, f(x_k) \bigr\}, \\[6pt]
\min_{[a, b]} f = \min \bigl\{ f(a),\ f(b),\ f(x_1), \dots, f(x_k) \bigr\}
\end{gathered}
$$
Pour $f$ continue sur $[a, b]$, les $x_1, \dots, x_k$ sont les points stationnaires intérieurs et les points intérieurs où la fonction n’est pas dérivable. Le théorème des bornes atteintes garantit l’existence des extrema. Sur un domaine non fermé ou non borné, on étudie les limites aux bornes pour déterminer leur existence.
:::

:::formula{#convessita-e-derivata-seconda titolo="Convexité et dérivée seconde"}
$$
\begin{gathered}
f\bigl( (1 - t)\,x_1 + t\,x_2 \bigr) \leq (1 - t)\,f(x_1) + t\,f(x_2), \\[6pt]
f'' \geq 0 \ \text{sur } I \iff f \ \text{convexe sur } I, \qquad f'' \leq 0 \ \text{sur } I \iff f \ \text{concave sur } I, \\[6pt]
f \ \text{convexe sur } I \iff f(x) \geq f(x_0) + f'(x_0)\,(x - x_0)
\end{gathered}
$$
La première ligne, pour tout $x_1, x_2 \in I$ et tout $t \in [0, 1]$, définit la convexité sur l’intervalle $I$. La deuxième vaut pour $f$ deux fois dérivable sur $I$. Si $f'' > 0$ à l’intérieur de l’intervalle, la convexité est stricte. La troisième vaut pour $f$ dérivable sur $I$, avec l’inégalité pour tout $x, x_0 \in I$. La courbe d’une fonction convexe se situe au-dessus de chacune de ses tangentes.
:::

:::formula{#punti-di-flesso titolo="Points d’inflexion"}
$$
x_0 \ \text{est un point d’inflexion}, \ \ f \ \text{deux fois dérivable en } x_0 \implies f''(x_0) = 0
$$
On examine les zéros de $f''$ et les points où $f''$ n’existe pas. Si $f$ est continue en un tel point et que sa courbe y admet une tangente, ce point est un point d’inflexion lorsque $f''$ y change de signe. La tangente y a pour équation $y = f(x_0) + f'(x_0)(x - x_0)$ et la courbe la traverse.
:::

## Primitives de base

Les primitives élémentaires sont dérivées dans le chapitre [Calcul intégral](/fr/analisi-1/integrali/teoria).

:::formula{#primitiva-e-linearita titolo="Primitives et linéarité"}
$$
\begin{gathered}
\int f(x)\, dx = F(x) + c \iff F'(x) = f(x), \\[8pt]
\int \bigl( \alpha f(x) + \beta g(x) \bigr)\, dx = \alpha \int f(x)\, dx + \beta \int g(x)\, dx
\end{gathered}
$$
Ces relations valent sur un intervalle $I$, avec $\alpha, \beta \in \mathbb{R}$ et une constante arbitraire $c \in \mathbb{R}$. Sur un intervalle, deux primitives d’une même fonction diffèrent d’une constante. Toute fonction continue sur un intervalle y admet des primitives.
:::

:::formula{#integrali-elementari titolo="Primitives usuelles"}
$$
\begin{gathered}
\int x^{\alpha}\, dx = \frac{x^{\alpha + 1}}{\alpha + 1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{1}{x}\, dx = \ln |x| + c, \\[8pt]
\int e^{x}\, dx = e^{x} + c, \qquad
\int a^{x}\, dx = \frac{a^{x}}{\ln a} + c \ \ (a > 0,\ a \neq 1), \\[8pt]
\int \sin x\, dx = -\cos x + c, \qquad
\int \cos x\, dx = \sin x + c
\end{gathered}
$$
Chaque formule vaut sur tout intervalle contenu dans le domaine de l’intégrande. Pour $\dfrac{1}{x}$, ces intervalles sont $(-\infty, 0)$ et $(0, +\infty)$. Deux applications fréquentes de la première formule sont $\displaystyle\int \sqrt{x}\, dx = \frac{2}{3}\, x^{\frac{3}{2}} + c$ et $\displaystyle\int \frac{1}{x^2}\, dx = -\frac{1}{x} + c$.
:::

:::formula{#integrali-elementari-goniometrici titolo="Primitives trigonométriques et hyperboliques élémentaires"}
$$
\begin{gathered}
\int \frac{1}{\cos^2 x}\, dx = \tan x + c, \qquad
\int \frac{1}{\sin^2 x}\, dx = -\frac{\cos x}{\sin x} + c, \\[8pt]
\int \frac{1}{1 + x^2}\, dx = \arctan x + c, \qquad
\int \frac{1}{\sqrt{1 - x^2}}\, dx = \arcsin x + c, \\[8pt]
\int \sinh x\, dx = \cosh x + c, \qquad
\int \cosh x\, dx = \sinh x + c
\end{gathered}
$$
Ces formules valent là où l’intégrande est défini, avec $\cos x \neq 0$ pour la première, $\sin x \neq 0$ pour la deuxième et $-1 < x < 1$ pour la quatrième.
:::

:::formula{#integrali-con-argomento-lineare titolo="Intégrales à argument affine"}
$$
\begin{gathered}
\int f(ax + b)\, dx = \frac{1}{a}\, F(ax + b) + c, \\[8pt]
\int \frac{dx}{ax + b} = \frac{1}{a} \ln |ax + b| + c, \qquad
\int e^{ax}\, dx = \frac{e^{ax}}{a} + c, \\[8pt]
\int \sin(ax)\, dx = -\frac{\cos(ax)}{a} + c, \qquad
\int \cos(ax)\, dx = \frac{\sin(ax)}{a} + c
\end{gathered}
$$
Ces formules valent pour $a \neq 0$, où $F$ est une primitive de $f$. Elles découlent du changement de variable $t = ax + b$.
:::

:::formula{#quasi-immediati-potenza-logaritmo-esponenziale titolo="Primitives composées de type puissance, logarithme ou exponentielle"}
$$
\begin{gathered}
\int f'(x)\, [f(x)]^{\alpha}\, dx = \frac{[f(x)]^{\alpha + 1}}{\alpha + 1} + c \ \ (\alpha \neq -1), \\[8pt]
\int \frac{f'(x)}{f(x)}\, dx = \ln |f(x)| + c, \qquad
\int f'(x)\, e^{f(x)}\, dx = e^{f(x)} + c, \\[8pt]
\int \frac{f'(x)}{\sqrt{f(x)}}\, dx = 2\sqrt{f(x)} + c
\end{gathered}
$$
Ces formules valent pour $f$ de classe C¹ sur les intervalles où l’intégrande est défini. L’intégrande contient la dérivée de la fonction intérieure, à une constante multiplicative près, comme dans $\displaystyle\int x\, e^{x^2}\, dx = \frac{1}{2}\, e^{x^2} + c$.
:::

:::formula{#quasi-immediati-goniometrici titolo="Primitives composées de fonctions trigonométriques et de leurs réciproques"}
$$
\begin{gathered}
\int f'(x) \cos f(x)\, dx = \sin f(x) + c, \qquad
\int f'(x) \sin f(x)\, dx = -\cos f(x) + c, \\[8pt]
\int \frac{f'(x)}{\cos^2 f(x)}\, dx = \tan f(x) + c, \qquad
\int \frac{f'(x)}{1 + [f(x)]^2}\, dx = \arctan f(x) + c, \\[8pt]
\int \frac{f'(x)}{\sqrt{1 - [f(x)]^2}}\, dx = \arcsin f(x) + c
\end{gathered}
$$
Ces formules valent pour $f$ de classe C¹ sur les intervalles où l’intégrande est défini. Par exemple, $\displaystyle\int \frac{e^{x}}{1 + e^{2x}}\, dx = \arctan e^{x} + c$.
:::

:::formula{#integrali-con-una-costante-positiva titolo="Intégrales avec une constante positive a"}
$$
\begin{gathered}
\int \frac{dx}{a^2 + x^2} = \frac{1}{a} \arctan \frac{x}{a} + c, \qquad
\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin \frac{x}{a} + c, \\[8pt]
\int \frac{dx}{x^2 - a^2} = \frac{1}{2a} \ln \left| \frac{x - a}{x + a} \right| + c, \qquad
\int \frac{dx}{\sqrt{x^2 + k}} = \ln \left| x + \sqrt{x^2 + k} \right| + c
\end{gathered}
$$
Les trois premières formules supposent $a > 0$, avec en plus $|x| < a$ pour la deuxième et $x \neq \pm a$ pour la troisième. La dernière vaut pour $k \neq 0$ sur les intervalles où $x^2 + k > 0$.
:::

:::formula{#altre-primitive titolo="Autres primitives usuelles"}
$$
\begin{gathered}
\int \tan x\, dx = -\ln |\cos x| + c, \qquad
\int \ln x\, dx = x \ln x - x + c, \\[8pt]
\int \sin^2 x\, dx = \frac{x - \sin x \cos x}{2} + c, \qquad
\int \cos^2 x\, dx = \frac{x + \sin x \cos x}{2} + c, \\[8pt]
\int \arctan x\, dx = x \arctan x - \frac{1}{2} \ln (1 + x^2) + c, \\[8pt]
\int \sqrt{1 - x^2}\, dx = \frac{\arcsin x + x\sqrt{1 - x^2}}{2} + c
\end{gathered}
$$
Ces formules valent là où l’intégrande est défini, avec $\cos x \neq 0$ pour la première, $x > 0$ pour la deuxième et $-1 \leq x \leq 1$ pour la dernière. On les obtient par intégration par parties, changement de variable ou réduction des puissances.
:::

:::attenzione
Une primitive d’un produit n’est généralement pas le produit des primitives. On a $\displaystyle\int x \cdot x\, dx = \frac{x^3}{3} + c$, alors que le produit des primitives $\dfrac{x^2}{2} \cdot \dfrac{x^2}{2} = \dfrac{x^4}{4}$ a pour dérivée $x^3$. Pour les produits on utilise l’intégration par parties ou substitution.
:::

## Méthodes d’intégration

Les méthodes sont prouvées, avec des exemples, dans le chapitre [Calcul intégral](/fr/analisi-1/integrali/teoria).

:::formula{#integrazione-per-parti titolo="Intégration par parties"}
$$
\begin{gathered}
\int f(x)\, g'(x)\, dx = f(x)\, g(x) - \int f'(x)\, g(x)\, dx, \\[8pt]
\int_a^b f(x)\, g'(x)\, dx = \bigl[ f(x)\, g(x) \bigr]_a^b - \int_a^b f'(x)\, g(x)\, dx
\end{gathered}
$$
Cette règle s’applique à $f$ et $g$ de classe C¹ sur un intervalle. Dans le produit d’un polynôme par $e^{x}$, $\sin x$ ou $\cos x$, on choisit le polynôme pour $f$. Avec $\ln x$ et $\arctan x$, on prend $f(x) = \ln x$ ou $f(x) = \arctan x$ et $g'(x) = 1$.
:::

:::formula{#esponenziale-per-seno-e-coseno titolo="Produit d’une exponentielle par un sinus ou un cosinus"}
$$
\begin{gathered}
\int e^{ax} \sin(bx)\, dx = \frac{e^{ax} \bigl( a \sin(bx) - b \cos(bx) \bigr)}{a^2 + b^2} + c, \\[8pt]
\int e^{ax} \cos(bx)\, dx = \frac{e^{ax} \bigl( a \cos(bx) + b \sin(bx) \bigr)}{a^2 + b^2} + c
\end{gathered}
$$
Ces formules valent pour $a, b \in \mathbb{R}$ non tous deux nuls. Après deux intégrations par parties, l’intégrale initiale réapparaît. On l’isole dans l’égalité obtenue.
:::

:::formula{#integrazione-per-sostituzione titolo="Intégration par changement de variable"}
$$
\begin{gathered}
\int f(g(x))\, g'(x)\, dx = F(g(x)) + c \qquad \bigl( t = g(x), \ dt = g'(x)\, dx \bigr), \\[8pt]
\int f(x)\, dx = \int f(\varphi(t))\, \varphi'(t)\, dt \qquad \bigl( x = \varphi(t), \ dx = \varphi'(t)\, dt \bigr), \\[8pt]
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt
\end{gathered}
$$
Ces formules supposent $f$ continue, de primitive $F$, et $g$, $\varphi$ de classe C¹. Pour le changement inverse, $\varphi$ est inversible. Une fois la primitive en $t$ calculée, on revient à $x$ au moyen de $t = \varphi^{-1}(x)$. Dans une intégrale définie, on transforme aussi les bornes et on termine le calcul avec la variable $t$.
:::

:::formula{#sostituzioni-tipiche titolo="Changements de variable usuels"}
$$
\begin{array}{ll}
\text{fonction de } e^{x} & t = e^{x}, \quad dx = \dfrac{dt}{t} \\[12pt]
\ln x \text{ avec le facteur } \dfrac{1}{x} & t = \ln x, \quad dt = \dfrac{dx}{x} \\[12pt]
\sqrt[n]{ax + b} & t = \sqrt[n]{ax + b}, \quad dx = \dfrac{n\,t^{n-1}}{a}\, dt \\[12pt]
\sqrt{a^2 - x^2} & x = a \sin t, \quad dx = a \cos t\, dt \\[8pt]
\text{rationnelle en } \sin x, \ \cos x & t = \tan \dfrac{x}{2}, \quad dx = \dfrac{2}{1 + t^2}\, dt
\end{array}
$$
À la troisième ligne, $a \neq 0$. À la quatrième, $a > 0$ et $t \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, donc $\sqrt{a^2 - x^2} = a \cos t$. À la dernière, $x \in (-\pi, \pi)$. On exprime alors le sinus et le cosinus à l’aide de la tangente de l’angle moitié.
:::

:::formula{#decomposizione-in-fratti-semplici titolo="Décomposition en éléments simples"}
$$
\begin{array}{ll}
\text{facteur de } Q(x) & \text{termes dans la décomposition} \\
\hline
x - x_0 & \dfrac{A}{x - x_0} \\[12pt]
(x - x_0)^m & \dfrac{A_1}{x - x_0} + \dfrac{A_2}{(x - x_0)^2} + \cdots + \dfrac{A_m}{(x - x_0)^m} \\[12pt]
x^2 + px + q, \ \ p^2 - 4q < 0 & \dfrac{Ax + B}{x^2 + px + q}
\end{array}
$$
Cette décomposition vaut pour $\dfrac{P(x)}{Q(x)}$ si le degré de $P$ est inférieur à celui de $Q$. Sinon, on effectue la division euclidienne, soit $\dfrac{P}{Q} = S + \dfrac{R}{Q}$. On détermine les constantes par identification des coefficients ou en substituant les racines de $Q$.
:::

:::formula{#integrali-dei-fratti-semplici titolo="Intégration des éléments simples"}
$$
\begin{gathered}
\int \frac{A}{x - x_0}\, dx = A \ln |x - x_0| + c, \qquad
\int \frac{A}{(x - x_0)^k}\, dx = -\frac{A}{(k - 1)(x - x_0)^{k-1}} + c \ \ (k \geq 2), \\[8pt]
\int \frac{Ax + B}{x^2 + px + q}\, dx = \frac{A}{2} \ln (x^2 + px + q) + \left( B - \frac{Ap}{2} \right) \int \frac{dx}{x^2 + px + q}
\end{gathered}
$$
La troisième formule vaut pour $p^2 - 4q < 0$. On écrit $Ax + B = \dfrac{A}{2}(2x + p) + B - \dfrac{Ap}{2}$ pour faire apparaître la dérivée du dénominateur dans le premier terme.
:::

:::formula{#integrale-del-reciproco-di-un-trinomio titolo="Intégrale de l’inverse d’un trinôme du second degré"}
$$
\int \frac{dx}{x^2 + px + q} =
\begin{cases}
\dfrac{2}{\sqrt{-\Delta}} \arctan \dfrac{2x + p}{\sqrt{-\Delta}} + c & \text{si } \Delta < 0 \\[14pt]
-\dfrac{2}{2x + p} + c & \text{si } \Delta = 0 \\[14pt]
\dfrac{1}{\sqrt{\Delta}} \ln \left| \dfrac{2x + p - \sqrt{\Delta}}{2x + p + \sqrt{\Delta}} \right| + c & \text{si } \Delta > 0
\end{cases}
$$
Ici $\Delta = p^2 - 4q$. Le cas $\Delta < 0$ est obtenu en complétant le carré, $x^2 + px + q = \left( x + \dfrac{p}{2} \right)^2 + \dfrac{-\Delta}{4}$, et le cas $\Delta > 0$ avec des éléments simples.
:::

## Intégrale définie et calcul d’aires

Le théorème fondamental et les propriétés de l’intégrale sont dans le chapitre [Calcul intégral](/fr/analisi-1/integrali/teoria).

:::formula{#proprieta-dell-integrale-definito titolo="Propriétés de l’intégrale définie"}
$$
\begin{gathered}
\int_a^b \bigl( \alpha f + \beta g \bigr)\, dx = \alpha \int_a^b f\, dx + \beta \int_a^b g\, dx, \qquad
\int_a^b f\, dx = \int_a^c f\, dx + \int_c^b f\, dx, \\[8pt]
\int_b^a f\, dx = -\int_a^b f\, dx, \qquad
f \leq g \implies \int_a^b f\, dx \leq \int_a^b g\, dx, \qquad
\left| \int_a^b f\, dx \right| \leq \int_a^b |f|\, dx
\end{gathered}
$$
Ces propriétés valent pour $f$ et $g$ intégrables, avec $\alpha, \beta \in \mathbb{R}$. La monotonie et l’inégalité sur la valeur absolue exigent $a < b$. L’additivité est utile pour les fonctions définies par morceaux ou comportant une valeur absolue.
:::

:::formula{#integrali-di-funzioni-simmetriche titolo="Intégrales de fonctions paires, impaires et périodiques"}
$$
\begin{gathered}
\int_{-a}^{a} f(x)\, dx = 0 \ \ (f \text{ impaire}), \qquad
\int_{-a}^{a} f(x)\, dx = 2 \int_0^{a} f(x)\, dx \ \ (f \text{ paire}), \\[8pt]
\int_{c}^{c + T} f(x)\, dx = \int_0^{T} f(x)\, dx \ \ (f \text{ périodique de période } T)
\end{gathered}
$$
Les deux premières relations valent pour $f$ intégrable sur $[-a, a]$ avec $a > 0$, la troisième pour $f$ intégrable sur une période et tout $c \in \mathbb{R}$.
:::

:::formula{#teorema-della-media-integrale titolo="Théorème de la moyenne pour les intégrales"}
$$
\frac{1}{b - a} \int_a^b f(x)\, dx = f(c) \quad \text{pour un certain } c \in [a, b]
$$
Le théorème suppose $f$ continue sur $[a, b]$, avec $a < b$. Le premier membre donne la valeur moyenne de $f$ sur $[a, b]$.
:::

:::formula{#teorema-fondamentale-del-calcolo titolo="Théorème fondamental de l’analyse"}
$$
F(x) = \int_a^x f(t)\, dt \implies F'(x) = f(x), \qquad
\int_a^b f(x)\, dx = G(b) - G(a) = \bigl[ G(x) \bigr]_a^b
$$
Ces formules sont valables pour $f$ continue sur $[a, b]$. Dans la seconde, $G$ est une primitive quelconque de $f$. La fonction intégrale $F$ est donc une primitive de $f$, avec $F(a) = 0$.
:::

:::formula{#derivata-di-una-funzione-integrale titolo="Dérivée d’une intégrale à bornes variables"}
$$
\frac{d}{dx} \int_{\alpha(x)}^{\beta(x)} f(t)\, dt = f(\beta(x))\, \beta'(x) - f(\alpha(x))\, \alpha'(x)
$$
La formule suppose $\alpha$ et $\beta$ dérivables et $f$ continue sur un intervalle contenant les valeurs de $\alpha$ et $\beta$. Par exemple, $\dfrac{d}{dx} \displaystyle\int_0^{x^3} \cos(t^2)\, dt = 3x^2 \cos(x^6)$.
:::

:::formula{#area-tra-due-curve titolo="Aire entre deux courbes"}
$$
\mathcal{A} = \int_a^b \bigl( f(x) - g(x) \bigr)\, dx, \qquad
\mathcal{A} = \int_a^b |f(x)|\, dx
$$
La première formule donne l’aire entre les courbes de $f$ et $g$ pour $f$ et $g$ continues sur $[a, b]$ avec $f(x) \geq g(x)$. La seconde donne l’aire entre la courbe de $f$ et l’axe $x$. Si les courbes se croisent, on découpe l’intervalle aux points où $f(x) = g(x)$. Sur chaque morceau, on intègre la différence entre la fonction la plus grande et la plus petite.
:::

## Intégrales impropres

Les définitions et les tests de convergence sont présentés au chapitre [Intégrales impropres](/fr/analisi-1/integrali-impropri/teoria).

:::formula{#definizione-di-integrale-improprio titolo="Définition d’une intégrale impropre"}
$$
\begin{gathered}
\int_a^{+\infty} f(x)\, dx = \lim_{t \to +\infty} \int_a^{t} f(x)\, dx, \qquad
\int_a^{b} f(x)\, dx = \lim_{t \to a^{+}} \int_t^{b} f(x)\, dx, \\[8pt]
\int_{-\infty}^{+\infty} f(x)\, dx = \int_{-\infty}^{c} f(x)\, dx + \int_{c}^{+\infty} f(x)\, dx
\end{gathered}
$$
La première définition suppose $f$ intégrable sur chaque $[a, t]$. La seconde suppose $f$ non bornée au voisinage de $a$ et intégrable sur chaque $[t, b]$ avec $a < t < b$. L’intégrale converge si la limite existe et est finie, diverge vers l’infini si la limite est infinie et oscille si la limite n’existe pas. Une borne infinie ou un point au voisinage duquel $f$ est non bornée est un **point singulier**. S’il y en a plusieurs, on découpe l’intégrale en intégrales n’ayant chacune qu’un point singulier. Il faut que *toutes* convergent. La nature de l’intégrale ne dépend pas de $c$.
:::

:::formula{#integrali-campione titolo="Intégrales de référence des fonctions puissances"}
$$
\int_1^{+\infty} \frac{dx}{x^{\alpha}} = \frac{1}{\alpha - 1} \ \ (\alpha > 1), \qquad
\int_0^{1} \frac{dx}{x^{\alpha}} = \frac{1}{1 - \alpha} \ \ (\alpha < 1)
$$
La première intégrale converge *si et seulement si* $\alpha > 1$, la seconde *si et seulement si* $\alpha < 1$, et dans les autres cas, elles divergent vers $+\infty$. Par conséquent, $\displaystyle\int_0^{+\infty} \frac{dx}{x^{\alpha}}$ diverge pour chaque $\alpha \in \mathbb{R}$.
:::

:::formula{#campioni-con-punto-critico-qualunque titolo="Intégrales de référence avec une singularité à une borne quelconque"}
$$
\begin{gathered}
\int_a^{b} \frac{dx}{(x - a)^{\alpha}} \ \ \text{et} \ \ \int_a^{b} \frac{dx}{(b - x)^{\alpha}} \ \ \text{convergent} \iff \alpha < 1, \\[8pt]
\int_c^{+\infty} \frac{dx}{x^{\alpha}} \ \ \text{converge} \iff \alpha > 1
\end{gathered}
$$
Ces relations valent pour $a < b$ et $c > 0$. Changer la borne non singulière ne modifie pas la nature de l’intégrale.
:::

:::formula{#campioni-con-esponenziale-e-logaritmo titolo="Intégrales de référence avec exponentielle et logarithme"}
$$
\begin{gathered}
\int_0^{+\infty} e^{-\lambda x}\, dx = \frac{1}{\lambda} \ \ (\lambda > 0), \qquad
\int_2^{+\infty} \frac{dx}{x\,(\ln x)^{\beta}} \ \ \text{converge} \iff \beta > 1, \\[8pt]
\int_0^{\frac{1}{2}} \frac{dx}{x\,|\ln x|^{\beta}} \ \ \text{converge} \iff \beta > 1
\end{gathered}
$$
Pour $\lambda \leq 0$, la première intégrale diverge. Les intégrales de référence avec le logarithme sont réduites à celles des puissances avec la substitution $u = \ln x$, et sont nécessaires lorsque la comparaison avec les puissances ne permet pas de conclure.
:::

:::formula{#criterio-del-confronto-per-gli-integrali titolo="Critère de comparaison pour les intégrales"}
$$
\begin{gathered}
0 \leq f(x) \leq g(x), \quad \int g \ \text{converge} \implies \int f \ \text{converge}, \\[8pt]
0 \leq f(x) \leq g(x), \quad \int f \ \text{diverge} \implies \int g \ \text{diverge}
\end{gathered}
$$
Les inégalités doivent être vérifiées près du point singulier, avec $f$ et $g$ intégrables sur tout segment qui ne le contient pas. L’intégrale d’une fonction positive ou nulle converge ou diverge vers $+\infty$.
:::

:::formula{#confronto-asintotico-per-gli-integrali titolo="Critère de comparaison des intégrales par passage à la limite"}
$$
f(x) \sim g(x) \ \ (x \to c) \implies \int f \ \text{et} \int g \ \text{sont de même nature}
$$
Le critère suppose $f$ et $g$ strictement positives près du point singulier $c$, fini ou infini. En pratique, $g$ est une fonction de référence obtenue à l’aide des limites usuelles ou de développements de Taylor. Plus généralement, on pose $L = \displaystyle\lim_{x \to c} \frac{f(x)}{g(x)}$.

- si $0 < L < +\infty$, les intégrales de $f$ et de $g$ ont le même comportement ;
- si $L = 0$ et l’intégrale de $g$ converge, l’intégrale de $f$ converge également ;
- si $L = +\infty$ et l’intégrale de $g$ diverge, l’intégrale de $f$ diverge aussi.
:::

:::formula{#ordine-di-infinitesimo-e-di-infinito titolo="Ordre de décroissance ou de croissance de l’intégrande"}
$$
f(x) \sim \frac{k}{x^{p}} \ \ (x \to +\infty), \qquad f(x) \sim \frac{k}{|x - x_0|^{p}} \ \ (x \to x_0)
$$
Le critère vaut pour $f$ positive, $k > 0$ et $p > 0$. Pour $x \to +\infty$, l’intégrale converge si $p > 1$ et diverge si $p \leq 1$ ; au point singulier fini $x_0$, l’intégrale converge si $p < 1$ et diverge si $p \geq 1$.
:::

:::formula{#convergenza-assoluta-degli-integrali titolo="Convergence absolue des intégrales"}
$$
\int_a^{+\infty} |f(x)|\, dx \ \text{converge} \implies \int_a^{+\infty} f(x)\, dx \ \text{converge}, \qquad
\left| \int_a^{+\infty} f(x)\, dx \right| \leq \int_a^{+\infty} |f(x)|\, dx
$$
Ce critère vaut pour $f$ intégrable sur tout segment contenu dans $[a, +\infty)$. Il s’applique aussi aux singularités finies. Il est utile pour les intégrandes de signe variable, par exemple avec $\left| \dfrac{\cos x}{x^2} \right| \leq \dfrac{1}{x^2}$ sur $[1, +\infty)$. La réciproque est fausse. Ainsi, $\displaystyle\int_1^{+\infty} \frac{\sin x}{x}\, dx$ converge alors que l’intégrale de la valeur absolue diverge.
:::

:::formula{#integrali-impropri-notevoli titolo="Intégrales impropres usuelles"}
$$
\int_0^{+\infty} e^{-x}\, dx = 1, \qquad
\int_{-\infty}^{+\infty} e^{-x^2}\, dx = \sqrt{\pi}, \qquad
\int_0^{+\infty} \frac{\sin x}{x}\, dx = \frac{\pi}{2}
$$
La troisième intégrale converge et ne converge pas absolument. À $0$ la fonction $\dfrac{\sin x}{x}$ tend vers $1$, donc $0$ n’est pas un point singulier.
:::

:::attenzione
La formule Newton–Leibniz s’applique à une fonction continue sur l’ensemble de l’intervalle fermé d’intégration. La fonction $\dfrac{1}{x^2}$ n’est pas définie en $0$. La fonction $-\dfrac{1}{x}$ en est une primitive uniquement sur les intervalles ne contenant pas $0$. Par conséquent, la formule ne s’applique pas à $\displaystyle\int_{-1}^{1} \frac{dx}{x^2}$, et le calcul $\left[ -\dfrac{1}{x} \right]_{-1}^{1} = -2$ donnerait une valeur négative pour une fonction positive. Le point $0$ est un point singulier intérieur à l’intervalle, donc l’intégrale est divisée en intégrales sur $[-1, 0)$ et sur $(0, 1]$ ; puisque les deux divergent vers $+\infty$, l’intégrale originale diverge aussi.
:::

## Séries numériques et séries entières

Les critères et les séries de référence sont étudiés au chapitre [Séries numériques](/fr/analisi-1/serie/teoria).

:::formula{#somme-parziali-e-condizione-necessaria titolo="Sommes partielles et condition nécessaire de convergence"}
$$
s_N = \sum_{n=1}^{N} a_n, \qquad \sum_{n=1}^{\infty} a_n = \lim_{N \to +\infty} s_N, \qquad
\sum_{n=1}^{\infty} a_n \ \text{converge} \implies \lim_{n \to +\infty} a_n = 0
$$
La série converge si les sommes partielles ont une limite finie, diverge vers l’infini si leur limite est infinie et oscille en l’absence de limite. La condition $a_n \to 0$ est *nécessaire* mais insuffisante, comme le montre la série harmonique. Modifier un nombre fini de termes ne change pas la nature de la série.
:::

:::formula{#serie-geometrica titolo="Série géométrique"}
$$
\sum_{n=0}^{\infty} q^{n} = \frac{1}{1 - q}, \qquad \sum_{n=n_0}^{\infty} q^{n} = \frac{q^{n_0}}{1 - q} \qquad (|q| < 1)
$$
La série converge *si et seulement si* $|q| < 1$, diverge vers $+\infty$ pour $q \geq 1$ et est oscillatoire pour $q \leq -1$. La somme est le premier terme divisé par $1 - q$.
:::

:::formula{#serie-telescopica titolo="Séries télescopiques et série de Mengoli"}
$$
\sum_{n=1}^{\infty} (b_n - b_{n+1}) = b_1 - \lim_{n \to +\infty} b_n, \qquad
\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = \sum_{n=1}^{\infty} \left( \frac{1}{n} - \frac{1}{n+1} \right) = 1
$$
La série télescopique converge *si et seulement si* la suite $(b_n)$ converge. La première formule donne alors sa somme. La forme $a_n = b_n - b_{n+1}$ s’obtient généralement par décomposition en éléments simples.
:::

:::formula{#serie-armonica-generalizzata titolo="Séries de Riemann"}
$$
\begin{gathered}
\sum_{n=1}^{\infty} \frac{1}{n^{\alpha}} \ \ \text{converge} \iff \alpha > 1, \\[8pt]
\sum_{n=2}^{\infty} \frac{1}{n^{\alpha} (\ln n)^{\beta}} \ \ \text{converge} \iff \alpha > 1 \ \ \text{ou} \ \ \alpha = 1, \ \beta > 1
\end{gathered}
$$
Ces critères valent pour $\alpha, \beta \in \mathbb{R}$. En cas de divergence, les deux séries tendent vers $+\infty$. Pour $\alpha = 1$, la première est la série harmonique, qui diverge. Ces séries servent de référence dans le critère de comparaison par passage à la limite.
:::

:::formula{#confronto-e-confronto-asintotico-per-le-serie titolo="Critères de comparaison directe et de comparaison par passage à la limite"}
$$
\begin{gathered}
0 \leq a_n \leq b_n, \quad \sum b_n \ \text{converge} \implies \sum a_n \ \text{converge}, \\[6pt]
0 \leq a_n \leq b_n, \quad \sum a_n \ \text{diverge} \implies \sum b_n \ \text{diverge}, \\[10pt]
a_n \sim b_n \implies \sum a_n \ \text{et} \ \sum b_n \ \text{sont de même nature}
\end{gathered}
$$
Ces critères s’appliquent aux séries à termes positifs ou nuls à partir d’un certain rang, avec $b_n > 0$ dans la troisième ligne. Plus généralement, si $\dfrac{a_n}{b_n} \to \ell \in (0, +\infty)$ les deux séries ont le même comportement ; si $\ell = 0$ la convergence de $\sum b_n$ implique celle de $\sum a_n$ ; si $\ell = +\infty$ la divergence de $\sum b_n$ implique celle de $\sum a_n$.
:::

:::formula{#criteri-del-rapporto-e-della-radice titolo="Critères de d’Alembert et de Cauchy"}
$$
\ell = \lim_{n \to +\infty} \frac{a_{n+1}}{a_n} \ \ \text{ou} \ \ \ell = \lim_{n \to +\infty} \sqrt[n]{a_n}, \qquad
\ell < 1 \implies \sum a_n \ \text{converge}, \qquad \ell > 1 \implies \sum a_n \ \text{diverge}
$$
Le critère de d’Alembert suppose $a_n > 0$ et celui de Cauchy suppose $a_n \geq 0$ à partir d’un certain rang, avec $\ell$ fini ou égal à $+\infty$. Pour $\ell = 1$, les tests ne donnent aucune information, car $\sum \dfrac{1}{n}$ et $\sum \dfrac{1}{n^2}$ donnent tous deux $\ell = 1$. Le critère de d’Alembert convient aux factorielles et celui de Cauchy aux puissances d’exposant $n$.
:::

:::formula{#criterio-dell-integrale titolo="Critère intégral"}
$$
\sum_{n=n_0}^{\infty} f(n) \ \text{converge} \iff \int_{n_0}^{+\infty} f(x)\, dx \ \text{converge}
$$
Ce critère vaut pour $f : [n_0, +\infty) \to \mathbb{R}$ positive ou nulle et décroissante. Pour $f(x) = \dfrac{1}{x^{\alpha}}$, il permet de déterminer la nature de la série harmonique généralisée.
:::

:::formula{#criterio-di-leibniz titolo="Critère des séries alternées"}
$$
\sum_{n=1}^{\infty} (-1)^{n}\, b_n \ \text{converge}, \qquad |s - s_N| \leq b_{N+1}
$$
Elle est valable si les conditions suivantes sont remplies pour chaque $n$
$$
\begin{cases}
b_n \geq 0 \\[2pt]
b_{n+1} \leq b_n \\[2pt]
\displaystyle\lim_{n \to +\infty} b_n = 0
\end{cases}
$$
où $s$ est la somme de la série et $s_N$ la somme partielle. L’erreur commise en s’arrêtant à $s_N$ ne dépasse pas le premier terme négligé.
:::

:::formula{#convergenza-assoluta-delle-serie titolo="Convergence absolue des séries"}
$$
\sum_{n=1}^{\infty} |a_n| \ \text{converge} \implies \sum_{n=1}^{\infty} a_n \ \text{converge}, \qquad
\left| \sum_{n=1}^{\infty} a_n \right| \leq \sum_{n=1}^{\infty} |a_n|
$$
Il réduit une série de signes arbitraires à une série avec des termes non négatifs. La réciproque est fausse. En effet, $\sum \dfrac{(-1)^n}{n}$ converge d’après le critère des séries alternées, alors que la série des valeurs absolues est la série harmonique.
:::

:::formula{#somme-di-serie-notevoli titolo="Sommes de séries usuelles et linéarité"}
$$
\begin{gathered}
\sum_{n=0}^{\infty} \frac{1}{n!} = e, \qquad
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2, \qquad
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}, \\[8pt]
\sum_{n=1}^{\infty} (\alpha\, a_n + \beta\, b_n) = \alpha \sum_{n=1}^{\infty} a_n + \beta \sum_{n=1}^{\infty} b_n
\end{gathered}
$$
La linéarité s’applique si $\sum a_n$ et $\sum b_n$ convergent, avec $\alpha, \beta \in \mathbb{R}$. Les deux premières sommes se déduisent des séries de Taylor de $e^{x}$ et de $\ln(1 + x)$ pour $x = 1$. La troisième est admise.
:::

:::formula{#raggio-di-convergenza titolo="Séries entières et rayon de convergence"}
$$
\sum_{n=0}^{\infty} c_n (x - x_0)^n, \qquad
R = \frac{1}{\ell}, \qquad \ell = \lim_{n \to +\infty} \frac{|c_{n+1}|}{|c_n|} \ \ \text{ou} \ \ \ell = \lim_{n \to +\infty} \sqrt[n]{|c_n|}
$$
La série converge absolument pour $|x - x_0| < R$ et diverge pour $|x - x_0| > R$. Aux bornes $x_0 - R$ et $x_0 + R$, on étudie séparément la série obtenue par substitution. La formule du rayon vaut si la limite $\ell$ existe, finie ou égale à $+\infty$, avec $R = +\infty$ pour $\ell = 0$ et $R = 0$ pour $\ell = +\infty$. Le quotient exige $c_n \neq 0$ à partir d’un certain rang.
:::

:::formula{#serie-di-taylor-elementari titolo="Séries de Taylor usuelles"}
$$
\begin{gathered}
e^{x} = \sum_{n=0}^{\infty} \frac{x^n}{n!}, \qquad
\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}, \qquad
\cos x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}, \\[8pt]
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n, \qquad
\ln(1 + x) = \sum_{n=1}^{\infty} \frac{(-1)^{n+1} x^n}{n}, \qquad
\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}
\end{gathered}
$$
Les trois premières séries convergent pour tout $x \in \mathbb{R}$, la série géométrique pour $-1 < x < 1$, celle du logarithme pour $-1 < x \leq 1$ et celle de l’arctangente pour $-1 \leq x \leq 1$.
:::

## Équations différentielles

Les méthodes de résolution sont justifiées au chapitre [Équations différentielles](/fr/analisi-1/equazioni-differenziali/teoria).

:::formula{#problema-di-cauchy titolo="Problème de Cauchy, existence et unicité"}
$$
\begin{cases}
y' = f(x, y) \\[2pt]
y(x_0) = y_0
\end{cases}
$$
Si $f$ et $\dfrac{\partial f}{\partial y}$ sont continus sur un rectangle ouvert qui contient $(x_0, y_0)$, le problème a une et une seule solution, définie dans un voisinage de $x_0$. La constante de la solution générale est obtenue en remplaçant $x_0$ et $y_0$.
:::

:::formula{#variabili-separabili titolo="Équations différentielles à variables séparables"}
$$
y' = g(x)\, h(y) \implies \int \frac{dy}{h(y)} = \int g(x)\, dx + C
$$
La formule s’applique là où $h(y) \neq 0$, avec $g$ continue et $h$ de classe $C^1$. Chaque $\bar{y}$ tel que $h(\bar{y}) = 0$ fournit une solution constante $y \equiv \bar{y}$ que l’on ajoute séparément à la solution générale.
:::

:::formula{#lineari-del-primo-ordine titolo="Équations linéaires du premier ordre"}
$$
\begin{gathered}
y' + a(x)\, y = b(x) \implies y(x) = e^{-A(x)} \left( C + \int b(x)\, e^{A(x)}\, dx \right), \\[8pt]
y(x) = e^{-A(x)} \left( y_0 + \int_{x_0}^{x} b(t)\, e^{A(t)}\, dt \right)
\end{gathered}
$$
Ces formules s’appliquent à $a$ et $b$ continues sur un intervalle $I$, où $A$ est une primitive de $a$ et $C \in \mathbb{R}$. La deuxième ligne résout le problème de Cauchy avec $y(x_0) = y_0$. On y choisit pour $A(x) = \displaystyle\int_{x_0}^{x} a(t)\, dt$ la primitive de $a$ qui s’annule en $x_0$. Les solutions sont définies sur tout $I$ et s’écrivent $C e^{-A(x)} + y_p(x)$, où $y_p$ est une solution particulière.
:::

:::formula{#equazione-di-bernoulli titolo="Équation de Bernoulli"}
$$
y' + a(x)\, y = b(x)\, y^{\alpha}, \qquad z = y^{1 - \alpha} \implies z' + (1 - \alpha)\, a(x)\, z = (1 - \alpha)\, b(x)
$$
La formule vaut pour $\alpha \neq 0$, $\alpha \neq 1$, là où $y \neq 0$, avec $y > 0$ si $\alpha$ n’est pas entier. Pour $\alpha > 0$, la fonction $y \equiv 0$ est aussi solution.
:::

:::formula{#equazione-caratteristica titolo="Équations homogènes du second ordre à coefficients constants"}
$$
y'' + a y' + b y = 0, \qquad r^2 + a r + b = 0, \qquad \Delta = a^2 - 4b
$$
$$
y(x) =
\begin{cases}
C_1 e^{r_1 x} + C_2 e^{r_2 x} & \text{si } \Delta > 0 \\[4pt]
(C_1 + C_2 x)\, e^{r x} & \text{si } \Delta = 0 \\[4pt]
e^{\lambda x} \bigl( C_1 \cos(\mu x) + C_2 \sin(\mu x) \bigr) & \text{si } \Delta < 0
\end{cases}
$$
Ces formules valent pour $a, b \in \mathbb{R}$ et $C_1, C_2 \in \mathbb{R}$. Ici, $r_1 \neq r_2$ sont les racines réelles, $r = -\dfrac{a}{2}$ la double racine, $\lambda \pm i\mu$ les racines complexes conjuguées, avec $\lambda = -\dfrac{a}{2}$ et $\mu = \dfrac{\sqrt{-\Delta}}{2}$.
:::

:::formula{#struttura-dell-integrale-generale titolo="Structure de la solution générale"}
$$
y = C_1 y_1 + C_2 y_2 + y_p
$$
Cette propriété vaut pour $y'' + a y' + b y = f(x)$ avec $f$ continu, où $y_1$ et $y_2$ sont des solutions linéairement indépendantes de l’équation homogène associée et $y_p$ est toute solution particulière de l’équation non homogène. Si $f = f_1 + f_2$, la somme des solutions particulières par rapport à $f_1$ et à $f_2$ est une solution particulière par rapport à $f$.
:::

:::formula{#metodo-di-somiglianza titolo="Méthode des coefficients indéterminés"}
$$
\begin{array}{lll}
f(x) & \text{solution d’essai } y_p & \text{nombre associé} \\
\hline
p_n(x) & q_n(x) & 0 \\[4pt]
A\, e^{\gamma x} & a_0\, e^{\gamma x} & \gamma \\[4pt]
p_n(x)\, e^{\gamma x} & q_n(x)\, e^{\gamma x} & \gamma \\[4pt]
A \cos(\omega x) + B \sin(\omega x) & a_0 \cos(\omega x) + b_0 \sin(\omega x) & \pm i\omega \\[4pt]
e^{\gamma x} \bigl( A \cos(\omega x) + B \sin(\omega x) \bigr) & e^{\gamma x} \bigl( a_0 \cos(\omega x) + b_0 \sin(\omega x) \bigr) & \gamma \pm i\omega
\end{array}
$$
Ici, $p_n$ est un polynôme de degré $n$ et $q_n$ un polynôme de degré $n$ avec des coefficients à déterminer. Si le nombre associé est une racine simple de l’équation caractéristique, la solution d’essai est multipliée par $x$ ; si c’est une double racine, par $x^2$. Les coefficients sont trouvés en remplaçant $y_p$ dans l’équation.
:::

:::formula{#variazione-delle-costanti titolo="Variation des constantes"}
$$
y_p = -y_1 \int \frac{y_2\, f}{W}\, dx + y_2 \int \frac{y_1\, f}{W}\, dx, \qquad W = y_1 y_2' - y_1' y_2
$$
La propriété est vraie pour $f$ continu, avec $y_1$ et $y_2$ des solutions linéairement indépendantes de l’équation homogène associée à $y'' + a y' + b y = f(x)$ ; le wronskien $W$ ne s’annule jamais. Elle s’applique également aux seconds membres qui ne figurent pas dans le tableau de la méthode des coefficients indéterminés.
:::

:::formula{#problema-di-cauchy-del-secondo-ordine titolo="Problème de Cauchy du second ordre"}
$$
\begin{cases}
y'' + a y' + b y = f(x) \\[2pt]
y(x_0) = y_0 \\[2pt]
y'(x_0) = v_0
\end{cases}
$$
Pour $f$ continue sur un intervalle $I$ et $x_0 \in I$, le problème admet une unique solution définie sur tout $I$. On détermine les constantes $C_1$ et $C_2$ en imposant les deux conditions à la solution générale et à sa dérivée.
:::

:::formula{#equazioni-di-ordine-n titolo="Équations linéaires homogènes d’ordre n"}
$$
\begin{gathered}
y^{(n)} + a_{n-1} y^{(n-1)} + \cdots + a_1 y' + a_0 y = 0, \\[6pt]
r^n + a_{n-1} r^{n-1} + \cdots + a_1 r + a_0 = 0
\end{gathered}
$$
Pour des coefficients réels constants $a_0, \dots, a_{n-1}$, une racine réelle $r$ de multiplicité $m$ donne les solutions $e^{rx}, x e^{rx}, \dots, x^{m-1} e^{rx}$. Une paire de racines $\lambda \pm i\mu$ de multiplicité $m$ fournit $x^k e^{\lambda x} \cos(\mu x)$ et $x^k e^{\lambda x} \sin(\mu x)$ pour $k = 0, \dots, m-1$. La solution générale est une combinaison linéaire des $n$ solutions ainsi obtenues.
:::
