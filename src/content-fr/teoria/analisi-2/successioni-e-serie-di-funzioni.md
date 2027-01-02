---
titolo: "Suites et séries de fonctions"
sommario: "Convergence simple et convergence uniforme des suites de fonctions. Continuité de la limite, intégration et dérivation sous le signe limite, puis convergence normale des séries de fonctions."
---

## Suites de fonctions et convergence simple

:::definizione{#successione-di-funzioni titolo="Suite de fonctions"}
Une **suite des fonctions** est une famille de $(f_n)_{n \in \mathbb{N}}$ de fonctions $f_n : A \to \mathbb{R}$, toutes définies sur le même ensemble de $A \subseteq \mathbb{R}$. Pour chaque $x \in A$ fixe, les valeurs $f_1(x), f_2(x), f_3(x), \dots$ forment une suite numérique. Exemples : $f_n(x) = x^n$ sur $[0, 1]$, $f_n(x) = \dfrac{\sin(n x)}{n}$ sur $\mathbb{R}$. Le chapitre répond à deux questions : dans quel sens $f_n$ peut tender à une fonction limite $f$, et quelles propriétés de $f_n$ (continuité, intégrale, dérivée) passent à la fonction $f$.
:::

:::definizione{#convergenza-puntuale titolo="Convergence simple"}
La suite $(f_n)$ **convergent de façon ponctuelle** à $f$ sur $A$ si pour chaque $x \in A$ la suite numérique $f_n(x)$ converge vers $f(x)$, c’est-à-dire si
$$
\lim_{n \to +\infty} f_n(x) = f(x) \qquad \text{pour tout } x \in A .
$$
Dans la définition $\varepsilon$ : pour chaque $x \in A$ et chaque $\varepsilon > 0$ il existe $N$ de telle sorte que $|f_n(x) - f(x)| < \varepsilon$ pour chaque $n \geq N$ ; l’indice $N$ dépend de $\varepsilon$ et *aussi* sur le point $x$. La convergence ponctuelle est étudiée avec les méthodes de limites de suites de l’analyse mathématique 1, un point à la fois, et elle détermine la limite candidate $f$ : toute autre notion de convergence dans le chapitre compare $f_n$ à cette fonction.
:::

:::esempio{titolo="La suite de fonctions xⁿ sur [0, 1]"}
$f_n(x) = x^n$ sur $[0, 1]$. Pour $0 \leq x < 1$, la suite géométrique $x^n$ tend vers $0$ ; pour $x = 1$, nous avons $f_n(1) = 1$ pour chaque $n$. La limite indicative est donc
$$
f(x) =
\begin{cases}
0 & \text{si } 0 \leq x < 1 \\[4pt]
1 & \text{si } x = 1
\end{cases}
$$
Lorsque $n$ augmente le graphique, il descend vers l’axe $x$ sur l’intervalle $[0, 1)$, mais *chaque* courbe remonte jusqu’au point $(1, 1)$.

::grafico{f="x^3" xmin=0 xmax=1.15 ymin=0 ymax=1.15 punti="1,1" titolo="$y = x^3$. La courbe est déjà proche de $0$ sur la moitié de l’intervalle, mais elle atteint encore $(1, 1)$"}

::grafico{f="x^15" xmin=0 xmax=1.15 ymin=0 ymax=1.15 punti="1,1" titolo="$y = x^{15}$. La courbe se confond presque avec l’axe $x$ sur la majeure partie de l’intervalle, puis monte brusquement vers $(1, 1)$"}
:::

:::attenzione
La limite ponctuelle des fonctions continues n’est pas nécessaire. Chaque $f_n(x) = x^n$ est continu sur $[0, 1]$, mais la limite pointue est égale à $0$ sur $[0, 1)$ et $1$ au point $1$, de sorte qu’il est discontinu. Convergence ponctuelle **ne préserve pas la continuité** ; la préservation de cette notion nécessite une notion plus forte et une convergence uniforme.

::grafico{f="0*sqrt(1-x);x^2;x^12" xmin=0 xmax=1.2 ymin=-0.15 ymax=1.2 punti="1,0,vuoto;1,1,pieno" etichette="0.62,0.5,y = x²;0.86,0.12,y = x¹²" titolo="$y = x^2$ et $y = x^{12}$ avec leur limite simple en couleur. Celle-ci vaut $0$ sur $[0, 1)$, sur l’axe $x$, et $1$ au point $x = 1$"}
:::

## Convergence uniforme

:::definizione{#convergenza-uniforme titolo="Convergence uniforme"}
La suite $(f_n)$ **converge uniformément** à $f$ sur $A$ si pour chaque $\varepsilon > 0$ il existe $N$ de telle sorte que
$$
|f_n(x) - f(x)| < \varepsilon \qquad \text{pour tout } n \geq N \text{ et pour chaque } x \in A .
$$
La différence par rapport à la convergence ponctuelle est dans l’ordre des exigences : le *même* indice $N$ fonctionne simultanément pour *tous* les points $x \in A$. Géométriquement, pour $n \geq N$, le graphique de $f_n$ est contenu dans le tube de rayon $\varepsilon$ autour du graphique de $f$, c’est-à-dire dans la bande entre $f - \varepsilon$ et $f + \varepsilon$. La convergence uniforme implique une convergence ponctuelle ; l’inverse ne tient pas, comme le montre la suite $x^n$ sur $[0, 1)$.

::grafico{f="sin(x)+0.2*sin(5*x);sin(x)" area="sin(x)+0.3;sin(x)-0.3;0;6.6" xmin=0 xmax=6.6 ymin=-1.6 ymax=1.6 titolo="Bande comprise entre $f - \varepsilon$ et $f + \varepsilon$, avec $f(x) = \sin x$ en pointillés et $\varepsilon = \dfrac{3}{10}$. La courbe de $f_5(x) = \sin x + \dfrac{\sin(5x)}{5}$ est entièrement dans cette bande, car $|f_5(x) - f(x)| \leq \dfrac{1}{5}$ pour tout $x$"}
:::

:::teorema{#criterio-del-sup titolo="Critère de la borne supérieure"}
$(f_n)$ converge uniformément avec $f$ sur $A$ *si et seulement si*
$$
M_n = \sup_{x \in A} \, |f_n(x) - f(x)| \xrightarrow[n \to +\infty]{} 0 .
$$
L’équivalence découle de la définition, puisque la condition $|f_n(x) - f(x)| < \varepsilon$ pour chaque $x \in A$ implique $M_n \leq \varepsilon$ et, inversement, la condition $M_n < \varepsilon$ implique $|f_n(x) - f(x)| < \varepsilon$ pour chaque $x \in A$. Le critère transforme l’étude de convergence uniforme en un problème d’analyse mathématique 1 : pour chaque $n$ on recherche le maximum de $|f_n - f|$ sur $A$, habituellement en étudiant la dérivée, puis calcule la limite de la suite numérique $M_n$.
:::

:::esempio{titolo="Critère de la borne supérieure à l’aide de la dérivée"}
$f_n(x) = x\,e^{-n x}$ sur $[0, +\infty)$. Pour chaque $x \geq 0$, $e^{-n x} \to 0$ fixe, si $x > 0$ et $f_n(0) = 0$, la limite de point est donc $f = 0$. Comme $f_n \geq 0$, nous étudions $f_n$ lui-même :
$$
f_n'(x) = e^{-n x} (1 - n x),
$$
$f_n$ augmente sur $\left[0, \dfrac{1}{n}\right]$ et diminue ensuite, et le maximum est
$$
M_n = f_n\!\left(\frac{1}{n}\right) = \frac{1}{n e} \xrightarrow[n \to +\infty]{} 0 .
$$
La convergence est donc de **uniforme** sur $[0, +\infty)$.

::grafico{f="x*exp(-x);x*exp(-3*x);x*exp(-8*x)" xmin=0 xmax=4 ymin=-0.04 ymax=0.45 punti="1,0.3679,pieno;0.3333,0.1226,pieno;0.125,0.046,pieno" etichette="1.1,0.39,n = 1;0.42,0.15,n = 3;0.2,0.075,n = 8" titolo="$y = x\,e^{-nx}$ pour $n = 1, 3, 8$. Le maximum est atteint en $x = \dfrac{1}{n}$, vaut $\dfrac{1}{ne}$ et tend vers $0$"}
:::

:::attenzione
La même suite peut converger uniformément sur un ensemble et non sur un autre. $f_n(x) = x^n$ converge point par point vers $0$ sur $[0, 1)$, mais $\sup_{x \in [0,1)} x^n = 1$ pour *chaque* $n$, de sorte que la convergence **n’est pas uniforme** sur $[0, 1)$. Sur $[0, a]$ avec $0 < a < 1$, nous obtenons $M_n = a^n \to 0$, donc la convergence est **uniforme** à chaque intervalle $[0, a]$. L’ensemble sur lequel on travaille fait partie de la réponse.

::grafico{f="x^8" xmin=0 xmax=1.2 ymin=-0.1 ymax=1.2 punti="0.8,0.1678,pieno;1,1,vuoto" segmenti="0.8,0,0.8,0.1678;0,0.1678,0.8,0.1678" etichette="0.78,-0.08,a" titolo="$y = x^8$ avec $a = \dfrac{4}{5}$. Sur $[0, a]$, le maximum vaut $a^8 \approx 0.17$, tandis que sur $[0, 1)$ les valeurs tendent vers $1$ lorsque $x \to 1^-$"}
:::

:::osservazione
L’étude d’une suite de fonctions suit un schéma en deux étapes. La première calcule la limite point par point $f$, en distinguant les cas où l’expression l’exige. Ensuite, on étudie $M_n = \sup |f_n - f|$ sur l’ensemble donné et sur tous les sous-ensembles sur lesquels la convergence s’améliore, comme dans les exemples $[0, a] \subset [0, 1)$ ou $[\delta, +\infty) \subset (0, +\infty)$.
:::

::::teorema{#condizione-di-cauchy-uniforme titolo="Critère de Cauchy pour la convergence uniforme"}
La suite $(f_n)$ converge uniformément sur $A$ *si et seulement si* pour chaque $\varepsilon > 0$ il existe $N$ de telle sorte que
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{pour tout } n, m \geq N \text{ et chaque } x \in A .
$$
Cette condition ne concerne que les termes de la suite, de sorte que nous pouvons l’utiliser pour prouver une convergence uniforme même lorsque la fonction limite est inconnue.

:::dimostrazione
Supposons que $(f_n)$ converge uniformément avec $f$. $\varepsilon > 0$ est un $N$ tel que $|f_n(x) - f(x)| < \dfrac{\varepsilon}{2}$ pour chaque $n \geq N$ et chaque $x \in A$. Pour $n, m \geq N$, l’inégalité triangulaire donne
$$
|f_n(x) - f_m(x)| \leq |f_n(x) - f(x)| + |f(x) - f_m(x)| < \varepsilon .
$$
Inversement, supposons que la condition soit maintenue. Pour chaque $x \in A$ fixe, la suite numérique $\bigl(f_n(x)\bigr)$ satisfait au critère de Cauchy et converge donc. Noter sa limite par $f(x)$. Correction de $\varepsilon > 0$ et de la $N$ correspondante. Dans l’inégalité $|f_n(x) - f_m(x)| < \varepsilon$, maintenez $n \geq N$ fixe et laissez $m$ tender à $+\infty$. Nous obtenons
$$
|f_n(x) - f(x)| \leq \varepsilon \qquad \text{pour tout } n \geq N \text{ et chaque } x \in A ,
$$
avec le même $N$ pour tous les points. La tolérance pouvant être arbitrairement faible, cela prouve une convergence uniforme.
:::
::::

:::richiamo{titolo="Critère de Cauchy pour les suites numériques"}
Une suite de nombres réels $(a_n)$ converge si et seulement si pour chaque $\varepsilon > 0$ il existe $N$ de telle sorte que $|a_n - a_m| < \varepsilon$ pour tous les $n, m \geq N$.
:::

## Continuité de la limite uniforme

::::teorema{#continuita-del-limite-uniforme titolo="Continuité de la limite uniforme"}
Si le $f_n$ est **continu** sur $A$ et $f_n \to f$ uniformément sur $A$, alors $f$ est continu sur $A$. Le théorème est également utilisé *par contraposition* : si la limite ponctuelle des fonctions continues est discontinue, comme pour $x^n$ sur $[0, 1]$, la convergence **ne peut pas être uniforme**.

:::dimostrazione
Correction des $x_0 \in A$ et $\varepsilon > 0$. Par convergence uniforme, il existe un indice $n$ de telle sorte que
$$
|f_n(x) - f(x)| < \frac{\varepsilon}{3} \qquad \text{pour tout } x \in A .
$$
Puisque $f_n$ est continu à $x_0$, il existe $\delta > 0$ de telle sorte que $|f_n(x) - f_n(x_0)| < \dfrac{\varepsilon}{3}$ pour chaque $x \in A$ avec $|x - x_0| < \delta$. Pour ce $x$, les **inégalités triangulaires** donne
$$
\begin{aligned}
|f(x) - f(x_0)|
&\leq |f(x) - f_n(x)| + |f_n(x) - f_n(x_0)| + |f_n(x_0) - f(x_0)| \\[4pt]
&< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon ,
\end{aligned}
$$
$f$ est donc **continu** à $x_0$. Puisque $x_0$ est un point arbitraire de $A$, $f$ est continu sur $A$.
:::
::::

:::attenzione
Le contre-sens du théorème ne tient *pas* : la limite ponctuelle peut être continue même lorsque la convergence n’est pas uniforme. $f_n(x) = n x (1 - x)^n$ sur $[0, 1]$ converge point par point vers $0$, qui est une fonction continue ; le maximum est à $x = \dfrac{1}{n+1}$ et égale $\left(\dfrac{n}{n+1}\right)^{n+1} \to \dfrac{1}{e} \neq 0$, donc la convergence **n’est pas uniforme**.

::grafico{f="3*x*(1-x)^3;10*x*(1-x)^10;40*x*(1-x)^40" xmin=0 xmax=1.05 ymin=-0.04 ymax=0.45 asintoti="y=0.3679" etichette="0.42,0.3,n = 3;0.17,0.39,n = 10;0.04,0.41,n = 40" titolo="$y = nx(1 - x)^n$ pour $n = 3, 10, 40$. Le pic se déplace vers $0$, mais sa hauteur tend vers $\dfrac{1}{e}$ (droite en pointillés)"}
:::

## Passage à la limite sous le signe intégral

:::teorema{#scambio-limite-integrale titolo="Passage à la limite sous le signe intégral"}
Si le $f_n$ est continu sur $[a, b]$ et $f_n \to f$ uniformément sur $[a, b]$, alors $f$ est continu, donc intégrable, et
$$
\lim_{n \to +\infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx .
$$
La conclusion est la suivante :
$$
\left| \int_a^b f_n(x)\,dx - \int_a^b f(x)\,dx \right|
\leq \int_a^b |f_n(x) - f(x)|\,dx
\leq (b - a) \, M_n ,
$$
puisque $M_n = \sup_{[a,b]} |f_n - f| \to 0$ par convergence uniforme. Le théorème permet de calculer la limite d’une suite d’intégrales sans calculer les intégrales *Individuel* : on intègre directement la fonction limite.
:::

:::attenzione
Avec la convergence ponctuelle *seul*, l’échange de limite et intégrale **peut échouer**. $f_n(x) = 2 n^2 x \, e^{-n^2 x^2}$ sur $[0, 1]$ converge point par point vers $0$, mais
$$
\int_0^1 2 n^2 x \, e^{-n^2 x^2} dx
= \Bigl[ -e^{-n^2 x^2} \Bigr]_0^1
= 1 - e^{-n^2} \xrightarrow[n \to +\infty]{} 1 \neq 0 .
$$
L’aire sous le graphique se concentre dans un pic toujours plus grand et plus étroit près de $0$, dont la convergence ponctuelle ne contrôle pas.

::grafico{f="2*x*exp(-x*x);8*x*exp(-4*x*x);32*x*exp(-16*x*x)" area="32*x*exp(-16*x*x);0;0;1" xmin=0 xmax=1.15 ymin=-0.2 ymax=3.8 etichette="0.75,1,n = 1;0.42,1.85,n = 2;0.22,3.55,n = 4" titolo="$y = 2n^2 x\,e^{-n^2 x^2}$ pour $n = 1, 2, 4$. Le pic s’élève et se resserre près de $0$, tandis que l’aire sur $[0, 1]$, colorée pour $n = 4$, vaut $1 - e^{-n^2}$"}
:::

## Dérivation des suites de fonctions

:::teorema{#derivazione-per-successioni titolo="Théorème de dérivation de la limite d’une suite de fonctions"}
Soit $f_n \in C^1([a, b])$ tel que
$$
\begin{cases}
f_n(x_0) \text{ convergent en un point } x_0 \in [a, b] \\[4pt]
f_n' \to g \text{ uniformément sur } [a, b]
\end{cases}
$$
Ensuite, $f_n$ converge uniformément sur $[a, b]$ vers une fonction $f \in C^1([a, b])$ et $f' = g$, c’est-à-dire,
$$
\left( \lim_{n \to +\infty} f_n \right)' = \lim_{n \to +\infty} f_n' .
$$
L’hypothèse de convergence uniforme concerne les dérivées $f_n'$, et *non* le $f_n$ : la convergence uniforme du $f_n$ ne donne aucune information sur les dérivées, comme le montre le contre-exemple ci-dessous. La preuve écrit $f_n(x) = f_n(x_0) + \displaystyle\int_{x_0}^{x} f_n'(t)\,dt$ et applique **passant à la limite sous le signe intégral** aux dérivées.
:::

:::attenzione
$f_n(x) = \dfrac{\sin(n^2 x)}{n}$ converge uniformément à $0$ sur $\mathbb{R}$, car $\sup_{\mathbb{R}} |f_n| = \dfrac{1}{n} \to 0$. Les dérivées sont $f_n'(x) = n \cos(n^2 x)$, et à $x = 0$ nous avons $f_n'(0) = n \to +\infty$, tandis que la dérivée de la limite est $0$. D’où la convergence des dérivées **ne suit pas** de la convergence uniforme du $f_n$.

::grafico{f="sin(9*x)/3;3*x" xmin=-1.5 xmax=1.5 ymin=-1.1 ymax=1.1 uguale=1 titolo="$y = \dfrac{\sin(9x)}{3}$, soit $n = 3$. Les valeurs sont comprises entre $-\dfrac{1}{3}$ et $\dfrac{1}{3}$, mais la tangente à l’origine en pointillés a pour pente $3 = n$"}
:::

## Séries de fonctions

:::definizione{#serie-di-funzioni titolo="Séries de fonctions et convergence simple"}
Vu une suite de fonctions $f_n : A \to \mathbb{R}$, la **série de fonctions** $\displaystyle\sum_{n=1}^{\infty} f_n$ est la suite de **Montants partiels**
$$
s_N(x) = \sum_{n=1}^{N} f_n(x) .
$$
La série **convergent de façon ponctuelle** à $x \in A$ si la série numérique $\displaystyle\sum_{n=1}^{\infty} f_n(x)$ converge ; la somme est la fonction $f(x) = \displaystyle\lim_{N \to +\infty} s_N(x)$, définie sur l’ensemble de convergence. Pour chaque $x$ fixe, on applique les tests pour les séries numériques (comparaison, rapport, racine, série alternée), pour lesquelles on se réfère au chapitre sur les séries dans l’analyse mathématique 1.
:::

:::definizione{#convergenza-uniforme-serie titolo="Convergence uniforme d’une série"}
La série $\sum f_n$ **converge uniformément** sur $A$ si la suite des sommes partielles $s_N$ converge uniformément sur $A$ à la somme $f$, c’est-à-dire si
$$
\sup_{x \in A} \, \bigl| f(x) - s_N(x) \bigr|
= \sup_{x \in A} \, \left| \sum_{n = N+1}^{\infty} f_n(x) \right|
\xrightarrow[N \to +\infty]{} 0 .
$$
La quantité à contrôler est la $N$-ème **restant** de la série. Comme la somme $f$ n’est généralement pas connue sous forme explicite, cette condition est rarement vérifiée directement ; le test de convergence normal la remplace par une condition aux termes $f_n$ seulement.
:::

:::definizione{#convergenza-totale titolo="Convergence normale"}
La série $\sum f_n$ **convergent normalement** sur $A$ s’il existe une suite numérique $(M_n)$ telle que
$$
\begin{cases}
|f_n(x)| \leq M_n \ \text{ pour tout } x \in A \\[4pt]
\displaystyle\sum_{n=1}^{\infty} M_n \ \text{ converge}
\end{cases}
$$
Le choix le plus précis est $M_n = \sup_{A} |f_n|$ : la convergence normale est équivalente à la convergence de la série numérique $\sum_n \sup_A |f_n|$. La condition est vérifiée en limitant chaque terme, *sans* connaître la somme de la série, et pour cette raison c’est l’outil de travail standard dans les exercices.
:::

::::teorema{#totale-implica-uniforme titolo="Critère de Weierstrass et passage de la convergence normale à la convergence uniforme"}
Si $\sum f_n$ converge normalement sur $A$, alors il converge **Absolument** à chaque point de $A$ et **uniformément** sur $A$. La chaîne entre les notions de convergence est
$$
\text{normale} \implies \text{uniforme} \implies \text{sens aigu},
$$
et *aucune* des deux conséquences ne peut être inversée.

:::dimostrazione
Soit $(M_n)$ comme dans la définition de la convergence normale. Pour chaque $x \in A$ fixe, nous avons $0 \leq |f_n(x)| \leq M_n$ et la série $\sum M_n$ converge, donc par le **critère de comparaison** la série $\sum |f_n(x)|$ converge. Par conséquent, la série converge absolument, donc pointue, et a une somme $f(x)$ à chaque point de $A$. Pour le reste du $N$-ème, pour chaque $x \in A$ que nous avons
$$
\bigl| f(x) - s_N(x) \bigr|
= \left| \sum_{n=N+1}^{\infty} f_n(x) \right|
\leq \sum_{n=N+1}^{\infty} |f_n(x)|
\leq \sum_{n=N+1}^{\infty} M_n ,
$$
donc $\sup_{A} |f - s_N| \leq \displaystyle\sum_{n=N+1}^{\infty} M_n$. La série $\sum M_n$ convergent, sa queue tend vers $0$ comme $N \to +\infty$, donc la convergence est **uniforme** sur $A$.
:::
::::

:::richiamo{titolo="Critère de comparaison"}
Si $0 \leq a_n \leq b_n$ **converge** à partir d’un certain rang et $\sum b_n$, alors $\sum a_n$ converge.
:::

:::esempio{titolo="Convergence normale sur ℝ"}
$\displaystyle\sum_{n=1}^{\infty} \frac{\cos(n x)}{2^n}$ sur $\mathbb{R}$. Comme $|\cos(n x)| \leq 1$ pour chaque $x$, nous avons
$$
\left| \frac{\cos(n x)}{2^n} \right| \leq \frac{1}{2^n} = M_n ,
$$
et la série géométrique $\sum \dfrac{1}{2^n}$ converge. D’où la série **convergent normalement** sur $\mathbb{R}$, donc également uniformément, et pointue à chaque point.

::grafico{f="(0.5*cos(x)-0.25)/(1.25-cos(x));cos(x)/2;cos(x)/2+cos(2*x)/4" legenda="y = f(x);y = s_1(x);y = s_2(x)" xmin=-3.5 xmax=3.5 ymin=-0.8 ymax=1.2 titolo="Somme de la série en couleur et sommes partielles $s_1$ en pointillés et $s_2$ en rouge. Sur tout $\mathbb{R}$, l’écart entre $s_N$ et la somme est au plus égal à $\dfrac{1}{2^N}$"}
:::

:::attenzione
La convergence normale est une condition *suffisante* mais *non nécessaire* pour une convergence uniforme. La série $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n + x^2}$ converge point par point sur $\mathbb{R}$ par **critère des séries alternées** et le reste satisfait $|f(x) - s_N(x)| \leq \dfrac{1}{N + 1 + x^2} \leq \dfrac{1}{N+1} \to 0$, donc la convergence est **uniforme** sur $\mathbb{R}$. Cependant, $\sup_{\mathbb{R}} \left| \dfrac{(-1)^n}{n + x^2} \right| = \dfrac{1}{n}$ et la série harmonique divergent, donc la convergence **n’est pas normal**.
:::

:::richiamo{titolo="Critère des séries alternées"}
Si $(a_n)$ est décroissante et si $a_n \to 0$, la série $\sum (-1)^n a_n$ **converge** et son reste vérifie $|s - s_N| \leq a_{N+1}$.
:::

## Continuité, intégration et dérivation terme à terme

Les théorèmes de limites pour les suites, appliqués aux sommes partielles $s_N$, donnent les trois résultats suivants.

:::teorema{#continuita-della-somma titolo="Continuité de la somme"}
Si le $f_n$ est **continu** sur $A$ et que la série $\sum f_n$ converge uniformément sur $A$ (en particulier, s’il converge normalement), la somme $f$ est continue sur $A$. L’état suit de la **continuité de la limite uniforme**, puisque les sommes partielles $s_N$ sont continues comme sommes finies de fonctions continues. La continuité est une propriété locale. Pour conclure que $f$ est continu sur $A$, il suffit de prouver une convergence normale sur *chaque* sous-ensemble compact de $A$. Cela s’applique même lorsque la série ne converge pas normalement sur l’ensemble de $A$.
:::

:::teorema{#integrazione-termine-a-termine titolo="Intégration terme à terme"}
Si le $f_n$ est continu sur $[a, b]$ et que la série $\sum f_n$ converge uniformément sur $[a, b]$ avec la somme $f$, alors
$$
\int_a^b f(x)\,dx = \sum_{n=1}^{\infty} \int_a^b f_n(x)\,dx .
$$
L’énoncé fait suite à la **passant à la limite sous le signe intégral** appliquée à la $s_N$, puisque l’intégrale de $s_N$ est la somme partielle de la série d’intégrales. Le théorème transforme l’intégrale d’une somme infinie, généralement non calculable directement, en la série numérique des intégrales des termes individuels.
:::

:::teorema{#derivazione-termine-a-termine titolo="Dérivation terme à terme"}
Soit $f_n \in C^1([a, b])$ tel que
$$
\begin{cases}
\displaystyle\sum f_n(x_0) \ \text{ convergent en un point } x_0 \in [a, b] \\[4pt]
\displaystyle\sum f_n' \ \text{ convergent uniformément sur } [a, b]
\end{cases}
$$
Ensuite, la série $\sum f_n$ converge uniformément sur $[a, b]$, la somme $f$ est de classe $C^1$ et
$$
f'(x) = \sum_{n=1}^{\infty} f_n'(x) .
$$
L’état est le **Théorème de différenciation pour les suites** appliqué aux sommes partielles. Dans les exercices, l’hypothèse sur la série de dérivées est presque toujours vérifiée par le biais de la **convergence normale** de $\sum f_n'$.
:::

:::esempio{titolo="Dérivation terme à terme"}
$f(x) = \displaystyle\sum_{n=1}^{\infty} \frac{\sin(n x)}{n^3}$ sur $\mathbb{R}$. La série **convergent normalement** sur $\mathbb{R}$ car $\left| \dfrac{\sin(n x)}{n^3} \right| \leq \dfrac{1}{n^3}$ et $\sum \dfrac{1}{n^3}$ convergent, donc $f$ est défini et **continu** sur $\mathbb{R}$. La série des dérivées est
$$
\sum_{n=1}^{\infty} \frac{\cos(n x)}{n^2},
$$
qui convergent normalement sur $\mathbb{R}$ avec $M_n = \dfrac{1}{n^2}$. Les *deux* hypothèses du théorème sont satisfaites sur chaque intervalle $[-a, a]$, donc $f \in C^1(\mathbb{R})$ et $f'(x) = \displaystyle\sum_{n=1}^{\infty} \frac{\cos(n x)}{n^2}$.
:::
