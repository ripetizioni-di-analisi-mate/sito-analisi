---
titolo: "Équations et inéquations logarithmiques"
sommario: "Interpréter le logarithme comme un exposant et étudier les propriétés de la fonction logarithme. Résoudre des équations et des inéquations en précisant d’abord les conditions de définition."
---

## Le logarithme

:::definizione{#definizione-logaritmo titolo="Logarithme"}
Pour $a > 0$, $a \neq 1$ et $b > 0$, le **logarithme** en base $a$ de $b$ est l’**exposant** auquel il faut élever $a$ pour obtenir $b$.
$$
\log_a b = c \iff a^{c} = b .
$$
Le numéro $b$ est appelé l’**argumentation** du logarithme. Le logarithme n’existe *que* pour les arguments positifs, car $a^{c} > 0$ pour chaque $c$. De la définition suivent les deux identités
$$
\log_a (a^{x}) = x \quad (x \in \mathbb{R}), \qquad
a^{\log_a x} = x \quad (x > 0),
$$
qui sont utilisés pour passer de la forme exponentielle à la forme logarithmique et vice versa ; les équations des types $\log_a A = k$ et $a^{A} = k$ sont basées sur ces identités.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=6 ymin=-4 ymax=6 punti="1,2,pieno;2,1,pieno" etichette="0.2,4.6,y = 2ˣ;4.2,1.4,y = log₂ x" titolo="Les graphiques de $y = 2^{x}$ et de $y = \log_2 x$, en rouge, sont symétriques par rapport à la droite $y = x$ : le point $(1, 2)$ du premier correspond au point $(2, 1)$ du second"}
:::

:::esempio
$\log_2 8 = 3$ parce que $2^{3} = 8$ ; $\log_3 \dfrac{1}{9} = -2$ parce que $3^{-2} = \dfrac{1}{9}$ ; $\log_5 1 = 0$ parce que $5^{0} = 1$.
:::

:::esempio{titolo="Arguments avec racines et bases fractionnées"}
Lorsque la base et l’argument sont des puissances du même nombre, les deux sont écrits comme des puissances de ce nombre et les exposants sont comparés.
$$
\begin{gathered}
\log_2 \sqrt{8} = \frac{3}{2} \quad \text{car} \quad \sqrt{8} = 2^{\frac{3}{2}}, \\[6pt]
\log_9 27 = \frac{3}{2} \quad \text{car} \quad 9^{\frac{3}{2}} = \left(3^{2}\right)^{\frac{3}{2}} = 3^{3} = 27, \\[6pt]
\log_{\frac{1}{2}} 8 = -3 \quad \text{car} \quad \left(\frac{1}{2}\right)^{-3} = 2^{3} = 8 .
\end{gathered}
$$
Dans le second cas, l’exposant $c$ satisfait $3^{2c} = 3^{3}$, donc $2c = 3$ et $c = \dfrac{3}{2}$.
:::

:::osservazione
Deux bases ont un symbole propre. Le **logarithme népérien** est le logarithme de base $e \approx 2.718$ et est indiqué par $\ln x$ ; le logarithme de base $10$ est souvent indiqué par $\operatorname{Log} x$ ou par $\log x$. Dans les cours d’analyse mathématique, cependant, la notation $\log x$ indique le logarithme népérien, de sorte que la signification de $\log x$ sans base dépend du texte. Par exemple $\ln e^{3} = 3$, $\ln 1 = 0$ et $\log_{10} 1000 = 3$.
:::

## Les propriétés des logarithmes

