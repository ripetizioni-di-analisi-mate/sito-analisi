---
titolo: "Plan cartésien et droites"
sommario: "Utiliser les coordonnées de points pour déterminer des équations de droites, calculer des points d’intersection et mesurer des distances par projection orthogonale."
---

## Distance entre deux points<span id="points-et-distance-entre-eux"></span>

:::definizione{#coordinate titolo="Coordonnées et déplacements"}
Le point $P(x,y)$ est situé par son **abscisse** $x$, lu le long de l’axe horizontal, et son **ordonnée** $y$, lu le long de l’axe vertical. Pour passer de $A(x_1,y_1)$ à $B(x_2,y_2)$, les déplacements sont $\Delta x=x_2-x_1$ et $\Delta y=y_2-y_1$. Si $\Delta x<0$, le mouvement est à gauche. Si $\Delta y<0$, il est vers le bas. Les déplacements peuvent être négatifs, alors que les longueurs des segments ne sont pas négatives.
:::

::::teorema{#distanza titolo="Distance entre deux points"}
Dans un plan cartésien avec des axes perpendiculaires et la même échelle sur les deux axes, la distance entre $A(x_1,y_1)$ et $B(x_2,y_2)$ est
$$
AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.
$$

:::dimostrazione
Introduire $C(x_2,y_1)$ de façon à ce que $AC$ soit horizontal et $CB$ vertical. Si les deux déplacements ne sont pas nuls, les longueurs des côtés de l’angle droit sont $|\Delta x|$ et $|\Delta y|$. Par le théorème Pythagore, $AB^2=|\Delta x|^2+|\Delta y|^2$, qui donne la formule. Si un déplacement est nul, la même expression donne la valeur absolue de l’autre. Si les deux points sont zéro, les deux points coïncident et la distance est zéro.
:::
::::

:::esempio{titolo="Une différence négative dans la formule de distance"}
Pour $A(-2,3)$ et $B(1,-1)$, les déplacements sont $1-(-2)=3$ et $-1-3=-4$. La première côté est longue pour les unités $3$ et la seconde est longue pour les unités $4$. Ainsi, $AB=\sqrt{3^2+(-4)^2}=5$.

::grafico{segmenti="-2,3,1,3;1,3,1,-1" linee="-2,3 1,-1" punti="-2,3,pieno,A;1,-1,pieno,B;1,3,pieno,C" etichette="-0.8,3.4,3;1.2,0.9,4" xmin=-4 xmax=4 ymin=-3 ymax=5 uguale=1 titolo="Les déplacements sont $3$ et $-4$, alors que les côtés de l’angle droit ont des longueurs $3$ et $4$."}

:::

:::esempio{titolo="Distance par rapport au centre en tant que condition sur les coordonnées"}
Déterminer les points $P(x,1)$ à la distance $5$ de $A(2,4)$. La deuxième coordonnée de $P$ est fixe, de sorte que le déplacement vertical de $A$ à $P$ est $1-4=-3$. Le théorème de Pythagore donne
$$
AP^2=(x-2)^2+9.
$$
Puisque $AP$ est une longueur, la condition $AP=5$ est équivalente à $AP^2=25$. Donc $(x-2)^2=16$. La différence $x-2$ peut être égale à $4$ ou $-4$, donnant $x=6$ ou $x=-2$. Les deux solutions se trouvent sur la même droite horizontale, quatre unités à droite et à gauche de la coordonnée horizontale de $A$.

Si la distance requise était $3$, le seul point serait $(2,1)$, directement sous $A$. Une distance inférieure à $3$ serait impossible, car un carré non négatif est toujours ajouté au carré du déplacement vertical. Géométriquement, la droite rencontre le cercle de rayon $5$ en deux points, alors qu’elle touche le cercle de rayon $3$ en un seul point.

::grafico{f="1" curve="2+5*cos(t),4+5*sin(t),0,6.28318530718" legenda="y=1;(x-2)^2+(y-4)^2=25" xmin=-4 xmax=8 ymin=-2 ymax=10 uguale=1 punti="2,4,pieno,A;-2,1,pieno,P_1;6,1,pieno,P_2" segmenti="2,4,-2,1;2,4,6,1" titolo="Les deux intersections sont à la distance $5$ de $A$."}

:::

## Milieux et symétries centrales

::::teorema{#medio titolo="La moitié du déplacement"}
La **Moyenne** $M$ de $AB$ a des coordonnées
$$
M\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right).
$$

:::dimostrazione
Le déplacement de $A$ vers $B$ le long du segment couvre la même fraction des déplacements horizontaux et verticaux. À $M$, la moitié de chaque déplacement a été couverte, de sorte que
$$
\begin{aligned}
x_M&=x_1+\frac{x_2-x_1}{2}=\frac{x_1+x_2}{2},\\[4pt]
y_M&=y_1+\frac{y_2-y_1}{2}=\frac{y_1+y_2}{2}.
\end{aligned}
$$
Les déplacements de $A$ à $M$ et de $M$ à $B$ sont alors égaux dans les deux coordonnées.
:::
::::

:::esempio{titolo="Retrouver l’une des extrémités d’un segment à partir de son milieu"}
Pour $A(-2,1)$ et $B(4,5)$, la moyenne des coordonnées donne $M(1,3)$. Supposons plutôt que $A(-2,1)$ et $M(1,3)$ soient connus. Le déplacement de $A$ à $M$ ajoute $3$ à la coordonnée horizontale et $2$ à la coordonnée verticale. La répétition du déplacement donne $B(4,5)$. Algébriquement, utilisez $x_B=2x_M-x_A$ et $y_B=2y_M-y_A$. Les points $A$ et $B$ sont des reflets les uns des autres à travers le centre $M$.
:::

:::esempio{titolo="Milieu d’un segment et centre d’un rectangle"}
Un rectangle avec des côtés parallèles aux axes a des sommets opposés $A(-2,-1)$ et $C(4,3)$. Les autres sommets sont $B(4,-1)$ et $D(-2,3)$ car chaque côté horizontal préserve la coordination verticale, et chaque côté vertical préserve la coordination horizontale. La diagonale $AC$ est médiane
$$
M\left(\frac{-2+4}{2},\frac{-1+3}{2}\right)=(1,1).
$$
Le point médian de $BD$ a les mêmes coordonnées car les moyennes utilisent les mêmes addendes dans un ordre différent. Ainsi, $M$ se trouve sur les deux diagonales et est leur point d’intersection.

Le centre détermine quelles paires de sommets sont opposées. Par exemple, le reflet de $A$ à $M$ répète le déplacement $(3,2)$ de $A$ à $M$ et conduit à $C$. Refléter la seule coordonnée horizontale sur $x=1$ conduirait plutôt à $B$, laissant la coordonnée verticale inchangée. Cela montre la différence entre la symétrie des points et la réflexion sur une droite.

::grafico{linee="-2,-1 4,-1 4,3 -2,3 -2,-1" segmenti="-2,-1,4,3;4,-1,-2,3" punti="-2,-1,pieno,A;4,-1,pieno,B;4,3,pieno,C;-2,3,pieno,D;1,1,pieno,M" xmin=-4 xmax=6 ymin=-3 ymax=5 uguale=1 titolo="Les diagonales partagent leur point médian $M$."}

:::

## Équations de droites

:::definizione{#equazione titolo="Équation cartésienne, coefficient directeur et ordonnée à l’origine"}
La **forme type** d’une droite est $ax+by+c=0$, avec au moins un $a$ et $b$ non nul. Un point se trouve sur la droite lorsque ses coordonnées satisfont à l’équation. Si $b\neq0$, la résolution pour $y$ donne la **forme d’intercepte de pente**
$$
y=mx+q,\qquad m=-\frac{a}{b},\qquad q=-\frac{c}{b}.
$$
Le coefficient $m$ est la *pente*. Pour un déplacement horizontal de $1$, la coordonnée verticale change de $m$. Le nombre $q$ est la coordonnée verticale du point dont la coordonnée horizontale est $0$. Si $b=0$, alors $a\neq 0$ et la droite est verticale avec l’équation $x=-\dfrac{c}{a}$.
:::

:::esempio{titolo="Lecture de la pente de l’équation"}
Pour la droite $2x+4y-8=0$, ceci donne
$$
4y=-2x+8\qquad\Longrightarrow\qquad y=-\frac{1}{2}x+2.
$$
La droite passe par $(0,2)$, et chaque augmentation de $2$ dans la coordonnée horizontale diminue la coordination verticale par $1$. Un autre point est $(2,1)$. L’ordonnée à l’origine $x$ est $(4,0)$ car le paramètre $y=0$ donne $2x-8=0$.

::grafico{f="-0.5*x+2" legenda="y=-\frac{1}{2}x+2" segmenti="0,2,2,2;2,2,2,1" punti="0,2;2,1;4,0" xmin=-2 xmax=6 ymin=-3 ymax=5 uguale=1 titolo="Déplacer les unités $2$ à droite prend la droite vers le bas par $1$."}

:::

:::osservazione{titolo="équations équivalentes"}
Multiplier l’équation entière par un nombre non nul préserve l’ensemble des solutions. Par exemple, $2x+4y-8=0$ et $x+2y-4=0$ décrivent la même droite. L’équation $4x-8=0$ décrit la droite verticale $x=2$. Chaque valeur de $y$ satisfait à l’équation lorsque $x=2$, de sorte que cette droite a infiniment de nombreuses coordonnées verticales pour la même coordonnée horizontale.
:::

:::esempio{titolo="Interceptés des axes et formulaire standard"}
La droite $3x+2y=6$ répond à l’axe horizontal en un point avec $y=0$. La substitution donne $x=2$, donc son intercepteur horizontal est $(2,0)$. Pour l’axe vertical, régler $x=0$ et obtenir $(0,3)$. La forme d’intercepte de pente
$$
y=-\frac32x+3
$$
confirme que l’ordonnée à l’origine est $3$. La pente est négative parce que se déplacer de $(0,3)$ à $(2,0)$ signifie faire deux unités à droite et trois unités à bas. Dans la direction opposée, nous allons trois unités en haut et deux à gauche, donc le quotient $\dfrac3{-2}$ reste le même.

Pour les droites verticales et horizontales, lisez les interceptes directement de l’équation. La droite verticale $x=2$ répond à l’axe $x$ à $(2,0)$ et reste parallèle à l’axe $y$. La droite horizontale $y=3$ répond à l’axe $y$ à $(0,3)$ et reste parallèle à l’axe $x$. Si la droite est elle-même un axe, son intersection avec cet axe est la droite entière.

::grafico{f="-1.5*x+3;3" curve="2,t,-2,5" legenda="3x+2y=6;y=3;x=2" punti="0,3,pieno,B;2,0,pieno,A" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 titolo="La droite oblique coupe les deux axes"}

:::

## Droite passant par deux points

::::teorema{#due-punti titolo="Trouver la pente des déplacements"}
Pour les points $A(x_1,y_1)$ et $B(x_2,y_2)$ distincts avec $x_1\neq x_2$, la droite qui les relie est donnée par
$$
m=\frac{y_2-y_1}{x_2-x_1},\qquad y-y_1=m(x-x_1).
$$
Si $x_1=x_2$, la droite est $x=x_1$.

:::dimostrazione
Si la droite est en pente-intercepte, les points satisfont $y_1=mx_1+q$ et $y_2=mx_2+q$. La soustraction des équations élimine $q$ et donne $y_2-y_1=m(x_2-x_1)$. La différence $x_2-x_1$ est non nulle, donc la division est autorisée. La deuxième formule suit en soustrayant $y_1=mx_1+q$ de $y=mx+q$. Si les coordonnées horizontales sont égales et que les coordonnées verticales diffèrent, la même coordonnée horizontale doit avoir deux coordonnées verticales différentes, de sorte que la droite est verticale.
:::
::::

:::esempio{titolo="Une pente qui simplifie"}
Pour $A(-1,4)$ et $B(2,-2)$,
$$
\begin{aligned}
m&=\frac{-2-4}{2-(-1)}=\frac{-6}{3}=-2,\\[4pt]
y-4&=-2(x+1),\\[4pt]
y&=-2x+2.
\end{aligned}
$$
À $x=-1$, la sortie est $4$, et à $x=2$, c’est $-2$, qui vérifie le résultat. L’ordre des deux points peut être inversé dans le rapport, à condition qu’il soit inversé dans les deux différences. Le numérateur et le dénominateur changent de signe, de sorte que le rapport reste le même.
:::

:::esempio{titolo="Trois points alignés"}
Les deux premiers points $A(-2,1)$ et $B(2,3)$ ont des coordonnées horizontales distinctes, de sorte qu’ils déterminent la droite de pente $\dfrac{3-1}{2-(-2)}=\dfrac12$. La forme de pente pointée par $A$ est
$$
y-1=\frac12(x+2).
$$
Pour décider si $C(6,5)$ est collinéaire avec $A$ et $B$, définissez $x=6$. Cela donne $y-1=4$ et donc $y=5$, qui est en accord avec la coordonnée verticale de $C$. Le point $(6,4)$, en revanche, a la même coordination horizontale que $C$, mais se trouve à une unité au-dessous de la droite.

Le même essai peut être exprimé en cas de déplacement. De $A$ à $B$ le changement est $(4,2)$, et de $B$ à $C$ il est encore $(4,2)$. Ainsi, les trois points sont collinéaires, et $B$ est le point médian de $AC$. Si les deux premiers points partageaient une coordination horizontale, la condition serait plutôt que le troisième ait la même coordination horizontale aussi. La droite est verticale dans ce cas, et le rapport de déplacement n’est pas défini.

::grafico{f="0.5*x+2" legenda="y=\dfrac12x+2" xmin=-4 xmax=8 ymin=-1 ymax=7 punti="-2,1,pieno,A;2,3,pieno,B;6,5,pieno,C;6,4,vuoto" titolo="Le point $C(6,5)$ se trouve sur la droite, et $(6,4)$ se trouve en dessous."}

:::

## Droites parallèles distinctes ou confondues

:::teorema{#parallele titolo="Droites de même direction"}
Deux droites non verticales ont la même direction si leurs pentes sont égales. Si leurs ordonnées à l’origine diffèrent, elles sont **droites parallèles distinctes**. Si leurs ordonnées à l’origine sont égales, elles coïncident. En effet, la soustraction de leurs coordonnées verticales à la même valeur de $x$ donne la constante $q_2-q_1$. Deux droites verticales distinctes sont parallèles parce que leurs coordonnées horizontales sont fixes et différentes.
:::

:::esempio{titolo="Équation cartésienne d’une droite parallèle"}
Pour construire la droite parallèle à $2x-y+3=0$ à $P(2,-1)$, gardez la partie $2x-y$, qui détermine la direction. Recherchez une droite de la forme $2x-y+c=0$. Exiger qu’il contienne $P$ donne $2\cdot2-(-1)+c=0$, donc $c=-5$ et la droite est $2x-y-5=0$. Les deux droites ont la pente $2$. Leurs ordonnées à l’origine sont respectivement $3$ et $-5$, donc elles sont distinctes.
:::

:::osservazione{titolo="Comparer les directions sans isoler y"}
Pour les droites $a_1x+b_1y+c_1=0$ et $a_2x+b_2y+c_2=0$, la même direction est équivalente à $a_1b_2-a_2b_1=0$. Si les deux coefficients de $y$ ne sont pas nuls, l’égalité suit en comparant $-\dfrac{a_1}{b_1}$ et $-\dfrac{a_2}{b_2}$. Si une droite est verticale, le même critère exige que l’autre soit verticale aussi. Pour voir si elles coïncident, prenez un point sur une droite et vérifiez si elle se trouve sur l’autre.
:::

:::esempio{titolo="Écart vertical et distance entre les droites"}
Les droites $r:y=2x+1$ et $s:y=2x+6$ ont la même pente et des ordonnées à l’origine différentes. À une coordonnée horizontale fixe, la différence de sortie est toujours $(2x+6)-(2x+1)=5$. Par exemple, les $(0,1)$ et $(0,6)$ sont cinq unités séparées le long de l’axe vertical. Le segment qui les rejoint mesure donc la séparation à la même coordination horizontale.

La distance entre les droites est cependant la longueur d’un segment perpendiculaire aux deux. Pour le trouver, prenez $(0,1)$ sur $r$ et utilisez $2x-y+6=0$ comme équation de $s$. Cela donne
$$
d=\frac{|2\cdot0-1+6|}{\sqrt{2^2+(-1)^2}}
=\frac5{\sqrt5}=\sqrt5 .
$$
C’est moins que $5$ parce que le segment vertical ne correspond pas aux deux droites inclinées à angle droit. La séparation verticale et la distance perpendiculaire sont d’accord lorsque les droites sont horizontales.

::grafico{f="2*x+1;2*x+6" xmin=-4 xmax=3 ymin=-3 ymax=8 uguale=1 punti="0,1,pieno,P;0,6,pieno,Q;-2,2,pieno,H" segmenti="0,1,0,6;0,1,-2,2" titolo="Le segment $PQ$ est vertical, tandis que $PH$ est perpendiculaire aux droites."}

:::

## Droites perpendiculaires

::::teorema{#perpendicolari titolo="Directions qui se rencontrent à angle droit"}
Deux droites non verticales sont **perpendiculaire** si et seulement si $m_1m_2=-1$. Une droite verticale est perpendiculaire à une droite horizontale. Un critère qui comprend ces cas est le suivant :
$$
a_1a_2+b_1b_2=0.
$$

:::dimostrazione
Pour une droite de pente $m$, un déplacement le long de celle-ci a des composants $(1,m)$. Une rotation à angle droit l’envoie à $(-m,1)$. Si $m\neq0$, cette nouvelle direction a la pente $\dfrac{1}{-m}=-\dfrac{1}{m}$. Si $m=0$, la composante horizontale du nouveau déplacement est zéro, de sorte que sa direction est verticale. Pour une droite sous forme standard, le déplacement $(b,-a)$ conserve la valeur de $ax+by$ parce que $ab+b(-a)=0$. Le produit scalaire des déplacements des deux droites est $b_1b_2+(-a_1)(-a_2)=a_1a_2+b_1b_2$. Il est nul exactement lorsque les directions se rencontrent à un angle droit.
:::
::::

:::esempio{titolo="Une perpendiculaire à une droite oblique"}
La droite $y=2x+1$ a une pente $2$, de sorte qu’une droite perpendiculaire a une pente $-\dfrac{1}{2}$. La perpendiculaire à $P(2,3)$ satisfait $y-3=-\dfrac{1}{2}(x-2)$. L’expansion donne $y=-\dfrac{1}{2}x+4$. Les pentes se multiplient à $-1$, et la sortie à $x=2$ est $3$, de sorte que les deux conditions requises sont satisfaites.
:::

:::esempio{#asse-segmento titolo="Bisecteur perpendiculaire d’un segment incliné"}
Le **bisectoriel perpendiculaire** d’un segment est la droite perpendiculaire à lui par son point médian. Soit $A(-1,1)$ et $B(3,3)$. Le point médian est $M(1,2)$, et le segment est incliné $\dfrac{3-1}{3-(-1)}=\dfrac12$. Le bisecteur perpendiculaire a la pente $-2$, donc son équation est
$$
y-2=-2(x-1)\qquad\Longleftrightarrow\qquad y=-2x+4.
$$
Le point $P(2,0)$ appartient au bisecteur perpendiculaire. La formule de distance donne $PA=\sqrt{3^2+(-1)^2}=\sqrt{10}$ et $PB=\sqrt{(-1)^2+(-3)^2}=\sqrt{10}$. Le point médian $M$ est également équidistant de $A$ et $B$. Pour tout point du bisecteur perpendiculaire autre que $M$, l’égalité s’applique aux deux triangles de droite construits comme $PMA$ et $PMB$, avec des longueurs égales $MA$ et $MB$ et un côté partagée $PM$.
:::

:::esempio{titolo="Déterminer la hauteur d’un triangle relative à un côté donné"}
Soit $A(0,0)$, $B(4,2)$ et $C(2,4)$ soient les sommets d’un triangle. Le côté $AB$ se trouve sur la droite $y=\dfrac12x$. La hauteur jusqu’à $AB$ commence à $C$ et a la pente $-2$, de sorte que son équation est $y-4=-2(x-2)$ ou $y=-2x+8$. Son pied $H$ se trouve sur les deux droites, donnant
$$
\begin{aligned}
\frac12x&=-2x+8,\\[4pt]
\frac52x&=8,\\[4pt]
x_H&=\frac{16}{5},\qquad y_H=\frac85.
\end{aligned}
$$
La coordonnée horizontale du pied est entre ceux de $A$ et $B$, donc ici le pied se trouve sur le côté réel. La longueur de base est $AB=2\sqrt5$. La distance entre $C$ et $x-2y=0$ est $\dfrac{|2-8|}{\sqrt5}=\dfrac6{\sqrt5}$. Par conséquent, l’aire est $\dfrac12\cdot2\sqrt5\cdot\dfrac6{\sqrt5}=6$. La même formule de zone utilise la distance par rapport à la droite contenant le côté même si le pied tombe sur son extension.

::grafico{f="0.5*x" legenda="y=\dfrac12x" linee="0,0 4,2 2,4 0,0" segmenti="2,4,3.2,1.6" punti="0,0,pieno,A;4,2,pieno,B;2,4,pieno,C;3.2,1.6,pieno,H" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 titolo="La hauteur de $C$ rencontre $AB$ à son pied $H$."}

:::

## Intersections comme solutions d’un système

:::teorema{#intersezioni titolo="Points communs à deux droites"}
Un point appartient aux deux droites lorsque ses coordonnées satisfont aux deux équations. Le système a une solution si les droites ont des directions différentes. Il n’a pas de solution lorsqu’ils sont distincts et parallèles. Il a infiniment de solutions quand elles coïncident parce que chaque point appartenant à une droite appartient aussi à l’autre.
:::

:::esempio{titolo="Trouver l’intersection à partir des équations réduites"}
Pour $y=2x+1$ et $y=-x+4$, les expressions de la coordonnée verticale sont d’accord à l’intersection. Ainsi
$$
\begin{aligned}
2x+1&=-x+4\\[4pt]
3x&=3\\[4pt]
x&=1,\qquad y=2\cdot1+1=3 .
\end{aligned}
$$
Le point est $P(1,3)$. Il satisfait également l’autre équation parce que $-1+4=3$.

::grafico{f="2*x+1;-x+4" xmin=-2 xmax=4 ymin=-3 ymax=8 punti="1,3,pieno,P" titolo="À $x=1$, les deux droites ont la même sortie, $3$."}

:::

:::esempio{titolo="Reconnaître un système incompatible"}
Pour $2x-y=1$ et $4x-2y=3$, le côté gauche de la première équation est deux fois plus bas que le côté gauche de la seconde. Un point satisfaisant à la première équation donnerait donc $4x-2y=2$ et ne pourrait donner $3$. Les droites sont distinctes et parallèles. Si la droite de la deuxième équation était $2$, les équations seraient équivalentes et les droites coïncidaient.
:::

:::esempio{titolo="Utiliser une intersection pour comparer deux tarifs"}
Deux tarifs donnent des coûts en euros $C_1(n)=3n+2$ et $C_2(n)=2n+6$ pour un nombre entier non négatif $n$ de visites. D’abord, comparez les droites étendant les deux graphiques en définissant $3n+2=2n+6$. Cela donne $n=4$ et un coût commun de $14$ euros. Puisque $4$ est autorisé, les coûts sont d’accord à l’intersection.

Pour déterminer le tarif le plus bas, il faut tenir compte de la différence $C_1(n)-C_2(n)=n-4$. Pour $0\leq n<4$, le premier coûte moins, tandis que pour $n>4$, le second coûte moins. Sur le graphique, la première droite commence plus bas parce que sa charge fixe est $2$, par rapport à $6$ pour la seconde. Sa plus grande pente la prend au-dessus de l’autre droite après l’intersection. Si l’équation avait donné un résultat non entier, les droites se croiseraient encore, mais aucun nombre réel de visites ne donnerait la même charge.

::grafico{f="3*x+2;2*x+6" legenda="C_1(n)=3n+2;C_2(n)=2n+6" nomi="n,C" xmin=-1 xmax=8 ymin=-2 ymax=28 punti="0,2;0,6;4,14,pieno,P" segmenti="4,0,4,14;0,14,4,14" titolo="Pour quatre visites, les deux tarifs font la même charge."}

:::

## Distance d’un point à une droite

::::teorema{#punto-retta titolo="Le segment perpendiculaire"}
La distance entre $P(x_0,y_0)$ et la droite $ax+by+c=0$, avec $(a,b)\neq(0,0)$, est la longueur du segment entre $P$ et **pied de la perpendiculaire** $H$. Il est donné par
$$
d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$

:::dimostrazione
Le déplacement $(a,b)$ est perpendiculaire à la droite parce que son produit scalaire avec une direction $(b,-a)$ est zéro. Donc $H=(x_0-ta,y_0-tb)$ pour un certain nombre de $t$. Parce que $H$ est sur la droite,
$$
\begin{aligned}
a(x_0-ta)+b(y_0-tb)+c&=0\\[4pt]
t&=\frac{ax_0+by_0+c}{a^2+b^2}.
\end{aligned}
$$
La longueur de $PH$ est $|t|\sqrt{a^2+b^2}$, ce qui donne la formule. Si $P$ se trouve sur la droite, alors $H=P$ et la distance est zéro. Sinon, pour tout point $Q$ sur la droite autre que $H$, $PHQ$ est un triangle droit et $PQ^2=PH^2+HQ^2$, donc $PQ>PH$.
:::
::::

:::esempio{titolo="Distance à l’origine et pied de la perpendiculaire"}
Prendre $P(0,0)$ et la droite $3x+4y-10=0$. Le numérateur est $|-10|=10$ et le dénominateur est $\sqrt{9+16}=5$, donc la distance est $2$. Pour trouver $H$, utilisez $t=-\dfrac{10}{25}=-\dfrac{2}{5}$. Cela donne $H\left(\dfrac{6}{5},\dfrac{8}{5}\right)$. Le point se trouve sur la droite parce que $3\cdot\dfrac{6}{5}+4\cdot\dfrac{8}{5}=10$. Le segment $PH$ a une direction $(3,4)$, perpendiculaire à la direction $(4,-3)$ de la droite.

::grafico{f="(10-3*x)/4" legenda="3x+4y-10=0" segmenti="0,0,1.2,1.6" punti="0,0,pieno,P;1.2,1.6,pieno,H" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 titolo="Le segment le plus court entre $P$ et la droite a la longueur $2$."}

:::

:::osservazione{titolo="La distance dépend à la fois de la droite et du point"}
Si $a$, $b$ et $c$ sont multipliés par $\lambda\neq0$, le numérateur et le dénominateur de la formule sont multipliés par $|\lambda|$. La distance reste donc la même. Cela permet d’utiliser toute équation équivalente et aidera à déterminer si une droite est tangente à un cercle en comparant sa distance du centre avec le rayon.
:::

:::esempio{#distanza-parallele titolo="Distance entre deux droites parallèles"}
Pour les droites $3x+4y=8$ et $3x+4y=18$, la formule de distance point à droite peut être appliquée à la deuxième droite en utilisant n’importe quel point $P(x_0,y_0)$ sur la première. Comme $3x_0+4y_0=8$, le numérateur peut être calculé sans trouver les deux coordonnées.
$$
d=\frac{|3x_0+4y_0-18|}{\sqrt{3^2+4^2}}
=\frac{|8-18|}{5}=2.
$$
La distance est la même pour chaque point de la première droite, car $3x_0+4y_0$ est constant sur cette droite. Si les coefficients de $x$ et de $y$ sont proportionnels dans les deux équations, réécrire d’abord les équations avec la même paire de coefficients.
:::

:::esempio{titolo="Points à la même distance des axes"}
La distance entre $P(x,y)$ et l’axe vertical $x=0$ est de $|x|$, et la distance entre l’axe horizontal $y=0$ est de $|y|$. Pour décrire les points équidistants, résolvez $|x|=|y|$. Les deux membres sont non négatifs, donc le passage au carré donne une équation équivalente.
$$
\begin{aligned}
x^2&=y^2,\\[4pt]
(x-y)(x+y)&=0.
\end{aligned}
$$
Au moins un facteur doit être zéro, donnant les droites $y=x$ et $y=-x$. Par exemple, $P(-2,2)$ est deux unités de chaque axe et se trouve sur la deuxième droite. Le point $Q(2,2)$ a les mêmes distances et se trouve sur le premier. En regardant seulement $x=y$ omettreait tous les points avec des coordonnées opposées non nulles. Les deux droites partagent l’origine, qui se trouve à la distance zéro des deux axes.

::grafico{f="x;-x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="-2,2,pieno,P;2,2,pieno,Q" segmenti="-2,0,-2,2;-2,2,0,2" titolo="Les deux bisecteurs d’angle sont constitués de points équidistants des axes."}

:::

:::esempio{titolo="Déterminer les deux parallèles situées à une distance donnée"}
Déterminer chaque droite parallèle à $3x+4y=0$ qui est à la distance $2$ de lui. Toute droite parallèle peut être écrite $3x+4y=c$, car les deux coefficients variables fixent sa direction et $c$ change sa position. L’origine se trouve sur la droite d’origine. Substituer dans la formule de distance donne
$$
\frac{|c|}{\sqrt{3^2+4^2}}=2
\qquad\Longleftrightarrow\qquad |c|=10.
$$
Les deux solutions sont $c=10$ et $c=-10$. Leurs signes opposés donnent deux droites sur les côtés opposés de l’original. Pour apprécier la différence entre ces conditions, regardez où les droites parallèles correspondent à l’axe $y$. Les ordonnées à l’origine sont de $\dfrac52$ et $-\dfrac52$, dépassant la norme $2$. Cela est compatible avec la distance requise car ces deux segments courent le long de l’axe vertical, tandis que la distance est mesurée dans la direction perpendiculaire aux droites.

::grafico{f="-0.75*x;2.5-0.75*x;-2.5-0.75*x" legenda="3x+4y=0;3x+4y=10;3x+4y=-10" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="0,0,pieno,O;1.2,1.6,pieno,H_1;-1.2,-1.6,pieno,H_2" segmenti="-1.2,-1.6,1.2,1.6" titolo="Les droites parallèles se trouvent sur les côtés opposés, chacune à la distance $2$ de la droite médiane."}

:::
