---
titolo: "Systèmes linéaires"
sommario: "Résoudre des systèmes de deux ou trois équations par substitution, comparaison, élimination ou par la règle de Cramer. Discuter les solutions selon la valeur d’un paramètre et modéliser des problèmes."
---

## Des équations à satisfaire simultanément

:::definizione{#soluzione titolo="Solution d’un système"}
Une **équation linéaire** en $x$ et $y$ est une équation telle que $3x-2y=1$, dans laquelle les **inconnus** $x$ et $y$ (les lettres dont les valeurs sont recherchées) apparaissent uniquement au premier degré, c’est-à-dire sans exposants et sans produits les uns des autres. Les nombres qui multiplient les inconnus sont appelés **coefficients** ($3$ et $-2$) ; le nombre sans lettres est appelé **terme constant** ($1$). La partie à gauche du signe égal est le **côté gauche**, la partie à droite est le **côté droit**.

Un **système** est un groupe d’équations à résoudre ensemble, et il est écrit avec un support à gauche. Une **solution d’un système** de deux équations dans $x$ et $y$ est une paire ordonnée qui satisfait les deux équations. La paire est écrite entre crochets avec un point-virgule, comme dans $(4;3)$. La première coordonnée remplace toujours $x$, et la seconde remplace toujours $y$. L’accoudoir indique que les deux conditions doivent être maintenues en même temps.

Dans le système
$$
\begin{cases}x+y=7\\x-y=1\end{cases}
$$
la paire $(4;3)$ est une solution car $4+3=7$ et $4-3=1$. La paire $(3;4)$ ne satisfait que la première équation, parce que $3-4=-1$ et non $1$ ; elle ne résout donc pas le système.

Un système est **uniquement solvable** s’il a exactement une solution, **Incohérence** s’il n’en a pas, et **Sous-déterminé** ici s’il a infiniment beaucoup.

Dans le plan cartésien, chaque paire $(x;y)$ est un point, dont $x$ est les **coordonnées x** (coordonnée horizontale) et dont $y$ est la **Coordonnée par y** (coordonnée verticale). Dans un système de deux équations linéaires en deux inconnues, chaque équation avec au moins un coefficient non nul représente une ligne, composée des points qui la satisfont. Une solution du système est donc un point qui se situe sur les deux droites.
- Deux droites **entre les deux**, c’est-à-dire des droites qui se rencontrent en un point, donnent une solution.
- Deux droites **parallèle distinct** n’ont pas de points communs, donc le système n’a pas de solutions.
- Deux droites **coïncident**, c’est-à-dire la même droite écrite de deux façons, donnent infiniment de nombreuses solutions.
:::

:::esempio{titolo="Un point peut n’appartenir qu’à l’une des deux droites"}
Les deux équations du système précédent peuvent être écrites en isolant $y$. De $x+y=7$ nous obtenons $y=7-x$ ; de $x-y=1$ nous obtenons $y=x-1$. Sur le graphique, la droite $y=7-x$ descend de gauche à droite (c’est **descendant**), tandis que la droite $y=x-1$ monte (c’est **la hausse**). Les deux droites se rencontrent à $P=(4;3)$.

Le point $Q=(3;4)$ se trouve sur la droite descendante, car la somme de ses coordonnées est $3+4=7$. À la même fréquence $3$, la droite montante a la fréquence Y $3-1=2$ à la place, donc $Q$ ne se trouve pas dessus. Le graphique montre la même vérification qui est effectuée en remplaçant les coordonnées dans les équations. Les deux conditions sont requises lorsque l’accoudoir contient deux équations.
::grafico{f="7-x;x-1" xmin=0 xmax=8 ymin=-1 ymax=8 punti="4,3,pieno,P;3,4,pieno,Q" titolo="P est sur les deux droites. Q se trouve sur la droite descendante seulement."}
:::

## Substitution et comparaison

::::teorema{#sostituzione titolo="Se ramener à une seule inconnue"}
La **méthode de substitution** se compose de trois étapes.
1. Une équation est résolue pour un inconnu, c’est-à-dire que l’inconnu est écrit en termes de l’autre.
2. L’expression obtenue remplace celle inconnue dans l’autre équation, qui devient une équation dans un inconnu.
3. Cette équation est résolue, et la relation de l’étape 1 donne la seconde inconnue.

Pour $\begin{cases}x+y=7\\x-y=1\end{cases}$, la première équation donne $y=7-x$. Dans la seconde, $7-x$ est écrit à la place de $y$ :
$$
\begin{aligned}
x-(7-x)&=1\\[6pt]
x-7+x&=1\\[6pt]
2x&=8\\[6pt]
x&=4.
\end{aligned}
$$
Enfin, la relation de l’étape 1 donne $y=7-4=3$.

La **méthode de comparaison** est une variante. Le même inconnu est isolé dans les deux équations et les deux expressions obtenues sont définies égales. L’égalité est correcte car, à la solution, les deux expressions représentent la même valeur de $y$. Pour $y=2x+1$ et $y=-x+7$ nous écrivons
$$
\begin{aligned}
2x+1&=-x+7\\[6pt]
3x&=6\\[6pt]
x&=2,
\end{aligned}
$$
et puis $y=2\cdot2+1=5$.

:::dimostrazione
Soit $u(x)$ indique l’expression en $x$ obtenue à partir de la première équation, par exemple $u(x)=7-x$. Si la première équation est équivalente à $y=u(x)$, toute solution doit utiliser cette valeur de $y$. $u(x)$ peut donc être écrit à la place de $y$ dans l’autre équation, et la solution la satisfait encore.

Inversement, tout $x$ qui satisfait à la nouvelle équation donne la paire $(x;u(x))$. Cette paire satisfait la première équation par construction et la seconde par le calcul qui vient d’être effectué. Les solutions du système et celles du système transformé sont donc les mêmes. La relation $y=u(x)$ est conservée, car elle est nécessaire pour récupérer la seconde coordonnée.
:::
::::

:::esempio{titolo="Substitution avec une solution fractionnelle"}
Dans le système

$$
\begin{cases}
3x-2y=1\\
x+y=4
\end{cases}
$$

le coefficient de $y$ dans la deuxième équation est de $1$. La soustraction de $x$ des deux côtés donne $y=4-x$ sans introduire de dénominateurs. La première équation devient

$$
\begin{aligned}
3x-2(4-x)&=1\\[6pt]
3x-8+2x&=1\\[6pt]
5x&=9.
\end{aligned}
$$

Dans la deuxième étape, le facteur $-2$ multiplie les deux termes de $4-x$, donc $-2\cdot4=-8$ et $-2\cdot(-x)=+2x$. Dans la troisième étape, $8$ est ajouté aux deux côtés. La solution est $x=\dfrac95$ et
$$
y=4-\frac95=\frac{20}5-\frac95=\frac{11}5.
$$
:::

:::osservazione{titolo="Choisir une ligne qui permet d’éviter les fractions"}
Dans le système précédent, le coefficient de $y$ dans la deuxième équation est de $1$, de sorte que la relation $y=4-x$ est trouvée sans division. Dans la première équation, le même inconnu est isolé comme suit :
$$
\begin{aligned}
3x-2y&=1\\[6pt]
-2y&=1-3x\\[6pt]
y&=\frac{3x-1}{2}.
\end{aligned}
$$
C’est un choix équivalent, bien qu’il introduit immédiatement le dénominateur $2$. La méthode de comparaison $4-x=\dfrac{3x-1}{2}$ est la méthode de fixation des deux formes. Sur le graphique, cela signifie rechercher la coordonnée x à laquelle les deux droites ont la même coordonnée y, c’est-à-dire le point $P$ avec la coordonnée x $\dfrac95=1.8$ et la coordonnée y $\dfrac{11}5=2.2$.
::grafico{f="4-x;(3*x-1)/2" xmin=0 xmax=4 ymin=-1 ymax=6 punti="1.8,2.2,pieno,P" titolo="Les deux droites ont la même coordonnée verticale lorsque $x=\dfrac95$"}
:::

## Élimination

::::teorema{#riduzione titolo="Éliminer une inconnue"}
Deux systèmes sont **équivalent** s’ils ont les mêmes solutions. L’ajout d’un multiple d’une équation, c’est-à-dire cette équation multipliée par un nombre, à l’autre, tout en laissant la première inchangée, donne un système équivalent. Dans la **méthode d’élimination**, les multiples sont choisis de telle sorte que les coefficients d’un inconnu deviennent **contraires**, c’est-à-dire égaux à l’écart du signe, comme $6$ et $-6$. Ajouter les deux équations supprime ensuite l’inconnu.

Dans le système $\begin{cases}2x+3y=13\\3x-2y=0\end{cases}$ les coefficients de $y$ sont $3$ et $-2$. La première équation est multipliée par $2$ et la seconde par $3$, de sorte que les coefficients de $y$ deviennent $6$ et $-6$ :
$$
\begin{aligned}
4x+6y&=26\\[6pt]
9x-6y&=0\\[6pt]
13x&=26\quad\Longrightarrow\quad x=2.
\end{aligned}
$$
La troisième rangée est la somme des deux premières. La seconde équation originale donne alors $3\cdot2-2y=0$, c’est-à-dire $6-2y=0$, donc $y=3$.

Multiplier une équation entière par un nombre multiplie également le terme constant. Par exemple, $x-y=2$ devient $3x-3y=6$. Cette étape donne une équation équivalente parce que le multiplicateur est non nul.

:::dimostrazione
Une paire satisfaisant les deux équations satisfait aussi la seconde plus $k$ fois la première, parce que de vraies égalités sont ajoutées. Si la première équation est conservée, soustrayant $k$ fois cette équation de la nouvelle seconde équation récupère l’original. L’étape peut donc être annulée pour n’importe quel $k$ ; une étape de ce genre s’appelle **réversible**, et pour cette raison elle n’ajoute ni ne supprime des solutions. Multiplier une équation entière par un facteur est réversible lorsque le facteur est non nul, car on peut diviser par lui.
:::
::::

:::esempio{titolo="Élimination par soustraction"}
Dans le système

$$
\begin{cases}
3x+4y=10\\
5x+6y=16
\end{cases}
$$

Les deux coefficients de $y$ deviennent $12$ lorsque la première équation est multipliée par $3$ et la seconde par $2$. Les équations qui en résultent sont $9x+12y=30$ et $10x+12y=32$. Puisque les coefficients de $y$ sont égaux plutôt que opposés, nous soustravons :
$$
(10x+12y)-(9x+12y)=32-30,\qquad\text{donc}\qquad x=2.
$$
La substitution dans la première équation originale donne $3\cdot2+4y=10$, c’est-à-dire $6+4y=10$, donc $4y=4$ et $y=1$.

Une équation est conservée tandis que l’autre est remplacée par la différence. En effet, l’ajout de l’équation conservée à la différence récupère celle qui a été remplacée.
:::

:::esempio{titolo="Utilisation de petits multiples pour l’élimination"}
Dans $\begin{cases}4x-6y=2\\6x+9y=21\end{cases}$, nous voulons éliminer $y$. La **valeur absolue** d’un nombre est le nombre sans son signe, de sorte que les valeurs absolues des coefficients de $y$ sont $6$ et $9$. Leur nombre le moins commun, c’est-à-dire le plus petit nombre positif divisible par les deux, est $18$. La première ligne, c’est-à-dire la première équation, est multipliée par $3$ et la seconde par $2$. Les nouvelles lignes ont des coefficients de $y$ égaux à $-18$ et $18$, donc elles sont ajoutées directement.
$$
\begin{aligned}
12x-18y&=6,\\[6pt]
12x+18y&=42,\\[6pt]
24x&=48\quad\Longrightarrow\quad x=2.
\end{aligned}
$$
La première équation originale donne maintenant $8-6y=2$, donc $-6y=-6$ et $y=1$. La seconde vérifie le résultat avec $12+9=21$. Un multiple commun plus grand, comme $36$, fonctionnerait également ; avec $18$, les coefficients restent plus petits pendant les étapes.
:::

## Déterminants et règle de Cramer

::::teorema{#cramer titolo="Règle de Cramer"}
Pour le système $\begin{cases}ax+by=c\\dx+ey=f\end{cases}$, les lettres $a,b,d,e$ sont les coefficients et $c,f$ les termes constants. Les nombres sont disposés en **matrice**, c’est-à-dire en tableau de lignes et de colonnes : chaque ligne correspond à une équation, la première colonne contient les coefficients de $x$, la seconde ceux de $y$, et séparément il y a la colonne de termes constants.

Le **déterminant** d’une matrice carrée à deux rangées et deux colonnes est le produit des nombres sur la diagonale principale (du haut de gauche au bas de droite) moins le produit des nombres sur l’autre diagonale :
$$
\begin{vmatrix}a&b\\d&e\end{vmatrix}=ae-bd.
$$
Trois déterminants sont calculés à partir du système.
- $D$ utilise les deux colonnes de coefficients.
- $D_x$ est obtenu à partir de $D$ en plaçant la colonne des termes constants à la place de la colonne de $x$.
- $D_y$ est obtenu à partir de $D$ en plaçant la colonne des termes constants à la place de la colonne de $y$.

Par conséquent
$$
D=ae-bd,\qquad D_x=ce-bf,\qquad D_y=af-cd.
$$
Si $D\ne0$, la solution unique est
$$
x=\frac{D_x}{D},\qquad y=\frac{D_y}{D}.
$$
Pour $\begin{cases}2x+y=5\\x-y=1\end{cases}$, les calculs donnent
$$
\begin{aligned}
D&=\begin{vmatrix}2&1\\1&-1\end{vmatrix}=2\cdot(-1)-1\cdot1=-3,\\[6pt]
D_x&=\begin{vmatrix}5&1\\1&-1\end{vmatrix}=5\cdot(-1)-1\cdot1=-6,\\[6pt]
D_y&=\begin{vmatrix}2&5\\1&1\end{vmatrix}=2\cdot1-5\cdot1=-3,
\end{aligned}
$$
donc $x=\dfrac{-6}{-3}=2$, $y=\dfrac{-3}{-3}=1$ et $(x;y)=(2;1)$.

Les trois déterminants peuvent également être écrits sous les noms de $\begin{vmatrix}a&b\\d&e\end{vmatrix}$, $\begin{vmatrix}c&b\\f&e\end{vmatrix}$ et $\begin{vmatrix}a&c\\d&f\end{vmatrix}$.

La formule pour $x$ est obtenue en éliminant $y$. La première équation est multipliée par $e$ et la seconde par $b$, puis l’une est soustraite de l’autre :
$$
\begin{aligned}
aex+bey&=ce\\[6pt]
bdx+bey&=bf\\[6pt]
(ae-bd)x&=ce-bf.
\end{aligned}
$$
La dernière ligne est $Dx=D_x$, qui peut être divisée par $D$ seulement lorsque $D\ne0$.

:::dimostrazione
De la même façon, $a$ fois la deuxième équation moins $d$ fois la première donne $(ae-bd)y=af-cd$, c’est-à-dire $Dy=D_y$. Lorsque $D\ne0$, les deux égalités $Dx=D_x$ et $Dy=D_y$ fixent exactement une paire possible. Pour voir que cette paire satisfait les équations originales, étendre les produits :
$$
\begin{aligned}
aD_x+bD_y&=a(ce-bf)+b(af-cd)\\[6pt]
&=ace-abf+abf-bcd\\[6pt]
&=c(ae-bd)=cD,\\[6pt]
dD_x+eD_y&=d(ce-bf)+e(af-cd)\\[6pt]
&=cde-bdf+aef-cde\\[6pt]
&=f(ae-bd)=fD.
\end{aligned}
$$
La division par $D$ donne $a\dfrac{D_x}{D}+b\dfrac{D_y}{D}=c$ et $d\dfrac{D_x}{D}+e\dfrac{D_y}{D}=f$, c’est-à-dire que les deux termes constants sont récupérés. Les formules donnent donc une paire qui est une solution, et c’est la seule possible.
:::
::::

:::esempio{titolo="Utiliser l’équation d’une droite verticale dans le calcul des déterminants"}
Pour $\begin{cases}x=3\\x+y=5\end{cases}$, la première ligne lit $1\cdot x+0\cdot y=3$, de sorte que ses coefficients sont $1$ et $0$. Cela donne
$$
D=1\cdot1-0\cdot1=1,\qquad D_x=3\cdot1-0\cdot5=3,\qquad D_y=1\cdot5-3\cdot1=2,
$$
donc la solution est $(3;2)$. Sur le graphique, la première droite est la droite verticale constituée des points avec $3$ coordonnées par x, de sorte que cette droite ne peut pas exprimer $y$ en termes de $x$. La méthode déterminante fonctionne toujours, car son état ne concerne que $D$. Dans ce cas particulier, le calcul le plus rapide consiste à remplacer $x=3$ dans la deuxième ligne, ce qui donne $y=5-3=2$.
::grafico{f="5-x" linee="3,-1 3,6" punti="3,2,pieno,P" xmin=0 xmax=6 ymin=-1 ymax=6 titolo="La droite verticale x = 3 coupe la droite y = 5 − x en un seul point"}
:::

## Systèmes sans solution ou admettant une infinité de solutions

::::teorema{#classificazione titolo="Classification des solutions"}
Si l’élimination élimine les deux inconnues, il reste une égalité entre les nombres.
- Si $0=k$ avec $k\ne0$ reste, l’égalité est fausse pour chaque paire et le système n’a pas de solution.
- Si $0=0$ reste, l’égalité est vraie pour chaque paire, donc l’équation éliminée suivi de l’autre. Si une véritable équation linéaire dans deux inconnues reste, c’est-à-dire une avec au moins un coefficient non nul, le système a infiniment de solutions.

Pour $\begin{cases}x+y=3\\2x+2y=8\end{cases}$, la première équation est deux fois $2x+2y=6$ ; la seconde moins ce double donne $0=8-6=2$, donc il n’y a pas de solutions. Remplacer $8$ par $6$ donne $0=0$. Dans ce cas, $x$ reçoit n’importe quelle valeur $t$ et $y=3-t$ ; les solutions sont les paires $(t;3-t)$ pour chaque $t\in\mathbb R$. Le symbole $\mathbb R$ désigne l’ensemble des nombres réels, et $t\in\mathbb R$ se lit « $t$ appartient aux réels ». La lettre $t$ décrit toutes les solutions comme sa valeur change ; pour $t=0$, nous obtenons $(0;3)$, pour $t=1$, nous obtenons $(1;2)$.

Lorsque tous les coefficients d’une équation sont nuls, le terme constant est examiné directement. L’équation $0x+0y=0$ est une **identité**, c’est-à-dire une égalité vraie pour chaque paire, et elle n’ajoute aucune condition. L’équation $0x+0y=1$ est vraie pour aucune paire et rend l’ensemble du système incohérent. Cette lecture évite la division par des coefficients zéro.

Le graphique montre l’incohérence du cas. La deuxième équation $2x+2y=8$ est équivalente à $x+y=4$, de sorte que les droites sont $y=3-x$ et $y=4-x$. Ils ont la même pente et ne se rencontrent jamais.

::grafico{f="3-x;4-x" xmin=-2 xmax=5 ymin=-2 ymax=7 titolo="Les droites $y=3-x$ et $y=4-x$ sont parallèles et distinctes"}

:::dimostrazione
Une ligne dont les coefficients sont tous zéro n’impose qu’une égalité entre les nombres. Si c’est faux, aucune paire ne peut la satisfaire. Si c’est vrai, chaque paire le satisfait et seulement les autres conditions, le cas échéant, restent. Dans une seule relation non triviale $ax+by=c$, au moins une de $a$ et $b$ est non nulle ; par exemple, si $b\ne0$ puis $y=\dfrac{c-ax}{b}$. Toute valeur peut donc être attribuée à une variable et à l’autre obtenue à partir d’elle, donnant infiniment de nombreuses paires.
:::
::::

:::osservazione{titolo="Un déterminant zéro demande un deuxième contrôle"}
Les quotients de Cramer ne sont pas définis lorsque $D=0$, car la division par zéro n’est pas possible. Si une droite avec des coefficients non nuls reste, l’élimination peut révéler soit une contradiction, soit que les deux équations décrivent la même droite. Avec les deux lignes de coefficient et les deux constantes égales à zéro, chaque paire dans le plan est autorisée.

Dans le tableau, $\varnothing$ indique l’**ensemble vide** (pas de solutions) et $\mathbb R^2$ l’ensemble de toutes les paires de nombres réels, c’est-à-dire le plan entier. L’ensemble de solutions est souvent indiqué par $S$, par exemple $S=\{(t;3-t):t\in\mathbb R\}$.

| Après élimination | Ensemble de solutions |
|---|---|
| Une condition $0=k$ avec $k\ne0$ | Vide |
| Une équation non triviale et une identité | Une droite |
| Deux identités $0=0$ | Tout le plan |
| Deux conditions indépendantes | Un point |

Deux côtés gauche sont **proportionnelle** lorsque les coefficients de l’un sont ceux de l’autre multipliés par le même nombre. Pour $x+y=3$ et $2x+2y=6$, les deux côtés de la deuxième rangée sont deux fois plus grands que la première. Le doublement d’une droite change ses coefficients tout en conservant la droite de points qui la satisfait. Le graphique montre la droite commune $y=3-x$ avec trois de ses points, $(0;3)$, $(1;2)$ et $(3;0)$.

Si les côtés gauches sont proportionnels mais que les termes constants ne suivent pas le même facteur, les droites sont distinctes et parallèles. L’isolement de $y$ dans $x+y=3$ et $2x+2y=8$ donne $y=-x+3$ et $y=-x+4$. Le nombre qui multiplie $x$ est la **pente** et donne la pente de la droite ; pour ces deux droites, c’est $-1$. Le terme sans $x$ est le **Intercepte y**, la coordonnée y du point où la droite traverse l’axe $y$, et pour ces deux droites, c’est $3$ et $4$. Des pentes égales et des interceptes différents donnent des droites parallèles distinctes.
::grafico{f="3-x" xmin=-2 xmax=5 ymin=-2 ymax=6 punti="0,3;1,2;3,0" titolo="Une seule droite contient toutes les solutions communes aux deux équations"}
:::

## Fractions et paramètres

:::teorema{#parametri titolo="Conditions du domaine et cas distincts"}
Si une équation contient des fractions avec des dénominateurs numériques, tous ses termes, y compris le terme constant, sont multipliés par le multiple le moins commun des dénominateurs. Par exemple, $\dfrac x2+\dfrac y3=4$ multiplié par $6$ devient $3x+2y=24$. Si les dénominateurs contiennent des lettres, c’est-à-dire des inconnus, les **conditions** qui les maintient non nul est écrit en premier, et à la fin les solutions candidates sont vérifiées contre eux.

Un **paramètre** est une lettre autre que les inconnus, dont la valeur est maintenue fixe pendant la résolution ; chaque valeur du paramètre correspond à un système différent. Pour **discuter** un système signifie indiquer, pour chaque valeur du paramètre, combien de solutions il a et ce qu’ils sont.

Pour $\begin{cases}kx+y=1\\2x+y=3\end{cases}$, le déterminant est $D=k\cdot1-1\cdot2=k-2$. La soustraction de la deuxième équation de la première élimine $y$ :
$$
(k-2)x=1-3=-2.
$$
- Si $k\ne2$, nous nous divisons par $k-2$, donc $x=-\dfrac2{k-2}$ et ensuite $y=1-kx$. Le système est uniquement soluble.
- Si $k=2$, la première équation est $2x+y=1$. Les deux équations auraient le même $2x+y$ côté gauche et des termes différents constants, $1$ et $3$, de sorte que le système n’a pas de solution.

La division par $k-2$ n’a été utilisée que lorsque ce facteur n’était pas nul. Le cas exclu est analysé dans les équations originales. L’ensemble des réels sauf $2$ est écrit $\mathbb R\setminus\{2\}$.
:::

:::esempio{titolo="Une famille de solutions dans le cas singulier"}
Envisagez

$$
\begin{cases}
kx+2y=6\\
3x+y=3.
\end{cases}
$$

La deuxième équation est $6x+2y=6$ deux fois. La soustraire du premier donne
$$
(k-6)x+(2-2)y=6-6,\qquad\text{C’est-à-dire,}\qquad (k-6)x=0.
$$
- Lorsque $k\ne6$, nous nous divisons par $k-6$, donc $x=0$, et la seconde équation donne $y=3$.
- Lorsque $k=6$, la première équation est $6x+2y=6$, deux fois la seconde. Chaque paire de $(t;3-3t)$ avec $t\in\mathbb R$ satisfait les deux.

Le déterminant $D=k\cdot1-2\cdot3=k-6$ est exactement zéro dans le cas $k=6$, qui est appelé **Cas particulier** ; l’élimination montre que dans ce cas il y a infiniment de solutions.
:::

:::esempio{titolo="Un système qui devient linéaire sur un domaine restreint"}
Dans la première rangée de
$$
\begin{cases}
\dfrac{x^2-4}{x-2}+y=7\\
x-y=-1
\end{cases}
$$
le dénominateur $x-2$ est zéro pour $x=2$, donc $x=2$ est exclu avant de simplifier. Comme $x^2-4=(x-2)(x+2)$, pour $x\ne2$, la fraction est égale à $x+2$ et la première équation devient $x+2+y=7$, c’est-à-dire $x+y=5$. L’ajouter à l’autre donne $2x=4$, donc $x=2$ et $y=3$, et donc la paire candidate est $(2;3)$. Sa coordination x est exclue, de sorte que le système d’origine n’a pas de solution.

Le graphique montre les droites simplifiées $y=5-x$ et $y=x+1$, qui se rencontrent à $(2;3)$, marquées par un cercle ouvert parce que la première équation n’est pas définie à ce point.
::grafico{f="5-x;x+1" xmin=-1 xmax=6 ymin=-1 ymax=7 punti="2,3,vuoto" titolo="Les droites obtenues après simplification se coupent en un point où la première équation n’est pas définie"}
:::

## Trois inconnues et interprétation graphique

::::teorema{#tre-incognite titolo="Élimination dans les systèmes plus grands"}
Une solution d’un système dans $x$, $y$, $z$ est un **triple** $(x;y;z)$ commandé qui satisfait toutes les équations. Un système linéaire de trois équations dans trois inconnues est résolu comme suit.
1. Une lettre est éliminée de deux paires d’équations, par exemple de la première et de la deuxième et de la première et de la troisième.
2. Le système résultant de deux équations dans deux inconnues est résolu.
3. Le dernier inconnu est récupéré en remplaçant l’une des équations originales.

À la fin, toutes les équations originales doivent être satisfaites.

Si $x+y+z=9$, $x+y=5$ et $x-y=1$, la première moins la seconde donne $z=9-5=4$. Les deux derniers, ajoutés ensemble, donnent $2x=6$, donc $x=3$, puis $y=5-3=2$. La vérification complète donne $3+2+4=9$, $3+2=5$ et $3-2=1$.

Dans le plan, l’intersection de deux droites montre la solution d’un système de deux équations. Le graphique montre les droites $y=2x+1$ et $y=-x+7$ de la méthode de comparaison, qui se rencontrent au point $(2;5)$.

::grafico{f="2*x+1;-x+7" punti="2,5,pieno,P" xmin=-2 xmax=6 ymin=-2 ymax=10 titolo="Les droites se rencontrent à la solution $(2;5)$"}

:::dimostrazione
Si $x$ a un coefficient non nul dans l’une des trois équations, cette ligne est utilisée pour éliminer $x$ des deux autres, en soustrayant un multiple de chacune. La soustraction de ces multiples est réversible car la ligne utilisée reste dans le système, de sorte que les solutions ne changent pas. Les deux autres conditions dans $y$ et $z$ sont résolues, et ensuite $x$ est trouvé à partir de la ligne qui le contient. Si aucune ligne ne contient $x$, cette variable est **gratuit**, c’est-à-dire qu’elle peut prendre n’importe quelle valeur réelle, tant que les conditions sur $y$ et $z$ sont cohérentes.
:::
::::

:::esempio{titolo="Éliminer la même variable de deux lignes différentes"}
De $x+y+z=6$, $x-y+2z=5$ et $x+2y-z=2$, la première équation est soustraite de chacune des deux autres :
$$
\begin{aligned}
(x-y+2z)-(x+y+z)&=5-6,\qquad\text{C’est-à-dire,}\qquad -2y+z=-1,\\[6pt]
(x+2y-z)-(x+y+z)&=2-6,\qquad\text{C’est-à-dire,}\qquad y-2z=-4.
\end{aligned}
$$
La première nouvelle équation donne $z=2y-1$. La substitution dans la seconde donne $y-2(2y-1)=-4$, c’est-à-dire $-3y+2=-4$, donc $-3y=-6$, donc $y=2$ et $z=2\cdot2-1=3$. L’équation retenue donne $x=6-2-3=1$. La vérification des deux lignes transformées d’origine donne $1-2+6=5$ et $1+4-3=2$.

Le graphique est $y$ sur l’axe horizontal et $z$ sur l’axe vertical. Les droites $z=2y-1$ et $z=\dfrac{y+4}{2}$ représentent les deux équations réduites et se rencontrent au point $y=2$, $z=3$.
::grafico{f="2*x-1;(x+4)/2" xmin=-1 xmax=5 ymin=-1 ymax=7 nomi="y,z" legenda="z=2y-1;z=(y+4)/2" punti="2,3,pieno,P" titolo="Le système réduit donne y et z avant que l’on en déduise x"}
:::

## Problèmes à deux données<span id="problèmes-avec-deux-éléments-dinformation"></span>

:::osservazione{#problemi titolo="Choisir les inconnues et vérifier les contraintes"}
Un problème se translaté en quatre étapes.
1. Une lettre est attribuée à chaque quantité demandée ; la lettre conserve la même signification dans chaque équation.
2. Une équation est écrite pour chaque fait **indépendant**, c’est-à-dire pour chaque information qui ne suit pas les autres.
3. Le système est résolu.
4. Les contraintes du problème sont vérifiées.

Deux billets à prix plein et un billet à prix réduit coûtent $23$ euros, tandis qu’un billet à prix plein et deux billets à prix réduit coûtent $19$ euros. Letting $i$ est le prix du billet à prix plein et $r$ celui du billet à prix réduit donne $\begin{cases}2i+r=23\\i+2r=19\end{cases}$. La première équation donne $r=23-2i$ ; en remplaçant la seconde,
$$
\begin{aligned}
i+2(23-2i)&=19\\[6pt]
i+46-4i&=19\\[6pt]
-3i&=-27\\[6pt]
i&=9,
\end{aligned}
$$
et puis $r=23-18=5$. Le billet plein prix coûte $9$ euros et le billet à prix réduit $5$ euros. La substitution récupère les totaux, $18+5=23$ et $9+10=19$.

Un certain nombre de personnes ou d’objets est un entier non négatif ; une longueur est positive. Une solution algébrique qui viole ces conditions ne résout pas le problème initial. Les unités de mesure doivent également être les mêmes dans toutes les équations, par exemple toutes les longueurs en centimètres, avant que le système ne soit écrit.
:::

:::esempio{titolo="Deux tarifs de même coût"}
Soit $n$ le nombre de leçons et $C$ le coût en euros. Le premier plan de prix a un $12$-euro frais d’inscription et coûte $4$ euros par leçon. La seconde a un frais d’inscription de $3$-euro et coûte $7$ euros par leçon. Les deux régimes coûtent le même prix lorsqu’ils donnent la même valeur de $C$ pour le même $n$.

$$
\begin{cases}
C=12+4n\\
C=3+7n.
\end{cases}
$$

L’équation des deux expressions donne $12+4n=3+7n$, donc $12-3=7n-4n$, c’est-à-dire $3n=9$ et $n=3$. Les deux plans de prix coûtent alors $12+4\cdot3=24$ euros. La coordination x à l’intersection est un entier non négatif, donc il est aussi logique comme un certain nombre de leçons.

Dans le graphique, le nombre de leçons $n$ est sur l’axe horizontal et le coût $C$ sur l’axe vertical. Les deux droites commencent à partir des frais d’enregistrement $12$ et $3$ sur l’axe vertical et se rencontrent au point $P=(3;24)$.

::grafico{f="12+4*x;3+7*x" legenda="C=12+4n;C=3+7n" nomi="n,C" xmin=-0.5 xmax=6 ymin=-2 ymax=49 punti="0,12;0,3;3,24,pieno,P" segmenti="3,0,3,24;0,24,3,24" titolo="Avec les deux tarifs, trois leçons coûtent 24 euros"}

:::

:::esempio{titolo="Une intersection entre deux leçons entières compte"}
Avec les plans de prix $C=11+4n$ et $C=2+8n$, l’égalité $11+4n=2+8n$ nécessite $9=4n$, donc $n=\dfrac94=2.25$. Les équations ont une solution, mais le nombre de leçons est un entier non négatif, de sorte que les prix égaux ne se produisent jamais.
- À $n=2$ les coûts sont de $11+8=19$ et $2+16=18$ euros, donc le second plan est moins cher.
- À $n=3$ les coûts sont de $11+12=23$ et $2+24=26$ euros, donc le premier plan est moins cher.

Le graphique montre les quatre coûts aux entiers $2$ et $3$ et, avec un cercle ouvert, le point de liaison avec $2.25$ coordonnées par x, ce qui ne correspond pas à un nombre entier de leçons.
::grafico{f="11+4*x;2+8*x" xmin=0 xmax=4 ymin=0 ymax=35 nomi="n,C" legenda="C=11+4n;C=2+8n" punti="2,19;2,18;3,23;3,26;2.25,20,vuoto" titolo="Les prix se lient entre deux et trois leçons. Le plan moins cher change entre ces comptes."}
:::
