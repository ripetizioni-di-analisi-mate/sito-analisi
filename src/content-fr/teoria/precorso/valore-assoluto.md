---
titolo: "Équations et inéquations avec des valeurs absolues"
sommario: "Définir la valeur absolue par morceaux et établir ses propriétés. Utiliser des systèmes pour résoudre des équations et des inéquations comportant une ou plusieurs valeurs absolues."
---

## Définition et interprétation géométrique

:::definizione{#definizione-valore-assoluto titolo="Valeur absolue"}
La **valeur absolue** d’un nombre réel $x$ vaut
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\
-x & \text{si } x < 0
\end{cases}
$$
Le résultat n’est *jamais* négatif. Lorsque $x < 0$, le nombre $-x$ est positif. Par exemple $|7| = 7$ et $|-7| = -(-7) = 7$. Toutes les règles de résolution de ce chapitre découlent de cette **définition par morceaux**.

::grafico{f="abs(x)" xmin=-5 xmax=5 ymin=-1 ymax=5 titolo="$y = |x|$ coïncide avec $y = x$ pour $x \geq 0$ et avec $y = -x$ pour $x < 0$"}
:::

:::esempio{titolo="Réécriture d’une valeur absolue sans les barres"}
Pour écrire $|2x - 6|$ sans les barres, on étudie le signe de l’argument. On a $2x - 6 \geq 0$ pour $x \geq 3$. En appliquant la définition avec $2x - 6$ à la place de $x$, on obtient
$$
|2x - 6| =
\begin{cases}
2x - 6 & \text{si } x \geq 3 \\
6 - 2x & \text{si } x < 3
\end{cases}
$$
Par exemple, à $x = 1$, nous avons $|2 - 6| = 4$, et en effet $6 - 2 \cdot 1 = 4$. Cette réécriture est la première étape de l’étude par intervalles. On l’applique à chacune des valeurs absolues présentes.
:::

:::definizione{#modulo-come-distanza titolo="Valeur absolue en tant que distance"}
Pour $x, c \in \mathbb{R}$, le nombre $|x - c|$ est la **distance** entre $x$ et $c$ sur la droite réelle ; en particulier $|x|$ est la distance de $x$ par rapport à l’origine. Cette interprétation translaté les équations et les inégalités en conditions sur les points de la droite et permet de vérifier les résultats. Par exemple, $|x - 3| = 2$ est satisfait par les points à la distance $2$ de $3$, soit $x = 1$ et $x = 5$.
:::

## Propriétés

:::teorema{#proprieta-valore-assoluto titolo="Propriétés de la valeur absolue"}
Pour tous les $a, b \in \mathbb{R}$,
$$
|ab| = |a|\,|b|, \qquad |a|^2 = a^2, \qquad |a + b| \leq |a| + |b| .
$$
- **Valeur absolue d’un produit.** La valeur absolue d’un produit est le produit des valeurs absolues. Par exemple $|(-3) \cdot 4| = |-12| = 12$ et $|-3| \cdot |4| = 3 \cdot 4 = 12$. La propriété est vérifiée en examinant les quatre cas pour les signes de $a$ et $b$, et elle permet de retirer un nombre de la valeur absolue, comme dans $|{-3x}| = |-3| \cdot |x| = 3\,|x|$.
- **Carré de la valeur absolue.** Le nombre $|a|$ est égal à $a$ ou à $-a$, et ces deux nombres ont le même carré, parce que $(-a)^2 = a^2$ ; donc $|a|^2 = a^2$. Par exemple $|-5|^2 = 5^2 = 25$ et $(-5)^2 = 25$. Les valeurs absolues sont des nombres non négatifs, et sur deux nombres non négatifs, la plus grande a le carré plus grand ; donc $|a| > |b|$ est équivalent à $a^2 > b^2$. Par exemple $|-4| > |3|$ et $16 > 9$. Avec cette équivalence $|A| > |B|$ est résolu **par passage au carré**.
- **L’inégalité de triangle.** La valeur absolue d’une somme est inférieure ou égale à la somme des valeurs absolues. Par exemple $|5 + (-3)| = 2$ et $|5| + |-3| = 8$. L’inégalité est utilisée pour lier de dessus la valeur absolue d’une somme et apparaît dans le chapitre sur les limites de l’analyse mathématique 1 ; le cas dans lequel l’égalité est maintenue est indiqué dans le théorème sur l’inégalité triangle.
:::

:::attenzione
La valeur absolue n’est pas supprimée par la réécriture de $|A| = A$ : l’égalité ne tient *que* là où $A \geq 0$. Par exemple, $|x - 5| = x - 5$ est **faux** à $x = 0$, puisque $|0 - 5| = 5$ pendant $0 - 5 = -5$. Où $A < 0$, à la place, $|A| = -A$.

::grafico{f="abs(x-5);x-5" xmin=-1 xmax=9 ymin=-5 ymax=6 punti="0,5,pieno;0,-5,vuoto" titolo="$y = |x - 5|$ est obtenu à partir de $y = x - 5$ (en pointillés) en réfléchissant à travers l’axe $x$ la partie qui se trouve sous l’axe ; les deux graphiques coïncident uniquement avec $x \geq 5$"}

:::

::::teorema{#valore-assoluto-quoziente titolo="Valeur absolue d’un quotient"}
Pour tous les $a, b \in \mathbb{R}$ avec $b \neq 0$,
$$
\left| \frac{a}{b} \right| = \frac{|a|}{|b|} .
$$
La propriété permet de séparer le numérateur et le dénominateur d’une fraction à l’intérieur d’une valeur absolue. Par exemple
$$
\left| \frac{x - 2}{-4} \right| = \frac{|x - 2|}{4} ,
$$
et donc l’équation $\left| \dfrac{x - 2}{-4} \right| = 1$ est équivalente à $|x - 2| = 4$, qui a des solutions $x = -2$ et $x = 6$.

:::dimostrazione
L’idée est d’écrire $a$ comme produit de $\dfrac{a}{b}$ et $b$ et d’appliquer la règle du produit. Comme $a = \dfrac{a}{b} \cdot b$, la propriété $|ab| = |a|\,|b|$ donne
$$
|a| = \left| \frac{a}{b} \right| |b| .
$$
Comme $b \neq 0$, nous avons $|b| > 0$, donc les deux côtés peuvent être divisés par $|b|$, et nous obtenons la réclamation.
:::
::::

::::teorema{#disuguaglianza-triangolare titolo="Inégalité triangulaire"}
Pour tous les $a, b \in \mathbb{R}$,
$$
|a + b| \leq |a| + |b| ,
$$
et l’égalité est valable si et seulement si $ab \geq 0$, c’est-à-dire si $a$ et $b$ n’ont pas de signes opposés. L’inégalité est utilisée pour lier de dessus la valeur absolue d’une somme. Par exemple, pour $|x| \leq 2$, nous avons
$$
|x + 5| \leq |x| + 5 \leq 7 ,
$$
et la valeur $7$ est atteinte à $x = 2$.

:::dimostrazione
Nous comparons les carrés des deux côtés, qui sont des nombres non négatifs. Comme $|a + b|^2 = (a + b)^2$, l’extension du carré donne
$$
|a + b|^2 = a^2 + 2ab + b^2 .
$$
Comme $ab \leq |ab| = |a|\,|b|$ et $a^2 = |a|^2$, $b^2 = |b|^2$, il s’ensuit que
$$
|a + b|^2 \leq |a|^2 + 2|a|\,|b| + |b|^2 = \left( |a| + |b| \right)^2 .
$$
Deux nombres non négatifs sont dans le même ordre que leurs carrés, donc $|a + b| \leq |a| + |b|$. L’égalité tient quand $ab = |ab|$, et cela se produit exactement pour $ab \geq 0$.
:::
::::

:::attenzione
La valeur absolue ne répartit *pas* sur une somme ou une différence : en général $|x - 3| \neq |x| - 3$. Pour $x = 1$, nous avons $|1 - 3| = 2$, alors que $|1| - 3 = -2$. Pour une somme, seule l’inégalité du triangle est maintenue.
:::

:::osservazione{#radice-del-quadrato titolo="Racine carrée d’un carré"}
Pour chaque $a \in \mathbb{R}$, nous avons $\sqrt{a^2} = |a|$, car $\sqrt{a^2}$ est le numéro *non négatif* dont le carré est $a^2$, et $|a|$ a les deux propriétés. L’égalité $\sqrt{a^2} = a$, par contre, ne tient que pour $a \geq 0$ : pour $a = -2$, nous avons $\sqrt{4} = 2$, qui est différent de $-2$. Pour cette raison, une équation irrationnelle comme $\sqrt{x^2 - 6x + 9} = 2x - 3$ devient l’équation avec la valeur absolue $|x - 3| = 2x - 3$, puisque $x^2 - 6x + 9 = (x - 3)^2$.
:::

## L’équation |A| = k

:::teorema{#equazioni-con-modulo titolo="Équation de la forme |A| = k"}
$A$ est une expression dans la variable $x$ et $k$ est une constante. Les cas à distinguer dépendent du signe de $k$.

- $k > 0$ : $\ |A| = k \iff A = k \ \vee \ A = -k$, car les *seuls* nombres avec valeur absolue $k$ sont $k$ et $-k$. Le symbole $\vee$ est lu « ou ».
- $k = 0$ : $\ |A| = 0 \iff A = 0$, car le seul nombre avec valeur absolue zéro est $0$.
- $k < 0$ : **pas de solution**, parce que $|A| \geq 0$ pour chaque $x$.
:::

:::esempio
$|x - 4| = 6$. Comme $6 > 0$, l’équation est équivalente à
$$
x - 4 = 6 \ \vee \ x - 4 = -6 ,
$$
$x = 10$ ou $x = -2$ : les deux points à **distance** $6$ de $4$.

::grafico{f="abs(x-4);6" xmin=-4 xmax=12 ymin=-1 ymax=8 punti="-2,6,pieno;10,6,pieno" segmenti="-2,0,-2,6;10,0,10,6" titolo="La droite $y = 6$ correspond au graphique de $y = |x - 4|$ aux points avec les coordonnées x $-2$ et $10$"}

:::

:::esempio{titolo="Argument du deuxième degré"}
$|x^2 - 4| = 5$. Comme $5 > 0$, l’équation est équivalente à
$$
x^2 - 4 = 5 \ \vee \ x^2 - 4 = -5 ,
$$
c’est $x^2 = 9 \ \vee \ x^2 = -1$. La première équation a des solutions $x = -3$ et $x = 3$ ; la seconde n’a pas de vraies solutions, car un carré n’est jamais négatif. Les solutions sont donc $x = \pm 3$.
:::

## L’équation |A| = |B|

:::teorema{#equazione-due-moduli titolo="Équation de la forme |A| = |B|"}
Deux nombres ont la même valeur absolue lorsqu’ils sont **égal** ou **contraires**, donc
$$
|A| = |B| \iff A = B \ \vee \ A = -B .
$$
*Aucune* condition supplémentaire n’est nécessaire, car les deux côtés ne sont jamais négatifs.
:::

:::esempio
$|2x - 1| = |x + 5|$ est équivalent à
$$
2x - 1 = x + 5 \ \vee \ 2x - 1 = -(x + 5) ,
$$
$x = 6$ ou $3x = -4$, c’est-à-dire $x = -\dfrac{4}{3}$.

::grafico{f="abs(2*x-1);abs(x+5)" xmin=-7 xmax=8 ymin=-1 ymax=13 punti="-1.3333,3.6667,pieno;6,11,pieno" segmenti="-1.3333,0,-1.3333,3.6667;6,0,6,11" titolo="Les solutions $x = -\dfrac{4}{3}$ et $x = 6$ de $|2x - 1| = |x + 5|$ sont les coordonnées x des points d’intersection des $y = |2x - 1|$ et $y = |x + 5|$ (en pointilléss)"}

:::

## L’équation |A| = B

:::teorema{#equazione-modulo-uguale-espressione titolo="Équation de la forme |A| = B"}
Si le côté droit est une expression $B$ dans la variable, le côté gauche n’est jamais négatif, de sorte que l’équation *aussi* impose la **condition** $B \geq 0$ :
$$
|A| = B \iff
\begin{cases}
B \geq 0 \\
A = B
\end{cases}
\ \cup \
\begin{cases}
B \geq 0 \\
A = -B
\end{cases}
$$
Le symbole $\cup$ entre les deux systèmes indique que les solutions de l’équation sont celles du premier système ainsi que celles du second. Les solutions des deux équations qui ne satisfont pas à la condition $B \geq 0$ sont **rejeté**.
:::

:::esempio
$|x| = 2x - 3$:
$$
\begin{cases}
2x - 3 \geq 0 \\
x = 2x - 3
\end{cases}
\ \cup \
\begin{cases}
2x - 3 \geq 0 \\
x = -(2x - 3)
\end{cases}
$$
Le premier système donne $x = 3$, qui satisfait à la condition puisque $2 \cdot 3 - 3 = 3 \geq 0$ ; le second donne $x = 1$, qui ne satisfait *pas*, puisque $2 \cdot 1 - 3 = -1 < 0$. La solution est $x = 3$.

::grafico{f="abs(x);2*x-3" xmin=-3 xmax=5 ymin=-4 ymax=6 punti="3,3,pieno;1,-1,vuoto" titolo="$y = |x|$ et la droite $y = 2x - 3$ (en pointillése) ne se rencontrent qu’à $x = 3$ ; à $x = 1$, la droite a la coordination y $-1 < 0$, donc $x = 1$ est jeté"}

:::

:::osservazione
La même équation $|A| = B$ peut également être résolue en étudiant le signe de l’argument $A$, comme dans la définition :
$$
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
\ \cup \
\begin{cases}
A < 0 \\
-A = B
\end{cases}
$$
Pour $|x| = 2x - 3$, le premier système donne $x = 3$, qui satisfait $x \geq 0$ ; le second donne $-x = 2x - 3$, qui est $x = 1$, qui ne satisfait pas $x < 0$. Le résultat $x = 3$ coïncide avec celui obtenu avec la condition $B \geq 0$. Ce deuxième forme est plus pratique lorsque le signe de $A$ est plus facile à étudier que le signe de $B$.
:::

## Les inéquations |A| < k et |A| ≤ k

:::teorema{#disequazioni-minore titolo="Inéquation de la forme |A| < k"}
L’inégalité $|A| < k$ exige que $A$ soit à une distance **inférieur à** $k$ de l’origine.

- $k > 0$ : $\ |A| < k$ est équivalent à **double inégalité** $-k < A < k$, c’est-à-dire au système
$$
\begin{cases}
A < k \\
A > -k
\end{cases}
$$
- $k \leq 0$ : **pas de solution**, parce que $|A| \geq 0$.

Pour $|A| \leq k$ avec $k > 0$, nous avons $-k \leq A \leq k$ ; pour $k = 0$, *seule* l’équation $A = 0$ reste ; pour $k < 0$, il n’y a pas de solution.
:::

:::esempio
$|x - 1| < 4$ est équivalent à $-4 < x - 1 < 4$, donc $-3 < x < 5$ : l’intervalle des points à **distance inférieure à** $4$ de $1$.

::grafico{f="abs(x-1);4" xmin=-5 xmax=7 ymin=-1 ymax=7 area="4;abs(x-1);-3;5" punti="-3,4,vuoto;5,4,vuoto" titolo="$y = |x - 1|$ se trouve en dessous de la droite $y = 4$ pour $-3 < x < 5$"}

:::

:::attenzione
Les deux conditions $A < k$ et $A > -k$ doivent contenir *ensemble*, donc elles forment un système. Pour $|x| < 2$, l’union $x < 2 \ \vee \ x > -2$ est satisfaite de chaque nombre réel, y compris $x = 5$, pour lequel $|5| = 5 > 2$ ; le système, au lieu de cela, donne l’intervalle correct $-2 < x < 2$.
:::

## Les inéquations |A| > k et |A| ≥ k

:::teorema{#disequazioni-maggiore titolo="Inéquation de la forme |A| > k"}
L’inégalité $|A| > k$ exige que $A$ soit à une distance **supérieur à** $k$ de l’origine.

- $k > 0$: $\ |A| > k \iff A < -k \ \vee \ A > k$, a **union de deux demi-droites**.
- $k = 0$: $\ |A| > 0 \iff A \neq 0$.
- $k < 0$ : l’inégalité est satisfaite par *chaque* $x$ pour lequel $A$ est défini, parce que $|A| \geq 0 > k$.

Pour $|A| \geq k$ avec $k > 0$, nous avons $A \leq -k \ \vee \ A \geq k$ ; pour $k \leq 0$, c’est **satisfait partout**.
:::

:::esempio
$|x + 2| > 3$ est équivalent à
$$
x + 2 < -3 \ \vee \ x + 2 > 3 ,
$$
donc $x < -5 \ \vee \ x > 1$.

::grafico{f="abs(x+2);3" xmin=-9 xmax=5 ymin=-1 ymax=8 punti="-5,3,vuoto;1,3,vuoto" titolo="$y = |x + 2|$ se trouve au-dessus de la droite $y = 3$ pour $x < -5$ et pour $x > 1$"}

:::

:::esempio{titolo="Membre de droite nul ou négatif"}
L’inégalité $|x - 7| \geq -2$ est satisfaite par chaque $x \in \mathbb{R}$, puisque $|x - 7| \geq 0 > -2$. Une valeur absolue est zéro seulement lorsque son argument est zéro, donc l’inégalité $|x^2 - 1| > 0$ est équivalente à $x^2 - 1 \neq 0$ ; les solutions sont donc toutes $x$ avec $x \neq -1$ et $x \neq 1$.
:::

## Inéquations avec une expression au second membre<span id="inégalités-avec-une-expression-de-droite"></span>

:::teorema{#disequazione-modulo-espressione titolo="Inéquations de la forme |A| < B et |A| > B"}
Lorsque la partie droite est une expression $B$, les formes de résolution **rester le même** et les cas sur le signe de $B$ sont déjà inclus :
$$
|A| < B \iff
\begin{cases}
A < B \\
A > -B
\end{cases}
\qquad\qquad
|A| > B \iff A > B \ \vee \ A < -B .
$$
Le système de gauche *par elle-même* impose $B > 0$ : à partir des conditions $A < B$ et $-B < A$, il s’ensuit que $-B < B$, c’est-à-dire $B > 0$. L’union de droite couvre également les points où $B < 0$ : si $A \geq 0$ puis $A > B$ ; si $A < 0$ puis $-A > 0 > B$, c’est $A < -B$. Par conséquent, les deux formes sont utilisés **sans analyse du signe** de $B$. Pour $|A| \leq B$ et $|A| \geq B$, les mêmes formes sont conservés avec **inégalités non-strictes**.
:::

:::esempio{titolo="Valeur absolue inférieure à une expression"}
$|x - 1| < 2x$:
$$
\begin{cases}
x - 1 < 2x \\
x - 1 > -2x
\end{cases}
\qquad
\begin{cases}
x > -1 \\
x > \dfrac{1}{3}
\end{cases}
$$
Les deux conditions sont *ensemble* pour $x > \dfrac{1}{3}$.

::grafico{f="abs(x-1);2*x" xmin=-2 xmax=4 ymin=-3 ymax=7 punti="0.3333,0.6667,vuoto" titolo="La droite $y = 2x$ (en pointillése) est au-dessus de $y = |x - 1|$ pour $x > \dfrac{1}{3}$ ; où $2x \leq 0$ ne satisfait pas à l’inégalité"}

:::

:::esempio{titolo="Valeur absolue supérieure à une expression"}
$|x + 3| > 2x$ est équivalent à
$$
x + 3 > 2x \ \vee \ x + 3 < -2x ,
$$
c’est $x < 3 \ \vee \ x < -1$. L’**Union européenne** des deux demi-droites est $x < 3$.
:::

:::esempio{titolo="Argument du deuxième degré et du côté droit avec la variable"}
$|x^2 - 2x| < x$ est équivalent au système
$$
\begin{cases}
x^2 - 2x < x \\
x^2 - 2x > -x
\end{cases}
\qquad
\begin{cases}
x(x - 3) < 0 \\
x(x - 1) > 0
\end{cases}
\qquad
\begin{cases}
0 < x < 3 \\
x < 0 \ \vee \ x > 1
\end{cases}
$$
Les deux conditions s’appliquent pour $1 < x < 3$. En $x = 2$ nous avons $|4 - 4| = 0 < 2$, alors qu’à $x = \dfrac{1}{2}$ nous avons $\left| \dfrac{1}{4} - 1 \right| = \dfrac{3}{4}$, ce qui est plus grand que $\dfrac{1}{2}$.

::grafico{f="abs(x^2-2*x);x" xmin=-1 xmax=4 ymin=-1 ymax=5 area="x;abs(x^2-2*x);1;3" punti="1,1,vuoto;3,3,vuoto" titolo="$y = |x^2 - 2x|$ se trouve en dessous de la droite $y = x$ (en pointillése) pour $1 < x < 3$"}

:::

## Étude de deux valeurs absolues par intervalles

:::teorema{#due-valori-assoluti titolo="Analyse des signes par intervalles"}
Lorsque deux valeurs absolues ou plus avec des arguments différents apparaissent, nous cherchons les points où les arguments **disparition** ; ces points divisent la droite réelle en **intervalles**, et dans chaque intervalle chaque valeur absolue est réécrite sans barre selon le signe de son argument. Dans chaque intervalle, nous résolvons le système formé par l’état de l’intervalle et l’équation ou l’inégalité réécrite ; la solution est l’**Union européenne** des résultats des intervalles. La procédure découle de la définition de la valeur absolue appliquée à chaque argument.
:::

:::esempio
$|x| + |x - 2| = 4$. Les arguments s’annulent à $0$ et à $2$, donc il y a trois intervalles. Pour $x < 0$ les deux $x$ et $x - 2$ sont négatifs, donc $|x| = -x$ et $|x - 2| = 2 - x$. Pour $0 \leq x < 2$ seulement $x - 2$ est négatif, donc $|x| = x$ et $|x - 2| = 2 - x$. Pour $x \geq 2$ ni l’argument n’est négatif, donc $|x| = x$ et $|x - 2| = x - 2$. L’équation est donc équivalente à
$$
\begin{cases}
x < 0 \\
-x + (2 - x) = 4
\end{cases}
\ \cup \
\begin{cases}
0 \leq x < 2 \\
x + (2 - x) = 4
\end{cases}
\ \cup \
\begin{cases}
x \geq 2 \\
x + (x - 2) = 4
\end{cases}
$$
Dans le premier intervalle, $2 - 2x = 4$ donne $x = -1$, ce qui est acceptable puisque $-1 < 0$ ; dans le second, l’équation $2 = 4$ est **fausse** ; dans le troisième $2x - 2 = 4$ donne $x = 3$, ce qui est acceptable puisque $3 \geq 2$. Les solutions sont $x = -1$ et $x = 3$.

::grafico{f="abs(x)+abs(x-2);4" xmin=-3 xmax=5 ymin=-1 ymax=7 punti="-1,4,pieno;3,4,pieno" titolo="$y = |x| + |x - 2|$ est constamment égal à $2$ dans l’intervalle $0 \leq x \leq 2$, où l’équation n’a pas de solutions ; la droite $y = 4$ répond au graphique à $x = -1$ et à $x = 3$"}

:::

:::osservazione{titolo="Bornes des intervalles"}
Chaque point où un argument s’annule est assigné à l’intervalle *un seul*, de sorte qu’aucun point n’est compté deux fois. Le choix de l’intervalle n’a pas d’importance, car à ce moment l’argument est égal à $0$ et les deux réécritures de la valeur absolue donnent la même valeur : pour $x = 2$, nous avons $x - 2 = 0 = 2 - x$. Avec des points distincts $n$ il y a des intervalles $n + 1$.
:::

:::esempio{titolo="Différence de deux valeurs absolues"}
$|x - 1| - |x + 1| > 1$. Les arguments s’annulent à $-1$ et à $1$, donc l’inégalité est équivalente à
$$
\begin{cases}
x < -1 \\
(1 - x) - (-x - 1) > 1
\end{cases}
\ \cup \
\begin{cases}
-1 \leq x < 1 \\
(1 - x) - (x + 1) > 1
\end{cases}
\ \cup \
\begin{cases}
x \geq 1 \\
(x - 1) - (x + 1) > 1
\end{cases}
$$
Dans le premier intervalle, le côté gauche est égal à $2$ et l’inégalité $2 > 1$ est vraie, de sorte que l’intervalle $x < -1$ est une solution. Dans la seconde, nous obtenons $-2x > 1$, c’est-à-dire $x < -\dfrac{1}{2}$, qui avec l’état de l’intervalle donne $-1 \leq x < -\dfrac{1}{2}$. Dans le troisième, le côté gauche est égal à $-2$ et l’inégalité est fausse. La réunion est $x < -\dfrac{1}{2}$.

::grafico{f="abs(x-1)-abs(x+1);1" xmin=-4 xmax=4 ymin=-3 ymax=3 punti="-0.5,1,vuoto" titolo="$y = |x - 1| - |x + 1|$ est égal à $2$ pour $x \leq -1$ et $-2$ pour $x \geq 1$ ; il se trouve au-dessus de la droite $y = 1$ pour $x < -\dfrac{1}{2}$"}

:::
