---
titolo: "Séries numériques"
sommario: "Sommes partielles et convergence des séries numériques. Critères pour déterminer la nature d’une série et méthodes d’étude des séries entières."
---

## Rappels sur les suites

Deux résultats sur des suites utilisées tout au long du chapitre.

:::definizione{#successione titolo="Limite d’une suite"}
Une **suite** est une fonction $a : \mathbb{N} \to \mathbb{R}$ ; sa valeur à $n$ est écrite $a_n$. On écrit $\displaystyle\lim_{n \to +\infty} a_n = L$, avec $L \in \mathbb{R}$, si pour chaque $\varepsilon > 0$ il existe $N$ de telle sorte que $|a_n - L| < \varepsilon$ pour chaque $n > N$ ; on écrit $\displaystyle\lim_{n \to +\infty} a_n = +\infty$ si pour chaque $M > 0$ il existe $N$ de telle sorte que $a_n > M$ pour chaque $n > N$, et de même pour $-\infty$. Une suite avec une limite finie est appelée **convergente**, une avec une limite infinie **divergent de l’infini**, une sans limite **oscillatoire**. Les théorèmes du chapitre sur les limites tiennent pour les limites des suites : unicité, conservation du signe, comparaison, algèbre des limites, limites standard et la hiérarchie des taux de croissance.

- $a_n = \dfrac{1}{n}$ converge vers $0$.
- $a_n = n^2$ diverge vers $+\infty$.
- $a_n = (-1)^n$ est oscillatoire, car ses valeurs oscillent entre $-1$ et $1$.
:::

:::teorema{#successioni-monotone titolo="Suites monotones bornées"}
Toute suite croissante et majorée **converge** vers la **borne supérieure** de l’ensemble de ses valeurs. Une suite croissante non majorée diverge vers $+\infty$. Les énoncés symétriques tiennent pour des suites décroissantes. Par conséquent, une suite monotone **a toujours une limite**, finie ou infinie. La preuve utilise les propriétés de la borne supérieure et est omise. Ce théorème est à la base de toute l’étude des séries à termes positifs, car leurs sommes partielles forment une suite croissante.
:::

## Séries, sommes partielles et nature d’une série

:::definizione{#serie titolo="Série, convergence, somme"}
Dans le cas d’une suite $(a_n)$, la **série** avec le terme général $a_n$ est la suite de **Montants partiels**
$$
s_N = \sum_{n=1}^{N} a_n = a_1 + a_2 + \cdots + a_N .
$$
Selon la limite des sommes partielles, la série $\displaystyle\sum_{n=1}^{\infty} a_n$

- **converge**, avec la somme $s \in \mathbb{R}$, si $s_N \to s$ ; dans ce cas on écrit $\displaystyle\sum_{n=1}^{\infty} a_n = s$ ;
- **diverge** vers $+\infty$ ou vers $-\infty$ si, respectivement, $s_N \to +\infty$ ou $s_N \to -\infty$
- est **oscillatoire**, si $s_N$ n’a pas de limite.

Étudier le comportement d’une série signifie établir dans quels cas elle tombe. Par exemple, $\displaystyle\sum_{n=1}^{\infty} (-1)^n$ a des sommes partielles $-1, 0, -1, 0, \dots$, qui n’ont pas de limite, donc la série est oscillatoire.
:::

:::osservazione
Le comportement d’une série **ne dépend pas de ses premiers termes** : si un nombre fini de termes est modifié, à partir d’un indice sur les sommes partielles changent par une constante, par conséquent la convergence, la divergence et l’oscillation sont préservées, tandis que la *somme* en général change. C’est pourquoi les hypothèses des tests sont requises **à partir d’un certain rang**, c’est-à-dire à partir de certains indices, et l’indice de départ de la série est choisi là où le terme général est défini.
:::

## Séries de référence

Trois séries dont le comportement est connu, et dans les deux premiers cas aussi leur somme.

::::teorema{#serie-geometrica titolo="Série géométrique"}
Pour $q \in \mathbb{R}$, la série $\displaystyle\sum_{n=0}^{\infty} q^n$

- Convergence si $|q| < 1$, avec la somme $\dfrac{1}{1 - q}$ ;
- **diverge** vers $+\infty$ si $q \geq 1$
- est **oscillatoire** si $q \leq -1$.

Pour $|q| < 1$ et tout indice de départ, on a $\displaystyle\sum_{n=n_0}^{\infty} q^n = \dfrac{q^{n_0}}{1 - q}$ : la somme est la *premier mandat* divisée par $1 - q$. C’est l’une des rares séries dont on connaît la somme. Elle sert de référence pour les critères de d’Alembert et de Cauchy.

:::dimostrazione
Pour $q \neq 1$, l’identité $(1 - q)(1 + q + \cdots + q^N) = 1 - q^{N+1}$ donne
$$
s_N = \sum_{n=0}^{N} q^n = \frac{1 - q^{N+1}}{1 - q} .
$$
Si $|q| < 1$, alors $q^{N+1} \to 0$, donc $s_N \to \dfrac{1}{1 - q}$. Si $q > 1$, alors $q^{N+1} \to +\infty$, donc $s_N = \dfrac{q^{N+1} - 1}{q - 1} \to +\infty$. Si $q = 1$, alors $s_N = N + 1 \to +\infty$. Si $q \leq -1$, la suite $q^{N+1}$ change de signe à chaque étape sans avoir à tendre vers $0$, il n’a donc pas de limite, et donc $s_N$ n’a pas de limite non plus : la série est **oscillatoire**.
:::
::::

:::esempio{titolo="Somme d’une série géométrique"}
$$
\sum_{n=1}^{\infty} \frac{1}{2^n} = \frac{\dfrac{1}{2}}{1 - \dfrac{1}{2}} = 1
$$
Le rapport est $q = \dfrac{1}{2}$, avec $|q| < 1$, et le premier terme est $\dfrac{1}{2}$, donc la **somme** est le premier terme divisé par $1 - q$.

::cursore{tipo="somme-parziali" titolo="Les sommes partielles $s_1, \dots, s_N$ de $\sum \dfrac{1}{2^n}$ croissent et se rapprochent de la somme $1$ (droite en pointillés)"}

:::

:::definizione{#serie-telescopica titolo="Série Télescoping"}
Une série est **télescopage** si son terme général peut être écrit comme $a_n = b_n - b_{n+1}$ pour une suite $(b_n)$. Dans ce cas, les conditions intermédiaires annulent et
$$
s_N = \sum_{n=1}^{N} (b_n - b_{n+1}) = b_1 - b_{N+1} ,
$$
donc la série converge *si et seulement si* $(b_n)$ converge, et la somme est $b_1 - \displaystyle\lim_{n \to +\infty} b_n$. C’est le deuxième cas où la somme est calculée exactement ; l’expression $a_n = b_n - b_{n+1}$ est généralement obtenue à l’aide de **décomposition partielle de fraction**.
:::

:::esempio{titolo="Série de Mengoli"}
$$
\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = 1
$$
Comme $\dfrac{1}{n(n+1)} = \dfrac{1}{n} - \dfrac{1}{n+1}$, la série est **télescopage** avec $b_n = \dfrac{1}{n}$, donc $s_N = 1 - \dfrac{1}{N+1} \to 1$.
:::

::::teorema{#serie-armonica titolo="Série harmonique"}
La série harmonique
$$
\sum_{n=1}^{\infty} \frac{1}{n}
$$
**Diverge** à $+\infty$, *même si* son terme général tend vers $0$. C’est le terme de comparaison pour de nombreuses séries divergentes et c’est le contre-exemple qui montre qu’un terme général tendant à zéro ne suffit pas pour la convergence.

:::dimostrazione
Les termes sont regroupés en blocs : pour chaque $k \geq 1$, le bloc de termes avec index de $2^{k-1} + 1$ à $2^k$ contient des termes $2^{k-1}$, chacun supérieur ou égal à $\dfrac{1}{2^k}$, donc
$$
\frac{1}{2^{k-1} + 1} + \cdots + \frac{1}{2^k} \geq 2^{k-1} \cdot \frac{1}{2^k} = \frac{1}{2} .
$$
L’ajout des premiers blocs $K$ donne $s_{2^K} \geq 1 + \dfrac{K}{2}$, donc la suite $s_{2^K}$ tend vers $+\infty$. Les sommes partielles sont **croissante**, car les termes sont positifs, donc $s_N \to +\infty$ aussi.
:::
::::

:::teorema{#serie-armonica-generalizzata titolo="Séries de Riemann"}
Pour $\alpha \in \mathbb{R}$, la série $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{\alpha}}$

- **converge** si $\alpha > 1$ ;
- **diverge** vers $+\infty$ si $\alpha \leq 1$.

C’est l’échelle de référence pour la comparaison des limites : le comportement de nombreuses séries est déterminé en comparant le terme général avec $\dfrac{1}{n^{\alpha}}$. La preuve découle du **critère intégral** avec $f(x) = \dfrac{1}{x^{\alpha}}$ et est reportée au chapitre sur les intégrales impropres.
:::

## La condition nécessaire

::::teorema{#condizione-necessaria titolo="Condition nécessaire de convergence"}
Si $\displaystyle\sum_{n=1}^{\infty} a_n$ converge, alors $a_n \to 0$. Équivalentement : si le terme général n’a *pas* tendance à $0$, la série **ne converge pas**. C’est le premier contrôle à effectuer sur chaque série, car il exclut immédiatement la convergence lorsque le terme général n’est pas infinitésimal.
$$
\sum_{n=1}^{\infty} \frac{n}{n+1} \quad\text{ne converge pas parce que } \frac{n}{n+1} \to 1 \neq 0 ;
$$
les termes sont positifs, donc les sommes partielles augmentent et les séries divergent à $+\infty$.

:::dimostrazione
Soit $s$ la somme de la série. Comme $a_N = s_N - s_{N-1}$ et les deux suites $s_N$ et $s_{N-1}$ ont toutes deux tendance à $s$, par le **algèbre des limites** $a_N \to s - s = 0$.
:::
::::

:::attenzione
La condition est *nécessaire* et *non suffisante* : $a_n \to 0$ **ne signifie pas convergence**. Le terme général de la série harmonique $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ tend vers zéro, mais la série diverge vers $+\infty$.
:::

## Séries à termes positifs ou nuls<span id="séries-avec-termes-non-négatifs"></span>

:::teorema{#termini-non-negativi titolo="Comportement de séries avec des termes non négatifs"}
Si $a_n \geq 0$ finit par, la série **soit converge, soit diverge** à $+\infty$ : le cas oscillatoire ne se produit *pas*. En effet, la suite des sommes partielles est croissante à partir d’un certain rang. D’après le théorème de convergence monotone, elle a une limite finie ou égale à $+\infty$. La série converge *si et seulement si* ses sommes partielles sont **bornées**. Tous les tests de cette section sont basés sur ce fait.
:::

::::teorema{#criterio-del-confronto titolo="Critère de comparaison"}
Si $0 \leq a_n \leq b_n$ finit par, alors

- si $\displaystyle\sum_{n=1}^{\infty} b_n$ converge, $\displaystyle\sum_{n=1}^{\infty} a_n$ converge également ;
- Si $\displaystyle\sum_{n=1}^{\infty} a_n$ diverge, $\displaystyle\sum_{n=1}^{\infty} b_n$ diverge aussi.

Il est utilisé en comparant la série donnée avec une **série géométrique** ou avec des **séries de Riemann**, dont le comportement est connu.

:::dimostrazione
Soit $0 \leq a_n \leq b_n$ pour chaque $n$ ; le cas où l’inégalité ne détient que à partir d’un certain rang suit, parce que le comportement ne dépend pas des premiers termes. En notant $s_N$ et $t_N$ les sommes partielles des deux séries, on obtient $s_N \leq t_N$ pour tout $N$ en additionnant les inégalités terme à terme. Les deux suites sont croissantes. Si $\sum b_n$ **converge**, la suite $t_N$ est bornée. La suite $s_N$ l’est donc aussi et, comme elle est croissante, elle converge. Si $\sum a_n$ diverge, alors $s_N \to +\infty$, par comparaison des limites $t_N \to +\infty$.
:::
::::

:::esempio
$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2 + n + 1}$ **converge**, car $\dfrac{1}{n^2 + n + 1} \leq \dfrac{1}{n^2}$ pour chaque $n \geq 1$ et $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ converge (série harmonique généralisée avec $\alpha = 2$).
:::

::::teorema{#confronto-asintotico titolo="Critère de comparaison par passage à la limite"}
Soit à partir d’un certain rang $a_n \geq 0$ et $b_n > 0$, avec
$$
\lim_{n \to +\infty} \frac{a_n}{b_n} = \ell .
$$

- Si $\ell \in (0, +\infty)$, les deux séries ont le **même comportement** ; en particulier, cela se produit si $a_n \sim b_n$.
- Si $\ell = 0$ et $\sum b_n$ convergent, alors $\sum a_n$ convergent.
- Si $\ell = +\infty$ et $\sum b_n$ divergent, alors $\sum a_n$ divergent.

Le test met en série les limites standard : le terme général est remplacé par un **terme asymptotiquement équivalent** plus simple, généralement de la forme $\dfrac{1}{n^{\alpha}}$.

:::dimostrazione
Soit $\ell \in (0, +\infty)$. Par la définition de limite avec $\varepsilon = \dfrac{\ell}{2}$, à partir d’un certain rang $\dfrac{\ell}{2} < \dfrac{a_n}{b_n} < \dfrac{3\ell}{2}$, c’est-à-dire,
$$
\frac{\ell}{2}\, b_n < a_n < \frac{3\ell}{2}\, b_n .
$$
Si $\sum b_n$ converge, alors $\sum \dfrac{3\ell}{2} b_n$ converge aussi et, d’après le **critère de comparaison**, $\sum a_n$ converge. Si $\sum b_n$ diverge, alors $\sum \dfrac{\ell}{2} b_n$ diverge aussi et, par le critère de comparaison, $\sum a_n$ diverge. Si $\ell = 0$, alors $a_n < b_n$ à partir d’un certain rang, par définition de la limite avec $\varepsilon = 1$. Le critère de comparaison s’applique. Si $\ell = +\infty$, alors $a_n > b_n$ à partir d’un certain rang et le même critère s’applique de nouveau.
:::
::::

:::richiamo{titolo="Critère de comparaison"}
Si $0 \leq a_n \leq b_n$ finit par : la convergence de $\sum b_n$ implique celle de $\sum a_n$ ; la divergence de $\sum a_n$ implique celle de $\sum b_n$.
:::

:::esempio{titolo="Limites standard en comparaison des limites"}
$\displaystyle\sum_{n=1}^{\infty} \sin \frac{1}{n}$ divergent. Comme $\dfrac{1}{n} \to 0$, par la **limite sinusoïdale standard** $\sin \dfrac{1}{n} \sim \dfrac{1}{n}$, et la série harmonique **diverge**. $\displaystyle\sum_{n=1}^{\infty} \left( 1 - \cos \frac{1}{n} \right)$ **converge**, car $1 - \cos \dfrac{1}{n} \sim \dfrac{1}{2n^2}$ et $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ converge.
:::

:::teorema{#criterio-del-rapporto titolo="Critère de d’Alembert"}
Soit $a_n > 0$ à partir d’un certain rang et supposez que $\displaystyle\lim_{n \to +\infty} \frac{a_{n+1}}{a_n} = \ell$ existe, fini ou $+\infty$.

- Si $\ell < 1$, la série **converge**.
- Si $\ell > 1$ (y compris $\ell = +\infty$), la série **diverge** à $+\infty$.
- Si $\ell = 1$, le test ne donne *aucune* information : pour $\sum \dfrac{1}{n}$ et pour $\sum \dfrac{1}{n^2}$, la limite est égale à $1$, la première diverge et la seconde converge.

C’est le test adapté aux termes avec les puissances **Facteurs** et $n$-th, parce que ces facteurs simplifient le rapport. Par exemple, $\displaystyle\sum_{n=1}^{\infty} \frac{2^n}{n!}$ converge, parce que $\dfrac{a_{n+1}}{a_n} = \dfrac{2}{n+1} \to 0 < 1$. La preuve compare la série avec une série géométrique dont le rapport se situe entre $\ell$ et $1$, et est omis.
:::

:::teorema{#criterio-della-radice titolo="Critère de Cauchy"}
Soit $a_n \geq 0$ à partir d’un certain rang et supposez que $\displaystyle\lim_{n \to +\infty} \sqrt[n]{a_n} = \ell$ existe, fini ou $+\infty$.

- Si $\ell < 1$, la série **converge**.
- Si $\ell > 1$ (y compris $\ell = +\infty$), la série **diverge** à $+\infty$.
- Si $\ell = 1$, le critère ne permet *pas* de conclure. Les exemples sont les mêmes que pour le critère de d’Alembert. Pour $\sum \dfrac{1}{n}$ et $\sum \dfrac{1}{n^2}$, on a $\sqrt[n]{a_n} \to 1$.

C’est le test adapté au cas où le terme général est $n$-th **puissance**. Par exemple, $\displaystyle\sum_{n=1}^{\infty} \left( \frac{n}{3n+1} \right)^{\! n}$ converge, parce que $\sqrt[n]{a_n} = \dfrac{n}{3n+1} \to \dfrac{1}{3} < 1$. Comme pour le critère de d’Alembert, la démonstration repose sur une comparaison avec une série géométrique. On l’omet ici.
:::

:::teorema{#criterio-dell-integrale titolo="Critère intégral"}
Soit $f : [n_0, +\infty) \to \mathbb{R}$ *non négatif* et *décroissante*, avec $a_n = f(n)$. Alors
$$
\sum_{n=n_0}^{\infty} a_n \ \text{converge} \iff \int_{n_0}^{+\infty} f(x)\, dx \ \text{converge} .
$$
Le test relie les séries à **intégrales impropres**, pour lesquelles voir le chapitre correspondant ; avec $f(x) = \dfrac{1}{x^{\alpha}}$, il donne la série harmonique généralisée. Par exemple, $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ **diverge**, parce que l’intégrale de $\dfrac{1}{x \ln x}$ sur $[2, +\infty)$ est égale à $\displaystyle\lim_{t \to +\infty} \bigl( \ln \ln t - \ln \ln 2 \bigr) = +\infty$.

::grafico{f="1/x;1/ceil(x)+0*sqrt((x-1)*(8-x))" area="1/floor(x);0;1;7.999" segmenti="2,0,2,1.0000;3,0,3,0.5000;4,0,4,0.3333;5,0,5,0.2500;6,0,6,0.2000;7,0,7,0.1667;8,0,8,0.1429" xmin=-0.4 xmax=8.6 ymin=-0.1 ymax=1.25 titolo="Avec $f(x) = \dfrac{1}{x}$ : les rectangles ombragés avec la base $[n, n + 1]$ et la hauteur $a_n = \dfrac{1}{n}$ se trouvent au-dessus du graphique, donc $s_N \geq \int_1^{N+1} \dfrac{dx}{x}$ ; les rectangles avec la hauteur $a_{n+1}$, sous la droite en tirets, se trouvent sous le graphique"}

:::

## Séries à termes de signe variable<span id="séries-avec-des-termes-de-signe-variable"></span>

:::teorema{#convergenza-assoluta titolo="Convergence absolue"}
La série $\sum a_n$ **Convergence absolue** si la série de valeurs absolues $\sum |a_n|$ converge. Convergence absolue *implique* convergence, et l’inégalité suivante
$$
\left| \sum_{n=1}^{\infty} a_n \right| \leq \sum_{n=1}^{\infty} |a_n| .
$$
Une série qui converge mais ne converge pas absolument est appelée **Convergence conditionnelle**. Le théorème réduit une série avec des termes de n’importe quel signe à une série avec des termes non négatifs, auxquels s’appliquent les tests de la section précédente. La démonstration, omise ici, consiste à appliquer le critère de comparaison aux inégalités $0 \leq a_n + |a_n| \leq 2|a_n|$.
:::

:::teorema{#criterio-di-leibniz titolo="Critère des séries alternées"}
Soit $(b_n)$ une suite avec

$$
\begin{cases}
b_n \geq 0 \ \text{pour tout } n \\[4pt]
b_{n+1} \leq b_n \ \text{pour tout } n \\[4pt]
b_n \to 0
\end{cases}
$$

Ensuite, la série alternée $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, b_n$ **converge** et, en dénotant par $s$ sa somme, pour chaque $N$, l’**erreur estimée** suivante tient
$$
|s - s_N| \leq b_{N+1} :
$$
l’erreur commise en s’arrêtant à la somme partielle $s_N$ ne dépasse pas *premier terme négligé*. Le test détermine la convergence des séries alternées lorsque la convergence absolue échoue. Par exemple, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$ converge, car $\dfrac{1}{n}$ décroît et tend vers zéro. La convergence est **conditionnelle** puisque la série des valeurs absolues est la série harmonique, qui diverge. La preuve utilise la monotonicité des sommes partielles de l’indice pair et de l’indice impair, et est omise.

::grafico{punti="1,-1.0000,pieno;2,-0.5000,pieno;3,-0.8333,pieno;4,-0.5833,pieno;5,-0.7833,pieno;6,-0.6167,pieno;7,-0.7595,pieno;8,-0.6345,pieno;9,-0.7456,pieno;10,-0.6456,pieno;11,-0.7365,pieno;12,-0.6532,pieno" segmenti="1,-1.0000,2,-0.5000;2,-0.5000,3,-0.8333;3,-0.8333,4,-0.5833;4,-0.5833,5,-0.7833;5,-0.7833,6,-0.6167;6,-0.6167,7,-0.7595;7,-0.7595,8,-0.6345;8,-0.6345,9,-0.7456;9,-0.7456,10,-0.6456;10,-0.6456,11,-0.7365;11,-0.7365,12,-0.6532" asintoti="y=-0.6931" nomi="N,s" xmin=-0.5 xmax=13 ymin=-1.15 ymax=0.15 titolo="Les sommes partielles $s_N$ de $\sum \dfrac{(-1)^n}{n}$ se trouvent alternativement au-dessus et au-dessous de la somme $s = -\ln 2$ (droite en pointillés), à une distance $|s - s_N| \leq \dfrac{1}{N + 1}$"}

:::

## Opérations sur les séries<span id="opérations-en-série"></span>

:::teorema{#operazioni-sulle-serie titolo="Linéarité de la somme"}
Si $\sum a_n$ et $\sum b_n$ convergent avec des sommes $s$ et $t$, alors pour chaque $c \in \mathbb{R}$
$$
\sum_{n=1}^{\infty} (a_n + b_n) = s + t, \qquad
\sum_{n=1}^{\infty} c\, a_n = c\, s .
$$
Si $\sum a_n$ converge et $\sum b_n$ ne converge pas, la série $\sum (a_n + b_n)$ **ne converge pas** ; si *aucun* des deux converge, **rien ne peut être conclu** sur le comportement de la somme, comme le montrent $a_n = \dfrac{1}{n}$ et $b_n = -\dfrac{1}{n}$. La linéarité permet de diviser une série en série avec une somme connue :
$$
\sum_{n=1}^{\infty} \left( \frac{1}{2^n} + \frac{1}{3^n} \right)
= 1 + \frac{1}{2} = \frac{3}{2} ,
$$
puisque les deux séries géométriques ont des sommes $1$ et $\dfrac{1}{2}$.
:::

## Séries entières<span id="série-entière"></span>

:::definizione{#serie-di-potenze titolo="Série entière"}
Une **série entière** avec centre $x_0$ et coefficients $c_n$ est
$$
\sum_{n=0}^{\infty} c_n (x - x_0)^n ,
$$
avec la convention $(x - x_0)^0 = 1$ aussi pour $x = x_0$. Pour chaque $x$ fixe, il s’agit d’une série numérique ; l’**Ensemble de convergence** est l’ensemble de $x$ pour lequel la série converge. En $x = x_0$ la série converge *toujours*, avec la somme $c_0$. Les séries entières représentent des fonctions comme des sommes d’une infinité de monômes. Leurs sommes partielles sont des polynômes.
:::

:::teorema{#raggio-di-convergenza titolo="Rayonnement de convergence"}
Pour toute série entière, il existe $R \in [0, +\infty]$, appelé **rayon de convergence**, tel que la série

- **Convergence absolue** pour chaque $x$ avec $|x - x_0| < R$ ;
- **ne converge pas** pour tout $x$ avec $|x - x_0| > R$.

Aux deux paramètres $x = x_0 - R$ et $x = x_0 + R$ le comportement dépend de la série et est étudié *en remplaçant la valeur*, avec les tests pour la série numérique. L’ensemble de convergence est donc un intervalle avec le centre $x_0$, les paramètres étant inclus ou exclus selon l’étude. La preuve utilise la comparaison avec les séries géométriques et est omise.
:::

:::teorema{#calcolo-del-raggio titolo="Calcul du rayon par les critères de d’Alembert et de Cauchy"}
Si les coefficients sont à partir d’un certain rang non nuls et
$$
\lim_{n \to +\infty} \frac{|c_{n+1}|}{|c_n|} = \ell
\qquad\text{ou}\qquad
\lim_{n \to +\infty} \sqrt[n]{|c_n|} = \ell ,
$$
existe, fini ou $+\infty$, puis $R = \dfrac{1}{\ell}$, avec les conventions $R = +\infty$ pour $\ell = 0$ et $R = 0$ pour $\ell = +\infty$. L’énoncé suit en appliquant le **critère de d’Alembert** ou le **critère de Cauchy** à la série de valeurs absolues. Par exemple $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!}$ a $\dfrac{|c_{n+1}|}{|c_n|} = \dfrac{1}{n+1} \to 0$, donc $R = +\infty$ : la série **converge** pour *chaque* $x \in \mathbb{R}$.
:::

:::esempio{titolo="Étude des paramètres"}
$\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$ : puisque $\dfrac{|c_{n+1}|}{|c_n|} = \dfrac{n}{n+1} \to 1$, le rayon est $R = 1$ et la série **converge** absolument sur $(-1, 1)$. À $x = 1$ la série est la série harmonique, qui **diverge** ; à $x = -1$ la série est $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$, qui converge par le **critère des séries alternées**. L’ensemble de convergence est $[-1, 1)$.

::grafico{f="-log(1-x)+0*sqrt(x+1);x+x^2/2+x^3/3+x^4/4+x^5/5" asintoti="x=1" punti="-1,-0.6931,pieno" xmin=-1.8 xmax=1.6 ymin=-1.5 ymax=4 titolo="De la série de $\ln(1 + x)$ avec $-x$ à la place de $x$, la somme de $\sum \dfrac{x^n}{n}$ est $-\ln(1 - x)$ (en couleur), définie sur l’ensemble de convergence $[-1, 1)$ ; en tiret, la somme partielle jusqu’à $\dfrac{x^5}{5}$"}

:::

:::teorema{#serie-di-taylor titolo="Série Taylor élémentaire"}
Pour chaque $x \in \mathbb{R}$ :
$$
e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}, \qquad
\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n\, x^{2n+1}}{(2n+1)!}, \qquad
\cos x = \sum_{n=0}^{\infty} \frac{(-1)^n\, x^{2n}}{(2n)!} .
$$
Pour $|x| < 1$ :
$$
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n , \qquad
\ln(1 + x) = \sum_{n=1}^{\infty} \frac{(-1)^{n+1}\, x^n}{n} \quad (\text{également valable à } x = 1).
$$
Ces égalités découlent de **La formule de Taylor avec le reste**, traitées dans le chapitre sur les dérivées, et sont supposées ici. Ils permettent de calculer **sommes exactes** de séries numériques par substitution : avec $x = 1$ dans le premier obtient $\displaystyle\sum_{n=0}^{\infty} \frac{1}{n!} = e$ ; avec $x = 1$ dans le dernier, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$.

::grafico{f="sin(x);x-x^3/6;x-x^3/6+x^5/120-x^7/5040" xmin=-6.5 xmax=6.5 ymin=-2 ymax=2 titolo="$y = \sin x$ (en couleur) et les sommes partielles de sa série jusqu’à $x^3$ (en pointillés) et jusqu’à $x^7$ (en rouge). Plus on ajoute de termes, plus l’intervalle sur lequel la somme partielle approche le sinus est large"}

:::
