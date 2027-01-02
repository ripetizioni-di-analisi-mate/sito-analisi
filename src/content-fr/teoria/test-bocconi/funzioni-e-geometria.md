---
titolo: "Fonctions, géométrie et trigonométrie"
sommario: "Étudier les fonctions et leurs courbes, notamment les exponentielles et les logarithmes. Résoudre des problèmes de géométrie plane, de géométrie analytique et de trigonométrie."
---

## Ensemble de définition, images et courbe

:::definizione{#dominio-e-grafico titolo="Fonction et ensemble de définition"}
Une **fonction** attribue exactement une valeur $f(x)$ à chaque valeur admissible de la variable $x$. L’ensemble des entrées admissibles est l’**ensemble de définition**, indiqué par $D_f$. L’ensemble de valeurs que $f$ prend en fait est sa plage. Si $f(x)=x^2+1$ sur tout $\mathbb{R}$, le domaine est $\mathbb{R}$ et la plage est $[1,+\infty)$ parce que $x^2\geq 0$ et chaque valeur $y\geq 1$ est obtenu en prenant $x=\sqrt{y-1}$.
:::

:::osservazione
Lorsqu’une formule est la seule information donnée, le domaine naturel est constitué des nombres réels pour lesquels chaque opération est définie. Une division nécessite un dénominateur non nul. Pour une racine d’indice pair, le radicande doit être positif ou nul. Un logarithme nécessite un argument strictement positif. Toutes ces conditions doivent être satisfaites simultanément. Un problème appliqué peut imposer d’autres contraintes. Par exemple, la surface $A(s)=s^2$ d’un carré avec une longueur du côté $s$ décrit un carré avec une longueur du côté positive, même si le polynôme a également un sens pour $s\leq 0$.
:::

:::esempio{titolo="Deux conditions sur une même variable"}
Pour $f(x)=\dfrac{\sqrt{3-x}}{x+2}$, les deux $3-x\geq 0$ et $x+2\neq 0$ doivent être maintenus. La première condition est équivalente à $x\leq 3$. La deuxième exclut $x=-2$. Le domaine est donc $(-\infty,-2)\cup(-2,3]$. La valeur de l’entrée $x=3$ est admissible et donne $f(3)=0$, car le dénominateur est égal à $5$.
:::

:::definizione{titolo="Lecture graphique"}
La **courbe** de $f$ se compose des points avec les coordonnées $(x,f(x))$ pour $x\in D_f$. Une droite verticale correspond au graphique en un point au plus, car une seule coordination $x$ a au plus une coordination $y$ correspondante. Les zéros sont les coordonnées $x$ des points sur l’axe horizontal, puisque ces points ont la coordination $y$ $0$. Lorsque $0\in D_f$, le graphique rencontre l’axe vertical à $(0,f(0))$.
:::

:::esempio{titolo="Zéros, signe et ensemble image"}
Pour $f(x)=x^2-4$, l’équation $f(x)=0$ se réduit à $x^2=4$, de sorte que les zéros sont $-2$ et $2$. Entre les zéros, le graphique se trouve sous l’axe horizontal, car $x^2<4$ quand $|x|<2$. Le minimum est $-4$ à $x=0$, donc la plage est $[-4,+\infty)$.

::grafico{f="x^2-4" xmin=-3 xmax=3 ymin=-5 ymax=5 punti="-2,0,pieno;0,-4,pieno;2,0,pieno" titolo="Le graphique croise l’axe horizontal aux points $x=-2$ et $x=2$ et a son minimum à $(0,-4)$."}

:::

## Composition et fonctions réciproques

:::definizione{#composizione-e-inversa titolo="Composée de deux fonctions"}
Le **composition** $f\circ g$ applique d’abord $g$ puis $f$ au résultat. Il est écrit $(f\circ g)(x)=f(g(x))$. La valeur $x$ doit être admissible pour $g$, et la valeur $g(x)$ doit être admissible pour $f$. Le domaine de la composition est donc
$$
D_{f\circ g}=\{x\in D_g : g(x)\in D_f\}.
$$
L’ordre des opérations est important, car l’échange de $f$ et $g$ change la formule et, en général, le domaine.
:::

:::esempio{titolo="Inverser l’ordre de composition"}
Avec $f(t)=\sqrt t$ et $g(x)=x-4$, nous avons $(f\circ g)(x)=\sqrt{x-4}$, défini pour $x\geq 4$. Dans l’autre ordre, le résultat est $(g\circ f)(x)=\sqrt{x}-4$, défini pour $x\geq 0$. Même lorsque les deux sont définis, les valeurs peuvent différer. Par exemple, à $x=4$ les deux résultats sont respectivement $0$ et $-2$.
:::

:::definizione{titolo="Déterminer la réciproque d’une fonction injective sur son image"}
Une fonction est **injective** lorsque différentes entrées produisent des sorties différentes. Pour une fonction qui est un à un sur $D_f$, la **réciproque** $f^{-1}$ mappera la sortie $y$ vers l’entrée unique $x$ pour laquelle $f(x)=y$. Le domaine de $f^{-1}$ est la gamme de $f$. Sur le graphique, le point $(x,y)$ devient $(y,x)$ sous réflexion dans la droite $y=x$.
:::

:::esempio{titolo="Réciproque d’une fonction sur une demi-droite"}
Soit $f(x)=(x-2)^2$ pour $x\geq 2$. Le fait de résoudre $y=(x-2)^2$ pour $x$ donne $x=2+\sqrt y$, puisque $x-2\geq 0$ sur le domaine. L’inverse est donc $f^{-1}(y)=2+\sqrt y$ pour $y\geq 0$. Si la même formule pour $f$ était définie sur l’ensemble de $\mathbb R$, alors $x=1$ et $x=3$ auraient la même image. Restreindre le domaine à $[2,+\infty)$ rend le choix de la racine carrée unique.

::grafico{f="(x-2)^2+0*sqrt(x-2);2+sqrt(x);x" xmin=-0.5 xmax=6 ymin=-0.5 ymax=6 uguale=1 punti="3,1,pieno;1,3,pieno" legenda="y=(x-2)^2,\ x\ge2;y=2+\sqrt{x};y=x" titolo="Les points $(3,1)$ et $(1,3)$ sont symétriques à propos de la droite $y=x$."}

:::

:::attenzione
La notation $f^{-1}$ indique l’inverse. Pour $f(x)=2x$ sur toute la droite réelle, $f^{-1}(x)=\dfrac{x}{2}$, alors que la fonction réciproque est $\dfrac{1}{f(x)}=\dfrac{1}{2x}$ pour $x\neq 0$. Les deux expressions décrivent des opérations différentes.
:::

## Puissances, valeur absolue et transformations

:::definizione{#potenze-e-valore-assoluto titolo="Courbes des fonctions puissances"}
Pour un entier positif $n$, $x^n$ est défini sur $\mathbb{R}$. Si $n$ est pair, $(-x)^n=x^n$. La courbe est donc symétrique par rapport à l’axe des ordonnées. Si $n$ est impair, $(-x)^n=-x^n$. La courbe est donc symétrique par rapport à l’origine du repère. Avec un exposant entier négatif, $x^{-n}=\dfrac{1}{x^n}$, donc $x=0$ est exclu. Une racine carrée $x^{\frac12}=\sqrt{x}$ nécessite plutôt $x\geq 0$.
:::

:::osservazione
::grafico{f="x^2;x^3" xmin=-2 xmax=2 ymin=-4.2 ymax=4.4 punti="-1,1,pieno;-1,-1,pieno;0,0,pieno;1,1,pieno" titolo="Pour $x^2$, inverser le signe de $x$ laisse la sortie inchangée. Pour $x^3$, il inverse également le signe de la sortie."}
:::

:::definizione{titolo="Valeur absolue et distance"}
La valeur absolue $|x|$ est la distance entre $x$ et $0$. Pour $x\geq 0$, $|x|=x$, alors que pour $x<0$, $|x|=-x$. Il s’ensuit que $|x-a|$ est la distance entre $x$ et $a$. L’inégalité $|x-a|\leq r$, avec $r\geq 0$, est donc équivalente à $x\in[a-r,a+r]$.
:::

:::esempio{titolo="Translations et symétries"}
Le graphique de $f(x-h)+k$ est obtenu en déplaçant le graphique de $f$ par des unités $h$ horizontalement et $k$ verticalement. Le point $(u,f(u))$ passe à $(u+h,f(u)+k)$. Un signe moins devant $f$ inverse plutôt le signe de la coordination $y$. Le graphique de $y=1-|x-2|$ a le sommet $(2,1)$, car la valeur absolue est la plus petite à $x=2$. Les zéros suivent de $|x-2|=1$, donc ils sont $x=1$ et $x=3$.

::grafico{f="abs(x);1-abs(x-2)" xmin=-3 xmax=5 ymin=-3 ymax=5 punti="2,1,pieno;1,0,pieno;3,0,pieno" titolo="La droite verticale $x=2$ est l’axe de symétrie de $y=1-|x-2|$."}

:::

:::osservazione
La dimension verticale $y=cf(x)$ multiplie chaque coordonnées $y$ par $c$. Par exemple, $y=3x^2$ passe par $(1,3)$ et $(2,12)$, alors que $y=x^2$ passe par $(1,1)$ et $(2,4)$. La transformation $y=f(cx)$ modifie l’échelle horizontale. Pour $c>0$, un point avec $x$-coordonné $u$ sur le graphique original a $x$-coordonné $\dfrac{u}{c}$ sur le graphique transformé, puisque $cx=u$.
:::

## Exponentielles et logarithmes

:::definizione{#esponenziali-e-logaritmi titolo="Fonctions exponentielles et logarithmiques"}
Pour une base $a>0$ avec $a\neq 1$, la $a^x$ exponentielle est définie pour chaque $x\in\mathbb{R}$, ne prend que des valeurs positives et passe par $(0,1)$. Il augmente pour $a>1$ et diminue pour $0<a<1$. Son inverse est le **logarithme** à la base $a$. Pour $b>0$, la relation a deux formes équivalentes.
$$
\log_a b=c \quad\Longleftrightarrow\quad a^c=b.
$$
Le graphique de $\log_a x$ passe par $(1,0)$, est défini pour $x>0$, et a l’asymptote vertical $x=0$. L’exponentielle et le logarithme avec la même base sont soit en augmentation, soit en diminution.
:::

:::esempio{titolo="Comparaison graphique pour une base fractionnaire"}
Pour résoudre $\left(\dfrac12\right)^x\geq \dfrac14$, écrivez $\dfrac14=\left(\dfrac12\right)^2$. Puisque la fonction $(\dfrac12)^x$ diminue, sa coordination $y$ est d’au moins $\dfrac14$ pour $x\leq 2$. La droite horizontale $y=\dfrac14$ identifie le niveau de comparaison.

::grafico{f="(1/2)^x;1/4" xmin=-1.5 xmax=4 ymin=-0.15 ymax=2.5 punti="2,0.25,pieno" titolo="La partie de la courbe à ou au-dessus de $y=\dfrac14$ correspond à $x\leq 2$."}

:::

:::osservazione
Pour $u,v>0$ et $r\in\mathbb R$, les lois logarithmiques donnent
$$
\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\
\log_a\left(\frac{u}{v}\right)&=\log_a u-\log_a v,\\
\log_a(u^r)&=r\log_a u.
\end{aligned}
$$
La première identité découle des lois exposantes. Si $u=a^p$ et $v=a^q$, leur produit est $a^{p+q}$, donc son logarithme est $p+q$. Le quotient et la puissance découlent du même principe. Pour passer à une nouvelle base $b>0$, $b\neq 1$, utilisez $a^{\log_a u}=u$ pour obtenir $(\log_a u)\log_b a=\log_b u$, donc $\log_a u=\dfrac{\log_b u}{\log_b a}$.
:::

:::esempio{titolo="Équation à deux arguments"}
Dans l’équation $\log_2(x-1)+\log_2(x+1)=3$, les deux arguments sont positifs lorsque $x>1$. Sur cet ensemble, l’équation est équivalente à $\log_2(x^2-1)=3$. Réécrire sous forme exponentielle donne $x^2-1=8$, donc $x^2=9$. La solution admissible est $x=3$, puisque $x=-3$ est hors domaine.
:::

:::esempio{titolo="Inéquation logarithmique de base comprise entre zéro et un"}
Pour $\log_{\frac13}(x-2)<-1$, le domaine est $x>2$. Le niveau $-1$ est le logarithme de $3$ à la base $\dfrac13$. Puisque la fonction diminue, $\log_{\frac13}(x-2)<\log_{\frac13}3$ est équivalent à $x-2>3$. La prise en compte du domaine donne $x>5$.
:::

:::esempio{titolo="Zéro d’une fonction logarithme après translation"}
Le graphique de $y=\log_3(x+2)$ est obtenu en déplaçant le graphique de $y=\log_3 x$ deux unités vers la gauche. L’asymptote vertical est $x=-2$ et le graphique traverse l’axe horizontal à $-1$, parce que $\log_3 1=0$. A droite de $-1$ le graphique se trouve au-dessus de l’axe horizontal, de sorte que l’inégalité $\log_3(x+2)>0$ a la solution $x>-1$.

::grafico{f="log(x+2)/log(3);0" xmin=-3 xmax=6 ymin=-2.5 ymax=2.3 asintoti="x=-2" punti="-1,0,pieno;1,1,pieno" legenda="y=\log_3(x+2);y=0" titolo="Pour $x>-1$, le graphique croissant se situe au-dessus de l’axe horizontal."}

:::

## Géométrie plane

:::definizione{#geometria-piana titolo="Périmètre, aire et hauteur"}
Le **périmètre** mesure la longueur de la limite. L’**aire** mesure la taille de la région à l’intérieur. Un triangle avec base $b$ et hauteur $h$ a la surface $\dfrac{bh}{2}$. La hauteur est la distance perpendiculaire du sommet opposé à la droite contenant la base. Deux copies du triangle placées ensemble forment un parallélogramme avec la base $b$ et la hauteur $h$, de sorte que chaque copie a la moitié de la surface $bh$.
:::

:::osservazione
Un rectangle avec des longueurs latérales $a,b$ a périmètre $2(a+b)$ et zone $ab$. Un carré avec la longueur du côté $s$ a périmètre $4s$, surface $s^2$ et diagonale $s\sqrt 2$ par le théorème Pythagore. Un trapèze avec des côtés parallèles de longueurs $B,b$ et de hauteur $h$ a une surface $\dfrac{(B+b)h}{2}$. Deux copies congruentes avec les bases disposées en ordre inverse forment un parallélogramme avec la base $B+b$ et la hauteur $h$.
:::

:::esempio{titolo="Hauteur d’un trapèze isocèle"}
Un trapèze isocèle a des bases de longueurs $14$ et $8$, et des côtés de l’angle droit de longueur $5$. La différence entre les longueurs de base est de $6$. Chaque décalage horizontal le long de la base plus longue est $3$ car les triangles aux côtés sont congruents. Par le théorème pythagore, leur hauteur est $\sqrt{5^2-3^2}=4$. La aire est donc de $\dfrac{(14+8)\cdot 4}{2}=44$ unités carrées.

::grafico{linee="0,0 14,0 11,4 3,4 0,0" segmenti="3,0,3,4;11,0,11,4" punti="0,0,pieno;3,4,pieno;11,4,pieno;14,0,pieno" xmin=-1 xmax=15 ymin=-1 ymax=5.5 uguale=1 assi=0 etichette="7,-0.55,14;7,4.5,8;1,2.55,5;3.9,1.9,4" titolo="Les hauteurs séparent le rectangle central de deux triangles droit, chacun avec un côté horizontale de longueur $3$."}

:::

:::definizione{titolo="Cercle, arc et secteur angulaire"}
Un cercle de rayon $r$ a la surface $\pi r^2$ et la circonférence $2\pi r$. Un secteur avec l’angle central $\alpha$ en degrés occupe la fraction $\dfrac{\alpha}{360^\circ}$ du cercle. La multiplication de la circonférence par la même fraction donne la longueur de l’arc. Pour les $r=6$ et $\alpha=120^\circ$, le secteur a l’aire $\dfrac13\cdot 36\pi=12\pi$ et la longueur de l’arc est $\dfrac13\cdot 12\pi=4\pi$.
:::

:::osservazione
Pour des chiffres similaires, un rapport $k>0$ entre les longueurs correspondantes donne un rapport $k^2$ entre les zones, car la base et la hauteur sont multipliées par $k$. Si les côtés correspondants de deux chiffres sont dans le rapport $\dfrac32$, leurs zones sont dans le rapport $\dfrac94$. Les périmètres sont toujours dans le rapport $\dfrac32$.
:::

:::esempio{titolo="Segment reliant deux milieux"}
Dans un triangle $ABC$, que $M$ et $N$ soient les points médians de $AB$ et $AC$. Les triangles $AMN$ et $ABC$ partagent l’angle à $A$, $AM=\dfrac12 AB$ et $AN=\dfrac12 AC$. Les triangles sont donc similaires par le critère côté angle. Il s’ensuit que $MN$ est parallèle à $BC$ et demi aussi longtemps. L’aire de $AMN$ est un quart de l’aire de $ABC$.
:::

## Coordonnées, distances et droites

:::definizione{#rette-e-distanze titolo="Distance entre deux points"}
Pour les $A=(x_A,y_A)$ et $B=(x_B,y_B)$, les différences de coordonnées donnent les composants du déplacement de $A$ à $B$. La distance $d(A,B)$ est l’hypoténuse du triangle droit avec les côtés de l’angle droit de longueur $|x_B-x_A|$ et $|y_B-y_A|$. Par conséquent
$$
d(A,B)=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}.
$$
Les coordonnées médianes sont les moyennes des coordonnées respectives des coordonnées $x$ et $y$, car chaque coordonnées change de moitié le déplacement correspondant.
:::

:::osservazione
La même idée que pour un point médian s’applique à toute fraction du segment. Pour $0\leq t\leq 1$, le point qui est $t$ fois la longueur de $AB$ loin de $A$ dans la direction de $B$ a des coordonnées
$$
P=\bigl(x_A+t(x_B-x_A),\, y_A+t(y_B-y_A)\bigr).
$$
Par exemple, entre $A=(1,1)$ et $B=(9,5)$, la prise de $t=\dfrac14$ donne $P=(3,2)$. La distance de $A$ est d’un quart de $AB$ et la distance de $B$ est de trois quarts, donc le rapport des deux distances est de $\dfrac13$.
:::

:::definizione{titolo="Coefficient directeur et équation d’une droite"}
Si $x_A\neq x_B$, la **pente** de la droite à travers $A$ et $B$ est
$$
m=\frac{y_B-y_A}{x_B-x_A}.
$$
Les changements de coordonnées $y$ de $m$ pour chaque unité augmentent dans la coordination $x$. La droite avec la pente $m$ à $A$ est donnée par $y-y_A=m(x-x_A)$. Si les coordonnées $x$ coïncident et que les points sont distincts, la droite est verticale et l’équation $x=x_A$. Une droite écrite comme $y=mx+q$ répond à l’axe vertical à $(0,q)$.
:::

:::esempio{titolo="Déterminer une droite à partir de sa pente et d’un point"}
La droite à travers $A=(-1,4)$ et $B=(3,2)$ a une pente
$$
m=\frac{2-4}{3-(-1)}=-\frac12.
$$
De $y-4=-\dfrac12(x+1)$ nous obtenons $y=-\dfrac12x+\dfrac72$. Pour trouver le point avec $x$-coordonné $5$, remplacer $x=5$ dans la formule. Cela donne $y=1$, donc le point est $(5,1)$.
:::

:::osservazione
Deux droites distinctes avec des pentes égales sont parallèles. Deux droites non verticales sont perpendiculaires si et seulement si le produit de leurs pentes est $-1$. Leurs vecteurs de direction $(1,m_1)$ et $(1,m_2)$ ont un point $1+m_1m_2$ et la perpendiculaire est équivalente à zéro. Une droite verticale est perpendiculaire à une droite horizontale. Par exemple, une droite perpendiculaire à $y=-\dfrac12x+\dfrac72$ a une pente $2$.
:::

:::esempio{titolo="Déterminer un point d’intersection"}
Pour trouver le point partagé par $y=2x+1$ et $y=-x+7$, il faut comparer leurs coordonnées $y$ à la même coordonnée $x$. L’équation $2x+1=-x+7$ donne $x=2$. La substitution dans l’une ou l’autre des droites donne $y=5$. Le point $(2,5)$ se trouve sur les deux droites parce qu’il satisfait aux deux équations.

::grafico{f="2*x+1;7-x" xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=8 punti="2,5,pieno,P" titolo="Le point $P=(2,5)$ est la seule intersection car les pentes sont différentes."}

:::

## Paraboles et cercles

:::definizione{#parabole-e-circonferenze titolo="Parabole d’axe vertical"}
Soit $a\neq 0$. Dans la forme $y=a(x-h)^2+k$, la parabole a le sommet $(h,k)$ et l’axe de symétrie $x=h$. Le sommet est le point minimum si $a>0$ et le point maximum si $a<0$, parce que $(x-h)^2\geq 0$. Pour mettre $y=ax^2+bx+c$ dans cette forme, remplissez le carré. La coordination $x$ du sommet est $h=-\dfrac{b}{2a}$ et la coordination $y$ est $k=ah^2+bh+c$.
:::

:::esempio{titolo="Points d’intersection et condition de tangence"}
L’intersection de $y=x^2-2x+3$ avec $y=2x-1$ nécessite $x^2-2x+3=2x-1$. Le déplacement de tous les termes à gauche donne $(x-2)^2=0$. La seule racine est une double racine, de sorte que la droite non verticale est tangente à $(2,3)$. En général, pour une droite non verticale, le nombre d’intersections est déterminé par le discriminant de l’équation du second degré qui en résulte. Une droite verticale $x=c$ rencontre la parabole à un point pour n’importe quel $c$. Ce décompte ne signifie pas à lui seul de la tangence.

::grafico{f="x^2-2*x+3;2*x-1" xmin=-0.5 xmax=4.5 ymin=-1 ymax=8 punti="2,3,pieno" titolo="La différence entre les deux coordonnées $y$ est de $(x-2)^2$. La droite rencontre la parabole à un moment et est tangente à $(2,3)$."}

:::

:::definizione{titolo="Cercle de centre et de rayon donnés"}
Les points à la distance $r>0$ de $C=(h,k)$ forment le cercle avec l’équation
$$
(x-h)^2+(y-k)^2=r^2.
$$
Si l’équation est élargie, le centre et le rayon peuvent être récupérés en complétant le carré à la fois dans $x$ et $y$. Par exemple, $x^2+y^2-4x+2y-4=0$ donne $(x-2)^2+(y+1)^2=9$, donc le centre est $(2,-1)$ et le rayon est $3$.
:::

:::osservazione
Une droite à la distance $d$ du centre d’un cercle est sécante si $d<r$, tangente si $d=r$, et externe si $d>r$. Soit $H$ soit le pied de la perpendiculaire du centre à la droite. Pour chaque point $P$ sur la droite, $CP^2=d^2+HP^2$ par le théorème Pythagore. Le paramètre $CP=r$ donne $HP^2=r^2-d^2$, à partir duquel les trois cas suivent. Pour le cercle $(x-2)^2+(y+1)^2=9$, la droite $x=5$ est $3$ unités du centre et est tangente à $(5,-1)$.
:::

## Trigonométrie et triangles rectangles

:::definizione{#trigonometria titolo="Angles et cercle trigonométrique"}
Un angle d’un radian sous-tend un arc de longueur $1$ sur le cercle de l’unité. Une révolution complète mesure les rayons $2\pi$, donc $180^\circ$ correspond aux rayons $\pi$. Les coordonnées du point sur le cercle de l’unité associé à l’angle $\theta$ sont $(\cos\theta,\sin\theta)$. Cela donne $\sin^2\theta+\cos^2\theta=1$. Lorsque $\cos\theta\neq 0$, tangent est défini comme $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$.
:::

:::osservazione
Le sinus et le cosinus ont une plage de $[-1,1]$ et de la période $2\pi$. La fonction sinus est impaire et la fonction cosinus est paire. Par exemple, la réflexion de $\cos(-\theta)=\cos\theta$ sur l’axe horizontal laisse la coordination $x$ inchangée. Tangent a la période $\pi$ et n’est pas définie à $\theta=\dfrac{\pi}{2}+k\pi$ pour $k\in\mathbb Z$, puisque le cosinus est zéro. Il y a des asymptotes verticaux à ces entrées exclues.

::grafico{f="sin(x);cos(x)" xmin=-3.4 xmax=6.6 ymin=-1.3 ymax=1.3 punti="0,0,pieno;0,1,pieno;1.5708,1,pieno;3.1416,-1,pieno" titolo="En $0$, sinus est $0$ et cosinus est $1$. Sinus atteint $1$ à $\dfrac{\pi}{2}$ et le cosinus $-1$ à $\pi$."}

::grafico{f="tan(x)" xmin=-3.4 xmax=3.4 ymin=-3.2 ymax=3.2 asintoti="x=-1.5708;x=1.5708" punti="0,0,pieno" titolo="Dans cette fenêtre, tangent a des asymptotes verticaux à $\pm\dfrac{\pi}{2}$."}

:::

:::definizione{titolo="Fonctions trigonométriques réciproques"}
Pour inverser la sinus, le cosinus et la tangente, choisissez un intervalle sur lequel chaque fonction est un à un. Le domaine de $\arcsin$ est $[-1,1]$, et sa sortie est un angle dans $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$. Le domaine de $\arccos$ est le même, et sa sortie est un angle dans $[0,\pi]$. Le domaine de $\arctan$ est $\mathbb R$, et sa sortie est un angle dans $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$. Par exemple, $\arcsin\left(\dfrac12\right)=\dfrac{\pi}{6}$ parce que c’est le seul angle dans cet intervalle où sinus est égal à $\dfrac12$.
:::

:::osservazione
::grafico{f="asin(x);acos(x);atan(x)" xmin=-2.8 xmax=2.8 ymin=-1.9 ymax=3.4 punti="-1,-1.5708,pieno;-1,3.1416,pieno;0,0,pieno;0,1.5708,pieno;1,0,pieno;1,1.5708,pieno" titolo="La sinusité inverse et le cosinus inverse sont définies pour $-1\leq x\leq 1$. La tangente inverse est définie sur toute la droite réelle."}
:::

:::osservazione
Dans un triangle droit isocèle, les côtés de l’angle droit sont égales et l’hypoténuse est $\sqrt2$ fois plus longue que les deux côtés de l’angle droit. Cela donne du sinus et du cosinus à $45^\circ$. La division d’un triangle équilatéral de longueur du côté $2$ le long de sa hauteur donne un triangle droit avec les côtés de l’angle droit $1$ et $\sqrt3$ et l’hypoténue $2$. Les rapports latéraux donnent les valeurs pour $30^\circ$ et $60^\circ$.

| $\theta$ | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
| --- | --- | --- | --- |
| $30^\circ=\dfrac{\pi}{6}$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt3}{3}$ |
| $45^\circ=\dfrac{\pi}{4}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ | $1$ |
| $60^\circ=\dfrac{\pi}{3}$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ | $\sqrt3$ |
:::

:::esempio{titolo="Calculer des longueurs à partir d’un angle aigu"}
Dans un triangle droit, une échelle $10\,\mathrm{m}$ longue fait un angle de $60^\circ$ avec le sol horizontal. La hauteur atteinte est le côté opposé à l’angle. Puisque le sinus est le rapport du côté opposé à l’hypoténue, la hauteur est $10\sin60^\circ=5\sqrt3\,\mathrm{m}$. La distance horizontale par rapport à la paroi est le côté adjacent et égale $10\cos60^\circ=5\,\mathrm{m}$. La relation $5^2+(5\sqrt3)^2=10^2$ vérifie ces valeurs en utilisant le théorème Pythagore.
:::

:::osservazione
Pour un angle aigu dans un triangle droit, la tangente est le rapport du côté opposé au côté adjacent. Si une rampe monte $3\,\mathrm{m}$ sur une distance horizontale de $4\,\mathrm{m}$, son angle d’inclinaison est $\arctan\left(\dfrac34\right)$. Si le cosinus d’un angle aigu est connue, l’identité pythagorienne donne la sinus en prenant la racine carrée positive. Par exemple, avec $\cos\theta=\dfrac45$ et $0<\theta<\dfrac{\pi}{2}$, nous obtenons $\sin\theta=\sqrt{1-\dfrac{16}{25}}=\dfrac35$ et donc $\tan\theta=\dfrac34$.
:::

:::osservazione
Les formules d’ajout $\sin(u+v)=\sin u\cos v+\cos u\sin v$ et $\cos(u+v)=\cos u\cos v-\sin u\sin v$ donnent les formules double angle en réglant $u=v=\theta$. Pour le cosinus, l’identité pythagorienne donne des formes équivalentes, donc
$$
\begin{aligned}
\sin(2\theta)&=2\sin\theta\cos\theta,\\
\cos(2\theta)&=\cos^2\theta-\sin^2\theta\\
&=1-2\sin^2\theta=2\cos^2\theta-1.
\end{aligned}
$$
Par exemple, si $\cos\theta=\dfrac13$, alors $\cos(2\theta)=2\cdot\dfrac19-1=-\dfrac79$. La forme ne contenant que de le cosinus suffit lorsque $\cos\theta$ est administré.
:::

:::osservazione
Pour $A\neq 0$ et $b\neq 0$, la fonction $y=A\cos(bx)+c$ a la période la plus petite positive $\dfrac{2\pi}{|b|}$, car au cours de cet intervalle, l’argument change d’un tour dans l’une ou l’autre direction. La même règle vaut pour le sinus. Le coefficient $A$ contrôle l’amplitude et $c$ déplace le graphique verticalement. Par exemple, la fonction $y=2\sin(4x)+1$ répète chaque $\dfrac{\pi}{2}$.
:::
