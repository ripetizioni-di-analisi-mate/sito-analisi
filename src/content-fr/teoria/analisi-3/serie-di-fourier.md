---
titolo: "Séries de Fourier"
sommario: "Développement d’une fonction périodique en série de sinus et de cosinus, calcul des coefficients et modes de convergence. L’identité de Parseval relie la fonction à ses coefficients de Fourier."
---

## Fonctions périodiques et polynômes trigonométriques

:::definizione{#funzione-periodica titolo="Fonction périodique"}
$f : \mathbb{R} \to \mathbb{R}$ est **périodique** avec la période $T > 0$ si $f(x + T) = f(x)$ pour chaque $x \in \mathbb{R}$. Une fonction définie uniquement sur $[-\pi, \pi)$ s’étend uniquement à une fonction $2\pi$-périodique sur $\mathbb{R}$, le **prorogation périodique**, en répétant ses valeurs sur chaque intervalle $[\pi, 3\pi)$, $[-3\pi, -\pi)$ et ainsi de suite. Pour une fonction intégrée $T$-périodique, l’intégrale sur une période ne dépend *pas* du point de départ :
$$
\int_{a}^{a + T} f(x)\, dx = \int_{0}^{T} f(x)\, dx
\qquad \text{pour tout } a \in \mathbb{R} .
$$
Les fonctions périodiques décrivent des phénomènes qui se répètent, comme les oscillations, les ondes et les signaux. La théorie est développée pour la période $2\pi$, la période commune de $\sin x$ et $\cos x$, et est reportée à une période arbitraire par un changement de variable.

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)))" xmin=-10 xmax=10 ymin=-4.5 ymax=4.5 punti="-9.4248,-3.1416,pieno;-9.4248,3.1416,vuoto;-3.1416,-3.1416,pieno;-3.1416,3.1416,vuoto;3.1416,-3.1416,pieno;3.1416,3.1416,vuoto;9.4248,-3.1416,pieno;9.4248,3.1416,vuoto" titolo="Prolongement $2\pi$-périodique de $f(x) = x$, $x \in [-\pi, \pi)$. Le motif sur $[-\pi, \pi)$ se répète à chaque période, avec un saut aux points $\pi + 2k\pi$"}
:::

:::definizione{#polinomio-trigonometrico titolo="Polynôme trigonométrique"}
Un **polynôme trigonométrique** de degré $N$ est une fonction de la forme
$$
s_N(x) = \frac{a_0}{2} + \sum_{n=1}^{N} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr),
$$
avec $a_0, a_1, \dots, a_N, b_1, \dots, b_N \in \mathbb{R}$. Chaque polynôme trigonométrique est $2\pi$-périodique et **infiniment différentiable**, puisqu’il s’agit d’une somme finie de sinus et de cosinus. Les polynômes trigonométriques sont les éléments constitutifs de la théorie : la série Fourier représente une fonction périodique comme limite des polynômes trigonométriques, tout comme la série Taylor d’une fonction analytique la représente localement comme limite des polynômes algébriques.
:::

## Orthogonalité du système trigonométrique

