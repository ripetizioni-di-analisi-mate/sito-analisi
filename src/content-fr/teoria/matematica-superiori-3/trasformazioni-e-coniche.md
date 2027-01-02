---
titolo: "Transformations et problèmes sur les coniques"
sommario: "Étudier l’effet des translations, des symétries et des homothéties sur les coordonnées des points d’une courbe. Reconnaître les coniques et déterminer leurs propriétés géométriques en complétant le carré, en résolvant des systèmes et en étudiant les conditions de tangence."
---

## Translations de points et de courbes

::::teorema{#traslazioni titolo="Coordonnées des points et nouvelle équation"}
La translation par vecteur $(h,k)$ ajoute $h$ à chaque abscisse et $k$ à chaque ordre. Si $P=(u,v)$ se trouve sur la courbe originale, son image est $P'=(u+h,v+k)$. Si la courbe originale est décrite par $F(u,v)=0$, son image a une équation
$$
F(x-h,y-k)=0.
$$
Ici $x$ et $y$ indiquent les coordonnées *après* de la translation. La même règle déplace un graphique, un conique ou tout autre lieu géométrique décrit par une équation.

:::dimostrazione
Un point $(x,y)$ se trouve sur la courbe d’image si le point d’où il est venu satisfait à l’équation originale. Pour récupérer ce point, résoudre le système
$$
\begin{cases}
x=u+h,\\
y=v+k.
\end{cases}
\qquad\Longrightarrow\qquad
\begin{cases}
u=x-h,\\
v=y-k.
\end{cases}
$$
Substituer ces valeurs en $F(u,v)=0$ caractérise exactement les points d’image. Ainsi, les valeurs $h$ et $k$ sont soustraites parce que l’équation utilise la transformation inverse.
:::
::::

:::esempio{titolo="Un cercle a déplacé deux unités vers la droite"}
Le cercle $u^2+v^2=9$ est translaté par $(2,-1)$. Son centre se déplace de $(0,0)$ à $(2,-1)$. Le point $(3,0)$ se déplace par le même vecteur et devient $(5,-1)$. L’équation est $(x-2)^2+(y+1)^2=9$. Substituer $(5,-1)$ donne $9$ unités carrées, en accord avec le rayon $3$.

::grafico{curve="3*cos(t),3*sin(t),0,6.283185307;2+3*cos(t),-1+3*sin(t),0,6.283185307" xmin=-4 xmax=7 ymin=-5 ymax=4 uguale=1 punti="0,0;2,-1,pieno,C;3,0,pieno,P;5,-1,pieno,P'" vettori="0,0,2,-1;3,0,5,-1" legenda="x^2+y^2=9;(x-2)^2+(y+1)^2=9" titolo="Le centre et le point $P$ se déplacent par le même vecteur."}

:::

:::osservazione
Une translation préserve les distances car les différences entre les coordonnées de deux points restent les mêmes. Par exemple, la différence entre les abscisses après la translation est $(u_2+h)-(u_1+h)=u_2-u_1$. La même annulation est valable pour les coordonnées. Par conséquent, une translation préserve le rayon d’un cercle, l’ouverture d’une parabole, et les pentes des droites déplacées avec la courbe.
:::

:::esempio{titolo="Retrouver une translation à partir d’un sommet"}
Les paraboles $y=2x^2$ et $y=2(x+3)^2-4$ ont le même coefficient à terme carré et les sommets $(0,0)$ et $(-3,-4)$, respectivement. Le vecteur qui rejoint les sommets est $(-3,-4)$, donc la translation de la première parabole par ce vecteur donne la seconde. Un point autre que le sommet fournit un contrôle. Le point $P=(1,2)$ se déplace vers $P'=(-2,-2)$, et la substitution dans l’équation d’image donne $2(-2+3)^2-4=-2$. Le signe positif dans $x+3$ indique que la récupération de l’abscisse originale nécessite l’ajout de $3$. Le point lui-même a déplacé les unités $3$ gauche. Le coefficient $2$ mesure le changement d’une unité horizontale du sommet et est le même pour les deux paraboles.

::grafico{f="2*x^2;2*(x+3)^2-4" xmin=-5 xmax=3 ymin=-5 ymax=6 uguale=1 punti="0,0,pieno,V;-3,-4,pieno,V';1,2,pieno,P;-2,-2,pieno,P'" vettori="0,0,-3,-4;1,2,-2,-2" titolo="Sommet $V$ et $P$ se déplacent tous les deux trois unités à gauche et quatre à bas."}
:::

## Symétries axiales et centrales<span id="réflexions-linéaires-et-ponctuelles"></span>

:::teorema{#simmetrie titolo="Coordonnées réfléchissantes"}
La réflexion sur une droite envoie chaque point du côté opposé à la même distance, le long de la perpendiculaire à la droite. Dans les cas suivants, les coordonnées suivent directement.

- Dans l’axe $x$, $(x,y)$ devient $(x,-y)$.
- Dans l’axe $y$, $(x,y)$ devient $(-x,y)$.
- Sur le bisecteur $y=x$, $(x,y)$ devient $(y,x)$.
- Au-delà de la droite verticale $x=h$, $(x,y)$ devient $(2h-x,y)$.

Dans un point de réflexion à travers $C=(h,k)$, le point $C$ est le point médian entre $P=(x,y)$ et son image $P'=(2h-x,2k-y)$. En particulier, les deux signes changent sous la réflexion par l’origine. Appliquer une réflexion revient deux fois au point de départ, de sorte que la même substitution peut être utilisée pour écrire l’équation d’image.
:::

:::esempio{titolo="Une parabole réfléchie à travers le bissectrice angle"}
Reflètez $v=u^2$ sur $y=x$. Un point d’image a les coordonnées $x=v$ et $y=u$, de sorte que la courbe d’image a l’équation $x=y^2$. Par exemple, $(2,4)$ devient $(4,2)$ et $(-2,4)$ devient $(4,-2)$. La courbe originale a un axe vertical de symétrie, tandis que l’image a un axe horizontal. Les deux coordonnées de la nouvelle courbe à $x=4$ correspondent aux deux abscisses du graphique original à $y=4$.

::grafico{f="x^2;x" curve="t^2,t,-2.4,2.4" xmin=-3 xmax=6 ymin=-3 ymax=6 uguale=1 punti="2,4,pieno,P;4,2,pieno,P'" segmenti="2,4,4,2" legenda="y=x^2;y=x;x=y^2" titolo="Le segment $PP'$ est perpendiculaire à la droite $y=x$."}

:::

:::esempio{titolo="Symétrie par rapport à une droite verticale décalée"}
Le cercle $(u-1)^2+(v+2)^2=4$ est centré sur $(1,-2)$. Le reflet de la $x=3$ déplace le centre vers $(5,-2)$ car $3$ est la moyenne de $1$ et $5$. Le rayon reste $2$. La substitution $u=6-x$, $v=y$ donne en effet $(5-x)^2+(y+2)^2=4$. Comme $(5-x)^2=(x-5)^2$, le centre peut être lu à partir de la forme habituelle.
:::

::::teorema{titolo="Composer une symétrie et une translation"}
Le reflet à travers l’axe $x$ puis la translation par $(0,k)$ produit une réflexion à travers la droite $y=\dfrac k2$. Le renversement de l’ordre donne une réflexion à travers la droite $y=-\dfrac k2$. Les deux transformations sont d’accord lorsque $k=0$.

:::dimostrazione
L’abscisse reste la même dans les deux opérations. Avec la réflexion d’abord, l’ordonnée finale est $-y+k$, et le point médian entre les coordonnées originales et finales a la hauteur $\dfrac{y-y+k}{2}=\dfrac k2$. Les deux points sont alignés verticalement et se reflètent donc sur cette droite horizontale. Dans l’ordre inverse, l’ordonnée finale est $-(y+k)$, donnant une hauteur médiane $-\dfrac k2$.
:::
::::

:::esempio
Pour $P=(1,2)$ et $k=4$, le reflet donne d’abord $(1,-2)$, qui renvoie la translation à $(1,2)$. Le point de départ est donc sur $y=\dfrac42=2$, où la réflexion combinée corrige chaque point. La translation donne $(1,6)$ et ensuite $(1,-6)$. La moyenne des coordonnées $2$ et $-6$ est de $-2$, comme prévu pour la deuxième droite de réflexion.
:::

## Homothéties et rapports de similitude

:::definizione{#omotetie titolo="Dilatation sur un centre donné"}
Un **dilatation** au centre $C$ avec le facteur d’échelle $\lambda\ne0$ multiplie le vecteur du centre au point par $\lambda$. Pour $C=(h,k)$ et $P=(u,v)$, les coordonnées de l’image sont
$$
P'=\big(h+\lambda(u-h),\ k+\lambda(v-k)\big).
$$
Pour $\lambda>0$, l’image se trouve sur le même rayon de $C$, alors que pour $\lambda<0$, elle se trouve sur le rayon opposé. La distance de $C$ est multipliée par $|\lambda|$. Pour toute paire de points, les différences de coordonnées sont multipliées par $\lambda$, donc toutes les longueurs sont multipliées par $|\lambda|$ et les zones par $\lambda^2$.
:::

:::esempio{titolo="Centre loin de l’origine"}
Un cercle avec centre $A=(4,1)$ et rayon $2$ est dilaté environ $C=(1,1)$ avec facteur d’échelle $-\dfrac12$. Le vecteur de $C$ à $A$ est $(3,0)$. L’image de $A$ est donc $A'=(1-\dfrac32,1)=(-\dfrac12,1)$. Le rayon devient $2\cdot\dfrac12=1$. L’équation d’image est $(x+\dfrac12)^2+(y-1)^2=1$. La direction de $C$ à $A'$ est opposée à celle de $C$ à $A$, comme l’indique le signe négatif.

::grafico{curve="4+2*cos(t),1+2*sin(t),0,6.283185307;-0.5+cos(t),1+sin(t),0,6.283185307" xmin=-3 xmax=7 ymin=-2 ymax=4 uguale=1 punti="4,1,pieno,A;1,1,pieno,C;-0.5,1,pieno,A'" segmenti="-0.5,1,4,1" legenda="(x-4)^2+(y-1)^2=4;(x+\dfrac12)^2+(y-1)^2=1" titolo="Les deux centres $A$ et $A'$ sont situés sur des rayons opposés de $C$."}

:::

:::esempio{titolo="Effet sur une équation de parabole"}
Pour une dilatation sur l’origine avec le facteur d’échelle $2$, un point d’image $(x,y)$ vient de $(\dfrac{x}{2},\dfrac{y}{2})$. La substitution en $v=u^2$ donne $\dfrac{y}{2}=\left(\dfrac{x}{2}\right)^2$, ou $y=\dfrac{x^2}{2}$. Le point $(1,1)$ passe à $(2,2)$, satisfaisant à la nouvelle équation. Le facteur $2$ multiplie les coordonnées des points. Après substitution dans l’équation, le coefficient de $x^2$ est plutôt $\dfrac12$.
:::

::::teorema{titolo="Homothétie réciproque et vérification du centre"}
Pour une dilatation autour de $C$ avec le facteur d’échelle $\lambda\ne0$, l’inverse a le même centre et le même facteur $\dfrac1\lambda$. Cette règle récupère le point original de son image et aide à écrire l’équation d’image d’un lieu géométrique.

:::dimostrazione
Par définition, $\overrightarrow{CP'}=\lambda\overrightarrow{CP}$. La division par le $\lambda$ non nul donne $\overrightarrow{CP}=\dfrac1\lambda\overrightarrow{CP'}$. L’application des facteurs $\lambda$ et $\mu$ en succession à peu près le même centre multiplie le vecteur de ce centre par $\mu\lambda$. En particulier, $\mu=\dfrac1\lambda$ restaure le vecteur original.
:::
::::

:::esempio
Pour $C=(1,1)$, $\lambda=2$ et $P'=(7,5)$, le vecteur de $C$ à $P'$ est $(6,4)$. La couper donne $(3,2)$, donc le point original est $P=(4,3)$. Cela vérifie parce que $P-C=(3,2)$, et le doublement de ce vecteur revient à $P'$. Halving $(7,5)$ directement utiliserait l’origine comme centre. La figure vérifie l’ordre des points pour un facteur positif supérieur à $1$. Le point $P$ est entre $C$ et $P'$.

::grafico{xmin=-1 xmax=9 ymin=-1 ymax=7 uguale=1 punti="1,1,pieno,C;4,3,pieno,P;7,5,pieno,P'" segmenti="1,1,7,5" titolo="Le vecteur de $C$ à $P'$ est le double du vecteur de $C$ à $P$."}
:::

## Reconnaître les coniques sans terme mixte

:::teorema{#riconoscimento titolo="Signes et cas dégénérés"}
Considérer $Ax^2+Cy^2+Dx+Ey+F=0$, sans terme mixte $xy$. Si $A$ et $C$ sont tous deux non nul, compléter le carré donne $A(x-h)^2+C(y-k)^2=R$. Les signes de $A,C,R$ déterminent maintenant la courbe.

- Si $A$ et $C$ ont le même signe, faites le côté gauche non négatif en inversant le signe de l’équation entière si nécessaire. Avec $R>0$, la courbe est une ellipse, ou un cercle si $A=C$. Avec $R=0$ seul le point $(h,k)$ reste. Avec $R<0$, le lieu géométrique est vide. Dans ces trois conditions, la valeur après un renversement de signe est indiquée par $R$.
- Si $A$ et $C$ ont des signes opposés, diviser par $R\ne0$ donne une hyperbole. Le terme positif après division détermine l’axe transversal. Avec $R=0$ le côté gauche est une différence de carrés et donne deux droites entres les deux.
- Si un seul coefficient quadratique n’est pas nul, examinez le terme linéaire dans l’autre variable. Par exemple, avec $A\ne0$ et $C=0$, l’état $E\ne0$ donne une parabole car $y$ peut être isolé. Si $E=0$ aussi, une équation du second degré en $x$ seul reste. Les racines réelles déterminent si le lieu géométrique se compose de deux droites verticales, une droite verticale ou pas de points.

Si $A=C=0$, l’équation est linéaire dans les coordonnées. Il décrit une droite lorsque au moins un $D,E$ est non nul. Si les deux s’annulent, il décrit l’ensemble du plan pour $F=0$ ou aucun point pour $F\ne0$.
:::

:::esempio{titolo="Une famille qui change de type"}
Dans la famille $(x-1)^2-4(y+2)^2=t$, lorsque $t>0$ le terme $x$ reste positif après division et que l’hyperbole a un axe transversal horizontal. Lorsque $t<0$ le terme $y$ devient positif, de sorte que l’axe transversal est vertical. Quand $t=0$, la factorisation donne
$$
\big(x-1-2(y+2)\big)\big(x-1+2(y+2)\big)=0 .
$$
Les deux droites traversent $(1,-2)$ et ont des pentes $\pm\dfrac12$. Ils sont aussi les asymptotes des membres de la famille avec $t\ne0$.
:::

:::esempio{titolo="Une famille comportant deux droites parallèles"}
Dans la famille $x^2-4x+3+ty=0$, le seul terme carré est le terme $x$. Si $t\ne0$, la variable $y$ peut être isolée, donnant une parabole. Si $t=0$, l’équation se réduit à une contrainte sur l’abscisse seule.

$$
\begin{aligned}
(x-2)^2-1+ty&=0\\
ty&=1-(x-2)^2 .
\end{aligned}
$$

Pour $t\ne0$, le sommet est $\left(2,\dfrac1t\right)$. La parabole s’ouvre vers le bas pour $t>0$ et vers le haut pour $t<0$. À $t=0$, l’équation devient $(x-2)^2=1$, donc $x=1$ ou $x=3$ à chaque ordre. Les membres des $t=1$ et $t=-1$ sont des reflets dans l’axe $x$ et chacun les rencontre aux mêmes deux points. Les droites verticales pour $t=0$ passent à travers ces deux points.

::grafico{f="1-(x-2)^2;(x-2)^2-1" xmin=-1 xmax=5 ymin=-5 ymax=5 uguale=1 segmenti="1,-4,1,4;3,-4,3,4" punti="1,0;3,0;2,1;2,-1" legenda="y=1-(x-2)^2;y=(x-2)^2-1" titolo="Les deux paraboles correspondent à $t=1$ et $t=-1$. À $t=0$, le lieu géométrique se compose des deux droites verticales en tirets."}
:::

## Mise sous forme canonique

:::teorema{#quadrati titolo="De la forme générale aux coordonnées centrales"}
Avant de terminer le carré, calculez le coefficient du terme quadratique. Pour $A\ne0$,
$$
Ax^2+Dx=A\left(x+\frac{D}{2A}\right)^2-\frac{D^2}{4A}.
$$
Le terme croisé dans le carré élargi doit donner $Dx$. Traitez $Cy^2+Ey$ de la même façon si $C\ne0$. Lorsque les deux carrés sont présents, le centre est $(-\dfrac{D}{2A},-\dfrac{E}{2C})$. Avant de diviser par la droite, calculez la valeur réelle de $R$, car elle détermine à la fois l’échelle des axes et si la courbe est dégénérée.
:::

:::esempio{titolo="Centre et semi-axes d’une ellipse"}
Pour $4x^2+9y^2-8x+36y+4=0$, calculez $4$ et $9$ avant d’ajouter et de soustraire les termes nécessaires pour former les carrés. Ensuite, les contributions constantes sont multipliées par ces mêmes coefficients.
$$
\begin{aligned}
4(x^2-2x)+9(y^2+4y)+4&=0\\
4\big((x-1)^2-1\big)+9\big((y+2)^2-4\big)+4&=0\\
4(x-1)^2+9(y+2)^2&=36\\
\frac{(x-1)^2}{9}+\frac{(y+2)^2}{4}&=1 .
\end{aligned}
$$
Le centre est $(1,-2)$. Les intersections avec la droite horizontale $y=-2$ sont des unités $3$ du centre, et celles avec $x=1$ sont des unités $2$. Les semiaxes sont donc $3$ horizontalement et $2$ verticalement.

::grafico{curve="1+3*cos(t),-2+2*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-6 ymax=3 uguale=1 punti="1,-2,pieno,C;-2,-2;4,-2;1,-4;1,0" segmenti="-2,-2,4,-2;1,-4,1,0" legenda="\dfrac{(x-1)^2}{9}+\dfrac{(y+2)^2}{4}=1" titolo="Les diamètres horizontal et vertical montrent les deux semiaxes."}

:::

:::esempio{titolo="Compléter un seul carré"}
Dans $3x^2-12x+2y+8=0$, ne remplir que le carré impliquant $x$. La variable $y$ reste linéaire, donc elle peut être isolée.
$$
\begin{aligned}
3(x^2-4x)+2y+8&=0\\
3\big((x-2)^2-4\big)+2y+8&=0\\
2y&=4-3(x-2)^2\\
y&=2-\frac32(x-2)^2 .
\end{aligned}
$$
Le sommet est $(2,2)$ et la parabole s’ouvre vers le bas. L’abscisse $2$ fait s’annuler le carré et donne donc la plus grande valeur de $y$.
:::

:::esempio{titolo="Le membre de droite détermine si la courbe existe"}
Dans la famille $x^2+y^2-4x+2y+t=0$, remplir les carrés donne des corrections $-4$ et $-1$. Le résultat est $(x-2)^2+(y+1)^2=5-t$. La paire $(2,-1)$ fait s’annuler les deux carrés à chaque valeur de paramètre et est le centre lorsqu’un cercle existe. Pour $t=1$, le côté droit est $4$ et le rayon est $2$. Pour $t=4$, il est $1$, donc le rayon est coupé de moitié. À $t=5$ il ne reste que $(2,-1)$ et à $t=6$ l’équation nécessiterait une somme négative de carrés. Cet exemple montre pourquoi les carrés sont complétés avant la division par la droite. Avec $t=5$, cette étape se diviserait par zéro et perdrait le cas isolé.
:::

## Intersections de deux courbes

:::teorema{#intersezioni titolo="Points communs comme solutions d’un système"}
Un point commun à deux courbes satisfait aux deux équations. Lorsque chaque équation donne $y$ en fonction de $x$, définissez les coordonnées égales et remplacez ensuite les abscisses résultantes dans l’une des formules originales. Pour les équations implicites, une somme ou une différence peut éliminer un terme alors que l’autre équation reste dans le système. Les coordonnées obtenues doivent satisfaire aux deux équations originales.
:::

:::esempio{titolo="Deux paraboles ouvrant dans des directions opposées"}
Pour $y=x^2$ et $y=2-x^2$, l’équation des coordonnées donne $x^2=2-x^2$. Cela simplifie $2x^2=2$, donc $x=\pm1$. La substitution dans la première équation donne l’ordonnée $1$ dans les deux cas. Les points communs sont $(-1,1)$ et $(1,1)$. Entre ces deux abscisses, le graphique de $y=2-x^2$ est supérieur à $y=x^2$, car la différence $2(1-x^2)$ est positive pour $|x|<1$.

::grafico{f="x^2;2-x^2" xmin=-2.5 xmax=2.5 ymin=-2 ymax=4 uguale=1 punti="-1,1,pieno,A;1,1,pieno,B" titolo="Les paraboles se croisent aux $A=(-1,1)$ et $B=(1,1)$."}

:::

:::esempio{titolo="Éliminer les carrés entre deux cercles"}
Pour $x^2+y^2=5$ et $(x-2)^2+y^2=5$, étendre la deuxième équation comme $x^2-4x+4+y^2=5$. Soustraire la première donne $-4x+4=0$. Ainsi, chaque point commun a $x=1$. Substituer dans la première équation quitte $y^2=4$ et donne $(1,2)$ et $(1,-2)$. La droite $x=1$ contient les deux points, mais le système impose également l’équation du cercle et sélectionne seulement ces deux coordonnées.
:::

:::esempio{titolo="Intersections d’un cercle et d’une hyperbole"}
Déterminer les points communs de $x^2+y^2=5$ et $x^2-y^2=3$. Les équations ont les mêmes termes carrés, avec des signes opposés pour le terme $y$. Leur somme et leur différence déterminent les carrés des coordonnées séparément.
$$
\begin{aligned}
2x^2&=5+3=8,\qquad x^2=4,\\
2y^2&=5-3=2,\qquad y^2=1 .
\end{aligned}
$$
L’abscisse peut être $-2$ ou $2$, et l’ordonné $-1$ ou $1$. Les signes sont indépendants, car remplacer n’importe quelle paire donne $4+1=5$ et $4-1=3$. Il y a quatre intersections, deux par branche d’hyperbole. Ne garder que des paires avec des signes correspondants perdrait $(2,-1)$ et $(-2,1)$, bien que les deux satisfont aux mêmes conditions. La figure vérifie le nombre en montrant une symétrie entre les deux axes.

::grafico{f="sqrt(x^2-3);-sqrt(x^2-3)" curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.283185307" xmin=-3.5 xmax=3.5 ymin=-3.5 ymax=3.5 uguale=1 punti="-2,1,pieno,A;2,1,pieno,B;-2,-1,pieno,C;2,-1,pieno,D" legenda="y=\sqrt{x^2-3};y=-\sqrt{x^2-3};x^2+y^2=5" titolo="Les quatre points communs forment un rectangle avec des côtés parallèles aux axes."}
:::

## Tangence et paramètres

:::teorema{#tangenza titolo="Racine et point de tangence répétés"}
Pour trouver une tangente dans une famille de droites, remplacez la droite dans l’équation conique. Si l’équation d’intersection est quadratique et que le conique n’est pas dégénéré, une racine répétée identifie le point de tangence. Déterminer les valeurs de paramètre en réglant $\Delta=0$ et substituez la racine dans l’équation de droite. Cela donne le point de tangence ainsi que la droite tangente.
:::

:::esempio{titolo="Tangent à une parabole avec pente fixe"}
Pour $y=x^2$ et $y=2x+q$, le système donne $x^2-2x-q=0$. Le coefficient de $x^2$ est $1$ pour chaque $q$, donc le discriminant s’applique.
$$
\Delta=(-2)^2-4(1)(-q)=4+4q=0
\qquad\Longrightarrow\qquad q=-1.
$$
A cette valeur, l’équation devient $(x-1)^2=0$. Le point de contact est $(1,1)$ et la tangente est $y=2x-1$. Comme $x^2-(2x-1)=(x-1)^2\geq0$, la parabole reste au-dessus de la tangente et n’a la même ordonnée qu’au point calculé.
:::

:::attenzione
La condition $\Delta=0$ nécessite un coefficient quadratique non nul. Pour $x^2-y^2=1$ et $y=x+1$, le terme quadratique s’annule, laissant $-2x-1=1$. La seule intersection est $(-1,0)$, mais la droite a une pente $1$ et est parallèle à un asymptote. La tangente au sommet est la droite verticale $x=-1$. Il est donc nécessaire de déterminer le degré de l’équation avant de compter les racines.
:::

::::teorema{titolo="Étudier la tangence à une parabole en complétant le carré"}
Pour la parabole $y=x^2$ et une pente fixe $m$, la tangente est $y=mx-\dfrac{m^2}{4}$ et touche la courbe à abscisse $\dfrac m2$. Cette formule donne la droite sans calculer le discriminant.

:::dimostrazione
La différence entre les coordonnées de $y=x^2$ et $y=mx+q$ peut être écrite comme suit :
$$
x^2-mx-q=\left(x-\frac m2\right)^2-\left(q+\frac{m^2}{4}\right).
$$
Un seul point commun avec une racine répétée se produit lorsque le terme soustrait du carré est zéro. Par conséquent, $q=-\dfrac{m^2}{4}$ et la racine est $x=\dfrac m2$. Si $q+\dfrac{m^2}{4}$ est positif, il y a deux racines distinctes. Si elle est négative, la différence d’ordonnée reste positive et la droite reste en dessous de la parabole.
:::
::::

:::esempio
Pour $m=2$, la tangente est $y=2x-1$. L’intersection de $-1$ à $0$ donne $(0,0)$ et $(2,4)$. La réduire de $-1$ à $-2$ ne donne aucun point commun car le carré $(x-1)^2$ devrait égaler $-1$. Les trois droites sont parallèles, donc seul leur déplacement vertical détermine le nombre d’intersections.

::grafico{f="x^2;2*x-1;2*x" xmin=-2 xmax=3.5 ymin=-3 ymax=6 uguale=1 punti="1,1,pieno,T;0,0;2,4" segmenti="-0.5,-3,3.5,5" legenda="y=x^2;y=2x-1;y=2x" titolo="La tangente passe par $T=(1,1)$. La droite parallèle supérieure est une droite sécante, et la droite en tirets inférieure manque la courbe."}
:::

## Lieux géométriques et distances<span id="loci-et-distances"></span>

:::teorema{#luoghi titolo="Écrire une équation pour une condition de distance"}
Pour trouver un lieu géométrique, assignez les coordonnées $(x,y)$ au point variable et écrivez les distances pertinentes. Les longueurs égales ont des carrés égaux. Inversement, deux longueurs avec des carrés égaux sont égales parce que les deux sont non négatives. On peut ainsi éliminer les racines carrées des égalités de distances sans introduire de points parasites.
:::

:::esempio{titolo="Points équidistants de deux points fixes"}
Pour $A=(-2,0)$ et $B=(4,0)$, la condition $PA=PB$ et la formule de distance donnent
$$
\begin{aligned}
(x+2)^2+y^2&=(x-4)^2+y^2\\
x^2+4x+4&=x^2-8x+16\\
12x&=12\\
x&=1 .
\end{aligned}
$$
Les carrés s’annulent parce qu’ils ont les mêmes coefficients. Le lieu géométrique est une droite perpendiculaire à $AB$ à son point médian $(1,0)$. Chaque point de cette droite satisfait à l’égalité des carrés et donc des distances elles-mêmes.
:::

:::esempio{titolo="Distance entre un point et une droite"}
Les points équidistants de $F=(0,2)$ et de la droite $y=-2$ satisfont à $\sqrt{x^2+(y-2)^2}=|y+2|$. La valeur absolue mesure la distance par rapport à la droite même pour les points situés en dessous. Le passage au carré donne
$$
\begin{aligned}
x^2+(y-2)^2&=(y+2)^2\\
x^2+y^2-4y+4&=y^2+4y+4\\
x^2&=8y .
\end{aligned}
$$
C’est la parabole avec le sommet $(0,0)$ et un axe vertical. Le point $(4,2)$ se trouve sur la courbe. Il s’agit d’unités $4$ du foyer et de la directrice, comme le lieu géométrique le requiert.

::grafico{f="x^2/8;-2" xmin=-6 xmax=6 ymin=-4 ymax=6 uguale=1 punti="0,0,pieno,V;0,2,pieno,F;4,2,pieno,P;4,-2,pieno,H" segmenti="0,2,4,2;4,2,4,-2" legenda="y=\dfrac{x^2}{8};y=-2" titolo="Les segments $FP$ et $PH$ ont tous deux une longueur $4$."}

:::

:::esempio{titolo="Points équidistants de deux droites parallèles"}
Soient $r$ et $s$ les droites $y=1$ et $y=5$. Un point $P=(x,y)$ a des distances $|y-1|$ et $|y-5|$, car les segments perpendiculaires à ces droites sont verticaux. Comme les deux distances sont non négatives, leur égalité en est préservée.
$$
\begin{aligned}
(y-1)^2&=(y-5)^2\\
y^2-2y+1&=y^2-10y+25\\
8y&=24\\
y&=3 .
\end{aligned}
$$
L’abscisse reste libre, donc le lieu géométrique est la droite horizontale entière à mi-chemin entre eux. Chaque point de cette droite est en effet $2$ unités de chaque droite donnée. Le même raisonnement s’applique aux droites horizontales distinctes $y=u$ et $y=v$ en changeant les constantes. Le lieu géométrique a toujours coordonné $\dfrac{u+v}{2}$. Pour des droites verticales distinctes, la même relation existe entre les abscisses.
:::
