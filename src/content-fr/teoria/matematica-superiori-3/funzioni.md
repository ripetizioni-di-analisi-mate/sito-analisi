---
titolo: "Fonctions, domaines de définition et transformations de courbes"
sommario: "Déterminer un domaine de définition, lire une courbe et composer des fonctions. Trouver une fonction réciproque et transformer une courbe représentative."
---

## De l’antécédent à son image

:::definizione{#valori titolo="Ensemble de définition, ensemble d’arrivée et images"}
Une **fonction** $f\colon A\to B$ attribue à chaque élément $x$ de $A$ exactement un élément $f(x)$ de $B$. Le ensemble $A$ est l’*ensemble de définition*, le ensemble d’entrées autorisées. Le ensemble $B$ est l’*ensemble d’arrivée*, le ensemble à partir duquel les sorties sont tirées. La valeur $f(x)$ est l’**image** de $x$. Le ensemble de toutes les images est écrit $f(A)$ et est contenu dans $B$.
:::

:::esempio{titolo="Lecture d’un tableau dans les deux sens"}
Soit $A=\{-2,0,2\}$ et $B=\{0,1,4,9\}$. Le tableau suivant décrit la fonction $f(x)=x^2$ sur $A$.

| $x$ | $-2$ | $0$ | $2$ |
|---|---|---|---|
| $f(x)$ | $4$ | $0$ | $4$ |

L’image de $-2$ est $4$ parce que $(-2)^2=4$. Pour trouver le *Préimages* de $4$, démarrez dans la deuxième ligne. La valeur $4$ se produit sous deux entrées, de sorte que l’équation $f(x)=4$ a deux solutions dans $A$. Les seules sorties du tableau sont $0$ et $4$, donc $f(A)=\{0,4\}$. Les nombres $1$ et $9$ appartiennent au codomaine mais se trouvent en dehors de l’image.
:::

:::esempio{titolo="Substituer un nombre négatif"}
Pour évaluer $f(x)=x^2-3x+1$ à $x=-2$, remplacer chaque $x$ par $-2$. Cela donne
$$
\begin{aligned}
f(-2)&=(-2)^2-3(-2)+1\\[4pt]
&=4+6+1\\[4pt]
&=11 .
\end{aligned}
$$
Le carré s’applique à l’ensemble du nombre. Le facteur $-3$ multiplie également le nombre entier, de sorte que le terme linéaire contribue $+6$. Sur le graphique, le résultat apparaît au point $(-2,11)$.
:::

:::definizione{#grafico titolo="Courbes représentatives et droites verticales"}
La **courbe** d’une fonction réelle d’une variable réelle est le ensemble de paires $(x,f(x))$ avec $x\in A$. Pour une coordonnée horizontale fixe $u$, la droite verticale $x=u$ correspond exactement une fois au graphique si $u$ appartient au domaine. Si une droite verticale rencontre une courbe à deux points, une entrée a deux sorties, de sorte que la courbe ne peut décrire qu’une seule relation.
:::

:::esempio{titolo="Une abscisse et deux ordonnées"}
Poser $x=0$ dans le cercle $x^2+y^2=4$ donne $y^2=4$. La droite verticale $x=0$ répond donc au cercle $(0,2)$ et $(0,-2)$. Si la relation est limitée à $y\geq 0$, chaque $x\in[-2,2]$ n’a qu’une seule coordonnée verticale, $y=\sqrt{4-x^2}$. Le demi-cercle supérieur est donc le graphique d’une fonction.
:::

:::esempio{titolo="Courbe d’une fonction définie par morceaux"}
Soit $f(x)=x+2$ pour $-2\leq x<0$ et $f(x)=1-x$ pour $0\leq x\leq2$. Le domaine est $[-2,2]$ car les deux intervalles couvrent chaque point de $-2$ à $2$. La deuxième condition comprend $x=0$, donc $f(0)=1$. La première pièce, qui s’applique uniquement pour $x<0$, approche du point $(0,2)$. Sur le graphique, $(0,2)$ est marqué d’un cercle ouvert et $(0,1)$ d’un point rempli. La droite verticale $x=0$ correspond donc exactement une fois au graphique.

Pour trouver les préimages de $1$, résoudre une équation pour chaque pièce. La première donne $x+2=1$, ou $x=-1$, qui se trouve dans $[-2,0)$. La seconde donne $1-x=1$, ou $x=0$, qui se trouve dans $[0,2]$. L’ensemble de préimages est donc $\{-1,0\}$.

::grafico{curve="t,t+2,-2,0;t,1-t,0,2" legenda="y=x+2;y=1-x" xmin=-3 xmax=3 ymin=-2 ymax=3 punti="-2,0;0,2,vuoto;0,1;2,-1;-1,1" segmenti="-2,1,2,1" titolo="À l’entrée $0$, la pièce qui comprend le paramètre fournit la valeur."}

:::

:::esempio{titolo="Une courbe, son domaine de définition et une droite verticale"}
La relation $x^2+y^2=4$ donne les coordonnées verticales correspondant à l’équation à chaque entrée. En $x=1$, nous obtenons $y^2=3$, donc la droite $x=1$ répond à la courbe en deux points. Le segment en tirets souligne que les entrées sont d’accord et que les sorties diffèrent. Si nous conservons seulement le demi-plan $y\geq0$, la même entrée conserve juste la valeur $\sqrt3$. À l’entrée $2$, cependant, les deux candidats coïncident avec $y=0$, de sorte que le point de limite appartient également au demi-cercle supérieur. A droite de $2$, une droite verticale ne correspond même pas au cercle, car l’équation nécessiterait un carré négatif. Cette lecture donne le bon point d’arrivée du domaine de la fonction.

::grafico{curve="2*cos(t),2*sin(t),0,6.28318530718" legenda="x^2+y^2=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 segmenti="1,-1.732051,1,1.732051" punti="1,1.732051,pieno,A;1,-1.732051,pieno,B;2,0" titolo="La droite $x=1$ contient les deux sorties du cercle à cette entrée."}

:::

:::osservazione{titolo="Restreindre le domaine revient à ne garder qu’une partie de la courbe"}
$f$ sur $A$, la restriction de $f$ à un sous-ensemble $S\subseteq A$ utilise la même règle à chaque point de $S$ et ne permet que les entrées dans $S$. Par exemple, $x\mapsto x^2$ sur $[0,2]$ a la même sortie que le graphique complet où que les deux soient définis. La sortie $9$ est atteinte sur le graphique complet et absente de la restriction. La sortie $1$ reste dans l’image, bien qu’elle perde une de ses deux préimages. Ainsi, restreindre le domaine peut changer l’image et le nombre de solutions à une équation $f(x)=c$.
:::

## Domaine de définition d’une expression dans les réels

:::teorema{#dominio titolo="Conditions de définition d’une formule"}
Pour trouver le plus grand domaine réel d’une formule, chaque opération de la formule doit être définie. Un dénominateur doit être non nul, le radicande d’une racine d’indice pair doit être positif ou nul et l’argument d’un logarithme doit être strictement positif. Lorsque plusieurs conditions s’appliquent, le domaine est l’**intersection** de leurs ensembles de solutions.

Un domaine spécifié dans la question peut être plus petit. Par exemple, $s\mapsto 3s+2$ peut être évalué à chaque $s$, mais si $s$ compte le nombre de jours depuis le début d’un essai, les valeurs autorisées peuvent être seulement les nombres entiers de $0$ à $7$.
:::

:::esempio{titolo="Une racine carrée dans le numérateur"}
Pour $f(x)=\dfrac{\sqrt{x-1}}{x-3}$, le radicande doit être non négatif et le dénominateur non nul. Les deux exigences doivent être maintenues en même temps.
$$
\begin{cases}
x-1\geq 0\\
x-3\neq 0
\end{cases}
\qquad\Longrightarrow\qquad
D_f=[1,3)\cup(3,+\infty).
$$
À $x=1$ le numérateur est zéro et le dénominateur est $-2$, donc $1$ appartient au domaine. Le point $3$ se situe dans l’intervalle autorisé par la racine carrée, mais il est exclu parce qu’il fait le dénominateur zéro.
:::

:::esempio{titolo="Une racine carrée dans le dénominateur"}
Pour $g(x)=\dfrac{1}{\sqrt{5-x}}$, la racine carrée doit exister et avoir une valeur non nulle. La racine carrée d’un nombre non négatif est zéro seulement lorsque le nombre est zéro, de sorte que les deux conditions sont équivalentes à $5-x>0$. Ainsi, $D_g=(-\infty,5)$.

Pour $h(x)=\sqrt{\dfrac{x-2}{x+1}}$, le quotient entier est sous la racine carrée. Elle est définie pour $x\neq-1$ et non négative lorsque $x-2$ et $x+1$ ont le même signe ou que le numérateur est zéro. Par conséquent, $D_h=(-\infty,-1)\cup[2,+\infty)$.
:::

:::attenzione{titolo="Simplifier peut cacher un point exclu"}
Pour $x\neq 2$, $\dfrac{x^2-4}{x-2}=x+2$. Dans la formule originale, $2$ fait le dénominateur zéro, donc il reste exclu après simplification. La formule $x+2$ donne les valeurs aux points du domaine et peut être utilisée pour dessiner le graphique. Le point $(2,4)$ doit être laissé ouvert.

::grafico{f="x+2" xmin=-4 xmax=5 ymin=-3 ymax=8 punti="2,4,vuoto" titolo="Le point $(2,4)$ est exclu du graphique du quotient."}

:::

:::esempio{titolo="Les racines carrées dans la même somme"}
Soit $f(x)=\sqrt{x+2}+\sqrt{4-x}$. Les deux racines carrées doivent exister, donc $x+2\geq0$ et $4-x\geq0$. La première condition donne $x\geq-2$ et la seconde donne $x\leq4$. Le domaine est l’intervalle fermé $[-2,4]$. Au point final gauche, la première racine carrée est zéro et la seconde est $\sqrt6$. L’inverse se produit au bon point d’arrivée, de sorte que les deux extrémités ont la même sortie. Une racine carrée dans le dénominateur imposerait une condition stricte au point de départ correspondant. Par exemple, pour $\dfrac{\sqrt{x+2}}{\sqrt{4-x}}$, le point $4$ serait exclu, tandis que $-2$ resterait dans le domaine.
:::

:::esempio{titolo="Racine carrée d’une fraction et vérification des bornes"}
Pour $h(x)=\sqrt{\dfrac{x-2}{x+1}}$, les intervalles sont limités par $-1$ et $2$. Dans la pièce du milieu, par exemple à $x=0$, le quotient est $-2$, donc aucun point dans cette pièce n’est permis. À gauche, à $x=-2$, le quotient est $4$, tandis qu’à droite, à $x=3$, il est $\dfrac14$. Chaque facteur conserve son signe dans chaque intervalle, de sorte que les deux résultats positifs identifient les deux branches. La limite $2$ est incluse parce que le quotient est zéro. La limite $-1$ est exclue parce que le dénominateur est zéro.

::grafico{f="sqrt((x-2)/(x+1))" legenda="y=\sqrt{\dfrac{x-2}{x+1}}" xmin=-5 xmax=5 ymin=-1 ymax=5 punti="-2,2;2,0;3,0.5" asintoti="x=-1" titolo="La racine carrée a des points dans les deux intervalles de domaine et comprend l’entrée $2$."}

:::

## Zéros, intersections avec les axes et signe

:::definizione{#zeri titolo="Intersections avec les axes"}
Un **zéro** de $f$ est un nombre $x$ dans le domaine tel que $f(x)=0$. Le graphique correspond à l’axe $x$ au point $(x,0)$ correspondant. Si $0\in D_f$, son intercepte $y$ est $(0,f(0))$. Pour étudier le **signe**, trouvez les entrées auxquelles $f(x)>0$, $f(x)=0$ ou $f(x)<0$. Sur le graphique, ces points correspondent respectivement aux points ci-dessus, sur ou au-dessous de l’axe horizontal.
:::

:::esempio{titolo="Signe d’une fonction rationnelle"}
Considérer $f(x)=\dfrac{x-2}{x+1}$. Le dénominateur est zéro à $-1$, donc $D_f=\mathbb R\setminus\{-1\}$. Le numérateur est zéro à $2$, qui appartient au domaine. Ainsi, $2$ est un zéro. Substituer $x=0$ donne $f(0)=-2$, donc les interceptes sont $(2,0)$ et $(0,-2)$.

| Intervalle | $x-2$ | $x+1$ | $f(x)$ |
|---|---|---|---|
| $(-\infty,-1)$ | $-$ | $-$ | $+$ |
| $(-1,2)$ | $-$ | $+$ | $-$ |
| $(2,+\infty)$ | $+$ | $+$ | $+$ |

Le quotient est positif lorsque le numérateur et le dénominateur ont le même signe. Pour $f(x)\geq 0$, inclure également $2$, où le quotient est zéro. Le numéro $-1$ reste exclu. La solution est $(-\infty,-1)\cup[2,+\infty)$.

::grafico{f="(x-2)/(x+1)" xmin=-6 xmax=6 ymin=-6 ymax=6 punti="2,0;0,-2" asintoti="x=-1" titolo="Le quotient est négatif entre la valeur interdite et la racine."}

:::

:::osservazione{titolo="La courbe peut toucher l’axe sans le traverser"}
Pour $f(x)=(x-2)^2$, la seule solution de $f(x)=0$ est $2$. Le carré est positif pour chaque $x\neq 2$, donc le graphique atteint l’axe horizontal à $(2,0)$ et reste au-dessus des deux côtés de ce point. Passer par un zéro ne change le signe que si les valeurs de chaque côté ont des signes opposés.
:::

:::esempio{titolo="Un zéro où le signe reste le même"}
Pour $h(x)=(x-1)^2(x+2)$, le facteur carré s’annule uniquement à $1$ et est positif à toutes les autres entrées. Le facteur linéaire s’annule à $-2$ et change de signe. Il s’ensuit que $h$ est négatif sur $(-\infty,-2)$ et positif sur $(-2,1)\cup(1,+\infty)$. Les entrées $-2$ et $1$ sont deux zéros, mais elles ont des effets différents. Près de $-2$ le graphique traverse l’axe, tandis que près de $1$ il reste au-dessus et touche l’axe à $(1,0)$. Dans la condition $h(x)\geq0$, les morceaux positifs se rejoignent par $1$, et $-2$ est également inclus.

::grafico{f="(x-1)^2*(x+2)" xmin=-3 xmax=3 ymin=-7 ymax=7 punti="-2,0,pieno,A;1,0,pieno,B" titolo="Le graphique traverse l’axe à $A$ et le touche à $B$."}

:::

## Symétries par rapport à un axe et à l’origine<span id="symmétrie-sur-laxe-et-lorigine"></span>

:::definizione{#simmetrie titolo="Fonctions paires et impaires"}
Un ensemble $D$ est symétrique à propos de $0$ s’il contient $-x$ chaque fois qu’il contient $x$. Sur un domaine symétrique, une fonction est **paire** si $f(-x)=f(x)$ pour tout $x\in D$. Le point $(-x,f(x))$ est le reflet de $(x,f(x))$ dans l’axe $y$.

Une fonction est **impaire** si $f(-x)=-f(x)$ pour tout $x\in D$. Le point $(-x,-f(x))$ est le reflet de $(x,f(x))$ par l’origine. Si $0$ appartient au domaine d’une fonction impaire, alors $f(0)=-f(0)$, donc $f(0)=0$.
:::

:::esempio{titolo="Ajout d’un changement constant de la symétrie"}
Pour $f(x)=x^3-x$ sur $\mathbb R$,
$$
\begin{aligned}
f(-x)&=(-x)^3-(-x)\\[4pt]
&=-x^3+x\\[4pt]
&=-(x^3-x).
\end{aligned}
$$
La fonction est donc impaire. Pour $g(x)=x^3-x+2$, les valeurs sont $g(1)=2$, $g(-1)=2$, $g(2)=8$ et $g(-2)=-4$. La première paire exclut l’imparité et la seconde exclut la parité. Une paire de valeurs égales, comme la paire à $\pm 1$, est insuffisante pour prouver que la fonction est même partout.
:::

:::attenzione{titolo="La symétrie de la courbe exige aussi un ensemble de définition symétrique"}
Soit $f(x)=x^2$ avec $D=[0,2]$. Par exemple, $1\in D$ et $-1\notin D$, donc $D$ n’est pas symétrique à propos de $0$. La fonction donnée n’est pas égale, bien que la formule $x^2$ satisfasse $(-x)^2=x^2$ lorsqu’elle est prise en compte sur l’ensemble de $\mathbb R$.
:::

::::teorema{#prodotto-dispari titolo="Deux fonctions impaires et leur produit"}
Soient $f$ et $g$ impairs sur le même domaine symétrique $D$. Leur produit $h(x)=f(x)g(x)$ est une fonction paire sur $D$.

:::dimostrazione
Choisir $x\in D$. Ensuite, $-x$ se trouve également dans $D$, de sorte que les deux facteurs peuvent être évalués là. Par impair,
$$
\begin{aligned}
h(-x)&=f(-x)g(-x)\\[4pt]
&=(-f(x))(-g(x))\\[4pt]
&=f(x)g(x)=h(x).
\end{aligned}
$$
L’égalité est la condition de l’uniformité pour chaque $x\in D$. Par exemple, $f(x)=x^3$ et $g(x)=x$ sont impairs sur $\mathbb R$, alors que leur produit est $x^4$, ce qui donne la même sortie à des entrées opposées.
:::
::::

:::esempio{titolo="Comparaison de deux symétries du même point"}
Les graphiques de $f(x)=x^2$ et $g(x)=x^3$ contiennent tous deux $P(1,1)$. À l’entrée $-1$, la première fonction conserve la sortie et la seconde modifie son signe. Les points qui en résultent sont respectivement $A(-1,1)$ et $B(-1,-1)$. Les segments $AP$ et $BP$ donnent deux lectures géométriques. La première est horizontale, avec un point médian sur l’axe $y$, tandis que la seconde a l’origine comme point médian. Ceci montre une réflexion sur l’axe et une symétrie de points, respectivement.

::grafico{f="x^2;x^3" xmin=-2 xmax=2 ymin=-3 ymax=3 uguale=1 punti="1,1,pieno,P;-1,1,pieno,A;-1,-1,pieno,B" segmenti="-1,1,1,1;-1,-1,1,1" titolo="À partir de $P$, la parité donne $A$ et l’imparité donne $B$."}

:::

## Composer deux fonctions

:::definizione{#composizione titolo="La première sortie devient la deuxième entrée"}
Dans le **composition** $g\circ f$, évaluez d’abord $f(x)$ puis utilisez cette valeur comme argument de $g$. Donc
$$
(g\circ f)(x)=g(f(x)),
\qquad
D_{g\circ f}=\{x\in D_f\mid f(x)\in D_g\}.
$$
L’adhésion à $D_f$ garantit l’existence de la valeur intermédiaire. L’adhésion de $f(x)$ à $D_g$ garantit que la prochaine étape est possible. Changer l’ordre peut changer à la fois la formule et le domaine.
:::

:::esempio{titolo="Prendre la racine carrée avant ou après une translation"}
Soit $f(x)=x-1$ et $g(x)=\sqrt{x}$. Dans $g\circ f$, la valeur $x-1$ est sous la racine carrée, donc $x-1\geq 0$ et le résultat est $\sqrt{x-1}$ pour $x\in[1,+\infty)$. Dans $f\circ g$, évaluez d’abord $\sqrt{x}$, ce qui nécessite $x\geq 0$. Puis soustrayez $1$ pour obtenir $\sqrt{x}-1$ pour $x\in[0,+\infty)$.
:::

:::esempio{titolo="Composition à condition quadratique"}
Soit $f(x)=x^2-4$ et $g(t)=\sqrt{t}$. L’argument de $g$ est $f(x)$, donc $x^2-4\geq 0$. Puisque $x^2\geq 4$ est équivalent à $|x|\geq 2$, il s’ensuit que
$$
(g\circ f)(x)=\sqrt{x^2-4},
\qquad
D_{g\circ f}=(-\infty,-2]\cup[2,+\infty).
$$
Les deux paramètres $\pm 2$ sont autorisés. À chaque point final, la fonction interne renvoie $0$ et la fonction externe renvoie $\sqrt{0}=0$.
:::

:::attenzione{titolo="Élever le résultat au carré ne change pas le domaine de définition"}
Si $f(x)=\sqrt{x}$ et $g(t)=t^2$, alors $(g\circ f)(x)=(\sqrt{x})^2=x$ seulement pour $x\geq 0$. À $x=-1$, la valeur intermédiaire $f(-1)$ n’existe pas dans les nombres réels, de sorte que la composition n’est pas définie à cette entrée.
:::

:::esempio{titolo="Une entrée exclue dans la composition"}
Soit $f(x)=x^2-1$ et $g(t)=\dfrac1t$. La composition a la règle
$$
(g\circ f)(x)=\frac1{x^2-1}.
$$
L’entrée interdite de la fonction externe est $0$. Pour voir où cette restriction affecte la composition, trouvez où la fonction interne donne zéro. Les solutions de $x^2-1=0$ sont $-1$ et $1$, donc le domaine est $\mathbb R\setminus\{-1,1\}$. L’entrée $x=0$ est autorisée parce que $f(0)=-1$ et $g(-1)=-1$. Ceci distingue l’entrée interdite à $g$ des entrées interdites de la composition.

::grafico{f="x^2-1" xmin=-3 xmax=3 ymin=-2 ymax=6 punti="-1,0,pieno,A;1,0,pieno,B;0,-1" titolo="Les zéros de la fonction intérieure indiquent où la composition n’est pas définie."}

:::

## Retrouver l’antécédent grâce à la fonction réciproque

:::definizione{#iniettivita titolo="Fonctions injectives"}
Une fonction $f\colon A\to B$ est **injective** si des entrées distinctes ont des sorties distinctes. $f(x_1)=f(x_2)$ implique $x_1=x_2$ de manière équivalente. Sur le graphique, chaque droite horizontale $y=v$ sélectionne les préimages de $v$. L’injectivité est donc équivalente à la condition que chaque droite horizontale soit au plus une fois conforme au graphique.
:::

::::teorema{#inversa titolo="Une réciproque définie sur l’ensemble des images"}
Si $f$ est injective, pour chaque $y\in f(A)$, définissez $f^{-1}(y)$ comme le $x\in A$ unique tel que $f(x)=y$. Le domaine de la **inverse** est $f(A)$ et sa image est $A$. Les graphiques de $f$ et $f^{-1}$ sont obtenus l’un de l’autre en échangeant les coordonnées, une réflexion sur la droite $y=x$.

:::dimostrazione
Pour chaque $y$ de l’image, il y a un $x\in A$ avec $f(x)=y$ selon la définition de l’image. L’injectivité rend ce $x$ unique, donc l’assignation $y\mapsto x$ est une fonction. Si $(x,y)$ appartient au graphique de $f$, alors $x=f^{-1}(y)$ et $(y,x)$ appartiennent au graphique de l’inverse.
:::
::::

:::esempio{titolo="Inverse d’une fonction affine"}
Pour $f(x)=2x+3$ sur $\mathbb R$, fixez une sortie $y$ et résolvez pour l’entrée correspondante.
$$
y=2x+3\quad\Longleftrightarrow\quad
2x=y-3\quad\Longleftrightarrow\quad x=\frac{y-3}{2}.
$$
La division par $2$ est autorisée car elle est non nulle. Chaque $y\in\mathbb R$ donne exactement une entrée, donc $f^{-1}(y)=\dfrac{y-3}{2}$ sur $\mathbb R$. La vérification $(f\circ f^{-1})(y)=2\cdot\dfrac{y-3}{2}+3=y$ montre que le remplacement de l’entrée que nous avons trouvée retourne la sortie originale.
:::

:::esempio{titolo="Choisir le signe de la racine carrée"}
Pour $f(x)=x^2$ sur $\mathbb R$, les valeurs $-2$ et $2$ donnent la même sortie $4$. Sur le domaine restreint $[0,+\infty)$, l’équation $x^2=y$ est résolue avec $x\geq 0$, donnant $x=\sqrt y$. Sur $(-\infty,0]$, la prescription est $x\leq 0$, et l’inverse est $y\mapsto-\sqrt y$. Dans les deux cas, le domaine de l’inverse est $[0,+\infty)$ parce que les deux restrictions ont la même image.

::grafico{curve="t,t^2,0,3;t^2,t,0,3" f="x" legenda="y=x;y=x^2,\ x\geq0;y=\sqrt{x}" xmin=-1 xmax=7 ymin=-1 ymax=7 uguale=1 punti="2,4,pieno,P;4,2,pieno,Q" titolo="La réflexion sur $y=x$ prend $(2,4)$ à $(4,2)$."}

:::

## Translations et symétries d’une courbe

::::teorema{#traslazioni titolo="Changements horizontaux et verticaux"}
Pour $g(x)=f(x-h)+k$, chaque point $(u,f(u))$ du graphique de $f$ correspond à $(u+h,f(u)+k)$ du graphique de $g$. Le domaine se déplace horizontalement par $h$ et l’image se déplace verticalement par $k$.

:::dimostrazione
Pour que $g$ utilise la valeur $f(u)$, son argument intérieur doit être $u$. Le fait de résoudre $x-h=u$ donne $x=u+h$. À cette entrée, la sortie est $g(u+h)=f(u)+k$. Cela tient pour chaque $u$ dans le domaine original et identifie chaque point du nouveau graphique.
:::
::::

:::esempio{titolo="Déplacement du sommet et d’un autre point"}
Soit $f(x)=x^2$ et $g(x)=(x-2)^2+1$. Comme $g(x)=f(x-2)+1$, les coordonnées horizontales augmentent de $2$ et les coordonnées verticales augmentent de $1$. Le sommet $(0,0)$ devient $(2,1)$, et $(1,1)$ devient $(3,2)$. La substitution confirme que $g(3)=(3-2)^2+1=2$.

::grafico{f="x^2;(x-2)^2+1" xmin=-2 xmax=5 ymin=-1 ymax=8 punti="0,0,pieno,V;2,1,pieno,V';1,1,pieno,A;3,2,pieno,A'" titolo="Deux points correspondants subissent le même changement."}

:::

:::definizione{#riflessioni titolo="Symétries et changements d’échelle verticaux"}
Le remplacement de $f(x)$ par $-f(x)$ prend chaque point $(u,v)$ à $(u,-v)$, donnant une réflexion à travers l’axe $x$. Le remplacer par $f(-x)$ prend le point à $(-u,v)$ parce que $-(-u)=u$. La réflexion est alors à travers l’axe $y$. Pour $g(x)=a f(x)$, où $a>0$, les coordonnées horizontales restent les mêmes et les coordonnées verticales sont multipliées par $a$.
:::

:::esempio{titolo="Transformer une courbe sans connaître son expression explicite"}
Si le graphique de $f$ contient $P(3,-2)$, le point correspondant sur $g(x)=-2f(x+1)+4$ peut être trouvé. Pour récupérer l’entrée $3$, résolvez $x+1=3$, donc la nouvelle coordonnée horizontale est $2$. La coordonnée verticale est $-2(-2)+4=8$, donc le point est $(2,8)$. La transformation ne nécessite que les coordonnées de $P$.
:::

:::esempio{titolo="Échelle horizontale"}
Pour $g(x)=f(2x)$, l’entrée donnant la sortie $f(u)$ est trouvée à partir de $2x=u$, donc c’est $x=\dfrac{u}{2}$. Chaque point $(u,f(u))$ passe à $\left(\dfrac{u}{2},f(u)\right)$. Par exemple, si $f$ a le domaine $[-2,4]$, alors $g$ nécessite $-2\leq2x\leq4$, donc $D_g=[-1,2]$. L’image reste la même car chaque entrée $u$ de $f$ est atteinte à partir d’une entrée $x=\dfrac{u}{2}$ de $g$. En revanche, $2f(x)$ double les coordonnées verticales et maintient le domaine inchangé.
:::

## Ensemble des images, sens de variation et extremums

:::definizione{#immagine titolo="Produits et leur ordre"}
L’**ensemble image** de $f$ sur un ensemble $D$ est $f(D)=\{f(x)\mid x\in D\}$. Le minimum, lorsqu’il existe, est le plus petit nombre de l’image. Le maximum, lorsqu’il existe, est le plus grand. Une fonction est **augmentation stricte** sur un intervalle si $f(x_1)<f(x_2)$ pour chaque $x_1<x_2$ dans l’intervalle. Il est strictement décroissant si $f(x_1)>f(x_2)$.
:::

:::esempio{titolo="Ensemble des valeurs prises sur une portion de parabole"}
Considérer $f(x)=(x-1)^2$ pour $x\in[0,3)$. La valeur est le carré de la distance entre $x$ et $1$. De $0$ à $1$ cette distance diminue, donc $f$ est strictement décroissant sur $[0,1]$. De $1$ à $3$ la distance augmente, donc $f$ augmente strictement sur $[1,3)$. Le minimum est $0$ et est atteint à $x=1$.

Pour chaque $y\in[0,4)$, le nombre $1+\sqrt y$ appartient à $[1,3)$ et satisfait $f(1+\sqrt y)=y$. Pour toutes les entrées autorisées, la distance de $1$ est inférieure à $2$, donc l’image est $[0,4)$. La valeur $4$ est la limite la moins élevée de l’image, et il n’y a pas de maximum.

::grafico{curve="t,(t-1)^2,0,3" legenda="y=(x-1)^2,\ 0\leq x<3" xmin=-1 xmax=4 ymin=-1 ymax=5 punti="0,1;1,0;3,4,vuoto" titolo="Le sommet atteint la valeur $0$, alors que $4$ est exclu."}

:::

:::esempio{titolo="Un maximum sur un intervalle de temps"}
La hauteur d’un objet $H(t)=9-(t-2)^2$, en mètres, est observée pour $t\in[0,4]$, avec $t$ en secondes. Comme $0\leq(t-2)^2\leq 4$, il s’ensuit que $5\leq H(t)\leq 9$. À $t=2$, le carré est zéro et la hauteur est $9$. Aux points de vente $0$ et $4$, le carré est $4$ et la hauteur est $5$. Chaque hauteur $y$ entre $5$ et $9$ est atteinte en choisissant $t=2+\sqrt{9-y}\in[2,4]$. L’image est donc $[5,9]$.
:::

:::osservazione{titolo="La monotonicité peut garantir l’injectivité"}
Si $f$ augmente ou diminue strictement sur un intervalle, les sorties pour $x_1<x_2$ sont différentes. $f$ est donc injective sur cet intervalle. Pour $f(x)=(x-1)^2$, ceci se tient séparément à gauche et à droite de $1$. Les deux intervalles donnent des inverses différents car le premier renvoie $1-\sqrt y$ et le second renvoie $1+\sqrt y$.
:::

::::teorema{#monotonia-iniettiva titolo="De la monotonicité à l’invertibilité sur une branche"}
Une fonction qui augmente ou diminue strictement sur un intervalle est injective sur cet intervalle. La monotonicité stricte donne un domaine sur lequel l’équation $f(x)=y$ a au plus une solution.

:::dimostrazione
Soit les entrées $x_1$ et $x_2$ distinctes dans l’intervalle. En échangeant leurs noms si nécessaire, supposons $x_1<x_2$. Si $f$ augmente strictement, alors $f(x_1)<f(x_2)$. Si elle est décroissante stricte, alors $f(x_1)>f(x_2)$. Les sorties diffèrent dans les deux cas. Appliquer le critère d’un inverse sur l’image attribue donc chaque sortie atteinte à exactement une entrée sur la branche.
:::
::::

:::esempio{titolo="Monotonicité sans dérivées"}
Pour $f(x)=(x-2)^2$, comparez directement les sorties à $x_1$ et $x_2$, en supposant $x_1<x_2$. Nous avons
$$
\begin{aligned}
f(x_2)-f(x_1)
&=(x_2-2)^2-(x_1-2)^2\\[4pt]
&=(x_2-x_1)(x_1+x_2-4).
\end{aligned}
$$
Le premier facteur est positif. Si $x_2\leq2$, alors $x_1+x_2<4$, la différence est négative. Si $x_1\geq2$, alors $x_1+x_2>4$, il est donc positif. La parabole est en train de diminuer strictement jusqu’à $2$ et de s’accroître strictement à partir de $2$. La droite horizontale $y=1$ correspond au graphique $(1,1)$ et $(3,1)$. Chaque branche garde une intersection, donc l’inverse dépend de la branche sélectionnée.

::grafico{f="(x-2)^2;1" xmin=-1 xmax=5 ymin=-1 ymax=7 punti="1,1,pieno,A;2,0,pieno,V;3,1,pieno,B" titolo="La droite horizontale coupe chacune des branches de la parabole en un point"}

:::

:::esempio{titolo="Un ensemble discret de valeurs"}
Un billet coûte $4$ euros et chaque visite supplémentaire coûte $2$ euros. Si aucune visite supplémentaire n’est autorisée, le modèle est $C(n)=4+2n$ avec $n\in\{0,1,2,3\}$. Les sorties possibles sont $\{4,6,8,10\}$. Une charge de $7$ euros donnerait $n=\dfrac32$, qui est en dehors du domaine. Les sorties $4$ et $10$ sont les valeurs minimales et maximales, mais l’image ne contient pas toutes les valeurs entre elles. Le graphique comporte quatre points isolés, car le nombre de visites est entier.

::grafico{xmin=-1 xmax=4 ymin=-1 ymax=12 punti="0,4;1,6;2,8;3,10" segmenti="-1,7,4,7" titolo="La droite horizontale en hauteur $7$ passe entre deux points du graphique."}

:::