::::teorema{#proprieta-logaritmi titolo="Propriétés des logarithmes"}
Pour $a > 0$, $a \neq 1$ et $x > 0$, $y > 0$ :
$$
\begin{gathered}
\log_a (x y) = \log_a x + \log_a y, \qquad
\log_a \frac{x}{y} = \log_a x - \log_a y, \\[6pt]
\log_a (x^{p}) = p \log_a x \quad (p \in \mathbb{R}).
\end{gathered}
$$
Les trois formules sont maintenues lorsque les arguments $x$ et $y$ sont positifs, donc avant des appliquer aux expressions contenant l’inconnu les **restrictions de domaine** doit être écrit. Dans les équations et les inégalités, ils sont utilisés pour combiner plusieurs logarithmes en **logarithme unique**.

:::dimostrazione
L’idée est d’écrire $x$ et $y$ comme des puissances de $a$ et d’utiliser les propriétés des puissances. Soit $m = \log_a x$ et $n = \log_a y$ ; par la définition de logarithme, $x = a^{m}$ et $y = a^{n}$.

- Par la règle pour le produit de puissances avec la même base, $x y = a^{m} \cdot a^{n} = a^{m + n}$. D’où l’exposant auquel $a$ doit être élevé pour obtenir $xy$ est $m + n$, c’est-à-dire $\log_a (xy) = \log_a x + \log_a y$.
- Par la règle du quotient, $\dfrac{x}{y} = \dfrac{a^{m}}{a^{n}} = a^{m - n}$, donc $\log_a \dfrac{x}{y} = m - n = \log_a x - \log_a y$.
- Par la règle pour une puissance d’une puissance, $x^{p} = \left(a^{m}\right)^{p} = a^{p m}$, donc $\log_a (x^{p}) = p m = p \log_a x$.
:::
::::

:::esempio{titolo="Un exemple pour chaque propriété"}
$$
\begin{gathered}
\log_6 2 + \log_6 3 = \log_6 6 = 1, \qquad
\log_2 40 - \log_2 5 = \log_2 8 = 3, \\[6pt]
\log_3 (9^{5}) = 5 \log_3 9 = 10 .
\end{gathered}
$$
Dans chaque cas, les arguments sont des nombres positifs, de sorte que les propriétés **s’applique**.
:::

:::attenzione
Le logarithme d’une somme n’est *pas* la somme des logarithmes, et le carré d’un logarithme n’est *pas* le logarithme du carré. Avec base $2$ :
$$
\begin{gathered}
\log_2 (4 + 4) = \log_2 8 = 3, \qquad \log_2 4 + \log_2 4 = 2 + 2 = 4, \\[6pt]
(\log_2 8)^{2} = 3^{2} = 9, \qquad \log_2 (8^{2}) = 2 \log_2 8 = 6 .
\end{gathered}
$$
La notation $(\log_a x)^{2}$, également écrite $\log_a^{2} x$, indique le carré du nombre $\log_a x$ et apparaît dans les équations résolues par substitution.
:::

:::attenzione
Avec l’inconnu dans l’argument, la formule $\log_a (x^{p}) = p \log_a x$ nécessite $x > 0$, alors que $x^{2}$ est également positif pour $x < 0$. Pour un exposant pair, on écrit donc $\log_a (x^{2}) = 2 \log_a |x|$, relation valable pour tout $x \neq 0$. L’équation $\log_3 (x^{2}) = 2$ est équivalente à $x^{2} = 9$ et possède les solutions $x = 3$ et $x = -3$ ; l’expression $2 \log_3 x = 2$ nécessite $x > 0$ et conduit à $x = 3$ seulement, donc la solution $x = -3$ n’est pas trouvée.
:::

::::teorema{#cambio-di-base titolo="Changement de base"}
Pour $a, b > 0$ les deux sont différents de $1$ et $x > 0$ :
$$
\log_a x = \frac{\log_b x}{\log_b a} .
$$
Il permet d’exprimer *n’importe lequel* logarithme dans une base choisie, par exemple dans la base $e$ ou dans la base $10$, qui sont disponibles sur une calculatrice. Par exemple $\log_4 8 = \dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$.

:::dimostrazione
L’idée est d’appliquer $\log_b$ aux deux côtés de l’égalité qui définit $\log_a x$. Soit $c = \log_a x$ ; par la définition de logarithme, $a^{c} = x$. Les deux membres sont positifs et égaux, donc ils ont le même logarithme à base $b$ :
$$
\log_b \left(a^{c}\right) = \log_b x .
$$
Par la propriété du logarithme d’une puissance, le côté gauche est égal à $c \log_b a$, donc $c \log_b a = \log_b x$. Comme $a \neq 1$, on a $\log_b a \neq 0$, et le divisant par $\log_b a$ donne $c = \dfrac{\log_b x}{\log_b a}$.
:::
::::

:::esempio{titolo="Calcul avec calculateur et bases réciproques"}
Le nombre $10$ n’est pas une puissance entière de $2$, donc $\log_2 10$ est calculé en passant au logarithme népérien :
$$
\log_2 10 = \frac{\ln 10}{\ln 2} \approx \frac{2.3026}{0.6931} \approx 3.322 .
$$
Avec $x = b$ la formule donne $\log_a b = \dfrac{1}{\log_b a}$ ; par exemple $\log_4 2 = \dfrac{1}{\log_2 4} = \dfrac{1}{2}$. Pour un logarithme à base $a^{n}$, avec $a$ comme nouvelle base, on obtient $\log_{a^{n}} x = \dfrac{1}{n} \log_a x$, qui est utilisé pour amener des logarithmes tels que $\log_4 x$ et $\log_2 x$ à la même base : en effet $\log_4 x = \dfrac{\log_2 x}{\log_2 4} = \dfrac{1}{2} \log_2 x$.
:::

## La fonction logarithmique

:::definizione{#funzione-logaritmica titolo="Fonction logarithmique"}
Pour $a > 0$, $a \neq 1$, la fonction $\log_a x$ est définie pour $x > 0$. Propriétés

- le graphique passe par le point $(1, 0)$, parce que $\log_a 1 = 0$ ;
- la droite $x = 0$ est un asymptote vertical, c’est-à-dire que le graphique s’approche de l’axe $y$ sans le toucher ;
- la fonction est **injective** : différents arguments donnent différents logarithmes ;
- pour $a > 1$ la fonction est strictement **croissante**, c’est-à-dire $x_1 < x_2$ implique $\log_a x_1 < \log_a x_2$ ; pour $0 < a < 1$, c’est strictement **décroissante**, c’est-à-dire $x_1 < x_2$ implique $\log_a x_1 > \log_a x_2$.

L’injectivité justifie le passage des logarithmes aux arguments dans les équations, et le fait que la fonction augmente ou diminue détermine la direction dans les inégalités. Les mêmes propriétés tiennent pour la fonction exponentielle, traitée dans le chapitre sur les équations exponentielles et les inégalités.
:::

:::esempio{titolo="Les deux graphiques de base"}
Pour $a = 2$ la fonction augmente ; pour $a = \dfrac{1}{2}$, elle diminue.

::grafico{f="log(x)/log(2)" xmin=-1 xmax=8 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \log_2 x$ : base supérieure à $1$, fonction croissante"}

::grafico{f="log(x)/log(0.5)" xmin=-1 xmax=8 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \log_{\frac{1}{2}} x$ : base entre $0$ et $1$, fonction décroissante"}
:::

## Conditions de définition

:::definizione{#condizioni-di-esistenza titolo="Conditions de définition"}
Avant de résoudre une équation logarithmique ou une inégalité, nous exigeons que *tous* les arguments des logarithmes soient positifs. Les conditions doivent être remplies ensemble, de sorte qu’elles forment un **système** ; les solutions trouvées qui ne satisfont pas au système sont rejetées. Pour l’expression $\log_2 (x - 1) + \log_2 (x + 3)$ :
$$
\begin{cases}
x - 1 > 0 \\
x + 3 > 0
\end{cases}
\iff
\begin{cases}
x > 1 \\
x > -3
\end{cases}
\iff x > 1 .
$$
:::

:::attenzione
La résolution sans restrictions de domaine produit **solutions étrangères**. L’équation $\log_{10} x + \log_{10} (x - 3) = 1$ conduit à $x(x - 3) = 10$, c’est-à-dire $x = 5$ ou $x = -2$ ; pour $x = -2$, les arguments $x$ et $x - 3$ sont négatifs, de sorte que les logarithmes de l’équation donnée n’existent pas et $x = -2$ **doit être éliminé**. La seule solution est $x = 5$.

::grafico{f="log(x)/log(10)+log(x-3)/log(10);1;log(x*(x-3))/log(10)+0*sqrt(-x)" xmin=-4 xmax=8 ymin=-2 ymax=2 asintoti="x=3" punti="5,1,pieno;-2,1,vuoto" titolo="$y = \log_{10} x + \log_{10} (x - 3)$ répond à la droite $y = 1$ seulement à $x = 5$ ; la courbe rouge, $y = \log_{10} \bigl(x(x - 3)\bigr)$ pour $x < 0$, répond à la droite à $x = -2$"}
:::

## Équations logarithmiques

:::teorema{#equazioni-logaritmiche titolo="Égalité des logarithmes avec la même base"}
Pour $a > 0$, $a \neq 1$, l’équation $\log_a A = \log_a B$ est équivalente au système
$$
\begin{cases}
A = B \\
A > 0
\end{cases}
$$
lorsque la condition $B > 0$ n’apparaît *pas* parce qu’elle découle de $A = B$ et $A > 0$. L’équivalence entre $\log_a A = \log_a B$ et $A = B$, sur des arguments positifs, tient parce que la fonction logarithmique est **injective**.
:::

:::esempio
$$
\log_3 (2x - 1) = \log_3 (x + 4) \iff
\begin{cases}
2x - 1 = x + 4 \\
2x - 1 > 0
\end{cases}
\iff
\begin{cases}
x = 5 \\
x > \dfrac{1}{2}
\end{cases}
\iff x = 5
$$
La valeur $x = 5$ satisfait la restriction de domaine, donc elle **est la solution**.
:::

:::teorema{#logaritmo-uguale-k titolo="Logarithme égal à un nombre"}
Pour $a > 0$, $a \neq 1$ et $k \in \mathbb{R}$, selon la définition du logarithme
$$
\log_a A = k \iff A = a^{k} .
$$
La restriction de domaine $A > 0$ est **satisfait automatiquement**, car $a^{k} > 0$. L’équation de l’argument est une équation algébrique et est résolue avec les méthodes habituelles.
:::

:::esempio
$$
\log_2 (x - 3) = 4 \iff x - 3 = 2^{4} = 16 \iff x = 19
$$
La restriction de domaine $x - 3 > 0$ est **satisfait**, puisque $x - 3 = 16 > 0$.
:::

## Équations résolues par substitution<span id="équations-par-substitution"></span>

:::teorema{#sostituzione-logaritmica titolo="Méthode de substitution"}
Si $(\log_a x)^{2}$ et $\log_a x$ apparaissent dans l’équation, la substitution $t = \log_a x$ la transforme en une équation algébrique dans $t$. Contrairement à la substitution exponentielle, $t$ peut prendre *n’importe lequel* valeur réelle, donc **pas de solution** dans $t$ est rejeté en raison de son signe ; la restriction de domaine $x > 0$ reste. De chaque valeur de $t$ nous obtenons $x = a^{t}$, par la définition de logarithme.
:::

:::esempio
$$
(\log_2 x)^{2} - 3 \log_2 x + 2 = 0
$$
La restriction de domaine est $x > 0$. Avec $t = \log_2 x$, l’équation devient $t^{2} - 3t + 2 = 0$, avec les solutions $t = 1$ et $t = 2$ ; donc $x = 2^{1} = 2$ ou $x = 2^{2} = 4$, à la fois positive et donc **acceptable**.
:::

## Inéquations logarithmiques

:::teorema{#disequazioni-logaritmiche titolo="Inéquations de même base"}
Pour $a > 0$, $a \neq 1$, l’inégalité $\log_a A > \log_a B$ est équivalente à un système qui contient la restriction de domaine :

- si $a > 1$, le sens de l’inégalité est **conservés**, car la fonction logarithme est strictement croissante.
$$
\begin{cases}
A > B \\
B > 0
\end{cases}
$$
- si $0 < a < 1$ la direction est **inversé**, car la fonction est décroissante stricte :
$$
\begin{cases}
A < B \\
A > 0
\end{cases}
$$

Chaque système contient la condition sur l’**argument plus petit**, car la positivité de l’autre argument découle de la première inégalité. Les mêmes règles s’appliquent aux symboles $\geq$, $<$, $\leq$.
:::

:::esempio{titolo="Base supérieure à 1"}
$$
\log_2 (3x - 2) > \log_2 (x + 4) \iff
\begin{cases}
3x - 2 > x + 4 \\
x + 4 > 0
\end{cases}
\iff
\begin{cases}
x > 3 \\
x > -4
\end{cases}
\iff x > 3
$$
La base $2$ est supérieure à $1$, donc la direction est **conservés** lors du passage aux arguments.

::grafico{f="log(3*x-2)/log(2);log(x+4)/log(2)" xmin=-4.5 xmax=8.5 ymin=-3 ymax=5 area="log(3*x-2)/log(2);log(x+4)/log(2);3;8.5" punti="3,2.807,vuoto" titolo="Le graphique de $y = \log_2 (3x - 2)$ est au-dessus de celui de $y = \log_2 (x + 4)$, pointillé, pour $x > 3$"}
:::

:::esempio{titolo="Base entre 0 et 1"}
$$
\log_{\frac{1}{3}} (x + 1) > \log_{\frac{1}{3}} (5 - x) \iff
\begin{cases}
x + 1 < 5 - x \\
x + 1 > 0
\end{cases}
\iff
\begin{cases}
x < 2 \\
x > -1
\end{cases}
\iff -1 < x < 2
$$
La base $\dfrac{1}{3}$ se situe entre $0$ et $1$, de sorte que la direction est **inversé** lors du passage aux arguments.

::grafico{f="log(x+1)/log(1/3);log(5-x)/log(1/3)" xmin=-2 xmax=6 ymin=-3 ymax=3 area="log(x+1)/log(1/3);log(5-x)/log(1/3);-0.99;2" punti="2,-1,vuoto" legenda="y = \log_{\frac{1}{3}} (x + 1);y = \log_{\frac{1}{3}} (5 - x)" titolo="Avec la base $\dfrac{1}{3}$ les graphiques sont décroissante : $y = \log_{\frac{1}{3}} (x + 1)$ se trouve au-dessus de $y = \log_{\frac{1}{3}} (5 - x)$, en tirets, pour $-1 < x < 2$"}
:::

:::teorema{#disequazioni-logaritmo-numero titolo="Inégalités avec un nombre sur la droite"}
L’inégalité $\log_a A > k$ est réduite à une **comparaison entre logarithmes** en écrivant $k = \log_a (a^{k})$ :

- si $a > 1$, il est équivalent à $A > a^{k}$, et la restriction de domaine $A > 0$ découle de $A > a^{k} > 0$ ;
- si $0 < a < 1$, elle est équivalente au système
$$
\begin{cases}
A < a^{k} \\
A > 0
\end{cases}
$$

Pour l’inégalité $\log_a A < k$ les deux cas sont échangés : si $0 < a < 1$ il est équivalent à $A > a^{k}$, et la restriction de domaine suit de $A > a^{k} > 0$ ; si $a > 1$ il est équivalent au système
$$
\begin{cases}
A < a^{k} \\
A > 0
\end{cases}
$$

Par exemple, avec une base supérieure à $1$ : $\log_3 (x - 1) > 2$ est équivalent à $x - 1 > 3^{2} = 9$, c’est-à-dire $x > 10$.

::grafico{f="log(x-1)/log(3);2" xmin=-0.5 xmax=14 ymin=-3 ymax=4 area="log(x-1)/log(3);2;10;14" asintoti="x=1" punti="10,2,vuoto" titolo="Le graphique de $y = \log_3 (x - 1)$ se trouve au-dessus de la droite $y = 2$ pour $x > 10$"}
:::
