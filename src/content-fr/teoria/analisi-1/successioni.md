---
titolo: "Suites de nombres réels"
sommario: "Définition et calcul de la limite d’une suite, comparaison des ordres de grandeur et étude des suites extraites à l’aide du théorème de Bolzano-Weierstrass."
---

## Suites et limites

Une suite est une liste ordonnée et infinie de nombres réels. La limite décrit la valeur que les termes approchent à mesure que l’indice augmente.

:::definizione{#successione titolo="Suite"}
Une **suite** de nombres réels est une fonction $a : \mathbb{N} \to \mathbb{R}$. La valeur de $n$ est écrite $a_n$ et est appelée **terme** de l’index $n$ ; la suite est indiquée par $(a_n)$. Une suite peut également être définie uniquement pour $n \geq n_0$, comme $a_n = \dfrac{1}{n}$ pour $n \geq 1$.

- $a_n = \dfrac{1}{n}$ a des termes $1, \dfrac{1}{2}, \dfrac{1}{3}, \dots$
- $a_n = (-1)^n$ a des termes $1, -1, 1, -1, \dots$ pour $n \geq 0$.
- $a_n = n^2$ a des termes $0, 1, 4, 9, \dots$

Un bien détient **à partir d’un certain rang** s’il existe $N \in \mathbb{N}$ de telle sorte *que* le bien détient pour chaque $n > N$. Par exemple $n^2 > 100$ tient à partir d’un certain rang, car la propriété est vraie pour chaque $n > 10$. La limite dépend seulement de ce qui se passe à partir d’un certain rang : changer un nombre fini de termes ne le change pas.
:::

:::definizione{#limite-finito titolo="Limite finie"}
Nous écrivons $\displaystyle\lim_{n \to +\infty} a_n = L$, avec $L \in \mathbb{R}$, si pour chaque $\varepsilon > 0$, il existe $N \in \mathbb{N}$ de telle sorte que
$$
|a_n - L| < \varepsilon \qquad \text{pour tout } n > N .
$$
Le nombre $\varepsilon$ est la distance maximale autorisée de $L$, tandis que $N$ est l’indice au-delà duquel *tous* les termes respectent cette distance. Autrement dit, quelle que soit la bande $(L - \varepsilon, L + \varepsilon)$ choisie, tous les termes de la suite y appartiennent à partir d’un certain rang. En général, $N$ dépend de $\varepsilon$ : une bande plus étroite correspond à un indice plus grand $N$.

::grafico{punti="1,0.0000,pieno;2,1.5000,pieno;3,0.6667,pieno;4,1.2500,pieno;5,0.8000,pieno;6,1.1667,pieno;7,0.8571,pieno;8,1.1250,pieno;9,0.8889,pieno;10,1.1000,pieno;11,0.9091,pieno;12,1.0833,pieno;13,0.9231,pieno;14,1.0714,pieno;15,0.9333,pieno;16,1.0625,pieno" asintoti="y=1.2;y=0.8" xmin=-1 xmax=17 ymin=-0.3 ymax=1.8 nomi="n,a" titolo="$a_n = 1 + \dfrac{(-1)^n}{n}$ a une limite $1$ : avec $\varepsilon = 0.2$ les termes se trouvent entre les droites $y = 0.8$ et $y = 1.2$ pour chaque $n > 5$"}

:::

:::esempio{titolo="Vérification d’une limite avec la définition"}
Nous vérifions que $\displaystyle\lim_{n \to +\infty} \frac{2n + 1}{n} = 2$. Ayant fixé $\varepsilon > 0$, nous avons
$$
\left| \frac{2n + 1}{n} - 2 \right| = \frac{1}{n} < \varepsilon
\quad\Longleftrightarrow\quad n > \frac{1}{\varepsilon} .
$$
Par conséquent, l’inégalité détient pour chaque $n > N$, en choisissant comme $N$ un nombre naturel supérieur ou égal à $\dfrac{1}{\varepsilon}$. Avec $\varepsilon = \dfrac{1}{100}$, $N = 100$ suffit.
:::

:::definizione{#limite-infinito titolo="Limite pour l’infini"}
Nous écrivons $\displaystyle\lim_{n \to +\infty} a_n = +\infty$ si pour chaque $M > 0$ il existe $N \in \mathbb{N}$ de telle sorte que $a_n > M$ pour chaque $n > N$. Nous écrivons $\displaystyle\lim_{n \to +\infty} a_n = -\infty$ si pour chaque $M > 0$ il existe $N$ de telle sorte que $a_n < -M$ pour chaque $n > N$. Le nombre $M$ est un seuil arbitraire : les termes le dépassent à partir d’un certain rang, mais il a été choisi.

Pour $a_n = n^2$ et $M > 0$, nous avons $n^2 > M$ pour chaque $n > \sqrt{M}$, donc $n^2 \to +\infty$.
:::

:::definizione{#carattere titolo="Suites convergentes, divergentes et indéterminées"}
Une suite est **convergente** si elle a une limite finie, **divergente** si elle a une limite $+\infty$ ou $-\infty$, **indéterminée** (ou irrégulière) si elle n’a pas de limite. Une suite convergente vers $0$ s’appelle **infinitésimal**. La détermination du **comportement** d’une suite signifie indiquer dans quels cas elle se situe.

- $a_n = \dfrac{1}{n}$ est convergent, avec la limite $0$.
- $a_n = n^2$ diverge vers $+\infty$.
- $a_n = (-1)^n$ n’a pas de limite, car les termes d’indice pair valent $1$ et ceux d’indice impair valent $-1$. Aucune bande de largeur strictement inférieure à $2$ ne peut donc contenir tous les termes à partir d’un certain rang.
:::

## Unicité de la limite et suites bornées<span id="unicité-de-la-limite-et-des-suites-bornées"></span>

Les deux théorèmes de cette section sont les premières conséquences de la définition. Le second fournit une condition *nécessaire* à la convergence.

::::teorema{#unicita-del-limite titolo="Unicité de la limite"}
Si une suite a une limite, la limite est **unique**. C’est pourquoi nous écrivons $\lim a_n = L$ avec le signe égal.

:::dimostrazione
L’argument est par contradiction, en choisissant deux bandes disjointes autour des deux limites. Soit $L_1 \neq L_2$ deux limites finies de $(a_n)$ et $\varepsilon = \dfrac{|L_1 - L_2|}{2} > 0$. Il existe $N_1$ et $N_2$ de telle sorte que $|a_n - L_1| < \varepsilon$ pour $n > N_1$ et $|a_n - L_2| < \varepsilon$ pour $n > N_2$. Pour $n > \max\{N_1, N_2\}$ les deux inégalités tiennent, donc par l’inégalité triangle
$$
|L_1 - L_2| \leq |L_1 - a_n| + |a_n - L_2| < 2\varepsilon = |L_1 - L_2| ,
$$
qui est **une contradiction**. Si l’une des deux limites est infinie, l’argument est le même : les termes ne peuvent pas être à partir d’un certain rang plus grands que $M$ et, en même temps, à partir d’un certain rang contenus dans une bande bornée.
:::
::::

:::definizione{#successione-limitata titolo="Suite bornée"}
$(a_n)$ est **majorée** s’il existe $M \in \mathbb{R}$ avec $a_n \leq M$ pour chaque $n$, **minorée** s’il existe $m$ avec $a_n \geq m$ pour chaque $n$. Elle est **bornée** lorsqu’elle est à la fois majorée et minorée, c’est-à-dire lorsqu’il existe $K > 0$ tel que $|a_n| \leq K$ pour tout $n$.

- $a_n = (-1)^n$ est limité, avec $|a_n| \leq 1$.
- $a_n = n^2$ est minorée par $0$ et n’est *pas* majorée.
- $a_n = \dfrac{n}{n + 1}$ est limité, car $0 \leq a_n < 1$.
:::

::::teorema{#convergente-limitata titolo="Toute suite convergente est bornée"}
Si $(a_n)$ est convergent, alors il est limité. Par conséquent, une suite *non* **bornée** ne peut pas converger : $a_n = n^2$ et $a_n = (-1)^n n$ ne sont pas convergents.

:::dimostrazione
Au-delà d’un certain indice, les termes sont dans une bande autour de la limite ; les termes précédents sont finiement nombreux. Soit $a_n \to L$. Avec $\varepsilon = 1$ il existe $N$ de telle sorte que $|a_n - L| < 1$ pour chaque $n > N$, donc pour ces indices
$$
|a_n| \leq |a_n - L| + |L| < 1 + |L| .
$$
Les termes $a_1, \dots, a_N$ sont finiement nombreux, d’où le nombre
$$
K = \max\{ |a_1|, \dots, |a_N|, 1 + |L| \}
$$
existe et satisfait $|a_n| \leq K$ pour **chaque** $n$.
:::
::::

:::attenzione
L’inverse du théorème est faux : une suite limitée peut n’avoir aucune limite. La suite $a_n = (-1)^n$ est limitée et indéterminée. La gravité est une condition *nécessaire* à la convergence, pas *suffisante*.
:::

## Opérations sur les limites et formes indéterminées<span id="opérations-avec-limites-et-formulaires-pour-une-durée-indéterminée"></span>

La définition de $\varepsilon$ et $N$ est peu pratique pour le calcul. Les théorèmes qui suivent réduisent la limite d’une expression aux limites des suites qui la composent.

:::teorema{#algebra-dei-limiti titolo="Limites de sommes, de produits et de quotients"}
Si $a_n \to a$ et $b_n \to b$, avec $a, b \in \mathbb{R}$, alors
$$
a_n + b_n \to a + b, \qquad a_n\, b_n \to a\, b, \qquad \frac{a_n}{b_n} \to \frac{a}{b} \quad (b \neq 0) .
$$
De plus, $|a_n| \to |a|$ et, si $a_n \geq 0$, $\sqrt{a_n} \to \sqrt{a}$. Les preuves proviennent de la définition et de l’inégalité du triangle et sont omises. Les règles s’étendent aux limites infinies, avec $a \in \mathbb{R}$ :
$$
\begin{gathered}
a + (+\infty) = +\infty, \qquad (+\infty) + (+\infty) = +\infty, \qquad \frac{a}{\pm\infty} = 0, \\[6pt]
a \cdot (+\infty) = +\infty \ \text{ si } a > 0, \qquad a \cdot (+\infty) = -\infty \ \text{ si } a < 0 .
\end{gathered}
$$
Si $a_n \to 0$ et $a_n > 0$ finissent par être, alors $\dfrac{1}{a_n} \to +\infty$.
:::

:::definizione{#forme-indeterminate titolo="Formes non déterminées"}
Les règles précédentes n’attribuent pas de valeur aux combinaisons
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{\infty}{\infty}, \qquad \frac{0}{0}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0} .
$$
Dans une **forme indéterminée**, la limite dépend des suites impliquées et est calculée après transformation de l’expression. Par exemple, les rapports $a_n = n$ et $b_n = n^2$ divergent, et les rapports $\dfrac{a_n}{b_n}$, $\dfrac{b_n}{a_n}$, $\dfrac{2a_n}{a_n}$ tendent respectivement à $0$, à $+\infty$ et à $2$.
:::

:::esempio{titolo="Rapport des polynômes en n"}
$$
\lim_{n \to +\infty} \frac{3n^2 - n}{2n^2 + 5}
= \lim_{n \to +\infty} \frac{n^2 \left( 3 - \dfrac{1}{n} \right)}{n^2 \left( 2 + \dfrac{5}{n^2} \right)}
= \frac{3 - 0}{2 + 0} = \frac{3}{2}
$$
Le rapport est dans la forme $\dfrac{\infty}{\infty}$. La **Puissance la plus élevée** est calculé à partir du numérateur et du dénominateur ; les termes $\dfrac{1}{n}$ et $\dfrac{5}{n^2}$ sont infinitésimaux, donc la limite est le rapport des coefficients de tête.
:::

:::esempio{titolo="Différence d’infinis avec une racine carrée"}
$$
\begin{aligned}
\sqrt{n^2 + n} - n
&= \frac{\left( \sqrt{n^2 + n} - n \right)\left( \sqrt{n^2 + n} + n \right)}{\sqrt{n^2 + n} + n} \\[6pt]
&= \frac{n}{\sqrt{n^2 + n} + n}
= \frac{1}{\sqrt{1 + \dfrac{1}{n}} + 1} \to \frac{1}{2}
\end{aligned}
$$
La différence est dans la forme $+\infty - \infty$. Multiplier et diviser par la somme $\sqrt{n^2 + n} + n$, le numérateur devient $(n^2 + n) - n^2 = n$ ; puis le numérateur et le dénominateur sont divisés par $n$.
:::

## Théorèmes de comparaison

Ces théorèmes tirent des informations sur une suite en la comparant avec d’autres dont la limite est connue. Ils sont nécessaires lorsque l’expression de $a_n$ ne se prête pas au calcul direct.

::::teorema{#permanenza-del-segno titolo="Théorème de conservation du signe"}
Si $a_n \to L$ avec $L > 0$ ou $L = +\infty$, alors $a_n > 0$ **à partir d’un certain rang**. De même, si $L < 0$ ou $L = -\infty$, alors $a_n < 0$ finit par.

:::dimostrazione
Une bande autour de $L$ qui ne contient pas $0$ est choisie. Pour $L$ fini et positif, la définition est appliquée avec $\varepsilon = \dfrac{L}{2} > 0$ : il existe $N$ de sorte que $|a_n - L| < \dfrac{L}{2}$ pour chaque $n > N$, donc
$$
a_n > L - \frac{L}{2} = \frac{L}{2} > 0 \qquad \text{pour tout } n > N .
$$
Pour $L = +\infty$, la définition est appliquée avec $M = 1$.
:::
::::

:::osservazione
Il découle du théorème que, si $a_n \geq 0$ à partir d’un certain rang et $a_n \to L$, alors $L \geq 0$ : si $L < 0$, les termes seraient à partir d’un certain rang négatifs. L’application de ce fait à $b_n - a_n$ montre que $a_n \leq b_n$, $a_n \to a$ et $b_n \to b$ impliquent $a \leq b$. L’inégalité stricte n’est *pas* préservée dans la limite : $\dfrac{1}{n} > 0$ pour chaque $n$ et la limite est $0$.
:::

::::teorema{#teorema-dei-carabinieri titolo="Théorème des gendarmes"}
Soit $(a_n)$, $(b_n)$, $(c_n)$ soit trois suites de telle sorte que
$$
\begin{cases}
a_n \leq b_n \leq c_n \quad \text{à partir d’un certain rang} \\[4pt]
a_n \to L \ \text{ et } \ c_n \to L, \quad L \in \mathbb{R}
\end{cases}
$$
Puis $b_n \to L$. Le théorème calcule la limite de $b_n$ sans utiliser son expression : deux suites avec la *même* limite qui l’enferment sont suffisantes.

:::dimostrazione
Les deux suites extérieures se trouvent à partir d’un certain rang dans la bande $(L - \varepsilon, L + \varepsilon)$, donc celle entre elles. Ayant fixé $\varepsilon > 0$, il existe $N_1$ et $N_2$ de telle sorte que $a_n > L - \varepsilon$ pour $n > N_1$ et $c_n < L + \varepsilon$ pour $n > N_2$ ; que $N_3$ soit un indice au-delà duquel $a_n \leq b_n \leq c_n$ détient. Pour $n > \max\{N_1, N_2, N_3\}$, nous avons
$$
L - \varepsilon < a_n \leq b_n \leq c_n < L + \varepsilon ,
$$
c’est-à-dire, $|b_n - L| < \varepsilon$.
:::
::::

:::teorema{#confronto-divergenti titolo="Comparaison pour les suites divergentes"}
Si $a_n \leq b_n$ finit par et $a_n \to +\infty$, alors $b_n \to +\infty$. Si $a_n \leq b_n$ finit par et $b_n \to -\infty$, alors $a_n \to -\infty$. Avec des limites infinies, l’inégalité *une* suffit : avoir fixé $M > 0$, à partir de $a_n > M$ finit par suivre que $b_n \geq a_n > M$.

Par exemple $n + \sin n \geq n - 1$ pour chaque $n$ et $n - 1 \to +\infty$, donc $n + \sin n \to +\infty$.
:::

::::teorema{#limitata-per-infinitesima titolo="Produit d’une suite bornée et d’une suite infinitésimale"}
Si $(a_n)$ est limité et $b_n \to 0$, alors $a_n\, b_n \to 0$. Le théorème s’applique même lorsque $(a_n)$ n’a pas de limite, et donc le théorème sur la limite d’un produit ne peut pas être utilisé.

:::dimostrazione
Le facteur borné est limité par une constante, qui n’empêche pas le produit de devenir petit. Soit $K > 0$ tel que $|a_n| \leq K$ pour chaque $n$. Ayant fixé $\varepsilon > 0$, puisque $b_n \to 0$ il existe $N$ de telle sorte que $|b_n| < \dfrac{\varepsilon}{K}$ pour chaque $n > N$. Par conséquent, pour $n > N$
$$
|a_n\, b_n| = |a_n| \cdot |b_n| < K \cdot \frac{\varepsilon}{K} = \varepsilon .
$$
:::
::::

:::esempio
$$
\lim_{n \to +\infty} \frac{\sin n}{n} = 0
$$
La suite $\sin n$ est bornée, car $|\sin n| \leq 1$ et $\dfrac{1}{n} \to 0$. Par le théorème le produit $\sin n \cdot \dfrac{1}{n}$ est **infinitésimal**, même si $\sin n$ n’a pas de limite.

::grafico{f="1/x+0*sqrt(x-1);-1/x+0*sqrt(x-1)" punti="1,0.8415,pieno;2,0.4546,pieno;3,0.0470,pieno;4,-0.1892,pieno;5,-0.1918,pieno;6,-0.0466,pieno;7,0.0939,pieno;8,0.1237,pieno;9,0.0458,pieno;10,-0.0544,pieno;11,-0.0909,pieno;12,-0.0447,pieno;13,0.0323,pieno;14,0.0708,pieno;15,0.0434,pieno;16,-0.0180,pieno;17,-0.0566,pieno;18,-0.0417,pieno;19,0.0079,pieno;20,0.0456,pieno" xmin=-1 xmax=21 ymin=-1.1 ymax=1.1 nomi="n,a" legenda="a = \dfrac{1}{n};a = -\dfrac{1}{n}" titolo="Les termes $\dfrac{\sin n}{n}$ se situent entre $-\dfrac{1}{n}$ et $\dfrac{1}{n}$, qui ont tous deux tendance à $0$"}

:::

## Suites monotones<span id="suites-monotone"></span>

Pour une suite arbitraire, l’existence de la limite n’est pas garantie. Pour les suites monotone, c’est toujours le cas, et cela permet de prouver qu’une limite existe même lorsqu’elle ne peut pas être calculée.

:::definizione{#successione-monotona titolo="Suite monotone"}
$(a_n)$ est **croissante** si $a_n \leq a_{n+1}$ pour chaque $n$, **strictement croissante** si $a_n < a_{n+1}$ pour chaque $n$. Elle est **décroissante** si $a_n \geq a_{n+1}$ pour tout $n$, et strictement décroissante si l’inégalité est stricte. Une suite croissante ou décroissante est appelée **monotone**. La monotonicité est vérifiée en étudiant le signe de $a_{n+1} - a_n$ ou, si les termes sont positifs, en comparant le rapport $\dfrac{a_{n+1}}{a_n}$ avec $1$.

Pour $a_n = \dfrac{n}{n + 1}$, nous avons
$$
a_{n+1} - a_n = \frac{n + 1}{n + 2} - \frac{n}{n + 1} = \frac{1}{(n + 1)(n + 2)} > 0 ,
$$
la suite est donc strictement croissante.
:::

::::teorema{#successioni-monotone titolo="Théorème de convergence des suites monotones"}
Chaque suite monotone **a une limite**. Plus précisément, si la suite $(a_n)$ est croissante,
$$
\lim_{n \to +\infty} a_n = \sup \{ a_n : n \in \mathbb{N} \} ,
$$
ainsi, $(a_n)$ converge si elle est majorée et diverge vers $+\infty$ dans le cas contraire. Si la suite $(a_n)$ est décroissante, sa limite est la borne inférieure de l’ensemble de ses termes. En particulier, une suite monotone et limitée est **convergente**.

:::dimostrazione
Les termes s’approchent de leur borne supérieure et, par monotonie, ne s’en éloignent plus jamais. Soit $(a_n)$ une suite croissante et majorée. Posons $L = \sup \{ a_n \}$. Cette borne existe et est finie par la propriété de **exhaustivité** de $\mathbb{R}$. Ayant fixé $\varepsilon > 0$, le nombre $L - \varepsilon$ n’est pas une borne supérieure, il existe donc un indice $N$ avec $a_N > L - \varepsilon$. Pour la monotonicité $n > N$, $a_n \geq a_N$ et $L$ sont une liaison supérieure, donc
$$
L - \varepsilon < a_N \leq a_n \leq L < L + \varepsilon ,
$$
c’est-à-dire, $|a_n - L| < \varepsilon$. Si $(a_n)$ n’est pas majoré, pour $M > 0$ fixé il existe $N$ tel que $a_N > M$. Ainsi, $a_n \geq a_N > M$ pour tout $n > N$ et $a_n \to +\infty$. Le cas décroissant est obtenu en appliquant le résultat à $(-a_n)$.
:::
::::

:::richiamo{titolo="Caractérisation de la borne supérieure"}
$L = \sup A$ si et seulement si $L$ est une borne supérieure de $A$ et pour chaque $\varepsilon > 0$ il existe $x \in A$ avec $x > L - \varepsilon$.
:::

:::esempio{titolo="Suite définie par récurrence"}
Soit $a_1 = 1$ et $a_{n+1} = \sqrt{2 + a_n}$. En induction on vérifie que $0 < a_n < 2$ : la propriété est vraie pour $a_1$ et, si $a_n < 2$, alors $a_{n+1} = \sqrt{2 + a_n} < \sqrt{4} = 2$. La suite est croissante, car
$$
a_{n+1} > a_n \iff 2 + a_n > a_n^2 \iff (a_n - 2)(a_n + 1) < 0 ,
$$
et la dernière inégalité tient pour $0 < a_n < 2$. Par le **théorème de convergence des suites monotones** la limite $L$ existe et est finie. Passer à la limite dans la relation $a_{n+1}^2 = 2 + a_n$ donne $L^2 = 2 + L$, c’est-à-dire $L = 2$ ou $L = -1$ ; puisque $a_n > 0$, la limite est $L = 2$.
:::

## Le nombre e<span id="le-numéro-e"></span>

Le théorème de la suite monotone permet de définir le nombre $e$ comme la limite d’une suite dont la valeur limite n’est pas connue à l’avance.

::::teorema{#numero-e titolo="Le numéro e"}
La suite
$$
a_n = \left( 1 + \frac{1}{n} \right)^{n}, \qquad n \geq 1,
$$
est strictement croissante et bornée, avec $2 \leq a_n < 4$. Elle est donc **convergente**. Sa limite est indiquée par $e$ et est appelée **Numéro de Napier** (ou numéro d’Euler) :
$$
e = \lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} .
$$
Le nombre $e$ est irrationnel et égal à $2.71828\ldots$ C’est la base des logarithmes naturels et de la fonction exponentielle $e^x$.

::grafico{punti="1,2.0000,pieno;2,2.2500,pieno;3,2.3704,pieno;4,2.4414,pieno;5,2.4883,pieno;6,2.5216,pieno;7,2.5465,pieno;8,2.5658,pieno;9,2.5812,pieno;10,2.5937,pieno;11,2.6042,pieno;12,2.6130,pieno;13,2.6206,pieno;14,2.6272,pieno" asintoti="y=2.7183" xmin=-1 xmax=15 ymin=-0.3 ymax=3.3 nomi="n,a" titolo="Les termes $\left(1 + \dfrac{1}{n}\right)^{n}$ augmentent et restent en dessous de la droite $y = e$"}

:::dimostrazione
Deux mandats consécutifs sont comparés à **L’inégalité de Bernoulli**. Pour $n \geq 2$
$$
\begin{aligned}
\frac{a_n}{a_{n-1}}
&= \left( \frac{n + 1}{n} \right)^{n} \left( \frac{n - 1}{n} \right)^{n-1}
= \left( \frac{n^2 - 1}{n^2} \right)^{n} \cdot \frac{n}{n - 1} \\[6pt]
&= \left( 1 - \frac{1}{n^2} \right)^{n} \cdot \frac{n}{n - 1}
\geq \left( 1 - \frac{1}{n} \right) \cdot \frac{n}{n - 1} = 1 .
\end{aligned}
$$
L’inégalité de Bernoulli avec $x = -\dfrac{1}{n^2}$ est stricte pour $n \geq 2$. On a donc $a_n > a_{n-1}$ et la suite est strictement croissante. En particulier, $a_n \geq a_1 = 2$. Pour la limite, nous considérons $b_n = \left( 1 + \dfrac{1}{n} \right)^{n+1}$, qui satisfait $a_n < b_n$. Pour $n \geq 2$
$$
\begin{aligned}
\frac{b_{n-1}}{b_n}
&= \left( \frac{n}{n - 1} \right)^{n} \left( \frac{n}{n + 1} \right)^{n+1}
= \left( 1 + \frac{1}{n^2 - 1} \right)^{n} \cdot \frac{n}{n + 1} \\[6pt]
&\geq \left( 1 + \frac{n}{n^2 - 1} \right) \cdot \frac{n}{n + 1}
> \left( 1 + \frac{1}{n} \right) \cdot \frac{n}{n + 1} = 1 ,
\end{aligned}
$$
parce que $\dfrac{n}{n^2 - 1} > \dfrac{1}{n}$. La suite $(b_n)$ est donc décroissante et $a_n < b_n \leq b_1 = 4$. La suite $(a_n)$ est croissante et majorée. Elle converge donc d’après le **théorème de convergence des suites monotones**.
:::
::::

:::richiamo{titolo="L’inégalité de Bernoulli"}
Pour chaque $x \geq -1$ et chaque $n \in \mathbb{N}$ nous avons $(1 + x)^n \geq 1 + nx$ ; pour $n \geq 2$ et $x \neq 0$, l’inégalité est stricte.
:::

:::teorema{#limiti-con-e titolo="Limites qui réduisent au nombre e"}
Si $a_n \to +\infty$ ou $a_n \to -\infty$, alors
$$
\lim_{n \to +\infty} \left( 1 + \frac{1}{a_n} \right)^{a_n} = e .
$$
Par conséquent, pour chaque $x \in \mathbb{R}$,
$$
\lim_{n \to +\infty} \left( 1 + \frac{x}{n} \right)^{n} = e^{x} .
$$
La preuve de la première limite est omise. La seconde, pour $x \neq 0$, suit de la première avec $a_n = \dfrac{n}{x}$, en écrivant $\left( 1 + \dfrac{x}{n} \right)^{n} = \left[ \left( 1 + \dfrac{1}{a_n} \right)^{a_n} \right]^{x}$. Ces limites résolvent la forme $1^{\infty}$ indéterminée.
:::

:::esempio
$$
\lim_{n \to +\infty} \left( \frac{n + 3}{n} \right)^{2n}
= \lim_{n \to +\infty} \left[ \left( 1 + \frac{3}{n} \right)^{n} \right]^{2}
= \left( e^{3} \right)^{2} = e^{6}
$$
La base tend vers $1$ et l’exposant à $+\infty$, donc nous avons la forme $1^{\infty}$. La base est écrite comme $1 + \dfrac{3}{n}$ et l’exposant $n$ est isolé, de façon à reconnaître la limite $\left( 1 + \dfrac{x}{n} \right)^{n} \to e^{x}$ avec $x = 3$.
:::

## Limites usuelles

Les limites de cette section se retrouvent dans les calculs et sont utilisées comme résultats établis. Avec les limites du nombre $e$, elles forment les limites standard des suites.

::::teorema{#successione-geometrica titolo="Suite géométrique"}
Pour $q \in \mathbb{R}$, la suite $q^n$ se comporte comme suit :
$$
\lim_{n \to +\infty} q^{n} =
\begin{cases}
+\infty & \text{si } q > 1 \\
1 & \text{si } q = 1 \\
0 & \text{si } -1 < q < 1
\end{cases}
$$
alors que pour $q \leq -1$, la limite **n’existe pas**. Le nombre $q$ est appelé la **raison**. Cette limite est la base de la série géométrique, traitée dans le chapitre sur la série.

:::dimostrazione
L’affaire $q > 1$ découle de l’inégalité de Bernoulli et les autres la réduisent. Si $q > 1$ nous écrivons $q = 1 + h$ avec $h > 0$, donc $q^n = (1 + h)^n \geq 1 + nh$. Comme $1 + nh \to +\infty$, par **comparaison** $q^n \to +\infty$. Si $0 < |q| < 1$, alors $\dfrac{1}{|q|} > 1$ et $\dfrac{1}{|q|^n} \to +\infty$, donc $|q^n| = |q|^n \to 0$ et donc $q^n \to 0$ ; pour $q = 0$, la suite est identiquement zéro. Si $q = -1$ les termes sont alternativement $1$ et $-1$. Si $q < -1$ les termes de l’indice pair tendent vers $+\infty$ et ceux de l’indice impair à $-\infty$, la limite n’existe donc pas.
:::
::::

::::teorema{#radice-n-esima titolo="racines n-ièmes"}
$$
\lim_{n \to +\infty} \sqrt[n]{a} = 1 \quad (a > 0), \qquad \lim_{n \to +\infty} \sqrt[n]{n} = 1 .
$$
Ces limites résolvent la forme $\infty^{0}$ et sont nécessaires chaque fois qu’un exposant $\dfrac{1}{n}$ est appliqué à une constante ou à une puissance de $n$ : par exemple $\sqrt[n]{3n^2} = \sqrt[n]{3} \cdot \left( \sqrt[n]{n} \right)^{2} \to 1$.

:::dimostrazione
Dans les deux cas, la racine est écrite sous la forme de $1 + h_n$ et on prouve que $h_n \to 0$. Soit $a > 1$ et $\sqrt[n]{a} = 1 + h_n$, avec $h_n > 0$. Par l’inégalité de Bernoulli $a = (1 + h_n)^n \geq 1 + n h_n$, donc
$$
0 < h_n \leq \frac{a - 1}{n} ,
$$
et par le **théorème des gendarmes** $h_n \to 0$. Si $0 < a < 1$ le résultat est appliqué à $\dfrac{1}{a} > 1$, puisque $\sqrt[n]{a} = \dfrac{1}{\sqrt[n]{\frac{1}{a}}}$ ; pour $a = 1$, la suite est constante. Pour la deuxième limite, laissez $\sqrt[n]{n} = 1 + h_n$ avec $h_n > 0$ et $n \geq 2$. Dans l’expansion binomiale, tous les termes sont positifs, donc
$$
n = (1 + h_n)^n \geq \binom{n}{2} h_n^2 = \frac{n(n - 1)}{2}\, h_n^2 ,
\qquad\text{d’où}\qquad
0 < h_n \leq \sqrt{\frac{2}{n - 1}} .
$$
Par le théorème de compression $h_n \to 0$.
:::
::::

## Critère du quotient et comparaison des ordres de croissance

Lorsque $a_n$ contient des facteurs ou des puissances avec l’exposant $n$, le rapport de deux termes consécutifs a une expression simple. L’essai suivant dérive la limite de $a_n$ de la limite de ce rapport.

::::teorema{#criterio-del-rapporto titolo="Critère de d’Alembert"}
Soit $(a_n)$ une suite à termes positifs et suppose que la limite suivante existe :
$$
\ell = \lim_{n \to +\infty} \frac{a_{n+1}}{a_n} , \qquad \ell \in [0, +\infty] .
$$
- Si $\ell < 1$, alors $a_n \to 0$.
- Si $\ell > 1$ ou $\ell = +\infty$, alors $a_n \to +\infty$.

Pour $\ell = 1$, le test ne donne aucune information.

:::dimostrazione
Pour $\ell < 1$, la suite est majorée à partir d’un certain rang par une suite géométrique de raison inférieure à $1$. Nous choisissons $q$ avec $\ell < q < 1$. Puisque le rapport tend vers $\ell$, il existe $N$ de telle sorte que $\dfrac{a_{n+1}}{a_n} < q$ pour chaque $n \geq N$, c’est-à-dire $a_{n+1} < q\, a_n$. Appliquer l’inégalité $n - N$ fois donne
$$
0 < a_n \leq a_N\, q^{\,n - N} \qquad \text{pour tout } n \geq N .
$$
La droite tend vers $0$, parce que $0 < q < 1$, donc $a_n \to 0$ par le **théorème des gendarmes**. Si $\ell > 1$ ou $\ell = +\infty$, la suite $b_n = \dfrac{1}{a_n}$ a un rapport $\dfrac{b_{n+1}}{b_n} = \dfrac{a_n}{a_{n+1}}$, qui tend à une limite inférieure à $1$ ; donc $b_n \to 0$ avec $b_n > 0$, et donc $a_n \to +\infty$.
:::
::::

:::attenzione
Avec $\ell = 1$ chaque cas se produit. Les suites $a_n = \dfrac{1}{n}$, $a_n = n$ et $a_n = \dfrac{n + 1}{n}$ ont toutes un rapport $\dfrac{a_{n+1}}{a_n} \to 1$, et elles ont respectivement tendance à $0$, à $+\infty$ et à $1$.
:::

:::teorema{#gerarchia-degli-infiniti titolo="Infinités d’ordre croissant"}
Pour les $\alpha > 0$ et $a > 1$, les limites suivantes sont maintenues :
$$
\lim_{n \to +\infty} \frac{\ln n}{n^{\alpha}} = 0, \qquad
\lim_{n \to +\infty} \frac{n^{\alpha}}{a^{n}} = 0, \qquad
\lim_{n \to +\infty} \frac{a^{n}}{n!} = 0, \qquad
\lim_{n \to +\infty} \frac{n!}{n^{n}} = 0 .
$$
Les suites $\ln n$, $n^{\alpha}$, $a^{n}$, $n!$ et $n^{n}$ divergent toutes vers $+\infty$. Elles sont classées par ordre de **rapidité croissante de divergence**. Le rapport de chacune à l’une quelconque des suivantes tend vers $0$. Les trois dernières limites découlent du **critère de d’Alembert** :
$$
\frac{(n + 1)^{\alpha}}{a^{n+1}} \cdot \frac{a^{n}}{n^{\alpha}} = \frac{1}{a} \left( 1 + \frac{1}{n} \right)^{\alpha} \to \frac{1}{a} < 1,
\qquad
\frac{a^{n+1}}{(n + 1)!} \cdot \frac{n!}{a^{n}} = \frac{a}{n + 1} \to 0 ,
$$
$$
\frac{(n + 1)!}{(n + 1)^{n+1}} \cdot \frac{n^{n}}{n!} = \left( \frac{n}{n + 1} \right)^{n} = \frac{1}{\left( 1 + \dfrac{1}{n} \right)^{n}} \to \frac{1}{e} < 1 .
$$
La première limite découle de la limite correspondante pour les fonctions, traitée dans le chapitre sur les limites.
:::

:::esempio
$$
\lim_{n \to +\infty} \frac{2^{n} + n^{5}}{n! + 3^{n}}
= \lim_{n \to +\infty} \frac{2^{n} \left( 1 + \dfrac{n^{5}}{2^{n}} \right)}{n! \left( 1 + \dfrac{3^{n}}{n!} \right)}
= \lim_{n \to +\infty} \frac{2^{n}}{n!} \cdot \frac{1 + 0}{1 + 0} = 0
$$
Dans le numérateur et dans le dénominateur, l’infini de l’ordre le plus élevé est calculé selon l’**hiérarchie** : $2^n$ dans le numérateur, $n!$ dans le dénominateur. Les rapports $\dfrac{n^5}{2^n}$ et $\dfrac{3^n}{n!}$ sont infinitésimaux, et le rapport $\dfrac{2^n}{n!}$ tend vers $0$.
:::

## Suites extraites et théorème de Bolzano-Weierstrass

Dans une suite, d’autres suites sont obtenues en choisissant seulement quelques-uns des termes. Leur comportement donne des informations sur la suite originale, même si celle-ci n’a pas de limite.

:::definizione{#successione-estratta titolo="Suite extraite"}
Soient $(a_n)$ une suite et $n_1 < n_2 < n_3 < \dots$ une suite strictement croissante d’indices. La suite $(a_{n_k})$, avec $k = 1, 2, 3, \dots$, est appelée **suite extraite** de $(a_n)$. Il est obtenu de $(a_n)$ en supprimant certains termes et en conservant l’ordre des autres. Puisque les indices forment une suite strictement croissante, $n_k \geq k$ pour tout $k$.

- Avec $n_k = 2k$ nous obtenons la subséquence des termes de l’indice pair, $(a_{2k})$.
- Avec $n_k = 2k + 1$ nous obtenons la subséquence des termes de l’indice impair, $(a_{2k+1})$.
:::

::::teorema{#limite-delle-estratte titolo="Limite des suites extraites"}
Si $a_n \to L$, avec $L \in \mathbb{R}$ ou $L = \pm\infty$, alors **chaque** sous-suite de $(a_n)$ tend vers $L$. Le théorème est utilisé principalement pour prouver qu’une limite n’existe *pas* : il suffit de trouver deux sous-suites avec des limites différentes.

:::dimostrazione
Les indices de la suite subséquemment dépassent n’importe quel seuil, ses termes satisfont donc à la même inégalité que la suite. Soit $L$ fini et laissez $\varepsilon > 0$. Il existe $N$ de telle sorte que $|a_n - L| < \varepsilon$ pour chaque $n > N$. Pour $k > N$, nous avons $n_k \geq k > N$, donc $|a_{n_k} - L| < \varepsilon$. Avec $L = \pm\infty$, l’argument est le même.
:::
::::

:::esempio{titolo="Deux sous-suites avec des limites différentes"}
Soit $a_n = (-1)^n \left( 1 + \dfrac{1}{n} \right)$. La suite de l’indice pair est $a_{2k} = 1 + \dfrac{1}{2k} \to 1$, celle de l’indice impair est $a_{2k+1} = -\left( 1 + \dfrac{1}{2k + 1} \right) \to -1$. Si la suite avait une limite $L$, les deux sous-suites auraient tendance à $L$ ; puisque les deux limites sont différentes, la limite de $(a_n)$ **n’existe pas**.

::grafico{punti="1,-2.0000,pieno;2,1.5000,pieno;3,-1.3333,pieno;4,1.2500,pieno;5,-1.2000,pieno;6,1.1667,pieno;7,-1.1429,pieno;8,1.1250,pieno;9,-1.1111,pieno;10,1.1000,pieno;11,-1.0909,pieno;12,1.0833,pieno;13,-1.0769,pieno;14,1.0714,pieno" asintoti="y=1;y=-1" xmin=-1 xmax=15 ymin=-2.3 ymax=2.3 nomi="n,a" titolo="Les termes d’indice pair tendent vers $1$ et ceux d’indice impair vers $-1$"}

:::

::::teorema{#bolzano-weierstrass titolo="Théorème de Bolzano-Weierstrass"}
Chaque suite **bornée** a une sous-suite **convergente**. Le théorème garantit une limite pour une suite ultérieure même lorsque la suite est indéterminée : $(-1)^n$ n’a pas de limite, et la suite ultérieure d’indices pairs converge vers $1$. La preuve du théorème de valeur extrême, dans le chapitre sur les limites et la continuité, est basée sur elle.

:::dimostrazione
Un intervalle contenant la suite est régulièrement coupé de moitié, chaque fois en conservant une moitié dans laquelle les termes tombent infiniment. Soit $\alpha \leq a_n \leq \beta$ pour chaque $n$ et laisser $I_0 = [\alpha, \beta]$. $I_0$ est divisé en deux moitiés par son point médian. Au moins l’un des deux contient $a_n$ pour infiniment de nombreux indices $n$, sinon les indices seraient finiement nombreux ; que $I_1 = [\alpha_1, \beta_1]$ soit la moitié avec cette propriété. La répétition de la procédure donne des intervalles $I_k = [\alpha_k, \beta_k]$, chacun contenu dans le précédent, de sorte que
$$
\begin{cases}
I_k \text{ contient } a_n \text{ pour un nombre infini d’indices } n \\[4pt]
\beta_k - \alpha_k = \dfrac{\beta - \alpha}{2^k}
\end{cases}
$$
La suite $(\alpha_k)$ est croissante et bornée et la suite $(\beta_k)$ est décroissante et bornée. D’après le **théorème de convergence des suites monotones**, elles convergent toutes les deux. Comme $\beta_k - \alpha_k \to 0$, ils ont la même limite $L$. La suite est maintenant construite : nous choisissons $n_1$ avec $a_{n_1} \in I_1$, puis $n_2 > n_1$ avec $a_{n_2} \in I_2$, et ainsi de suite ; le choix est toujours possible car chaque $I_k$ contient des termes avec infiniment d’indices. Nous obtenons
$$
\alpha_k \leq a_{n_k} \leq \beta_k \qquad \text{pour tout } k ,
$$
et par le **théorème des gendarmes** $a_{n_k} \to L$.
:::
::::

:::attenzione
Sans l’hypothèse de l’borné, la conclusion peut échouer : la suite $a_n = n$ n’a pas de sous-suites convergentes, car chaque subséquence de celle-ci diverge à $+\infty$.
:::

## Limites des suites et limites des fonctions

Le théorème suivant relie la limite d’une fonction aux limites des suites construites à partir de ses valeurs. Il permet de transférer les limites standard des fonctions à des suites, et de prouver que la limite d’une fonction n’existe pas.

::::teorema{#teorema-ponte titolo="Relation entre les limites des fonctions et les limites des suites"}
Soit $f : A \to \mathbb{R}$, soit $x_0$ un point d’accumulation de $A$ (éventuellement $x_0 = \pm\infty$) et soit $L \in \mathbb{R}$ ou $L = \pm\infty$. Alors
$$
\lim_{x \to x_0} f(x) = L
$$
Si et seulement si, pour **chaque** suite $(x_n)$ de points de $A$ différents de $x_0$ avec $x_n \to x_0$, nous avons $f(x_n) \to L$. Le résultat est connu sous le nom de **caractérisation séquentielle des limites** (ou caractérisation séquentielle de la limite).

:::dimostrazione
Nous considérons le cas de $x_0$ et $L$ fini ; les autres sont analogues. Soient $f(x) \to L$ et $(x_n)$ une suite de points de $A$ différents de $x_0$ avec $x_n \to x_0$. Ayant fixé $\varepsilon > 0$, il existe $\delta > 0$ de telle sorte que $|f(x) - L| < \varepsilon$ pour chaque $x \in A$ avec $0 < |x - x_0| < \delta$. Comme $x_n \to x_0$ et $x_n \neq x_0$, il existe $N$ de telle sorte que $0 < |x_n - x_0| < \delta$ pour $n > N$, donc $|f(x_n) - L| < \varepsilon$ pour $n > N$. Supposons, par contradiction, que $f(x)$ n’ait pas tendance à $L$. Ensuite, il existe $\varepsilon > 0$ de sorte que, pour chaque $n \geq 1$, choisir $\delta = \dfrac{1}{n}$ on trouve un point $x_n \in A$
$$
0 < |x_n - x_0| < \frac{1}{n} \qquad \text{et} \qquad |f(x_n) - L| \geq \varepsilon .
$$
La suite $(x_n)$ tend vers $x_0$ avec $x_n \neq x_0$, alors que $f(x_n)$ ne tend pas à $L$ : cela contredit l’hypothèse.
:::
::::

:::teorema{#limiti-notevoli-successioni titolo="Limites standard transférées aux suites"}
Soit $(\varepsilon_n)$ une suite infinitésimale avec $\varepsilon_n \neq 0$. À partir des limites standard des fonctions, par la **caractérisation séquentielle des limites**, il s’ensuit que
$$
\begin{gathered}
\frac{\sin \varepsilon_n}{\varepsilon_n} \to 1, \qquad
\frac{1 - \cos \varepsilon_n}{\varepsilon_n^{2}} \to \frac{1}{2}, \qquad
\frac{e^{\varepsilon_n} - 1}{\varepsilon_n} \to 1, \\[8pt]
\frac{\ln(1 + \varepsilon_n)}{\varepsilon_n} \to 1, \qquad
\frac{(1 + \varepsilon_n)^{\alpha} - 1}{\varepsilon_n} \to \alpha \quad (\alpha \in \mathbb{R}) .
\end{gathered}
$$
Les limites standard des fonctions sont traitées dans le chapitre sur les limites. Avec $\varepsilon_n = \dfrac{1}{n}$ la première donne
$$
\lim_{n \to +\infty} n \sin \frac{1}{n} = \lim_{n \to +\infty} \frac{\sin \dfrac{1}{n}}{\dfrac{1}{n}} = 1 .
$$
:::

:::esempio{titolo="Une limite d’une fonction qui n’existe pas"}
La limite $\displaystyle\lim_{x \to +\infty} \sin x$ n’existe pas. Les suites $x_n = n\pi$ et $y_n = \dfrac{\pi}{2} + 2n\pi$ tendent toutes les deux à $+\infty$, et
$$
\sin(x_n) = 0 \to 0, \qquad \sin(y_n) = 1 \to 1 .
$$
Si la limite existait et égalait $L$, par la **caractérisation séquentielle des limites** les deux suites de valeurs tendraient à $L$ ; puisque les deux limites sont différentes, la limite **n’existe pas**.
:::
