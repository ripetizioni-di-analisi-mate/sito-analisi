---
titolo: "Multiples, diviseurs, nombres premiers, PGCD et PPCM"
sommario: "Reconnaître les multiples et les diviseurs et appliquer les critères de divisibilité par 2, 3, 4, 5, 9, 10, 11 et 25. Décomposer un entier en facteurs premiers, calculer le PGCD et le PPCM et les utiliser pour résoudre des problèmes de carrelage, de roulement d’équipes et de conditionnement."
---

## Multiples et diviseurs

:::definizione{#multipli-e-divisori titolo="Multiples et diviseurs"}
Soient $a$ et $b$ deux entiers naturels, avec $b$ différent de $0$. Le nombre $a$ est un **multiples** de $b$ s’il s’obtient en multipliant $b$ par un entier naturel, autrement dit si $a = b \cdot k$ pour un certain entier naturel $k$. On dit alors aussi que $b$ est un **diviseur** de $a$ ou encore que $a$ est **divisible** par $b$.

Autrement dit, $b$ est un diviseur de $a$ si la division euclidienne $a : b$ a pour reste $0$. Par exemple, $35 = 7 \cdot 5$, donc $35$ est un multiple de $7$, et $7$ est un diviseur de $35$. En revanche, $35$ n’est pas un multiple de $4$ car la division $35 : 4$ donne pour quotient $8$ et pour reste $3$, puisque $4 \cdot 8 + 3 = 35$.
:::

:::esempio{titolo="Nombres multiples de 3"}
Les multiples de $3$ sont obtenus en multipliant $3$ par $0$, $1$, $2$, $3$, et ainsi de suite :
$$
0, \quad 3, \quad 6, \quad 9, \quad 12, \quad 15, \quad 18, \quad \dots
$$
La liste continue pour toujours parce que nous pouvons toujours multiplier par un nombre plus grand. Sur la droite graduée, les multiples de $3$ sont trouvés en commençant par $0$ et en faisant avancer les unités $3$ à la fois.

::grafico{assi=0 uguale=1 linee="0,0 21.5,0;21,0.3 21.5,0 21,-0.3;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.15 10,0.15;11,-0.15 11,0.15;12,-0.15 12,0.15;13,-0.15 13,0.15;14,-0.15 14,0.15;15,-0.15 15,0.15;16,-0.15 16,0.15;17,-0.15 17,0.15;18,-0.15 18,0.15;19,-0.15 19,0.15;20,-0.15 20,0.15" punti="0,0,pieno;3,0,pieno;6,0,pieno;9,0,pieno;12,0,pieno;15,0,pieno;18,0,pieno" etichette="-0.25,-0.9,0;2.75,-0.9,3;5.75,-0.9,6;8.75,-0.9,9;11.5,-0.9,12;14.5,-0.9,15;17.5,-0.9,18" xmin=-1 xmax=22 ymin=-1.6 ymax=1 titolo="Multiples de $3$ jusqu’à $18$ sur la droite graduée : plusieurs consécutifs sont des unités $3$ séparées"}

:::

:::esempio{#divisori-di-un-numero titolo="Diviseurs de 12"}
Un nombre autre que $0$, cependant, n’a finiement beaucoup de diviseurs parce qu’aucun diviseur n’est plus grand que le nombre lui-même. Pour trouver les diviseurs de $12$, recherchez des paires de nombres dont le produit est $12$ :
$$
12 = 1 \cdot 12, \qquad 12 = 2 \cdot 6, \qquad 12 = 3 \cdot 4 .
$$
Par conséquent, les diviseurs de $12$ sont $1, 2, 3, 4, 6, 12$. Les mêmes paires donnent les longueurs latérales des rectangles qui peuvent être faites avec des carrés $12$ égaux.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,1 0,1;0,2.5 6,2.5 6,4.5 0,4.5;8,2.5 12,2.5 12,5.5 8,5.5" linee="0,0 12,0 12,1 0,1 0,0;0,2.5 6,2.5 6,4.5 0,4.5 0,2.5;8,2.5 12,2.5 12,5.5 8,5.5 8,2.5" segmenti="1,0,1,1;2,0,2,1;3,0,3,1;4,0,4,1;5,0,5,1;6,0,6,1;7,0,7,1;8,0,8,1;9,0,9,1;10,0,10,1;11,0,11,1;1,2.5,1,4.5;2,2.5,2,4.5;3,2.5,3,4.5;4,2.5,4,4.5;5,2.5,5,4.5;0,3.5,6,3.5;9,2.5,9,5.5;10,2.5,10,5.5;11,2.5,11,5.5;8,3.5,12,3.5;8,4.5,12,4.5" etichette="0,1.35,12 · 1;0,4.85,6 · 2;8,5.85,4 · 3" xmin=-0.5 xmax=12.5 ymin=-0.5 ymax=6.6 titolo="Avec des carrés $12$ égaux, nous pouvons faire trois rectangles avec des longueurs latérales $12$ et $1$, $6$ et $2$, et $4$ et $3$ : les longueurs latérales sont les diviseurs de $12$"}

:::

:::osservazione{#casi-particolari titolo="Les nombres 0 et 1"}
Le nombre $1$ est un diviseur de chaque nombre naturel $a$ parce que $a = 1 \cdot a$. Chaque nombre $a$ autre que $0$ est un diviseur de lui-même pour la même raison. Le nombre $0$ est un multiple de chaque nombre $b$ parce que $0 = b \cdot 0$. Cependant, zéro n’est pas un diviseur de nombres car la division par $0$ n’est pas définie, comme expliqué dans le chapitre sur les nombres naturels.
:::

:::richiamo{titolo="Distributivité"}
Pour tous les nombres naturels $a$, $b$ et $c$, nous avons $a \cdot (b + c) = a \cdot b + a \cdot c$.
:::

:::teorema{#somma-di-multipli titolo="Sommes et différences de multiples"}
Si deux nombres sont multiples de $b$, alors leur somme est aussi multiple de $b$, et la même chose vaut pour leur différence (le nombre plus grand moins le plus petit).

Par exemple, $12 = 3 \cdot 4$ et $18 = 3 \cdot 6$ sont des multiples de $3$. Par la propriété distributive, $12 + 18 = 3 \cdot 4 + 3 \cdot 6 = 3 \cdot (4 + 6) = 3 \cdot 10$, donc $30$ est aussi un multiple de $3$. De même, $18 - 12 = 3 \cdot (6 - 4) = 3 \cdot 2 = 6$. Cette propriété explique pourquoi les tests de divisibilité fonctionnent.
:::

## Critères de divisibilité

:::teorema{#criteri-2-5-10 titolo="Divisibilité par 2, 5 et 10"}
Un nombre naturel est divisible :

- par $2$ si son dernier chiffre est $0$, $2$, $4$, $6$ ou $8$ ;
- par $5$ si son dernier chiffre est $0$ ou $5$ ;
- par $10$ si son dernier chiffre est $0$.

Un **essai de divisibilité** est une règle qui nous indique si une division a le reste de $0$ sans effectuer la division. Les nombres divisibles par $2$ sont dits pairs et les autres sont dits impairs. Par exemple, $4\,358$ est **pair** car il se termine par $8$, mais il n’est divisible ni par $5$ ni par $10$. Le nombre $1\,275$ est divisible par $5$ car il se termine par $5$, et il n’est pas divisible par $2$.

La règla fonctionne parce qu’un nombre est composé de ses dizaines plus ses un chiffre. Par exemple, $4\,358 = 435 \cdot 10 + 8$ et $435 \cdot 10$ est un multiple de $10$ et donc aussi de $2$ et $5$. Ainsi, la divisibilité ne dépend que du dernier chiffre.
:::

:::teorema{#criteri-4-25 titolo="Divisibilité par 4 et 25"}
Un nombre naturel d’au moins trois chiffres est divisible :

- par $4$ si le nombre formé par ses deux derniers chiffres est divisible par $4$ ;
- par $25$ si elle se termine par $00$, $25$, $50$ ou $75$.

Le raisonnement est le même que pour le test précédent, avec des centaines à la place de dizaines. Le nombre $7\,316$ peut être écrit sous la forme de $73 \cdot 100 + 16$, et $100 = 4 \cdot 25$ est un multiple de $4$ et $25$. Comme $16 = 4 \cdot 4$, le nombre $7\,316$ est **divisible** par $4$. Cependant, $16$ n’est pas un multiple de $25$, donc $7\,316$ n’est pas divisible par $25$. Le nombre $3\,450$ est divisible par $25$ car il se termine par $50$.
:::

:::attenzione
Pour la divisibilité par $4$, regardez les derniers chiffres de *deux*. Le nombre $34$ se termine en $4$, mais il n’est pas divisible par $4$ parce que $34 : 4$ donne le quotient $8$ et le reste $2$.
:::

::::teorema{#criteri-3-9 titolo="Divisibilité par 3 et 9"}
Un nombre naturel est divisible par $3$ si la somme de ses chiffres est divisible par $3$, et il est divisible par $9$ si la somme de ses chiffres est divisible par $9$.

Par exemple, les chiffres de $5\,742$ ont la somme $5 + 7 + 4 + 2 = 18$. Puisque $18$ est un multiple de $9$, le nombre $5\,742$ est **divisible** par $9$ et donc aussi par $3$. Les chiffres de $1\,204$ ont la somme $7$, qui n’est pas un multiple de $3$, donc $1\,204$ n’est pas divisible par $3$.

:::dimostrazione
L’idée est d’écrire le nombre en termes de ses chiffres individuels. Pour $5\,742$, nous avons
$$
\begin{aligned}
5\,742 &= 5 \cdot 1000 + 7 \cdot 100 + 4 \cdot 10 + 2 \\[6pt]
&= 5 \cdot (999 + 1) + 7 \cdot (99 + 1) + 4 \cdot (9 + 1) + 2 \\[6pt]
&= (5 \cdot 999 + 7 \cdot 99 + 4 \cdot 9) + (5 + 7 + 4 + 2) .
\end{aligned}
$$
Les nombres $9$, $99$ et $999$ sont multiples de $9$, donc le premier groupe d’additifs est un multiple de $9$ et aussi de $3$. Le deuxième groupe est la somme des chiffres, à savoir $18$. Par la propriété de sommes de multiples, si $18$ est aussi un multiple de $9$, alors le nombre entier est un multiple de $9$. Si la somme des chiffres n’est pas un multiple de $9$, alors le nombre n’est pas non plus. Sinon, la somme des chiffres, qui est la différence entre le nombre et le premier groupe, serait un multiple de $9$. Le même raisonnement fonctionne avec $3$ au lieu de $9$.
:::
::::

:::teorema{#criterio-11 titolo="Divisibilité par 11"}
Numéroter les chiffres de la droite, en commençant par ceux de la position $1$. Le nombre est divisible par $11$ si la différence entre la somme des chiffres en positions impaires et la somme des chiffres en positions paires (la plus grande somme moins la plus petite) est $0$ ou un multiple de $11$.

Par exemple, dans $8\,294$, les chiffres en positions impaires sont $4$ et $2$, avec la somme $6$, et ceux en positions paires sont $9$ et $8$, avec la somme $17$. La différence est de $17 - 6 = 11$, donc $8\,294$ est de **divisible** par $11$. En effet, $8\,294 = 11 \cdot 754$. Dans le nombre $5\,203$, les deux sommes sont $3 + 2 = 5$ et $0 + 5 = 5$, avec la différence $0$, donc $5\,203$ est également divisible par $11$. En effet, $5\,203 = 11 \cdot 473$. Le test peut être justifié de la même manière que le test pour $9$, en utilisant le fait que $10 = 11 - 1$, $100 = 99 + 1$ et $1000 = 1001 - 1$, où $99$ et $1001 = 11 \cdot 91$ sont des multiples de $11$.
:::

## Nombres premiers et nombres composés

:::definizione{#numeri-primi titolo="Nombres premiers et nombres composés"}
Un nombre naturel supérieur à $1$ est appelé **premier** s’il a exactement deux diviseurs, à savoir $1$ et lui-même. Un nombre supérieur à $1$ qui a d’autres diviseurs est appelé **composé**.

Par exemple, $7$ est premier car ses seuls diviseurs sont $1$ et $7$. Le nombre $15$ est composé car il est également divisible par $3$ et $5$. Le nombre $1$ n’est ni premier ni composé car il n’a qu’un seul diviseur. Par multiplication, les nombres premiers permettent de construire les autres nombres, comme on le verra avec la décomposition en facteurs premiers.
:::

:::teorema{#crivello-di-eratostene titolo="Crible d’Ératosthène"}
Le **crible d’Ératosthène** est une méthode pour trouver tous les premiers jusqu’à un nombre donné. Écrire les nombres commençant à $2$ et répétez deux étapes :

- prendre le premier nombre de la liste qui n’a pas été rayé. Il est premier ;
- couper tous ses multiples suivants.

Pour les nombres jusqu’à $50$, barrer les multiples de $2$ (c’est-à-dire $4$, $6$, $8$, …), puis ceux de $3$ ($9$, $15$, $21$, …, puisque les nombres pairs sont déjà barrés) et enfin ceux de $5$ et de $7$. Après $7$, il n’y a plus rien à couper car le premier multiple de $11$ qui devrait encore être coupé est $11 \cdot 11 = 121$, qui dépasse $50$. Les autres nombres sont les premiers inférieurs à $50$ :
$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 .
$$

::grafico{assi=0 uguale=1 poligoni="1,4 2,4 2,5 1,5;2,4 3,4 3,5 2,5;4,4 5,4 5,5 4,5;6,4 7,4 7,5 6,5;0,3 1,3 1,4 0,4;2,3 3,3 3,4 2,4;6,3 7,3 7,4 6,4;8,3 9,3 9,4 8,4;2,2 3,2 3,3 2,3;8,2 9,2 9,3 8,3;0,1 1,1 1,2 0,2;6,1 7,1 7,2 6,2;0,0 1,0 1,1 0,1;2,0 3,0 3,1 2,1;6,0 7,0 7,1 6,1" linee="0,0 10,0;0,1 10,1;0,2 10,2;0,3 10,3;0,4 10,4;0,5 10,5;0,0 0,5;1,0 1,5;2,0 2,5;3,0 3,5;4,0 4,5;5,0 5,5;6,0 6,5;7,0 7,5;8,0 8,5;9,0 9,5;10,0 10,5" etichette="0.33,4.32,1;1.33,4.32,2;2.33,4.32,3;3.33,4.32,4;4.33,4.32,5;5.33,4.32,6;6.33,4.32,7;7.33,4.32,8;8.33,4.32,9;9.18,4.32,10;0.18,3.32,11;1.18,3.32,12;2.18,3.32,13;3.18,3.32,14;4.18,3.32,15;5.18,3.32,16;6.18,3.32,17;7.18,3.32,18;8.18,3.32,19;9.18,3.32,20;0.18,2.32,21;1.18,2.32,22;2.18,2.32,23;3.18,2.32,24;4.18,2.32,25;5.18,2.32,26;6.18,2.32,27;7.18,2.32,28;8.18,2.32,29;9.18,2.32,30;0.18,1.32,31;1.18,1.32,32;2.18,1.32,33;3.18,1.32,34;4.18,1.32,35;5.18,1.32,36;6.18,1.32,37;7.18,1.32,38;8.18,1.32,39;9.18,1.32,40;0.18,0.32,41;1.18,0.32,42;2.18,0.32,43;3.18,0.32,44;4.18,0.32,45;5.18,0.32,46;6.18,0.32,47;7.18,0.32,48;8.18,0.32,49;9.18,0.32,50" xmin=-0.3 xmax=10.3 ymin=-0.3 ymax=5.3 titolo="Crible d’Ératosthène jusqu’à $50$. Les cases coloriées contiennent les nombres premiers"}

:::

:::teorema{#riconoscere-un-primo titolo="Comment reconnaître un nombre premier"}
Pour déterminer si $n$ est prime, divisez $n$ par les premiers $2$, $3$, $5$, $7$, $11$,... dans l’ordre. S’arrêter au premier nombre premier dont le carré dépasse $n$, sans le tester. Si aucune des divisions exécutées n’a le reste de $0$, le nombre $n$ est premier.

Le test s’arrête là pour la raison suivante. Si $n$ est composé, il peut être écrit comme produit de deux facteurs supérieurs à $1$, à savoir $n = a \cdot b$ avec $a$ inférieur ou égal à $b$. $a \cdot a$ ne dépasse pas $a \cdot b = n$. Un facteur premier $p$ de $a$ est inférieur ou égal à $a$, donc $p \cdot p$ est également inférieur ou égal à $n$. $p$ est donc *parmi* les nombres testés. Puisque $p$ divise $a$ et $a$ divise $n$, la division de $n$ par $p$ a le reste $0$. Par exemple, pour $89$, nous testons $2$, $3$, $5$ et $7$ puisque $11 \cdot 11 = 121$ dépasse $89$. Aucune de ces divisions n’a de reste $0$, donc $89$ est **premier**. Pour $91$, le test $7$ donne $91 = 7 \cdot 13$, donc $91$ est composé.
:::

## Décomposition en facteurs premiers

:::teorema{#scomposizione-in-fattori-primi titolo="Décomposition en facteurs premiers"}
Tout entier naturel strictement supérieur à $1$ s’écrit comme un produit de nombres premiers, unique à l’ordre des facteurs près. Des facteurs répétés peuvent être écrits comme une puissance, par exemple $2 \cdot 2 \cdot 2 = 2^3$.

Décomposer un nombre en facteurs premiers, c’est l’écrire sous cette forme. Par exemple, $60 = 2 \cdot 2 \cdot 3 \cdot 5 = 2^2 \cdot 3 \cdot 5$. Que nous commencions par $60 = 6 \cdot 10$ ou par $60 = 4 \cdot 15$, nous obtenons les mêmes facteurs parce que $6 \cdot 10 = 2 \cdot 3 \cdot 2 \cdot 5$ et $4 \cdot 15 = 2 \cdot 2 \cdot 3 \cdot 5$. La décomposition en facteurs premiers sert à déterminer le PGCD et le PPCM et à simplifier des fractions, comme on le verra dans le chapitre sur les fractions.
:::

:::definizione{#schema-in-colonna titolo="Décomposition en facteurs premiers par divisions successives"}
Pour calculer un nombre, nous pouvons utiliser un **Tableau de division à deux colonnes**. Écrire le nombre à gauche d’une droite verticale. À droite, écrire le plus petit nombre premier qui le divise. Écrire le quotient sous le nombre de départ. Répéter l’opération avec le quotient jusqu’à obtenir $1$. Pour $360$ :
$$
\begin{array}{r|l}
360 & 2 \\
180 & 2 \\
90 & 2 \\
45 & 3 \\
15 & 3 \\
5 & 5 \\
1 &
\end{array}
$$
Les facteurs premiers sont les nombres de la colonne de droite, donc $360 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5 = 2^3 \cdot 3^2 \cdot 5$. Utiliser des tests de divisibilité pour choisir le diviseur pour chaque ligne. Le nombre $360$ se termine en $0$, donc il est pair. Le nombre $45$ est impair et ses chiffres s’additionnent à $9$, donc il est divisible par $3$.
:::

:::esempio{titolo="Décomposition de 1 386 en facteurs premiers"}
$$
\begin{array}{r|l}
1386 & 2 \\
693 & 3 \\
231 & 3 \\
77 & 7 \\
11 & 11 \\
1 &
\end{array}
$$
Le nombre $1\,386$ est pair, donc diviser par $2$ donne $693$. Les chiffres de $693$ additionnent jusqu’à $18$, donc $693$ est divisible par $3$ et $693 : 3 = 231$. La somme des chiffres de $231$ est également un multiple de $3$, à savoir $6$ et $231 : 3 = 77$. Enfin, $77 = 7 \cdot 11$, donc $1\,386 = 2 \cdot 3^2 \cdot 7 \cdot 11$.
:::

## Le plus grand diviseur commun

:::definizione{#massimo-comune-divisore titolo="Le plus grand diviseur commun"}
Un **diviseur commun** de deux nombres ou plus est un nombre qui les divise tous. Le **plus grand diviseur commun** de deux ou plusieurs nombres est le plus grand de leurs diviseurs communs. Le plus grand diviseur commun de $a$ et $b$ est indiqué par $\operatorname{PGCD}(a, b)$.

Par exemple, les diviseurs de $12$ sont $1, 2, 3, 4, 6, 12$, et les diviseurs de $18$ sont $1, 2, 3, 6, 9, 18$. Les diviseurs communs sont $1, 2, 3, 6$, donc $\operatorname{PGCD}(12, 18) = 6$. Le plus grand diviseur commun est utilisé pour diviser différentes quantités en parties égales qui sont le plus grandes possible.
:::

::::teorema{#regola-mcd titolo="Calculer le PGCD à l’aide des facteurs premiers"}
Le PGCD de plusieurs nombres est le produit des seuls facteurs premiers *communs* à toutes les décompositions, chacun étant élevé à son *plus petit* exposant.

Par exemple, $60 = 2^2 \cdot 3 \cdot 5$ et $84 = 2^2 \cdot 3 \cdot 7$. Les facteurs communs sont $2$ et $3$. Le facteur $2$ a l’exposant $2$ dans les deux, et $3$ a l’exposant $1$. Par conséquent
$$
\operatorname{PGCD}(60, 84) = 2^2 \cdot 3 = 12 .
$$
Pour les grands nombres, cette méthode évite de lister tous les diviseurs.

:::dimostrazione
On obtient un diviseur de $60$ en multipliant *certains* des facteurs premiers de $60$. Par exemple, $10 = 2 \cdot 5$ et $12 = 2^2 \cdot 3$ sont des diviseurs de $60$. Ainsi, un diviseur de $60$ ne contient que les facteurs $2$, $3$ et $5$, avec $2$ apparaissant au plus deux fois. Un diviseur commun de $60$ et $84$ ne peut contenir que les facteurs présents dans les deux factorisations, à savoir $2$ et $3$. Chacun ne peut apparaître plus souvent que dans le nombre qui en a moins d’exemplaires. Le plus grand diviseur commun est obtenu en prenant tous ces facteurs, donnant $2^2 \cdot 3 = 12$.
:::
::::

:::esempio{titolo="PGCD de trois nombres"}
Nous calculons $\operatorname{PGCD}(90, 150, 210)$. Les décompositions en facteurs premiers sont
$$
90 = 2 \cdot 3^2 \cdot 5, \qquad 150 = 2 \cdot 3 \cdot 5^2, \qquad 210 = 2 \cdot 3 \cdot 5 \cdot 7 .
$$
Les facteurs communs à ces trois sont $2$, $3$ et $5$. Le facteur $7$ n’apparaît que dans $210$, donc il n’entre pas dans le PGCD. Le plus petit exposant de $3$ est $1$ car $3$ apparaît avec l’exposant $1$ dans $150$ et $210$. Pour la même raison, $5$ est également pris avec l’exposant $1$. Par conséquent, $\operatorname{PGCD}(90, 150, 210) = 2 \cdot 3 \cdot 5 = 30$.
:::

## Plus petit commun multiple

:::definizione{#minimo-comune-multiplo titolo="Plus petit commun multiple"}
Un **multiple commun** de deux nombres ou plus est un nombre qui est un multiple de tous. Le **plus petit commun multiple** de deux ou plusieurs nombres autres que $0$ est le plus petit de leurs multiples communs autres que $0$. Le plus petit commun multiple de $a$ et $b$ est indiqué par $\operatorname{PPCM}(a, b)$.

Par exemple, les multiples de $4$ sont $0, 4, 8, 12, 16, 20, 24, \dots$, et les multiples de $6$ sont $0, 6, 12, 18, 24, \dots$. Les multiples communs autres que $0$ sont $12, 24, 36, \dots$, donc $\operatorname{PPCM}(4, 6) = 12$. Nous excluons $0$ parce que c’est un multiple de chaque nombre. Les multiples communs que nous avons trouvés sont précisément les multiples de $12$, et en général les multiples communs de deux ou plusieurs nombres sont les multiples de leur plus petit commun multiple. Le PPCM s’utilise pour les événements qui se répètent à intervalles réguliers et pour l’addition des fractions, comme on le verra au chapitre consacré aux fractions.

::grafico{assi=0 uguale=1 linee="0,2 25.5,2;25,2.3 25.5,2 25,1.7;0,0 25.5,0;25,0.3 25.5,0 25,-0.3" punti="0,2,pieno;4,2,pieno;8,2,pieno;12,2,pieno;16,2,pieno;20,2,pieno;24,2,pieno;0,0,pieno;6,0,pieno;12,0,pieno;18,0,pieno;24,0,pieno" segmenti="0,0,0,2;12,0,12,2;24,0,24,2" etichette="-0.3,2.6,0;3.7,2.6,4;7.7,2.6,8;11.4,2.6,12;15.4,2.6,16;19.4,2.6,20;23.4,2.6,24;-0.3,-0.9,0;5.7,-0.9,6;11.4,-0.9,12;17.4,-0.9,18;23.4,-0.9,24;-8,1.8,multiples de 4;-8,-0.2,multiples de 6" xmin=-8.5 xmax=26 ymin=-1.8 ymax=3.4 titolo="Les multiples de $4$ (en haut) et les multiples de $6$ (en bas) : les premiers multiples communs autres que $0$ sont $12$ et $24$, et le plus petit est $\operatorname{PPCM}(4, 6) = 12$"}

:::

::::teorema{#regola-mcm titolo="Calculer le PPCM à l’aide des facteurs premiers"}
Le PPCM de plusieurs nombres est le produit de tous les facteurs premiers de leurs décompositions, *à la fois partagée et non partagée*, chacun étant pris une seule fois avec son *plus grand* exposant.

Pour $60 = 2^2 \cdot 3 \cdot 5$ et $84 = 2^2 \cdot 3 \cdot 7$, les facteurs qui apparaissent sont $2$, $3$, $5$ et $7$. Le plus grand exposant de $2$ est $2$, et les autres ont l’exposant $1$. Par conséquent
$$
\operatorname{PPCM}(60, 84) = 2^2 \cdot 3 \cdot 5 \cdot 7 = 420 .
$$

:::dimostrazione
La décomposition en facteurs premiers d’un multiple de $60$ doit contenir tous les facteurs de $60$, à savoir $2^2$, $3$ et $5$. Un multiple de $84$ doit contenir $2^2$, $3$ et $7$. Un multiple commun doit donc contenir $2^2$, $3$, $5$ et $7$, et le plus petit est celui qui ne contient aucun autre facteur, à savoir $2^2 \cdot 3 \cdot 5 \cdot 7 = 420$. En effet, $420 = 60 \cdot 7$ et $420 = 84 \cdot 5$.
:::
::::

:::teorema{#prodotto-mcd-mcm titolo="Produit du PGCD par le PPCM"}
Pour deux nombres naturels $a$ et $b$ autres que $0$, nous avons
$$
\operatorname{PGCD}(a, b) \cdot \operatorname{PPCM}(a, b) = a \cdot b .
$$
Pour $60$ et $84$, nous avons $12 \cdot 420 = 5\,040$ et aussi $60 \cdot 84 = 5\,040$. En effet, chaque facteur premier apparaît dans le PGCD avec le plus petit exposant et dans le PPCM avec le plus grand. Dans leur produit, il apparaît donc avec la somme de ces deux exposants, comme dans le produit $a \cdot b$. Le facteur $5$, par exemple, apparaît dans $60$ et n’apparaît pas dans $84$. Il est absent du PGCD et apparaît une fois dans le PPCM, tout comme dans $60 \cdot 84$. La règle nous permet de vérifier les calculs ou de trouver le PPCM à partir du PGCD. Par exemple, $\operatorname{PGCD}(12, 18) = 6$, donc $\operatorname{PPCM}(12, 18) = \dfrac{12 \cdot 18}{6} = 36$.
:::

:::attenzione
La règle est valable pour les nombres *deux*. Pour trois nombres, le produit de la CGM et de la CML diffère généralement du produit de la CGM. Pour $2$, $4$ et $8$, nous avons $\operatorname{PGCD} = 2$ et $\operatorname{PPCM} = 8$, donc $2 \cdot 8 = 16$, alors que $2 \cdot 4 \cdot 8 = 64$.
:::

## Nombres premiers entre eux

:::definizione{#numeri-primi-tra-loro titolo="Nombres premiers entre eux"}
Deux nombres naturels sont appelés **premiers entre eux** si leur plus grand diviseur commun est $1$, c’est-à-dire si leur seul diviseur commun est $1$.

Par exemple, $8 = 2^3$ et $15 = 3 \cdot 5$ sont premiers entre eux car leurs décompositions en facteurs premiers n’ont aucun facteur commun. En revanche, $14 = 2 \cdot 7$ et $21 = 3 \cdot 7$ ne sont pas premiers entre eux car $\operatorname{PGCD}(14, 21) = 7$. Le PGCD de deux nombres premiers entre eux vaut $1$. La règle du produit du PGCD et du PPCM donne donc $\operatorname{PPCM}(a, b) = a \cdot b$. Par exemple, $\operatorname{PPCM}(8, 15) = 120$.
:::

:::attenzione
Deux nombres premiers entre eux peuvent tous deux être composés. Les nombres $8$ et $15$ sont composés, mais ils sont premiers entre eux. Deux premiers distincts, tels que $5$ et $13$, sont toujours coprimes parce que les seuls diviseurs de chacun sont $1$ et le nombre lui-même.
:::

:::osservazione{#consecutivi-primi-tra-loro titolo="Entiers consécutifs"}
Deux entiers consécutifs, par exemple $27$ et $28$, sont toujours premiers entre eux. Un diviseur commun de $27$ et $28$ divise également leur différence par la propriété de différences de multiples, et cette différence est $28 - 27 = 1$. Puisque le seul diviseur de $1$ est $1$, le PGCD est $1$. En effet, $27 = 3^3$ et $28 = 2^2 \cdot 7$ n’ont aucun facteur commun.
:::

## Problèmes faisant intervenir le PGCD et le PPCM

:::osservazione{#problemi-con-il-mcd titolo="Problèmes faisant intervenir le PGCD"}
Le plus grand diviseur commun résout des problèmes dans lesquels différentes quantités sont divisées en parties *égal* qui sont le plus grandes possible, sans rien laisser.

Un plancher rectangulaire mesure $480$ cm par $360$ cm et doit être recouvert des plus grandes tuiles carrées identiques possibles sans les couper. La longueur du côté d’une tuile doit être un diviseur de $480$ de sorte qu’un nombre entier de tuiles s’adapte le long du côté plus long, et il doit également être un diviseur de $360$ pour le côté plus court. La plus grande longueur du côté possible est donc $\operatorname{PGCD}(480, 360)$. Comme $480 = 2^5 \cdot 3 \cdot 5$ et $360 = 2^3 \cdot 3^2 \cdot 5$, nous avons
$$
\operatorname{PGCD}(480, 360) = 2^3 \cdot 3 \cdot 5 = 120 .
$$
Les carreaux ont une longueur du côté $120$ cm. Il y a des carreaux $480 : 120 = 4$ le long du côté plus long et $360 : 120 = 3$ le long du côté plus court, donc des carreaux $4 \cdot 3 = 12$ sont nécessaires.

::grafico{assi=0 uguale=1 poligoni="0,0 8,0 8,6 0,6" linee="0,0 8,0 8,6 0,6 0,0" segmenti="2,0,2,6;4,0,4,6;6,0,6,6;0,2,8,2;0,4,8,4" etichette="3.3,-0.8,480 cm;-2.3,2.9,360 cm;0.15,6.35,120 cm" xmin=-2.6 xmax=8.5 ymin=-1.4 ymax=7 titolo="Le sol de $480$ cm par $360$ cm couvert de carreaux carrés $4 \cdot 3 = 12$ de longueur du côté $\operatorname{PGCD}(480, 360) = 120$ cm"}

De même, les stylos $36$ et $48$ peuvent être divisés entre au plus des boîtiers $\operatorname{PGCD}(36, 48) = 12$ identiques, chacun avec des stylos $36 : 12 = 3$ et des crayons $48 : 12 = 4$.
:::

:::osservazione{#problemi-con-il-mcm titolo="Problèmes faisant intervenir le PPCM"}
Le plus petit commun multiple résout des problèmes dans lesquels deux ou plusieurs événements se répètent à intervalles réguliers et nous voulons savoir quand ils vont se reproduire *ensemble* ou des problèmes qui demandent la plus petite quantité qui peut être obtenue en utilisant différentes tailles de colis.

Luca travaille le quart de nuit tous les jours de l’$6$ et Sara tous les jours de l’$10$, et les deux travaillent ce soir. Les trajets de Luca ont lieu les jours $6, 12, 18, 24, 30, \dots$, c’est-à-dire tous les $6$ jours. Ceux de Sara ont lieu tous les $10$ jours. Le premier jour où ils travaillent ensemble à nouveau correspond donc au plus petit multiple commun. Comme $6 = 2 \cdot 3$ et $10 = 2 \cdot 5$, nous avons $\operatorname{PPCM}(6, 10) = 2 \cdot 3 \cdot 5 = 30$, et leur prochain poste partagé est en $30$ jours.

::grafico{assi=0 uguale=1 linee="0,2 31.5,2;31,2.3 31.5,2 31,1.7;0,0 31.5,0;31,0.3 31.5,0 31,-0.3" punti="0,2,pieno;6,2,pieno;12,2,pieno;18,2,pieno;24,2,pieno;30,2,pieno;0,0,pieno;10,0,pieno;20,0,pieno;30,0,pieno" segmenti="0,0,0,2;30,0,30,2" etichette="-0.3,2.6,0;5.7,2.6,6;11.4,2.6,12;17.4,2.6,18;23.4,2.6,24;29.4,2.6,30;-0.3,-0.9,0;9.4,-0.9,10;19.4,-0.9,20;29.4,-0.9,30;-6,1.8,Luca;-6,-0.2,Sara" xmin=-6.5 xmax=32 ymin=-1.8 ymax=3.4 titolo="Les quarts de nuit de Luca (tous les $6$ jours) et de Sara (tous les $10$ jours) : leurs quarts coïncident à nouveau après $\operatorname{PPCM}(6, 10) = 30$ jours"}

Le PPCM est supérieur ou égal à chacun des nombres donnés et le PGCD est inférieur ou égal à chacun d’eux. Cela nous permet de vérifier si la réponse à un problème a un sens.
:::
