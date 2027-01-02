---
titolo: "Ensembles et logique élémentaire"
sommario: "Opérations sur les ensembles, dénombrement, relations et fonctions. Conditions nécessaires et suffisantes, négation d’une proposition et construction de contre-exemples."
---

## Éléments et sous-ensembles

:::definizione{#concetti titolo="Composition et inclusion"}
Un **ensemble** est un groupe d’objets pour lesquels, étant donné un objet, on sait si l’objet fait partie du groupe ou non. Les objets qui en font partie sont appelés **éléments**. Un ensemble est désigné par une lettre majuscule, et ses éléments sont écrits entre des appareils, séparés par des semi-colons. L’ordre dans lequel les éléments sont écrits n’a pas d’importance, donc $\{1;2;3\}$ et $\{3;1;2\}$ sont les mêmes ensembles.

Le symbole $\in$ se lit « appartient à ». L’expression $x\in A$ signifie que $x$ est un élément de $A$. Le symbole $\notin$ se lit « n’appartient pas à ». Pour $A=\{1;2;3\}$, nous avons $2\in A$ et $5\notin A$.

Un ensemble est spécifié de deux façons.

- En listant, c’est-à-dire en écrivant tous ses éléments, comme dans $A=\{1;2;3\}$.
- Par une propriété, c’est-à-dire en écrivant la condition que ses éléments satisfont, comme dans $A=\{x\in\mathbb Z\mid 1\le x<4\}$.

Dans la seconde notation, la barre verticale se lit « de telle sorte que ». Le symbole $\mathbb Z$ indique l’ensemble des entiers $\ldots,-2,-1,0,1,2,\ldots$, à partir desquels les éléments sont sélectionnés. L’inégalité $1\le x<4$ identifie les entiers à conserver. Le signe $\le$ se lit « inférieur ou égal à » et inclut $1$, tandis que le signe $<$ exclut $4$. Les entiers qui satisfont à la condition sont $1$, $2$ et $3$, de sorte que les deux notations décrivent le même ensemble.

Un ensemble $A$ est un **sous-ensemble** de $B$ lorsque chaque élément de $A$ appartient également à $B$. Nous écrivons $A\subseteq B$ et lisons « $A$ est inclus dans $B$ ». Cette relation est appelée inclusion. Par exemple, $\{1;3\}\subseteq\{1;2;3\}$. S’il y a aussi un élément de $B$ qui n’appartient pas à $A$, l’inclusion est correcte et nous écrivons $A\subsetneq B$. Dans l’exemple, l’inclusion est correcte, car $2$ appartient au deuxième ensemble et non au premier.

L’**Ensemble universel** $U$ est l’ensemble de tous les objets à considérer dans un problème. Le ensemble vide $\varnothing$ est le ensemble qui a des éléments zéro, et c’est un sous-ensemble de chaque ensemble $B$. La non-inclusion de $\varnothing\subseteq B$ nécessiterait un élément de $\varnothing$ qui n’appartient pas à $B$, et $\varnothing$ n’a aucun élément.
:::

:::esempio{titolo="Identification d’un bien et d’une inclusion"}
Soit $U=\{0;1;2;3;4;5;6;7\}$. Un multiple de $2$ est un nombre obtenu en multipliant $2$ par un entier, et les mêmes valeurs sont pour les multiples de $4$. Soit $B$ l’ensemble de multiples de $2$ dans $U$ et $A$ l’ensemble de multiples de $4$ dans $U$.

Comme $0=4\cdot0$, zéro est un multiple de $4$ et appartient à $A$. Cela donne $A=\{0;4\}$ et $B=\{0;2;4;6\}$.

Chaque multiple de $4$ est écrit $4k$, où $k$ est un entier. Comme $4k=2(2k)$, le même nombre est également $2$ multiplié par l’entier $2k$, donc il est un multiple de $2$ et appartient à $B$. Il s’ensuit que $A\subseteq B$. Le nombre $2$ appartient à $B$ et n’appartient pas à $A$, donc l’inclusion est correcte et $A\subsetneq B$.

Dans la figure, les nombres $1$, $3$, $5$, $7$ sont les éléments de $U$ à l’extérieur de $B$.

::venn{tipo="incluso" nomi="B,A" zone="ab" universo=1 elementi="a:2,6;ab:0,4;u:1,3,5,7" titolo="La région pour $A$ se trouve à l’intérieur de la région pour $B$"}
:::

::::teorema{#doppia-inclusione titolo="Égalité par l’inclusion mutuelle"}
Deux ensembles sont égaux quand ils ont les mêmes éléments. Deux ensembles $A$ et $B$ sont égaux si et seulement si $A\subseteq B$ et $B\subseteq A$. L’expression « si et seulement si » indique que les deux propositions ont toujours la même valeur de vérité. Ce critère est utile lorsque le même ensemble est décrit par des propriétés écrites de différentes manières.

:::dimostrazione
Si $A=B$, les deux ensembles ont les mêmes éléments, un élément de l’un ou l’autre ensemble appartient à l’autre et les deux inclusions sont maintenues. Inversement, si les deux inclusions tiennent, un élément de $A$ appartient à $B$ par la première inclusion et un élément de $B$ appartient à $A$ par la seconde. Ainsi, les ensembles ont les mêmes éléments.
:::
::::

:::attenzione
Le symbole $\in$ connecte un élément à un ensemble, tandis que $\subseteq$ connecte deux ensembles.

Soit $A=\{0;2\}$. Zero est un élément de $A$, donc $0\in A$. La notation $\{0\}$ indique plutôt l’ensemble dont l’élément est zéro. Le ensemble $\{0\}$ est un sous-ensemble de $A$ car son seul élément appartient à $A$, et nous écrivons $\{0\}\subseteq A$.

Le ensemble $\varnothing$ a des éléments zéro, tandis que $\{0\}$ a un élément, donc ils sont distincts.

Un ensemble peut apparaître comme un élément d’un autre ensemble. Dans $C=\{\varnothing;4\}$ il y a deux éléments, le ensemble vide et le nombre $4$, donc $\varnothing\in C$.
:::

## Union, intersection et différence

:::definizione{#regole titolo="Opérations et composition"}
Soient $A$ et $B$ soient deux sous-ensembles de l’ensemble universel $U$. Quatre nouveaux ensembles sont construits à partir de $A$ et $B$.

- L’**Union européenne** $A\cup B$ contient les éléments appartenant à au moins un des deux ensembles, y compris ceux appartenant aux deux ensembles.
- L’**intersection** $A\cap B$ contient les éléments communs, c’est-à-dire ceux appartenant à la fois à $A$ et à $B$.
- La différence $A\setminus B$ contient les éléments de $A$ qui n’appartiennent pas à $B$.
- Le **complément** $A^c=U\setminus A$ contient tous les éléments de $U$ qui n’appartiennent pas à $A$.

Pour $U=\{1;2;3;4;5\}$, $A=\{1;2;3\}$ et $B=\{3;4\}$, nous obtenons
$$
\begin{aligned}
A\cup B&=\{1;2;3;4\},& A\cap B&=\{3\},\\[6pt]
A\setminus B&=\{1;2\},& A^c&=\{4;5\}.
\end{aligned}
$$
Le complément dépend de $U$, alors que la différence $A\setminus B$ est déterminée par les deux ensembles $A$ et $B$ seuls.

Un élément $x$ de $U$ se trouve exactement dans l’une des quatre régions déterminées par $A$ et $B$. Le tableau distingue les régions même quand on est vide.

| Composition à $A$ | Composition à $B$ | Région de $x$ |
|---|---|---|
| $x\in A$ | $x\in B$ | $x\in A\cap B$ |
| $x\in A$ | $x\notin B$ | $x\in A\setminus B$ |
| $x\notin A$ | $x\in B$ | $x\in B\setminus A$ |
| $x\notin A$ | $x\notin B$ | $x\in U\setminus(A\cup B)$ |

La réunion regroupe les trois premières régions. Une exigence de « exactement l’un des deux ensembles » ne comprend que les deuxième et troisième régions. Deux ensembles sont **disjoint** lorsque la première région est vide, c’est-à-dire lorsque $A\cap B=\varnothing$.
:::

:::esempio{titolo="Quatre régions avec des éléments spécifiés"}
Soit $U=\{-2;0;1;2;3;4;5\}$, $A=\{-2;0;3\}$ et $B=\{0;2;4\}$. Le nombre $0$ est le seul élément commun, donc $A\cap B=\{0\}$. L’union est obtenue en conservant chaque élément de $A$ et en ajoutant seulement $2$ et $4$ de $B$, car $0$ est déjà présent. Cela donne $A\cup B=\{-2;0;2;3;4\}$.

::venn{tipo="due" zone="a,ab,b" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="La réunion comprend les trois régions dans les cercles"}

Pour la différence $A\setminus B$ nous commençons de $A$ et supprimons l’élément $0$, qui appartient également à $B$. Cela donne $A\setminus B=\{-2;3\}$. En réversant l’ordre, nous commençons à partir de $B$ et retirons $0$, donc $B\setminus A=\{2;4\}$.

::venn{tipo="due" zone="b" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="La différence $B\setminus A$ commence par le cercle pour $B$"}

Pour le complément de $A$, nous commençons à partir de $U$ et supprimons $-2$, $0$ et $3$. Cela donne $U\setminus A=\{1;2;4;5\}$. Le complément contient $2$ et $4$, qui appartiennent à $B$, ainsi que les éléments extérieurs aux deux ensembles. Les deux nombres en dehors des deux ensembles sont $1$ et $5$.

::venn{tipo="due" zone="b,u" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="Le complément de $A$ couvre chaque région en dehors de son cercle"}
:::

:::esempio{titolo="Lorsque l’intersection est vide"}
Dans $U=\{1;2;3;4;5;6\}$, laissez $P$ être l’ensemble de nombres paires et $D$ l’ensemble de nombres impairs, c’est-à-dire $P=\{2;4;6\}$ et $D=\{1;3;5\}$. Un entier a un reste unique lorsqu’il est divisé par $2$. Le reste vaut $0$ pour les nombres pairs et $1$ pour les nombres impairs. Aucun nombre n’est donc à la fois pair et impair. Les deux ensembles sont disjoints. Comme tout élément de $U$ est pair ou impair, leur réunion est $U$ tout entier.

::venn{tipo="disgiunti" nomi="P,D" zone="a,b" universo=1 elementi="a:2,4,6;b:1,3,5" titolo="La parité divise $U$ en deux ensembles disjoints"}
:::

## Dénombrement des régions<span id="compte-des-régions"></span>

::::teorema{#metodo titolo="La formule syndicale"}
Un ensemble est fini quand ses éléments peuvent être comptés jusqu’au dernier. Pour les ensembles finis $A$ et $B$, écrivez $|A|$ pour le nombre d’éléments de $A$, également appelé la cardinalité de $A$. Pour $A=\{1;2;3\}$, nous avons $|A|=3$. La formule est :
$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$
La somme $|A|+|B|$ compte les éléments communs deux fois, une fois en $A$ et une fois en $B$. Soustraire $|A\cap B|$ laisse chaque élément compté exactement une fois. Pour $A=\{1;2;3\}$ et $B=\{3;4\}$, l’union est $\{1;2;3;4\}$ et la formule donne $3+2-1=4$.

Les trois valeurs de droite déterminent le nombre d’objets satisfaisant au moins à l’une des deux conditions. Lorsque le $|A\cup B|$ total est connu, la même formule est résolue pour $|A\cap B|$, ce qui donne $|A\cap B|=|A|+|B|-|A\cup B|$.

:::dimostrazione
Nous comptons l’union en commençant par $A$ et en ajoutant seulement les éléments de $B\setminus A$, car ce sont les seuls éléments de $B$ à être comptés. Donc $|A\cup B|=|A|+|B\setminus A|$. Le ensemble $B$ se divise en la partie commune $A\cap B$ et la partie externe $B\setminus A$, qui sont disjointes. Ainsi, $|B|=|A\cap B|+|B\setminus A|$, c’est-à-dire $|B\setminus A|=|B|-|A\cap B|$. Substituer cette valeur à la somme $|A|+|B\setminus A|$ donne la formule.
:::
::::

:::esempio{titolo="De la région extérieure à l’intersection"}
Sur les étudiants de $30$, $17$ assiste au théâtre et $14$ à la musique. Cinq étudiants ne participent à aucun atelier. Écrire $T$ pour les élèves qui assistent au théâtre et $M$ pour les élèves qui assistent à la musique. Les cinq étudiants sans atelier sont en dehors de la réunion $T\cup M$, donc le nombre qui assiste à au moins un est $30-5=25$. La formule syndicale donne
$$
\begin{aligned}
|T\cap M|&=|T|+|M|-|T\cup M|\\[6pt]
&=17+14-25\\[6pt]
&=6.
\end{aligned}
$$
Six étudiants assistent aux deux ateliers. La région théâtre-seulement a des étudiants $17-6=11$, et la région musique-seulement a $14-6=8$. Un étudiant qui assiste exactement à un atelier se trouve dans l’une de ces deux régions, donc le total demandé dans ce cas serait $11+8=19$. Les quatre régions reconstruisent la classe entière, puisque $11+6+8+5=30$.

Dans la figure, chaque nombre est la cardinalité d’une région.

::venn{tipo="due" nomi="T,M" zone="a,b" universo=1 elementi="a:11;ab:6;b:8;u:5" titolo="Les étudiants qui assistent exactement à un atelier se trouvent dans les deux régions ombragées"}
:::

:::osservazione{titolo="Vérifier que les comptages sont réalisables"}
Soient $A$ et $B$ soient des sous-ensembles d’un ensemble universel fini $U$. L’intersection est contenue dans chacun des deux ensembles, donc elle a au plus autant d’éléments que le plus petit. Nous écrivons $|A\cap B|\le\min(|A|,|B|)$, où $\min$ indique le plus petit des deux nombres.

La réunion est contenu dans $U$, donc $|A\cup B|\le |U|$. Par la formule syndicale, cette inégalité se lit $|A|+|B|-|A\cap B|\le|U|$, qui donne $|A\cap B|\ge |A|+|B|-|U|$.

Si les personnes $14$ d’un groupe de $20$ utilisent un service et $12$ en utilisent un autre, au moins $14+12-20=6$ les personnes utilisent les deux et au plus $12$ les deux. Une intersection déclarée de personnes $4$ impliquerait une union de personnes $14+12-4=22$. Le groupe a des personnes $20$, de sorte que la valeur contredit l’ensemble universel donné.
:::

## Opérations combinées et lois de De Morgan

::::teorema{#applicazioni titolo="Compléments d’opérations fixes"}
Un élément est hors de l’union de deux ensembles quand il est hors des deux. Un élément est situé à l’extérieur de l’intersection lorsqu’il est situé à l’extérieur d’au moins un des deux éléments. Ces deux règles s’appellent les lois de De Morgan. Pour les sous-ensembles $A$ et $B$ de $U$, ils sont écrits
$$
\begin{aligned}
(A\cup B)^c&=A^c\cap B^c,\\[6pt]
(A\cap B)^c&=A^c\cup B^c.
\end{aligned}
$$
Les lois traduisent des exigences telles que « aucune condition » en utilisant les compléments des conditions individuelles.

:::dimostrazione
Nous montrons que les deux ensembles de chaque égalité ont les mêmes éléments. Soit $x$ un élément de $U$. Être membre de $(A\cup B)^c$ signifie être hors de la réunion, c’est-à-dire hors des deux ensembles. Cela équivaut à appartenir à la fois à $A^c$ et à $B^c$, donc à $A^c\cap B^c$.

Pour la deuxième égalité, $x$ appartient à $(A\cap B)^c$ quand il se trouve en dehors de la partie commune. Dans ce cas, au moins une des deux adhésions échoue, soit $x\notin A$ ou $x\notin B$. Cela équivaut à exiger que $x$ appartienne à au moins un complément, donc à $A^c\cup B^c$. Dans les deux cas, l’équivalence est maintenue pour chaque $x$ en $U$, de sorte que les deux ensembles sont égaux.
:::
::::

:::esempio{titolo="En dehors de la partie commune"}
Soit $U=\{0;1;2;3;4;5;6\}$, $A=\{0;2;4;6\}$ et $B=\{4;5;6\}$. Les éléments communs sont $4$ et $6$, donc $A\cap B=\{4;6\}$. La suppression de $4$ et $6$ de $U$ donne le complément $(A\cap B)^c=\{0;1;2;3;5\}$.

Le même ensemble est obtenu en calculant les compléments d’abord et ensuite l’union. Nous avons $A^c=\{1;3;5\}$ et $B^c=\{0;1;2;3\}$, donc $A^c\cup B^c=\{0;1;2;3;5\}$. Le nombre $5$ appartient à $B$ et est en dehors de $A$, donc il reste dans le complément de l’intersection.

::venn{tipo="due" zone="a,b,u" ambiente="U" elementi="a:0,2;ab:4,6;b:5;u:1,3" titolo="Trois régions de $U$ restent à l’extérieur de l’intersection"}
:::

::::teorema{#distributiva titolo="Intersection distribue sur la réunion"}
Dans une expression comportant plusieurs opérations, l’opération écrite entre parenthèses est effectuée en premier. Pour trois sous-ensembles $A,B,C$ de $U$,
$$
A\cap(B\cup C)=(A\cap B)\cup(A\cap C).
$$
L’expression à gauche du signe égal est appelée le côté gauche et celui à droite le côté droit.

:::dimostrazione
Nous montrons les deux inclusions, et l’égalité suit par inclusion mutuelle. Un élément du côté gauche se trouve dans $A$ et dans au moins un des $B$ et $C$. Si elle appartient à $B$, elle se trouve dans $A\cap B$. Si elle appartient à $C$, elle se trouve dans $A\cap C$. Elle appartient donc à l’union du côté droit. Inversement, un élément du côté droit appartient à l’une des deux intersections. Cela garantit l’adhésion à $A$ et à au moins un $B$ et $C$, donc à gauche.
:::

Nous avons également $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$. L’appartenance à $A$ est suffisante pour adhérer aux deux réunions. En dehors de $A$, il faut être membre de $B$ et de $C$, c’est-à-dire de $B\cap C$. Dans les deux cas, l’élément appartient à $A\cup(B\cap C)$.
::::

:::esempio{titolo="Une condition partagée par deux alternatives"}
Soit $A=\{1;2;3;4\}$, $B=\{2;3;5\}$ et $C=\{3;4;5;6\}$. Nous calculons d’abord la réunion $B\cup C=\{2;3;4;5;6\}$. Les éléments de $A$ qui appartiennent à cette union sont $2$, $3$ et $4$, donc $A\cap(B\cup C)=\{2;3;4\}$.

Avec la loi distributive, nous calculons d’abord $A\cap B=\{2;3\}$ et $A\cap C=\{3;4\}$, puis nous prenons leur union. Cela donne à nouveau $\{2;3;4\}$. Le numéro $3$ satisfait aux deux options et apparaît une fois dans le résultat.

Dans la figure, l’ensemble universel contient également $7$, qui est en dehors des trois ensembles.

::venn{tipo="tre" zone="ab,ac,abc" universo=1 elementi="a:1;ab:2;ac:4;abc:3;bc:5;c:6;u:7" titolo="Les parties ombragées de $A$ se trouvent dans au moins une des parties $B$ et $C$"}
:::

## Couples, produit cartésien et relations<span id="paires-produits-cartésiens-et-relations"></span>

:::definizione{#relazioni titolo="Paires commandées et produits cartésiens"}
Un **paire commandée** $(a;b)$ se compose de deux objets écrits dans un ordre fixe. L’objet $a$ est la première coordonnée et $b$ la seconde. Les paires $(a;b)$ et $(c;d)$ sont égales lorsque les deux conditions sont remplies
$$
\begin{cases}
a=c\\
b=d
\end{cases}
$$
Les paires $(1;2)$ et $(2;1)$ sont donc différentes, tandis que les ensembles $\{1;2\}$ et $\{2;1\}$ sont égaux.

Le **Produit cartésien** $A\times B$ est l’ensemble de toutes les paires dont la première coordonnée est en $A$ et dont la seconde coordonnée est en $B$. Une **relation** de $A$ à $B$ est un sous-ensemble de $A\times B$, c’est-à-dire une sélection de certaines de ces paires.

Si $A$ et $B$ sont finis, chaque élément de $A$ génère exactement des paires de $|B|$, une pour chaque élément de $B$. Les paires générées par deux éléments distincts de $A$ ont des premières coordonnées différentes, donc ce sont des paires différentes. Les chiffres s’additionnent donc à $|A\times B|=|A|\,|B|$. Si l’un des deux ensembles est vide, il n’y a pas d’autre choix pour l’une des deux coordonnées. Aucune paire n’est formée, donc le produit est vide.
:::

:::esempio{titolo="Six paires et une relation"}
Soit $A=\{-1;2\}$ et $B=\{0;1;3\}$. Le produit $A\times B$ a des paires de $2\cdot3=6$. Les paires avec la première coordonnée $-1$ sont $(-1;0)$, $(-1;1)$ et $(-1;3)$. Les trois autres ont la première coordination $2$ et sont $(2;0)$, $(2;1)$ et $(2;3)$.

La relation qui nécessite $a<b$ conserve les trois paires avec $a=-1$, car $-1$ est inférieur à $0$, $1$ et $3$. Parmi ceux avec $a=2$, il ne conserve que $(2;3)$, car $2<3$ alors que $2<0$ et $2<1$ sont faux. La relation est donc $\{(-1;0);(-1;1);(-1;3);(2;3)\}$.

Pour décider si $(3;2)$ appartient à la relation, les coordonnées sont d’abord vérifiées. Comme $3\notin A$, la paire est déjà en dehors du produit $A\times B$.

Dans le plan cartésien, la paire $(a;b)$ est le point avec $a$ sur l’axe horizontal $x$ et $b$ sur l’axe vertical $y$. La première coordonnée d’un point est appelée sa coordination abscisse ou $x$, et la seconde, son coordonnées ou $y$. Les trois points avec $x$-coordonné $-1$ se trouvent sur une droite verticale et les trois points avec $x$-coordonné $2$ sur une autre.

::grafico{xmin=-2 xmax=3 ymin=-1 ymax=4 punti="-1,0;-1,1;-1,3;2,0;2,1;2,3" titolo="Les six points de $A\times B$ sont situés sur deux droites verticales"}
:::

## Relations qui sont des fonctions

:::definizione{#funzioni titolo="Domaine, codomaine et images"}
Une **fonction** $f$ de $A$ à $B$ est une relation qui assigne à chaque élément $a$ dans $A$ exactement un élément dans $B$. Cet élément est appelé l’image de $a$ et est désigné par $f(a)$, qui se lit « $f$ de $a$ ». L’ensemble $A$ est l’**ensemble de définition** et $B$ est l’**ensemble d’arrivée**. Nous écrivons $f:A\to B$. La flèche $\mapsto$ connecte un élément à son image, et $a\mapsto f(a)$ se lit « cartes $a$ à $f(a)$ ».

Une fonction peut également être donnée par une formule. Pour la fonction $f(x)=2x+3$ l’image de $-1$ est calculée en remplaçant $-1$ par $x$, ce qui donne $f(-1)=2\cdot(-1)+3=1$. Lorsque le domaine et le ensemble d’arrivée sont les nombres réels définis par $\mathbb R$, c’est-à-dire de tous les nombres représentés sur la droite graduée, nous écrivons $f:\mathbb R\to\mathbb R$.

L’image $f(A)$ est l’ensemble des éléments de $B$ effectivement obtenus comme image de certains éléments de $A$.

Pour vérifier si une relation finie est une fonction, les paires sont regroupées par première coordination. La relation est une fonction lorsque chaque élément du domaine apparaît comme la première coordonnée d’une paire.
:::

:::esempio{titolo="Le codomaine comprend des valeurs qui ne sont pas atteintes"}
Soit $A=\{0;1;2\}$ et $B=\{1;3;5;8\}$, et considérez la règle $f(x)=2x+1$. Les images sont
$$
\begin{aligned}
f(0)&=2\cdot0+1=1,\\[6pt]
f(1)&=2\cdot1+1=3,\\[6pt]
f(2)&=2\cdot2+1=5.
\end{aligned}
$$
La règle produit les paires $(0;1)$, $(1;3)$ et $(2;5)$. Chaque élément de $A$ se produit une fois comme une première coordonnée et chaque seconde coordonnée appartient à $B$, donc la règle définit une fonction de $A$ à $B$. Le ensemble d’arrivée contient également $8$, qui n’est pas l’image d’un élément, alors que l’image est $f(A)=\{1;3;5\}$.

Dans le graphique, chaque valeur donnée de $x$ identifie un point unique.

::grafico{xmin=-1 xmax=3 ymin=0 ymax=9 punti="0,1;1,3;2,5" titolo="Le graphique ne contient que les points pour le domaine spécifié"}
:::

:::attenzione
Soit $A=\{0;1;2\}$ et $B=\{3;4\}$.

- La relation $\{(0;3);(1;4)\}$ omet $2$, c’est-à-dire qu’aucune paire n’a $2$ comme première coordonnée. Les paires ne définissent donc pas une fonction de $A$ à $B$.
- La relation $\{(0;3);(0;4);(1;3);(2;3)\}$ assigne deux images à $0$ et ne définit pas une fonction pour une raison différente.
- La relation $\{(0;3);(1;3);(2;4)\}$ satisfait aux deux exigences et est une fonction.

Dans la troisième relation, les deux éléments $0$ et $1$ ont la même image $3$. Ceci est permis, car chacun des deux se voit attribuer une valeur unique.
:::

## Propositions et tables de vérité<span id="propositions-et-tableaux-de-vérité"></span>

:::definizione{#esempi titolo="Propositions et liens"}
Une **proposition**, aussi appelé une proposition, est une phrase qui est connue pour être soit vrai ou faux. Vrai et faux sont les deux valeurs de vérité. La proposition « $7$ est pair » est fausse. L’expression « $x>3$ » dépend de la valeur de $x$, de sorte qu’elle ne devient une proposition que lorsqu’une valeur est attribuée à $x$. Avec $x=5$ l’instruction résultante, « $5>3$ », est vraie.

Les lettres $p$ et $q$ représentent des propositions. Un **conjonctif** est un symbole qui forme une nouvelle proposition d’une ou deux propositions données.

- La conjonction $p\land q$ indique « $p$ et $q$ ». C’est vrai quand $p$ et $q$ sont tous les deux vrais.
- La disjonction $p\lor q$ se lit « $p$ ou $q$ ». C’est vrai quand au moins un des $p$ et $q$ est vrai.
- La négation $\neg p$ se lit « pas $p$ ». Elle commute les deux valeurs, il est donc vrai que $p$ est faux et que $p$ est vrai.

Un **Tableau de vérité** énumère, une par ligne, toutes les combinaisons des valeurs de $p$ et $q$, avec la valeur des propositions composées.

| $p$ | $q$ | $p\land q$ | $p\lor q$ | $\neg p$ |
|---|---|---|---|---|
| T | T | T | T | F |
| T | F | F | T | F |
| F | T | F | T | T |
| F | F | F | F | T |

Dans chaque ligne, **T** signifie « vrai » et **F** signifie « faux ». Dans la première ligne $p$ et $q$ sont à la fois vraies et la disjonction est vraie, de sorte que le « ou » utilisé par $\lor$ est inclusive, c’est-à-dire qu’il couvre le cas dans lequel les deux tiennent. La phrase « exactement une de $p$ et $q$ » ne correspond qu’aux deux lignes centrales.
:::

:::esempio{titolo="Lecture d’une expression composée"}
Notons $p$ la proposition « $9$ est impair » et $q$ la proposition « $9$ est supérieur à $10$ ». La première est vraie et la seconde est fausse.

Pour l’expression $p\land\neg q$, nous calculons d’abord $\neg q$. Puisque $q$ est faux, $\neg q$ est vrai. Les propositions $p$ et $\neg q$ sont toutes deux vraies, donc $p\land\neg q$ est vraie.

Pour l’expression $\neg(p\land q)$, nous calculons d’abord la conjonction $p\land q$. Puisque $q$ est faux, $p\land q$ est faux, donc $\neg(p\land q)$ est vrai.

Avec ces valeurs de $p$ et $q$, les deux expressions ont la même valeur. Deux expressions sont **équivalent** quand elles ont la même valeur dans chaque ligne de la table.

| $p$ | $q$ | $p\land\neg q$ | $\neg(p\land q)$ |
|---|---|---|---|
| T | T | F | F |
| T | F | T | T |
| F | T | F | T |
| F | F | F | T |

Dans la quatrième ligne, où $p$ et $q$ sont tous deux faux, la première expression est fausse et la seconde est vraie. Les deux expressions ne sont donc pas équivalentes. Une seule ligne de correspondance n’établit pas d’équivalence.
:::

## Implication, réciproque et contraposée<span id="conversations-conséquences-et-contre-positives"></span>

::::teorema{#problemi titolo="Conditions suffisantes et nécessaires"}
Le **Incidence** $p\Rightarrow q$ se lit « si $p$ alors $q$ » ou « $p$ implique $q$ ». La proposition $p$ est l’hypothèse et $q$ est la conclusion. L’implication $p\Rightarrow q$ est fausse exactement quand $p$ est vrai et $q$ est faux.

| $p$ | $q$ | $p\Rightarrow q$ | $\neg q$ | $\neg p$ | $\neg q\Rightarrow\neg p$ |
|---|---|---|---|---|---|
| T | T | T | F | F | T |
| T | F | F | T | F | F |
| F | T | T | F | T | T |
| F | F | T | T | T | T |

Considérons l’énoncé « Si un entier est un multiple de $4$, alors il est pair. » Le nombre $8$ est un multiple de $4$ et il est pair, comme dans la première ligne. Le nombre $6$ est pair sans être multiple de $4$, comme dans la troisième ligne. Le numéro $3$ tombe dans la quatrième rangée. Aucun des trois ne réfute la proposition. Seul un multiple impair de $4$ constituerait un contre-exemple, ce qui correspond à la deuxième ligne.

Si $p\Rightarrow q$ est retenu, $p$ est une condition **suffisante** pour $q$, car la vérité de $p$ est suffisante pour avoir $q$. De plus, $q$ est une condition **nécessaire** pour $p$, car lorsque $q$ est faux $p$ est faux aussi. Dans l’exemple, être un multiple de $4$ suffit pour être uniforme, et être même nécessaire pour être un multiple de $4$.

La **contraposée** de $p\Rightarrow q$ est l’implication $\neg q\Rightarrow\neg p$. La contraposée a toujours la même valeur de vérité que l’implication initiale.

:::dimostrazione
Une implication n’est fausse que lorsque son hypothèse est vraie et sa conclusion fausse. La contraposée a l’hypothèse $\neg q$ et la conclusion $\neg p$, donc il est faux quand $\neg q$ est vrai et $\neg p$ est faux, c’est-à-dire quand $q$ est faux et $p$ est vrai. C’est le même cas où $p\Rightarrow q$ est faux. Les deux implications sont fausses dans le même cas et vraies dans les autres, donc elles sont équivalentes. Dans le tableau, les troisième et sixième colonnes coïncident.
:::
::::

:::esempio{titolo="La direction d’un critère"}
Chaque multiple entier de $12$ est un multiple de $4$. Un multiple de $12$ est écrit $12k$ avec $k$ un entier, et l’écriture $12k=4(3k)$ établit la divisibilité par $4$. Être un multiple de $12$ est donc suffisant pour être un multiple de $4$.

La **réciproque** d’une implication échange l’hypothèse et la conclusion. Ici, l’inverse dit que chaque multiple de $4$ est un multiple de $12$. Un **contre-exemple** est un cas qui satisfait l’hypothèse d’une déclaration et non sa conclusion, et un seul contre-exemple suffit pour déclarer la déclaration fausse. Le nombre entier $8$ est un multiple de $4$, parce que $8=4\cdot2$ et n’est pas un multiple de $12$. L’entier $8$ satisfait l’hypothèse de l’inverse et échoue à sa conclusion, donc c’est un contre-exemple et l’inverse est faux.

La contraposée du critère original indique plutôt que chaque entier qui n’est pas un multiple de $4$ n’est pas un multiple de $12$.

La notation $a\mid b$ indique « $a$ divise $b$ » et signifie que $b$ est un multiple de $a$. La notation $a\nmid b$ se lit comme suit : « $a$ ne divise pas $b$ ». Avec ces symboles, $4\mid 8$ et $12\nmid 8$. Ici, la barre a un autre sens qu’en notation ensembliste, où elle se lit « tel que ».
:::

## Quantificateurs et négation

:::definizione{#quantificatori titolo="Chaque, au moins un, aucun"}
Soit $D$ un ensemble et $P(x)$ une propriété des éléments de $D$, c’est-à-dire une phrase qui devient vraie ou fausse lorsqu’un élément de $D$ est substitué à $x$. Les **quantifiants** sont les deux symboles $\forall$ et $\exists$, qui indiquent combien d’éléments de $D$ satisfont à la propriété.

- Le symbole $\forall$ se lit « pour chaque ». L’instruction $\forall x\in D,\ P(x)$ signifie que chaque élément de $D$ satisfait à la propriété, et il est appelé une instruction universelle.
- Le symbole $\exists$ se lit « il y en a au moins un ». L’instruction $\exists x\in D,\ P(x)$ signifie qu’au moins un élément de $D$ le satisfait et qu’il est appelé une instruction existentielle.

Soit $D$ l’ensemble des élèves d’une classe et $P(x)$ la propriété « $x$ a remis les devoirs ». « Personne ne l’a remis » est écrite $\forall x\in D,\ \neg P(x)$.

Negrer « chaque élément le satisfait » nécessite un élément qui l’échoue. La négation de « tout le monde l’a remise » est « au moins un étudiant ne l’a pas remise ». Negrer « au moins un élément le satisfait » exige que chaque élément l’échoue. La négation d’« au moins un étudiant l’a remise » est « personne ne l’a remise ».
$$
\begin{aligned}
\neg\bigl(\forall x\in D,\ P(x)\bigr)&\iff\exists x\in D,\ \neg P(x),\\[6pt]
\neg\bigl(\exists x\in D,\ P(x)\bigr)&\iff\forall x\in D,\ \neg P(x).
\end{aligned}
$$
Le symbole $\iff$ se lit « équivaut à » ou « si et seulement si ». Il indique que les deux propositions sont toutes deux vraies ou toutes deux fausses.
:::

:::esempio{titolo="Trouver un contre-exemple dans un domaine spécifié"}
Soit $D=\{-2;-1;0;1;2\}$ et considérez la propriété $x^2>x$. Le nombre $-1$ le satisfait, car $(-1)^2=1$ et $1>-1$. L’énoncé existentiel est donc vrai. Un élément qui rend une proposition existentielle vraie est appelé témoin, et ici $-1$ est un témoin.

Le numéro $0$ échoue à la propriété, car $0^2=0$ et $0>0$ est faux. Le numéro $0$ est un contre-exemple de la proposition universelle, qui est donc fausse.

La négation de $x^2>x$ est $x^2\le x$. L’égalité est incluse parce qu’une inégalité stricte échoue tant lorsque le premier chiffre est inférieur au second que lorsque les deux chiffres sont égaux.
:::

:::esempio{titolo="L’ordre de deux quantificateurs"}
Dans $D=\{0;1\}$, il est vrai que pour chaque $x\in D$, il y a un $y\in D$ avec $x+y=1$. Dans cette proposition, $x$ est d’abord corrigé, puis un $y$ adapté à ce $x$ est recherché. Lorsque $x=0$ nous choisissons $y=1$, parce que $0+1=1$. Quand $x=1$ nous avons besoin de $y=0$, parce que $1+0=1$.

La lecture « il y a un $y\in D$ » d’abord, puis « pour chaque $x\in D$ » nécessite un seul choix de $y$ pour les deux tests. Avec $y=0$ le test $x=0$ donne $0+0=0$. Avec $y=1$ le test $x=1$ donne $1+1=2$. Les deux tests exigent des valeurs différentes de $y$, donc cette deuxième proposition est fausse.
:::

:::osservazione{titolo="Un domaine vide"}
Dans un domaine vide, une déclaration universelle est vraie, car le déclarer faux exigerait un contre-exemple et le domaine n’a pas d’éléments. Une déclaration existentielle est fausse parce qu’il n’y a aucun élément pour satisfaire la propriété. Le même raisonnement explique pourquoi $\varnothing$ est un sous-ensemble de chaque ensemble $B$. La déclaration « chaque élément de $\varnothing$ appartient à $B$ » est une déclaration universelle sur un domaine vide.
:::

## Identification du type de réponse

:::osservazione{#controlli titolo="Ensemble, élément et cardinalité"}
Si $A=\{2;5\}$ et $B=\{5;6\}$, l’intersection est la série $\{5\}$, son seul élément est le nombre $5$, et sa cardinalité est $1$. Les trois réponses diffèrent selon le type d’objet demandé.

Dans les questions impliquant une proposition universelle, la même vérification identifie ce qui peut servir de contre-exemple. La proposition « chaque élément de $A$ appartient à $B$ » concerne les éléments de $A$, donc un contre-exemple est un élément de $A$. Pour le réfuter, le nombre $2$ suffit, puisqu’il se trouve dans $A$ et qu’il est en dehors de $B$.
:::

:::esempio{titolo="D’une phrase à une autre région et retour"}
Dans $U=\{1;2;3;4;5;6;7;8\}$, notons $A=\{2;4;6;8\}$ l’ensemble des éléments pairs et $B=\{5;6;7;8\}$ celui des éléments supérieurs à $4$. La condition « pair ou supérieur à $4$ » retient les éléments appartenant à au moins un des deux ensembles, soit $A\cup B$.

Sa négation sélectionne le complément $(A\cup B)^c$. Par la première loi de De Morgan, cet ensemble est $A^c\cap B^c$. Les éléments de $A^c$ sont les nombres impairs et ceux de $B^c$ sont les nombres inférieurs ou égaux à $4$, donc $A^c\cap B^c$ est composé des nombres impairs qui sont au plus $4$. Cela donne $\{1;3\}$, donc la cardinalité demandée est $2$. Un contrôle direct confirme que $1$ et $3$ se trouvent à l’extérieur des deux ensembles.

::venn{tipo="due" zone="u" universo=1 elementi="a:2,4;ab:6,8;b:5,7;u:1,3" titolo="Negatif la disjonction sélectionne la région en dehors des deux cercles"}
:::
