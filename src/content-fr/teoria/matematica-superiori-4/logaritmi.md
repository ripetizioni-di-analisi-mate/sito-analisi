---
titolo: "Logarithmes, équations et inéquations logarithmiques"
sommario: "Définir le logarithme et étudier ses propriétés, le changement de base et sa courbe représentative. Résoudre des équations et des inéquations logarithmiques ainsi que des équations exponentielles. Appliquer les logarithmes au pH, aux décibels et à la magnitude des séismes."
---

## Définition d’un logarithme

:::definizione{#definizione-logaritmo titolo="Logarithme"}
L’équation $2^x = 8$ a la solution $x = 3$ car $8$ est la troisième puissance de $2$. L’équation $2^x = 3$ a également exactement une solution parce que la fonction $y = 2^x$ augmente et prend chaque valeur positive, comme nous l’avons vu dans le sujet sur les fonctions exponentielles. Cette solution, cependant, n’est pas un entier et ne peut être trouvée mentalement. Un logarithme est le nom donné à un exposant de ce genre.

Soient $a$ et $b$ soient des nombres réels avec $a > 0$, $a \neq 1$ et $b > 0$. Le **logarithme** à la base $a$ de $b$ est l’exposant auquel $a$ doit être élevé pour obtenir $b$ :
$$
\log_a b = x \iff a^x = b .
$$
Le nombre $a$ est appelé **base**, et $b$ est appelé **argumentation** du logarithme. Par exemple, $\log_2 8 = 3$ parce que $2^3 = 8$, $\log_5 \dfrac{1}{25} = -2$ parce que $5^{-2} = \dfrac{1}{25}$, et $\log_9 3 = \dfrac{1}{2}$ parce que $9^{\frac{1}{2}} = \sqrt{9} = 3$. La solution de $2^x = 3$ est donc écrite $x = \log_2 3$ et est environ $1.585$.

::grafico{f="2^x;3" punti="1.585,3,pieno" segmenti="1.585,0,1.585,3" xmin=-3 xmax=4 ymin=-1 ymax=9 legenda="y = 2^x;y = 3" titolo="Le graphique de $2^x$ relie la droite $y = 3$ au point avec la coordonnée horizontale $\log_2 3 \approx 1.585$"}

:::

:::osservazione{#esistenza-logaritmo titolo="Conditions sur la base et l’argument"}
Les trois conditions de la définition garantissent l’existence et l’originalité de l’exposant requis.

- La base est positive car les puissances avec une base négative ne sont pas définis pour tous les exposants réels. Par exemple, $(-4)^{\frac{1}{2}}$ serait $\sqrt{-4}$, ce qui n’est pas un nombre réel.
- La base diffère de $1$ car $1^x = 1$ pour chaque $x$. Par conséquent, l’équation $1^x = 5$ n’a pas de solutions, alors que $1^x = 1$ en a infiniment beaucoup.
- L’argument est positif car, pour $a > 0$, la puissance $a^x$ est positive pour chaque $x$. Ainsi, $\log_2 0$ et $\log_2 (-4)$ ne sont pas définis, car aucune puissance de $2$ n’est égale à $0$ ou $-4$.

La valeur du logarithme lui-même peut être positive, nulle ou négative. Par exemple, $\log_{10} 0.1 = -1$ parce que $10^{-1} = 0.1$.
:::

:::definizione{#logaritmo-naturale-decimale titolo="Logarithmes népériens et décimaux"}
Deux bases se présentent plus souvent que les autres. Le **logarithme népérien** a comme base le nombre $e \approx 2.718$, introduit dans le sujet sur les fonctions exponentielles. Il est écrit $\ln$ :
$$
\ln b = \log_e b .
$$
Le **logarithme commun** a la base $10$ et est écrit $\log_{10}$. Sur une calculatrice, les deux logarithmes correspondent aux touches « ln » et « log ». Par exemple, $\ln e^3 = 3$, $\ln 1 = 0$, $\log_{10} 1000 = 3$ et $\log_{10} 0.01 = -2$.

Les logarithmes communs peuvent être utilisés pour compter les chiffres d’un nombre. Un numéro $N$ avec $100 \leq N < 1000$ a trois chiffres, et son logarithme commun satisfait $2 \leq \log_{10} N < 3$. Par exemple, $\log_{10} 350 \approx 2.544$.
:::

::::teorema{#identita-logaritmiche titolo="Conséquences de la définition"}
Soit $a > 0$ avec $a \neq 1$. Les équivalences suivantes sont établies :
$$
\log_a 1 = 0 ,
\qquad
\log_a a = 1 ,
\qquad
a^{\log_a b} = b \quad \text{pour tout } b > 0 ,
\qquad
\log_a \left( a^x \right) = x \quad \text{pour tout } x \in \mathbb{R} .
$$
Les deux dernières égalités simplifient les expressions contenant une puissance et un logarithme avec la même base. Par exemple, $3^{\log_3 7} = 7$, $e^{\ln 5} = 5$ et $\log_2 2^{10} = 10$. Ils montrent aussi que les fonctions $a^x$ et $\log_a x$ sont inverses les unes des autres, ce qui détermine la courbe représentative de la fonction logarithmique.

:::dimostrazione
Chaque égalité suit en lisant la définition d’un logarithme dans une direction ou dans l’autre. Comme $a^0 = 1$, l’exposant auquel $a$ doit être élevé pour obtenir $1$ est $0$, donc $\log_a 1 = 0$. Comme $a^1 = a$, nous avons $\log_a a = 1$.

Pour la troisième égalité, définissez $x = \log_a b$. Par la définition d’un logarithme, $a^x = b$, et le remplacement de $x$ donne $a^{\log_a b} = b$. Pour la quatrième égalité, l’exposant auquel $a$ doit être élevé pour obtenir $a^x$ est précisément $x$, donc $\log_a \left( a^x \right) = x$.
:::
::::

:::esempio{titolo="Évaluation d’un logarithme à partir de sa définition"}
Pour évaluer $\log_8 32$, trouvez l’exposant $x$ de telle sorte que $8^x = 32$. Écrire les deux puissances avec la même base $2$ :
$$
8^x = 32
\iff
\left( 2^3 \right)^x = 2^5
\iff
2^{3x} = 2^5
\iff
3x = 5 ,
$$
où la dernière étape tient parce que deux puissances avec la même base positive différente de $1$ sont égaux seulement si leurs exposants sont égaux. Par conséquent, $\log_8 32 = \dfrac{5}{3}$.

De même, $\log_{\frac{1}{3}} 27 = -3$ parce que $\left( \dfrac{1}{3} \right)^{-3} = 3^3 = 27$, et $\log_{\sqrt{5}} 125 = 6$ parce que $\left( \sqrt{5} \right)^6 = 5^3 = 125$.
:::

## Propriétés des logarithmes

:::richiamo{titolo="Règles de calcul sur les puissances"}
Pour $a > 0$ et pour $s$, $t$, $r$, nous avons
$$
a^s \cdot a^t = a^{s + t} ,
\qquad
\frac{a^s}{a^t} = a^{s - t} ,
\qquad
\left( a^s \right)^r = a^{r s} .
$$
:::

::::teorema{#logaritmo-prodotto titolo="Le logarithme d’un produit"}
Soit $a > 0$ avec $a \neq 1$, et soit $u > 0$ et $v > 0$. Alors
$$
\log_a (u v) = \log_a u + \log_a v .
$$
Le logarithme d’un produit est donc la somme des logarithmes de ses facteurs. Par exemple, $\log_2 (4 \cdot 8) = \log_2 32 = 5$, et en effet $\log_2 4 + \log_2 8 = 2 + 3 = 5$. Cette règle permet également d’évaluer une somme telle que $\log_6 4 + \log_6 9 = \log_6 36 = 2$ lorsque les logarithmes individuels ne peuvent pas être trouvés mentalement.

:::dimostrazione
L’idée est que les logarithmes sont des exposants, et quand les puissances avec la même base sont multipliés, leurs exposants ajoutent. Définit les valeurs $s = \log_a u$ et $t = \log_a v$. Par la définition d’un logarithme, $u = a^s$ et $v = a^t$, donc
$$
u v = a^s \cdot a^t = a^{s + t}
$$
par la règle du produit pour les puissances. $s + t$ est donc l’exposant auquel $a$ doit être élevé pour obtenir $u v$, c’est-à-dire $\log_a (u v) = s + t = \log_a u + \log_a v$.
:::
::::

::::teorema{#logaritmo-quoziente titolo="Le logarithme d’un quotient"}
Soit $a > 0$ avec $a \neq 1$, et soit $u > 0$ et $v > 0$. Alors
$$
\log_a \frac{u}{v} = \log_a u - \log_a v .
$$
Par exemple, $\log_3 54 - \log_3 2 = \log_3 27 = 3$. La prise de $u = 1$ donne le cas spécial $\log_a \dfrac{1}{v} = -\log_a v$, puisque $\log_a 1 = 0$. Par exemple, $\log_2 \dfrac{1}{32} = -5$.

:::dimostrazione
Avec $s = \log_a u$ et $t = \log_a v$, nous avons $u = a^s$ et $v = a^t$. La règle du quotient pour les puissances donne
$$
\frac{u}{v} = \frac{a^s}{a^t} = a^{s - t} ,
$$
donc $\log_a \dfrac{u}{v} = s - t = \log_a u - \log_a v$.
:::
::::

::::teorema{#logaritmo-potenza titolo="Le logarithme d’une puissance"}
Soit $a > 0$ avec $a \neq 1$, laissez $u > 0$, et soit $r$ un nombre réel. Alors
$$
\log_a \left( u^r \right) = r \log_a u .
$$
L’exposant dans l’argument devient donc un coefficient qui multiplie le logarithme. Par exemple, $\log_2 8^5 = 5 \log_2 8 = 15$ et $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$. Cette règle amène un inconnu d’un exposant, c’est pourquoi elle aide à résoudre des équations exponentielles avec différentes bases.

:::dimostrazione
Avec $s = \log_a u$, nous avons $u = a^s$. Par la règle de la puissance,
$$
u^r = \left( a^s \right)^r = a^{r s} ,
$$
donc $\log_a \left( u^r \right) = r s = r \log_a u$.
:::
::::

:::esempio{titolo="Développer et regrouper des expressions logarithmiques"}
Pour $p > 0$ et $q > 0$, les trois règles nous permettent d’élargir le logarithme suivant :
$$
\begin{aligned}
\log_3 \frac{27 p^2}{\sqrt{q}}
&= \log_3 27 + \log_3 p^2 - \log_3 q^{\frac{1}{2}} \\[6pt]
&= 3 + 2 \log_3 p - \frac{1}{2} \log_3 q .
\end{aligned}
$$
Lire de droite à gauche, les mêmes règles combinent plusieurs logarithmes en un seul :
$$
2 \ln 3 + \ln 5 - \ln 9 = \ln 9 + \ln 5 - \ln 9 = \ln \frac{9 \cdot 5}{9} = \ln 5 .
$$
:::

:::attenzione
Les règles s’appliquent aux produits, quotients et puissances dans l’argument. Il n’existe pas de formule correspondante pour le logarithme d’une somme. Par exemple,
$$
\log_2 (2 + 6) = \log_2 8 = 3 ,
\qquad
\log_2 2 + \log_2 6 = \log_2 12 \approx 3.585 ,
$$
donc $\log_2 (2 + 6) \neq \log_2 2 + \log_2 6$. De même, le quotient de deux logarithmes diffère du logarithme de leur quotient parce que $\dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$, alors que $\log_2 \dfrac{8}{4} = 1$.
:::

:::osservazione{#proprieta-e-dominio titolo="Règles de calcul et conditions sur les arguments des logarithmes"}
Les règles s’appliquent lorsque *tous* les arguments en jeu sont positifs. Lorsque les arguments contiennent un inconnu, les deux expressions dans une identité peuvent avoir des domaines différents.

- L’expression $\ln \left( x^2 \right)$ est définie pour chaque $x \neq 0$, alors que $2 \ln x$ est définie uniquement pour $x > 0$. Pour $x \neq 0$ l’égalité correcte est $\ln \left( x^2 \right) = 2 \ln |x|$ parce que $x^2 = |x|^2$ et $|x| > 0$.
- L’expression $\ln \big( (x - 1)(x - 2) \big)$ est définie pour $x < 1$ ou $x > 2$, alors que $\ln (x - 1) + \ln (x - 2)$ est définie uniquement pour $x > 2$.

L’application d’une règle qui élargit le domaine d’une équation peut introduire des solutions que l’équation originale n’a pas. Pour cette raison, la première étape pour résoudre les équations logarithmiques est d’écrire les conditions du domaine.
:::

## Changement de base

::::teorema{#cambiamento-base titolo="La formule de changement de base"}
Les calculatrices scientifiques ne fournissent généralement que des logarithmes aux bases $e$ et $10$. La formule suivante nous permet de calculer un logarithme dans n’importe quelle base en utilisant des logarithmes dans une base différente.

Soient $a$ et $c$ des nombres positifs différents de $1$, et laissez $b > 0$. Alors
$$
\log_a b = \frac{\log_c b}{\log_c a} .
$$
Par exemple,
$$
\log_2 3 = \frac{\ln 3}{\ln 2} \approx \frac{1.0986}{0.6931} \approx 1.585 ,
\qquad
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3} ,
$$
et le deuxième résultat est d’accord avec celui obtenu à partir de la définition.

:::dimostrazione
L’idée est de prendre le logarithme pour baser $c$ des deux côtés de l’égalité définissant $\log_a b$. Réglez $x = \log_a b$, donc $a^x = b$. Les deux membres sont des nombres positifs égaux et ont donc le même logarithme que la base $c$ :
$$
\log_c \left( a^x \right) = \log_c b .
$$
Par la règle de puissance pour les logarithmes, le côté gauche est $x \log_c a$, donc $x \log_c a = \log_c b$. Comme $a \neq 1$, nous avons $\log_c a \neq 0$, car le seul nombre dont le logarithme est zéro est $1$. Nous pouvons donc diviser par $\log_c a$ pour obtenir $x = \dfrac{\log_c b}{\log_c a}$.
:::
::::

:::esempio{titolo="Conséquences de la formule de changement de base"}
- Si nous avons également $b \neq 1$, alors prendre $c = b$ donne $\log_a b = \dfrac{\log_b b}{\log_b a} = \dfrac{1}{\log_b a}$. Par exemple, $\log_4 2 = \dfrac{1}{\log_2 4} = \dfrac{1}{2}$.
- Une base réciproque donne $\log_{\frac{1}{a}} b = \dfrac{\log_a b}{\log_a \frac{1}{a}} = -\log_a b$ parce que $\log_a \dfrac{1}{a} = -1$. Par exemple, $\log_{\frac{1}{2}} 8 = -3$.
- Quand la base est une puissance, nous avons $\log_{a^2} b = \dfrac{\log_a b}{\log_a a^2} = \dfrac{1}{2} \log_a b$. Par exemple, $\log_9 x = \dfrac{1}{2} \log_3 x$ pour $x > 0$.

La dernière égalité aide à résoudre les équations contenant des logarithmes avec différentes bases. L’équation $\log_3 x + \log_9 x = 3$, avec $x > 0$, devient
$$
\log_3 x + \frac{1}{2} \log_3 x = 3
\iff
\frac{3}{2} \log_3 x = 3
\iff
\log_3 x = 2 ,
$$
donc $x = 3^2 = 9$.
:::

## La fonction logarithmique

:::richiamo{titolo="Fonction exponentielle"}
Soit $a > 0$ avec $a \neq 1$. La fonction $y = a^x$ a le domaine $\mathbb{R}$ et l’image $(0, +\infty)$. Son graphique passe par $(0, 1)$, et la fonction augmente strictement si $a > 1$ et diminue strictement si $0 < a < 1$.
:::

:::definizione{#funzione-logaritmica titolo="Fonction logarithmique"}
Puisque $y = a^x$ est strictement monotone et prend chaque valeur positive, pour chaque $x > 0$, il y a exactement un exposant $y$ tel que $a^y = x$, à savoir $y = \log_a x$. La fonction
$$
y = \log_a x , \qquad x > 0 ,
$$
est appelé la **fonction logarithmique** avec la base $a$ et est la **fonction réciproque** de $y = a^x$. Le point $(p, q)$ se trouve sur la courbe représentative de la fonction exponentielle si et seulement si le point $(q, p)$ se trouve sur le graphique du logarithme. L’échange des coordonnées reflète un point à travers le bisecteur $y = x$, de sorte que les deux graphiques sont des reflets l’un de l’autre à travers cette droite.

Par exemple, $(3, 8)$ se trouve sur le graphique de $2^x$, donc $(8, 3)$ se trouve sur le graphique de $\log_2 x$. Interchanger les colonnes du tableau pour $2^x$ donne les valeurs
$$
\log_2 \frac{1}{4} = -2 ,
\quad
\log_2 \frac{1}{2} = -1 ,
\quad
\log_2 1 = 0 ,
\quad
\log_2 2 = 1 ,
\quad
\log_2 4 = 2 ,
\quad
\log_2 8 = 3 .
$$

::grafico{f="2^x;log(x)/log(2);x" punti="1,2,pieno;2,1,pieno" segmenti="1,2,2,1" xmin=-4 xmax=6 ymin=-4 ymax=6 uguale=1 legenda="y = 2^x;y = \log_2 x;y = x" titolo="Les graphiques de $2^x$ et $\log_2 x$ sont des reflets les uns des autres à travers la droite $y = x$. Le point $(1, 2)$ sur le premier correspond à $(2, 1)$ sur le second"}

:::

::::teorema{#proprieta-funzione-logaritmica titolo="Propriétés de la fonction logarithmique"}
Soit $a > 0$ avec $a \neq 1$. La fonction $y = \log_a x$ possède les propriétés suivantes.

- Son domaine est $(0, +\infty)$ et sa image est $\mathbb{R}$.
- Son graphique passe par $(1, 0)$ et $(a, 1)$.
- Si $a > 1$, la fonction est **augmentation stricte**. Il est négatif pour $0 < x < 1$ et positif pour $x > 1$.
- Si $0 < a < 1$, la fonction est **baisse stricte**. Il est positif pour $0 < x < 1$ et négatif pour $x > 1$.
- L’axe $y$ est un asymptote vertical. $x$ approche de $0$ depuis la droite, $\log_a x$ tend vers $-\infty$ si $a > 1$ et à $+\infty$ si $0 < a < 1$.

Comme $\log_{\frac{1}{a}} x = -\log_a x$, les graphiques de $\log_a x$ et $\log_{\frac{1}{a}} x$ sont des reflets les uns des autres à travers l’axe $x$. Par exemple, $\log_2 4 = 2$ et $\log_{\frac{1}{2}} 4 = -2$.

::grafico{f="log(x)/log(2);log(x)/log(0.5)" punti="1,0,pieno;2,1,pieno;2,-1,pieno" asintoti="x=0" xmin=-1 xmax=8 ymin=-4 ymax=4 legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="Avec la base $2$, le logarithme augmente, et avec la base $\dfrac{1}{2}$, il diminue. Les deux graphiques passent par $(1, 0)$ et ont l’axe $y$ comme asymptote"}

:::dimostrazione
Le domaine et la portée du logarithme sont la portée et le domaine de la fonction exponentielle parce que les deux fonctions sont inverses les unes des autres. Les deux points suivent les $\log_a 1 = 0$ et $\log_a a = 1$.

Pour prouver la monotonicité, l’idée est de comparer deux arguments en les écrivant comme des puissances de $a$. Soit $a > 1$ et laisser $0 < x_1 < x_2$. Réglez $y_1 = \log_a x_1$ et $y_2 = \log_a x_2$, donc $x_1 = a^{y_1}$ et $x_2 = a^{y_2}$. Si $y_1 \geq y_2$, alors parce que $a^x$ augmente, nous aurions $a^{y_1} \geq a^{y_2}$, c’est-à-dire $x_1 \geq x_2$, contredisant l’hypothèse. Par conséquent, $y_1 < y_2$, et la fonction est strictement croissante. Pour $0 < a < 1$, le même argument utilise une fonction exponentielle décroissante.

Le signe est issu de la monotonicité. Pour $a > 1$ et $x > 1$, nous avons $\log_a x > \log_a 1 = 0$, et pour $0 < x < 1$, nous avons $\log_a x < 0$.
:::
::::

:::osservazione{titolo="Le logarithme grandit lentement"}
Pour $a > 1$, le logarithme augmente, mais ses valeurs augmentent très lentement. Par exemple, $\log_{10} x$ n’est égal à $6$ que lorsque $x = 1\,000\,000$. C’est pourquoi les logarithmes sont utiles pour représenter des quantités qui s’étendent sur de nombreux ordres de grandeur.

Un nombre naturel $N$ avec des chiffres $k$ satisfait $10^{k - 1} \leq N < 10^k$, donc $k - 1 \leq \log_{10} N < k$. Par exemple,
$$
\log_{10} 2^{100} = 100 \log_{10} 2 \approx 30.1 ,
$$
$2^{100}$ a donc des chiffres $31$.
:::

## Graphiques obtenus par transformations

:::teorema{#trasformazioni-grafico titolo="Transformer le graphique du logarithme"}
À partir du graphique de $y = \log_a x$, nous obtenons des graphiques d’autres fonctions par les transformations géométriques utilisées pour les fonctions exponentielles.

- $y = \log_a (x - h)$ donne un décalage horizontal par $h$. Le domaine devient $x > h$ et l’asymptote devient $x = h$.
- $y = \log_a x + k$ donne un décalage vertical par $k$.
- $y = -\log_a x$ donne une réflexion à travers l’axe $x$.
- $y = \log_a (-x)$ donne une réflexion à travers l’axe $y$. Le domaine devient $x < 0$.
- $y = \left| \log_a x \right|$ reflète la partie du graphique située sous l’axe $x$ vers le haut sur l’axe.
- $y = \log_a |x|$ a le domaine $x \neq 0$ et son graphique est symétrique à propos de l’axe $y$.

Ces graphiques montrent le signe d’une fonction et le nombre de solutions d’une équation. Par exemple, $y = \log_2 (4x)$ peut être écrit $y = \log_2 4 + \log_2 x = 2 + \log_2 x$, de sorte que son graphique est le graphique de $\log_2 x$ déplacé vers le haut par $2$.
:::

:::esempio{titolo="Un logarithme décalé"}
Le graphique de $y = \log_2 (x + 3) - 1$ est obtenu en déplaçant le graphique de $\log_2 x$ par des unités de $3$ vers la gauche et $1$ vers le bas. Le domaine est $x > -3$ et l’asymptote est la droite $x = -3$. Le graphique se croise dans l’axe $x$ où
$$
\log_2 (x + 3) = 1
\iff
x + 3 = 2
\iff
x = -1 ,
$$
et croise l’axe $y$ au point avec la coordonnée verticale $\log_2 3 - 1 \approx 0.585$.

::grafico{f="log(x+3)/log(2)-1;log(x)/log(2)" punti="-1,0,pieno;0,0.585,pieno" asintoti="x=-3" xmin=-4 xmax=6 ymin=-4 ymax=4 legenda="y = \log_2 (x + 3) - 1;y = \log_2 x" titolo="Le graphique de $\log_2 (x + 3) - 1$ est le graphique de $\log_2 x$ décalés $3$ vers la gauche et $1$ vers le bas. Son asymptote est $x = -3$"}

:::

:::esempio{titolo="Le logarithme d’une valeur absolue et la valeur absolue d’un logarithme"}
La fonction $y = \ln |x|$ est définie pour $x \neq 0$. Pour $x > 0$, il coïncide avec $\ln x$. De plus, $\ln |-x| = \ln |x|$, donc le graphique est symétrique sur l’axe $y$ et passe par $(1, 0)$ et $(-1, 0)$.

::grafico{f="log(x);log(-x)" punti="1,0,pieno;-1,0,pieno" asintoti="x=0" xmin=-5 xmax=5 ymin=-4 ymax=3 legenda="y = \ln x,\ x > 0;y = \ln (-x),\ x < 0" titolo="Le graphique de $\ln |x|$ est constitué du graphique de $\ln x$ pour $x > 0$ et de sa réflexion sur l’axe $y$ pour $x < 0$"}

La fonction $y = |\ln x|$ est définie pour $x > 0$. Pour $x \geq 1$ nous avons $\ln x \geq 0$, donc $|\ln x| = \ln x$. Pour $0 < x < 1$, nous avons $\ln x < 0$, donc $|\ln x| = -\ln x$ et le graphique est réfléchi vers le haut sur l’axe $x$. Sa valeur minimale est $0$, atteinte à $x = 1$.

::grafico{f="abs(log(x))" punti="1,0,pieno" asintoti="x=0" xmin=-1 xmax=6 ymin=-1 ymax=4 titolo="Le graphique de $|\ln x|$ reflète la partie de $\ln x$ avec $0 < x < 1$ vers le haut sur l’axe $x$"}

:::

## Domaines de définition de fonctions contenant des logarithmes

:::teorema{#condizioni-esistenza titolo="Conditions de domaine pour une expression logarithmique"}
Une expression contenant des logarithmes est définie pour les valeurs de $x$ qui satisfont aux conditions suivantes *simultanément* :

- l’argument de chaque logarithme est strictement positif ;
- si la base contient $x$, la base est positive et différente de $1$ ;
- Chaque dénominateur diffère de $0$ et chaque radicande d’une racine d’index pair est supérieure ou égale à $0$.

Écrire les conditions comme un système. Le domaine est la solution de ce système. Par exemple, $f(x) = \ln \left( 4 - x^2 \right) + \log_3 x$ nécessite
$$
\begin{cases}
4 - x^2 > 0 \\[4pt]
x > 0
\end{cases}
\iff
\begin{cases}
-2 < x < 2 \\[4pt]
x > 0
\end{cases}
\iff
0 < x < 2 ,
$$
donc le domaine est $(0, 2)$.
:::

:::esempio{titolo="Une base qui contient l’inconnue"}
La fonction $f(x) = \log_x (6 - x)$ a sa variable dans la base. Les conditions sont les suivantes :
$$
\begin{cases}
x > 0 \\[4pt]
x \neq 1 \\[4pt]
6 - x > 0
\end{cases}
\iff
\begin{cases}
x > 0 \\[4pt]
x \neq 1 \\[4pt]
x < 6
\end{cases}
$$
donc le domaine est $(0, 1) \cup (1, 6)$. Par exemple, $f(2) = \log_2 4 = 2$.

La fonction $g(x) = \sqrt{\ln x}$ nécessite plutôt $x > 0$ et $\ln x \geq 0$. Puisque le logarithme népérien augmente et que $\ln 1 = 0$, la seconde condition est équivalente à $x \geq 1$, le domaine est donc $[1, +\infty)$.
:::

## Équations logarithmiques

:::teorema{#equazioni-elementari titolo="Équations logarithmiques élémentaires"}
Une **équation logarithmique** est une équation dans laquelle l’inconnu apparaît dans l’argument ou la base d’un logarithme. Sa forme la plus simple est $\log_a f(x) = c$, avec $a > 0$, $a \neq 1$ et un nombre réel $c$. Par la définition du logarithme,
$$
\log_a f(x) = c
\iff
f(x) = a^c .
$$
Dans ce cas, chaque solution satisfait à la condition de domaine $f(x) > 0$ car $a^c > 0$. Par exemple,
$$
\log_3 (2x + 1) = 2
\iff
2x + 1 = 9
\iff
x = 4 .
$$
:::

::::teorema{#equazioni-stessa-base titolo="Logarithmes égaux avec la même base"}
Soit $a > 0$ avec $a \neq 1$. Pour les valeurs de $x$ pour lesquelles $f(x) > 0$ et $g(x) > 0$, nous avons
$$
\log_a f(x) = \log_a g(x)
\iff
f(x) = g(x) .
$$
Le théorème donne la méthode suivante pour résoudre les équations logarithmiques.

1. Écrire les conditions du domaine comme système et déterminer le domaine de l’équation.
2. Utiliser les règles logarithmiques pour écrire l’équation dans la forme $\log_a A(x) = \log_a B(x)$.
3. Résoudre l’équation $A(x) = B(x)$.
4. Ne conservez que les solutions dans le domaine.

:::dimostrazione
L’idée est qu’une fonction strictement monotone prend des valeurs différentes à différents points. Si $f(x) = g(x)$, les deux logarithmes ont le même argument et sont donc égaux. Inversement, si $f(x) \neq g(x)$, par exemple $f(x) < g(x)$, alors parce que $\log_a$ est strictement monotone, nous avons $\log_a f(x) \neq \log_a g(x)$. Par conséquent, les logarithmes ne sont égaux que lorsque leurs arguments sont égaux.
:::
::::

:::esempio{titolo="Une équation avec la somme de deux logarithmes"}
Résoudre $\log_2 (x + 2) + \log_2 (x - 1) = 2$. Les conditions du domaine sont
$$
\begin{cases}
x + 2 > 0 \\[4pt]
x - 1 > 0
\end{cases}
\iff
x > 1 .
$$
Pour $x > 1$ les deux arguments sont positifs, donc nous pouvons appliquer la règle du produit et écrire $2 = \log_2 4$ :
$$
\log_2 \big( (x + 2)(x - 1) \big) = \log_2 4
\iff
x^2 + x - 2 = 4
\iff
x^2 + x - 6 = 0 .
$$
Les solutions de $x^2 + x - 6 = 0$ sont $x = 2$ et $x = -3$. Seul $x = 2$ satisfait $x > 1$, donc l’équation a la solution unique $x = 2$. En effet, $\log_2 4 + \log_2 1 = 2 + 0 = 2$.
:::

:::attenzione
Sans les conditions de domaine, nous accepterions également $x = -3$, ce qui n’est pas une solution, car chez $x = -3$, les expressions $\log_2 (-1)$ et $\log_2 (-4)$ ne sont pas définies. L’équation $(x + 2)(x - 1) = 4$ a plus de solutions que l’équation originale, car $\log_2 \big( (x + 2)(x - 1) \big)$ est également défini pour $x < -2$, où les logarithmes séparés ne sont pas définis.
:::

:::esempio{#equazioni-sostituzione titolo="Résoudre les équations par substitution"}
Lorsque l’inconnu n’apparaît que dans le même logarithme, remplacez ce logarithme par une nouvelle variable. Dans l’équation
$$
\left( \log_2 x \right)^2 - \log_2 x - 2 = 0 ,
\qquad
x > 0 ,
$$
définir $t = \log_2 x$ pour obtenir $t^2 - t - 2 = 0$, avec les solutions $t = 2$ et $t = -1$. Puis retourner à l’original inconnu $x$ :
$$
\log_2 x = 2 \iff x = 4 ,
\qquad
\log_2 x = -1 \iff x = \frac{1}{2} .
$$
Les deux valeurs sont positives, de sorte que les solutions sont $x = 4$ et $x = \dfrac{1}{2}$.
:::

:::osservazione{#metodo-grafico titolo="Résoudre les équations graphiquement"}
L’équation $\log_2 x = 3 - x$ contient l’inconnu à la fois à l’intérieur de l’argument d’un logarithme et à l’extérieur. Les méthodes précédentes ne le résolvent pas. Ses solutions sont les coordonnées horizontales des points communs aux graphiques de $y = \log_2 x$ et $y = 3 - x$. Le premier graphique est en augmentation et le second décroissante, donc ils se rencontrent au plus une fois. Pour $x = 2$, nous avons $\log_2 2 = 1$ et $3 - 2 = 1$, donc $x = 2$ est la solution unique.

::grafico{f="log(x)/log(2);3-x" punti="2,1,pieno" segmenti="2,0,2,1" xmin=-1 xmax=6 ymin=-3 ymax=4 legenda="y = \log_2 x;y = 3 - x" titolo="Le graphique croissant de $\log_2 x$ et la droite décroissante $y = 3 - x$ ne se rencontrent qu’à $(2, 1)$"}

Lorsqu’une solution ne peut être trouvée par essai, le graphique indique le nombre de solutions et les intervalles qui les contiennent. Des valeurs approximatives peuvent alors être trouvées avec une calculatrice.
:::

## Résoudre des équations exponentielles avec des logarithmes

:::teorema{#esponenziali-con-logaritmi titolo="Résoudre des équations exponentielles avec des logarithmes"}
Soit $a > 0$ avec $a \neq 1$. Si $b > 0$, alors par la définition d’un logarithme,
$$
a^{f(x)} = b
\iff
f(x) = \log_a b .
$$
Si $b \leq 0$, l’équation n’a pas de solution parce que $a^{f(x)} > 0$. Par exemple,
$$
3^{x - 1} = 5
\iff
x - 1 = \log_3 5
\iff
x = 1 + \log_3 5 \approx 2.465 .
$$
Lorsque les deux membres sont des puissances avec des bases différentes, $a^{f(x)} = c^{g(x)}$, ils sont tous deux positifs, donc nous prenons le logarithme népérien des deux côtés. La règle de puissance pour les logarithmes donne
$$
f(x) \ln a = g(x) \ln c .
$$
:::

:::esempio{titolo="Deux bases différentes"}
Résoudre $2^{x + 1} = 5^x$. Prendre le logarithme népérien des deux côtés donne
$$
\begin{aligned}
(x + 1) \ln 2 &= x \ln 5 \\[6pt]
x \ln 5 - x \ln 2 &= \ln 2 \\[6pt]
x \left( \ln 5 - \ln 2 \right) &= \ln 2 .
\end{aligned}
$$
Comme $\ln 5 - \ln 2 = \ln \dfrac{5}{2} > 0$, nous pouvons diviser pour obtenir
$$
x = \frac{\ln 2}{\ln \frac{5}{2}} \approx 0.756 .
$$
:::

:::esempio{titolo="Changement de variable à l’aide d’une exponentielle"}
Dans l’équation $e^{2x} - e^x - 6 = 0$, définissez $t = e^x$, avec $t > 0$, et observez que $e^{2x} = \left( e^x \right)^2 = t^2$. Cela donne
$$
t^2 - t - 6 = 0
\iff
(t - 3)(t + 2) = 0 ,
$$
avec les solutions $t = 3$ et $t = -2$. La valeur $t = -2$ ne satisfait pas $t > 0$ car un exponentiel est toujours positif. Cela laisse $e^x = 3$, donc l’équation a la solution unique $x = \ln 3$.
:::

:::esempio{titolo="Demi-vie et temps de doublement"}
Dans les modèles de désintégration, la quantité présente au moment $t$ est $N(t) = N_0 e^{-k t}$, où $N_0$ est la quantité initiale et $k > 0$ est une constante dans le modèle. Le **demi-vie** $T$ est le temps après lequel $N(T) = \dfrac{N_0}{2}$ :
$$
e^{-k T} = \frac{1}{2}
\iff
-k T = \ln \frac{1}{2} = -\ln 2
\iff
T = \frac{\ln 2}{k} .
$$
Avec $k = 0.05$ par an, la demi-vie est de $T = \dfrac{\ln 2}{0.05} \approx 13.9$ ans. De même, le montant tombe à $10\%$ de sa valeur initiale après $\dfrac{\ln 10}{0.05} \approx 46.1$ ans.

Pour un capital investi à un taux d’intérêt annuel composé de $2\%$, le solde après $t$ ans est de $C_0 \cdot 1.02^t$. Le solde double quand $1.02^t = 2$, c’est-à-dire après $t = \dfrac{\ln 2}{\ln 1.02} \approx 35.0$ ans.
:::

## Inéquations logarithmiques et exponentielles

::::teorema{#disequazioni-logaritmiche titolo="Inéquations logarithmiques"}
Soit $a > 0$ avec $a \neq 1$, et soit $f(x) > 0$ et $g(x) > 0$.

- Si $a > 1$, alors $\log_a f(x) < \log_a g(x) \iff f(x) < g(x)$, donc la direction de l’inégalité **est conservé**.
- Si $0 < a < 1$, alors $\log_a f(x) < \log_a g(x) \iff f(x) > g(x)$, donc la direction de l’inégalité **est inversé**.

Il en va de même pour $\leq$, $>$ et $\geq$. Pour résoudre une inégalité logarithmique, écrivez un système contenant les conditions du domaine et l’inégalité entre les arguments. Par exemple, puisque $3 = \log_2 8$,
$$
\log_2 (x - 1) \leq 3
\iff
\begin{cases}
x - 1 > 0 \\[4pt]
x - 1 \leq 8
\end{cases}
\iff
1 < x \leq 9 .
$$

::grafico{f="log(x-1)/log(2);3" punti="9,3,pieno;9,0,pieno;1,0,vuoto" segmenti="9,0,9,3" asintoti="x=1" xmin=-1 xmax=11 ymin=-3 ymax=5 legenda="y = \log_2 (x - 1);y = 3" titolo="Le graphique de $\log_2 (x - 1)$ se trouve en dessous ou sur la droite $y = 3$ pour $1 < x \leq 9$"}

:::dimostrazione
Soit $a > 1$. Si $f(x) < g(x)$, alors puisque $\log_a$ est strictement croissante, nous avons $\log_a f(x) < \log_a g(x)$. Si au contraire $f(x) \geq g(x)$, le même raisonnement donne $\log_a f(x) \geq \log_a g(x)$. Par conséquent, l’inégalité entre les logarithmes tient précisément quand l’inégalité entre leurs arguments. Pour $0 < a < 1$, le logarithme est en train de diminuer strictement, et le même raisonnement donne des inégalités dans la direction opposée.
:::
::::

:::esempio{titolo="Une base inférieure à 1"}
Résoudre $\log_{\frac{1}{3}} (x + 2) \geq -1$. Puisque $-1 = \log_{\frac{1}{3}} 3$ et la base sont inférieures à $1$, la direction inverse :
$$
\begin{cases}
x + 2 > 0 \\[4pt]
x + 2 \leq 3
\end{cases}
\iff
\begin{cases}
x > -2 \\[4pt]
x \leq 1
\end{cases}
\iff
-2 < x \leq 1 .
$$
:::

:::attenzione
La condition du domaine appartient aussi au système pour une inégalité. Le fait de ne résoudre que $x + 2 \leq 3$ donnerait $x \leq 1$, qui comprend, par exemple, $x = -5$. A cette valeur, l’argument $x + 2 = -3$ est négatif, et $\log_{\frac{1}{3}} (-3)$ est indéfini.
:::

:::teorema{#disequazioni-esponenziali titolo="Résoudre des inéquations exponentielles à l’aide de logarithmes"}
Soit $a > 0$ avec $a \neq 1$ et laisser $b > 0$.

- Si $a > 1$, alors $a^{f(x)} > b \iff f(x) > \log_a b$.
- Si $0 < a < 1$, alors $a^{f(x)} > b \iff f(x) < \log_a b$.

La règle découle de l’application de la fonction logarithmique monotone avec la base $a$ aux deux côtés positifs de l’inégalité. Si $b \leq 0$, l’inégalité $a^{f(x)} > b$ détient pour chaque $x$ dans le domaine de $f$ parce que $a^{f(x)} > 0$, et l’inégalité $a^{f(x)} < b$ n’a pas de solutions. Par exemple,
$$
5^x > 2 \iff x > \log_5 2 \approx 0.431 ,
\qquad
\left( \frac{1}{2} \right)^x \geq 3 \iff x \leq \log_{\frac{1}{2}} 3 = -\log_2 3 .
$$
:::

:::esempio{titolo="Inéquation comportant des bases différentes"}
Résoudre $3^x < 2^{x + 1}$. Les deux membres sont positifs et le logarithme népérien augmente, de sorte que l’inégalité est équivalente à
$$
\begin{aligned}
x \ln 3 &< (x + 1) \ln 2 \\[6pt]
x \left( \ln 3 - \ln 2 \right) &< \ln 2 .
\end{aligned}
$$
Le coefficient $\ln 3 - \ln 2 = \ln \dfrac{3}{2}$ est positif car $\dfrac{3}{2} > 1$, donc la division conserve la direction :
$$
x < \frac{\ln 2}{\ln \frac{3}{2}} \approx 1.710 .
$$
:::

:::esempio{titolo="Un produit de logarithmes"}
Résoudre $\ln x \cdot \log_2 (3 - x) > 0$. Les conditions de domaine $x > 0$ et $3 - x > 0$ donnent le domaine $0 < x < 3$. Examiner le signe de chaque facteur dans le domaine :

- $\ln x > 0 \iff x > 1$;
- $\log_2 (3 - x) > 0 \iff 3 - x > 1 \iff x < 2$.

| | $0 < x < 1$ | $1 < x < 2$ | $2 < x < 3$ |
| --- | --- | --- | --- |
| $\ln x$ | $-$ | $+$ | $+$ |
| $\log_2 (3 - x)$ | $+$ | $+$ | $-$ |
| produit | $-$ | $+$ | $-$ |

Le produit est positif lorsque les facteurs ont le même signe, donc la solution est $1 < x < 2$. Aux points $x = 1$ et $x = 2$, le produit est égal à $0$, de sorte que ces points sont exclus.
:::

## Applications au pH, aux décibels et à l’échelle de Richter

:::definizione{#ph titolo="Le pH d’une solution"}
Dans une solution aqueuse, la concentration d’ions hydrogène, mesurée en moles par litre et indiquée par $\left[ \mathrm{H}^+ \right]$, varie d’environ $1$ à environ $10^{-14}$. Pour travailler avec des nombres plus simples, nous utilisons **pH** :
$$
\mathrm{pH} = -\log_{10} \left[ \mathrm{H}^+ \right] ,
\qquad
\text{et donc}
\qquad
\left[ \mathrm{H}^+ \right] = 10^{-\mathrm{pH}} .
$$
L’eau pure à $25\,°\mathrm{C}$ a $\left[ \mathrm{H}^+ \right] = 10^{-7}$ mol/L, donc son pH est de $7$. Une solution dont le pH est inférieur à $7$ est appelée acide, et une solution dont le pH est supérieur à $7$ est appelée basique. Par exemple, avec $\left[ \mathrm{H}^+ \right] = 2 \cdot 10^{-5}$ mol/L nous avons
$$
\mathrm{pH} = -\left( \log_{10} 2 + \log_{10} 10^{-5} \right) = 5 - \log_{10} 2 \approx 4.70 .
$$
Par la règle du produit, multiplier la concentration par $10$ réduit le pH par $1$.
:::

:::definizione{#decibel titolo="Niveau d’intensité sonore"}
L’intensité $I$ d’un son est mesurée en $\mathrm{W/m^2}$. L’oreille humaine perçoit des intensités allant de $I_0 = 10^{-12}\ \mathrm{W/m^2}$, le seuil de l’audition, à environ $1\ \mathrm{W/m^2}$. Le **niveau d’intensité sonore** est mesuré en décibels (dB) et est donné par
$$
L = 10 \log_{10} \frac{I}{I_0} .
$$
Par exemple, $I = 10^{-6}\ \mathrm{W/m^2}$ donne $L = 10 \log_{10} 10^{6} = 60$ dB. Par la règle du quotient, deux sons avec intensités $I_1$ et $I_2$ ont des niveaux qui diffèrent par
$$
L_2 - L_1 = 10 \log_{10} \frac{I_2}{I_1} .
$$
Si l’intensité est multipliée par $10$, le niveau augmente par $10$ dB. Si l’intensité double, le niveau augmente de $10 \log_{10} 2 \approx 3$ dB.
:::

:::definizione{#scala-richter titolo="Magnitude d’un séisme"}
Sur l’échelle de Richter, la **norme** d’un tremblement de terre est
$$
M = \log_{10} \frac{A}{A_0} ,
$$
où $A$ est l’amplitude maximale enregistrée par un sismographe à une distance de référence de l’épicentre, et $A_0$ est une amplitude de référence fixe. Pour deux tremblements de terre, la règle du quotient donne
$$
M_2 - M_1 = \log_{10} \frac{A_2}{A_1} ,
$$
Ainsi, une augmentation de norme de $1$ multiplie l’amplitude par $10$. Un tremblement de terre de norme $5$ a une amplitude $10^2 = 100$ fois celle d’un tremblement de terre de norme $3$.

L’énergie $E$ libérée, en joules, est liée à l’ampleur par la relation Gutenberg–Richter $\log_{10} E = 4.8 + 1.5\, M$. Une augmentation de norme de $1$ multiplie donc l’énergie de $10^{1.5} \approx 31.6$.
:::

:::osservazione{titolo="Ce que les échelles logarithmiques ont en commun"}
Sur les trois échelles, le logarithme transforme les rapports entre les quantités en différences entre les valeurs d’échelle. Multiplier la quantité par $10$ ajoute une quantité fixe sur l’échelle, à savoir $-1$ pour le pH, $10$ dB pour le niveau sonore et $1$ pour l’amplitude. C’est pourquoi les échelles logarithmiques sont utilisées pour des quantités allant de très petites à très grandes valeurs.
:::
