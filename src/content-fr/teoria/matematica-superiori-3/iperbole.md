---
titolo: "Hyperboles et fonctions homographiques"
sommario: "La différence des distances aux foyers permet d’établir l’équation d’une hyperbole. La forme réduite permet d’en déterminer les sommets, les asymptotes et les points d’intersection avant d’aborder les fonctions homographiques."
---

## Différence de distances

:::definizione{#definizione titolo="Définition en termes de foyers"}
Soient $F_1$ et $F_2$ deux points distincts, appelés **les domaines**, à la distance $2c$ l’un de l’autre. Pour un $a$ fixe avec $0<a<c$, une **hyperbole** est l’ensemble des points $P$ satisfaisant
$$
|PF_1-PF_2|=2a.
$$
Si $PF_1-PF_2=2a$, le point est plus proche de $F_2$. Si $PF_1-PF_2=-2a$, il est plus proche de $F_1$. Les deux signes déterminent le **deux branches**. Le bisecteur perpendiculaire de $F_1F_2$ les sépare parce que chaque point de cette droite a une différence de distance de zéro.
:::

:::esempio{titolo="Localisation d’une branche à partir des distances"}
Soit $F_1=(-5,0)$ et $F_2=(5,0)$. Le point $P=(3,0)$ est $8$ des unités $F_1$ et $2$ de $F_2$, donc il appartient à l’hyperbole avec $2a=6$ constant. Les distances sont inversées pour $Q=(-3,0)$, qui se trouve sur l’autre branche. Le point $R=(5,\frac{16}{3})$ est également sur la première branche. Sa distance de $F_2$ est $\dfrac{16}{3}$ et sa distance de $F_1$ est
$$
\sqrt{10^2+\left(\frac{16}{3}\right)^2}
=\sqrt{\frac{900+256}{9}}=\frac{34}{3}.
$$
La différence est de $\dfrac{34}{3}-\dfrac{16}{3}=6$, donc $R$ et $P$ répondent à la même condition malgré des distances différentes des foyers.

::grafico{f="4*sqrt(x^2-9)/3;-4*sqrt(x^2-9)/3" xmin=-8 xmax=8 ymin=-6 ymax=8 uguale=1 punti="-5,0,pieno,F_1;5,0,pieno,F_2;3,0,pieno,P;-3,0,pieno,Q;5,5.333333333,pieno,R" segmenti="-5,0,5,5.333333333;5,0,5,5.333333333" legenda="y=\dfrac{4}{3}\sqrt{x^2-9};y=-\dfrac{4}{3}\sqrt{x^2-9}" titolo="Les segments $RF_1$ et $RF_2$ ont des longueurs différentes, avec une différence de $6$."}

:::

:::attenzione
La différence absolue est au plus $2c$, par l’inégalité de triangle appliquée à $P,F_1,F_2$. Si $2a>2c$, le lieu est vide. Lorsque $2a=2c$, le lieu géométrique se compose de deux rayons sur la droite à travers les foyers, s’étendant vers l’extérieur du segment et incluant ses paramètres. Lorsque $a=0$, le lieu géométrique est le bissectrice perpendiculaire du segment entre les foyers. Ces cas de limites expliquent pourquoi la définition exige $0<a<c$.
:::

:::esempio{titolo="Lecture d’une différence signée"}
Sur la droite à travers les foyers $F_1=(-5,0)$ et $F_2=(5,0)$, un point avec abscisse $-5\leq x\leq5$ a des distances $x+5$ et $5-x$. Leur différence, prise dans l’ordre $PF_1-PF_2$, est donc $2x$. La condition $|2x|=6$ donne les points $(-3,0)$ et $(3,0)$. En dehors du segment qui rejoint les foyers, la différence absolue est toujours $10$, car le segment vers le foyer plus lointain contient l’ensemble du segment $F_1F_2$. Cela explique à la fois les sommets et la restriction sur la constante $2a$. Ces observations aident également à résoudre le problème inverse. Si une courbe avec ces foyers a un sommet d’abscisse $4$, sa semi-axe transversale est $4$ et la constante dans sa définition est $8$.

::grafico{xmin=-7 xmax=7 ymin=-1.5 ymax=2 uguale=1 punti="-5,0,pieno,F_1;5,0,pieno,F_2;-3,0,pieno,V_1;3,0,pieno,V_2" segmenti="3,0,-5,0;3,0,5,0" titolo="Le long de la droite focale, $V_2$ est $8$ unités de $F_1$ et $2$ unités de $F_2$."}

:::

## Équations réduites et sommets

::::teorema{#assi titolo="Équation d’une hyperbole centrée sur l’origine"}
Avec les foyers $(-c,0)$ et $(c,0)$, définissez $b^2=c^2-a^2$. Le **semi-axe transversal** $a$ est la distance entre le centre et chaque sommet. Le nombre $b$, appelé **semi-axis conjugués**, détermine les pentes des asymptotes avec $a$. L’équation est
$$
\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,
\qquad a,b>0.
$$
Définissez $y=0$ pour trouver les sommets car la droite à travers les foyers rencontre les branches à ces points. Si les foyers se trouvent plutôt sur l’axe $y$, la forme est $\dfrac{y^2}{a^2}-\dfrac{x^2}{b^2}=1$ et les sommets sont $(0,\pm a)$. L’orientation est déterminée par le **terme positif**, même lorsque son dénominateur est le plus petit.

:::dimostrazione
Écrire $d_1$ et $d_2$ pour les distances de $(-c,0)$ et $(c,0)$. Sur la branche droite, $d_1-d_2=2a$. Les carrés des deux distances donnent
$$
\begin{aligned}
2a(d_1+d_2)&=d_1^2-d_2^2\\
&=(x+c)^2+y^2-(x-c)^2-y^2\\
&=4cx .
\end{aligned}
$$
Soustraire $d_1-d_2=2a$ de $d_1+d_2=\dfrac{2cx}{a}$ et diviser par $2$ pour obtenir $d_2=\dfrac{cx}{a}-a$. Comme $d_2^2=(x-c)^2+y^2$, il s’ensuit que
$$
\begin{aligned}
\frac{c^2x^2}{a^2}-2cx+a^2&=x^2-2cx+c^2+y^2\\
\frac{c^2-a^2}{a^2}x^2-y^2&=c^2-a^2\\
\frac{x^2}{a^2}-\frac{y^2}{b^2}&=1.
\end{aligned}
$$
Inversement, l’équation standard implique $|x|\geq a$. Pour $x\geq a$, nous avons $\dfrac{cx}{a}\geq c>a$. Substituer $y^2=b^2(\dfrac{x^2}{a^2}-1)$ dans les deux formules de distance donne
$$
d_1^2=\left(\frac{cx}{a}+a\right)^2,
\qquad
d_2^2=\left(\frac{cx}{a}-a\right)^2.
$$
Les deux expressions étant au carré sont positives, de sorte que les distances sont $\dfrac{cx}{a}+a$ et $\dfrac{cx}{a}-a$. Leur différence est $2a$. La réflexion à travers l’axe $y$ échange les distances et donne l’autre branche, avec la même différence absolue.
:::
::::

:::esempio{titolo="Orientation et symétrie"}
La division $9y^2-4x^2=36$ par $36$ donne $\dfrac{y^2}{4}-\dfrac{x^2}{9}=1$. Par conséquent, $a=2$, $b=3$, et les sommets sont $(0,2)$ et $(0,-2)$. La substitution $x\mapsto -x$ préserve l’équation et map chaque branche à elle-même. La substitution $y\mapsto -y$ échange les deux branches. La combinaison des deux réflexions donne une symétrie à travers l’origine.
:::

:::esempio{titolo="Forme verticale et bande vide"}
Pour l’exemple $9y^2-4x^2=36$, résoudre l’ordonnée en fonction de $x$. A chaque abscisse, cela donne une valeur positive et une valeur négative.

$$
\begin{aligned}
9y^2&=36+4x^2\\
y^2&=4+\frac{4x^2}{9}\\
y&=\pm2\sqrt{1+\frac{x^2}{9}}.
\end{aligned}
$$

Comme $y^2\geq4$, les deux branches sont entièrement situées dans les demi-plans $y\geq2$ et $y\leq-2$. Le signe de $y$ identifie donc la branche. Par exemple, à $x=3$, les points sont $(3,2\sqrt2)$ et $(3,-2\sqrt2)$, sur différentes branches. Le point $(3,0)$ est le point médian du côté droit du rectangle de référence, mais il donne $-36$ au lieu de $36$ sur le côté gauche. Ce calcul distingue les points utilisés pour construire le rectangle des sommets de la courbe.

::grafico{f="2*sqrt(1+x^2/9);-2*sqrt(1+x^2/9)" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="0,2,pieno,V_1;0,-2,pieno,V_2;3,2.8284271247,pieno,P;3,-2.8284271247,pieno,Q;3,0,vuoto" segmenti="3,-2.8284271247,3,2.8284271247" legenda="y=2\sqrt{1+\dfrac{x^2}{9}};y=-2\sqrt{1+\dfrac{x^2}{9}}" titolo="La droite verticale $x=3$ rencontre les deux branches, tandis que la bande entre les hauteurs $-2$ et $2$ ne contient aucun point de la courbe."}

:::

## Foyers et excentricité<span id="focis-et-excentricité"></span>

:::teorema{#fuochi titolo="Distance focale et excentricité"}
Chaque foyer est à distance $c=\sqrt{a^2+b^2}$ du centre. Pour les branches horizontales, les foyers sont $(\pm c,0)$ et pour les branches verticales, ils sont $(0,\pm c)$. Le rapport $e=\dfrac{c}{a}$ est le **excentricité**. Comme $b^2>0$, nous avons $c>a$ et donc $e>1$. Multiplier toutes les longueurs par le même facteur positif laisse le rapport inchangé, donc il décrit la forme de l’hyperbole indépendamment de son échelle.
:::

:::esempio{titolo="Récupération des semi-axes à partir des données focales"}
Les foyers sont $(0,-5)$ et $(0,5)$, et la différence absolue entre les distances est $8$. La distance entre les foyers donne $2c=10$ et la différence donne $2a=8$. Ainsi
$$
\begin{aligned}
c&=5,\qquad a=4,\\
b^2&=c^2-a^2=25-16=9,\\
e&=\frac54,\qquad \frac{y^2}{16}-\frac{x^2}{9}=1.
\end{aligned}
$$
Le terme $y$ est positif parce que les foyers sont sur l’axe vertical. Le nombre $8$ est le double de la semi-axe transversale. La distance entre les foyers est $10$. Ensemble, ces données déterminent la position des sommets et la largeur des branches ouvertes.
:::

:::osservazione
Comme $c^2=a^2+b^2$, nous avons $e^2=1+\dfrac{b^2}{a^2}$. Avec $a$ fixe, l’augmentation de $e$ augmente $b$ et change les pentes des asymptotes. Par exemple, $a=3$ et $e=\sqrt2$ donnent $b^2=9$, tandis que $a=3$ et $e=\dfrac53$ donnent $b^2=16$. La même distance entre les sommets et le centre peut donc donner différentes formes.
:::

:::esempio{titolo="Corde passant par un foyer"}
Pour une hyperbole d’axe horizontal, la droite verticale passant par le foyer de droite a pour équation $x=c$. En substituant la relation $c^2=a^2+b^2$, on obtient les ordonnées des extrémités de la corde passant par ce foyer.

$$
\begin{aligned}
\frac{y^2}{b^2}&=\frac{c^2}{a^2}-1
=\frac{b^2}{a^2}\\
y&=\pm\frac{b^2}{a}.
\end{aligned}
$$

L’accord est long de $\dfrac{2b^2}{a}$. Pour $a=4$ et $b=3$, le foyer est $F=(5,0)$ et les deux ordonnées sont $\pm\dfrac94$. Le foyer est le milieu de la corde, donc chaque extrémité est à $\dfrac94$ unités de $F$. Le critère supérieur est $\sqrt{10^2+(\dfrac94)^2}=\dfrac{41}{4}$ unités de la mise au point gauche. La différence de distance est de $\dfrac{41}{4}-\dfrac94=8=2a$, qui vérifie également la définition focale. La différence focale est donc distincte de la longueur de la corde, qui est $\dfrac92$ dans cet exemple.

::grafico{f="3*sqrt(x^2-16)/4;-3*sqrt(x^2-16)/4" xmin=-7 xmax=8 ymin=-5 ymax=5 uguale=1 punti="-4,0;4,0;5,0,pieno,F;5,2.25,pieno,A;5,-2.25,pieno,B" segmenti="5,-2.25,5,2.25" legenda="y=\dfrac34\sqrt{x^2-16};y=-\dfrac34\sqrt{x^2-16}" titolo="Le foyer $F$ est le milieu de la corde verticale dont les extrémités ont pour ordonnées $\pm\dfrac94$."}

:::

## Asymptotes et rectangle de référence

::::teorema{#asintoti titolo="Asymptotes d’hyperboles centrés"}
Pour une hyperbole avec un axe transversal horizontal, les extrémités des branches s’approchent des droites $y=\pm\dfrac{b}{a}x$. Ce sont les diagonales du rectangle avec les coins $(\pm a,\pm b)$. En forme verticale, le rectangle est de $2b$ de largeur et de $2a$ de hauteur, de sorte que les pentes sont de $\pm\dfrac{a}{b}$. Dans les deux cas, la pente absolue est la moitié verticale divisée par la moitié horizontale.

:::dimostrazione
Pour $x\geq a$, l’ordonnée supérieure est $y=\dfrac{b}{a}\sqrt{x^2-a^2}$. L’écart vertical entre la droite ascendante et la partie de la courbe est positif. Multiplier par le conjugué donne
$$
\begin{aligned}
\frac{b}{a}x-\frac{b}{a}\sqrt{x^2-a^2}
&=\frac{b}{a}\left(x-\sqrt{x^2-a^2}\right)\\
&=\frac{ab}{x+\sqrt{x^2-a^2}} .
\end{aligned}
$$
Comme $x$ grandit sans lien, le dénominateur grandit sans lien et l’écart approche de zéro. La symétrie donne les trois autres parties de la courbe, deux pour chaque droite. Le déplacement des coordonnées transforme le boîtier horizontal en boîtier vertical et remplace les pentes par leurs réciproques.
:::
::::

:::esempio{titolo="Croquis du graphique à partir des diagonales"}
Pour $\dfrac{x^2}{9}-\dfrac{y^2}{4}=1$, le rectangle s’étend de $x=-3$ à $x=3$ et de $y=-2$ à $y=2$. La diagonale montante passe par le centre et $(3,2)$, de sorte que sa pente est $\dfrac{2}{3}$. Les sommets sont $(\pm3,0)$, et de là les branches s’approchent des diagonales étendues. Au point $x=6$, le point supérieur a un ordre $2\sqrt3$, tandis que la droite montante a un ordre $4$. L’écart vertical est toujours positif, comme le prédit l’expression rationalisée.

::grafico{f="2*sqrt(x^2-9)/3;-2*sqrt(x^2-9)/3;2*x/3;-2*x/3" xmin=-8 xmax=8 ymin=-6 ymax=6 uguale=1 punti="-3,0,pieno,V_1;3,0,pieno,V_2" segmenti="-3,-2,3,-2;3,-2,3,2;3,2,-3,2;-3,2,-3,-2;6,3.464101615,6,4" legenda="y=\dfrac{2}{3}\sqrt{x^2-9};y=-\dfrac{2}{3}\sqrt{x^2-9};y=\dfrac23x;y=-\dfrac23x" titolo="Le rectangle donne les pentes des diagonales, tandis que les sommets sont sur les branches."}

:::

:::esempio{titolo="Mêmes asymptotes et différents axes transversaux"}
Considérer les $\dfrac{x^2}{9}-\dfrac{y^2}{4}=1$ et $\dfrac{y^2}{4}-\dfrac{x^2}{9}=1$. Les deux dénominateurs restent avec les mêmes coordonnées, de sorte que le rectangle de référence reste le même. Pour les deux équations, les diagonales sont $y=\pm\dfrac23x$. Dans le premier cas, le terme positif est celui en $x$ et les sommets se situent sur l’axe $x$, à $3$ unités du centre. Dans le second cas, le terme positif est celui en $y$ et les sommets se situent sur l’axe $y$, à $2$ unités du centre.

La même paire de droites limite donc deux paires distinctes de régions. La reconstruction de l’hyperbole de ses asymptotes seuls laisse encore son orientation et son échelle à déterminer. Par exemple, dans le cas horizontal, la pente $\dfrac23$ fixe le rapport $\dfrac ba$, mais $a=3$, $b=2$ et $a=6$, $b=4$ donnent les mêmes droites. Un sommet ou un autre point connu peut déterminer l’échelle.

::grafico{f="2*sqrt(x^2-9)/3;-2*sqrt(x^2-9)/3;2*sqrt(1+x^2/9);-2*sqrt(1+x^2/9)" xmin=-7 xmax=7 ymin=-6 ymax=6 uguale=1 punti="-3,0;3,0;0,2;0,-2" segmenti="-7,-4.666666667,7,4.666666667;-7,4.666666667,7,-4.666666667" legenda="y=\dfrac23\sqrt{x^2-9};y=-\dfrac23\sqrt{x^2-9};y=2\sqrt{1+\dfrac{x^2}{9}};y=-2\sqrt{1+\dfrac{x^2}{9}}" titolo="Les mêmes diagonales séparent les branches horizontales et verticales."}

:::

## Points, droites et intersections

:::teorema{#punti titolo="Sections verticales et horizontales"}
Pour trouver les points avec abscisse $s$ sur une hyperbole horizontale, remplacer $x=s$ pour obtenir $y^2=b^2(\dfrac{s^2}{a^2}-1)$. Le signe de la droite détermine le nombre de points.

- Si $|s|<a$, le côté droit est négatif et il n’y a pas d’intersection.
- Si $|s|=a$, la seule coordonnée est $0$ et le point est un sommet.
- Si $|s|>a$, les deux coordonnées ont des signes opposés et les points sont situés sur la même branche.

Une droite horizontale $y=t$ donne à la place $x^2=a^2(1+\dfrac{t^2}{b^2})>0$. Dans ce cas, il y a un point sur chaque branche à chaque hauteur. Les points peuvent être trouvés à partir de l’équation ou vus où la droite traverse le graphique.
:::

:::esempio{titolo="Un accord vertical et sa longueur"}
Considérer l’hyperbole $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$ et la droite $x=5$. Comme $5>3$, nous attendons deux points sur la branche droite. Substituer l’abscisse donne
$$
\begin{aligned}
\frac{y^2}{16}&=\frac{25}{9}-1=\frac{16}{9}\\
y^2&=\frac{256}{9}\\
y&=\pm\frac{16}{3}.
\end{aligned}
$$
Les points ont la même abscisse, donc leur distance est la différence entre leurs coordonnées, $\dfrac{32}{3}$. Le segment qui les rejoint est un **accord** de l’hyperbole avec le point médian $(5,0)$.

::grafico{f="4*sqrt(x^2-9)/3;-4*sqrt(x^2-9)/3" xmin=-6 xmax=7 ymin=-7 ymax=7 uguale=1 punti="5,5.333333333,pieno,A;5,-5.333333333,pieno,B;-3,0;3,0" segmenti="5,-5.333333333,5,5.333333333" legenda="y=\dfrac43\sqrt{x^2-9};y=-\dfrac43\sqrt{x^2-9}" titolo="Le chord $AB$ se trouve sur la branche droite et a une longueur $\dfrac{32}{3}$."}

:::

:::attenzione
Pour une droite inclinée, remplacer $y=mx+q$ et vérifier le degré de l’équation résultante. Par exemple, avec $x^2-y^2=1$ et $y=x+1$, les termes $x^2$ s’annulent et $-2x-1=1$ reste. Le seul point est $(-1,0)$. La droite est parallèle à un asymptote et sa seule intersection provient d’une équation linéaire. La tangente au sommet $(-1,0)$ est la droite verticale $x=-1$.
:::

::::teorema{titolo="Secants à travers le centre"}
Une droite $y=mx$ à travers le centre d’une hyperbole horizontale rencontre les branches à deux points si $|m|<\dfrac ba$. Lorsque $|m|\geq\dfrac ba$ il n’y a pas de points communs. Ce critère classe les droites à travers l’origine sans trouver d’abord des coordonnées.

:::dimostrazione
Substituer l’ordonnée de la droite dans l’équation de l’hyperbole donne
$$
x^2\left(\frac{1}{a^2}-\frac{m^2}{b^2}\right)=1.
$$
Le coefficient de $x^2$ doit être positif pour un carré égal à un nombre positif. Cela équivaut à $m^2<\dfrac{b^2}{a^2}$. Les deux racines ont des signes opposés et donnent des points sur différentes branches. A égalité, le côté gauche est zéro pour chaque $x$, de sorte qu’aucun asymptote ne rencontre la courbe. Pour les pentes de plus grande ampleur, le côté gauche est toujours non positif.
:::
::::

:::esempio{titolo="Une droite sécante et une droite sans point commun avec la courbe"}
Pour $x^2-y^2=4$, la droite $y=\dfrac{x}{2}$ donne $\dfrac34x^2=4$, donc $x=\pm\dfrac{4}{\sqrt3}$ et $y=\pm\dfrac{2}{\sqrt3}$, avec des signes correspondants. La droite $y=2x$ donne plutôt $-3x^2=4$, qui n’a pas de vraies solutions. Le même résultat est la comparaison entre les deux pentes et la pente absolue de $1$.

::grafico{f="sqrt(x^2-4);-sqrt(x^2-4);x/2;2*x" xmin=-5 xmax=5 ymin=-5 ymax=5 uguale=1 punti="-2,0;2,0;-2.309401077,-1.154700538,pieno,A;2.309401077,1.154700538,pieno,B" legenda="y=\sqrt{x^2-4};y=-\sqrt{x^2-4};y=\dfrac x2;y=2x" titolo="La droite de plus faible pente coupe les deux branches"}
:::

## Hyperboles équilatères<span id="hyperboles-rectangulaires"></span>

:::definizione{#equilatera titolo="Asymptotes perpendiculaires et produits constants"}
Une hyperbole est **rectangulaire** si les deux semi-axes ont des longueurs égales. Les pentes de ses asymptotes sont alors $\pm1$, de sorte que les droites sont perpendiculaires. Utiliser les asymptotes comme les nouveaux axes donne la forme $uv=K$, avec $K\ne0$. Par exemple, pour $x^2-y^2=a^2$, nous pouvons choisir $u=\dfrac{x+y}{\sqrt2}$ et $v=\dfrac{x-y}{\sqrt2}$. Les coordonnées sont mesurées selon deux directions perpendiculaires à l’aide de la même échelle, et leur produit est
$$
uv=\frac{(x+y)(x-y)}{2}=\frac{a^2}{2}.
$$
Dans les coordonnées $x,y$ basées sur les asymptotes, la forme $xy=K$ est équivalent à $y=\dfrac{K}{x}$ pour $x\ne0$. Si $K>0$, les coordonnées ont le même signe et les branches se trouvent dans les premier et troisième quadrants. Si $K<0$, les signes sont opposés et les branches sont dans les deuxième et quatrième quadrants.
:::

:::esempio{titolo="Un point détermine le produit"}
Pour une hyperbole rectangulaire avec les axes de coordonnées comme asymptotes, le point $P=(-2,3)$ donne $K=(-2)\cdot3=-6$. La courbe est donc $xy=-6$. La projection de $P$ sur les deux axes donne un rectangle avec des longueurs latérales $2$ et $3$. Pour tout autre point de la courbe, les longueurs latérales sont $|x|$ et $|y|$, et la surface reste $|xy|=6$. L’équation peut donc être interprétée comme une condition de surface constante.
:::

:::osservazione
Pour $xy=-6$, les points $(-2,3)$ et $(-3,2)$ ont le même produit et reposent sur la même branche. Les rectangles correspondants avec côtés parallèles aux axes ont tous deux une surface $6$. La distance par rapport à l’origine varie. Par exemple, $(-1,6)$ satisfait toujours à l’équation, mais est des unités $\sqrt{1+36}=\sqrt{37}$ de l’origine, tandis que $(-2,3)$ est des unités $\sqrt{13}$. Un produit constant fixe la surface des rectangles tout en permettant de varier les distances par rapport à l’origine. Le rayon le long de $y=-x$ rencontre cette branche à $x=-\sqrt6$, où les deux côtés du rectangle ont une longueur $\sqrt6$. À ce stade, le rectangle est un carré.

::grafico{f="-6/x" xmin=-6 xmax=6 ymin=-5 ymax=6 uguale=1 punti="-2,3,pieno,P;-3,2,pieno,Q" segmenti="-2,0,-2,3;-2,3,0,3;-3,0,-3,2;-3,2,0,2" legenda="y=-\dfrac6x" titolo="Les rectangles déterminés par $P$ et $Q$ ont des longueurs latérales et une surface égale."}
:::

## Hyperboles obtenues par translation

:::teorema{#traslata titolo="Appliquer une translation au centre, aux sommets et aux asymptotes"}
Pour placer le centre à $C=(h,k)$, mesurez les coordonnées relatives à $C$. Ainsi $x-h$ remplace $x$ et $y-k$ remplace $y$ dans l’équation centrée à l’origine. En particulier, la forme horizontale devient
$$
\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,
\qquad
y-k=\pm\frac{b}{a}(x-h) .
$$
La deuxième formule donne les deux droites à travers $C$ avec les pentes originales. Les sommets sont $(h\pm a,k)$ et les foyers sont $(h\pm c,k)$. Une translation préserve toutes les distances, elle préserve également $a$, $b$, $c$, et l’excentricité. Pour la forme verticale, échangez les rôles des coordonnées relatives et placez les sommets et les foyers sur la droite $x=h$.
:::

:::esempio{titolo="Trouver le centre en complétant la place"}
Considérer $4x^2-9y^2-8x-36y-68=0$. Facteurr le coefficient de chaque paire de termes dans la même variable, y compris le signe de $-9$. Puis, remplissez les carrés.
$$
\begin{aligned}
4(x^2-2x)-9(y^2+4y)&=68\\
4\big((x-1)^2-1\big)-9\big((y+2)^2-4\big)&=68\\
4(x-1)^2-9(y+2)^2&=36\\
\frac{(x-1)^2}{9}-\frac{(y+2)^2}{4}&=1 .
\end{aligned}
$$
Cela donne $C=(1,-2)$ et $a=3$. Les sommets sont $(-2,-2)$ et $(4,-2)$. Les asymptotes sont $y+2=\pm\dfrac23(x-1)$, donc déplacer le centre change les ordonnées à l’origine des droites et préserve leurs pentes.
:::

:::esempio{titolo="Retrouver le centre à partir des asymptotes"}
Considérer une hyperbole horizontale avec des asymptotes $y=2x+1$ et $y=-2x+9$. Les droites se rencontrent là où $2x+1=-2x+9$. Cela donne $x=2$ et $y=5$, donc le centre est $(2,5)$. La pente absolue donne $\dfrac ba=2$. Supposons que l’hyperbole passe également par $P=(5,5)$. Comme $P$ a la même ordonnée que le centre, le terme négatif s’annule et $P$ est un sommet. Son abscisse diffère par $3$, donc $a=3$ et $b=6$.

$$
\frac{(x-2)^2}{9}-\frac{(y-5)^2}{36}=1 .
$$

L’état du point fixe l’échelle des deux longueurs. Pour vérifier les deux pentes, écrivez $y-5=\pm2(x-2)$ et étendez chaque cas. Ceci reproduit les deux droites originales, à la fois par $(2,5)$.

::grafico{f="5+2*sqrt((x-2)^2-9);5-2*sqrt((x-2)^2-9);2*x+1;-2*x+9" xmin=-5 xmax=9 ymin=-7 ymax=16 uguale=1 punti="2,5,vuoto,C;-1,5;5,5,pieno,P" legenda="y=5+2\sqrt{(x-2)^2-9};y=5-2\sqrt{(x-2)^2-9};y=2x+1;y=-2x+9" titolo="Le centre est l’intersection des droites. La distance horizontale entre $C$ et $P$ détermine l’échelle."}
:::

## Fonctions homographiques

::::teorema{#omografica titolo="Forme obtenue par translation de la fonction inverse"}
Soit $a,b,c,d$ les coefficients de $f(x)=\dfrac{ax+b}{cx+d}$, avec $c\ne0$. Son domaine est donné par $cx+d\ne0$. Si $ad-bc\ne0$, l’équation du graphique est équivalente à
$$
(x-h)(y-k)=K,\qquad
h=-\frac dc,\qquad k=\frac ac,\qquad K=\frac{bc-ad}{c^2}.
$$
Le graphique est donc une hyperbole rectangulaire centrée à $(h,k)$ avec des asymptotes $x=h$ et $y=k$. Le domaine exclut $h$ et l’image exclut $k$. Le signe de $K$ détermine quelles régions par rapport aux asymptotes contiennent les deux branches.

:::dimostrazione
Pour séparer la partie constante, écrivez le numérateur comme un multiple du dénominateur plus une constante. Pour $x\ne-\dfrac dc$, ceci donne
$$
\begin{aligned}
\frac{ax+b}{cx+d}
&=\frac{\frac ac(cx+d)+b-\frac{ad}{c}}{cx+d}\\[4pt]
&=\frac ac+\frac{bc-ad}{c^2}\,\frac{1}{x+\frac dc}.
\end{aligned}
$$
Multiplier $y-\dfrac ac$ par $x+\dfrac dc$ laisse la constante $K$. Comme $K\ne0$, le produit ne peut pas être zéro et les droites $x=h$ et $y=k$ sont exclues du graphique. Inversement, chaque $y\ne k$ est atteint à $x=h+\dfrac{K}{y-k}$.
:::
::::

:::esempio{titolo="Asymptotes et intersections avec les axes"}
Pour $f(x)=\dfrac{2x+3}{x-1}$, l’identité $2x+3=2(x-1)+5$ donne $f(x)=2+\dfrac{5}{x-1}$. Ainsi, $h=1$, $k=2$ et $K=5$. Les différences $x-1$ et $y-2$ ont le même signe, donc une branche se trouve au-dessus et à droite du centre et l’autre au-dessous et à gauche. Le paramètre $y=0$ donne $2x+3=0$, avec le domaine admettant la solution $x=-\dfrac32$. Le paramètre $x=0$ donne $y=-3$. Les ordonnées à l’origine sont donc $\left(-\dfrac32,0\right)$ et $(0,-3)$.

::grafico{f="2+5/(x-1)" xmin=-5 xmax=7 ymin=-5 ymax=9 uguale=1 asintoti="x=1;y=2" punti="1,2,vuoto,C;-1.5,0,pieno,A;0,-3,pieno,B" titolo="Les asymptotes divisent le plan en quatre régions. Les branches occupent les régions où les coordonnées relatives au centre ont le même signe."}

:::

:::attenzione
Si $ad-bc=0$, le terme réciproque s’annule. Par exemple, $\dfrac{6x-12}{3x-6}=2$ détient pour $x\ne2$ parce que le facteur $x-2$ est annulé sur le domaine d’origine. Le graphique est la droite horizontale $y=2$ et le point $(2,2)$ est supprimé. Dans ce cas, la restriction de domaine donne un trou, alors qu’avec $K\ne0$, il donne un asymptote vertical.
:::

:::esempio{titolo="Signe et niveaux d’une fonction homographique"}
Pour $f(x)=3-\dfrac4{x+2}$, le graphique est défini pour $x\ne-2$ et l’image exclut la valeur $3$. Les différences $x+2$ et $f(x)-3$ ont des signes opposés. Ainsi, pour $x<-2$, le graphique est au-dessus de $y=3$, alors que pour $x>-2$, il est au-dessous. Sa position par rapport à l’axe $x$ dépend du signe de $f(x)$, qui nécessite un calcul séparé.

$$
f(x)=\frac{3(x+2)-4}{x+2}=\frac{3x+2}{x+2}.
$$

Le numérateur et le signe de changement de dénominateur aux $-\dfrac23$ et $-2$. Entre ces valeurs, le numérateur est négatif et le dénominateur est positif, donc $f(x)<0$ exactement quand $-2<x<-\dfrac23$. Pour trouver où le graphique est en hauteur $1$, résoudre $3-\dfrac4{x+2}=1$. Cela donne $x+2=2$ et $x=0$. Le point $(0,1)$ se trouve sur la branche droite, sous la hauteur $3$ exclue.

::grafico{f="3-4/(x+2)" xmin=-6 xmax=5 ymin=-5 ymax=9 uguale=1 asintoti="x=-2;y=3" punti="-2,3,vuoto,C;-0.666666667,0,pieno,Z;0,1,pieno,P" titolo="La branche droite est toujours en dessous de $y=3$. Seule la partie entre l’asymptote vertical et $Z$ est inférieure à l’axe $x$."}
:::
