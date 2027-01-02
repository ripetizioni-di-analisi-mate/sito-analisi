---
titolo: "Lois conjointes, covariance et transformations"
sommario: "Déduire de la loi d’un couple ses lois marginales et conditionnelles ainsi que sa covariance. Déterminer la loi de la somme, du minimum, du maximum et d’autres fonctions des deux variables."
---

Les chapitres 5 et 6 étudiaient une variable aléatoire à la fois. De nombreuses enquêtes relèvent cependant deux grandeurs sur une même unité statistique. Une pièce fabriquée subit deux contrôles, ou bien on relève à la fois le temps de travail d’un étudiant et sa note à l’examen. Ce chapitre calcule par exemple la probabilité qu’une pièce réussisse les deux contrôles, qui vaut $0.40$ dans la première section. On cherche ensuite à savoir si le premier résultat modifie les probabilités associées au second. Dans cet exemple, la probabilité de réussir le deuxième contrôle vaut $0.60$. Elle tombe à $\dfrac47\approx0.571$ lorsqu’on sait que la pièce a réussi le premier.

On résume la relation entre deux variables par la covariance et par le coefficient de corrélation, qui vaut $\pm1$ lorsqu’une variable est une fonction linéaire de l’autre. On détermine ensuite la loi de grandeurs construites à partir de plusieurs variables. On étudie notamment la somme $X+Y$, comme la durée totale de deux étapes de travail, le maximum de plusieurs durées, comme l’instant où le dernier de trois étudiants rend sa copie, et les nouvelles coordonnées obtenues par transformation. La dernière section décompose la variance du nombre de pièces produites selon deux modes en une part liée à la dispersion au sein de chaque mode et une part due à la différence entre les moyennes.

Ce chapitre clôt la partie consacrée aux probabilités (chapitres 3 à 7) et s’appuie sur l’indépendance des événements étudiée au chapitre 4. Au chapitre 8, la moyenne de l’échantillon est la somme des variables indépendantes $n$ divisée par $n$, et sa variance est calculée avec la formule de la variance d’une somme donnée dans ce chapitre. Au chapitre 12, la covariance et la corrélation sont calculées à partir de données.

## Loi conjointe d’un couple