::::teorema{#ortogonalita titolo="Orthogonalité du système trigonométrique"}
Pour chaque paire d’entiers $n, m \geq 1$ les relations suivantes sont maintenues :
$$
\begin{gathered}
\int_{-\pi}^{\pi} \cos(nx) \cos(mx)\, dx =
\begin{cases}
0 & \text{si } n \neq m \\
\pi & \text{si } n = m
\end{cases}
\\[8pt]
\int_{-\pi}^{\pi} \sin(nx) \sin(mx)\, dx =
\begin{cases}
0 & \text{si } n \neq m \\
\pi & \text{si } n = m
\end{cases}
\\[8pt]
\int_{-\pi}^{\pi} \sin(nx) \cos(mx)\, dx = 0,
\qquad
\int_{-\pi}^{\pi} \cos(nx)\, dx = \int_{-\pi}^{\pi} \sin(nx)\, dx = 0 .
\end{gathered}
$$
Sur $[-\pi, \pi]$ le produit de deux fonctions différentes du système $1, \cos x, \sin x, \cos(2x), \sin(2x), \dots$ a **intégrale nulle**. Cette propriété permet d’isoler le coefficient *une* à un moment dans l’expansion d’une fonction, et c’est la base des formules pour les coefficients de Fourier.

::grafico{f="sin(x)*sin(2*x)" area="sin(x)*sin(2*x);0;-3.1416;3.1416" xmin=-3.8 xmax=3.8 ymin=-1.1 ymax=1.1 asintoti="x=-3.1416;x=3.1416" titolo="$y = \sin x \sin(2x)$ sur $[-\pi, \pi]$. Les régions situées au-dessus et au-dessous de l’axe $x$ ont la même aire, donc l’intégrale est nulle"}

:::dimostrazione
Pour tout entier $k \neq 0$, on a $\displaystyle\int_{-\pi}^{\pi} \cos(kx)\, dx = \left[ \frac{\sin(kx)}{k} \right]_{-\pi}^{\pi} = 0$ puisque $\sin(k\pi) = 0$. L’intégrale de $\sin(kx)$ est nulle, car la fonction est impaire sur l’intervalle symétrique. Pour les produits, nous appliquons les **Formules de produit à somme** :
$$
\cos(nx)\cos(mx) = \frac{\cos\bigl((n-m)x\bigr) + \cos\bigl((n+m)x\bigr)}{2} .
$$
Si $n \neq m$ sont des cosinus de multiples entiers non nuls de $x$, leur intégrale est donc nulle. Si $n = m$ le premier terme est $\cos 0 = 1$, donc
$$
\int_{-\pi}^{\pi} \cos^2(nx)\, dx = \int_{-\pi}^{\pi} \frac{1 + \cos(2nx)}{2}\, dx = \pi .
$$
Pour les sinus, nous utilisons $\sin(nx)\sin(mx) = \dfrac{\cos\bigl((n-m)x\bigr) - \cos\bigl((n+m)x\bigr)}{2}$ et nous discutons de la même manière. Enfin, $\sin(nx)\cos(mx)$ est une fonction impaire, car c’est le produit d’une fonction impaire et d’une fonction paire. Son intégrale sur $[-\pi, \pi]$ est donc **nulle**.
:::
::::

## Coefficients et série de Fourier

::::proposizione{#coefficienti-di-un-polinomio titolo="Coefficients d’un polynôme trigonométrique"}
Si $f$ est le polynôme trigonométrique $\dfrac{a_0}{2} + \displaystyle\sum_{n=1}^{N} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)$, alors pour chaque $n = 0, 1, \dots, N$ et $m = 1, \dots, N$
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx,
\qquad
b_m = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(mx)\, dx .
$$
Les coefficients d’un polynôme trigonométrique sont récupérés de la fonction par une intégrale. Les mêmes formules ont un sens pour la fonction intégrable *n’importe lequel*, ce qui suggère des adopter comme définition des coefficients pour une fonction périodique arbitraire.

:::dimostrazione
Multiplier $f$ par $\cos(mx)$ et intégrer sur $[-\pi, \pi]$ ; puisque la somme est finie, l’intégrale distribue sur les termes. Par l’**orthogonalité du système trigonométrique** chaque terme a zéro intégrale, *sauf* celui avec $\cos(mx) \cos(mx)$, qui vaut $a_m \pi$. Par conséquent, $\displaystyle\int_{-\pi}^{\pi} f(x)\cos(mx)\, dx = a_m \pi$, c’est-à-dire la formule pour $a_m$. Pour $m = 0$, nous intégrons directement $f$ : chaque sinus et cosinus a zéro intégrale et ce qui reste est $\dfrac{a_0}{2} \cdot 2\pi = a_0 \pi$. Multiplier par $\sin(mx)$ donne la formule pour $b_m$ de la même manière.
:::
::::

:::richiamo{titolo="Orthogonalité du système trigonométrique"}
Pour les entiers $n, m \geq 1$ : $\displaystyle\int_{-\pi}^{\pi} \cos(nx)\cos(mx)\, dx$ et $\displaystyle\int_{-\pi}^{\pi} \sin(nx)\sin(mx)\, dx$ égalent $0$ pour $n \neq m$ et $\pi$ pour $n = m$ ; $\displaystyle\int_{-\pi}^{\pi} \sin(nx)\cos(mx)\, dx = 0$ toujours.
:::

:::definizione{#coefficienti-di-fourier titolo="Coefficients de Fourier"}
Soit $f$ une fonction $2\pi$-périodique intégrable sur $[-\pi, \pi]$. Les **Coefficients de Fourier** de $f$ sont
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx \quad (n \geq 0),
\qquad
b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(nx)\, dx \quad (n \geq 1).
$$
Le terme constant de l’expansion est $\dfrac{a_0}{2}$, et la division par $2$ fait la formule pour $a_n$ tenir aussi pour $n = 0$ sans exception. La valeur $\dfrac{a_0}{2} = \dfrac{1}{2\pi} \displaystyle\int_{-\pi}^{\pi} f(x)\, dx$ est la **moyenne** de $f$ sur une période.
:::

:::definizione{#serie-di-fourier titolo="Séries de Fourier"}
Les **Séries de Fourier** de $f$ est la série de fonctions
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr),
$$
où $a_n$ et $b_n$ sont les coefficients de Fourier de $f$. Le symbole $\sim$ indique que la série est *associés* avec $f$, et *non* que sa somme coïncide avec $f(x)$ : la convergence de la série et la valeur de sa somme sont des questions distinctes, réglées par les théorèmes de convergence pointu et uniforme.
:::

:::esempio{titolo="Série de Fourier d’un signal en dents de scie"}
Soit $f$ l’extension $2\pi$-périodique de $f(x) = x$, $x \in [-\pi, \pi)$. La fonction $x \cos(nx)$ est **impaire**, donc $a_n = 0$ pour tout $n \geq 0$. Pour le $b_n$ nous **intégrer par parties** :
$$
\begin{aligned}
b_n &= \frac{1}{\pi} \int_{-\pi}^{\pi} x \sin(nx)\, dx \\[6pt]
&= \frac{1}{\pi} \left[ -\frac{x \cos(nx)}{n} \right]_{-\pi}^{\pi} + \frac{1}{\pi} \int_{-\pi}^{\pi} \frac{\cos(nx)}{n}\, dx \\[6pt]
&= \frac{1}{\pi} \cdot \left( -\frac{2\pi \cos(n\pi)}{n} \right) + 0
= \frac{2\,(-1)^{n+1}}{n} ,
\end{aligned}
$$
puisque $\cos(n\pi) = (-1)^n$. La série Fourier est
$$
x \sim \sum_{n=1}^{\infty} \frac{2\,(-1)^{n+1}}{n} \sin(nx)
= 2 \sin x - \sin(2x) + \frac{2}{3} \sin(3x) - \cdots
$$

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)));2*sin(x)-sin(2*x)+2*sin(3*x)/3;2*(sin(x)-sin(2*x)/2+sin(3*x)/3-sin(4*x)/4+sin(5*x)/5-sin(6*x)/6+sin(7*x)/7-sin(8*x)/8+sin(9*x)/9-sin(10*x)/10)" legenda="y = f(x);y = s_3(x);y = s_{10}(x)" xmin=-7 xmax=7.3 ymin=-4.5 ymax=4.5 punti="-3.1416,0,pieno;3.1416,0,pieno" titolo="Signal en dents de scie avec les sommes partielles $s_3$ (en pointillés) et $s_{10}$ (en rouge). Aux points de discontinuité $\pm\pi$, chaque somme partielle vaut $0$"}
:::

