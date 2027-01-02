---
titolo: "L’ellipse"
sommario: "Établir l’équation d’une ellipse à partir de la somme des distances aux foyers. Étudier son excentricité, ses images par translation, ses intersections et ses tangentes."
---

## Somme des distances aux foyers<span id="somme-des-distances-jusquaux-foyers"></span>

:::definizione{#definizione titolo="Le lieu géométrique"}
Fixez deux points $F_1$ et $F_2$, appelés **les domaines**, et soit $2c$ être la distance entre eux. Une ellipse est le lieu des points $P$ pour lesquels
$$
PF_1+PF_2=2a,\qquad a>c\geq0 .
$$
La constante $2a$ dépasse $2c$ car, par l’inégalité de triangle, la somme des distances est au moins $F_1F_2$. Quand $a=c>0$, le lieu géométrique est juste le segment entre les foyers. Si $c=0$ et $a>0$, les foyers coïncident et l’égalité devient $2PF_1=2a$. Cela donne un cercle de rayon $a$.
:::

:::esempio{titolo="Différents points avec la même somme"}
Soit $F_1(-4,0)$, $F_2(4,0)$ et $2a=10$. Pour $P(0,3)$, les distances sont toutes les deux $\sqrt{4^2+3^2}=5$. Pour $Q(5,0)$, ils sont $9$ et $1$. Les deux points sont donc situés sur la même ellipse même si seul $P$ est équidistant des foyers. Le long de la courbe, les distances individuelles peuvent changer alors que leur somme reste $10$.

::grafico{curve="5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="-4,0,pieno,F_1;4,0,pieno,F_2;0,3,pieno,P;5,0,pieno,Q" segmenti="0,3,-4,0;0,3,4,0" legenda="\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="Pour $P$, nous avons $PF_1+PF_2=5+5$, tandis que pour $Q$, nous avons $QF_1+QF_2=9+1$."}

:::

:::teorema{#distanze-focali titolo="À quelle distance d’un foyer un point peut-il se trouver ?"}
Soient $d_1$ et $d_2$ soient les distances d’un point sur l’ellipse vers les foyers. L’application de l’inégalité triangle dans les deux directions donne $|d_1-d_2|\leq 2c$. La somme $d_1+d_2=2a$ est également connue. Ajout des deux relations pour obtenir $2d_1$ donne
$$
-2c\leq d_1-d_2\leq 2c
\quad\Longrightarrow\quad a-c\leq d_1\leq a+c .
$$
La même image est valable pour $d_2$. Pour un foyer fixé, la plus petite valeur est atteinte au sommet situé du même côté du centre que ce foyer. La plus grande valeur est atteinte au sommet opposé, le centre se trouvant entre le foyer et ce sommet.
:::

:::esempio{titolo="Une somme correcte peut encore donner des distances impossibles"}
Pour les distances $a=6$ et $c=4$, les distances $11$ et $1$ ont la somme requise $12$. Cependant, chaque distance doit être comprise entre $a-c=2$ et $a+c=10$. En effet, si un point était à $1$ unité d’un foyer, sa distance à l’autre serait au plus égale à $1+8=9$. La paire $9$ et $3$ a la somme $12$ et la différence $6<8$. Un triangle avec les côtés $3$, $8$ et $9$ peut être dessiné avec le segment entre les foyers comme son côté de la longueur $8$. Son troisième sommet est alors un point de l’ellipse.
:::

:::esempio{titolo="Trois sommes de distances pour les mêmes foyers"}
Correction des foyers $F_1(-3,0)$ et $F_2(3,0)$. La distance directe entre eux est $6$. Si la somme requise est $5$, chaque chemin en deux parties de $F_1$ via $P$ à $F_2$ est plus long que $5$, donc le lieu géométrique est vide. Si la somme est $6$, le chemin le plus court se produit lorsque $P$ se trouve sur le segment entre les foyers. Pour la somme $10$, nous avons $a=5$ et $c=3$. Le point $(0,4)$ appartient au lieu géométrique car il se trouve à $\sqrt{3^2+4^2}=5$ unités de chacun des foyers. La somme $10$ permet donc de placer les positions hors de l’axe focal.

::grafico{curve="5*cos(t),4*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="-3,0,pieno,F_1;3,0,pieno,F_2;0,4,pieno,P" linee="-3,0 3,0" segmenti="-3,0,0,4;3,0,0,4" legenda="\dfrac{x^2}{25}+\dfrac{y^2}{16}=1" titolo="Le segment $F_1F_2$ donne la somme $6$, tandis que l’ellipse par $P$ donne la somme $10$."}

:::

## Équation réduite et axes

::::teorema{#assi titolo="Des foyers aux demi-axes"}
Soient $F_1(-c,0)$ et $F_2(c,0)$ soient les foyers, avec $a>c>0$. En posant $b=\sqrt{a^2-c^2}$, la condition $PF_1+PF_2=2a$ est équivalente à
$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1 .
$$
Le centre est l’origine. Les intersections avec l’axe $x$ sont $(\pm a,0)$ et celles avec l’axe $y$ sont $(0,\pm b)$. Comme $a>b$, les segments reliant les deux paramètres horizontaux et les deux paramètres verticaux sont respectivement les **axe principal** et **petit axe** de longueurs $2a$ et $2b$.

:::dimostrazione
Soient $d_1$ et $d_2$ soient les distances de $P(x,y)$ entre $F_1$ et $F_2$. Prendre la différence des distances carrées annule $y^2$.
$$
\begin{aligned}
d_1^2-d_2^2&=(x+c)^2-(x-c)^2=4cx,\\
(d_1-d_2)(d_1+d_2)&=4cx.
\end{aligned}
$$
Si $d_1+d_2=2a$, alors $d_1-d_2=\dfrac{2cx}{a}$, donc $d_1=a+\dfrac{cx}{a}$. Le passage au carré et l’utilisation de la formule de distance donne
$$
\begin{aligned}
(x+c)^2+y^2&=\left(a+\frac{cx}{a}\right)^2,\\[4pt]
\left(1-\frac{c^2}{a^2}\right)x^2+y^2&=a^2-c^2,\\[4pt]
\frac{x^2}{a^2}+\frac{y^2}{a^2-c^2}&=1.
\end{aligned}
$$
Inversement, la dernière équation implique $|x|\leq a$. L’utiliser dans les formules pour $d_1^2$ et $d_2^2$ donne $(a+\dfrac{cx}{a})^2$ et $(a-\dfrac{cx}{a})^2$. Les deux bases sont positives, car $\left|\dfrac{cx}{a}\right|\leq c<a$. Les distances sont donc $a+\dfrac{cx}{a}$ et $a-\dfrac{cx}{a}$, dont la somme est $2a$. La vérification des signes assure l’équivalence avec l’état d’origine.
:::
::::

:::esempio{titolo="Intersections avec les axes, longueurs des axes et symétries"}
Pour $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$, le paramètre $y=0$ donne $x^2=25$, donc $x=\pm5$. Le paramètre $x=0$ donne $y=\pm3$. L’axe principal mesure $10$ et le petit axe $6$. Puisque les coordonnées sont au carré, changer le signe de l’une ou l’autre préserve l’équation. La courbe est donc symétrique autour de chaque axe et, en changeant les deux signes, autour du centre.
:::

::::teorema{#riscalamento titolo="Du cercle unité à l’ellipse"}
Pour les longueurs positives $p$ et $q$, la transformation $(u,v)\mapsto(pu,qv)$ prend le cercle unitaire à l’ellipse avec les semi-axes horizontaux $p$ et verticaux $q$. Il faut aussi le disque ouvert pour obtenir des points satisfaisant $\dfrac{x^2}{p^2}+\dfrac{y^2}{q^2}<1$. La même transformation décrit ainsi la courbe et son intérieur.

:::dimostrazione
Les nouvelles coordonnées sont $x=pu$ et $y=qv$. Puisque $p$ et $q$ sont positifs, nous pouvons récupérer une paire unique $u=\dfrac{x}{p}$ et $v=\dfrac{y}{q}$. La substitution dans $u^2+v^2=1$ donne
$$
\frac{x^2}{p^2}+\frac{y^2}{q^2}=1 .
$$
Le même calcul avec $u^2+v^2<1$ donne l’état intérieur. Les valeurs extrêmes $\pm1$ de $u$ et $v$ deviennent respectivement $\pm p$ et $\pm q$. Cette correspondance établit la signification géométrique des deux dénominateurs.
:::
::::

:::esempio{titolo="Coordonnées relatives et réelles"}
Prendre $u=\dfrac35$ et $v=\dfrac45$. Le point $U$ est sur le cercle de l’unité parce que $\dfrac9{25}+\dfrac{16}{25}=1$. L’échelle horizontale par $5$ et verticalement par $3$ la cartographie en $P\left(3,\dfrac{12}{5}\right)$. Sa coordination horizontale est de trois cinquièmes de la demi-largeur et sa coordination verticale de quatre cinquièmes de la demi-hauteur. Ces deux rapports survivent à l’échelle tandis que les distances euclidiennes changent.

::grafico{curve="cos(t),sin(t),0,6.283185307;5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="0.6,0.8,pieno,U;3,2.4,pieno,P" segmenti="0.6,0.8,0.6,0;3,2.4,3,0" legenda="u^2+v^2=1;\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="Point $U$ sur les cartes du cercle à $P$ en multipliant ses deux coordonnées par des facteurs différents."}

:::

## Orientation et positions des foyers

:::teorema{#fuochi titolo="Le plus grand dénominateur localise les foyers"}
Pour une ellipse de forme standard avec des dénominateurs positifs et inégal, l’demi-grand axe $a$ est la racine carrée du dénominateur plus grand. L’demi-petit axe $b$ est la racine carrée de l’autre dénominateur. Les foyers sont situés sur l’axe principal à la distance $c=\sqrt{a^2-b^2}$ du centre. Si le dénominateur le plus grand est sous $x^2$, les foyers sont $(\pm c,0)$. Si elle est sous $y^2$, l’échange des coordonnées donne le domaine $(0,\pm c)$. Dans les deux cas, la somme des distances jusqu’aux foyers est $2a$.
:::

:::esempio{titolo="Grand axe vertical"}
Dans l’ellipse $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$, l’axe principal est vertical, car $25>9$ et $25$ sont sous $y^2$. Ainsi, $a=5$, $b=3$ et $c=\sqrt{25-9}=4$. Les principaux sommets sont $(0,\pm5)$ et les foyers sont $(0,\pm4)$. Au sommet $(0,5)$, les distances aux foyers sont $1$ et $9$, donc la somme est $10$.
:::

:::attenzione
Ici, la lettre $a$ indique le **demi-grand axe**. Dans l’équation $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$, la semi-axe horizontale mesure $3$, tandis que $a=5$. Pour identifier l’axe contenant les foyers, comparez les deux dénominateurs et voyez quel terme carré a le plus grand.
:::

:::esempio{titolo="Foyers et extrémités de l’axe vertical"}
Dans $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$, le point latéral $P(3,0)$ est aligné horizontalement sur le centre. Le triangle formé par $P$, le centre et $F_2(0,4)$ ont des côtés de l’angle droit $3$ et $4$. Son hypoténuse est donc $5$. La distance $PF_1$ est également égale à $5$, car $F_1(0,-4)$ est la réflexion de $F_2$ sur l’axe $x$. Le déplacement de $P$ vers le sommet supérieur change les distances individuelles de $5$ et $5$ à $9$ et $1$, alors que la somme reste $10$.

::grafico{curve="3*cos(t),5*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-6 ymax=6 uguale=1 punti="0,4,pieno,F_2;0,-4,pieno,F_1;0,5,pieno,V;3,0,pieno,P" segmenti="0,4,3,0;0,-4,3,0" legenda="\dfrac{x^2}{9}+\dfrac{y^2}{25}=1" titolo="Les distances focales de $P$ sont égales. Chez Sommet $V$, ils sont $9$ et $1$."}

:::

## Excentricité et forme

:::definizione{#eccentricita titolo="Excentricité"}
Le **excentricité** est le rapport $e=\dfrac{c}{a}$. Nous avons $0\leq e<1$ parce que $0\leq c<a$. Comme $c=ae$ et $b^2=a^2-c^2$, il s’ensuit que
$$
b=a\sqrt{1-e^2}.
$$
Pour un demi-grand axe fixe, l’augmentation de $e$ réduit $b$ et rend la courbe plus allongée le long de l’axe principal. Dans le cas $e=0$, nous avons $b=a$ et les foyers coïncident.
:::

:::esempio{titolo="Deux ellipses de largeur égale"}
Deux ellipses horizontales avec $a=5$ ont des excentricités $\dfrac35$ et $\dfrac45$, respectivement. Dans le premier cas, $c=3$, donc $b=\sqrt{25-9}=4$. Dans le deuxième $c=4$, donc $b=\sqrt{25-16}=3$. Les deux ont la largeur $10$, mais leurs hauteurs sont respectivement $8$ et $6$. L’ellipse avec une excentricité plus grande a des foyers plus éloignés du centre et est plus courte dans la direction verticale.

::grafico{curve="5*cos(t),4*sin(t),0,6.283185307;5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="-5,0;5,0;0,4;0,3" legenda="e=\dfrac{3}{5};e=\dfrac{4}{5}" titolo="À largeur fixée, l’ellipse de plus grande excentricité a le demi-axe vertical le plus court"}

:::

:::esempio{titolo="Excentricité égale à différentes échelles"}
Une ellipse horizontale a $a=5$ et $b=3$. Une seconde ellipse avec le même centre a des demi-axes $a=\dfrac52$ et $b=\dfrac32$. La première distance focale vers le centre est $c=\sqrt{25-9}=4$. C’est $2$ pour la deuxième ellipse, car les deux demi-axes carrés représentent un quart de leurs valeurs précédentes. Le rapport focal est donc partagé :
$$
e_1=\frac45,\qquad e_2=\frac{2}{\frac52}=\frac45 .
$$
La réduction des deux coordonnées prend la plus grande courbe à la plus petite. Le rapport hauteur-largeur reste à $\dfrac35$, tandis que les deux longueurs réelles sont réduites de moitié.

::grafico{curve="5*cos(t),3*sin(t),0,6.283185307;2.5*cos(t),1.5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="5,0;2.5,0;0,3;0,1.5" legenda="a=5,\ b=3;a=\dfrac52,\ b=\dfrac32" titolo="Un changement uniforme d’échelle modifie la longueur des demi-axes et conserve l’excentricité"}

:::

## Appartenance, coordonnées et intersections

:::teorema{#punti titolo="Calculer une coordonnée à partir de l’autre"}
Pour l’ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ avec $a>b>0$, la fixation $x=t$ donne les coordonnées $y$
$$
y=\pm b\sqrt{1-\frac{t^2}{a^2}},\qquad |t|\leq a .
$$
Si $|t|<a$, il y a un point au-dessus de l’axe $x$ et un point au-dessous. À $t=\pm a$, la coordination $y$ est $0$ et il n’y a qu’un seul point. En dehors de $[-a,a]$, le radican est négatif. L’ellipse complète a donc deux coordonnées $y$ différentes pour de nombreuses coordonnées $x$. Les deux moitiés sont des graphiques distincts de fonctions.
:::

:::esempio{titolo="Deux ordonnées et appartenance d’un point à l’ellipse"}
Pour $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ et $x=3$, nous avons
$$
\begin{aligned}
\frac{y^2}{9}&=1-\frac{9}{25}=\frac{16}{25},\\[4pt]
y&=\pm\frac{12}{5}.
\end{aligned}
$$
La droite $x=3$ est donc une sécante. Sur la même droite, $(3,0)$ se trouve à l’intérieur de la région bornée par l’ellipse parce que la somme des deux termes est $\dfrac{9}{25}<1$. Pour $(3,3)$, la somme est $\dfrac9{25}+1>1$, donc le point est à l’extérieur. La comparaison avec $1$ fonctionne parce que diviser les coordonnées par $a$ et $b$ map l’ellipse au cercle de l’unité.
:::

:::esempio{titolo="Déterminer la hauteur de passage à partir du profil d’une arche"}
Une arche avec une portée $8\,\mathrm m$ et une hauteur maximale $3\,\mathrm m$ suit la moitié supérieure d’une ellipse. Placer l’origine au centre de la base et mesurer les coordonnées en mètres. La distance est la distance entre les paramètres de la base, de sorte que la semi-axe horizontale mesure $4\,\mathrm m$. La semi-axe verticale mesure $3\,\mathrm m$. Pour trouver la largeur disponible à la hauteur $2\,\mathrm m$, entrecroiser la courbe avec $y=2$.
$$
\begin{aligned}
\frac{x^2}{16}+\frac{4}{9}&=1,\\[4pt]
x^2&=\frac{80}{9},\\[4pt]
x&=\pm\frac{4\sqrt5}{3}.
\end{aligned}
$$
Les intersections ont une distance horizontale égale par rapport au centre et aux coordonnées $x$ opposées. La largeur à la hauteur spécifiée est la différence entre les coordonnées, $\dfrac{8\sqrt5}{3}\,\mathrm m$. C’est moins que la portée à la base car la coupe est à une hauteur positive.
:::

:::osservazione{titolo="Largeurs de passage possibles sous une arche"}
Dans l’exemple de l’arc, la hauteur est $y=3\sqrt{1-\dfrac{x^2}{16}}$. Son radicande est non négatif pour $|x|\leq4$. La largeur de la section à la hauteur $t$ est
$$
L(t)=8\sqrt{1-\frac{t^2}{9}}, \qquad 0\leq t\leq3 .
$$
À la base, $L(0)=8$, alors qu’au sommet $L(3)=0$. Entre ces valeurs, l’augmentation de $t$ diminue le radicande. Si un objet de largeur $6$ est centré sur la base, ses paramètres horizontaux sont à $\pm3$. L’arc à ces coordonnées a une hauteur $3\sqrt{1-\dfrac9{16}}=\dfrac{3\sqrt7}{4}$, qui est la hauteur maximale d’un rectangle de cette largeur.

::grafico{f="3*sqrt(1-x^2/16);2" xmin=-5 xmax=5 ymin=-1 ymax=4 uguale=1 punti="-4,0;4,0;0,3;-2.981423970,2,pieno,A;2.981423970,2,pieno,B" segmenti="-2.981423970,0,-2.981423970,2;2.981423970,0,2.981423970,2" legenda="y=3\sqrt{1-\dfrac{x^2}{16}};y=2" titolo="La section $AB$ est plus courte que la base car elle est à hauteur $2$."}

:::

## Ellipses obtenues par translation

:::teorema{#traslata titolo="Coordonnées mesurées à partir du centre"}
Pour les axes $C(h,k)$ et semi-axes parallèles aux axes de coordonnées, mesurer les différences $X=x-h$ et $Y=y-k$. Si l’axe principal est horizontal, l’équation standard de $X,Y$ devient
$$
\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1,\qquad a>b>0 .
$$
Les principaux sommets sont $(h\pm a,k)$ et les foyers sont $(h\pm c,k)$. Si l’axe principal est vertical, $a^2$ apparaît sous $(y-k)^2$, les sommets principaux sont $(h,k\pm a)$ et les foyers sont $(h,k\pm c)$. La translation modifie les coordonnées tout en préservant les longueurs et les directions de l’axe.
:::

:::esempio{titolo="Des coordonnées par rapport au centre aux coordonnées dans le plan"}
Pour $\dfrac{(x-2)^2}{25}+\dfrac{(y+1)^2}{9}=1$, le centre est $(2,-1)$. L’axe principal est horizontal et $c=\sqrt{25-9}=4$. Les foyers sont donc $(-2,-1)$ et $(6,-1)$, et les paramètres d’grand axe sont $(-3,-1)$ et $(7,-1)$. La droite du foyer a $x$-coordonné $6$, sous $7$, parce que $c<a$. Les paramètres du petit axe sont trouvés en fixant $x=2$ et en réglant $y=-1\pm3$.

::grafico{curve="2+5*cos(t),-1+3*sin(t),0,6.283185307" xmin=-4 xmax=8 ymin=-5 ymax=3 uguale=1 punti="2,-1,pieno,C;-2,-1,pieno,F_1;6,-1,pieno,F_2;-3,-1;7,-1;2,2;2,-4" segmenti="-3,-1,7,-1;2,-4,2,2" legenda="\dfrac{(x-2)^2}{25}+\dfrac{(y+1)^2}{9}=1" titolo="Les foyers et les sommets principaux ont tous la même coordination $y$ que le centre $C$."}

:::

:::esempio{titolo="Remplir des carrés avec différents coefficients"}
L’équation $9x^2+4y^2+18x-16y-11=0$ a des coefficients quadratiques différents. Facteurr le coefficient de chaque variable avant de terminer son carré.
$$
\begin{aligned}
9(x^2+2x)+4(y^2-4y)&=11,\\
9(x^2+2x+1)+4(y^2-4y+4)&=11+9+16,\\
9(x+1)^2+4(y-2)^2&=36 .
\end{aligned}
$$
Les ajouts de droite doivent être $9$ et $16$ parce que $1$ et $4$ ont été ajoutés à l’intérieur des expressions multipliées par $9$ et $4$, respectivement. La division par $36$ donne $\dfrac{(x+1)^2}{4}+\dfrac{(y-2)^2}{9}=1$. Le centre est $(-1,2)$ et l’axe principal est vertical, avec les sommets $(-1,-1)$ et $(-1,5)$. Un côté droit zéro après l’achèvement carré n’aurait quitté que le centre. Un côté négatif de droite n’aurait laissé aucun point réel parce que les deux termes de gauche sont non négatifs.

::grafico{curve="-1+2*cos(t),2+3*sin(t),0,6.283185307" xmin=-5 xmax=4 ymin=-2 ymax=6 uguale=1 punti="-1,2,pieno,C;-1,-1,pieno,V_1;-1,5,pieno,V_2;-3,2;1,2" segmenti="-1,-1,-1,5;-3,2,1,2" legenda="\dfrac{(x+1)^2}{4}+\dfrac{(y-2)^2}{9}=1" titolo="La forme centrée donne le centre $C$ et les deux extrémités verticales de l’axe principal."}

:::

## Trouver l’équation à partir de données géométriques

:::esempio{#ricostruzione titolo="Centre, sommet et foyer"}
Une ellipse centrée à l’origine a pour sommet principal $(5,0)$ et pour foyer $(3,0)$. Le premier élément d’information donne $a=5$, et le second donne $c=3$. Comme $0<c<a$, l’demi-petit axe peut être positif. On obtient $b^2=25-9=16$, et l’équation est
$$
\frac{x^2}{25}+\frac{y^2}{16}=1 .
$$
Au sommet $(5,0)$, les distances entre $(3,0)$ et $(-3,0)$ sont $2$ et $8$, avec la somme $10$, comme la définition l’exige.
:::

:::esempio{titolo="Les foyers verticaux et une somme donnée"}
Supposons que les foyers soient $(1,-1)$ et $(1,5)$ et que la somme des distances soit $10$. Leur point médian est le centre $(1,2)$. La moitié de la distance entre les foyers est $3$ et l’demi-grand axe est $5$, donc $b^2=25-9=16$. Comme les foyers sont alignés verticalement, l’équation est
$$
\frac{(x-1)^2}{16}+\frac{(y-2)^2}{25}=1 .
$$
Trouver l’équation utilise deux moitiés différentes. La valeur $3$ est la moitié de la distance entre les foyers, tandis que $5$ est la moitié de la somme des distances entre un point sur l’ellipse et les deux foyers.
:::

:::osservazione
Pour reconnaître une ellipse d’une équation comme $4x^2+9y^2=36$, faire le côté droit $1$ en divisant par $36$. Cela donne $\dfrac{x^2}{9}+\dfrac{y^2}{4}=1$. Le coefficient $4$ devant $x^2$ était le plus petit, tandis que le dénominateur $9$ sous $x^2$ est le plus grand dénominateur. Pour la même raison, l’utilisation de l’équation avant la normalisation peut conduire à l’échange des axes majeurs et mineurs.
:::

:::esempio{titolo="Deux points loin des axes"}
Une ellipse centrée à l’origine avec des axes parallèles aux axes de coordonnées passe par $P(4,3)$ et $Q(2,4)$. Les inconnues sont les dénominateurs $A$ et $B$ des termes $x^2$ et $y^2$. Pour obtenir un système linéaire, définissez $u=\dfrac1A$ et $v=\dfrac1B$. Exiger les deux points de se coucher sur l’ellipse donne
$$
\begin{cases}
16u+9v=1,\\
4u+16v=1 .
\end{cases}
$$
La soustraction de la deuxième équation de la première donne $12u=7v$. Substituer $u=\dfrac7{12}v$ à la deuxième équation donne
$$
\begin{aligned}
\left(\frac73+16\right)v&=1,\\[4pt]
v&=\frac3{55},\qquad u=\frac7{220}.
\end{aligned}
$$
Les deux valeurs sont positives, de sorte que les deux longueurs semi-axes sont réelles et positives. L’équation est $\dfrac{7x^2}{220}+\dfrac{3y^2}{55}=1$. Comme $u<v$, le dénominateur $A=\dfrac1u$ est supérieur à $B=\dfrac1v$ et l’axe principal est horizontal. Une valeur négative pour l’un ou l’autre inconnu aurait signifié que les deux points ne pouvaient pas spécifier une ellipse de ce type.
:::

## Tangentes et sécantes<span id="tangents-et-secants"></span>

::::teorema{#tangenti titolo="La tangente à un moment sur une ellipse"}
Soit $a,b>0$ et soit $P_0(x_0,y_0)$ un point sur $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$. La tangente à $P_0$ est
$$
\frac{xx_0}{a^2}+\frac{yy_0}{b^2}=1 .
$$
Pour $P_0=(a,0)$, cela donne $x=a$, alors que pour $P_0=(0,b)$, il donne $y=b$. La même formule couvre donc aussi les tangents verticaux.

:::dimostrazione
Définit les valeurs $u=\dfrac xa$ et $v=\dfrac yb$. La transformation est inversible parce que les deux semi-axes sont positifs, et il cartographie l’ellipse vers le cercle $u^2+v^2=1$. Les cartes $P_0$ point à $\left(\dfrac{x_0}{a},\dfrac{y_0}{b}\right)$. La tangente au cercle à ce moment-là a l’équation $\dfrac{x_0}{a}u+\dfrac{y_0}{b}v=1$. Le remplacement de $u$ et $v$ donne l’équation requise. La transformation permet de cartographier les droites vers les droites et de préserver le nombre d’intersections. La droite trouvée de cette façon ne rencontre donc l’ellipse qu’au point donné.
:::
::::

:::esempio{titolo="Un tangent loin des axes"}
Pour $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ et $P_0\left(3,\dfrac{12}{5}\right)$, vérifiez que le point se trouve sur la courbe en utilisant $\dfrac9{25}+\dfrac{16}{25}=1$. Appliquer l’équation de la tangente donne
$$
\begin{aligned}
\frac{3x}{25}+\frac{4y}{15}&=1,\\
9x+20y&=75.
\end{aligned}
$$
Contrairement à un cercle, la tangente dans ce cas n’est pas perpendiculaire au segment qui relie le centre à $P_0$. Les coefficients de la droite sont proportionnels à $\left(\dfrac{x_0}{a^2},\dfrac{y_0}{b^2}\right)$, dont la direction diffère généralement de celle de $(x_0,y_0)$.

::grafico{f="(75-9*x)/20" curve="5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-4 ymax=6 uguale=1 punti="3,2.4,pieno,P" legenda="9x+20y=75;\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="La droite $9x+20y=75$ est tangente à $P$."}

:::

:::osservazione
Pour trouver comment une droite $y=mx+q$ correspond à l’ellipse, remplacer l’expression $mx+q$ par $y$. Le coefficient de $x^2$ est $\dfrac1{a^2}+\dfrac{m^2}{b^2}>0$. Le discriminant distingue donc les cas de deux intersections, une intersection et aucune intersection. Pour une droite verticale $x=t$, comparez $|t|$ avec la semi-axe horizontale. L’égalité donne de la tangence.
:::

::::teorema{#tangenti-parallele titolo="Deux tangents d’une pente donnée"}
Pour l’ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ centrée avec $a,b>0$, les deux droites tangentes de la pente $m$ ont des ordonnées à l’origine
$$
q=\pm\sqrt{a^2m^2+b^2}.
$$
Si $|q|$ est en dessous de ce seuil, la droite est sécante, et si $|q|$ est au-dessus, la droite manque l’ellipse. Le seuil dépend des deux demi-axes lorsque $m\ne0$. À $m=0$ cela récupère $y=\pm b$.

:::dimostrazione
La substitution $x=au$ et $y=bv$ mappera l’ellipse au cercle de l’unité et la droite $y=mx+q$ à $-ma u+bv-q=0$. Dans le plan $u,v$, la distance entre la droite et l’origine est
$$
d=\frac{|q|}{\sqrt{a^2m^2+b^2}} .
$$
Le rayon ici est $1$. Si $d<1$, la droite correspond au cercle en deux points. Si $d=1$, il touche le cercle à un moment. Si $d>1$, il manque le cercle. La transformation est inversible et conserve le nombre d’intersections, de sorte que les trois cas tiennent aussi pour la courbe d’origine.
:::
::::

:::esempio{titolo="Trouver les deux points de contact de la pente"}
Pour $\dfrac{x^2}{9}+\dfrac{y^2}{16}=1$ et $m=1$, le résultat est $q=\pm\sqrt{9+16}=\pm5$. Les deux contacts peuvent être trouvés sans résoudre deux systèmes séparés. Substituer $y=x+5$ dans l’équation d’ellipse donne
$$
\begin{aligned}
16x^2+9(x+5)^2 &=144,\\
25x^2+90x+81&=0,\\
(5x+9)^2&=0.
\end{aligned}
$$
Le contact avec $y=x+5$ est donc $\left(-\dfrac95,\dfrac{16}{5}\right)$. Le reflet dans l’origine donne $\left(\dfrac95,-\dfrac{16}{5}\right)$ pour $y=x-5$. Les deux droites sont parallèles, avec leurs points de contact sur les côtés opposés du centre.

::grafico{f="x+5;x-5" curve="3*cos(t),4*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="-1.8,3.2,pieno,P;1.8,-3.2,pieno,Q;0,0,pieno,C" segmenti="-1.8,3.2,1.8,-3.2" legenda="y=x+5;y=x-5;\dfrac{x^2}{9}+\dfrac{y^2}{16}=1" titolo="Les points de contact $P$ et $Q$ sont symétriques au centre."}

:::