:::definizione{#congiunta titolo="Loi conjointe et fonction de répartition"}
On lance deux dés. Soit $X$ le résultat du premier et $Y$ celui du second. Les $36$ issues sont équiprobables. L’événement « le résultat du premier dé est au plus $2$ et celui du second au plus $3$ » comporte $2\cdot3=6$ issues, donc sa probabilité vaut $\dfrac{6}{36}=\dfrac16$.

L’attribution des probabilités à tous les événements concernant le point $(X,Y)$ du plan s’appelle la **loi conjointe** de $X$ et $Y$. La **fonction de répartition conjointe** attribue à chaque paire de seuils $(x,y)$ la probabilité que $X$ soit au plus $x$ et, en même temps, $Y$ soit au plus $y$ :
$$
F_{X,Y}(x,y)=P(X\le x,\ Y\le y).
$$
Dans l’exemple des dés, $F_{X,Y}(2,3)=\dfrac16$. Pour une seule variable, on retrouve la fonction de répartition $F_X(x)=P(X\le x)$ des chapitres 5 et 6.

La distribution de $X$ seule est appelée la distribution marginale de $X$, et $F_X$ sa fonction de répartition marginale. À mesure que $y$ augmente, l’événement $\{X\le x,\ Y\le y\}$ comprend de plus en plus de résultats et tend vers $\{X\le x\}$. Par conséquent
$$
F_X(x)=\lim_{y\to+\infty}F_{X,Y}(x,y),\qquad
F_Y(y)=\lim_{x\to+\infty}F_{X,Y}(x,y).
$$
La fonction de répartition conjointe conjointe donne la probabilité de chaque rectangle. Pour $a<b$ et $c<d$, la probabilité du rectangle $(a,b]\times(c,d]$ est
$$
\begin{aligned}
P(a<X\le b,\ c<Y\le d)
&=F_{X,Y}(b,d)-F_{X,Y}(a,d)\\[6pt]
&\quad-F_{X,Y}(b,c)+F_{X,Y}(a,c).
\end{aligned}
$$
Le terme $F_{X,Y}(b,d)$ comprend tous les points avec $X\le b$ et $Y\le d$. La première soustraction enlève la région $\{X\le a,\ Y\le d\}$, à gauche du rectangle. La seconde enlève la région $\{X\le b,\ Y\le c\}$, au-dessous du rectangle. Les points $X\le a$ et $Y\le c$ appartiennent aux deux régions et ont été supprimés deux fois, donc $F_{X,Y}(a,c)$ est ajouté une fois.

Avec les dés, pour $a=2$, $b=4$, $c=1$, $d=3$, la formule donne $\dfrac{12-6-4+2}{36}=\dfrac19$. Le rectangle contient en effet les $4$ issues qui vérifient $X\in\{3,4\}$ et $Y\in\{2,3\}$.

::grafico{assi=0 xmin=-0.45 xmax=4.35 ymin=-0.65 ymax=4.8 poligoni="1,2 3,2 3,4 1,4" segmenti="1,0,1,4;3,0,3,4;0,2,3,2;0,4,3,4" unicolore=1 vettori="-0.12,0,4.2,0;0,-0.35,0,4.65" etichette="4.23,-0.27,x;0.06,4.65,y;0.95,-0.34,a;2.97,-0.34,b;-0.25,1.97,c;-0.25,3.97,d;1.25,3.53,R" titolo="Les quatre seuils a, b, c, d dans la fonction de répartition conjointe définissent le rectangle R souligné."}
:::

:::definizione{#masse-congiunte titolo="Probabilités conjointes et marginales dans le cas discret"}
On lance deux fois une pièce équilibrée. Soit $X$ le nombre de faces obtenues au premier lancer et $Y$ le nombre total de faces obtenues en deux lancers. Les quatre issues HH, HT, TH, TT (H pour face, T pour pile) ont chacune pour probabilité $\dfrac14$ et donnent les couples $(1,2)$, $(1,1)$, $(0,1)$, $(0,0)$. On inscrit les probabilités dans un tableau avec $X$ en lignes et $Y$ en colonnes.

| $X$ | $Y=0$ | $Y=1$ | $Y=2$ | Total général |
| ---: | ---: | ---: | ---: | ---: |
| $0$ | $\dfrac14$ | $\dfrac14$ | $0$ | $\dfrac12$ |
| $1$ | $0$ | $\dfrac14$ | $\dfrac14$ | $\dfrac12$ |
| Total général | $\dfrac14$ | $\dfrac12$ | $\dfrac14$ | $1$ |

Si $X$ et $Y$ sont discrets, la **probabilité conjointe** à $(x,y)$ est
$$
p_{X,Y}(x,y)=P(X=x,\ Y=y).
$$
Dans les tableaux $p_{X,Y}(0,1)=\dfrac14$ et $p_{X,Y}(0,2)=0$. Les masses sont non négatives et s’élèvent à $1$ ; les paires à masse positive forment le support. La probabilité d’une région est la somme des masses des paires qui lui appartiennent, par exemple $P(Y>X)=p_{X,Y}(0,1)+p_{X,Y}(1,2)=\dfrac12$.

La probabilité $P(X=x)$ est la somme de la ligne de $x$, et $P(Y=y)$ la somme de la colonne de $y$. Ces distributions sont appelées **masses de probabilité marginales**, car dans le tableau elles apparaissent dans les marges, comme des totaux de lignes et de colonnes :
$$
p_X(x)=\sum_y p_{X,Y}(x,y),\qquad
p_Y(y)=\sum_x p_{X,Y}(x,y).
$$
Lorsque $X$ et $Y$ ne prennent que les valeurs $0$ et $1$, on écrit brièvement $p_{ij}=P(X=i,\ Y=j)$. Par exemple $p_{10}=P(X=1,\ Y=0)$.
:::

:::esempio{titolo="Deux inspections de la même unité"}
Une unité fait l’objet de deux inspections. Soit $X$ indiquer un résultat positif lors de la première inspection et $Y$ un résultat positif lors de la seconde. Un indicateur est égal à $1$ lorsque l’événement se produit et à $0$ autrement.

| $X$ | $Y=0$ | $Y=1$ | Total général |
| ---: | ---: | ---: | ---: |
| $0$ | $0.10$ | $0.20$ | $0.30$ |
| $1$ | $0.30$ | $0.40$ | $0.70$ |
| Total général | $0.40$ | $0.60$ | $1$ |

La probabilité de deux résultats positifs est de $p_{11}=0.40$, car l’événement correspond à une seule cellule. La probabilité d’un résultat positif lors de la première inspection est de $0.70$, car les deux cellules de la deuxième rangée sont ajoutées. La probabilité d’un résultat exactement positif est $p_{01}+p_{10}=0.20+0.30=0.50$, car les deux cellules dans lesquelles les indicateurs diffèrent sont ajoutées.
:::

## Densités conjointes et domaine d’intégration

:::definizione{#densita-congiunta titolo="Densités conjointes et marginales"}
Un point est choisi au hasard dans le carré $(0,1)\times(0,1)$, de sorte que la probabilité de chute dans une région du carré égale la superficie de la région. Soient $X$ et $Y$ soient les coordonnées du point. La probabilité que le point tombe sous la ligne $x+y=1$ est la zone du triangle avec les sommets $(0,0)$, $(1,0)$, $(0,1)$, c’est-à-dire $\dfrac12$. La même probabilité est la double intégrale de la fonction égale à $1$ sur le carré et $0$ à l’extérieur :
$$
P(X+Y<1)=\iint_{\{x+y<1\}}1\,dx\,dy=\frac12.
$$

Une paire a une **densité conjointe** $f_{X,Y}$ si la probabilité de chaque région $A$ du plan (un rectangle, un triangle, un disque) est obtenue en intégrant $f_{X,Y}$ sur $A$ :
$$
P((X,Y)\in A)=\iint_A f_{X,Y}(x,y)\,dx\,dy.
$$
Une densité conjointe est positive ou nulle et son intégrale sur le plan entier vaut $1$. Comme il est zéro en dehors de la région où se trouve $(X,Y)$, une probabilité est calculée en intégrant au-dessus de l’intersection de $A$ la région où la densité est positive. Les points de contact de la frontière, comme un segment ou un sommet, n’ont pas de zone et ne contribuent pas à l’intégrale.

La densité de $X$ seul est appelée la **densité marginale** de $X$. Il est obtenu en fixant $x$ et en intégrant la densité conjointe le long de la ligne verticale à travers $x$ ; pour la densité marginale de $Y$, on utilise des lignes horizontales :
$$
\begin{aligned}
f_X(x)&=\int_{\mathbb R}f_{X,Y}(x,y)\,dy,\\[6pt]
f_Y(y)&=\int_{\mathbb R}f_{X,Y}(x,y)\,dx.
\end{aligned}
$$
Dans le carré, pour $0<x<1$, on a $f_X(x)=\displaystyle\int_0^1 1\,dy=1$, donc $X$ est uniforme sur $(0,1)$.
:::

:::esempio{titolo="Sections d’un support triangulaire"}
La densité est égale à $2$ sur le triangle $0<y<x<1$ et zéro ailleurs. Le triangle a la zone $\dfrac12$, donc l’intégrale de la densité est égale à $2\cdot\dfrac12=1$. Pour $0<x<1$, la section verticale du triangle passe de $y=0$ à $y=x$. Pour $0<y<1$, la section horizontale s’étend de $x=y$ à $x=1$. L’intégration sur les sections transversales donne deux densités marginales différentes, les deux zéros à l’extérieur de $(0,1)$ :
$$
f_X(x)=\int_0^x 2\,dy=2x,\qquad
f_Y(y)=\int_y^1 2\,dx=2(1-y).
$$

::grafico{xmin=-0.13 xmax=1.24 ymin=-0.12 ymax=1.22 poligoni="0,0 1,0 1,1" linee="0,0 1,1 1,0" segmenti="0.55,0,0.55,0.55;0.32,0.32,1,0.32" etichette="0.73,0.16,D;0.31,0.6,y=x" titolo="Support triangulaire D avec une section verticale et horizontale"}

Une probabilité qui concerne uniquement $Y$ est calculée avec la densité marginale de $Y$. Par exemple
$$
P\left(Y>\frac12\right)=\int_{1/2}^1 2(1-y)\,dy=\Big[2y-y^2\Big]_{1/2}^1=1-\frac34=\frac14.
$$
La valeur est inférieure à $\dfrac12$ parce que, à mesure que $y$ augmente, les sections transversales horizontales du triangle deviennent plus courtes et la densité marginale diminue.

::grafico{xmin=-0.15 xmax=1.3 ymin=-0.18 ymax=2.3 nomi="y,f" linee="-0.12,0 0,0 0,2 1,0 1.2,0" poligoni="0.5,0 0.5,1 1,0" segmenti="0.5,0,0.5,1" titolo="Densité marginale $f_Y(y)=2(1-y)$ sur $(0,1)$. Le triangle ombragé a la base $\dfrac{1}{2}$ et la hauteur $1$, donc sa surface est $P\left(Y>\dfrac{1}{2}\right)=\dfrac{1}{4}$."}
:::

:::attenzione{titolo="Deux lois marginales à densité"}
Soit $X$ uniforme sur $(0,1)$ et laissez $Y=X$. Les deux distributions marginales sont uniformes sur $(0,1)$. Le point $(X,Y)$ se trouve avec la probabilité $1$ sur la diagonale $y=x$, qui a une surface zéro. Une densité conjointe attribuerait la probabilité $0$ à cette ligne, car l’intégrale sur un ensemble de zone zéro est nul. Par conséquent, cette paire a deux distributions marginales avec densités mais pas de densité conjointe.
:::

## Conditionnement et indépendance

:::definizione{#condizionamento titolo="Lois conditionnelles"}
Pour les deux inspections, supposons que la première inspection soit positive, soit $X=1$. Les deux cellules de la rangée $X=1$ restent possibles, avec les masses $0.30$ et $0.40$ et le total $0.70$. La division par le total donne les probabilités $\dfrac37$ pour $Y=0$ et $\dfrac47$ pour $Y=1$. Ce calcul est la probabilité conditionnelle du chapitre 4, $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, appliquée aux événements $\{X=x\}$ et $\{Y=y\}$.

Dans les symboles, lorsque $X$ est discret et $p_X(x)>0$, la distribution conditionnelle de $Y$ donnée $X=x$ a des masses
$$
p_{Y\mid X}(y\mid x)=\frac{p_{X,Y}(x,y)}{p_X(x)}.
$$

Pour une paire avec une densité, l’événement $\{X=x\}$ a une probabilité zéro, comme chaque valeur unique d’une variable avec une densité (chapitre 6), de sorte qu’on ne peut pas diviser par $P(X=x)$. La densité marginale $f_X(x)$ est utilisée à sa place. Lorsque $0<f_X(x)<\infty$, la **densité conditionnelle** de $Y$ donné $X=x$ est
$$
f_{Y\mid X}(y\mid x)=\frac{f_{X,Y}(x,y)}{f_X(x)}.
$$
Le numérateur, en fonction de $y$, est la section verticale de la densité conjointe à $x$, et $f_X(x)$ est l’intégrale de cette section. Par conséquent, le rapport a une $1$ intégrale et est une densité en $y$.

Le **espérance conditionnelle** $E[Y\mid X=x]$ est la moyenne de $Y$ calculée avec la distribution conditionnelle de $Y$ donnée par $X=x$ :
$$
E[Y\mid X=x]=\sum_y y\,p_{Y\mid X}(y\mid x)
\quad\text{ou}\quad
E[Y\mid X=x]=\int_{\mathbb R} y\,f_{Y\mid X}(y\mid x)\,dy.
$$
La **variance conditionnelle** $\operatorname{Var}(Y\mid X=x)$ est la variance de la même distribution, c’est-à-dire $E[Y^2\mid X=x]-E[Y\mid X=x]^2$, où $E[Y^2\mid X=x]$ est la moyenne de $Y^2$ sous cette distribution. Pour les deux contrôles, sachant $X=1$, l’indicatrice $Y$ vaut $1$ avec la probabilité $\dfrac47$. On obtient donc $E[Y\mid X=1]=\dfrac47$ et $\operatorname{Var}(Y\mid X=1)=\dfrac47\cdot\dfrac37=\dfrac{12}{49}$. Vu $X=0$, au lieu de $E[Y\mid X=0]=\dfrac{0.20}{0.30}=\dfrac23$.

L’espérance conditionnelle dépend de la valeur $x$. Le remplacement de $x$ par la variable $X$ donne la variable aléatoire $E[Y\mid X]$, qui est égale à $E[Y\mid X=x]$ lorsque $X=x$. Pour les deux inspections, $E[Y\mid X]$ équivaut à $\dfrac23$ avec probabilité $0.30$ et $\dfrac47$ avec probabilité $0.70$. De même, $\operatorname{Var}(Y\mid X)$ est égal à $\operatorname{Var}(Y\mid X=x)$ lorsque $X=x$.
:::

:::esempio{titolo="Normalisation d’une section transversale"}
Si la densité est égale à $2$ pour $0<y<x<1$, alors $f_X(x)=2x$ pour $0<x<1$. Pour $X=x$ fixe, la densité conditionnelle est égale à $\dfrac{2}{2x}=\dfrac1x$ sur $(0,x)$ et zéro ailleurs. Il est constant sur un intervalle de longueur $x$, donc il est la densité uniforme sur $(0,x)$. En particulier $P\left(Y\le\dfrac{x}{2}\ \middle|\ X=x\right)=\dfrac1x\cdot\dfrac x2=\dfrac12$.

Pour $x=\dfrac12$, la densité conditionnelle est égale à $2$ sur $\left(0,\dfrac12\right)$, et pour $x=1$, elle est égale à $1$ sur $(0,1)$. Dans les deux cas, le rectangle sous le graphique a la zone $1$.

::grafico{xmin=-0.12 xmax=1.3 ymin=-0.18 ymax=2.4 nomi="y,f" linee="-0.1,0 0,0 0,2 0.5,2 0.5,0 1.2,0;0,1 1,1 1,0" poligoni="0,0 0.25,0 0.25,2 0,2" segmenti="0.25,0,0.25,2" etichette="0.55,2.1,X = 0.5;1.04,1.12,X = 1" titolo="Densité conditionnelle de $Y$ donnée par $X=\dfrac{1}{2}$ et sa forme limitative au point de départ $X=1$. La zone ombragée est égale à $P\left(Y\le\dfrac{1}{4}\ \middle|\ X=\dfrac{1}{2}\right)=\dfrac{1}{2}$."}

La moyenne de la loi uniforme sur $(0,x)$ est le point médian $\dfrac x2$ et sa variance est $\dfrac{x^2}{12}$ (chapitre 6). Par conséquent, $E[Y\mid X=x]=\dfrac x2$, $\operatorname{Var}(Y\mid X=x)=\dfrac{x^2}{12}$ et $E[Y\mid X]=\dfrac X2$.
:::

::::teorema{#indipendenza-congiunta titolo="Factorisation et indépendance"}
Pour deux dés lancés séparément, $P(X\le2,\ Y\ge5)=\dfrac{2\cdot2}{36}=\dfrac19$, ce qui est aussi le produit $P(X\le2)\,P(Y\ge5)=\dfrac13\cdot\dfrac13=\dfrac19$. Au chapitre 4, deux événements $A$ et $B$ étaient dits indépendants si $P(A\cap B)=P(A)P(B)$. Pour deux variables, on exige cette égalité pour tous les événements construits à partir de $X$ et de $Y$.

Les variables $X$ et $Y$ sont **indépendant** si
$$
P(X\in A,\ Y\in B)=P(X\in A)\,P(Y\in B)
$$
pour tous les ensembles de nombres réels $A$ et $B$ (intervalles, unions d’intervalles, points uniques).

- Si la paire est discrète, l’indépendance est équivalente à $p_{X,Y}(x,y)=p_X(x)\,p_Y(y)$ pour chaque paire $(x,y)$.
- Si la paire a une densité conjointe, l’indépendance est équivalente à $f_{X,Y}(x,y)=f_X(x)\,f_Y(y)$ presque partout dans le plan.

« Presque partout » signifie à tous les points, sauf au plus dans un ensemble de zones zéro, comme une ligne. Changer une densité sur un ensemble de zone zéro ne change aucune probabilité, car l’intégrale sur cet ensemble est nul.

:::dimostrazione
Un cas discret. Si $X$ et $Y$ sont indépendants, l’égalité appliquée aux ensembles $A=\{x\}$ et $B=\{y\}$ donne $p_{X,Y}(x,y)=p_X(x)p_Y(y)$. Inversement, si le facteur masses est facteur, la somme des masses sur $A\times B$ se divise en deux sommes :
$$
P(X\in A,\ Y\in B)=\sum_{x\in A}\sum_{y\in B}p_X(x)p_Y(y)
=\sum_{x\in A}p_X(x)\sum_{y\in B}p_Y(y)=P(X\in A)\,P(Y\in B).
$$

Cas avec une densité. Si $f_{X,Y}=f_Xf_Y$, le même calcul avec intégrales en lieu et place des sommes donne
$$
P(X\in A,\ Y\in B)=\int_A f_X(x)\,dx\int_B f_Y(y)\,dy=P(X\in A)\,P(Y\in B).
$$
Inversement, si $X$ et $Y$ sont indépendants, pour chaque paire de seuils
$$
F_{X,Y}(x,y)=F_X(x)F_Y(y)=\int_{-\infty}^x\!\!\int_{-\infty}^y f_X(s)f_Y(t)\,dt\,ds.
$$
Ainsi, $f_Xf_Y$ et $f_{X,Y}$ donnent la même fonction de répartition conjointe et, par la formule rectangle, la même probabilité pour chaque rectangle. Chaque région du plan est approximative par les unions de rectangles, de sorte que les deux fonctions donnent la même probabilité à chaque région et diffèrent au plus sur un ensemble de zone zéro.
:::
::::

:::attenzione{titolo="Factorisation et forme du support"}
Si la densité conjointe est positive sur une région qui n’est pas un rectangle avec des côtés parallèles aux axes, $X$ et $Y$ sont dépendants. En effet, si les deux densités marginales sont positives à deux intervalles, le produit $f_X(x)f_Y(y)$ est positif à tous les points avec $f_X(x)>0$ et $f_Y(y)>0$, qui forment un rectangle ; ce rectangle contient des points en dehors de la région, où la densité conjointe est nul.

Avec la densité $2$ sur le triangle $0<y<x<1$, les densités marginales sont $f_X(x)=2x$ et $f_Y(y)=2(1-y)$, toutes deux positives sur $(0,1)$. Au point $\left(\dfrac14,\dfrac34\right)$, leur produit est égal à $2\cdot\dfrac14\cdot2\left(1-\dfrac34\right)=\dfrac12\cdot\dfrac12=\dfrac14$, alors que la densité conjointe est nul, parce que le point est $y>x$. Il en va de même pour l’ensemble du triangle $0<x<y<1$, de la zone $\dfrac12$, de sorte que $X$ et $Y$ sont dépendants.

::grafico{xmin=-0.12 xmax=1.25 ymin=-0.12 ymax=1.2 uguale=1 poligoni="0,0 1,0 1,1" linee="0,1 1,1 1,0" segmenti="0,0,1,1" punti="0.25,0.75,pieno,P" etichette="0.68,0.2,f = 2;0.12,0.9,f = 0" titolo="La densité conjointe n’est positive qu’à l’intérieur du triangle ombragé, tandis que le produit des densités marginales est positif sur l’ensemble du carré $(0,1)^2$. Les deux valeurs diffèrent à $P=\left(\dfrac{1}{4},\dfrac{3}{4}\right)$."}
:::

:::osservazione
Pour les variables discrètes avec des valeurs finiement nombreuses, l’indépendance peut également être vérifiée en comparant les distributions conditionnelles avec la distribution marginale. Pour les deux inspections, la probabilité d’une deuxième inspection positive étant donnée que la première est positive équivaut à $\dfrac{0.40}{0.70}=\dfrac47\approx0.571$. La probabilité marginale d’une seconde inspection positive est égale à $0.60$. Comme les deux valeurs diffèrent, les variables sont dépendantes.

Dans un tableau de deux indicateurs, la cellule $p_{11}$ et les deux distributions marginales déterminent les trois autres cellules :
$$
p_{10}=p_X(1)-p_{11},\qquad
p_{01}=p_Y(1)-p_{11},\qquad
p_{00}=1-p_X(1)-p_Y(1)+p_{11}.
$$
Si $p_{11}=p_X(1)\,p_Y(1)$, la première formule donne $p_{10}=p_X(1)\big(1-p_Y(1)\big)=p_X(1)\,p_Y(0)$, et les deux autres facteurs de la même façon. Par conséquent, pour deux indicateurs, vérifier la cellule $p_{11}$ suffit.
:::

## Espérances de fonctions et covariance

:::definizione{#attesa-congiunta titolo="Espérance d’une fonction d’un couple"}
Pour les deux inspections, le nombre de résultats positifs est de $X+Y$. Sa espérance est la somme des valeurs de $x+y$ dans les quatre cellules, chaque fois la masse de sa cellule :
$$
E[X+Y]=0\cdot0.10+1\cdot0.20+1\cdot0.30+2\cdot0.40=1.30.
$$

Soit $g(x,y)$ une fonction de deux variables. Le **espérance mathématique** de $g(X,Y)$ est la moyenne des valeurs de $g$ pondérées par la masse ou par la densité de la paire :
$$
\begin{aligned}
E[g(X,Y)]
&=\sum_{x,y}g(x,y)p_{X,Y}(x,y)
&&\text{dans le cas discret},\\[6pt]
E[g(X,Y)]
&=\iint_{\mathbb R^2}g(x,y)f_{X,Y}(x,y)\,dx\,dy
&&\text{lorsqu’il y a une densité}.
\end{aligned}
$$
Les formules s’appliquent lorsque $g(X,Y)$ est intégrable, c’est-à-dire lorsque la même somme ou intégrale avec $|g|$ au lieu de $g$ est finie.

Si $g$ ne dépend que d’une seule coordonnée, la distribution marginale suffit ; pour $g(x,y)=xy$, la loi conjointe est nécessaire.

Si $X$ et $Y$ sont indépendants, la masse conjointe est le produit des masses marginales et la somme se divise :
$$
E[XY]=\sum_{x,y}xy\,p_X(x)p_Y(y)=\sum_x x\,p_X(x)\sum_y y\,p_Y(y)=E[X]\,E[Y].
$$
Avec densités, le même calcul est maintenu avec des intégrales.
:::

:::definizione{#covarianza titolo="Covariance et transformations affines"}
Une paire prend les valeurs $(1,2)$ et $(3,6)$, chacune avec la probabilité $\dfrac12$, donc elle a des moyens $\mu_X=2$ et $\mu_Y=4$ ($\mu$ est lu « mu »). Les écarts par rapport aux moyennes sont $-1$ et $-2$ dans le premier résultat, $1$ et $2$ dans le second. Dans les deux résultats, les deux variables se situent du même côté de leurs moyennes respectives, de sorte que le produit des écarts est positif et égal à $2$, et sa moyenne égale également $2$.

Soient $X$ et $Y$ aient des secondes minutes finies, c’est-à-dire des $E[X^2]$ et $E[Y^2]$, et que $\mu_X=E[X]$ et $\mu_Y=E[Y]$. Le **covariance** de $X$ et $Y$ est l’espérance du produit de leurs écarts par rapport à leurs moyennes respectives :
$$
\begin{aligned}
\operatorname{Cov}(X,Y)
&=E[(X-\mu_X)(Y-\mu_Y)]\\[6pt]
&=E[XY]-\mu_X\mu_Y.
\end{aligned}
$$
La deuxième forme suit en élargissant le produit,
$$
(X-\mu_X)(Y-\mu_Y)=XY-\mu_YX-\mu_XY+\mu_X\mu_Y.
$$
Par linéarité de l’espérance, les deuxième et troisième termes ont l’espérance $-\mu_Y\mu_X$ et $-\mu_X\mu_Y$, et le dernier terme constant a l’espérance $\mu_X\mu_Y$. Donc ce qui reste est $E[XY]-\mu_X\mu_Y$. Dans les exemples $E[XY]=\dfrac{1\cdot2+3\cdot6}{2}=10$ et $10-2\cdot4=2$.

La covariance est positive lorsque les produits positifs prédominent dans la moyenne pondérée, c’est-à-dire les résultats dans lesquels les deux écarts ont le même signe, et négative lorsque ceux avec des signes opposés prédominent. Ses unités sont le produit des unités de $X$ et $Y$, par exemple mètres fois kilogrammes.

Trois règles de calcul découlent de la définition.

- Si $Y=X$, les deux déviations coïncident, donc $\operatorname{Cov}(X,X)=E[(X-\mu_X)^2]=\operatorname{Var}(X)$.
- Remplacer $X$ par $a+bX$, la moyenne devient $a+b\mu_X$ et l’écart devient $b(X-\mu_X)$ ; de même, l’écart de $c+dY$ est $d(Y-\mu_Y)$. Donc $\operatorname{Cov}(a+bX,c+dY)=bd\operatorname{Cov}(X,Y)$.
- La covariance est linéaire dans chaque variable, car l’écart d’une combinaison linéaire est la même combinaison des écarts. Par exemple $\operatorname{Cov}(X,X-2Y)=\operatorname{Cov}(X,X)-2\operatorname{Cov}(X,Y)=\operatorname{Var}(X)-2\operatorname{Cov}(X,Y)$.
:::

:::esempio{titolo="Covariance de deux variables indicatrices"}
Pour les deux inspections, $E[X]=0.70$ et $E[Y]=0.60$. Le produit $XY$ est égal à $1$ seulement si les deux indicateurs sont égaux à $1$, donc $E[XY]=p_{11}=0.40$ et
$$
\operatorname{Cov}(X,Y)=0.40-(0.70)(0.60)=-0.02.
$$
Le signe est négatif parce que la probabilité de deux résultats positifs, $0.40$, est légèrement inférieure à la valeur $0.42$ que deux inspections indépendantes avec les mêmes distributions marginales auraient.
:::

:::esempio{titolo="Mêmes lois marginales, covariances différentes"}
Deux indicateurs ont chacun une probabilité de succès $\dfrac12$, donc $E[X]E[Y]=\dfrac14$ et $\operatorname{Cov}(X,Y)=p_{11}-\dfrac14$. Trois distributions de la paire sont comparées.

- Si les inspections sont indépendantes, $p_{11}=\dfrac12\cdot\dfrac12=\dfrac14$ et la covariance est $0$.
- Si les deux inspections donnent toujours le même résultat, $p_{11}=P(X=1)=\dfrac12$ et la covariance est $\dfrac12-\dfrac14=\dfrac14$.
- Si l’une des deux inspections donne un résultat positif, $p_{11}=0$ et la covariance est $-\dfrac14$.

Les distributions marginales sont identiques dans les trois cas ; la distribution de la paire change, donc $E[XY]$ et la covariance change.
:::

## Corrélation linéaire et dépendance

:::definizione{#correlazione titolo="Le coefficient de corrélation"}
La taille $X$ et le poids $Y$ des mêmes personnes sont mesurés. Si la hauteur est convertie de mètres en centimètres, par la règle $\operatorname{Cov}(a+bX,c+dY)=bd\operatorname{Cov}(X,Y)$, la covariance est multipliée par $100$. La division par les écarts types, qui changent par le même facteur, donne un nombre qui ne dépend pas des unités.

Soient $X$ et $Y$ aient des secondes moments finis et des variances positives, et que $\sigma_X$ et $\sigma_Y$ soient leurs écarts types ($\sigma$ est lu « sigma » ; l’écart type est la racine carrée de la variance, chapitre 5). Le **coefficient de corrélation** est
$$
\rho=\operatorname{Corr}(X,Y)
=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},
$$
où $\rho$ est lu « rho ». Le dénominateur est positif, donc $\rho$ a le signe de la covariance.

Un indicateur avec probabilité de succès $p$ a la variance $p(1-p)$ (chapitre 5), donc pour les deux inspections $\sigma_X=\sqrt{0.21}$ et $\sigma_Y=\sqrt{0.24}$. Par conséquent
$$
\rho=\frac{-0.02}{\sqrt{0.21\cdot0.24}}\approx-0.089.
$$
Puisque $\rho$ se situe toujours entre $-1$ et $1$ (théorème suivant), une valeur proche de zéro indique une relation linéaire très faible.
:::

::::teorema{#limiti-correlazione titolo="Valeurs extrêmes du coefficient de corrélation"}
Si $Y=3-2X$, chaque écart de $Y$ est $-2$ fois l’écart de $X$, donc $\operatorname{Cov}(X,Y)=-2\operatorname{Var}(X)$, $\sigma_Y=2\sigma_X$ et $\rho=\dfrac{-2\sigma_X^2}{\sigma_X\cdot2\sigma_X}=-1$.

Supposons que les hypothèses de la retenue de définition. Puis $|\rho|\le1$. De plus $|\rho|=1$ si et seulement si $Y=a+bX$ presque sûrement, pour certains vrais $a$ et $b\neq0$. Dans ce cas, $\rho$ a le signe de $b$.

« Presque sûrement » signifie « avec probabilité $1$ ».

:::dimostrazione
Utiliser les variables normalisées $U=\dfrac{X-\mu_X}{\sigma_X}$ et $V=\dfrac{Y-\mu_Y}{\sigma_Y}$. Les deux ont des moyennes de $0$ et de $E[U^2]=E[V^2]=1$, parce que $E[(X-\mu_X)^2]=\sigma_X^2$. En outre, $E[UV]=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}=\rho$. L’élargissement du carré et l’utilisation de la linéarité de l’espérance donne
$$
E[(V-\rho U)^2]=E[V^2]-2\rho E[UV]+\rho^2E[U^2]=1-2\rho^2+\rho^2=1-\rho^2.
$$
Le côté gauche est l’espérance d’un carré, donc il est non négatif. Par conséquent, $1-\rho^2\ge0$, c’est-à-dire $|\rho|\le1$.

Si $|\rho|=1$, alors $E[(V-\rho U)^2]=0$. Une variable non négative avec la moyenne zéro égale zéro avec la probabilité $1$, donc $V=\rho U$ presque sûrement. Retourner aux $X$ et $Y$,
$$
Y=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(X-\mu_X),
$$
qui a la forme $a+bX$ avec $b=\rho\dfrac{\sigma_Y}{\sigma_X}$. Comme $\dfrac{\sigma_Y}{\sigma_X}>0$, $b$ a le signe de $\rho$.

Inversement, si $Y=a+bX$ avec $b\neq0$, les règles de covariance donnent $\operatorname{Cov}(X,Y)=b\operatorname{Var}(X)=b\,\sigma_X^2$ et $\sigma_Y=|b|\,\sigma_X$. Par conséquent, $\rho=\dfrac{b\,\sigma_X^2}{\sigma_X\cdot|b|\,\sigma_X}=\dfrac{b}{|b|}$, qui vaut $1$ si $b>0$ et $-1$ si $b<0$.
:::
::::

:::attenzione{titolo="Variables dépendantes de corrélation nulle"}
Si $X$ et $Y$ sont indépendants, $E[XY]=E[X]E[Y]$ (définition de l’espérance d’une fonction d’une paire), la covariance est donc nulle. L’inverse est faux, comme le montre le cas suivant.

Soit $X$ uniforme sur $\{-1,0,1\}$ et laissez $Y=X^2$. Les valeurs de $X$ sont symétriques autour de $0$, donc $E[X]=0$ et $E[X^3]=\dfrac{-1+0+1}{3}=0$. En outre, $E[X^2]=\dfrac23$. Comme $XY=X^3$,
$$
\operatorname{Cov}(X,Y)=E[X^3]-E[X]\,E[X^2]=0-0\cdot\frac23=0.
$$
Pourtant, $Y$ est une fonction de $X$. Par exemple $P(Y=0\mid X=0)=1$, alors que $P(Y=0)=\dfrac13$. Les variables sont donc dépendantes. Les écarts de $X$ sont de $-1$, $0$, $1$ et ceux de $Y$ sont de $\dfrac13$, $-\dfrac23$, $\dfrac13$ ; les produits $-\dfrac13$, $0$, $\dfrac13$ s’annulent, parce que les trois points sont sur une parabole symétrique autour de l’axe $y$.

La droite de régression de $Y$ sur $X$ est la ligne $y=a+bx$ qui minimise $E[(Y-a-bX)^2]$ ; sa pente est $b=\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}$ (chapitre 12). Ici $b=0$, donc la ligne est horizontale, $y=E[Y]=\dfrac23$, même si $Y$ est une fonction de $X$.

::grafico{f="x^2;2/3" xmin=-1.7 xmax=1.7 ymin=-0.45 ymax=1.75 uguale=1 legenda="y=x^2;y=\dfrac{2}{3}" punti="-1,1,pieno;0,0,pieno;1,1,pieno" titolo="Les trois valeurs de $(X,X^2)$ sont également probables sur la parabole. La droite de régression est horizontale parce que la covariance est nulle."}
:::

:::osservazione
Pour les paires normales, la covariance zéro est suffisante pour l’indépendance. Un couple suit une loi normale conjointe de moyennes $\mu_X$ et $\mu_Y$, d’écarts types $\sigma_X$ et $\sigma_Y$ et de corrélation $\rho$, avec $|\rho|<1$, si sa densité est
$$
f_{X,Y}(x,y)=\frac{1}{2\pi\sigma_X\sigma_Y\sqrt{1-\rho^2}}
\exp\left(-\frac{z_x^2-2\rho z_xz_y+z_y^2}{2(1-\rho^2)}\right),
$$
où $z_x=\dfrac{x-\mu_X}{\sigma_X}$ et $z_y=\dfrac{y-\mu_Y}{\sigma_Y}$. Les lois marginales sont les lois normales $N(\mu_X,\sigma_X^2)$ et $N(\mu_Y,\sigma_Y^2)$ du chapitre 6. Avec la covariance zéro $\rho=0$, et la densité devient
$$
f_{X,Y}(x,y)=\frac{1}{\sigma_X\sqrt{2\pi}}e^{-\frac{z_x^2}{2}}\cdot\frac{1}{\sigma_Y\sqrt{2\pi}}e^{-\frac{z_y^2}{2}},
$$
c’est-à-dire le produit des deux densités marginales. Par le théorème de factorisation $X$ et $Y$ sont indépendants. La conclusion exige que la densité conjointe ait cette forme, et non seulement les distributions marginales.
:::

## Combinaisons linéaires et convolution

::::teorema{#somme titolo="Espérance et variance d’une combinaison linéaire"}
Pour les deux inspections $\operatorname{Var}(X)=0.21$, $\operatorname{Var}(Y)=0.24$ et $\operatorname{Cov}(X,Y)=-0.02$. La somme $X+Y$ prend les valeurs $0$, $1$, $2$ avec probabilités $0.10$, $0.50$, $0.40$, donc elle a la moyenne $1.30$ et la variance $0.50+4\cdot0.40-1.30^2=0.41$, tandis que la somme des deux variances est $0.45$. La différence $0.04$ est le double de la covariance avec le signe changé.

Pour les variables avec des secondes moments finis et des coefficients réels $a$, $b$,
$$
\begin{aligned}
E[aX+bY]&=aE[X]+bE[Y],\\[6pt]
\operatorname{Var}(aX+bY)
&=a^2\sigma_X^2+b^2\sigma_Y^2\\[6pt]
&\quad+2ab\operatorname{Cov}(X,Y).
\end{aligned}
$$

Deux variables avec covariance zéro sont appelées **non corroliés** ; pour elles, le terme de covariance disparaît et la variance de la combinaison est $a^2\sigma_X^2+b^2\sigma_Y^2$. Deux variables indépendantes ne sont pas corrélées.

Avec $a=1$ et $b=-1$, la formule donne $\operatorname{Var}(X-Y)=\sigma_X^2+\sigma_Y^2-2\operatorname{Cov}(X,Y)$. Si la covariance est positive, la variance de la différence est inférieure à la somme des variances.

:::dimostrazione
La première identité est la linéarité de l’espérance. Pour la seconde, l’écart de la combinaison par rapport à sa moyenne est de
$$
aX+bY-(a\mu_X+b\mu_Y)=a(X-\mu_X)+b(Y-\mu_Y).
$$
Le passage au carré donne
$$
a^2(X-\mu_X)^2+b^2(Y-\mu_Y)^2+2ab(X-\mu_X)(Y-\mu_Y).
$$
En prenant le terme d’attente par terme, les deux premiers termes donnent $a^2\sigma_X^2$ et $b^2\sigma_Y^2$, et le troisième donne $2ab\operatorname{Cov}(X,Y)$, par la définition de la covariance.
:::
::::

:::teorema{#convoluzione titolo="Loi de la somme de variables indépendantes"}
On lance deux dés et on note $S=X+Y$ la somme des résultats. On a $S=4$ lorsque le premier dé donne $x$ et le second $4-x$, avec $x=1,2,3$. Par indépendance, chaque couple a pour probabilité $\dfrac16\cdot\dfrac16$, donc
$$
P(S=4)=\sum_{x=1}^{3}p_X(x)\,p_Y(4-x)=3\cdot\frac{1}{36}=\frac{1}{12}.
$$

Soient $X$ et $Y$ indépendants et laissez $S=X+Y$. Pour les variables discrètes
$$
p_S(s)=\sum_x p_X(x)p_Y(s-x).
$$
Pour les variables avec densités
$$
f_S(s)=\int_{\mathbb R}f_X(x)f_Y(s-x)\,dx.
$$
L’intégrale est appelée **la convolution** des densités $f_X$ et $f_Y$.

Dans le cas discret, la somme passe par-dessus les paires $(x,s-x)$, c’est-à-dire celles avec la somme $s$, chacune avec la masse $p_X(x)p_Y(s-x)$ par indépendance. Dans le cas de densités, la densité conjointe est $f_X(x)f_Y(y)$ et l’événement $\{S\le s\}$ est la région $y\le s-x$, donc
$$
F_S(s)=\int_{\mathbb R}f_X(x)\left(\int_{-\infty}^{s-x}f_Y(y)\,dy\right)dx=\int_{\mathbb R}f_X(x)F_Y(s-x)\,dx.
$$
En divisant par rapport à $s$ sous le signe intégral, $F_Y(s-x)$ devient $f_Y(s-x)$ et la formule suivante. La même formule découle du théorème de changement de variables, plus tard dans le chapitre, appliqué à $(x,y)\mapsto(x,x+y)$, dont l’inverse a Jacobien déterminant $1$, en intégrant ensuite la densité de $(X,S)$ par rapport à $x$.
:::

:::esempio{titolo="Somme de deux variables aléatoires uniformes indépendantes"}
Soient $X$ et $Y$ soient indépendants et uniformes sur $(0,1)$. Le produit $f_X(x)f_Y(s-x)$ est égal à $1$ si $0<x<1$ et $0<s-x<1$, c’est-à-dire si $x$ appartient à $(0,1)\cap(s-1,s)$, et égal à $0$ autrement. L’intégrale de la convolution est donc la longueur de cette intersection.

Pour $0<s<1$, l’intersection est $(0,s)$, de la longueur $s$. Pour $1\le s<2$, il est $(s-1,1)$, de la longueur $1-(s-1)=2-s$. En dehors de $(0,2)$, l’intersection est vide. On obtient

- $f_S(s)=s$ si $0<s<1$ ;
- $f_S(s)=2-s$ si $1\le s<2$ ;
- $f_S(s)=0$ à l’extérieur de $(0,2)$.

Le graphique est un triangle composé de deux morceaux de surface $\dfrac12$ chacun, donc la densité a intégrale $1$.

::grafico{xmin=-0.3 xmax=2.32 ymin=-0.15 ymax=1.23 nomi="s,f_S(s)" poligoni="0,0 1,1 2,0" linee="-0.2,0 0,0 1,1 2,0 2.22,0" titolo="Densité de la somme de deux variables aléatoires uniformes indépendantes sur (0, 1)"}
:::

## Extremums et transformations d’un couple

:::teorema{#estremi titolo="Maximum et minimum de variables indépendantes"}
Trois étudiants passent un examen à des heures indépendantes, chaque uniforme à $(0,1)$ heures. La pièce devient libre lorsque la dernière main entre, c’est-à-dire au temps $M$, le maximum des trois fois. La chambre est gratuite dans une demi-heure si les trois ont remis dans une demi-heure, donc $P\left(M\le\dfrac12\right)=\left(\dfrac12\right)^3=\dfrac18$.

Soit $X_1,\ldots,X_n$ indépendant, avec des fonctions de distribution cumulatives $F_1,\ldots,F_n$. Soit $M$ indiquer le maximum et $m$ le minimum des variables $n$. Pour chaque seuil $t$,
$$
F_M(t)=\prod_{i=1}^n F_i(t),\qquad
P(m>t)=\prod_{i=1}^n(1-F_i(t)).
$$
Le maximum est au maximum $t$ lorsque toutes les variables sont au maximum $t$, et le minimum est supérieur à $t$ lorsque toutes les variables sont supérieures à $t$. Comme les variables sont indépendantes, la probabilité que toutes les variables satisfont à la condition est le produit de leurs probabilités.

Si les variables ont la même fonction de répartition $F$, les produits deviennent $F(t)^n$ et $(1-F(t))^n$. Pour les trois fois uniformes sur $(0,1)$ on a $F(t)=t$, donc $F_M(t)=t^3$ et $P(m>t)=(1-t)^3$. En particulier $P\left(m>\dfrac12\right)=\left(1-\dfrac12\right)^3=\dfrac18$. Les deux courbes du graphique se rencontrent au point $\left(\dfrac12,\dfrac18\right)$, parce que chez $t=\dfrac12$ on a $1-t=t$.

::grafico{curve="t,t^3,0,1;t,(1-t)^3,0,1" xmin=-0.12 xmax=1.25 ymin=-0.12 ymax=1.18 nomi="t,p" legenda="F_M(t)=t^3;P(m>t)=(1-t)^3" punti="0.5,0.125,pieno" segmenti="0.5,0,0.5,0.125" titolo="Fonction de répartition du maximum et probabilité que le minimum dépasse $t$ pour trois variables indépendantes de loi uniforme sur $(0,1)$."}
:::

:::teorema{#jacobiano-congiunto titolo="Changement de variables pour une densité conjointe"}
Soit $(X,Y)$ uniforme sur le carré $(0,1)\times(0,1)$ et laissez $U=2X$, $V=Y$. La transformation double les abscisses, donc elle double la surface de chaque région, et $(U,V)$ est uniforme sur le rectangle $(0,2)\times(0,1)$ avec la densité $\dfrac12$.

Soit $(X,Y)$ avoir une densité qui est zéro en dehors d’une région ouverte $G$ (une région sans ses points limites), et soit $T$ une transformation de $G$ à son image $T(G)$ avec trois propriétés :

- c’est un à un, c’est-à-dire que chaque point $(u,v)$ de $T(G)$ provient d’un point $(x,y)$ de $G$ exactement ;
- l’image $T(G)$ est une région ouverte ;
- $T$ et son inverse $T^{-1}$ ont des dérivées partiels continus (ils sont dits être de la classe $C^1$).

En posant $(U,V)=T(X,Y)$, pour $(u,v)\in T(G)$
$$
f_{U,V}(u,v)=f_{X,Y}(T^{-1}(u,v))
\left|\det J_{T^{-1}}(u,v)\right|,
$$
et la densité est nulle en dehors de $T(G)$.

Ici $J_{T^{-1}}(u,v)$ est la **Matrice jacobinienne** de l’inverse : si l’inverse est $x=x(u,v)$, $y=y(u,v)$, la matrice a dans sa première rangée les dérivées de $x$ par rapport à $u$ et $v$, et dans sa deuxième rangée ceux de $y$. Son déterminant est appelé le déterminant jacobin, et sa valeur absolue est le facteur par lequel de petites zones sont multipliées lors du passage du plan $(u,v)$ au plan $(x,y)$. Dans l’exemple d’ouverture, l’inverse est $x=\dfrac u2$, $y=v$, sa matrice a des lignes $\left(\dfrac12,0\right)$ et $(0,1)$, de sorte que le déterminant est égal à $\dfrac12$ et $f_{U,V}=1\cdot\dfrac12=\dfrac12$.

Le déterminant jacobin de l’inverse est la réciproque de celle de la transformation directe. Pour $u=3x+y$, $v=y$ la matrice directe a des lignes $(3,1)$ et $(0,1)$ et le déterminant $3$, de sorte que l’inverse a le déterminant $\dfrac13$.
:::

:::esempio{titolo="Somme et différence en tant que nouvelles coordonnées"}
Soient $X$ et $Y$ indépendants et uniformes sur $(0,1)$, donc avec la densité conjointe $1$ sur le carré, et soit $U=X+Y$ et $V=X-Y$. Ajouter et soustraire les deux équations donne l’inverse $x=\dfrac{u+v}{2}$, $y=\dfrac{u-v}{2}$. Sa matrice jacobine a des lignes $\left(\dfrac12,\dfrac12\right)$ et $\left(\dfrac12,-\dfrac12\right)$, donc le déterminant est égal à $\dfrac12\cdot\left(-\dfrac12\right)-\dfrac12\cdot\dfrac12=-\dfrac12$. Les conditions $0<x<1$ et $0<y<1$ deviennent $0<u+v<2$ et $0<u-v<2$. La densité conjointe de $(U,V)$ est donc égale à $1\cdot\left|-\dfrac12\right|=\dfrac12$ dans la région où les deux conditions sont maintenues et nulles ailleurs.

Pour $0<u<1$, la section verticale de la région est $-u<v<u$, de longueur $2u$. L’intégration par rapport à $v$ donne la densité marginale de $U$, à savoir $\dfrac12\cdot2u=u$. Elle coïncide avec la densité de la somme obtenue par convolution.

::grafico{xmin=-0.18 xmax=2.35 ymin=-1.3 ymax=1.28 nomi="u,v" poligoni="0,0 1,1 2,0 1,-1" segmenti="0.6,-0.6,0.6,0.6" punti="0,0,vuoto;1,1,vuoto;2,0,vuoto;1,-1,vuoto" titolo="Région où la densité conjointe de (U,V) est strictement positive. À gauche de u=1, la section transversale en tirets va de -u à u."}
:::

:::osservazione
Certaines transformations ne sont individuelles qu’après la division de la région en parties. Soit $(X,Y)$ avoir une densité qui est zéro à l’extérieur de $(-1,1)^2$, et soit $U=X^2$ et $V=Y$. Un point $(u,v)$ avec $0<u<1$ vient de deux points, $(\sqrt u,v)$ avec $x>0$ et $(-\sqrt u,v)$ avec $x<0$. Sur chacune des deux parties, la transformation est un contre un, et le déterminant jacobin de l’inverse $x=\pm\sqrt u$, $y=v$ est égal à $\pm\dfrac{1}{2\sqrt u}$. Les deux parties sont disjointes, et les deux contributions ajoutent :
$$
f_{U,V}(u,v)=\frac{1}{2\sqrt u}\Big(f_{X,Y}(\sqrt u,v)+f_{X,Y}(-\sqrt u,v)\Big).
$$
La ligne $x=0$ a une zone zéro, donc elle a une probabilité zéro et peut être ignorée.
:::

## Espérance totale et variance totale

::::teorema{#totale titolo="Formules de l’espérance totale et de la variance totale"}
Pour les deux inspections, l’espérance conditionnelle $E[Y\mid X]$ équivaut à $\dfrac23$ avec probabilité $0.30$ et $\dfrac47$ avec probabilité $0.70$. Sa moyenne est
$$
0.30\cdot\frac23+0.70\cdot\frac47=0.20+0.40=0.60,
$$
qui est exactement $E[Y]$. Les valeurs de $X$ divisent les unités en groupes, et $E[Y\mid X]$ est la moyenne du groupe auquel l’unité appartient.

Soit $Y$ intégrable, c’est-à-dire avec $E[|Y|]$ fini. Alors
$$
E[Y]=E\big[E[Y\mid X]\big].
$$
Si en outre $E[Y^2]$ est fini,
$$
\begin{aligned}
\operatorname{Var}(Y)
&=E[\operatorname{Var}(Y\mid X)]\\[6pt]
&\quad+\operatorname{Var}(E[Y\mid X]).
\end{aligned}
$$
Le premier terme est la moyenne des variances au sein des groupes. La seconde est la variance des moyennes du groupe.

:::dimostrazione
Dans le cas discret, par la définition de l’espérance conditionnelle,
$$
E\big[E[Y\mid X]\big]=\sum_x E[Y\mid X=x]\,p_X(x)
=\sum_x\sum_y y\,\frac{p_{X,Y}(x,y)}{p_X(x)}\,p_X(x)
=\sum_{x,y}y\,p_{X,Y}(x,y)=E[Y].
$$
Le dénominateur $p_X(x)$ annule avec le poids $p_X(x)$. Pour une paire avec une densité, le calcul est le même avec les intégrales.

Pour la variance on commence par l’identité $\operatorname{Var}(Y\mid X)=E[Y^2\mid X]-E[Y\mid X]^2$. Prise d’attentes et application de la première loi à $Y^2$ donne
$$
E[\operatorname{Var}(Y\mid X)]=E[Y^2]-E\big[E[Y\mid X]^2\big].
$$
La variance de la variable $E[Y\mid X]$, qui par la première loi a moyenne $E[Y]$, est
$$
\operatorname{Var}(E[Y\mid X])=E\big[E[Y\mid X]^2\big]-E[Y]^2.
$$
En ajoutant les deux égalités, le terme $E\big[E[Y\mid X]^2\big]$ s’annule, laissant $E[Y^2]-E[Y]^2=\operatorname{Var}(Y)$.
:::
::::

:::esempio{titolo="Variations au sein du groupe et différences entre les groupes"}
Une usine utilise deux modes de production avec une probabilité égale. Soit $X$ le mode utilisé et $Y$ le nombre de pièces produites. Dans le premier mode $Y$ a la moyenne $10$ et la variance $4$, dans le second moyen $14$ et la variance $8$.

- La moyenne globale est $E[Y]=\dfrac12\cdot10+\dfrac12\cdot14=12$.
- La moyenne des variances conditionnelles est $E[\operatorname{Var}(Y\mid X)]=\dfrac12\cdot4+\dfrac12\cdot8=6$.
- Les deux moyens conditionnels sont à la distance $2$ de la moyenne globale, donc $\operatorname{Var}(E[Y\mid X])=\dfrac12\cdot2^2+\dfrac12\cdot2^2=4$.

Selon la loi de la variance totale, $\operatorname{Var}(Y)=6+4=10$. La partie $6$ provient de la dispersion des parties autour de la moyenne de leur propre mode, la partie $4$ de la distance entre les moyennes $10$ et $14$.
:::
