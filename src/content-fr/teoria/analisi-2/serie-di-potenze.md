---
titolo: "Séries entières et séries de Taylor"
sommario: "Détermination du rayon et de l’ensemble de convergence d’une série entière. Dérivation et intégration terme à terme, puis représentation des fonctions usuelles par leurs séries de Taylor."
---

## Séries entières et rayon de convergence

:::definizione{#serie-di-potenze titolo="Série entière"}
Une **série entière** centré sur $x_0 \in \mathbb{R}$ est une série de la forme
$$
\sum_{n=0}^{\infty} a_n (x - x_0)^n = a_0 + a_1 (x - x_0) + a_2 (x - x_0)^2 + \cdots
$$
où les nombres $a_n$ sont les **coefficients** et $x_0$ sont les **centre** ; par convention $(x - x_0)^0 = 1$ également à $x = x_0$. Pour *chaque* valeur fixée de $x$, la série est une série numérique. Étudier une série entière revient donc à déterminer l’ensemble des points $x$ où cette série numérique converge. En $x = x_0$, tous les termes pour lesquels $n \geq 1$ sont nuls. Toute série entière converge donc *au moins* en son centre et sa somme y vaut $a_0$. Les tests de convergence pour les séries numériques sont dans le chapitre sur les séries dans l’analyse mathématique 1.
:::

:::esempio{titolo="La série géométrique comme série entière"}
La série $\displaystyle\sum_{n=0}^{\infty} x^n$ est une série entière de centre $0$ dont tous les coefficients valent $1$. Pour $|x| < 1$, il s’agit d’une série géométrique convergente avec la somme $\dfrac{1}{1 - x}$ ; pour $|x| \geq 1$, le terme général $x^n$ n’a pas tendance à $0$, de sorte que la série **ne converge pas**. L’ensemble de convergence est l’intervalle $(-1, 1)$, symétrique par rapport au centre. Le **rayon de convergence théorème** montre que cette forme de l’ensemble de convergence est générale.

::grafico{f="1/(1-x);1+x+x^2;(1-x^7)/(1-x)" xmin=-1.6 xmax=1.6 ymin=-3 ymax=8 asintoti="x=1" segmenti="-1,-3,-1,8" titolo="$y = \dfrac{1}{1 - x}$ et sommes partielles $1 + x + x^2$ (en pointillés) et $1 + x + \dots + x^6$ (en rouge). Dans $(-1, 1)$, elles s’approchent de la somme. À l’extérieur, elles s’en éloignent"}
:::

::::teorema{#teorema-del-raggio titolo="Théorème du rayon de convergence"}
Pour toute série entière $\sum a_n (x - x_0)^n$, il existe un unique $R \in [0, +\infty]$, appelé **rayon de convergence**, tel que

- si la série $|x - x_0| < R$ converge absolument ;
- si $|x - x_0| > R$ la série ne converge pas.

Dans les cas extrêmes : si $R = 0$ la série converge uniquement à $x_0$ ; si $R = +\infty$ la série converge absolument pour chaque $x \in \mathbb{R}$. Le théorème réduit l’étude de convergence au calcul du nombre $R$ ; aux points avec $|x - x_0| = R$, il indique *Rien*, de sorte que les paramètres nécessitent une étude séparée.

:::dimostrazione
Nous prouvons d’abord le fait suivant : si la série converge à un point $x_1 \neq x_0$, alors elle converge absolument à chaque $x$ avec $|x - x_0| < |x_1 - x_0|$. Puisque la série numérique $\sum a_n (x_1 - x_0)^n$ converge, par la **condition nécessaire à la convergence** le terme général tend vers $0$, il est donc limité : il existe $M > 0$ tel que $|a_n (x_1 - x_0)^n| \leq M$ pour chaque $n$. Correction de $x$ avec $|x - x_0| < |x_1 - x_0|$, nous définissons $q = \dfrac{|x - x_0|}{|x_1 - x_0|} < 1$ et nous estimons :
$$
|a_n (x - x_0)^n|
= |a_n (x_1 - x_0)^n| \cdot q^n
\leq M q^n .
$$
La série géométrique $\sum M q^n$ converge parce que $0 \leq q < 1$, donc par le **critère de comparaison** la série $\sum |a_n (x - x_0)^n|$ converge.

Maintenant réglé
$$
R = \sup \{ |x - x_0| : \text{la série converge à } x \} ,
$$
la borne supérieure d’un ensemble non vide, puisqu’il contient $0$. Si $|x - x_0| < R$, par définition de la borne supérieure, il existe un point de convergence $x_1$ avec $|x - x_0| < |x_1 - x_0|$, donc par le fait initial la série converge absolument à $x$. Si $|x - x_0| > R$, la série **ne converge pas** à $x$, sinon le nombre $|x - x_0|$ appartiendra à l’ensemble et serait plus grand que son borne supérieure, ce qui est absurde.
:::
::::

:::richiamo{titolo="Condition nécessaire de convergence"}
Si la série numérique $\sum a_n$ converge, alors $a_n \to 0$ ; en particulier la suite $a_n$ est limitée.
:::

:::richiamo{titolo="Critère de comparaison"}
Si $0 \leq a_n \leq b_n$ **converge** à partir d’un certain rang et $\sum b_n$, alors $\sum a_n$ converge.
:::

:::definizione{#insieme-di-convergenza titolo="Ensemble de convergence"}
L’**Ensemble de convergence** $E$ d’une série entière est l’ensemble des points $x$ où la série converge. Pour $0 < R < +\infty$, le théorème du rayon donne
$$
(x_0 - R,\; x_0 + R) \subseteq E \subseteq [x_0 - R,\; x_0 + R] ,
$$
$E$ est donc un intervalle centré sur $x_0$ qui contient l’intervalle ouvert et peut inclure ou exclure *chacune* des deux paramètres. L’étude complète d’une série entière comporte donc deux étapes. On calcule d’abord $R$, puis on étudie la série numérique obtenue en chacun des points $x_0 - R$ et $x_0 + R$.
:::

## Calcul du rayon de convergence

:::teorema{#calcolo-raggio-rapporto titolo="Calcul du rayon par le critère de d’Alembert"}
Si $a_n \neq 0$ existe et si la limite suivante existe
$$
\lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|} = \ell \in [0, +\infty] ,
$$
puis $R = \dfrac{1}{\ell}$, avec les conventions $R = +\infty$ pour $\ell = 0$ et $R = 0$ pour $\ell = +\infty$. L’énoncé suit en appliquant le **critère de d’Alembert** à la série de valeurs absolues : pour $x \neq x_0$, le rapport entre deux termes consécutifs tend vers $\ell \, |x - x_0|$, qui est inférieur à $1$ *si et seulement si* $|x - x_0| < \dfrac{1}{\ell}$, et supérieur à $1$ (avec un terme général qui n’a pas tendance à $0$) si $|x - x_0| > \dfrac{1}{\ell}$. Pour la série $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!}$, le rapport est $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1} \to 0$, donc $R = +\infty$.
:::

:::richiamo{titolo="Critère de d’Alembert pour les séries numériques"}
Soit $\sum b_n$ avoir des termes positifs avec $\dfrac{b_{n+1}}{b_n} \to L$. Si $L < 1$ la série **converge** ; si $L > 1$ la série **diverge** et $b_n \to +\infty$.
:::

:::teorema{#calcolo-raggio-radice titolo="Calcul du rayon par le critère de Cauchy"}
Si la limite suivante existe
$$
\lim_{n \to \infty} \sqrt[n]{|a_n|} = \ell \in [0, +\infty] ,
$$
alors $R = \dfrac{1}{\ell}$, avec les mêmes conventions que pour le critère de d’Alembert. La justification est identique, en remplaçant le critère de d’Alembert par le **critère de Cauchy**. Ce test est adapté au cas où le coefficient $a_n$ est une puissance $n$-ème : pour $\displaystyle\sum_{n=1}^{\infty} \left( \frac{n}{2n+1} \right)^{\! n} x^n$, nous avons $\sqrt[n]{|a_n|} = \dfrac{n}{2n+1} \to \dfrac{1}{2}$, donc $R = 2$.
:::

:::osservazione{#serie-lacunari titolo="Série lacunaire"}
Une série entière est **lactunaire** si elle ne contient *que* certaines puissances, par exemple les puissances paires ($x^{2n}$), les puissances impaires ($x^{2n+1}$) ou les puissances dont les exposants sont multiples de trois ($x^{3n}$). Avec un nombre infini de coefficients zéro, la formule basée sur les rapports consécutifs **ne s’applique pas** et la limite requise par la formule racine n’ont *pas* besoin d’exister. Dans ces cas, la série est étudiée avec une substitution : pour $\displaystyle\sum_{n=0}^{\infty} \frac{x^{2n}}{4^n}$, nous définissons $t = x^2$ et obtenons la série géométrique $\sum \left( \dfrac{t}{4} \right)^{\! n}$, qui converge si et seulement si $|t| < 4$, c’est-à-dire $x^2 < 4$, c’est-à-dire $|x| < 2$. Le rayon est donc $R = 2$ et non $4$. On peut aussi appliquer directement le critère de d’Alembert ou de Cauchy aux termes de la série en considérant $x$ comme paramètre.
:::

## Comportement aux extrémités de l’intervalle

:::osservazione{#comportamento-agli-estremi titolo="Étude des extrémités de l’intervalle"}
Aux points $x = x_0 - R$ et $x = x_0 + R$, le théorème du rayon ne donne *aucune* information et il n’y a pas de critère général. On remplace la variable par chacune des deux valeurs, puis on étudie la série numérique obtenue avec les critères de comparaison directe ou par passage à la limite, le critère des séries alternées ou la comparaison série-intégrale. Les deux paramètres peuvent se comporter différemment et tous les comportements se produisent.
:::

:::esempio{titolo="Trois séries de même rayon et d’ensembles de convergence différents"}
La série $\displaystyle\sum_{n=1}^{\infty} x^n$, $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$, $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n^2}$ ont tous un rayon $R = 1$.

- $\displaystyle\sum x^n$ : à $x = \pm 1$ le terme général n’a pas tendance à $0$, donc la série **ne converge pas** à l’un ou l’autre des critères et $E = (-1, 1)$.
- $\displaystyle\sum \frac{x^n}{n}$ : à $x = 1$, c’est la série harmonique, qui diverge ; à $x = -1$, c’est la série $\sum \dfrac{(-1)^n}{n}$, qui converge par le **critère des séries alternées**. Donc $E = [-1, 1)$.
- $\displaystyle\sum \frac{x^n}{n^2}$ : à $x = \pm 1$ la valeur absolue du terme général est $\dfrac{1}{n^2}$, le terme d’une série convergente, de sorte que la série **Convergence absolue** aux deux paramètres et $E = [-1, 1]$.
:::

## Convergence normale et continuité de la somme

:::richiamo{titolo="Convergence normale"}
La série de fonctions $\sum f_n$ converge normalement sur le ensemble $I$ si la série numérique $\displaystyle\sum_{n} \, \sup_{x \in I} |f_n(x)|$ converge. La convergence normale implique **convergence uniforme** sur $I$. (Chapitre sur les suites et les séries de fonctions.)
:::

::::teorema{#convergenza-totale-compatti titolo="Convergence normale sur tout compact intérieur à l’intervalle de convergence"}
Soit $R > 0$ le rayon de convergence de la série $\sum a_n (x - x_0)^n$. Pour *chaque* $r$ avec $0 < r < R$ la série **convergent normalement** sur l’intervalle $[x_0 - r,\; x_0 + r]$. Les propriétés de la somme découlent de ce théorème, notamment la continuité, la dérivation et l’intégration terme à terme.

:::dimostrazione
Pour $x \in [x_0 - r, x_0 + r]$, nous avons $|a_n (x - x_0)^n| \leq |a_n| \, r^n$, et la valeur $|a_n| \, r^n$ est atteinte à $x = x_0 + r$, donc
$$
\sup_{x \in [x_0 - r,\, x_0 + r]} |a_n (x - x_0)^n| = |a_n| \, r^n .
$$
Comme $r < R$, le point $x_0 + r$ est intérieur à l’intervalle de convergence, de sorte que par le **théorème du rayon** la série converge absolument à ce point, c’est-à-dire que la série $\sum |a_n| \, r^n$ converge. Par conséquent, la série de la borne supérieure converge et la convergence est **normale**.
:::
::::

:::teorema{#continuita-della-somma titolo="Continuité de la somme"}
Soit $R > 0$. La fonction de somme
$$
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n
$$
est **continu** sur l’intervalle ouvert $(x_0 - R,\; x_0 + R)$. Chaque point de l’intervalle ouvert appartient à un ensemble compact $[x_0 - r, x_0 + r]$ avec $r < R$ ; sur ce ensemble compact la convergence est **normale**, donc **uniforme**, et la somme d’une série convergente uniforme de fonctions continues est continue, par le théorème sur la continuité de la somme dans le chapitre sur les suites et séries de fonctions.
:::

:::richiamo{titolo="Continuité de la somme d’une série uniformément convergente"}
Si les fonctions $f_n$ sont **continues** sur $I$ et que la série $\sum f_n$ converge uniformément sur $I$, alors la somme est continue sur $I$. (Chapitre sur les suites et les séries de fonctions.)
:::

:::teorema{#teorema-di-abel titolo="Théorème d’Abel"}
Soit $0 < R < +\infty$. Si la série converge au point d’arrivée $x_0 + R$, alors la somme $f$ est **continue** depuis la gauche *aussi* à ce point :
$$
\lim_{x \to (x_0 + R)^-} f(x) = \sum_{n=0}^{\infty} a_n R^n .
$$
La proposition analogue se trouve au point de départ $x_0 - R$. La preuve est omise. Le théorème permet de prolonger l’égalité entre une fonction et la somme d’une série entière jusqu’à une borne où la série converge. C’est ainsi qu’on justifie, par exemple, la validité du développement de $\ln(1 + x)$ en $x = 1$.
:::

## Dérivation et intégration terme à terme

:::teorema{#derivazione-termine-a-termine titolo="Dérivation terme à terme"}
Soit $f(x) = \displaystyle\sum_{n=0}^{\infty} a_n (x - x_0)^n$ avec rayon $R > 0$. La série des dérivées
$$
\sum_{n=1}^{\infty} n \, a_n (x - x_0)^{n-1}
$$
a le *même* rayon de convergence $R$ ; la fonction $f$ est différenciable sur $(x_0 - R, x_0 + R)$ et sa dérivée est la somme des séries de dérivées. Par itération, $f$ est de classe $C^{\infty}$ sur l’intervalle ouvert et chaque dérivée est obtenu en différenciant le terme de la série par terme. La preuve utilise la convergence normale sur les ensembles compacts intérieurs et le **Théorème de différenciation pour séries de fonctions**, et nous nous référons au chapitre sur les suites et les séries de fonctions.
:::

:::teorema{#integrazione-termine-a-termine titolo="Intégration terme à terme"}
Selon les mêmes hypothèses, pour chaque $x \in (x_0 - R, x_0 + R)$ que nous avons
$$
\int_{x_0}^{x} f(t) \, dt = \sum_{n=0}^{\infty} \frac{a_n}{n+1} (x - x_0)^{n+1} ,
$$
et la série intégrée a le *même* rayon $R$. L’échange de l’intégrale et de la série est légitime car sur le ensemble compact avec les terminaux $x_0$ et $x$, la convergence est de **normale**, donc **uniforme** ; le théorème d’intégration pour les séries de fonctions est dans le chapitre correspondant. La différenciation et l’intégration à terme produisent de nouvelles expansions de celles connues, comme les expansions de $\ln(1 + x)$ et $\arctan x$.
:::

:::esempio{titolo="Dérivée de la série géométrique"}
Pour $|x| < 1$, nous avons $\dfrac{1}{1 - x} = \displaystyle\sum_{n=0}^{\infty} x^n$. **Terme différent selon les termes**, pour $|x| < 1$ :
$$
\frac{1}{(1 - x)^2} = \sum_{n=1}^{\infty} n \, x^{n-1} ,
\qquad
\sum_{n=1}^{\infty} n \, x^{n} = \frac{x}{(1 - x)^2} .
$$
La deuxième égalité est obtenue en multipliant la première par $x$ et est utilisée pour résumer des séries numériques telles que $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$.
:::

## Série de Taylor

:::definizione{#serie-di-taylor titolo="Séries de Taylor et de Maclaurin"}
Soit $f$ de classe $C^{\infty}$ dans un voisinage de $x_0$. La **Série de Taylor** de $f$ centrée en $x_0$ est la série entière
$$
\sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n ,
$$
dont les sommes partielles sont les polynômes Taylor de $f$ à $x_0$. Pour $x_0 = 0$, la série est appelée **Série Maclaurin**. La série est définie pour chaque fonction $C^{\infty}$ ; il faut vérifier au cas par cas si et où sa somme coïncide avec $f$, par exemple en utilisant le critère de représentation de la série Taylor.
:::

::::teorema{#unicita-dello-sviluppo titolo="Unicité du développement en série entière"}
Si $f(x) = \displaystyle\sum_{n=0}^{\infty} a_n (x - x_0)^n$ pour chaque $x$ dans un intervalle $(x_0 - \delta, x_0 + \delta)$ avec $\delta > 0$, alors
$$
a_n = \frac{f^{(n)}(x_0)}{n!} \qquad \text{pour tout } n .
$$
La *seule* série entière de centre $x_0$ qui puisse représenter $f$ est donc sa **Série de Taylor**. C’est pourquoi une expansion obtenue par l’une des procédures légitimes (substitution en une expansion connue, somme, multiplication par une puissance, différenciation, intégration) est automatiquement la série Taylor de la fonction, sans calculer les dérivées.

:::dimostrazione
Par le **Théorème de différenciation terme par terme**, $f$ est de classe $C^{\infty}$ sur l’intervalle et, différenciant $k$ fois,
$$
f^{(k)}(x) = \sum_{n=k}^{\infty} n (n-1) \cdots (n-k+1) \, a_n (x - x_0)^{n-k} .
$$
À $x = x_0$ tous les termes avec $n > k$ s’annulent, parce qu’ils contiennent une puissance positive de $x - x_0$, donc *seul* le terme avec $n = k$ reste, ce qui équivaut à $k! \, a_k$. Par conséquent, $f^{(k)}(x_0) = k! \, a_k$, c’est-à-dire $a_k = \dfrac{f^{(k)}(x_0)}{k!}$.
:::
::::

:::richiamo{titolo="Dérivation terme à terme"}
Si $f$ est la somme d’une série entière de rayon $R > 0$, alors $f$ est **dérivable** sur $(x_0 - R, x_0 + R)$ et $f'$ est la somme de la série des dérivées, de même rayon.
:::

:::definizione{#funzione-analitica titolo="Fonction analytique"}
$f$ est **analytique** à $x_0$ (ou **extensible dans une série Taylor** à $x_0$) s’il existe un voisinage de $x_0$ dans lequel $f$ coïncide avec la somme de sa série Taylor centrée à $x_0$ ; il est analytique sur un ensemble ouvert s’il est analytique à chacun de ses points. Les fonctions élémentaires énumérées ici (exponentielles, logarithmes, puissances, fonctions trigonométriques et leurs inverses) sont analytiques sur les intervalles ouverts où leurs formules habituelles sont lisses, de sorte que pour ces fonctions les extensions standard représentent vraiment la fonction dans les régions indiquées.
:::

:::attenzione
Être de classe $C^{\infty}$ *ne suffit pas* à analyser. La fonction $f(x) = e^{-1/x^2}$ pour $x \neq 0$, étendue avec $f(0) = 0$, est $C^{\infty}$ sur $\mathbb{R}$ et tous ses dérivées à $0$ sont zéro, de sorte que sa série Maclaurin est la même série zéro, qui converge pour chaque $x$ avec la somme $0$. La somme coïncide avec $f$ seulement à $x = 0$, donc $f$ **n’est pas analytique** à $0$.

::grafico{f="exp(-1/(x*x))" legenda="y = e^{-1/x^2}" xmin=-2.5 xmax=2.5 ymin=-0.2 ymax=1.1 punti="0,0,pieno" titolo="Prolongement de $y = e^{-1/x^2}$ par $0$ à l’origine. Toutes les dérivées en $0$ sont nulles"}
:::

:::teorema{#criterio-di-sviluppabilita titolo="Critère de représentation par une série de Taylor"}
Soit $f$ de classe $C^{\infty}$ sur l’intervalle $I$ centré à $x_0$ et que $T_n$ soit son polynôme Taylor de degré $n$. $f$ coïncide alors avec la somme de sa série Taylor à $x \in I$ *si et seulement si* le reste $R_n(x) = f(x) - T_n(x)$ tend vers $0$ comme $n \to \infty$. Une condition suffisante : s’il existe des constantes $M, L > 0$ telles que $|f^{(n)}(x)| \leq M L^n$ pour chaque $n$ et chaque $x \in I$, alors $f$ est **représentée par sa série Taylor** sur $I$, puisque avec le **Autres lagranges**
$$
|R_n(x)| \leq \frac{M L^{n+1} |x - x_0|^{n+1}}{(n+1)!} \xrightarrow[n \to \infty]{} 0 ,
$$
étant donné que $\dfrac{c^{\,n}}{n!} \to 0$ pour chaque $c$ fixe. Les dérivées de $\sin x$ et $\cos x$ sont limités par $1$ sur l’ensemble de $\mathbb{R}$, et ceux de $e^x$ sont limités par $e^K$ sur chaque intervalle $[-K, K]$, de sorte que la condition est satisfaite et les extensions standard de $e^x$, $\sin x$ et $\cos x$ sur l’ensemble de $\mathbb{R}$.

::grafico{f="sin(x);x-x^3/6;x-x^3/6+x^5/120-x^7/5040+x^9/362880" xmin=-7 xmax=7 ymin=-2.5 ymax=2.5 titolo="$y = \sin x$ et ses polynômes de Taylor $T_3$ (en pointillés) et $T_9$ (en rouge) centrés en $0$. Plus le degré augmente, plus l’intervalle de bonne approximation s’élargit"}
:::

:::richiamo{titolo="Formule de Taylor avec reste de Lagrange"}
Si $f$ est de classe $C^{n+1}$ sur un intervalle contenant $x_0$ et $x$, il existe $c$ entre $x_0$ et $x$ de telle sorte que $f(x) - T_n(x) = \dfrac{f^{(n+1)}(c)}{(n+1)!} (x - x_0)^{n+1}$. (Chapitre sur les dérivées dans l’analyse mathématique 1.)
:::

## Développements usuels de Maclaurin

:::teorema{#sviluppi-notevoli titolo="Développements usuels"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{x^n}{n!} && x \in \mathbb{R} \\[8pt]
\sin x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{(2n+1)!} && x \in \mathbb{R} \\[8pt]
\cos x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{(2n)!} && x \in \mathbb{R} \\[8pt]
\frac{1}{1 - x} &= \sum_{n=0}^{\infty} x^n && -1 < x < 1 \\[8pt]
\ln(1 + x) &= \sum_{n=1}^{\infty} \frac{(-1)^{n+1} \, x^n}{n} && -1 < x \leq 1 \\[8pt]
(1 + x)^{\alpha} &= \sum_{n=0}^{\infty} \binom{\alpha}{n} x^n && -1 < x < 1
\end{aligned}
$$
Les trois premières prises sur tout $\mathbb{R}$ par le **critère de représentation de la série Taylor**. La quatrième est la somme des séries géométriques. On obtient la cinquième formule en intégrant terme à terme la série géométrique de raison $-x$. Elle reste valable *aussi* en $x = 1$ d’après **Théorème d’Abel**, car en ce point la série converge par le critère des séries alternées. En particulier, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$. Dans la sixième, appelé la **Série binomiale**, $\alpha \in \mathbb{R}$ et
$$
\binom{\alpha}{n} = \frac{\alpha (\alpha - 1) \cdots (\alpha - n + 1)}{n!} , \qquad \binom{\alpha}{0} = 1 ;
$$
pour $\alpha \in \mathbb{N}$ les coefficients avec $n > \alpha$ sont zéro, la somme est finie et l’expansion réduit au théorème binôme, valide pour chaque $x$.
:::

:::esempio{titolo="Série du binôme d’exposant un demi"}
Pour $\alpha = \dfrac{1}{2}$ et $|x| < 1$ :
$$
\sqrt{1 + x}
= 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} + \cdots
$$
Les coefficients sont $\dbinom{\frac{1}{2}}{1} = \dfrac{1}{2}$, $\dbinom{\frac{1}{2}}{2} = \dfrac{\frac{1}{2} \left( \frac{1}{2} - 1 \right)}{2} = -\dfrac{1}{8}$, et ainsi de suite. Les premiers termes de la **Série binomiale** fournissent les approximations des racines utilisées dans les limites et les intégrales.
:::

## Nouveaux développements à partir de développements connus<span id="déduire-de-nouveaux-développements-des-développements-connus"></span>

:::osservazione{#sviluppi-per-composizione titolo="Développements par substitution et combinaison"}
En remplaçant $x$ par $c x$ ou par une puissance $x^k$ dans un développement connu, en multipliant par une puissance de $x$, en additionnant des développements ou en décomposant la fonction, on obtient des séries entières qui, d’après l’**Unicité de l’expansion**, sont les séries de Taylor des fonctions obtenues. La région de validité est transformée en conséquence : la condition sur $x$ est dérivée en exigeant que l’expression substituée appartient à la région de l’expansion initiale. Par exemple, à partir de la série exponentielle avec $x$ remplacé par $-x^2$ :
$$
e^{-x^2} = \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{n!} , \qquad x \in \mathbb{R} ,
$$
une extension qui, calculée à partir de la définition, nécessiterait tous les dérivées de $e^{-x^2}$.
:::

:::osservazione{#sviluppi-per-derivazione-integrazione titolo="Expansion par différenciation et intégration"}
La différenciation ou l’intégration d’un terme d’expansion connu par terme donne les expansions de la dérivée et des primitives, avec le *même* rayon. L’exemple principal est l’arctangente : pour $|t| < 1$, de la série géométrique avec rapport $-t^2$,
$$
\frac{1}{1 + t^2} = \sum_{n=0}^{\infty} (-1)^n \, t^{2n} ,
$$
et intégration de $0$ à $x$, pour $|x| < 1$,
$$
\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{2n+1} .
$$
A $x = \pm 1$ la série converge par le **critère des séries alternées**, donc par **Théorème d’Abel** l’égalité s’étend vers $[-1, 1]$ ; en particulier, avec $x = 1$,
$$
\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots
$$
Avec la même procédure, l’intégration de la série géométrique avec le rapport $-t$, on obtient l’expansion de $\ln(1 + x)$ dans la liste des extensions standard.

::grafico{f="atan(x);x-x^3/3+x^5/5;x-x^3/3+x^5/5-x^7/7+x^9/9-x^11/11+x^13/13" xmin=-1.8 xmax=1.8 ymin=-2.2 ymax=2.2 asintoti="x=-1;x=1" titolo="$y = \arctan x$ avec les sommes partielles de degré $5$ (en pointillés) et $13$ (en rouge) : elles suivent la fonction entre les droites $x = -1$ et $x = 1$ et s’éloignent de lui à l’extérieur"}
:::

## Applications<span id="demandes"></span>

:::osservazione{#somma-di-serie-numeriche titolo="Sommes de séries numériques"}
Une série numérique dont les termes reproduisent les coefficients d’une expansion connue est la valeur de cette expansion en un point. La procédure comporte trois étapes : on reconnaît l’expansion, on identifie le point $x$ à substituer et on vérifie que le point appartient à la **région de validité**. Par exemple, pour $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$, l’expansion appropriée est $\displaystyle\sum_{n=1}^{\infty} n \, x^n = \frac{x}{(1-x)^2}$, obtenue en différenciant la série géométrique, et le point est $x = \dfrac{1}{2}$, intérieur à $(-1, 1)$ ;
$$
\sum_{n=1}^{\infty} \frac{n}{2^n}
= \frac{\dfrac{1}{2}}{\left( 1 - \dfrac{1}{2} \right)^{\! 2}}
= 2 .
$$
:::

:::osservazione{#limiti-con-taylor titolo="Limites informatiques"}
Pour une limite de forme indéterminée comme $x \to 0$, *chaque* fonction est remplacée par son expansion Maclaurin tronquée à l’ordre requis, le reste étant écrit en notation peu-o. La série Taylor fournit les termes de chaque ordre, de sorte que l’expansion peut être poussée aussi loin que nécessaire. Par exemple, puisque $\cos x = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} + o(x^4)$,
$$
\lim_{x \to 0} \frac{\cos x - 1 + \dfrac{x^2}{2}}{x^4}
= \lim_{x \to 0} \frac{\dfrac{x^4}{24} + o(x^4)}{x^4}
= \frac{1}{24} .
$$
Les deux premiers termes annulent avec ceux du numérateur, donc l’ordre requis de l’expansion est le **quatrième**, le même que celui du dénominateur.
:::
