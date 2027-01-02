---
titolo: "Exponentielles et logarithmes"
sommario: "Étudier les puissances d’exposant réel, la fonction exponentielle, les logarithmes et leurs propriétés. Résoudre des équations et des inéquations exponentielles ou logarithmiques, puis calculer des intérêts composés et des temps de doublement."
---

## Puissances à exposants réels

:::definizione{#potenza-esponente-reale titolo="Puissance d’exposant réel"}
Pour une base $a > 0$, la puissance avec un exposant rationnel est définie par $a^{\frac{m}{n}} = \sqrt[n]{a^m}$, comme indiqué dans le chapitre sur les nombres, les pourcentages, les puissances et les racines. Pour un exposant irrationnel comme $\sqrt{2} = 1{,}41421\dots$, considérez les puissances avec les exposants décimal $1{,}4$, $1{,}41$ et $1{,}414$, qui approchent $\sqrt{2}$.
$$
2^{1{,}4} \approx 2{,}639, \qquad 2^{1{,}41} \approx 2{,}657, \qquad 2^{1{,}414} \approx 2{,}665.
$$
Le symbole $\approx$ signifie « approximativement égal à ». Les résultats sont présentés en un nombre défini, indiqué par $2^{\sqrt{2}}$, environ $2{,}665$. Cela définit la **puissance** $a^x$ pour chaque base $a > 0$ et chaque véritable exposant $x$. Sa valeur est toujours positive.

La base doit être positive parce que certains puissances d’une base négative n’ont aucune valeur réelle. Par exemple, $(-4)^{\frac{1}{2}}$ serait égal à $\sqrt{-4}$, ce qui n’est pas un nombre réel.
:::

:::teorema{#proprieta-potenze-reali titolo="Propriétés des puissances d’exposant réel"}
Pour les bases $a > 0$ et $b > 0$ et les exposants réels $x$ et $y$, les mêmes règles sont valables que pour les exposants entiers.
$$
\begin{aligned}
a^x \cdot a^y &= a^{x+y}, & \frac{a^x}{a^y} &= a^{x-y},\\[6pt]
\left(a^x\right)^y &= a^{x \cdot y}, & (a \cdot b)^x &= a^x \cdot b^x.
\end{aligned}
$$
Nous avons également $a^0 = 1$ et $a^{-x} = \dfrac{1}{a^x}$. Ces règles restent valables car chaque représentant réel peut être approché par des représentants rationnels pour lesquels les règles détiennent déjà.

Ces règles nous permettent de réécrire différents puissances en utilisant la même base. Comme $4 = 2^2$, nous obtenons $4^{1{,}5} = \left(2^2\right)^{1{,}5} = 2^{3} = 8$. De même, $9^x = \left(3^2\right)^x = 3^{2x}$ et $2^{x+3} = 2^x \cdot 2^3 = 8 \cdot 2^x$.
:::

## Fonction exponentielle

:::definizione{#funzione-esponenziale titolo="Fonction exponentielle"}
Une **fonction** attribue à chaque valeur d’une variable $x$ exactement une sortie $y$. Vu une base fixe $a > 0$ autre que $1$ (en symboles, $a \neq 1$), la **fonction exponentielle** avec la base $a$ attribue à chaque nombre réel $x$ la puissance $a^x$ et est écrite $y = a^x$. La variable se trouve dans l’exposant, alors que dans une puissance telle que $x^2$, elle se trouve dans la base. Nous excluons la base $1$ parce que $1^x = 1$ pour chaque $x$.

La table donne quelques valeurs des fonctions exponentielles avec les bases $2$ et $\dfrac{1}{2}$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| $\left(\dfrac{1}{2}\right)^x$ | $4$ | $2$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ |

Lorsque $x$ augmente de $1$, la valeur de $2^x$ double et la valeur de $\left(\dfrac{1}{2}\right)^x$ double. Une fonction exponentielle décrit une quantité multipliée par le même facteur pour chaque période, comme un investissement gagnant intérêt composé.
:::

:::teorema{#grafico-esponenziale titolo="Croissance, décroissance et représentation graphique"}
Une fonction est **croissante** si l’augmentation de $x$ provoque une augmentation de $y$. C’est **décroissante** si l’augmentation de $x$ provoque une diminution de $y$. Les propriétés suivantes sont disponibles pour $y = a^x$.

- La fonction est définie pour chaque $x$ réel et ne prend que des valeurs positives, son graphique se trouve donc au-dessus de l’axe $x$.
- Le graphique passe par $(0; 1)$ parce que $a^0 = 1$ et par $(1; a)$.
- Si $a > 1$, la fonction augmente. Si $0 < a < 1$, il est décroissante.
- Le graphique s’approche de l’axe $x$ sans le toucher, à gauche lorsque $a > 1$ et à droite lorsque $0 < a < 1$. Une droite approchée de cette façon s’appelle une **asymptote**.

Le déplacement de $x$ à $x + 1$ multiplie la valeur $a^x$ par $a$ parce que $a^{x+1} = a \cdot a^x$. Multiplier un nombre positif par $a$ l’augmente lorsque $a > 1$ et le diminue lorsque $0 < a < 1$. D’où l’augmentation de la fonction dans le premier cas et la diminution dans le second.

::grafico{f="2^x;(1/2)^x" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=9.2 punti="0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno;-1,2,pieno;-2,4,pieno;-3,8,pieno" legenda="y = 2^x;y = \left(\dfrac{1}{2}\right)^x" titolo="La courbe de croissance $y = 2^x$ et la courbe de diminution $y = \left(\dfrac{1}{2}\right)^x$ passent toutes les deux par $(0; 1)$ et se situent au-dessus de l’axe $x$"}
:::

:::teorema{#confronto-esponenti titolo="Égalité et comparaison de puissances de même base"}
Une fonction qui augmente ou diminue strictement ne prend jamais la même valeur deux fois. Ainsi, pour $a > 0$ et $a \neq 1$, deux puissances de la même base ne sont égales que lorsque leurs exposants sont égaux.
$$
a^x = a^y \quad\Longleftrightarrow\quad x = y.
$$
Le symbole $\Longleftrightarrow$ signifie « si et seulement si ». Chaque déclaration implique l’autre. La direction d’une inégalité dépend de la base.
$$
\begin{aligned}
&\text{si } a > 1 && a^x < a^y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{si } 0 < a < 1 && a^x < a^y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Pour la base $3$, nous obtenons $3^{4} < 3^{5}$, ou $81 < 243$. Pour la base $\dfrac{1}{2}$, l’ordre se inverse parce que $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$ est supérieur à $\left(\dfrac{1}{2}\right)^{5} = \dfrac{1}{32}$. Ces équivalences résolvons les équations et les inégalités exponentielles.
:::

## Logarithmes

:::definizione{#logaritmo titolo="Logarithme"}
Pour augmenter $2$ à une puissance et obtenir $8$, nous avons besoin de l’exposant $3$ parce que $2^3 = 8$. Nous appelons cet exposant le logarithme à la base $2$ de $8$. En général, pour $a > 0$, $a \neq 1$ et $b > 0$, le **logarithme** à la base $a$ de $b$ est l’exposant auquel nous devons augmenter $a$ pour obtenir $b$. Nous le indiquons par $\log_a b$.
$$
\log_a b = c \quad\Longleftrightarrow\quad a^c = b.
$$
Le nombre $a$ est la **base** et $b$ l’**argument** du logarithme. Pour évaluer le logarithme, écrivez l’argument comme une puissance de la base et lisez l’exposant.
$$
\log_2 8 = 3, \qquad \log_{10} 1000 = 3, \qquad \log_3 \frac{1}{9} = -2, \qquad \log_4 2 = \frac{1}{2}.
$$
Les deux dernières égalités tiennent parce que $3^{-2} = \dfrac{1}{9}$ et $4^{\frac{1}{2}} = \sqrt{4} = 2$. Comme n’importe quel exposant, un logarithme peut être négatif ou fractionnel.
:::

:::definizione{#condizioni-di-esistenza-logaritmo titolo="Conditions de définition"}
Les **conditions d’existence** d’une expression indique quand elle représente un nombre réel. Pour $\log_a b$, la base doit être positive et différente de $1$, et l’argument doit être positif.
$$
\begin{cases} a > 0\\ a \neq 1\\ b > 0 \end{cases}
$$
Chaque puissance réelle d’une base positive est positive, de sorte qu’aucun exposant appliqué à $2$ ne peut produire $-4$ ou $0$. Pour cette raison, $\log_2 (-4)$ et $\log_2 0$ ne sont pas définis sur les réels.

Si l’argument contient un inconnu, la restriction devient une inégalité. L’expression $\log_3 (x - 2)$ est définie pour $x - 2 > 0$, c’est-à-dire pour $x > 2$. Dans les équations logarithmiques et les inégalités, cette condition détermine quelles solutions sont admissibles.
:::

:::teorema{#casi-particolari-logaritmo titolo="Cas particuliers"}
Pour chaque base satisfaisant $a > 0$ et $a \neq 1$, nous avons les identités
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^k = k, \qquad a^{\log_a b} = b \quad (b > 0).
$$
Les trois premiers découlent de la définition, car $a^0 = 1$, $a^1 = a$ et l’exposant nécessaire pour augmenter $a$ pour obtenir $a^k$ est $k$. Le quatrième indique que le fait de soulever $a$ à l’exposant qui produit $b$ donne $b$.
$$
\log_5 1 = 0, \qquad \log_7 7 = 1, \qquad \log_2 2^{10} = 10, \qquad 3^{\log_3 5} = 5.
$$
La troisième identité nous permet d’évaluer un logarithme en une seule étape, comme dans $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$.
:::

:::definizione{#logaritmi-decimali-e-naturali titolo="Logarithmes décimaux et népériens"}
Nous utilisons une notation plus courte pour deux bases. Le **logarithme décimal** a la base $10$ et dans ce chapitre nous l’écrivons sous la forme de $\log x$, en omettant la base. Le **logarithme népérien** a la base $e = 2{,}71828\dots$, le numéro irrationnel connu sous le nom de nombre Euler, et nous l’écrivons sous le nom de $\ln x$.
$$
\log 100 = 2, \qquad \log 0{,}001 = -3, \qquad \ln e = 1, \qquad \ln e^3 = 3.
$$
Le logarithme commun d’une puissance de $10$ est son exposant, donc il indique l’ordre de grandeur d’un nombre. Comme $e > 1$, la base $e$ possède toutes les propriétés d’une base supérieure à $1$.
:::

## Propriétés des logarithmes

:::teorema{#proprieta-logaritmi titolo="Propriétés des logarithmes"}
Pour $a > 0$, $a \neq 1$, $x > 0$ et $y > 0$, et pour chaque nombre réel $k$, les règles suivantes sont maintenues.

| Logarithme | Règle | Exemple |
|---|---|---|
| d’un produit | $\log_a (x \cdot y) = \log_a x + \log_a y$ | $\log_2 (4 \cdot 8) = 2 + 3 = 5$ |
| d’un quotient | $\log_a \dfrac{x}{y} = \log_a x - \log_a y$ | $\log_3 \dfrac{81}{3} = 4 - 1 = 3$ |
| d’une puissance | $\log_a x^k = k \cdot \log_a x$ | $\log_2 8^5 = 5 \cdot 3 = 15$ |

Ces règles découlent des lois des exposants parce que les logarithmes sont des exposants. Si $x = a^m$ et $y = a^n$, alors $x \cdot y = a^{m+n}$. L’exposant du produit est $m + n$, la somme des deux logarithmes.

Deux cas courants découlent de la règle de la puissance.
$$
\log_a \frac{1}{x} = -\log_a x, \qquad \log_a \sqrt[n]{x} = \frac{1}{n} \cdot \log_a x.
$$
La lecture de ces règles de droite à gauche nous permet de combiner plusieurs logarithmes avec la même base en un seul logarithme. Par exemple, $\log_6 4 + \log_6 9 = \log_6 36 = 2$, même si aucun terme n’est entier.
:::

:::attenzione
En général, le logarithme d’une somme diffère de la somme des logarithmes. Pour la base $2$, nous obtenons $\log_2 (4 + 4) = \log_2 8 = 3$, alors que $\log_2 4 + \log_2 4 = 2 + 2 = 4$. Il n’existe pas de règle correspondante pour le fractionnement $\log_a (x + y)$.
:::

:::teorema{#cambio-di-base titolo="Changement de base"}
Pour exprimer un logarithme à base $a$ en utilisant logarithmes à une autre base $c$, avec $c > 0$ et $c \neq 1$, utilisez la formule
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$
Pour calculer la formule, définissez $\log_a b = t$, donc $a^t = b$. En prenant des logarithmes pour baser $c$ des deux côtés et en appliquant la règle de puissance donne $t \cdot \log_c a = \log_c b$, à partir de laquelle nous obtenons $t$.

Choisir une base qui rend le numérateur et le dénominateur facile à évaluer. Puisque $32$ et $8$ sont des puissances de $2$, passer à la base $2$.
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}.
$$
Choisir $c = b$ donne $\log_a b = \dfrac{1}{\log_b a}$ parce que $\log_b b = 1$. Par conséquent, $\log_9 3 = \dfrac{1}{\log_3 9} = \dfrac{1}{2}$.
:::

:::esempio{titolo="Calculer des logarithmes à partir d’une valeur connue"}
L’approximation $\log 2 \approx 0{,}301$ nous permet de trouver d’autres logarithmes communs. Comme $5 = \dfrac{10}{2}$, la règle du quotient donne $\log 5 = \log 10 - \log 2 \approx 1 - 0{,}301 = 0{,}699$. Comme $8 = 2^3$, la règle de la puissance donne $\log 8 = 3 \cdot \log 2 \approx 0{,}903$.
:::

## Fonction logarithmique<span id="fonction-logarithme"></span>

:::definizione{#funzione-logaritmica titolo="Fonction logarithme"}
Correction d’une base $a > 0$ différente de $1$. La **fonction logarithmique** avec base $a$ map chaque numéro $x > 0$ à son logarithme, écrit $y = \log_a x$. Le tableau montre quelques valeurs pour la base $2$.

| $x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|
| $\log_2 x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

C’est la table pour la fonction $y = 2^x$ avec les lignes échangées. En effet, $y = \log_2 x$ est équivalent à $x = 2^y$. La fonction exponentielle cartographie $3$ à $8$, et la fonction logarithmique cartographie $8$ à $3$. Les fonctions sont donc **réciproques** les unes des autres. Le point $(3; 8)$ se trouve sur le graphique de $y = 2^x$ et $(8; 3)$ se trouve sur le graphique de $y = \log_2 x$. Les deux graphiques sont des reflets l’un de l’autre à travers la droite $y = x$.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=9.5 ymin=-4 ymax=9.5 punti="3,8,pieno;8,3,pieno;0,1,pieno;1,0,pieno" legenda="y = 2^x;y = x;y = \log_2 x" titolo="Les graphiques de $y = 2^x$ et $y = \log_2 x$ sont des reflets sur la droite $y = x$. Le point $(3; 8)$ sur le premier correspond à $(8; 3)$ sur le second"}
:::

:::teorema{#grafico-logaritmo titolo="Signe, variations et représentation graphique"}
La fonction $y = \log_a x$ possède les propriétés suivantes.

- La fonction est définie uniquement pour $x > 0$, donc son graphique se trouve à droite de l’axe $y$. L’axe $y$ est un asymptote du graphique.
- Le graphique passe par $(1; 0)$ parce que $\log_a 1 = 0$ et par $(a; 1)$.
- Si $a > 1$, la fonction augmente. Le logarithme est négatif pour $0 < x < 1$ et positif pour $x > 1$.
- Si $0 < a < 1$, la fonction diminue. Le logarithme est positif pour $0 < x < 1$ et négatif pour $x > 1$.

Le signe découle de la définition. Pour la base $2$, un exposant doit être positif pour produire un nombre supérieur à $1$ et négatif pour produire un nombre entre $0$ et $1$. Par exemple, $\log_2 8 = 3$ et $\log_2 \dfrac{1}{8} = -3$.

::grafico{f="log(x)/log(2);-log(x)/log(2)" xmin=-0.6 xmax=9.4 ymin=-3.8 ymax=3.8 punti="1,0,pieno;2,1,pieno;4,2,pieno;8,3,pieno;2,-1,pieno;4,-2,pieno;8,-3,pieno" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="La courbe de croissance $y = \log_2 x$ et la courbe de diminution $y = \log_{\frac{1}{2}} x$ passent toutes les deux par $(1; 0)$ et se trouvent à droite de l’axe $y$"}
:::

:::teorema{#confronto-logaritmi titolo="Égalité et comparaison de logarithmes de même base"}
Pour $x > 0$ et $y > 0$, deux logarithmes avec la même base ne sont égaux que si leurs arguments sont d’accord.
$$
\log_a x = \log_a y \quad\Longleftrightarrow\quad x = y.
$$
Comme pour les puissances, la direction d’une inégalité dépend de la base.
$$
\begin{aligned}
&\text{si } a > 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{si } 0 < a < 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Pour la base $3$ nous obtenons $\log_3 5 < \log_3 7$. Pour la base $\dfrac{1}{2}$ nous obtenons $\log_{\frac{1}{2}} 5 > \log_{\frac{1}{2}} 7$.

Cette comparaison nous permet également d’estimer un logarithme non entier. Comme $8 < 10 < 16$, ou équivalent à $2^3 < 10 < 2^4$, le nombre $\log_2 10$ se situe entre $3$ et $4$.
:::

## Équations et inéquations exponentielles

:::teorema{#equazioni-esponenziali titolo="Équations exponentielles de même base"}
Dans une **équation exponentielle**, l’inconnu apparaît dans un exposant. Lorsque les deux côtés peuvent être écrits comme des puissances de la même base admissible, l’équation est équivalente à l’équation des exposants. Dans $4^x = 8^{x-1}$ les bases $4$ et $8$ sont des puissances de $2$.
$$
\begin{aligned}
\left(2^2\right)^x &= \left(2^3\right)^{x-1}\\[6pt]
2^{2x} &= 2^{3x-3}\\[6pt]
2x &= 3x - 3\\[6pt]
x &= 3
\end{aligned}
$$
La substitution donne $4^3 = 64$ et $8^{2} = 64$. Une équation comme $3^x = -9$ n’a pas de solution car chaque puissance réelle d’une base positive est positive.
:::

:::teorema{#sostituzione-esponenziale titolo="Résoudre une équation par changement de variable"}
Si l’équation contient $a^x$ et $a^{2x} = \left(a^x\right)^2$, remplacer $a^x$ par une nouvelle variable $t$. Cela produit un quadratique dans $t$, que nous pouvons résoudre comme dans le chapitre sur les équations. Puisque $t = a^x$ représente une puissance d’une base positive, seules les valeurs correspondant à $t > 0$ sont admissibles. Dans $4^x - 2^x - 12 = 0$ set $t = 2^x$, donc $4^x = \left(2^x\right)^2 = t^2$.
$$
\begin{aligned}
t^2 - t - 12 &= 0\\[6pt]
(t - 4)(t + 3) &= 0\\[6pt]
t = 4 \quad &\text{ou} \quad t = -3
\end{aligned}
$$
Écarter $t = -3$, car $2^x$ n’est jamais strictement négatif. À partir de $2^x = 4$, nous obtenons $x = 2$, la seule solution.

Le factoring aide quand les exposants diffèrent par une constante. Dans $2^{x+1} + 2^x = 24$ écrire $2^{x+1} = 2 \cdot 2^x$ pour obtenir $2^x \cdot (2 + 1) = 24$. Il s’ensuit que $2^x = 8$ et $x = 3$.
:::

:::teorema{#equazioni-esponenziali-con-logaritmi titolo="Résoudre une équation à l’aide des logarithmes"}
Si nous ne pouvons pas facilement exprimer les deux parties comme des puissances de la même base, utilisez un logarithme pour exprimer la solution. Pour $a > 0$, $a \neq 1$ et $b > 0$, la définition donne
$$
a^x = b \quad\Longleftrightarrow\quad x = \log_a b.
$$
L’équation $2^x = 7$ a la solution $x = \log_2 7$, qui se situe entre $2$ et $3$ parce que $4 < 7 < 8$. Isoler la puissance avant de prendre le logarithme. De $3 \cdot 5^x = 60$ nous obtenons $5^x = 20$, donc $x = \log_5 20$.

La formule de changement de base exprime la solution en termes de logarithmes communs, $\log_2 7 = \dfrac{\log 7}{\log 2}$.
:::

:::teorema{#disequazioni-esponenziali titolo="Inéquations exponentielles"}
Pour résoudre un **inéquation exponentielle**, écrivez les deux côtés comme des puissances de la même base et comparez les exposants.

- Si la base est supérieure à $1$, gardez la direction de l’inégalité.
- Si la base se situe entre $0$ et $1$, inverser la direction.

Dans $2^{x-1} > 8$, la base $2$ est supérieure à $1$, donc
$$
\begin{aligned}
2^{x-1} &> 2^3\\[6pt]
x - 1 &> 3\\[6pt]
x &> 4
\end{aligned}
$$
Dans $\left(\dfrac{1}{3}\right)^x > 9$, la base est inférieure à $1$ et $9 = \left(\dfrac{1}{3}\right)^{-2}$, de sorte que
$$
\begin{aligned}
\left(\frac{1}{3}\right)^x &> \left(\frac{1}{3}\right)^{-2}\\[6pt]
x &< -2
\end{aligned}
$$
Si un côté est négatif ou zéro, nous pouvons décider directement de la réponse. L’inégalité $2^x > -1$ tient pour chaque réel $x$ et $2^x < 0$ n’a pas de solutions car $2^x$ est toujours positif.
:::

## Équations et inéquations logarithmiques

:::teorema{#equazioni-logaritmiche titolo="Équations logarithmiques"}
Dans une **équation logarithmique**, l’inconnu se produit dans l’argument d’un logarithme. Soient $A(x)$ et $B(x)$ indiquer deux expressions contenant l’inconnu. Résoudre l’équation en trois étapes.

1. Noter les restrictions de domaine. Chaque argument doit être positif.
2. Réécrire l’équation dans la forme $\log_a A(x) = k$, équivalente à $A(x) = a^k$, ou dans la forme $\log_a A(x) = \log_a B(x)$, équivalente à $A(x) = B(x)$.
3. Ne conservez que les solutions qui satisfont à toutes les restrictions de domaine.

Dans $\log_2 (x - 1) = 3$ la restriction de domaine est $x > 1$. Par la définition d’un logarithme, $x - 1 = 2^3 = 8$, donc $x = 9$, qui est admissible.

Pour l’équation $\log_2 x + \log_2 (x - 2) = 3$, les restrictions de domaine sont
$$
\begin{cases} x > 0\\ x - 2 > 0 \end{cases} \quad\Longleftrightarrow\quad x > 2.
$$
La règle du produit combine les logarithmes à gauche en un seul logarithme.
$$
\begin{aligned}
\log_2 \left[x \cdot (x - 2)\right] &= 3\\[6pt]
x^2 - 2x &= 8\\[6pt]
(x - 4)(x + 2) &= 0\\[6pt]
x = 4 \quad &\text{ou} \quad x = -2
\end{aligned}
$$
Écarter $x = -2$, qui ne vérifie pas la condition $x > 2$. Le remplacer dans l’équation donnerait $\log_2 (-2)$, qui n’est pas défini. La seule solution est $x = 4$.
:::

:::teorema{#disequazioni-logaritmiche titolo="Inéquations logarithmiques"}
Dans un **inéquation logarithmique**, les restrictions de domaine et l’inégalité entre les arguments doivent tous se maintenir ensemble. Les écrire sous forme de système. Lorsque vous comparez les arguments, gardez la direction si la base dépasse $1$ et inversez-la si la base se situe entre $0$ et $1$.

Dans $\log_3 (x - 1) < 2$ écrire $2 = \log_3 9$. Puisque la base $3$ est supérieure à $1$, nous obtenons
$$
\begin{cases} x - 1 > 0\\ x - 1 < 9 \end{cases} \quad\Longleftrightarrow\quad 1 < x < 10.
$$
Dans $\log_{\frac{1}{2}} x > -3$ écrire $-3 = \log_{\frac{1}{2}} 8$ parce que $\left(\dfrac{1}{2}\right)^{-3} = 8$. La base est inférieure à $1$, alors inversez la direction.
$$
\begin{cases} x > 0\\ x < 8 \end{cases} \quad\Longleftrightarrow\quad 0 < x < 8.
$$
:::

:::attenzione
L’omission de la restriction de domaine comprendrait des valeurs pour lesquelles le logarithme n’est pas défini. Le fait de ne résoudre que $x - 1 < 9$ donne $x < 10$, qui comprend $x = 0$. A cette valeur, l’argument de $\log_3 (x - 1)$ est $-1$, donc le logarithme n’est pas défini.
:::

## Intérêts composés, croissance et réduction de moitié

:::definizione{#capitalizzazione-composta titolo="Intérêts composés"}
Le **capital initial** $C$ est la somme investie. Le **taux d’intérêt** annuel $i$ correspond à la part du capital perçue sous forme d’intérêts au bout d’un an. Au taux de $i = 5\% = 0{,}05$, un placement de $1\,000$ euros rapporte $50$ euros en un an. Avec les **intérêts composés**, les intérêts de chaque année s’ajoutent au capital et produisent eux-mêmes des intérêts l’année suivante. Le solde est donc multiplié chaque année par $1 + i$. Au bout de $n$ ans, on obtient
$$
M = C \cdot (1 + i)^n.
$$
La somme $M$ correspond au **capital acquis**. Un placement de $1\,000$ euros au taux annuel de $5\%$ donne, après $2$ ans, le montant suivant.
$$
M = 1\,000 \cdot 1{,}05^2 = 1\,000 \cdot 1{,}1025 = 1\,102{,}50 \text{ euro}.
$$
Si les intérêts étaient calculés chaque année sur le seul capital initial, on obtiendrait $1\,000 + 2 \cdot 50 = 1\,100$ euros. La différence de $2{,}50$ euros est l’intérêt gagné la deuxième année sur les $50$ euros gagnés la première année. Cette formule est un exemple de variation en pourcentages successifs, où les facteurs sont multipliés ensemble.
:::

:::teorema{#crescita-e-decrescita-esponenziale titolo="Croissance et décroissance exponentielles"}
Une quantité commence à $Q_0$ et change du même pourcentage $r$ chaque période. Après les périodes $t$ sa valeur est
$$
Q(t) = Q_0 \cdot (1 + r)^t.
$$
Le taux $r$ est positif pour la croissance et négatif pour le déclin. La base $1 + r$ est supérieure à $1$ dans le premier cas et entre $0$ et $1$ dans le second, donc la fonction augmente dans le premier cas et diminue dans le second.

Pour une machine achetée pour $10\,000$ euros qui perd $20\%$ de sa valeur chaque année, nous avons $r = -0{,}20$ et une base de $0{,}8$. Après $3$ ans sa valeur est
$$
10\,000 \cdot 0{,}8^3 = 10\,000 \cdot 0{,}512 = 5\,120 \text{ euro}.
$$
La perte en euros varie chaque année car $20\%$ s’applique à une valeur décroissante constante. La perte est de $2\,000$ euros la première année, $1\,600$ euros la deuxième et $1\,280$ euros la troisième.
:::

:::teorema{#tempo-di-raddoppio titolo="Temps de doublement et demi-vie"}
Le **temps de doublement** d’une quantité augmentant à un taux de $r$ par période est le nombre de périodes $t$ nécessaires pour atteindre le double de sa valeur initiale. La division par $Q_0$ des deux côtés de $Q_0 \cdot (1 + r)^t = 2 \cdot Q_0$ donne l’équation exponentielle $(1 + r)^t = 2$, dont la solution est
$$
t = \log_{1+r} 2 = \frac{\log 2}{\log (1 + r)}.
$$
La valeur initiale $Q_0$ n’apparaît pas dans le résultat, de sorte que le temps de doublement dépend seulement du taux. À un taux annuel de $5\%$, un investissement double en $\dfrac{\log 2}{\log 1{,}05} \approx 14{,}2$ ans.

Une quantité qui double chaque période $T$ atteint $Q_0 \cdot 2^{\frac{t}{T}}$ après les périodes $t$, car l’exposant $\dfrac{t}{T}$ compte les doubles. De même, le **demi-vie** $T$ est le temps nécessaire pour que la valeur diminue de moitié. La quantité suit alors la formule
$$
Q(t) = Q_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T}}.
$$
Un actif d’une valeur de $8\,000$ euros perd la moitié de sa valeur tous les $4$ ans. En $12$ ans sa valeur double $\dfrac{12}{4} = 3$ fois, donc après $12$ ans, elle vaut $8\,000 \cdot \dfrac{1}{8} = 1\,000$ euros.

::grafico{curve="t,8*(1/2)^(t/4),0,17" xmin=-2 xmax=17.5 ymin=-0.8 ymax=9.2 nomi="t,V" punti="0,8,pieno;4,4,pieno;8,2,pieno;12,1,pieno;16,0.5,pieno" segmenti="4,0,4,4;0,4,4,4;8,0,8,2;0,2,8,2;12,0,12,1;0,1,12,1" legenda="V = 8 \cdot \left(\dfrac{1}{2}\right)^{\frac{t}{4}}" titolo="Valeur d’actif $V$ en milliers d’euros après $t$ ans. Tous les $4$ ans, la valeur diminue de moitié, passant de $8$ à $4$, puis de $2$ et enfin de $1$"}
:::

:::esempio{titolo="Déterminer le nombre d’années"}
Un investissement de $2\,000$ euros à un taux composé annuel de $10\%$ augmente à $2\,420$ euros après $n$ ans. La formule d’intérêt composé donne $2\,000 \cdot 1{,}1^n = 2\,420$, donc $1{,}1^n = \dfrac{2\,420}{2\,000} = 1{,}21$. Comme $1{,}1^2 = 1{,}21$, nous avons $n = 2$. Lorsque le côté droit n’est pas une puissance familière de la base, utilisez logarithmes pour trouver le nombre d’années. De $1{,}1^n = 1{,}5$ nous obtenons $n = \dfrac{\log 1{,}5}{\log 1{,}1}$.
:::

## Méthodes rapides pour les QCM

:::esempio{titolo="Reconnaître des puissances"}
Pour évaluer un logarithme ou résoudre une équation exponentielle, il aide à reconnaître un nombre comme une puissance d’une base donnée. Le tableau montre quelques puissances de $2$, $3$ et $5$.

| Base | Puissances |
|---|---|
| $2$ | $2^4 = 16$, $2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$, $2^{10} = 1024$ |
| $3$ | $3^3 = 27$, $3^4 = 81$, $3^5 = 243$ |
| $5$ | $5^3 = 125$, $5^4 = 625$ |
:::

:::esempio{titolo="Vérifier un logarithme à partir de sa définition"}
Vérifier l’égalité de la forme $\log_a b = c$ en évaluant la puissance $a^c$. L’égalité $\log_{\frac{1}{2}} 8 = -3$ est vrai parce que $\left(\dfrac{1}{2}\right)^{-3} = 2^3 = 8$. L’égalité $\log_{\frac{1}{2}} 8 = 3$ est fausse parce que $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$.
:::

:::esempio{titolo="Vérifier les réponses par substitution"}
Si les choix de réponse pour une équation sont des entiers, testez-les par substitution. Pour $3^{x+1} + 3^x = 36$ la valeur $x = 2$ donne $3^3 + 3^2 = 27 + 9 = 36$, donc c’est une solution. La valeur $x = 3$ donne $81 + 27 = 108$, donc ce n’est pas une solution.
:::

:::esempio{titolo="Vérifier d’abord les conditions d’existence"}
Pour les équations logarithmiques et les inégalités, les restrictions de domaine peuvent exclure les réponses avant tout calcul. Dans $\log_2 (x - 3) + \log_2 (x - 1) = 3$ les deux arguments sont positifs pour $x > 3$. Parmi les options $x = -1$, $x = 2$, $x = 3$ et $x = 5$, seul $x = 5$ satisfait à cette condition. La substitution le confirme parce que $\log_2 2 + \log_2 4 = 1 + 2 = 3$.
:::

:::esempio{titolo="Passer à une base supérieure à 1"}
Pour une puissance ou un logarithme avec une base entre $0$ et $1$, utiliser la base réciproque, qui est supérieure à $1$.
$$
\left(\frac{1}{a}\right)^x = a^{-x}, \qquad \log_{\frac{1}{a}} x = -\log_a x.
$$
La nouvelle base est plus grande que $1$, et la direction de l’inégalité s’inverse lorsque nous multiplions les deux côtés par $-1$. L’inégalité $\log_{\frac{1}{2}} x > -3$ devient $-\log_2 x > -3$, ou $\log_2 x < 3$, donc $0 < x < 8$.
:::

:::esempio{titolo="Encadrer un logarithme entre deux entiers"}
Pour localiser un logarithme non entier entre des entiers consécutifs, comparez son argument avec les puissances de la base. Pour $\log_3 50$, nous avons $27 < 50 < 81$, ou $3^3 < 50 < 3^4$, donc $\log_3 50$ se situe entre $3$ et $4$. Parmi les options $2{,}1$, $3{,}56$, $4{,}2$ et $16{,}7$, seule la $3{,}56$ se situe entre $3$ et $4$.
:::
