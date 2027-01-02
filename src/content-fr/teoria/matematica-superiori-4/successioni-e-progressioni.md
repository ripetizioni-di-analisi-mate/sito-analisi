---
titolo: "Suites numériques, arithmétiques et géométriques"
sommario: "Définir une suite par une formule explicite ou par récurrence, étudier sa monotonie et déterminer si elle est bornée. Raisonner par récurrence et calculer le terme général, des sommes et des produits de termes de suites arithmétiques et géométriques. Appliquer ces outils aux intérêts, aux paiements échelonnés et à la géométrie, puis calculer la somme d’une série géométrique de raison strictement inférieure à 1 en valeur absolue."
---

## Suites numériques

:::definizione{#successione titolo="Suite numérique"}
Une **suite** numérique est une règle qui attribue un nombre réel à chaque nombre naturel $n$ à partir d’un index de départ donné vers l’avant. Nous indiquons ce nombre réel par $a_n$. Le numéro $n$ est appelé *indice* et donne la position. Le nombre $a_n$ est appelé **terme** en position $n$, ou $n$-ème terme, et est la valeur dans cette position. La séquence est indiquée par $(a_n)$ ou en listant les termes dans l’ordre, $a_1, a_2, a_3, \ldots$ Dans ce chapitre, l’index commence par $1$, sauf indication contraire d’un problème.

Une séquence est donc une fonction dont le domaine est les nombres naturels. Par exemple, la séquence de nombres impairs attribue à $1$ le nombre $1$, à $2$ le nombre $3$, à $3$ le nombre $5$, et ainsi de suite. Le terme en position $10$ est $19$.
:::

:::definizione{#termine-generale titolo="Terme général"}
Une séquence est spécifiée par son **terme général** lorsqu’une formule donne $a_n$ en fonction de $n$. Avec cette formule, chaque terme est trouvé directement en remplaçant $n$ par la position du terme, sans avoir à connaître les termes précédents.

Pour la séquence des nombres impairs, le terme général est $a_n = 2n - 1$, et le terme en position $50$ est $a_{50} = 2 \cdot 50 - 1 = 99$. Pour $a_n = \dfrac{n}{n + 1}$, les premiers termes sont
$$
a_1 = \frac{1}{2}, \qquad a_2 = \frac{2}{3}, \qquad a_3 = \frac{3}{4}, \qquad a_4 = \frac{4}{5} ,
$$
et le terme en position $99$ est $a_{99} = \dfrac{99}{100}$.
:::

:::definizione{#successione-ricorsiva titolo="Suite définie par récurrence"}
Une séquence est définie **par une récurrence**, ou récursivement, lorsque son premier terme ou ses premiers termes sont spécifiés avec une règle pour trouver chaque terme ultérieur des précédents. Pour trouver $a_{10}$, nous devons calculer tous les termes de $a_1$ à $a_9$ dans l’ordre.

Par exemple, la séquence
$$
\begin{cases}
a_1 = 3 \\[4pt]
a_{n+1} = 2a_n - 1
\end{cases}
$$
a les termes $a_2 = 2 \cdot 3 - 1 = 5$, $a_3 = 2 \cdot 5 - 1 = 9$ et $a_4 = 2 \cdot 9 - 1 = 17$. Les deux conditions du système sont nécessaires parce que la règle ne précise pas à elle seule le numéro de départ. Dans ce cas, chaque terme est $1$ plus qu’une puissance de $2$, donnant le terme général $a_n = 2^n + 1$. Le principe de l’induction le vérifie pour chaque $n$.
:::

:::esempio{titolo="Suite de Fibonacci"}
La séquence **Fibonacci** est définie en spécifiant les deux premiers termes et une règle qui utilise les deux termes précédents :
$$
\begin{cases}
F_1 = 1 \\[4pt]
F_2 = 1 \\[4pt]
F_{n+2} = F_{n+1} + F_n
\end{cases}
$$
Chaque terme est donc la somme des deux termes précédents. Les premiers termes sont $1, 1, 2, 3, 5, 8, 13, 21, 34$. Par exemple, $F_7 = F_6 + F_5 = 8 + 5 = 13$. Il existe une formule pour le terme général qui contient $\sqrt{5}$ et est étudié au collège. Les termes sont calculés plus rapidement en utilisant la récurrence.
:::

:::definizione{#grafico-successione titolo="Représentation graphique d’une suite"}
La **courbe** d’une séquence est l’ensemble de points dans le plan cartésien avec les coordonnées $(n, a_n)$. Les indices sont des nombres naturels, donc le graphique se compose de points isolés, un à chaque coordonnée horizontale entière, et les points ne sont *pas* reliés par une droite. Le graphique montre en bref si les termes augmentent, diminuent ou oscillent et s’ils approchent d’une valeur.

Pour $a_n = \dfrac{n}{n + 1}$, les points sont $\left( 1, \dfrac{1}{2} \right)$, $\left( 2, \dfrac{2}{3} \right)$, $\left( 3, \dfrac{3}{4} \right)$, et ainsi de suite. Les termes augmentent et restent en dessous de $1$ parce que le numérateur est toujours plus petit que le dénominateur.

::grafico{punti="1,0.5,pieno;2,0.6667,pieno;3,0.75,pieno;4,0.8,pieno;5,0.8333,pieno;6,0.8571,pieno;7,0.875,pieno;8,0.8889,pieno;9,0.9,pieno" asintoti="y=1" xmin=0 xmax=10 ymin=0 ymax=1.3 nomi="n,a" titolo="Les neuf premiers termes de $a_n = \dfrac{n}{n + 1}$ : les points sont isolés, se lèvent de gauche à droite et restent en dessous de la droite $y = 1$"}

:::

## Suites monotones et suites bornées

:::definizione{#successione-monotona titolo="Suite monotone"}
Une séquence $(a_n)$ est appelée

- **non diminué** si $a_{n+1} \geq a_n$ pour chaque $n$, et en augmentant *strictement* si $a_{n+1} > a_n$ pour chaque $n$ ;
- **non-augmentation** si $a_{n+1} \leq a_n$ pour chaque $n$, et en diminuant *strictement* si $a_{n+1} < a_n$ pour chaque $n$ ;
- **constante** si $a_{n+1} = a_n$ pour chaque $n$.

Une séquence non décroissante ou non croissante est appelée **monotone**. Pour déterminer si une séquence est monotone, examiner le signe de la différence $a_{n+1} - a_n$ entre chaque terme et le précédent. Pour $a_n = \dfrac{n}{n + 1}$, nous avons
$$
a_{n+1} - a_n = \frac{n + 1}{n + 2} - \frac{n}{n + 1} = \frac{(n + 1)^2 - n(n + 2)}{(n + 1)(n + 2)} = \frac{1}{(n + 1)(n + 2)} .
$$
Le numérateur est $1$ et le dénominateur est positif, donc la différence est positive pour chaque $n$ et la séquence est **augmentation stricte**.
:::

:::definizione{#successione-limitata titolo="Suite bornée"}
Une séquence $(a_n)$ est **bornée ci-dessus** s’il existe un nombre $M$ tel que $a_n \leq M$ pour chaque $n$, et **Limité ci-dessous** s’il existe un nombre $m$ tel que $a_n \geq m$ pour chaque $n$. Elle est limitée si elle est limitée au-dessus et au-dessous, c’est-à-dire si tous ses termes se trouvent dans un intervalle $[m, M]$.

Par exemple, la séquence $a_n = \dfrac{2n + 3}{n + 1}$ peut être écrite en tant que $a_n = 2 + \dfrac{1}{n + 1}$ en divisant le numérateur par le dénominateur. La fraction $\dfrac{1}{n + 1}$ est positive et est au plus $\dfrac{1}{2}$, une valeur atteinte lorsque $n = 1$. Ainsi, $2 < a_n \leq \dfrac{5}{2}$ pour chaque $n$, et la séquence est limitée. La séquence $a_n = n^2$ est bornée ci-dessous par $1$ et n’est pas bornée ci-dessus parce qu’elle dépasse le nombre prescrit. Par exemple, $a_n > 10^6$ pour chaque $n > 1000$.
:::

:::esempio{titolo="Une suite bornée qui n’est pas monotone"}
La séquence $a_n = \dfrac{(-1)^n}{n}$ a des termes
$$
-1, \quad \frac{1}{2}, \quad -\frac{1}{3}, \quad \frac{1}{4}, \quad -\frac{1}{5}, \quad \ldots
$$
Les termes avec des indices impairs sont négatifs et ceux avec des indices pairs sont positifs, donc la différence $a_{n+1} - a_n$ change signe à chaque étape et la séquence n’est *pas* monotone. La valeur absolue de chaque terme est $\dfrac{1}{n} \leq 1$. De plus, le terme le plus positif est $a_2 = \dfrac{1}{2}$ et le terme le plus négatif est $a_1 = -1$. Ainsi, $-1 \leq a_n \leq \dfrac{1}{2}$ pour chaque $n$, et la séquence est limitée.

::grafico{punti="1,-1,pieno;2,0.5,pieno;3,-0.3333,pieno;4,0.25,pieno;5,-0.2,pieno;6,0.1667,pieno;7,-0.1429,pieno;8,0.125,pieno;9,-0.1111,pieno" segmenti="0,0.5,10,0.5;0,-1,10,-1" xmin=0 xmax=10 ymin=-1.3 ymax=1 nomi="n,a" titolo="Les termes de $a_n = \dfrac{(-1)^n}{n}$ signe de changement à chaque étape et rester entre $-1$ et $\dfrac{1}{2}$"}

:::

:::osservazione{#monotonia-definitiva titolo="Séquences monotones de certains indices vers l’avant"}
Le signe de $a_{n+1} - a_n$ peut changer pour les premiers indices et rester constant. On dit alors que la séquence est monotone *d’après un indice* ou **à partir d’un certain rang** monotone. Pour $a_n = n^2 - 6n$, nous avons
$$
a_{n+1} - a_n = (n + 1)^2 - 6(n + 1) - n^2 + 6n = 2n - 5 ,
$$
qui est négatif pour $n = 1$ et $n = 2$ et positif pour $n \geq 3$. En effet, les termes sont $-5, -8, -9, -8, -5, 0, 7, \ldots$, donc la séquence diminue jusqu’à $a_3 = -9$ et augmente ensuite. Le terme $a_3 = -9$ est le **minimum** de la séquence, de sorte que la séquence est limitée ci-dessous par $-9$. Lorsqu’on étudie ce qui se passe pour le $n$ volumineux comme dans le chapitre de cinquième année sur les limites, les valeurs des premiers termes n’ont pas d’importance.
:::

## Principe de récurrence

:::teorema{#principio-induzione titolo="Principe de récurrence"}
Soit $P(n)$ une instruction qui dépend du nombre naturel $n$. Si les deux conditions suivantes sont réunies :

- **scénario de base** : $P(1)$ est vrai ;
- **étape d’hérédité** : pour chaque $n \geq 1$, si $P(n)$ est vrai, alors $P(n + 1)$ est également vrai ;

alors $P(n)$ est vrai pour *chaque* $n \geq 1$. Si le cas de base utilise un autre indice $n_0$, la conclusion est retenue pour chaque $n \geq n_0$.

L’idée est celle d’une rangée de dominos. La première tombe dans le cas de base. Chaque domino qui tombe frappe le suivant par l’étape d’hérédité. C’est pourquoi ils tombent tous. Le principe est une propriété des nombres naturels supposés comme un axiome. Il nous permet de prouver des formules impliquant $n$ sans vérifier infiniment de cas. Dans l’étape d’hérédité, la proposition $P(n)$ est appelée l’**hypothèse de récurrence** et est utilisée pour dériver $P(n + 1)$.
:::

::::teorema{#somma-primi-naturali titolo="Somme des premiers nombres naturels"}
Pour chaque $n \geq 1$ que nous avons
$$
1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2} .
$$
Par exemple, la somme des nombres de $1$ à $100$ est $\dfrac{100 \cdot 101}{2} = 5050$, et la somme des nombres de $1$ à $10$ est $\dfrac{10 \cdot 11}{2} = 55$.

:::dimostrazione
Nous prouvons la formule par récurrence sur $n$.

*C’est la base.* Pour $n = 1$, le côté gauche est $1$ et le côté droit est $\dfrac{1 \cdot 2}{2} = 1$, donc la formule est maintenue.

*Étape d’hérédité.* Supposons que la formule soit retenue pour un $n$, c’est-à-dire $1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$. La somme jusqu’à $n + 1$ est obtenue en ajoutant $n + 1$ à la somme jusqu’à $n$, donc par l’hypothèse de récurrence,
$$
\begin{aligned}
1 + 2 + \dots + n + (n + 1) &= \frac{n(n + 1)}{2} + (n + 1) \\[6pt]
&= \frac{n(n + 1) + 2(n + 1)}{2} \\[6pt]
&= \frac{(n + 1)(n + 2)}{2} .
\end{aligned}
$$
La dernière expression est la formule avec $n + 1$ à la place de $n$, donc la formule tient aussi pour $n + 1$. Par le principe de l’induction, la formule est retenue pour chaque $n \geq 1$.
:::
::::

::::teorema{#somma-quadrati titolo="Somme des carrés des premiers nombres naturels"}
Pour chaque $n \geq 1$ que nous avons
$$
1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n + 1)(2n + 1)}{6} .
$$
Par exemple, $1 + 4 + 9 + 16 = 30$, et la formule avec $n = 4$ donne $\dfrac{4 \cdot 5 \cdot 9}{6} = 30$. La somme des carrés de $1$ à $10$ est $\dfrac{10 \cdot 11 \cdot 21}{6} = 385$.

:::dimostrazione
Nous procédons par récurrence sur $n$. Pour $n = 1$, le côté gauche est $1$ et le côté droit est $\dfrac{1 \cdot 2 \cdot 3}{6} = 1$, donc le boîtier de base est maintenu.

Supposons que la formule soit retenue pour $n$. Ajouter $(n + 1)^2$ des deux côtés de l’hypothèse de récurrence et calculer $n + 1$ pour obtenir
$$
\begin{aligned}
1^2 + \dots + n^2 + (n + 1)^2 &= \frac{n(n + 1)(2n + 1)}{6} + (n + 1)^2 \\[6pt]
&= \frac{(n + 1)\big( n(2n + 1) + 6(n + 1) \big)}{6} \\[6pt]
&= \frac{(n + 1)\left( 2n^2 + 7n + 6 \right)}{6} .
\end{aligned}
$$
Les facteurs trinômes $2n^2 + 7n + 6$ comme $(n + 2)(2n + 3)$, comme on peut le vérifier en multipliant. Ainsi, la somme est $\dfrac{(n + 1)(n + 2)(2n + 3)}{6}$, qui est la formule avec $n + 1$ à la place de $n$ parce que $2(n + 1) + 1 = 2n + 3$. Par le principe de l’induction, la formule est retenue pour chaque $n \geq 1$.
:::
::::

::::teorema{#disuguaglianza-bernoulli titolo="L’inégalité de Bernoulli"}
Soit $x$ un nombre réel avec $x \geq -1$. Pour chaque $n \geq 1$ que nous avons
$$
(1 + x)^n \geq 1 + nx .
$$
L’inégalité donne une borne inférieure aux puissances. Par exemple, avec $x = 0.1$ et $n = 10$, il donne $1.1^{10} \geq 1 + 10 \cdot 0.1 = 2$. La valeur exacte est environ $2.59$. Nous utiliserons cette obligation pour étudier les puissances $q^n$ comme $n$ devient grand.

:::dimostrazione
Nous procédons par récurrence sur $n$. Pour $n = 1$, les deux membres sont égaux à $1 + x$, donc l’inégalité tient.

Supposons que $(1 + x)^n \geq 1 + nx$. L’idée est de multiplier les deux côtés par $1 + x$. Comme $x \geq -1$, le nombre $1 + x$ est supérieur ou égal à $0$, donc la multiplication préserve la direction de l’inégalité :
$$
\begin{aligned}
(1 + x)^{n+1} &\geq (1 + nx)(1 + x) \\[6pt]
&= 1 + x + nx + nx^2 \\[6pt]
&= 1 + (n + 1)x + nx^2 .
\end{aligned}
$$
Le terme $nx^2$ est supérieur ou égal à $0$, de sorte que la dernière expression est supérieure ou égale à $1 + (n + 1)x$. Ainsi, $(1 + x)^{n+1} \geq 1 + (n + 1)x$, qui est l’inégalité pour $n + 1$. Par le principe de l’induction, l’inégalité tient pour chaque $n \geq 1$.
:::
::::

:::attenzione
L’étape d’hérédité seule n’est *pas* suffisante. La mention « $n^2 + n + 1$ est un nombre pair » satisfait à l’étape d’hérédité parce que
$$
(n + 1)^2 + (n + 1) + 1 = \left( n^2 + n + 1 \right) + 2(n + 1) ,
$$
et la somme d’un nombre pair et $2(n + 1)$ est pair. En revanche, la propriété n’est pas vraie au rang initial car, pour $n = 1$, on obtient $3$, qui est impair. En effet, $n^2 + n + 1 = n(n + 1) + 1$ est toujours impair car $n(n + 1)$ est le produit de deux entiers consécutifs et est donc pair.
:::

## Suites arithmétiques

:::definizione{#progressione-aritmetica titolo="Suite arithmétique"}
Une **progression arithmétique** est une séquence dans laquelle la différence entre chaque terme et le précédent est toujours la même. Cette différence constante est appelée **différence fréquente** et est indiquée par $d$ :
$$
a_{n+1} - a_n = d \qquad \text{pour tout } n \geq 1 .
$$
Chaque terme est donc obtenu en ajoutant $d$ au terme précédent. Par exemple, $2, 5, 8, 11, 14, \ldots$ est une progression arithmétique avec différence commune $d = 3$, et $20, 15, 10, 5, 0, -5, \ldots$ est une progression arithmétique avec différence commune $d = -5$. La séquence $1, 4, 9, 16$ des carrés n’est pas une progression arithmétique, car les différences $3, 5, 7$ ne sont pas égales.

Il découle de la définition qu’une progression arithmétique augmente strictement si $d > 0$, décroît strictement si $d < 0$, et constante si $d = 0$, parce que $a_{n+1} - a_n = d$ a le même signe que $d$.
:::

::::teorema{#termine-generale-aritmetica titolo="Terme général d’une suite arithmétique"}
Dans une progression arithmétique avec premier terme $a_1$ et différence commune $d$, pour chaque $n \geq 1$ nous avons
$$
a_n = a_1 + (n - 1)\,d .
$$
Plus généralement, pour deux indices $n$ et $k$, nous avons $a_n = a_k + (n - k)\,d$. La formule indique que pour passer du premier terme au terme en position $n$, nous ajoutons $d$ un total de $n - 1$ fois. Dans la progression $2, 5, 8, \ldots$ nous avons $a_{20} = 2 + 19 \cdot 3 = 59$, et le terme général est $a_n = 2 + 3(n - 1) = 3n - 1$.

:::dimostrazione
Nous prouvons la première formule par récurrence sur $n$. Pour $n = 1$, le côté droit est $a_1 + 0 \cdot d = a_1$, donc la formule est maintenue.

Supposons que $a_n = a_1 + (n - 1)\,d$. Par définition d’une progression arithmétique, $a_{n+1} = a_n + d$. Ainsi, par l’hypothèse de récurrence,
$$
a_{n+1} = a_1 + (n - 1)\,d + d = a_1 + n\,d ,
$$
qui est la formule pour $n + 1$. Par le principe de l’induction, la formule est retenue pour chaque $n$.

Pour la deuxième formule, écrivez $a_n = a_1 + (n - 1)\,d$ et $a_k = a_1 + (k - 1)\,d$ et soustrayez. Le résultat est $a_n - a_k = (n - k)\,d$, c’est-à-dire $a_n = a_k + (n - k)\,d$.
:::
::::

:::esempio{titolo="Représentation graphique d’une suite arithmétique"}
Dans la progression $a_n = 3n - 1$, les points $(n, a_n)$ du graphique se trouvent sur la droite $y = 3x - 1$, dont la pente égale la différence commune $d = 3$. Cela se produit pour chaque progression arithmétique parce que $a_n = a_1 + (n - 1)\,d = d\,n + (a_1 - d)$ est une expression linéaire en $n$. Le graphique se compose donc de points collinéaires, et à chaque étape à droite la coordonnée verticale augmente de $d$.

::grafico{f="3*x-1" punti="1,2,pieno;2,5,pieno;3,8,pieno;4,11,pieno;5,14,pieno;6,17,pieno" segmenti="1,2,2,2;2,2,2,5" etichette="2.25,3.3,d = 3" xmin=0 xmax=7 ymin=-2 ymax=20 nomi="n,a" legenda="y = 3x - 1" titolo="Les termes de la progression arithmétique $a_n = 3n - 1$ se trouvent sur la droite $y = 3x - 1$. A chaque étape, la coordonnée verticale augmente par la différence commune $d = 3$"}

:::

:::esempio{titolo="Suite caractérisée par deux termes"}
Dans une progression arithmétique, $a_5 = 17$ et $a_{12} = 38$. Utiliser la formule $a_n = a_k + (n - k)\,d$ avec $n = 12$ et $k = 5$ donne
$$
38 = 17 + 7d ,
\qquad
\text{par conséquent}
\qquad
d = \frac{38 - 17}{7} = 3 .
$$
Le premier terme est $a_5 = a_1 + 4d$, c’est-à-dire $17 = a_1 + 12$, donc $a_1 = 5$ et le terme général est $a_n = 5 + 3(n - 1) = 3n + 2$. Le dénominateur $7$ est le nombre d’étapes du cinquième terme au douzième.
:::

:::teorema{#termini-equidistanti-aritmetica titolo="Termes équidistants des extrémités"}
Parmi les premiers termes $n$ d’une progression arithmétique, la somme de deux termes équidistants des extrémités équivaut à la somme des premier et dernier termes :
$$
a_k + a_{n-k+1} = a_1 + a_n \qquad \text{pour } 1 \leq k \leq n .
$$
Les termes $a_k$ et $a_{n-k+1}$ sont appelés équidistants des fins parce que la première a des termes $k - 1$ avant elle et la seconde a des termes $k - 1$ après elle. La propriété suit le terme général parce que $a_k + a_{n-k+1} = a_1 + (k - 1)\,d + a_1 + (n - k)\,d = 2a_1 + (n - 1)\,d = a_1 + a_n$. Par exemple, parmi les termes $2, 5, 8, 11, 14, 17$ nous avons $2 + 17 = 5 + 14 = 8 + 11 = 19$.
:::

::::teorema{#somma-aritmetica titolo="Somme des premiers termes d’une progression arithmétique"}
La somme $S_n = a_1 + a_2 + \dots + a_n$ des premiers termes $n$ d’une progression arithmétique est
$$
S_n = \frac{n\,(a_1 + a_n)}{2} = \frac{n\,\big( 2a_1 + (n - 1)\,d \big)}{2} .
$$
Utiliser la première forme lorsque les premier et dernier termes sont connus, et la seconde lorsque le premier terme et la différence commune sont connus. Pour la progression $2, 5, 8, \ldots, 59$, qui a des termes $20$, la somme est $S_{20} = \dfrac{20 \cdot (2 + 59)}{2} = 610$.

:::dimostrazione
L’idée est d’écrire la somme deux fois, la deuxième fois en ordre inverse, et d’ajouter par colonnes :
$$
\begin{aligned}
S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n \\[6pt]
S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 .
\end{aligned}
$$
Chaque colonne contient deux termes équidistants des extrémités, et par le théorème précédent leur somme est $a_1 + a_n$. Il y a des colonnes $n$, donc ajouter les deux lignes donne
$$
2S_n = n\,(a_1 + a_n) ,
\qquad
\text{c’est-à-dire}
\qquad
S_n = \frac{n\,(a_1 + a_n)}{2} .
$$
La deuxième forme est obtenu en remplaçant $a_n = a_1 + (n - 1)\,d$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 1,0 1,1 0,1;1,0 2,0 2,2 1,2;2,0 3,0 3,3 2,3;3,0 4,0 4,4 3,4;4,0 5,0 5,5 4,5" linee="0,0 5,0 5,6 0,6 0,0;0,1 1,1 1,2 2,2 2,3 3,3 3,4 4,4 4,5 5,5" etichette="2.5,-0.5,n = 5;5.7,3,a₁ + aₙ = 6" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="Deux copies de la somme $1 + 2 + 3 + 4 + 5$, l’une tournée vers le bas, forment un rectangle de dimensions $5 \times 6$. Ainsi, $2S_5 = 30$ et $S_5 = 15$"}

::::

:::teorema{#media-aritmetica titolo="Moyenne arithmétique et insertion de termes"}
Trois nombres $a$, $b$ et $c$ sont des termes consécutifs d’une progression arithmétique si et *seulement si* le terme moyen est la moyenne arithmétique des deux autres :
$$
b = \frac{a + c}{2} .
$$
En effet, les deux différences $b - a$ et $c - b$ sont égales si et seulement si $2b = a + c$. Par exemple, entre $4$ et $10$, nous insérons $\dfrac{4 + 10}{2} = 7$, et $4, 7, 10$ est une progression arithmétique avec la différence commune $3$.

Plus généralement, pour insérer des nombres $k$ entre $A$ et $B$, de sorte que $A$, les nombres insérés $k$ et $B$ forment une progression arithmétique, observez que $B$ est le terme en position $k + 2$. La formule pour le terme général donne $B = A + (k + 1)\,d$, donc
$$
d = \frac{B - A}{k + 1} .
$$
Pour insérer trois nombres entre $2$ et $18$, nous avons $d = \dfrac{18 - 2}{4} = 4$ et la progression est $2, 6, 10, 14, 18$. Les numéros insérés sont appelés **moyennes arithmétiques** entre $A$ et $B$.
:::

## Suites géométriques

:::definizione{#progressione-geometrica titolo="Suite géométrique"}
Une **progression géométrique** est une séquence de nombres différents de $0$ dans laquelle le rapport de chaque terme au précédent est toujours le même. Ce rapport constant est appelé **rapport fréquent** et est indiqué par $q$ :
$$
\frac{a_{n+1}}{a_n} = q \qquad \text{pour tout } n \geq 1 .
$$
Chaque terme est donc obtenu en multipliant le terme précédent par $q$, et le rapport commun $q$ est différent de $0$. Par exemple, $3, 6, 12, 24, \ldots$ est une progression géométrique avec un rapport commun $q = 2$, et $81, 27, 9, 3, 1, \ldots$ est une progression géométrique avec un rapport commun $q = \dfrac{1}{3}$. La séquence $1, 2, 4, 7$ n’est pas une progression géométrique parce que les rapports $2$, $2$ et $\dfrac{7}{4}$ ne sont pas tous égaux.
:::

::::teorema{#termine-generale-geometrica titolo="Terme général d’une suite géométrique"}
Dans une progression géométrique avec premier terme $a_1$ et rapport commun $q$, pour chaque $n \geq 1$ nous avons
$$
a_n = a_1 \cdot q^{n-1} .
$$
Plus généralement, pour deux indices $n$ et $k$, nous avons $a_n = a_k \cdot q^{n-k}$. Pour passer du premier terme au terme en position $n$, nous multiplions par $q$ un total de $n - 1$ fois. Dans la progression $3, 6, 12, \ldots$ nous avons $a_8 = 3 \cdot 2^7 = 384$.

:::dimostrazione
Nous procédons par récurrence sur $n$. Pour $n = 1$, le côté droit est $a_1 \cdot q^0 = a_1$, donc la formule est maintenue. Supposons que $a_n = a_1 q^{n-1}$. Par la définition d’une progression géométrique, $a_{n+1} = a_n \cdot q$. Ainsi, par l’hypothèse de récurrence, $a_{n+1} = a_1 q^{n-1} \cdot q = a_1 q^n$, qui est la formule pour $n + 1$. Par le principe de l’induction, la formule est retenue pour chaque $n$.

Pour la deuxième formule, diviser $a_n = a_1 q^{n-1}$ par $a_k = a_1 q^{k-1}$, qui est différent de $0$. Le résultat est $\dfrac{a_n}{a_k} = q^{n-k}$, c’est-à-dire $a_n = a_k\,q^{n-k}$.
:::
::::

:::attenzione
L’exposant dans la formule pour le terme général est $n - 1$, le nombre de multiplications par $q$. Dans la progression avec $a_1 = 3$ et $q = 2$, le quatrième terme est $a_4 = 3 \cdot 2^3 = 24$, car nous pouvons vérifier en listant les termes : $3, 6, 12, 24$. Utiliser l’exposant $n$ donnerait $3 \cdot 2^4 = 48$, qui est le cinquième terme.
:::

:::esempio{titolo="Suite caractérisée par deux termes"}
Dans une progression géométrique, $a_2 = 6$ et $a_5 = 48$. La formule $a_n = a_k\,q^{n-k}$ avec $n = 5$ et $k = 2$ donne
$$
48 = 6\,q^3 ,
\qquad
\text{par conséquent}
\qquad
q^3 = 8
\qquad
\text{et}
\qquad
q = 2 .
$$
L’équation $q^3 = 8$ n’a qu’une seule solution réelle car l’exposant est impair. Le premier terme est $a_1 = \dfrac{a_2}{q} = 3$. En revanche, si l’exposant est pair comme dans $q^2 = 9$, il y a deux raisons possibles, $q = 3$ et $q = -3$, donc deux suites géométriques différentes.
:::

:::osservazione{#andamento-geometrica titolo="Signe et sens de variation d’une suite géométrique"}
Le comportement d’une progression géométrique dépend de son rapport commun $q$. Considérons l’affaire $a_1 > 0$. Si $a_1 < 0$, tous les termes changent de signe et une progression croissante devient une diminution.

- Si $q > 1$, chaque terme est supérieur au précédent, et la progression est **augmentation stricte**, comme dans $3, 6, 12, 24, \ldots$
- Si $q = 1$, la progression est constante.
- Si $0 < q < 1$, chaque terme est une fraction du précédent, et la progression est **baisse stricte** avec des termes positifs, comme dans $8, 4, 2, 1, \dfrac{1}{2}, \ldots$
- Si $q < 0$, les termes alternent dans le signe et la progression n’est pas monotone. Par exemple, avec $a_1 = 4$ et $q = -\dfrac{1}{2}$, nous obtenons $4, -2, 1, -\dfrac{1}{2}, \dfrac{1}{4}, \ldots$

Par exemple, lorsque $0 < q < 1$, nous avons $a_{n+1} - a_n = a_n\,(q - 1)$, ce qui est négatif parce que $a_n > 0$ et $q - 1 < 0$. Les autres affaires suivent le même raisonnement.

::grafico{punti="1,8,pieno;2,4,pieno;3,2,pieno;4,1,pieno;5,0.5,pieno;6,0.25,pieno;7,0.125,pieno" xmin=0 xmax=8 ymin=-1 ymax=9 nomi="n,a" titolo="La progression géométrique avec $a_1 = 8$ et $q = \dfrac{1}{2}$ : les termes restent positifs, et chacun est la moitié du terme précédent"}

::grafico{punti="1,4,pieno;2,-2,pieno;3,1,pieno;4,-0.5,pieno;5,0.25,pieno;6,-0.125,pieno;7,0.0625,pieno" xmin=0 xmax=8 ymin=-3 ymax=5 nomi="n,a" titolo="La progression géométrique avec $a_1 = 4$ et $q = -\dfrac{1}{2}$ : les termes changent signe à chaque étape et approche $0$"}

:::

:::teorema{#media-geometrica titolo="Moyenne géométrique et insertion de termes"}
Trois nombres positifs $a$, $b$ et $c$ sont des termes consécutifs d’une progression géométrique si et *seulement si* le terme moyen est la moyenne géométrique des deux autres :
$$
b = \sqrt{ac} .
$$
En effet, les ratios $\dfrac{b}{a}$ et $\dfrac{c}{b}$ sont égaux si et seulement si $b^2 = ac$. Pour les nombres positifs, cette égalité est équivalente à $b = \sqrt{ac}$. Par exemple, la moyenne géométrique de $4$ et $9$ est $\sqrt{36} = 6$, et $4, 6, 9$ est une progression géométrique avec un rapport commun $\dfrac{3}{2}$.

Pour insérer des nombres positifs $k$ entre deux nombres positifs $A$ et $B$ pour former une progression géométrique, observez que $B$ est le terme en position $k + 2$. La formule pour le terme général donne $B = A\,q^{k+1}$, donc
$$
q = \sqrt[k+1]{\frac{B}{A}} .
$$
Pour insérer trois nombres positifs entre $3$ et $48$, nous avons $q^4 = 16$. Ainsi $q = 2$, et la progression est $3, 6, 12, 24, 48$. Les numéros insérés sont appelés **moyennes géométriques**. Si les termes ne doivent pas être positifs et que l’exposant $k + 1$ est pair, le rapport commun négatif $q = -2$ est également possible et donne $3, -6, 12, -24, 48$.
:::

## Somme et produit des termes d’une progression géométrique

::::teorema{#somma-geometrica titolo="Somme des premiers termes n d’une progression géométrique"}
La somme des premiers termes $n$ d’une progression géométrique avec premier terme $a_1$ et rapport commun $q \neq 1$ est
$$
S_n = a_1 \cdot \frac{1 - q^n}{1 - q} .
$$
Si $q = 1$, chaque terme est égal à $a_1$, et $S_n = n\,a_1$. Par exemple, $2 + 6 + 18 + 54 + 162$ est la somme des premiers termes $5$ de la progression avec $a_1 = 2$ et $q = 3$, donc
$$
S_5 = 2 \cdot \frac{1 - 3^5}{1 - 3} = 2 \cdot \frac{-242}{-2} = 242 .
$$
De même, $1 + 2 + 4 + \dots + 2^9 = \dfrac{1 - 2^{10}}{1 - 2} = 1023$.

:::dimostrazione
L’idée est de multiplier la somme par $q$ et de soustraire de sorte que presque tous les termes annulent. Écrire
$$
\begin{aligned}
S_n &= a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{n-1} \\[6pt]
q\,S_n &= a_1 q + a_1 q^2 + \dots + a_1 q^{n-1} + a_1 q^n .
\end{aligned}
$$
Les termes de $a_1 q$ à $a_1 q^{n-1}$ apparaissent dans les deux lignes. Soustraire la deuxième rangée de la première ne laisse que le premier terme de la première rangée et le dernier terme de la deuxième :
$$
S_n - q\,S_n = a_1 - a_1 q^n ,
\qquad
\text{c’est-à-dire}
\qquad
S_n\,(1 - q) = a_1\,(1 - q^n) .
$$
Comme $q \neq 1$, le nombre $1 - q$ est différent de $0$, et le divisant par $1 - q$ donne la formule.
:::
::::

::::teorema{#prodotto-geometrica titolo="Produit des premiers termes d’une progression géométrique"}
Soit $P_n = a_1 \cdot a_2 \cdots a_n$ le produit des premiers termes $n$ d’une progression géométrique. Alors
$$
P_n^2 = (a_1 \cdot a_n)^n ,
$$
et, si les termes sont positifs,
$$
P_n = \sqrt{(a_1 \cdot a_n)^n} .
$$
Par exemple, les termes $3, 6, 12, 24$ ont le produit $5184$. La formule donne $\sqrt{(3 \cdot 24)^4} = 72^2 = 5184$. La formule est utile quand il y a de nombreux termes et que seuls les premier et dernier sont connus.

:::dimostrazione
L’idée est la même que pour la somme d’une progression arithmétique, avec multiplication au lieu de l’addition. Le produit de deux termes équidistant des extrémités est égal au produit des premier et dernier termes parce que
$$
a_k \cdot a_{n-k+1} = a_1 q^{k-1} \cdot a_1 q^{n-k} = a_1^2\,q^{n-1} = a_1 \cdot a_1 q^{n-1} = a_1 \cdot a_n .
$$
Écrire le produit deux fois, la deuxième fois en ordre inverse, et multiplier les facteurs dans chaque colonne :
$$
P_n \cdot P_n = (a_1 a_n)(a_2 a_{n-1}) \cdots (a_n a_1) .
$$
Il y a des facteurs $n$ sur la droite, chacun égal à $a_1 a_n$, donc $P_n^2 = (a_1 a_n)^n$. Si les termes sont positifs, alors $P_n$ est également positif, et $P_n$ est la racine carrée positive de $(a_1 a_n)^n$.
:::
::::

## Intérêts, capitalisation et versements réguliers

:::definizione{#interesse-semplice titolo="Intérêt simple"}
Un montant principal $C$ est déposé à un **taux d’intérêt** $i$ annuel, écrit comme une décimale, de sorte qu’un taux de $5\%$ correspond à $i = 0.05$. Avec **simple intérêt**, l’intérêt de chaque année est calculé sur le principal initial seul et toujours égal à $C\,i$. Le **montant cumulé**, c’est-à-dire le principal plus les intérêts, après $n$ années est
$$
M_n = C + n\,C\,i = C\,(1 + n\,i) .
$$
Les montants cumulés $M_0, M_1, M_2, \ldots$ forment donc une progression arithmétique avec le premier terme $C$ et la différence commune $C\,i$. Par exemple, avec $C = 1000$ euros et $i = 0.05$, l’intérêt annuel est de $50$ euros, et après $4$ ans, le montant cumulé est de $M_4 = 1000 \cdot (1 + 4 \cdot 0.05) = 1200$ euros.
:::

:::definizione{#interesse-composto titolo="Intérêts composés"}
Avec **intérêts composés**, chaque année, l’intérêt est ajouté au capital et il gagne lui-même de l’intérêt l’année suivante. À la fin de chaque année, le montant accumulé est multiplié par $1 + i$, de sorte que les montants accumulés forment une progression géométrique avec le premier terme $C$ et le rapport commun $1 + i$ :
$$
M_n = C\,(1 + i)^n .
$$
Les indices commencent à $0$ car $M_0 = C$ est le principal initial. Avec $C = 1000$ euros et $i = 0.05$, après $4$ ans, le montant cumulé est
$$
M_4 = 1000 \cdot 1.05^4 = 1215.51 \text{ euros} ,
$$
arrondi au cent le plus proche, soit $15.51$ euros de plus qu’avec simple intérêt. La différence provient des intérêts gagnés sur les intérêts et des augmentations au fil du temps.

::grafico{punti="0,10,pieno;1,11,pieno;2,12,pieno;3,13,pieno;4,14,pieno;5,15,pieno;6,16,pieno;7,17,pieno;8,18,pieno;1,11,vuoto;2,12.1,vuoto;3,13.31,vuoto;4,14.641,vuoto;5,16.1051,vuoto;6,17.7156,vuoto;7,19.4872,vuoto;8,21.4359,vuoto" etichette="8.4,17.4,simple;8.4,22.2,composée" xmin=0 xmax=10 ymin=0 ymax=24 nomi="n,M" titolo="Les montants accumulés, en centaines d’euros, pour $1000$ euros à $10\%$ par an : avec un intérêt simple (points remplis) ils augmentent dans une progression arithmétique, et avec un intérêt composé (points ouverts) ils augmentent dans une progression géométrique"}

:::

:::esempio{titolo="Temps de doublement d’un capital"}
Nous voulons trouver combien d’années il faut pour doubler un investissement à un taux annuel de $5\%$ avec des intérêts composés. Nous avons besoin de $C \cdot 1.05^n \geq 2C$. La division par $C > 0$ donne
$$
1.05^n \geq 2 .
$$
Nous résolvons l’inégalité exponentielle en utilisant des logarithmes, comme dans le chapitre sur les logarithmes. Le logarithme népérien augmente, de sorte que l’inégalité est équivalente à $n \ln 1.05 \geq \ln 2$, et puisque $\ln 1.05 > 0$,
$$
n \geq \frac{\ln 2}{\ln 1.05} \approx 14.2 .
$$
Le nombre d’années est un entier, donc l’investissement double après $15$ ans. En effet, $1.05^{14} \approx 1.98$ est encore inférieur à $2$, alors que $1.05^{15} \approx 2.08$.
:::

:::esempio{#rate-costanti titolo="Dépôts égaux"}
À la fin de chaque année pour les années $n$, le même montant $R$ est déposé dans un compte gagnant des intérêts composés à un taux annuel $i$. À la fin de l’année dernière, le dépôt qui vient d’être effectué vaut $R$, le dépôt de l’année précédente vaut $R\,(1 + i)$, et le premier dépôt, qui a été dans le compte pour $n - 1$, vaut $R\,(1 + i)^{n-1}$. La valeur totale est donc la somme d’une progression géométrique avec premier terme $R$ et rapport commun $1 + i$ :
$$
V = R + R\,(1 + i) + \dots + R\,(1 + i)^{n-1} = R \cdot \frac{(1 + i)^n - 1}{i} ,
$$
où le dénominateur est $(1 + i) - 1 = i$. Avec $R = 1000$ euros, $i = 0.02$, et $n = 5$, cela donne
$$
V = 1000 \cdot \frac{1.02^5 - 1}{0.02} = 5204.04 \text{ euros} ,
$$
arrondi au cent le plus proche. Les dépôts totalisent $5000$ euros et les intérêts gagnés sont $204.04$ euros. Le même raisonnement s’applique aux paiements hypothécaires et aux régimes d’épargne réguliers.
:::

## Problèmes de géométrie faisant intervenir des suites<span id="problèmes-de-géométrie-impliquant-des-progressions"></span>

:::esempio{titolo="Un triangle droit avec des longueurs latérales en progression arithmétique"}
Nous cherchons des triangles de droite dont les longueurs latérales forment une progression arithmétique. Écrire les trois longueurs latérales comme $a - d$, $a$ et $a + d$, avec $0 < d < a$, de sorte que le terme moyen soit $a$ et la différence commune est $d$. L’hypoténuse est le plus long côté, $a + d$, donc le théorème de Pythagore donne
$$
(a - d)^2 + a^2 = (a + d)^2 .
$$
L’élargissement des carrés donne $a^2 - 2ad + d^2 + a^2 = a^2 + 2ad + d^2$, c’est-à-dire $a^2 = 4ad$. Comme $a > 0$, diviser par $a$ donne $a = 4d$. Les longueurs latérales sont donc $3d$, $4d$ et $5d$, de sorte que chaque triangle droit dont les longueurs latérales forment une progression arithmétique est similaire au triangle avec des longueurs latérales $3$, $4$ et $5$. Par exemple, si le périmètre est $24$, alors $12d = 24$, donc $d = 2$ et les longueurs latérales sont $6$, $8$ et $10$.
:::

:::esempio{#quadrati-inscritti titolo="Carrés inscrits les uns dans les autres"}
Commencez par un carré de longueur du côté $4$ et construire un deuxième carré en joignant les points médians de ses côtés. Répétez la construction sur la deuxième place, et ainsi de suite. Un côté du nouveau carré est l’hypoténuse d’un triangle droit isocèle dont les côtés de l’angle droit ont la moitié de la longueur du côté du carré précédent. Si la longueur du côté précédente est $\ell$, la nouvelle longueur du côté est donc
$$
\sqrt{\left( \frac{\ell}{2} \right)^2 + \left( \frac{\ell}{2} \right)^2} = \frac{\ell}{\sqrt{2}} .
$$
Les longueurs latérales forment ainsi une progression géométrique avec un rapport commun $\dfrac{1}{\sqrt{2}}$. Les surfaces, qui sont les carrés des longueurs latérales, forment une progression géométrique avec le rapport commun $\dfrac{1}{2}$, à savoir $16, 8, 4, 2, \ldots$ La somme des surfaces des premiers carrés $5$ est
$$
S_5 = 16 \cdot \frac{1 - \left( \frac{1}{2} \right)^5}{1 - \frac{1}{2}} = 16 \cdot \frac{31}{32} \cdot 2 = 31 .
$$

::grafico{assi=0 uguale=1 poligoni="-2,-2 2,-2 2,2 -2,2" linee="-2,-2 2,-2 2,2 -2,2 -2,-2;0,-2 2,0 0,2 -2,0 0,-2;-1,-1 1,-1 1,1 -1,1 -1,-1;0,-1 1,0 0,1 -1,0 0,-1" etichette="0,-2.5,ℓ = 4" xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Les sommets de chaque carré sont les points médians des côtés du précédent. Les zones $16$, $8$, $4$ et $2$ forment une progression géométrique avec un rapport commun $\dfrac{1}{2}$"}

:::

## Comportement des suites quand n devient grand et sommes infinies<span id="suites-de-grand-indice-et-sommes-infinies"></span>

::::teorema{#potenze-qn titolo="Comportement de q à la puissance n lorsque n devient grand"}
Soit $q$ un vrai numéro.

- Si $q > 1$, les puissances $q^n$ dépassent le nombre positif $M$ donné pour un nombre suffisamment grand $n$.
- Si $|q| < 1$, les puissances $q^n$ approchent $0$. C’est-à-dire, pour une distance donnée $\varepsilon > 0$ nous avons $|q^n| < \varepsilon$ pour une taille suffisante $n$.
- Si $q = 1$, les puissances sont toujours égaux à $1$. Si $q \leq -1$, les puissances changent de signe à chaque étape et leurs valeurs absolues ne diminuent pas.

Dans la langue des limites, étudiée en cinquième année, le premier cas est écrit sous la forme de $\displaystyle\lim_{n \to +\infty} q^n = +\infty$ et le second sous la forme de $\displaystyle\lim_{n \to +\infty} q^n = 0$. Il découle du théorème que pour une progression géométrique $a_n = a_1 q^{n-1}$ avec $|q| < 1$, les termes approchent $0$. Avec $|q| > 1$, les valeurs absolues des termes augmentent sans limite. Une progression arithmétique avec $d \neq 0$ dépasse à partir d’un certain rang tout nombre prescrit en valeur absolue parce que le terme $(n - 1)\,d$ croît sans être lié en valeur absolue. Par exemple, $0.9^n < 0.01$ pour chaque $n \geq 44$, car prendre des logarithmes donne l’équivalent de la condition $n > \dfrac{\ln 0.01}{\ln 0.9} \approx 43.7$.

:::dimostrazione
Considérer d’abord $q > 1$ et écrire $q = 1 + x$ avec $x > 0$. Par l’inégalité de Bernoulli, $q^n \geq 1 + nx$. La droite dépasse $M$ lorsque $n > \dfrac{M - 1}{x}$, donc pour ces valeurs de $n$, nous avons également $q^n > M$.

Si $0 < |q| < 1$, le nombre $p = \dfrac{1}{|q|}$ est supérieur à $1$. Le cas précédent, appliqué avec $M = \dfrac{1}{\varepsilon}$, donne $p^n > \dfrac{1}{\varepsilon}$ pour une taille suffisante $n$. La prise réciproque de ces quantités positives donne $|q|^n < \varepsilon$ et $|q^n| = |q|^n$. Si $q = 0$, tous les puissances sont zéro. La dernière affaire découle de $|q^n| = |q|^n \geq 1$ pour $|q| \geq 1$.
:::
::::

:::teorema{#somma-geometrica-infinita titolo="Somme d’une progression géométrique dont le rapport commun a une valeur absolue inférieure à 1"}
Soit $(a_n)$ une progression géométrique avec premier terme $a_1$ et rapport commun $q$ satisfaisant $|q| < 1$. Lorsque $n$ devient grand, la somme $S_n$ des premiers termes $n$ approche du nombre
$$
S = \frac{a_1}{1 - q} ,
$$
qui est appelé la **somme** de la progression géométrique et est écrit comme $S = a_1 + a_1 q + a_1 q^2 + \dots$ En effet, $S_n = \dfrac{a_1}{1 - q} - \dfrac{a_1}{1 - q}\,q^n$, et le second terme approche $0$ parce que $q^n$ approche $0$. Une définition précise de cette somme infinie est donnée en utilisant les limites du chapitre de cinquième année.

Par exemple, avec $a_1 = \dfrac{1}{2}$ et $q = \dfrac{1}{2}$, nous avons $S_n = 1 - \left( \dfrac{1}{2} \right)^n$, donc les sommes partielles sont $\dfrac{1}{2}, \dfrac{3}{4}, \dfrac{7}{8}, \dfrac{15}{16}, \ldots$ et
$$
\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \dots = \frac{\frac{1}{2}}{1 - \frac{1}{2}} = 1 .
$$

::grafico{punti="1,0.5,pieno;2,0.75,pieno;3,0.875,pieno;4,0.9375,pieno;5,0.96875,pieno;6,0.984375,pieno;7,0.9921875,pieno;8,0.99609375,pieno" asintoti="y=1" xmin=0 xmax=9 ymin=0 ymax=1.3 nomi="n,S" titolo="Les sommes partielles $S_n = 1 - \left( \dfrac{1}{2} \right)^n$ de $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \ldots$ approche $1$ sans les dépasser"}

:::

:::esempio{titolo="Écritures décimales périodiques et séries géométriques"}
Le nombre $0.\overline{3} = 0.333\ldots$ est la somme $\dfrac{3}{10} + \dfrac{3}{100} + \dfrac{3}{1000} + \dots$, c’est-à-dire la somme d’une progression géométrique avec $a_1 = \dfrac{3}{10}$ et $q = \dfrac{1}{10}$. Comme $|q| < 1$,
$$
0.\overline{3} = \frac{\frac{3}{10}}{1 - \frac{1}{10}} = \frac{\frac{3}{10}}{\frac{9}{10}} = \frac{1}{3} .
$$
De même, $0.\overline{12} = \dfrac{12}{100} + \dfrac{12}{10000} + \dots$ a $a_1 = \dfrac{12}{100}$ et $q = \dfrac{1}{100}$, donc il est égal à $\dfrac{12}{100} \cdot \dfrac{100}{99} = \dfrac{12}{99} = \dfrac{4}{33}$. Ceci explique la règle pour convertir une décimale répétée en fraction.
:::

:::attenzione
La formule $\dfrac{a_1}{1 - q}$ ne contient que $|q| < 1$. Avec $a_1 = 1$ et $q = -1$, la formule donnerait $\dfrac{1}{2}$, mais les sommes partielles de $1 - 1 + 1 - 1 + \dots$ alternent entre $1$ et $0$ et ne s’approchent d’aucun nombre. Avec $a_1 = 1$ et $q = 2$, la formule donnerait $-1$, alors que les sommes partielles $1, 3, 7, 15, \ldots$ sont positives et croissent sans lien.
:::
