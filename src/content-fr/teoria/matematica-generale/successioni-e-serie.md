---
titolo: "Suites, progressions et séries"
sommario: "Les suites décrivent des grandeurs qui varient à intervalles réguliers. Ce chapitre traite des termes et des sommes des suites arithmétiques et géométriques, des limites de suites et des conditions pour qu’une somme infinie ait une valeur finie."
---

## Suites

:::definizione{#successione titolo="Suite"}
Une **suite** de nombres réels est une fonction $a : \mathbb{N} \to \mathbb{R}$ qui associe à chaque entier naturel $n$ le nombre $a_n$, appelé **terme** d’indice $n$. On la note $(a_n)$ ou $a_1, a_2, a_3, \dots$. Selon le problème, l’indice initial peut être $0$ ou $1$. Il existe deux manières de définir une suite.

- Par son **terme général**, une formule qui donne $a_n$ en fonction de $n$, par exemple $a_n = \dfrac{2n + 1}{n + 3}$. Ses premiers termes sont $\dfrac{3}{4}$, $1$, $\dfrac{7}{6}$ et $\dfrac{9}{7}$.
- **récursivement**, en donnant le premier terme et une règle pour obtenir chaque terme du précédent. Par exemple, $a_1 = 2$ et $a_{n+1} = 3\,a_n - 1$ donnent les premiers termes $2$, $5$, $14$ et $41$.

Une récurrence donne chaque terme en termes du précédent. Une formule pour le terme général donne directement un terme, sans calculer tous les termes précédents.
:::

:::definizione{#successione-monotona titolo="Suites monotones et suites bornées"}
Une suite est **augmentation stricte** si $a_{n+1} > a_n$ pour chaque $n$ et **strictement décroissante** si $a_{n+1} < a_n$ pour chaque $n$. Les inégalités non-strictes correspondantes définissent les suites non décroissantes et non croissantes. Les quatre sont **monotone**. La monotonicité découle du signe de $a_{n+1} - a_n$ ou, pour des termes positifs, de la comparaison du rapport $\dfrac{a_{n+1}}{a_n}$ avec $1$. Une suite est limitée si un nombre $M$ est tel que $|a_n| \leq M$ pour chaque $n$. Pour $a_n = \dfrac{2n + 1}{n + 3}$,
$$
a_{n+1} - a_n = \frac{2n + 3}{n + 4} - \frac{2n + 1}{n + 3} = \frac{5}{(n + 3)(n + 4)} > 0 ,
$$
Donc la suite augmente. Aussi, $0 < a_n < 2$ pour chaque $n$ parce que $2n + 1 < 2n + 6$. La suite est donc limitée.
:::

## Suites arithmétiques

:::definizione{#progressione-aritmetica titolo="Suite arithmétique"}
Dans une **progression arithmétique**, chaque terme est obtenu en ajoutant le même nombre $d$, appelé **différence fréquente**, au terme précédent. Ainsi, $a_{n+1} = a_n + d$. À partir de $a_1$, on ajoute $d$ une fois pour atteindre $a_2$, deux fois pour atteindre $a_3$, et $n - 1$ fois pour atteindre $a_n$. Cela donne
$$
a_n = a_1 + (n - 1)\,d .
$$
La progression augmente si $d > 0$ et diminue si $d < 0$. Plotté en fonction de $n$, ses termes se trouvent sur une droite avec la pente $d$. Par exemple, avec $a_1 = 3$ et $d = 4$, les termes sont $3$, $7$, $11$, $15$, $\dots$ et le terme général est $a_n = 3 + 4\,(n - 1) = 4n - 1$.

::grafico{f="4*x-1" punti="1,3,pieno;2,7,pieno;3,11,pieno;4,15,pieno;5,19,pieno;6,23,pieno" xmin=-1 xmax=7 ymin=-3 ymax=27 nomi="n,aₙ" titolo="Les termes de la progression arithmétique $a_n = 4n - 1$ se trouvent sur la droite $y = 4x - 1$, dont la pente égale la différence commune $d = 4$"}

:::

::::teorema{#somma-aritmetica titolo="Somme des termes d’une suite arithmétique"}
La somme des premiers termes $n$ d’une progression arithmétique est
$$
S_n = a_1 + a_2 + \dots + a_n = \frac{n\,(a_1 + a_n)}{2} ,
$$
c’est-à-dire le nombre de termes multiplié par la moyenne des premier et dernier termes. Par exemple, les premiers nombres naturels $100$ forment une progression arithmétique avec la différence commune $1$, avec $a_1 = 1$ et $a_{100} = 100$, donc
$$
S_{100} = 1 + 2 + \dots + 100 = \frac{100\,(1 + 100)}{2} = 5050 .
$$

:::dimostrazione
Pour trouver la somme, ajoutez la progression écrite en avant à la même progression écrite en ordre inverse. Les deux rangées sont
$$
\begin{aligned}
S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n , \\[4pt]
S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 .
\end{aligned}
$$
Dans chaque colonne, la somme est la même. D’une colonne à l’autre, le terme supérieur augmente de $d$ et le terme inférieur diminue de $d$, de sorte que chaque colonne est de $a_1 + a_n$. Comme il y a des colonnes $n$, ajouter les deux lignes donne $2 S_n = n\,(a_1 + a_n)$. La division par $2$ donne la formule indiquée.
:::
::::

## Suites géométriques

:::definizione{#progressione-geometrica titolo="Suite géométrique"}
Dans une **progression géométrique**, chaque terme est obtenu en multipliant le terme précédent par le même nombre $q \neq 0$, appelé **rapport fréquent**. Ainsi, $a_{n+1} = q\,a_n$. À partir de $a_1$, une multiplie par $q$ une fois pour atteindre $a_2$ et $n - 1$ fois pour atteindre $a_n$. Cela donne
$$
a_n = a_1\,q^{\,n - 1} .
$$
Le rapport de deux termes consécutifs est toujours $q$ ; pour $a_1 > 0$, la progression augmente si $q > 1$ et diminue si $0 < q < 1$, alors que pour $q < 0$, les termes changent de signe à chaque étape. Par exemple, avec $a_1 = 1$ et $q = 2$, on obtient $1$, $2$, $4$, $8$ et ainsi de suite, alors qu’avec $a_1 = 16$ et $q = \dfrac{1}{2}$, on obtient $16$, $8$, $4$, $2$ et ainsi de suite. Les valeurs successives d’un placement gagnant intérêt composé au taux $i$ forment une progression géométrique avec le rapport commun $1 + i$, comme le montre le chapitre sur la capitalisation, les rentes et l’amortissement.

::grafico{punti="1,1,pieno;2,2,pieno;3,4,pieno;4,8,pieno;5,16,pieno;6,32,pieno" xmin=-1 xmax=7 ymin=-4 ymax=36 nomi="n,aₙ" titolo="Avec $a_1 = 1$ et $q = 2 > 1$ chaque terme est le double du précédent et les termes successifs croissent de plus en plus en grandes quantités"}

::grafico{punti="1,16,pieno;2,8,pieno;3,4,pieno;4,2,pieno;5,1,pieno;6,0.5,pieno" xmin=-1 xmax=7 ymin=-2 ymax=18 nomi="n,aₙ" titolo="Avec $a_1 = 16$ et $q = \dfrac{1}{2}$ chaque terme est la moitié du précédent et la progression diminue vers $0$"}

:::

::::teorema{#somma-geometrica titolo="Somme des termes d’une suite géométrique"}
Si $q \neq 1$, la somme des premiers termes $n$ d’une progression géométrique est
$$
S_n = a_1 + a_1 q + \dots + a_1 q^{\,n-1} = a_1\,\frac{1 - q^{\,n}}{1 - q} .
$$
Si $q = 1$ tous les termes sont égaux à $a_1$ et $S_n = n\,a_1$. Par exemple, la somme des dix premiers puissances de $2$ est la somme des termes $10$ avec $a_1 = 1$ et $q = 2$, donc
$$
1 + 2 + 4 + \dots + 2^{9} = \frac{1 - 2^{10}}{1 - 2} = 1023 .
$$

:::dimostrazione
L’idée est de multiplier la somme par $q$ et de soustraire, de sorte que presque tous les termes annulent. On a
$$
\begin{aligned}
S_n &= a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{\,n-1} , \\[4pt]
q\,S_n &= a_1 q + a_1 q^2 + \dots + a_1 q^{\,n-1} + a_1 q^{\,n} .
\end{aligned}
$$
Dans la différence $S_n - q\,S_n$ il ne reste que le premier terme de la première ligne et le dernier terme de la deuxième ligne, donc $(1 - q)\,S_n = a_1\,(1 - q^{\,n})$. Comme $q \neq 1$, diviser par $1 - q$ donne la formule indiquée.
:::
::::

## Limite d’une suite

:::definizione{#limite-successione titolo="Limite d’une suite"}
La suite $(a_n)$ **converge** vers le nombre $L$, écrit $\displaystyle\lim_{n \to +\infty} a_n = L$, si pour chaque $\varepsilon > 0$ il existe un indice $N$ tel que
$$
n > N \implies |a_n - L| < \varepsilon .
$$
En d’autres termes, pour toute tolérance $\varepsilon$, même si elle est faible, tous les termes de certains indices vers l’avant sont à une distance de $L$ inférieure à $\varepsilon$. La suite **diverge** à $+\infty$ si, pour chaque $M$, il y a un $N$ tel que $a_n > M$ chaque fois que $n > N$. Ainsi, les termes dépassent à partir d’un certain rang tout seuil. La divergence avec $-\infty$ est définie de façon analogue. Ici, une suite avec ni limite finie ni limite infinie s’appelle **oscillatoire**. Un exemple est $(-1)^n$, qui prend alternativement les valeurs $-1$ et $1$. Pour $a_n = \dfrac{1}{n}$ et $L = 0$, l’inégalité $\dfrac{1}{n} < \varepsilon$ est valable pour $n > \dfrac{1}{\varepsilon}$. Ainsi, $N \geq \dfrac{1}{\varepsilon}$ suffit, et $\dfrac{1}{n} \to 0$.

::grafico{punti="1,0.75,pieno;2,1,pieno;3,1.1667,pieno;4,1.2857,pieno;5,1.375,pieno;6,1.4444,pieno;7,1.5,pieno;8,1.5455,pieno;9,1.5833,pieno;10,1.6154,pieno;11,1.6429,pieno;12,1.6667,pieno;13,1.6875,pieno;14,1.7059,pieno;15,1.7222,pieno;16,1.7368,pieno;17,1.75,pieno;18,1.7619,pieno;19,1.7727,pieno" asintoti="y=2" xmin=-3 xmax=21 ymin=-0.2 ymax=2.2 nomi="n,aₙ" titolo="Les termes de l’augmentation de $a_n = \dfrac{2n + 1}{n + 3}$ et de l’approche $2$ sans l’atteindre"}

:::

:::teorema{#regole-limiti-successioni titolo="Règles de calcul des limites"}
Si $a_n \to A$ et $b_n \to B$, avec des nombres réels $A$ et $B$, alors
$$
a_n + b_n \to A + B,
\qquad
a_n\,b_n \to A\,B,
\qquad
\frac{a_n}{b_n} \to \frac{A}{B} \quad (B \neq 0) .
$$
Les mêmes règles s’appliquent aux limites infinies tant que l’expression résultante n’est pas l’une des formes indéterminées $+\infty - \infty$, $0 \cdot \infty$, $\dfrac{\infty}{\infty}$ ou $\dfrac{0}{0}$. Ces formes doivent être résolus individuellement. Le chapitre sur les limites et la continuité donne les preuves et explique les formes indéterminées. Pour un quotient de polynômes en $n$, il faut calculer la puissance la plus élevée de l’indice à partir du numérateur et du dénominateur, comme dans
$$
\frac{2n + 1}{n + 3} = \frac{n\left(2 + \dfrac{1}{n}\right)}{n\left(1 + \dfrac{3}{n}\right)} = \frac{2 + \dfrac{1}{n}}{1 + \dfrac{3}{n}} \to \frac{2}{1} = 2 ,
$$
puisque $\dfrac{1}{n}$ et $\dfrac{3}{n}$ ont tendance à $0$.
:::

:::teorema{#successioni-monotone titolo="Théorème de convergence des suites monotones"}
Une suite monotone a toujours une limite, qui peut être finie ou infinie. Une suite croissante converge si elle est limitée et diverge à $+\infty$ si elle n’est pas limitée. Une suite décroissante converge si elle est limitée et diverge à $-\infty$ si elle n’est pas limitée. Le théorème découle de l’exhaustivité des nombres réels, discutés dans le chapitre sur les ensembles dans l’analyse mathématique 1. Il établit l’existence même lorsque nous ne savons pas calculer la limite directement. Par exemple, $a_n = \dfrac{2n + 1}{n + 3}$ est en augmentation et limité, donc il converge, et les lois limites donnent $2$ comme sa limite.
:::

::::teorema{#limite-potenza titolo="Limite d’une suite géométrique"}
Pour la suite $q^{\,n}$ nous avons
$$
\lim_{n \to +\infty} q^{\,n} =
\begin{cases}
+\infty & \text{si } q > 1 , \\[4pt]
1 & \text{si } q = 1 , \\[4pt]
0 & \text{si } -1 < q < 1 ,
\end{cases}
$$
et pour $q \leq -1$, la suite est oscillatoire parce que ses termes alternent dans le signe et que leurs valeurs absolues ne s’approchent pas de $0$. La valeur de $q$ détermine donc la limite d’une progression géométrique $a_1 q^{\,n-1}$. Par exemple, $\left( \dfrac{3}{2} \right)^{n} \to +\infty$, alors que $\left( \dfrac{2}{3} \right)^{n} \to 0$.

::grafico{punti="1,-1,pieno;2,1,pieno;3,-1,pieno;4,1,pieno;5,-1,pieno;6,1,pieno;7,-1,pieno;8,1,pieno;9,-1,pieno;10,1,pieno" xmin=-2 xmax=12 ymin=-2 ymax=2 nomi="n,aₙ" titolo="Pour $q = -1$, la suite $(-1)^n$ prend alternativement les valeurs $-1$ et $1$, donc elle n’a pas de limite"}

:::dimostrazione
Pour $q > 1$, nous écrivons $q = 1 + h$ avec $h > 0$. Par l’inégalité de Bernoulli, $(1 + h)^n \geq 1 + n h$ pour chaque $n$, comme suit en élargissant la puissance et en conservant les deux premiers termes. La droite dépasse n’importe quel seuil à mesure que $n$ grandit, donc $q^{\,n}$ diverge aussi à $+\infty$. Pour $0 < |q| < 1$, le nombre $\dfrac{1}{|q|}$ est supérieur à $1$, donc $\left( \dfrac{1}{|q|} \right)^{n} \to +\infty$ et son $|q|^{\,n}$ réciproque tend vers $0$ ; l’égalité $|q^{\,n}| = |q|^{\,n}$ donne alors $q^{\,n} \to 0$. Pour $q = 0$ et $q = 1$, la suite est constante.
:::
::::

## Séries numériques

:::definizione{#serie titolo="Séries numériques"}
Vu une suite $(a_k)$, la **série** $\displaystyle\sum_{k=1}^{\infty} a_k$ est la limite, s’il existe, de la suite de **sommes partielles**
$$
S_n = a_1 + a_2 + \dots + a_n = \sum_{k=1}^{n} a_k .
$$
La série **converge** avec **somme** $S$ si $S_n \to S$ et $S$ est réelle. Il **diverge** si $S_n \to +\infty$ ou $S_n \to -\infty$ et est **oscillatoire** si $(S_n)$ n’a ni limite finie ni limite infinie. Une somme infinie de termes positifs peut être finie. Par exemple, la série $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dots$ a des sommes partielles $S_n = 1 - \dfrac{1}{2^n}$. Ces derniers tendent vers $1$, de sorte que la série converge avec la somme $1$.

::grafico{punti="1,0.5,pieno;2,0.75,pieno;3,0.875,pieno;4,0.9375,pieno;5,0.96875,pieno;6,0.984375,pieno;7,0.9921875,pieno;8,0.99609375,pieno;9,0.998046875,pieno;10,0.9990234375,pieno" asintoti="y=1" xmin=-2 xmax=12 ymin=-0.1 ymax=1.2 nomi="n,Sₙ" titolo="Les sommes partielles de la série $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dots$ sont $1 - \dfrac{1}{2^n}$ et approche $1$"}

:::

::::teorema{#condizione-necessaria titolo="Condition nécessaire de convergence"}
Si la série $\displaystyle\sum_{k=1}^{\infty} a_k$ converge, alors $a_k \to 0$.

Cette condition est utilisée principalement pour exclure la convergence. Une série dont le terme général n’a pas tendance à $0$ ne peut pas converger. Pour la série $\displaystyle\sum_{k=1}^{\infty} \frac{k}{k + 1}$, le terme général tend vers $1$, de sorte que la série ne converge pas. Comme tous les termes sont positifs, les sommes partielles augmentent et les séries diverge à $+\infty$.

:::dimostrazione
Chaque terme est la différence de deux sommes partielles consécutives, $a_n = S_n - S_{n-1}$. Si la série converge vers $S$, les deux suites de sommes partielles approchent $S$, puisque $S_{n-1}$ est la même suite déplacée par un seul indice. Il s’ensuit que $a_n \to S - S = 0$.
:::
::::

:::attenzione
La condition $a_k \to 0$ est *nécessaire* pour la convergence, mais c’est *pas suffisant*. Le terme général de la série harmonique $\displaystyle\sum_{k=1}^{\infty} \frac{1}{k}$ approche $0$, mais la série diverge à $+\infty$. Grouper les termes en blocs qui se terminent par des puissances de $2$ donne
$$
1 + \frac{1}{2} + \left( \frac{1}{3} + \frac{1}{4} \right) + \left( \frac{1}{5} + \dots + \frac{1}{8} \right) + \dots
\;\geq\;
1 + \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + \dots ,
$$
parce que le bloc se terminant à $\dfrac{1}{2^{m}}$ contient des termes $2^{m-1}$, chacun au moins $\dfrac{1}{2^{m}}$, donc sa somme est au moins $2^{m-1} \cdot \dfrac{1}{2^{m}} = \dfrac{1}{2}$ ; par exemple $\dfrac{1}{3} + \dfrac{1}{4} \geq \dfrac{2}{4}$. Les sommes partielles dépassent donc n’importe quel seuil, même si elles croissent très lentement.

::grafico{punti="1,1.0000,pieno;2,1.5000,pieno;3,1.8333,pieno;4,2.0833,pieno;5,2.2833,pieno;6,2.4500,pieno;7,2.5929,pieno;8,2.7179,pieno;9,2.8290,pieno;10,2.9290,pieno;11,3.0199,pieno;12,3.1032,pieno;13,3.1801,pieno;14,3.2516,pieno;15,3.3182,pieno;16,3.3807,pieno;17,3.4396,pieno;18,3.4951,pieno;19,3.5477,pieno;20,3.5977,pieno;21,3.6454,pieno;22,3.6908,pieno;23,3.7343,pieno;24,3.7760,pieno;25,3.8160,pieno;26,3.8544,pieno;27,3.8915,pieno;28,3.9272,pieno;29,3.9617,pieno;30,3.9950,pieno" xmin=-4 xmax=32 ymin=-0.5 ymax=4.5 nomi="n,Sₙ" titolo="Les sommes partielles de la série harmonique grandissent lentement, par exemple $S_{30} \approx 3{,}99$, mais n’ont pas de limite finie"}

:::

## Série géométrique

::::teorema{#serie-geometrica titolo="Série géométrique"}
La série géométrique avec premier terme $a \neq 0$ et rapport commun $q$,
$$
\sum_{k=0}^{\infty} a\,q^{\,k} = a + a q + a q^2 + \dots ,
$$
Convergence si et seulement si $-1 < q < 1$, et dans ce cas il a somme
$$
\sum_{k=0}^{\infty} a\,q^{\,k} = \frac{a}{1 - q} .
$$
Pour $q \geq 1$, il diverge (à $+\infty$ si $a > 0$, à $-\infty$ si $a < 0$), et pour $q \leq -1$, il n’a ni limite finie ni limite infinie. La décimale $0{,}\overline{3} = \dfrac{3}{10} + \dfrac{3}{100} + \dots$ est la série avec $a = \dfrac{3}{10}$ et $q = \dfrac{1}{10}$, donc elle est égale à $\dfrac{3}{10} \cdot \dfrac{1}{1 - \frac{1}{10}} = \dfrac{3}{10} \cdot \dfrac{10}{9} = \dfrac{1}{3}$.

:::dimostrazione
Pour $q \neq 1$, la somme des premiers termes $n$ est la somme d’une progression géométrique, $S_n = a\,\dfrac{1 - q^{\,n}}{1 - q}$. Pour $-1 < q < 1$, nous avons $q^{\,n} \to 0$ par la limite de la suite géométrique, donc $S_n \to \dfrac{a}{1 - q}$. Pour $q > 1$, nous avons $q^{\,n} \to +\infty$ et $1 - q < 0$, donc $S_n$ diverge avec le signe de $a$ ; pour $q = 1$, nous avons $S_n = n\,a$, qui diverge de la même manière. Pour $q \leq -1$, la suite $q^{\,n}$ n’a ni limite finie ni limite infinie, et la même valeur est pour $S_n$.
:::
::::

:::esempio{titolo="Valeur d’une rente perpétuelle"}
Une rente perpétuelle verse $500$ euros à la fin de chaque année sans limite de durée. Au taux d’intérêt annuel de $5\%$, le paiement dû en $k$ ans vaut aujourd’hui $500 \cdot 1{,}05^{-k}$, puisque l’investissement de ce montant maintenant à $5\%$ composé d’intérêts donne $500$ euros en $k$ ans. La valeur actuelle de la perpétuité est la somme de ces valeurs actuelles, une série géométrique avec premier terme $a = \dfrac{500}{1{,}05}$ et rapport commun $q = \dfrac{1}{1{,}05} < 1$.
$$
\sum_{k=1}^{\infty} \frac{500}{1{,}05^{k}} = \frac{\dfrac{500}{1{,}05}}{1 - \dfrac{1}{1{,}05}} = \frac{500}{1{,}05 - 1} = \frac{500}{0{,}05} = 10\,000 \text{ euros} .
$$
En général, la valeur actuelle d’une perpétuité avec un versement périodique de $R$ au taux d’intérêt $i$ est de $\dfrac{R}{i}$. Le chapitre sur la capitalisation, les rentes et l’amortissement couvre les rentes.
:::

## Le nombre e

:::teorema{#numero-e titolo="Le nombre e"}
La suite $a_n = \left( 1 + \dfrac{1}{n} \right)^{n}$ est en augmentation et limitée, donc elle converge. Sa limite est indiquée par $e$.
$$
e = \lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} \approx 2{,}71828 .
$$
Les premières valeurs sont $a_1 = 2$, $a_2 = 2{,}25$, $a_{10} \approx 2{,}5937$, $a_{100} \approx 2{,}7048$ et $a_{1000} \approx 2{,}7169$. L’expansion de la puissance par le théorème binôme prouve que la suite est en augmentation et limitée. Ces faits sont supposés ici. Le nombre $e$ apparaît lorsqu’on augmente la fréquence de capitalisation. Avec un taux annuel nominal de $12\%$ composé mensuellement, le taux mensuel est de $1\%$ et un $1000$ d’euro initial augmente à $1000 \cdot 1{,}01^{12} \approx 1126{,}83$ euros en un an. Si l’année est divisée en périodes de capitalisation $n$, le solde est de $1000 \left( 1 + \dfrac{0{,}12}{n} \right)^{n}$. Avec l’augmentation de $n$, le solde tend vers $1000\,e^{0{,}12} \approx 1127{,}50$ euros. Il s’agit d’une capitalisation continue, dont il est question à nouveau dans le chapitre sur la capitalisation, les rentes et l’amortissement.

::grafico{punti="1,2.0000,pieno;2,2.2500,pieno;3,2.3704,pieno;4,2.4414,pieno;5,2.4883,pieno;6,2.5216,pieno;7,2.5465,pieno;8,2.5658,pieno;9,2.5812,pieno;10,2.5937,pieno;11,2.6042,pieno;12,2.6130,pieno;13,2.6206,pieno;14,2.6272,pieno;15,2.6329,pieno;16,2.6379,pieno;17,2.6424,pieno;18,2.6464,pieno;19,2.6500,pieno;20,2.6533,pieno" asintoti="y=2.71828" xmin=-3 xmax=22 ymin=-0.3 ymax=3.2 nomi="n,aₙ" titolo="Les termes de $\left( 1 + \dfrac{1}{n} \right)^{n}$ augmentent à partir de $2$ et approchent $e \approx 2{,}718$"}

:::