## Fonctions paires et fonctions impaires

:::proposizione{#serie-di-coseni-e-di-seni titolo="Séries de cosinus et séries de sinus"}
Soit $f$ une fonction $2\pi$-périodique intégrable sur $[-\pi, \pi]$.

- Si $f$ est paire, alors $b_n = 0$ pour tout $n \geq 1$ et $a_n = \dfrac{2}{\pi} \displaystyle\int_{0}^{\pi} f(x) \cos(nx)\, dx$. La série contient **Seulement des cosinus**.
- Si $f$ est impaire, alors $a_n = 0$ pour tout $n \geq 0$ et $b_n = \dfrac{2}{\pi} \displaystyle\int_{0}^{\pi} f(x) \sin(nx)\, dx$. La série contient **Seulement des sinus**.

La proposition découle de la parité des produits : si $f$ est pair, $f(x)\sin(nx)$ est impair et son intégrale sur l’intervalle symétrique $[-\pi, \pi]$ est zéro, tandis que $f(x)\cos(nx)$ est pair et son intégrale est deux fois l’intégrale sur $[0, \pi]$ ; pour l’impair $f$ les rôles sont échangés. Reconnaître la symétrie avant de calculer réduit de moitié le travail, donc le **contrôle de parité** est la première étape de *chaque* expansion de série Fourier.
:::

:::esempio{titolo="Série de Fourier de x²"}
Soit $f$ l’extension $2\pi$-périodique de $f(x) = x^2$, $x \in [-\pi, \pi]$. La fonction est **paire**, donc $b_n = 0$ et il suffit de calculer les $a_n$. Le coefficient $a_0$ est égal à
$$
a_0 = \frac{2}{\pi} \int_{0}^{\pi} x^2\, dx = \frac{2}{\pi} \cdot \frac{\pi^3}{3} = \frac{2\pi^2}{3} .
$$
Pour $n \geq 1$ nous **intégrer par parties** deux fois ; les termes avec $\sin(n\pi)$ sont zéro, donc
$$
\begin{aligned}
a_n &= \frac{2}{\pi} \int_{0}^{\pi} x^2 \cos(nx)\, dx
= \frac{2}{\pi} \left( \left[ \frac{x^2 \sin(nx)}{n} \right]_0^{\pi} - \frac{2}{n} \int_0^{\pi} x \sin(nx)\, dx \right) \\[6pt]
&= -\frac{4}{n\pi} \left( \left[ -\frac{x \cos(nx)}{n} \right]_0^{\pi} + \frac{1}{n} \int_0^{\pi} \cos(nx)\, dx \right)
= \frac{4 \cos(n\pi)}{n^2}
= \frac{4\,(-1)^{n}}{n^2} .
\end{aligned}
$$
La série Fourier est
$$
x^2 \sim \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \cos(nx) .
$$

::grafico{f="(x-2*pi*floor((x+pi)/(2*pi)))*(x-2*pi*floor((x+pi)/(2*pi)));pi^2/3-4*cos(x);pi^2/3-4*cos(x)+cos(2*x)" xmin=-10 xmax=10 ymin=-1.5 ymax=11 titolo="Prolongement périodique de $x^2$ et sommes partielles $s_1 = \dfrac{\pi^2}{3} - 4\cos x$ (en pointillés) et $s_2 = \dfrac{\pi^2}{3} - 4\cos x + \cos(2x)$ (en rouge)"}
:::

## Convergence simple

Les notions de convergence ponctuelle, uniforme et normale pour les séries de fonctions sont traitées dans le chapitre sur les suites et les séries de fonctions.

:::richiamo{titolo="Convergence simple d’une série de fonctions"}
La série de fonctions $\sum f_n$ **convergent de façon ponctuelle** à $x$ si la série numérique $\sum f_n(x)$ converge ; elle converge point par point sur un ensemble $I$ si elle converge à chaque point de $I$.
:::

:::definizione{#regolare-a-tratti titolo="Fonction régulière par morceaux"}
$f : \mathbb{R} \to \mathbb{R}$, une fonction $2\pi$-périodique, est **lisse dans le sens de la pièce** s’il existe une partition $-\pi = x_0 < x_1 < \dots < x_k = \pi$ telle que $f$ est différenciable avec une dérivée continu sur chaque intervalle ouvert $(x_{i-1}, x_i)$, et à chaque point $x_i$ les limites latérales de $f$ et de $f'$ existent et sont finies. Une fonction lisse peut avoir un nombre *finie* de sauts en une période ; aux points de saut $f(x^+)$ et $f(x^-)$ indiquent les limites droite et gauche. La classe comprend les fonctions rencontrées dans les exercices, comme les fonctions de pas, l’onde de sciage et les extensions périodiques des polynômes, et dans cette classe les théorèmes de convergence ont une simple proposition.
:::

:::teorema{#convergenza-puntuale titolo="Théorème de convergence simple"}
Soit $f$ une fonction lisse et dipériodique de $2\pi$. Puis la série de Fourier de $f$ **converge** à *chaque* point $x \in \mathbb{R}$ et sa somme égale
$$
\frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)
= \frac{f(x^+) + f(x^-)}{2} .
$$
Aux points où $f$ est continu, les deux limites unidirectionnelles coïncident avec $f(x)$, donc la somme de la série est $f(x)$ ; aux points de saut, la somme est la **moyenne des deux valeurs partiales**, quelle que soit la valeur attribuée à $f$ à ce point. La preuve exige l’étude du noyau de Dirichlet et est laissée aux textes de référence. Le théorème transforme le symbole $\sim$ en une égalité qui tient point par point, et l’évaluation de l’égalité aux points choisis est la méthode par laquelle les sommes de séries numériques sont obtenues de la série Fourier.

::grafico{f="sign(sin(x));4/pi*(sin(x)+sin(3*x)/3);4/pi*(sin(x)+sin(3*x)/3+sin(5*x)/5+sin(7*x)/7+sin(9*x)/9+sin(11*x)/11+sin(13*x)/13+sin(15*x)/15)" legenda="y = f(x);y = s_3(x);y = s_{15}(x)" xmin=-7 xmax=7.3 ymin=-1.6 ymax=1.6 punti="-3.1416,0,pieno;0,0,pieno;3.1416,0,pieno" titolo="Signal en créneaux ($-1$ sur $(-\pi, 0)$, $1$ sur $(0, \pi)$) et sommes partielles jusqu’à $\sin(3x)$ (en pointillés) et $\sin(15x)$ (en rouge). Aux points de saut, chaque somme partielle vaut $0$, la moyenne des limites à gauche et à droite"}
:::

:::esempio{titolo="Somme de la série Σ 1/n²"}
L’extension périodique $2\pi$ de $x^2$ de $[-\pi, \pi]$ est continue *aussi* aux points $\pm\pi$, car les valeurs aux points d’évaluation coïncident avec $(-\pi)^2 = \pi^2$. La fonction est lisse par pièce, donc le **théorème de convergence ponctuelle** s’applique et à $x = \pi$ la série converge vers $f(\pi) = \pi^2$. Comme $\cos(n\pi) = (-1)^n$, l’égalité devient
$$
\pi^2 = \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \, (-1)^n
= \frac{\pi^2}{3} + 4 \sum_{n=1}^{\infty} \frac{1}{n^2} ,
$$
et la résolution pour la série que nous obtenons
$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{1}{4} \left( \pi^2 - \frac{\pi^2}{3} \right) = \frac{\pi^2}{6} .
$$
:::

:::esempio{titolo="Valeur moyenne en un point de discontinuité par saut"}
Le prolongement périodique du signal en dents de scie $f(x) = x$, $x \in [-\pi, \pi)$, présente un saut en $x = \pi$. La limite à gauche vaut $\pi$ et la limite à droite vaut $-\pi$ par périodicité. Par le **théorème de convergence ponctuelle** la série converge à $\pi$ vers la **moyenne** $\dfrac{\pi + (-\pi)}{2} = 0$. Le résultat est cohérent avec le calcul direct, puisque chaque terme $\dfrac{2(-1)^{n+1}}{n} \sin(n\pi)$ est zéro.
:::

## Convergence uniforme

:::richiamo{titolo="Convergence normale et critère de Weierstrass"}
Si $|f_n(x)| \leq M_n$ pour chaque $x \in I$ et la série numérique $\sum M_n$ converge, alors la série de fonctions $\sum f_n$ converge **normalement**, donc **uniformément**, sur $I$.
:::

:::teorema{#convergenza-uniforme titolo="Convergence uniforme pour les fonctions continues et régulières par morceaux"}
Soit $f$ une fonction $2\pi$-périodique, continue sur $\mathbb{R}$ et en douceur. Ensuite, la série des valeurs absolues des coefficients $\displaystyle\sum_{n=1}^{\infty} \bigl( |a_n| + |b_n| \bigr)$ converge, donc la série Fourier converge **normalement**, et donc **uniformément**, à $f$ sur l’ensemble de $\mathbb{R}$. La convergence normale découle de l’**Essai de Weierstrass M**, puisque $|a_n \cos(nx) + b_n \sin(nx)| \leq |a_n| + |b_n|$ ; la convergence de la série de coefficients est prouvée avec l’identité de Parseval appliquée à la dérivée et laissée aux textes de référence. Pour vérifier l’hypothèse de continuité d’une fonction donnée sur $[-\pi, \pi]$ il faut vérifier *aussi* les points de jonction $\pm\pi$, c’est-à-dire que les valeurs aux points de référence coïncident : l’extension de $x^2$ est continue, celle de $x$ ne l’est pas.
:::

:::richiamo{titolo="Continuité de la limite uniforme"}
Si une suite de fonctions **continues** converge uniformément sur $I$, alors la fonction limite est continue sur $I$.
:::

:::attenzione
Si $f$ a *au moins un* point de saut, la convergence uniforme sur $\mathbb{R}$ est **impossible** : les sommes partielles sont des polynômes trigonométriques, donc des fonctions continues, et une limite uniforme de fonctions continues est continue. Pour la vague $f(x) = x$, $x \in [-\pi, \pi)$, la série Fourier converge partout avec **sens aigu**, mais **Pas uniformément** sur $\mathbb{R}$.
:::

## Identité de Parseval

:::teorema{#uguaglianza-di-parseval titolo="Identité de Parseval"}
Soit $f$ une fonction $2\pi$-périodique, carré-intégrable sur $[-\pi, \pi]$, et que $a_n$, $b_n$ soit ses coefficients de Fourier. Alors
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} f(x)^2\, dx
= \frac{a_0^2}{2} + \sum_{n=1}^{\infty} \bigl( a_n^2 + b_n^2 \bigr) .
$$
L’intégrale du carré de la fonction, qui en physique représente l’énergie du signal, égale la **somme des carrés des coefficients** : l’énergie est répartie sur l’harmonique. La preuve utilise l’exhaustivité du système trigonométrique et est laissée aux textes de référence. En pratique, l’identité donne des sommes de séries numériques impliquant le *carrés* des coefficients, tandis que la convergence ponctuelle donne les sommes impliquant les coefficients à la première puissance.
:::

:::esempio{titolo="Somme de la série Σ 1/n⁴"}
Pour l’extension périodique de $f(x) = x^2$ sur $[-\pi, \pi]$, les coefficients sont $a_0 = \dfrac{2\pi^2}{3}$, $a_n = \dfrac{4(-1)^n}{n^2}$, $b_n = 0$. Le côté gauche d’**Identité de Parseval** est égal
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} x^4\, dx = \frac{1}{\pi} \cdot \frac{2\pi^5}{5} = \frac{2\pi^4}{5} ,
$$
donc l’identité devient
$$
\frac{2\pi^4}{5} = \frac{1}{2} \cdot \frac{4\pi^4}{9} + \sum_{n=1}^{\infty} \frac{16}{n^4}
= \frac{2\pi^4}{9} + 16 \sum_{n=1}^{\infty} \frac{1}{n^4} .
$$
Isoler la série que nous obtenons
$$
\sum_{n=1}^{\infty} \frac{1}{n^4}
= \frac{1}{16} \left( \frac{2\pi^4}{5} - \frac{2\pi^4}{9} \right)
= \frac{1}{16} \cdot \frac{8\pi^4}{45}
= \frac{\pi^4}{90} .
$$
:::

## Période quelconque

:::definizione{#periodo-generico titolo="Série de Fourier de période 2L"}
Soit $f$ une fonction $2L$-périodique intégrable sur $[-L, L]$, avec $L > 0$. Les coefficients de Fourier sont
$$
a_n = \frac{1}{L} \int_{-L}^{L} f(x) \cos\!\left( \frac{n\pi x}{L} \right) dx,
\qquad
b_n = \frac{1}{L} \int_{-L}^{L} f(x) \sin\!\left( \frac{n\pi x}{L} \right) dx,
$$
et la série Fourier est
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left( a_n \cos\!\left( \frac{n\pi x}{L} \right) + b_n \sin\!\left( \frac{n\pi x}{L} \right) \right).
$$
Les formules sont obtenues à partir de celles de la période $2\pi$ par la **substitution** $t = \dfrac{\pi x}{L}$, qui transforme une fonction $2L$-périodique de $x$ en une fonction $2\pi$-périodique de $t$. C’est pourquoi les théorèmes de convergence pointu et uniforme, les simplifications pour des fonctions paires et impaires et l’identité de Parseval, avec $\dfrac{1}{L} \displaystyle\int_{-L}^{L} f(x)^2 dx$ à gauche, restent **valide sans changement**.
:::

:::esempio{titolo="Une fonction de période 2"}
Soit $f$ l’extension $2$-périodique de $f(x) = 1 - x^2$, $x \in [-1, 1]$, donc $L = 1$. La fonction est **paire**, donc $b_n = 0$. Les coefficients sont :
$$
a_0 = \int_{-1}^{1} (1 - x^2)\, dx = \frac{4}{3},
\qquad
a_n = \int_{-1}^{1} (1 - x^2) \cos(n\pi x)\, dx = \frac{4\,(-1)^{n+1}}{n^2 \pi^2} ,
$$
où $a_n$ est calculé avec deux intégrations par parties comme pour $x^2$. Comme $f(-1) = f(1) = 0$, l’extension périodique est continue et s’effectue en douceur, donc la série **converge uniformément** et pour chaque $x \in \mathbb{R}$
$$
f(x) = \frac{2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n+1}}{n^2 \pi^2} \cos(n\pi x) .
$$

::grafico{f="1-(x-2*floor((x+1)/2))*(x-2*floor((x+1)/2));2/3+4/(pi*pi)*cos(pi*x)" legenda="y = f(x);y = s_1(x)" xmin=-4.3 xmax=4.3 ymin=-0.4 ymax=1.4 titolo="Prolongement $2$-périodique de $1 - x^2$ et somme partielle $s_1 = \dfrac{2}{3} + \dfrac{4}{\pi^2}\cos(\pi x)$ (en pointillés), déjà proche de la fonction sur tout $\mathbb{R}$"}
:::
