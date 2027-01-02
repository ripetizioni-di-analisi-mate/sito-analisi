---
titolo: "Cercles, droites et tangentes"
sommario: "Déterminer l’équation d’un cercle à partir de son centre et de son rayon. Calculer des intersections, construire des tangentes et des cordes et trouver les points communs à deux cercles."
---

## Centre, rayon et équation

:::definizione{#centro titolo="Points à distance fixe"}
Le **cercle** avec centre $C(h,k)$ et rayon $r>0$ est le ensemble de points $P(x,y)$ satisfaisant $CP=r$. Les lettres $h$ et $k$ sont les coordonnées fixes du centre, tandis que $x$ et $y$ varient avec $P$. La distance $CP$ est l’hypoténuse d’un triangle droit dont les côtés horizontaux et verticaux ont des longueurs $|x-h|$ et $|y-k|$. Par le théorème pythagore,
$$
CP^2=(x-h)^2+(y-k)^2.
$$
Puisque $CP$ et $r$ sont tous deux non négatifs, les distances sont égales exactement quand leurs carrés sont égaux. Ceci donne l’équation
$$
(x-h)^2+(y-k)^2=r^2 .
$$
Cette forme nous permet d’écrire l’équation du centre et une seule distance.
:::

:::esempio{titolo="Du centre et du rayon à l’équation"}
Pour $C(1,-2)$ et $r=3$, la différence entre les coordonnées verticales est $y-(-2)=y+2$. L’équation est donc $(x-1)^2+(y+2)^2=9$. Sur la droite horizontale $y=-2$, le deuxième carré est zéro, de sorte que les coordonnées $x$ des paramètres du diamètre horizontal sont $1-3=-2$ et $1+3=4$. De même, sur $x=1$, les coordonnées $y$ sont $-5$ et $1$. Ces quatre points nous aident à tracer la courbe en utilisant la même échelle sur les deux axes.

::grafico{curve="1+3*cos(t),-2+3*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-6 ymax=3 uguale=1 punti="1,-2,pieno,C;-2,-2;4,-2;1,-5;1,1" segmenti="-2,-2,4,-2;1,-5,1,1" legenda="(x-1)^2+(y+2)^2=9" titolo="La fixation d’une coordonnée à sa valeur au centre donne le diamètre horizontal ou vertical."}

:::

:::attenzione
Dans l’équation $(x-1)^2+(y+2)^2=9$, la coordination $y$ du centre est $-2$. En effet, $y=-2$ fait zéro $y+2$. Le nombre $9$ est le carré du rayon, donc le rayon est $3$.
:::

:::osservazione{titolo="Lire les translations et les symétries à partir du centre"}
Si la courbe est translatée par le vecteur $(u,v)$, le centre devient $(h+u,k+v)$. En effet, les différences de coordination entre un point et le centre restent les mêmes parce que les deux subissent le même déplacement. La réflexion sur un axe de coordonnées préserve également la distance du centre. Dans l’axe $y$, seul le signe des changements de coordonnées horizontales. Pour le cercle $(x-2)^2+(y-1)^2=4$, le centre $(2,1)$ devient donc $(-2,1)$, et l’équation réfléchie est $(x+2)^2+(y-1)^2=4$. Le point $(2,3)$ correspond à $(-2,3)$, qui est encore deux unités au-dessus du nouveau centre.

::grafico{curve="2+2*cos(t),1+2*sin(t),0,6.283185307;-2+2*cos(t),1+2*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-3 ymax=5 uguale=1 punti="2,1,pieno,C;-2,1,pieno,C';2,3,pieno,P;-2,3,pieno,P'" segmenti="-2,3,2,3;-2,1,2,1" legenda="(x-2)^2+(y-1)^2=4;(x+2)^2+(y-1)^2=4" titolo="La réflexion à travers l’axe $y$ maintient les coordonnées verticales et le rayon de la même."}

:::

## Forme générale et cas dégénérés

::::teorema{#generale titolo="Compléter les carrés"}
Soit $D,E,F$ des nombres réels dans l’équation $x^2+y^2+Dx+Ey+F=0$. Ensemble
$$
q=\frac{D^2+E^2}{4}-F .
$$
Si $q>0$, l’équation représente le cercle avec le centre $C\left(-\dfrac D2,-\dfrac E2\right)$ et le rayon $r=\sqrt q$. Si $q=0$, le lieu géométrique est le seul point $C$, aussi appelé un cercle dégénéré. Si $q<0$, le véritable lieu géométrique est vide. Le signe de $q$ détermine donc s’il existe un cercle avec un rayon positif.

:::dimostrazione
Pour obtenir le carré avec le terme linéaire $Dx$, carré le binomial $x+\dfrac D2$. Son expansion contient la constante $\dfrac{D^2}{4}$, qui doit également être soustraite pour conserver le polynôme original. Le même calcul s’applique à $y^2+Ey$. Déplacer les constantes vers la droite donne
$$
\begin{aligned}
x^2+Dx+y^2+Ey&=-F,\\[4pt]
\left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2
&=\frac{D^2}{4}+\frac{E^2}{4}-F.
\end{aligned}
$$
Le côté gauche est une somme de deux carrés. Il peut être positif ou nul. Dans le second cas, les deux carrés doivent s’annuler, donc le seul point est $C$. Pour un côté droit positif, la définition d’un cercle s’applique.
:::
::::

:::esempio{titolo="Trouver le centre et le rayon"}
Pour $x^2+y^2-2x+4y-4=0$, groupez les termes en $x$ et en $y$. Ajouter $1$ pour compléter le carré en $x$ et $4$ pour compléter le carré en $y$.
$$
\begin{aligned}
x^2-2x+y^2+4y&=4,\\
(x^2-2x+1)+(y^2+4y+4)&=4+1+4,\\
(x-1)^2+(y+2)^2&=9 .
\end{aligned}
$$
Le centre est $C(1,-2)$ et le rayon est $3$. Dans la famille $x^2+y^2-2x+4y+m=0$, le centre est le même, tandis que $q=5-m$. Pour $m<5$, il y a un cercle, pour $m=5$, le centre est le seul point, et pour $m>5$, le lieu est vide.
:::

:::osservazione
Pour reconnaître la forme générale, les coefficients de $x^2$ et de $y^2$ doivent être égaux et non nuls, et le coefficient de $xy$ doit être nul. Par exemple, dans $2x^2+2y^2-8x+6=0$, diviser l’équation entière par $2$ avant de lire $D=-4$ et $F=3$. Ici $q=1$ et le centre est $(2,0)$. Le signe de $q$ doit encore être vérifié après division.
:::

:::esempio{titolo="Le terme constant dans une famille de cercles"}
Considérer $x^2+y^2-4x-2y+F=0$. Remplir les carrés ajoute $4$ et $1$, donnant
$$
(x-2)^2+(y-1)^2=5-F .
$$
Le centre $(2,1)$ reste fixe. Pour $F=-4$, le rayon est $3$, alors que pour $F=4$, il est $1$. Comme $F$ augmente de $-4$ à $5$, le rayon carré diminue de $9$ à $0$. Le cercle plus grand renferme le plus petit parce que chaque point de ce dernier est $1<3$ unités du centre commun. En $F=5$ les deux carrés doivent être zéro, laissant juste le point $C$.

::grafico{curve="2+3*cos(t),1+3*sin(t),0,6.283185307;2+cos(t),1+sin(t),0,6.283185307" xmin=-3 xmax=7 ymin=-3 ymax=5 uguale=1 punti="2,1,pieno,C;3,1;5,1" segmenti="2,1,5,1" legenda="F=-4;F=4" titolo="Les cercles partagent leur centre. À $F=5$ seulement le centre $C$ reste."}

:::

## Points du cercle, points intérieurs et points extérieurs<span id="points-sur-à-lintérieur-et-à-lextérieur-dun-cercle"></span>

:::teorema{#punti titolo="Comparer les carrés des distances"}
Pour un cercle avec rayon $r>0$ et centre $C$, un point $P$ est sur le cercle si $CP^2=r^2$, à l’intérieur si $CP^2<r^2$, et à l’extérieur si $CP^2>r^2$. La comparaison des carrés évite d’évaluer une racine carrée. Le **disque fermé** se compose des points avec $CP^2\leq r^2$.
:::

:::esempio{titolo="Trois positions par rapport à un centre"}
Pour le cercle $x^2+y^2=25$, comparez $25$ avec les distances carrées de l’origine à $P(3,4)$, $Q(1,1)$ et $R(5,3)$.
$$
\begin{aligned}
CP^2 &= 3^2+4^2=25,\\
CQ^2 &= 1^2+1^2=2,\\
CR^2 &= 5^2+3^2=34 .
\end{aligned}
$$
$P$ est sur le cercle, $Q$ est à l’intérieur et $R$ est à l’extérieur. $R$ a la même coordination $x$ que le point $(5,0)$ du cercle. Sa coordination $y$ non nulle augmente la distance du centre, donc elle se trouve à l’extérieur du disque.

::grafico{curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;3,4,pieno,P;1,1,pieno,Q;5,3,pieno,R" segmenti="0,0,3,4" legenda="x^2+y^2=25" titolo="$P$ est sur le cercle, $Q$ est à l’intérieur et $R$ est à l’extérieur."}

:::

:::teorema{#distanza-curva titolo="Distance d’un point à un cercle"}
Pour un point $P$ dans le plan, la distance par rapport au cercle avec le centre $C$ et le rayon $r$ est le minimum de $PQ$ puisque $Q$ varie le long du cercle. Écrire $\rho=CP$ pour la distance du centre. L’application de l’inégalité triangle dans les deux directions donne
$$
PQ\geq CP-CQ=\rho-r,\qquad
PQ\geq CQ-CP=r-\rho .
$$
Par conséquent, $PQ\geq |\rho-r|$. Si $P\neq C$, le rayon de $C$ à $P$ contient un point du cercle à la distance $|\rho-r|$ de $P$. Cela atteint le minimum, donc
$$
d(P,\text{cercle})=|\rho-r| .
$$
Lorsque $P=C$, chaque point du cercle est à la distance $r$, et la formule donne le même résultat. Le minimum est zéro exactement aux points du cercle.
:::

:::esempio{titolo="Un point près du bord d’une piste"}
Le bord d’une voie est modélisé par $x^2+y^2=100$, avec des coordonnées mesurées en mètres. Pour $P(3,4)$, la distance du centre est $5$. Le point le plus proche du bord est le rayon passant par $P$ jusqu’à une distance de $10$ par rapport au centre. Le doublement des coordonnées donne $Q(6,8)$. La distance entre $P$ et $Q$ est $\sqrt{3^2+4^2}=5$, ce qui équivaut à $10-5$. Puisque $P$ est à l’intérieur, sa distance vers le disque comme une région est zéro.
:::

## Trouver un cercle à partir de données géométriques

:::teorema{#diametro titolo="Extrémités d’un diamètre"}
Si $A$ et $B$ sont les paramètres distincts d’un diamètre, le centre $C$ est leur point médian et le rayon est $r=\dfrac{AB}{2}$. Chaque diamètre passe par le centre, qui est la même distance par rapport aux deux paramètres. Un diamètre donné détermine donc un cercle.
:::

:::esempio{titolo="Un diamètre oblique"}
Pour $A(-1,2)$ et $B(5,6)$, le point médian et le carré du rayon sont
$$
\begin{aligned}
C&=\left(\frac{-1+5}{2},\frac{2+6}{2}\right)=(2,4),\\[5pt]
r^2&=\frac{(5-(-1))^2+(6-2)^2}{4}=\frac{36+16}{4}=13.
\end{aligned}
$$
La division du carré par $4$ permet de réduire de moitié la longueur de $AB$ avant de la mettre en place. L’équation est $(x-2)^2+(y-4)^2=13$. Substituer les coordonnées de $A$ donne $(-3)^2+(-2)^2=13$, ce qui vérifie que $A$ se trouve sur le cercle.
:::

:::teorema{#tre-punti titolo="Cercle passant par trois points"}
Trois points non collinéaires déterminent un cercle. Le centre est équidistant de deux points $A,B$, donc il se trouve sur le bisecteur perpendiculaire de $AB$. Il en va de même pour le segment $AC$. Puisque les directions $AB$ et $AC$ sont différentes, leurs bisecteurs perpendiculaires se rencontrent à un point. Ce point est la même distance par rapport aux trois points, donc c’est le centre requis. Alternativement, remplacez les trois paires de coordonnées dans la forme générale et résolvez un système linéaire pour $D,E,F$.
:::

:::esempio{titolo="Trois points dont deux définissent une corde horizontale"}
Pour $A(0,0)$ et $B(4,0)$, le bisecteur perpendiculaire de $AB$ est $x=2$. Avec un troisième point $Q(2,4)$, le centre a la forme $C(2,k)$ et doit satisfaire $CA^2=CQ^2$.
$$
\begin{aligned}
2^2+k^2&=(k-4)^2,\\
4+k^2&=k^2-8k+16,\\
k&=\frac{3}{2}.
\end{aligned}
$$
Comme $r=CQ=4-\dfrac32=\dfrac52$, l’équation est $(x-2)^2+\left(y-\dfrac32\right)^2=\dfrac{25}{4}$. Le point médian de l’$AB$ est celui de l’$y$-coordonné $0$, tandis que le centre est celui de l’$y$-coordonné $\dfrac32$. L’accord $AB$ n’est pas un diamètre.
:::

:::esempio{titolo="Centre à l’intersection de deux médiatrices"}
Soit $A(0,0)$, $B(4,0)$ et $Q(0,2)$. Pour $CA=CB$, la coordonnée horizontale du centre doit être $2$. Pour $CA=CQ$, sa coordination verticale doit être $1$. Cela donne $C(2,1)$ et $r^2=2^2+1^2=5$. Les deux autres distances carrées sont
$$
\begin{aligned}
CB^2&=(4-2)^2+(0-1)^2=5,\\
CQ^2&=(0-2)^2+(2-1)^2=5 .
\end{aligned}
$$
L’équation est donc $(x-2)^2+(y-1)^2=5$. Ici, le triangle $ABQ$ est en angle droit à $A$. Le centre se trouve sur le segment $BQ$, ce qui fait de $BQ$ un diamètre. Les trois points donnés nous permettent d’identifier à la fois l’équation et les paires qui sont diamétralement opposées.

::grafico{curve="2+sqrt(5)*cos(t),1+sqrt(5)*sin(t),0,6.283185307" xmin=-1 xmax=5 ymin=-2 ymax=4 uguale=1 punti="0,0,pieno,A;4,0,pieno,B;0,2,pieno,Q;2,1,pieno,C" segmenti="2,-1,2,3;-0.5,1,4.5,1" linee="0,0 4,0 0,2 0,0" legenda="(x-2)^2+(y-1)^2=5" titolo="Les bisecteurs $AB$ et $AQ$ fixent différentes coordonnées du centre."}

:::

## Intersections avec une droite

:::teorema{#intersezioni titolo="Substitution et discriminant"}
Considérer un cercle avec un rayon positif. Pour trouver ses points communs avec une droite $y=mx+q$, remplacer $y$ par $mx+q$ dans l’équation du cercle. Le coefficient de $x^2$ est de $1+m^2>0$, de sorte que l’équation résultante est quadratique. Si la discrimination est positive, il y a deux vraies solutions et la droite est un **Secant**. Un discriminant zéro donne un point et la droite est une **tangente**. Avec une discrimination négative, la droite manque le cercle. Pour une droite verticale $x=t$, remplacer $x$ et résoudre une équation dans $y$.
:::

:::esempio{titolo="De la racine aux coordonnées"}
Déterminer l’intersection de $x^2+y^2=25$ et $y=x+1$. Substitution et simplification donnent
$$
\begin{aligned}
x^2+(x+1)^2&=25,\\
x^2+x-12&=0,\\
(x+4)(x-3)&=0.
\end{aligned}
$$
Les coordonnées $x$ sont $-4$ et $3$. Pour récupérer les coordonnées $y$, utilisez l’équation de la droite, qui donne une valeur unique pour chaque $x$. Les points sont $A(-4,-3)$ et $B(3,4)$. Comme un contrôle pour $B$, nous avons $3^2+4^2=25$ et $4=3+1$.

::grafico{f="x+1" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=7 uguale=1 punti="-4,-3,pieno,A;3,4,pieno,B" legenda="y=x+1;x^2+y^2=25" titolo="Les racines de l’équation dans $x$ donnent les coordonnées horizontales de $A$ et $B$."}

:::

:::esempio{titolo="Comparer trois droites verticales"}
Pour $(x-1)^2+(y+2)^2=9$ et $x=t$, nous obtenons $(y+2)^2=9-(t-1)^2$. Lorsque $t=1$, le côté droit est $9$, donc $y=-5$ ou $y=1$. Lorsque $t=4$, c’est $0$, la seule coordination de $y$ est $-2$. Quand $t=5$, c’est $-7$, donc aucun point réel ne se trouve sur les deux courbes.
:::

::::teorema{#distanza-retta titolo="Projection orthogonale sur une droite"}
Pour une droite $\ell\colon ax+by+c=0$ avec $(a,b)\ne(0,0)$, le vecteur normal est $(a,b)$. La distance entre $C(h,k)$ et la droite est
$$
d(C,\ell)=\frac{|ah+bk+c|}{\sqrt{a^2+b^2}} .
$$
Le numérateur vient de la substitution des coordonnées du centre. Le dénominateur corrige l’échelle des coefficients. La multiplication de l’équation de la même droite par un nombre non nul donne donc la même distance.

:::dimostrazione
Le pied de la perpendiculaire est sur la droite passant par $C$ dans la direction $(a,b)$. Il peut être écrit comme $H=(h+ta,k+tb)$ pour un peu $t\in\mathbb R$. Exiger que $H$ se couche sur $\ell$ donne
$$
a(h+ta)+b(k+tb)+c=0
\quad\Longrightarrow\quad
t=-\frac{ah+bk+c}{a^2+b^2}.
$$
Le vecteur de $C$ à $H$ est $t(a,b)$, avec la longueur $|t|\sqrt{a^2+b^2}$. Substituer pour $t$ donne la formule.
:::
::::

:::esempio{titolo="Trois droites parallèles et trois nombres de points d’intersection"}
Pour $x^2+y^2=16$, la distance entre le centre et $y=q$ est $|q|$. La substitution donne $x^2=16-q^2$. À $q=2$, le carré est $12$, donc la droite correspond au cercle deux fois. En $q=4$ il ne reste que $(0,4)$. En $q=5$, nous avons $x^2=-9$, donc la droite manque le cercle. L’essai géométrique donne les mêmes trois cas en comparant $|q|$ avec le rayon $4$.

::grafico{f="2;4;5" curve="4*cos(t),4*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-5 ymax=6 uguale=1 punti="-3.464101615,2,pieno,A;3.464101615,2,pieno,B;0,4,pieno,T" legenda="y=2;y=4;y=5;x^2+y^2=16" titolo="Le scant passe par $A$ et $B$, la tangente par $T$, et la dernière droite passe à côté du cercle."}

:::

## Tangente en un point et tangentes parallèles

::::teorema{#tangenti titolo="Distance au centre et direction du rayon"}
Soit $C(h,k)$ le centre et $r>0$ le rayon. La droite $\ell\colon ax+by+c=0$, avec $(a,b)\neq(0,0)$, est tangente exactement quand sa distance $d(C,\ell)$ du centre est égale à $r$. Si la tangence se produit à $P_0(x_0,y_0)$, le vecteur $\overrightarrow{CP_0}$ est perpendiculaire à la droite, de sorte que la tangente a l’équation
$$
(x_0-h)(x-h)+(y_0-k)(y-k)=r^2 .
$$

:::dimostrazione
Soit $H$ le pied de la perpendiculaire de $C$ à $\ell$. Chaque point $P$ sur la droite satisfait $CP^2=CH^2+HP^2$. Si $CH=r$, la seule façon d’obtenir $CP=r$ est de demander $HP=0$, donc le point commun est $H$. Si $CH<r$, les deux positions sur la droite à la distance $\sqrt{r^2-CH^2}$ de $H$ se trouvent sur le cercle. Si $CH>r$, aucune position ne satisfait l’égalité. Dans le cas de la tangente, $P_0=H$, nous obtenons donc l’équation en réglant le produit scalaire de $\overrightarrow{CP_0}$ et $\overrightarrow{P_0P}$ à zéro. Réorganiser les constantes utilise $(x_0-h)^2+(y_0-k)^2=r^2$.
:::
::::

:::esempio{titolo="Tangente en un point donné"}
Sur $x^2+y^2=25$, le point $P_0(3,4)$ se trouve sur le cercle parce que $3^2+4^2=25$. Le rayon a des composants $(3,4)$, donc la tangente à travers $P_0$ satisfait
$$
3(x-3)+4(y-4)=0 \quad\Longleftrightarrow\quad 3x+4y=25 .
$$
La distance entre le centre et la droite est de $\dfrac{25}{\sqrt{3^2+4^2}}=5$, selon les besoins. La méthode donne aussi la tangente verticale à $(5,0)$, où l’équation devient $5(x-5)=0$.

::grafico{f="(25-3*x)/4" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-6 ymax=7 uguale=1 punti="0,0,pieno,C;3,4,pieno,P" segmenti="0,0,3,4" legenda="3x+4y=25;x^2+y^2=25" titolo="Le rayon $CP$ est perpendiculaire à la tangente à $P$."}

:::

:::esempio{titolo="Deux tangentes parallèles"}
Pour trouver les tangents à $(x-1)^2+(y+2)^2=9$ parallèles à $4x+3y=0$, recherchez $q$ dans $4x+3y=q$. Le numérateur de la formule de distance pour $C(1,-2)$ est $|4-6-q|=|q+2|$ et le dénominateur est $5$. Puisque le rayon est $3$, nous obtenons
$$
\frac{|q+2|}{5}=3 \quad\Longleftrightarrow\quad q=-2\pm15 .
$$
Les deux tangents sont donc $4x+3y=13$ et $4x+3y=-17$. La moyenne des deux constantes est $-2$, la constante pour la droite parallèle passant par le centre.
:::

:::esempio{titolo="Tangentes issues d’un point extérieur"}
Considérer le cercle $x^2+y^2=9$ et le point extérieur $T(5,0)$. Si $P_0(x_0,y_0)$ est un point de contact, la tangente à $P_0$ a l’équation $x_0x+y_0y=9$. Exiger de la tangente de contenir $T$ donne $5x_0=9$. La condition que $P_0$ soit allongé sur le cercle détermine alors deux coordonnées possibles de $y$.
$$
\begin{aligned}
x_0&=\frac95,\\
y_0^2&=9-\left(\frac95\right)^2=\frac{144}{25},\\[4pt]
y_0&=\pm\frac{12}{5}.
\end{aligned}
$$
Les coordonnées de contact donnent les deux tangents $9x+12y=45$ et $9x-12y=45$. Ils sont symétriques à propos de l’axe $x$. Dans chaque triangle droit $CTP_0$, l’hypoténue $CT$ a une longueur $5$ et le rayon $CP_0$ a une longueur $3$. Ainsi, le segment de $T$ à l’un ou l’autre des points de contact a une longueur $\sqrt{5^2-3^2}=4$.
:::

:::osservazione{titolo="Combien de tangentes passent par un point ?"}
Si $T$ est le point par lequel les tangents doivent passer, en coordonnées avec $C$ origine, les points de contact $P_0$ satisfont à la fois $CP_0=r$ et $\overrightarrow{CP_0}\cdot\overrightarrow{CT}=r^2$. Alignement de l’axe horizontal avec $CT$ et en posant $d=CT>0$, la deuxième équation devient $dx_0=r^2$. La droite verticale $x_0=\dfrac{r^2}{d}$ rencontre le cercle deux fois si $d>r$, une fois si $d=r$, et pas du tout si $0<d<r$. Aucune tangente ne passe par $C$, car chaque droite traversant le centre coupe un diamètre.

::grafico{f="(45-9*x)/12;(9*x-45)/12" curve="3*cos(t),3*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-5 ymax=5 uguale=1 punti="0,0,pieno,C;5,0,pieno,T;1.8,2.4,pieno,P;1.8,-2.4,pieno,Q" segmenti="0,0,1.8,2.4;0,0,1.8,-2.4;1.8,-2.4,1.8,2.4" legenda="9x+12y=45;9x-12y=45;x^2+y^2=9" titolo="Les contacts $P$ et $Q$ partagent la coordonnées horizontales $\dfrac95$ et sont symétriques autour de $CT$."}

:::

## Cordes et distances au centre

:::teorema{#corde titolo="Calculer la longueur d’une corde à l’aide d’un triangle rectangle"}
Soit $AB$ une corde, un segment qui relie deux points distincts du même cercle. La perpendiculaire à la droite $AB$ à travers le centre répond à la corde à son point médian $H$. En effet, les triangles de droite $CHA$ et $CHB$ ont une hypoténuse $r$ égale et partagent le côté $CH$, donc $HA=HB$. En posant $d=CH<r$, le théorème Pythagore donne
$$
AB=2\,HA=2\sqrt{r^2-d^2} .
$$
Si la longueur d’accord $L$ est donnée, la même équation donne $d=\sqrt{r^2-\left(\dfrac L2\right)^2}$. Le boîtier $d=0$ donne un diamètre, la corde le plus long.
:::

:::esempio{titolo="Déterminer la hauteur d’une droite à partir de la corde qu’elle découpe"}
Une droite horizontale détermine une corde de longueur $8$ dans un cercle de centre $(0,0)$ et de rayon $5$. Le demi-cord mesure $4$, donc $d^2=25-16=9$. La distance entre l’origine et $y=q$ est de $|q|$, donc $q=3$ ou $q=-3$. Les deux cordes sont congruents et symétriques sur l’axe $x$.

::grafico{f="3;-3" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;0,3,pieno,H;4,3,pieno,B;-4,3,pieno,A;-4,-3;4,-3" segmenti="0,0,0,3;0,0,4,3" legenda="y=3;y=-3;x^2+y^2=25" titolo="Triangle $CHB$ a une hypoténuuse $5$ et les côtés de l’angle droit $3$ et $4$."}

:::

::::teorema{#corde-e-distanza titolo="Comparer deux cordes sans calculer leurs longueurs"}
Soit $L_1,L_2$ la longueur de deux cordes du même cercle, et que $d_1,d_2$ soit la distance de leurs droites par rapport au centre. Si $d_1<d_2$, alors $L_1>L_2$. Si $d_1=d_2$, les cordes ont une longueur égale. Le test s’applique aux cordes dans n’importe quelle direction.

:::dimostrazione
Pour chaque accord, la demi-longueur carrée plus la distance carrée est égale à $r^2$. Si $d_1<d_2$, alors $d_1^2<d_2^2$ parce que les distances sont non négatives. La soustraction de $r^2$ donne
$$
\left(\frac{L_1}{2}\right)^2=r^2-d_1^2
>
r^2-d_2^2=\left(\frac{L_2}{2}\right)^2 .
$$
Les demi-longueurs sont positives, de sorte que l’ordre de leurs carrés est l’ordre des longueurs. Pour $d_1=d_2$, le calcul donne l’égalité à la place.
:::
::::

:::esempio{titolo="Comparer une corde oblique et une corde horizontale"}
Pour $x^2+y^2=25$ considérer $y=3$ et $3x+4y=20$. Les distances respectives par rapport à l’origine sont $3$ et $\dfrac{20}{5}=4$. Le premier accord est donc plus long. En effet, les côtés de l’angle droit le long des droites mesurent $\sqrt{25-9}=4$ et $\sqrt{25-16}=3$, de sorte que les cordes ont des longueurs $8$ et $6$.

::grafico{f="3;(20-3*x)/4" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;0,3,pieno,H_1;2.4,3.2,pieno,H_2" segmenti="0,0,0,3;0,0,2.4,3.2" legenda="y=3;3x+4y=20;x^2+y^2=25" titolo="La droite plus proche de $C$ coupe la corde plus long, même si les deux directions diffèrent."}

:::

## Positions relatives et axe radical

:::teorema{#asse-radicale titolo="Soustraire les équations"}
Considérer deux cercles en général avec des centres distincts. La soustraction de leurs équations annule les termes $x^2$ et $y^2$. Il reste une équation de droite, appelée **axe radical**. Chaque point commun se trouve sur cette droite. Inversement, chaque point qui se trouve sur l’axe radical et sur l’un ou l’autre cercle se trouve aussi sur l’autre, puisque les deux polynômes ont la même valeur à ce point. Pour trouver les points communs, croisez l’axe radical avec un seul des cercles.
:::

:::esempio{titolo="Deux points d’intersection sur une droite verticale"}
Pour $x^2+y^2=25$ et $(x-6)^2+y^2=25$, soustraire les formes généraux donne $-12x+36=0$, donc $x=3$. Dans la première équation, $y^2=25-3^2=16$, donnant les points communs $(3,-4)$ et $(3,4)$. L’axe est à mi-chemin entre les centres car les rayons sont égaux. Si les rayons diffèrent, la différence de leurs carrés apparaîtrait également dans la soustraction.
:::

:::osservazione{titolo="Direction de l’axe radical"}
Écrire les deux équations de cercle comme des sommes de carrés centrés sur $C_1(h_1,k_1)$ et $C_2(h_2,k_2)$. Lors de la soustraction, les coefficients des termes $x$ et $y$ deviennent $2(h_2-h_1)$ et $2(k_2-k_1)$, jusqu’à un signe commun. Ces coefficients forment un vecteur parallèle à la direction de $C_1$ à $C_2$. L’axe radical est donc perpendiculaire à la droite des centres. Si les centres restent fixes et qu’un seul rayon change, le terme constant change et l’axe se déplace sans tourner. Si les rayons sont égaux, l’axe est aussi le bissectrice perpendiculaire du segment qui rejoint les centres, puisque l’égalité des deux polynômes est équivalente à $PC_1^2=PC_2^2$.
:::

:::osservazione{titolo="Classer les configurations à partir des rayons"}
Pour les centres distincts, laissez $d>0$ être leur distance séparée et laissez $r_1,r_2>0$ être les rayons. S’il y a un point commun, les trois segments de longueurs $d,r_1,r_2$ forment un triangle, éventuellement avec des sommets collinéaires.

- Si $|r_1-r_2|<d<r_1+r_2$, le triangle est non dégénéré et son troisième sommet peut se trouver de chaque côté de la droite à travers les centres. Il y a donc deux points communs.
- Si $d=r_1+r_2$, le point de tangence se trouve entre les centres. Si $d=|r_1-r_2|$, un cercle se trouve à l’intérieur de l’autre et la tangence est interne.
- Si $d>r_1+r_2$ ou $d<|r_1-r_2|$, le triangle ne peut pas se fermer et les courbes sont disjointes.

Pour les centres de coïncidation, des rayons égaux donnent des cercles coïncidants et des rayons inégaux donnent des cercles disjoints. Dans ces cas, la soustraction des équations donne une constante et ne parvient donc pas à définir une droite.
:::

:::esempio{titolo="Du rayon d’un cercle au nombre d’intersections"}
Fixez $x^2+y^2=16$ et le deuxième centre $D(6,0)$. La soustraction pour le second rayon $s>0$ donne
$$
-12x+36=s^2-16
\quad\Longrightarrow\quad
x=\frac{52-s^2}{12}.
$$
Pour $s=2$, l’axe radical est $x=4$ et contient juste le point $(4,0)$ du premier cercle. Les centres sont séparés par la somme des rayons, ce qui donne une tangence externe. Pour $s=4$, l’axe devient $x=3$. Les deux coordonnées verticales sont $\pm\sqrt{16-9}=\pm\sqrt7$. Pour $s=10$, l’axe devient $x=-4$, et le second cercle enferme le premier et le touche à $(-4,0)$. Les points de contact dans les deux cas tangents se trouvent donc de côté opposé au premier centre.

::grafico{curve="4*cos(t),4*sin(t),0,6.283185307;6+2*cos(t),2*sin(t),0,6.283185307;6+4*cos(t),4*sin(t),0,6.283185307" xmin=-5 xmax=11 ymin=-5 ymax=5 uguale=1 punti="0,0,pieno,C;6,0,pieno,D;4,0,pieno,T;3,2.645751311,pieno,A;3,-2.645751311,pieno,B" legenda="x^2+y^2=16;(x-6)^2+y^2=4;(x-6)^2+y^2=16" titolo="Pour $s=2$, il y a un contact à $T$. Pour $s=4$, les intersections sont $A$ et $B$."}

:::
