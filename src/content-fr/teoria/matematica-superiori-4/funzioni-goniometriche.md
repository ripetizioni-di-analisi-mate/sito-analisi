---
titolo: "Angles et fonctions trigonométriques"
sommario: "Mesurer les angles en degrés et en radians. Définir le sinus, le cosinus, la tangente et la cotangente sur le cercle trigonométrique, établir leurs relations et calculer leurs valeurs pour les angles remarquables et les angles associés. Tracer les courbes du sinus, du cosinus, de la tangente et des fonctions sinusoïdales. Étudier le mouvement harmonique simple et définir les fonctions arcsinus, arccosinus et arctangente."
---

## Angles orientés, degrés et radians

:::definizione{#angolo-orientato titolo="Angle orienté"}
Un angle peut être considéré comme la rotation qui prend un rayon à un autre au sujet de leur point d’arrivée commun $O$. Le rayon de départ est appelé **côté initial**, et le rayon final est appelé **côté terminal**. Un angle est **direction** lorsque la direction de rotation est également spécifiée. Par convention, la rotation *dans le sens antihoraire* est positive et la rotation dans le sens horaire est négative.

Les angles dirigés peuvent également décrire des rotations de plus d’un tour. Une rotation dans le sens contraire des aiguilles d’une montre et demi mesure $360^\circ + 180^\circ = 540^\circ$, et un quart de rotation mesure $-90^\circ$. Deux angles qui diffèrent par un nombre entier de tours ont le même côté terminal. Par exemple, $30^\circ$, $390^\circ$ et $-330^\circ$ tournent le côté initial à la même position, puisque $390^\circ = 30^\circ + 360^\circ$ et $-330^\circ = 30^\circ - 360^\circ$.
:::

:::definizione{#radiante titolo="Radian"}
La mesure de degré divise un tour complet en parties égales $360$, et le nombre $360$ est un choix conventionnel. La mesure de l’arc est effectuée par radian. Dessiner un cercle de rayon $r > 0$ centré sur le sommet de l’angle. L’angle central intercepte un arc de longueur $s$ sur le cercle. La **mesure radianne** de l’angle est le rapport
$$
\alpha = \frac{s}{r} .
$$
Le rapport ne dépend pas du rayon choisi, car le doublement du rayon double également la longueur de l’arc. Un angle qui intercepte un arc aussi longtemps que le rayon mesure $1$ radian.

La circonférence est $2\pi r$, donc un tour complet mesure $\dfrac{2\pi r}{r} = 2\pi$ radians. Par conséquent, un angle droit mesure $\pi$ et un angle droit mesure $\dfrac{\pi}{2}$. Un radian correspond à environ $57.3^\circ$. Une mesure d’angle écrite sans le symbole de degré est comprise comme étant en radians.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;2*cos(t),2*sin(t),0,1" vettori="0,0,2,0;0,0,1.081,1.683" etichette="0.9,-0.35,r;1.85,1.25,s = r;0.35,0.15,1 rad" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda=0 titolo="Pour un angle de $1$ radian dans un cercle de rayon $r$, l’arc intercepté a une longueur $s = r$"}

:::

:::teorema{#conversione-gradi-radianti titolo="Conversion entre degrés et radians"}
Soit $\alpha^\circ$ la mesure d’un angle en degrés et $\alpha$ sa mesure en radians. Les deux mesures sont proportionnelles, et un angle plat mesure les rayons $180^\circ$ ou $\pi$, de sorte que la proportion $\alpha^\circ : 180 = \alpha : \pi$ tient. Cela donne les formules
$$
\alpha = \frac{\pi}{180}\,\alpha^\circ ,
\qquad
\alpha^\circ = \frac{180}{\pi}\,\alpha .
$$
Par exemple, $45^\circ$ correspond à $\dfrac{\pi}{180} \cdot 45 = \dfrac{\pi}{4}$, et $\dfrac{5\pi}{6}$ à $\dfrac{180}{\pi} \cdot \dfrac{5\pi}{6} = 150^\circ$. La variable des fonctions trigonométriques étudiées ici est un nombre réel, donc à partir de ce point sur les angles sont mesurés en radians.
:::

:::esempio{titolo="Angles usuels en degrés et en radians"}
La formule de conversion donne le tableau suivant.

| degrés | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| radians | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\dfrac{2\pi}{3}$ | $\dfrac{3\pi}{4}$ | $\dfrac{5\pi}{6}$ | $\pi$ | $\dfrac{3\pi}{2}$ | $2\pi$ |

Chaque valeur peut être obtenue à partir des trois premiers. Par exemple, $120^\circ = 4 \cdot 30^\circ$, donc $120^\circ$ correspond à $4 \cdot \dfrac{\pi}{6} = \dfrac{2\pi}{3}$.
:::

:::teorema{#arco-settore titolo="Longueur d’un arc et aire d’un secteur circulaire"}
Soit $\alpha$ la mesure radienne d’un angle central dans un cercle de rayon $r$, avec $0 < \alpha \leq 2\pi$. La longueur de l’arc intercepté et l’aire du secteur correspondant sont
$$
s = r\,\alpha ,
\qquad
A = \frac{1}{2}\,r^2 \alpha .
$$
La première formule découle de la définition d’un radian en multipliant par $r$ de part et d’autre de $\alpha = \dfrac{s}{r}$. Pour la seconde, l’aire du secteur est proportionnelle à l’angle, et l’angle $2\pi$ complet correspond à l’ensemble du disque de l’aire $\pi r^2$. Par conséquent, $A = \pi r^2 \cdot \dfrac{\alpha}{2\pi} = \dfrac{1}{2}\,r^2 \alpha$.

Par exemple, dans un cercle de rayon $6\ \text{cm}$, l’angle $\dfrac{\pi}{3}$ intercepte un arc de longueur $6 \cdot \dfrac{\pi}{3} = 2\pi\ \text{cm}$, et le secteur a une aire $\dfrac{1}{2} \cdot 36 \cdot \dfrac{\pi}{3} = 6\pi\ \text{cm}^2$.
:::

## Cercle trigonométrique, sinus et cosinus

:::definizione{#circonferenza-goniometrica titolo="Cercle trigonométrique"}
Dans le plan cartésien, le **cercle unitaire** est le cercle centré sur l’origine $O$ avec rayon $1$ et équation $x^2 + y^2 = 1$. Prendre l’axe $x$ positif comme côté initial de chaque angle, de sorte que le point de départ est $A(1, 0)$.

Chaque nombre réel $\alpha$ correspond au point $P$ où le côté terminal de l’angle de mesure dirigé $\alpha$ correspond au cercle. Puisque le rayon est $1$, la mesure radienne de l’angle est égale à la longueur de l’arc $AP$ tracée. Par exemple, l’angle $\dfrac{\pi}{2}$ correspond au point $B(0, 1)$, à l’angle $\pi$ au point $(-1, 0)$, et à l’angle $-\dfrac{\pi}{2}$ au point $(0, -1)$.
:::

:::definizione{#seno-coseno titolo="Sinus et cosinus"}
Soit $\alpha$ un nombre réel et $P$ le point du cercle de l’unité correspondant à l’angle $\alpha$. Le **Cosinus** de $\alpha$ est la coordonnée horizontale de $P$, et le **sinus** de $\alpha$ est la coordonnée verticale de $P$ :
$$
P = (\cos\alpha, \sin\alpha) .
$$
En d’autres termes, le cosinus mesure le déplacement horizontal du point $P$ de $O$, et le sinus mesure son déplacement vertical. Le point $P$ se trouve sur le cercle de rayon $1$, de sorte que ses coordonnées se situent entre $-1$ et $1$ :
$$
-1 \leq \sin\alpha \leq 1 ,
\qquad
-1 \leq \cos\alpha \leq 1 .
$$
Les points déjà considérés donnent les valeurs $\cos 0 = 1$, $\sin 0 = 0$, $\cos\dfrac{\pi}{2} = 0$, $\sin\dfrac{\pi}{2} = 1$, $\cos\pi = -1$ et $\sin\pi = 0$. Les fonctions $\alpha \mapsto \sin\alpha$ et $\alpha \mapsto \cos\alpha$ sont appelées **fonctions trigonométriques** et sont définies pour chaque nombre réel.

::grafico{curve="cos(t),sin(t),0,6.29;0.3*cos(t),0.3*sin(t),0,0.927" vettori="0,0,0.6,0.8" segmenti="0.6,0,0.6,0.8;0,0.8,0.6,0.8" punti="0.6,0.8,pieno,P;1,0,pieno,A" etichette="0.32,-0.15,cos α;-0.55,0.85,sin α;0.33,0.22,α" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Le point $P$ correspondant à l’angle $\alpha$ a une coordonnée horizontale $\cos\alpha$ et une coordonnée verticale $\sin\alpha$. Ici $\cos\alpha = \dfrac{3}{5}$ et $\sin\alpha = \dfrac{4}{5}$"}

:::

:::osservazione{#segni-quadranti titolo="Signes de sinus et de cosinus dans les quatre quadrants"}
Les signes de sinus et de cosinus sont les signes des coordonnées de $P$, donc ils dépendent du quadrant dans lequel se trouve $P$.

| quadrant | angle | $\sin\alpha$ | $\cos\alpha$ |
| --- | --- | --- | --- |
| premier | $0 < \alpha < \dfrac{\pi}{2}$ | $+$ | $+$ |
| deuxième | $\dfrac{\pi}{2} < \alpha < \pi$ | $+$ | $-$ |
| troisième | $\pi < \alpha < \dfrac{3\pi}{2}$ | $-$ | $-$ |
| quatrième | $\dfrac{3\pi}{2} < \alpha < 2\pi$ | $-$ | $+$ |

Par exemple, $\alpha = \dfrac{4\pi}{3}$ est entre $\pi$ et $\dfrac{3\pi}{2}$ parce que $\dfrac{4\pi}{3} \approx 4.19$. $P$ se trouve donc dans le troisième quadrant, et $\sin\dfrac{4\pi}{3}$ et $\cos\dfrac{4\pi}{3}$ sont tous deux négatifs.
:::

:::teorema{#periodicita-seno-coseno titolo="Angles qui diffèrent par un multiple de 2π"}
Pour chaque nombre réel $\alpha$ et chaque entier $k$, les identités suivantes sont retenues :
$$
\sin(\alpha + 2k\pi) = \sin\alpha ,
\qquad
\cos(\alpha + 2k\pi) = \cos\alpha .
$$
En effet, les angles $\alpha$ et $\alpha + 2k\pi$ diffèrent par les tours complets de $k$, de sorte qu’ils ont le même côté terminal et déterminent le même point $P$ sur le cercle. Ces identités réduisent tout angle à un entre $0$ et $2\pi$. Par exemple, $\dfrac{13\pi}{2} = \dfrac{\pi}{2} + 3 \cdot 2\pi$, donc $\sin\dfrac{13\pi}{2} = \sin\dfrac{\pi}{2} = 1$.
:::

## Tangente et cotangente

:::definizione{#tangente titolo="Tangente"}
Soit $\alpha$ un nombre réel avec $\cos\alpha \neq 0$. La **tangente** de $\alpha$ est le rapport sinus/cosinus :
$$
\tan\alpha = \frac{\sin\alpha}{\cos\alpha} .
$$
Le cosinus est zéro lorsque $P$ est au point $(0, 1)$ ou au point $(0, -1)$, c’est-à-dire lorsque $\alpha = \dfrac{\pi}{2} + k\pi$ avec $k \in \mathbb{Z}$. La tangente est donc définie pour
$$
\alpha \neq \frac{\pi}{2} + k\pi , \qquad k \in \mathbb{Z} .
$$
La tangente est positive lorsque le sinus et le cosinus ont le même signe, c’est-à-dire dans les premier et troisième quadrants. Il est négatif dans les deuxième et quatrième quadrants. Par exemple, si $P = \left( \dfrac{3}{5}, \dfrac{4}{5} \right)$, alors $\tan\alpha = \dfrac{4}{5} \cdot \dfrac{5}{3} = \dfrac{4}{3}$.
:::

::::teorema{#significato-tangente titolo="Interprétation géométrique de la tangente"}
Soit $\alpha$ un angle avec $\cos\alpha \neq 0$, et que $T$ soit le point où la droite $OP$ correspond à la droite $x = 1$, qui est tangente au cercle de l’unité à $A(1, 0)$. Alors
$$
T = (1, \tan\alpha) ,
$$
$\tan\alpha$ est donc la coordonnée verticale du point $T$. De plus, $\tan\alpha$ est la pente de la droite $OP$, dont l’équation est $y = x\tan\alpha$.

Cette interprétation explique le nom de la fonction et donne directement le signe et l’ampleur de la tangente. Par exemple, pour un angle proche de $\dfrac{\pi}{2}$, la droite $OP$ est presque verticale et répond à la droite $x = 1$ très haute, de sorte que la tangente prend de très grandes valeurs.

::grafico{curve="cos(t),sin(t),0,6.29" linee="1,-2 1,2;0,0 1,1.5" segmenti="0.555,0,0.555,0.832" punti="0.555,0.832,pieno,P;1,1.5,pieno,T;1,0,pieno,A" etichette="1.1,0.7,tan α;0.3,-0.2,cos α" xmin=-1.5 xmax=2 ymin=-1.5 ymax=2 uguale=1 legenda=0 titolo="La droite $OP$ répond à la droite tangente $x = 1$ au point $T$, dont la coordonnée verticale est $\tan\alpha$. Ici $\tan\alpha = \dfrac{3}{2}$"}

:::dimostrazione
L’idée est que la droite $OP$ passe par l’origine, donc sa pente détermine son équation. La droite passe par $O(0, 0)$ et $P(\cos\alpha, \sin\alpha)$, avec $\cos\alpha \neq 0$, donc sa pente est
$$
m = \frac{\sin\alpha - 0}{\cos\alpha - 0} = \tan\alpha
$$
et son équation est $y = x\tan\alpha$. Le point $T$ se trouve sur la droite $x = 1$, donc on peut le trouver en remplaçant $x = 1$ dans l’équation de la droite $OP$. Cela donne $y = \tan\alpha$, donc $T = (1, \tan\alpha)$.
:::
::::

:::definizione{#cotangente titolo="Cotangente"}
Soit $\alpha$ un nombre réel avec $\sin\alpha \neq 0$. Le **Cotangent** de $\alpha$ est le rapport
$$
\cot\alpha = \frac{\cos\alpha}{\sin\alpha} .
$$
Le sinus est zéro à $\alpha = k\pi$, donc le cotangent est défini pour $\alpha \neq k\pi$, avec $k \in \mathbb{Z}$. Lorsque la tangente et le cotangent sont définis, c’est-à-dire pour $\alpha \neq k\,\dfrac{\pi}{2}$, chacun est réciproque de l’autre :
$$
\cot\alpha = \frac{1}{\tan\alpha} .
$$
Le cotangent a le même signe que le tangent dans chaque quadrant et, comme le tangent, a la période $\pi$. Par exemple, si $\tan\alpha = \dfrac{4}{3}$, alors $\cot\alpha = \dfrac{3}{4}$. À $\alpha = \dfrac{\pi}{2}$, la tangente est indéfinie, tandis que le cotangent est égal à $\dfrac{\cos\frac{\pi}{2}}{\sin\frac{\pi}{2}} = \dfrac{0}{1} = 0$.
:::

## Identités fondamentales

::::teorema{#relazione-fondamentale titolo="Première identité pythagorienne"}
Pour chaque nombre réel $\alpha$,
$$
\sin^2\alpha + \cos^2\alpha = 1 .
$$
La notation $\sin^2\alpha$ indique le carré de la sinus, $(\sin\alpha)^2$. Cette identité donne au cosinus quand le sinus est connu, et inversement, jusqu’à un signe :
$$
\cos\alpha = \pm\sqrt{1 - \sin^2\alpha} ,
\qquad
\sin\alpha = \pm\sqrt{1 - \cos^2\alpha} .
$$
Le signe est déterminé par le quadrant de l’angle. Par exemple, si $\sin\alpha = \dfrac{5}{13}$ et $\alpha$ sont dans le deuxième quadrant, alors $\cos^2\alpha = 1 - \dfrac{25}{169} = \dfrac{144}{169}$. Cosinus est négatif dans le deuxième quadrant, donc $\cos\alpha = -\dfrac{12}{13}$.

:::dimostrazione
L’idée est d’appliquer le théorème pythagore au triangle dont l’hypoténuse est le rayon $OP$. Soit $P = (\cos\alpha, \sin\alpha)$ le point correspondant à $\alpha$ et $H = (\cos\alpha, 0)$ sa projection sur l’axe $x$. Si $P$ ne se trouve pas sur un axe, le triangle $OHP$ est en angle droit à $H$, ses côtés de l’angle droit ont des longueurs $|\cos\alpha|$ et $|\sin\alpha|$, et son hypoténuse $OP$ a une longueur $1$ parce qu’il est un rayon du cercle unitaire. Par le théorème pythagore,
$$
|\cos\alpha|^2 + |\sin\alpha|^2 = 1 ,
$$
et puisque le carré d’un nombre est égal au carré de sa valeur absolue, cela donne $\cos^2\alpha + \sin^2\alpha = 1$.

Si $P$ se trouve sur un axe, l’une des coordonnées est $0$ et l’autre est $1$ ou $-1$, de sorte que la somme des carrés est toujours $1$. L’identité indique de façon équivalente que les coordonnées de $P$ satisfont à l’équation $x^2 + y^2 = 1$ du cercle unitaire.
:::
::::

::::teorema{#seconda-relazione titolo="Deuxième identité pythagorienne"}
Pour chaque nombre réel $\alpha$ avec $\cos\alpha \neq 0$, c’est-à-dire $\alpha \neq \dfrac{\pi}{2} + k\pi$,
$$
1 + \tan^2\alpha = \frac{1}{\cos^2\alpha} .
$$
L’identité donne au cosinus quand la tangente est connue, encore une fois jusqu’à un signe :
$$
\cos\alpha = \pm\frac{1}{\sqrt{1 + \tan^2\alpha}} .
$$
Par exemple, si $\tan\alpha = 2$ et $\alpha$ sont dans le premier quadrant, alors $\cos^2\alpha = \dfrac{1}{1 + 4} = \dfrac{1}{5}$, donc $\cos\alpha = \dfrac{1}{\sqrt{5}} = \dfrac{\sqrt{5}}{5}$. Enfin, $\sin\alpha = \tan\alpha \cdot \cos\alpha = \dfrac{2\sqrt{5}}{5}$.

:::dimostrazione
L’idée est de diviser la première identité pythagorienne par $\cos^2\alpha$. Par hypothèse $\cos\alpha \neq 0$, nous pouvons donc diviser par $\cos^2\alpha$ des deux côtés de $\sin^2\alpha + \cos^2\alpha = 1$ :
$$
\frac{\sin^2\alpha}{\cos^2\alpha} + \frac{\cos^2\alpha}{\cos^2\alpha} = \frac{1}{\cos^2\alpha} .
$$
Le premier terme est le carré de $\dfrac{\sin\alpha}{\cos\alpha} = \tan\alpha$ et le second est égal à $1$, donc $\tan^2\alpha + 1 = \dfrac{1}{\cos^2\alpha}$.
:::
::::

:::esempio{titolo="Retrouver toutes les valeurs trigonométriques à partir d’une seule"}
Supposons que $\cos\alpha = -\dfrac{3}{5}$ et $\pi < \alpha < \dfrac{3\pi}{2}$. Par la première identité pythagorienne,
$$
\sin^2\alpha = 1 - \frac{9}{25} = \frac{16}{25} .
$$
L’angle est dans le troisième quadrant, où le sinus est négatif, donc $\sin\alpha = -\dfrac{4}{5}$. Les définitions donnent ensuite
$$
\tan\alpha = \frac{-\frac{4}{5}}{-\frac{3}{5}} = \frac{4}{3} ,
\qquad
\cot\alpha = \frac{3}{4} .
$$
La tangente est positive, comme prévu pour le troisième quadrant. Comme un contrôle, $1 + \tan^2\alpha = 1 + \dfrac{16}{9} = \dfrac{25}{9}$, qui est précisément $\dfrac{1}{\cos^2\alpha}$.
:::

:::attenzione
Les expressions $\sin^2\alpha$ et $\sin\left( \alpha^2 \right)$ représentent des nombres différents. La première est le carré du sinus, et la seconde est le sinus du carré de l’angle. Pour $\alpha = \dfrac{\pi}{2}$, nous avons $\sin^2\dfrac{\pi}{2} = 1$, alors que $\sin\left( \dfrac{\pi^2}{4} \right) \approx \sin 2.47 \approx 0.62$.
:::

## Valeurs pour les angles remarquables

::::teorema{#valori-pi-quarti titolo="Sinus et cosinus de π/4"}
Les équivalences suivantes sont établies :
$$
\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2} ,
\qquad
\tan\frac{\pi}{4} = 1 .
$$
L’angle $\dfrac{\pi}{4}$ correspond à $45^\circ$, et le point correspondant $P$ se trouve sur le bisecteur $y = x$ du premier quadrant. Ces valeurs peuvent être utilisées pour évaluer des expressions comme $\sin\dfrac{\pi}{4} \cdot \cos\dfrac{\pi}{4} = \dfrac{2}{4} = \dfrac{1}{2}$.

::grafico{linee="0,0 2,0 2,2 0,2 0,0;0,0 2,2" segmenti="0,0,2,2" etichette="1,-0.3,1;2.15,1,1;0.7,1.2,√2;0.5,0.15,45°" assi=0 xmin=-0.5 xmax=2.8 ymin=-0.6 ymax=2.4 uguale=1 titolo="La diagonale d’un carré de longueur du côté $1$ a la longueur $\sqrt{2}$ et fait un angle de $\dfrac{\pi}{4}$ avec le côté"}

:::dimostrazione
L’idée est de trouver le sinus et le cosinus d’un triangle droit isocèle. Le point $P = (\cos\dfrac{\pi}{4}, \sin\dfrac{\pi}{4})$ se trouve sur le bisecteur $y = x$ parce que l’angle $\dfrac{\pi}{4}$ est à moitié droit, donc $\sin\dfrac{\pi}{4} = \cos\dfrac{\pi}{4}$. Noter leur valeur commune par $c$. Il est positif parce que $P$ se trouve dans le premier quadrant, et la première identité pythagorienne donne
$$
c^2 + c^2 = 1
\quad \Longrightarrow \quad
c^2 = \frac{1}{2}
\quad \Longrightarrow \quad
c = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} .
$$
La tangente est le rapport de deux nombres égaux différents de $0$, donc il est égal à $1$. Le carré de la longueur du côté $1$ de la figure donne le même résultat, puisque sa diagonale a la longueur $\sqrt{2}$ par le théorème Pythagore et le rapport de côté à diagonale est $\dfrac{1}{\sqrt{2}}$.
:::
::::

::::teorema{#valori-pi-sesti-terzi titolo="Sinus et cosinus de π/6 et π/3"}
Les équivalences suivantes sont établies :
$$
\sin\frac{\pi}{6} = \frac{1}{2} , \quad \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} ,
\qquad
\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} , \quad \cos\frac{\pi}{3} = \frac{1}{2} .
$$
Par conséquent, $\tan\dfrac{\pi}{6} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$ et $\tan\dfrac{\pi}{3} = \sqrt{3}$. Les angles $\dfrac{\pi}{6}$ et $\dfrac{\pi}{3}$ correspondent à $30^\circ$ et $60^\circ$. Le sinus de l’un est le cosinus de l’autre parce que les deux angles sont complémentaires.

::grafico{linee="0,0 2,0 1,1.732 0,0" segmenti="1,0,1,1.732" etichette="0.45,-0.3,1;1.45,-0.3,1;0.1,1,2;1.1,0.8,√3;0.35,0.12,60°;0.82,1.2,30°" assi=0 xmin=-0.5 xmax=2.5 ymin=-0.6 ymax=2.1 uguale=1 titolo="La hauteur d’un triangle équilatéral de longueur du côté $2$ a une longueur $\sqrt{3}$ et divise le triangle en deux triangles droit avec des angles $\dfrac{\pi}{3}$ et $\dfrac{\pi}{6}$"}

:::dimostrazione
L’idée est de diviser un triangle équilatéral en deux. Considérer un triangle équilatéral de longueur du côté $2$. Ses angles mesurent $\dfrac{\pi}{3}$. La hauteur vers un côté est aussi une médiane et un bissectrice d’angle, donc il divise le triangle en deux triangles de droite congruents. Chaque côté a une hypoténuse $2$, un côté de longueur $1$ (la moitié du côté), et des angles aigus $\dfrac{\pi}{3}$ et $\dfrac{\pi}{6}$. Par le théorème de Pythagore, l’autre côté, qui est la hauteur, a de la longueur
$$
h = \sqrt{2^2 - 1^2} = \sqrt{3} .
$$
Dans un triangle droit avec l’hypoténuse $1$, la longueur du côté opposée à un angle aigu est la sinus de l’angle, et la longueur du côté adjacente est sa cosinus, parce que le triangle peut être placé dans la même position que le triangle $OHP$ sur le cercle unitaire. Le triangle que nous avons trouvé a l’hypoténue $2$, donc divisez ses longueurs latérales par $2$. La côté opposée à l’angle $\dfrac{\pi}{6}$ est celle de la longueur $1$, de sorte que
$$
\sin\frac{\pi}{6} = \frac{1}{2} ,
\qquad
\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} .
$$
Pour l’angle $\dfrac{\pi}{3}$, les côtés de l’angle droit changent de rôle, donnant $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$.
:::
::::

:::teorema{#tabella-angoli-notevoli titolo="Tableau des angles remarquables"}
Les deux théorèmes précédents et les points où le cercle se rencontre avec les axes donnent le tableau suivant :

| $\alpha$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ |
| --- | --- | --- | --- | --- | --- |
| $\sin\alpha$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos\alpha$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ |
| $\tan\alpha$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | non défini |

Dans le premier quadrant, à mesure que l’angle augmente, le sinus augmente de $0$ à $1$ et le cosinus diminue de $1$ à $0$, comme le montrent les positions des trois points de la figure. Le tableau donne des valeurs exactes pour des expressions telles que
$$
2\sin\frac{\pi}{6} + \tan^2\frac{\pi}{3} - 4\cos^2\frac{\pi}{4} = 2 \cdot \frac{1}{2} + 3 - 4 \cdot \frac{1}{2} = 2 .
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,0.707,0.707;0,0,0.5,0.866" segmenti="0.866,0,0.866,0.5;0.707,0,0.707,0.707;0.5,0,0.5,0.866" punti="0.866,0.5,pieno;0.707,0.707,pieno;0.5,0.866,pieno" etichette="0.95,0.5,π/6;0.78,0.78,π/4;0.5,0.98,π/3" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Les points correspondant aux $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$ et $\dfrac{\pi}{3}$. Au fur et à mesure que l’angle augmente, la coordonnée verticale augmente et la coordonnée horizontale diminue"}

:::

## Angles associés

:::teorema{#angoli-opposti titolo="Un angle et son opposé"}
Pour chaque nombre réel $\alpha$, les identités suivantes sont conservées :
$$
\sin(-\alpha) = -\sin\alpha ,
\qquad
\cos(-\alpha) = \cos\alpha ,
\qquad
\tan(-\alpha) = -\tan\alpha ,
$$
où la dernière identité détient pour $\alpha \neq \dfrac{\pi}{2} + k\pi$. En effet, l’angle $-\alpha$ est la même rotation que $\alpha$ tracé dans la direction opposée, de sorte que son point $P''$ est la réflexion de $P$ à travers l’axe $x$. La réflexion à travers l’axe $x$ préserve la coordonnée horizontale et inverse le signe de la coordonnée verticale. La tangente change de signe parce que son numérateur change de signe et son dénominateur reste le même. Par exemple, $\sin\left( -\dfrac{\pi}{6} \right) = -\dfrac{1}{2}$ et $\cos\left( -\dfrac{\pi}{6} \right) = \dfrac{\sqrt{3}}{2}$.
:::

:::teorema{#angoli-supplementari titolo="Angles supplémentaires"}
Deux angles sont **supplémentaire** si leur somme est $\pi$. Pour chaque nombre réel $\alpha$,
$$
\sin(\pi - \alpha) = \sin\alpha ,
\qquad
\cos(\pi - \alpha) = -\cos\alpha ,
\qquad
\tan(\pi - \alpha) = -\tan\alpha ,
$$
où la dernière identité détient pour $\alpha \neq \dfrac{\pi}{2} + k\pi$. L’arc tracé dans le sens horaire de $(-1, 0)$ au point $P'$ correspondant à $\pi - \alpha$ a une mesure de $\alpha$, de même que l’arc tracé dans le sens antihoraire de $(1, 0)$ à $P$. Les deux arcs sont des reflets l’un de l’autre à travers l’axe $y$, donc $P'$ est la réflexion de $P$ à travers l’axe $y$. La réflexion à travers l’axe $y$ inverse le signe de la coordonnée horizontale et préserve la coordonnée verticale. Par exemple,
$$
\sin\frac{5\pi}{6} = \sin\left( \pi - \frac{\pi}{6} \right) = \frac{1}{2} ,
\qquad
\cos\frac{5\pi}{6} = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2} .
$$
:::

:::teorema{#angoli-differenza-pi titolo="Angles qui diffèrent par π"}
Pour chaque nombre réel $\alpha$, les identités suivantes sont conservées :
$$
\sin(\pi + \alpha) = -\sin\alpha ,
\qquad
\cos(\pi + \alpha) = -\cos\alpha ,
\qquad
\tan(\pi + \alpha) = \tan\alpha ,
$$
où la dernière identité détient pour $\alpha \neq \dfrac{\pi}{2} + k\pi$. Une rotation supplémentaire de $\pi$ conduit $P$ à son point $P'''$, diamétralement opposé, la réflexion de $P$ à l’origine, de sorte que les deux coordonnées changent le signe. Le rapport de deux nombres que les deux signes changent reste le même, de sorte que la tangente ne change pas. Par exemple, $\cos\dfrac{4\pi}{3} = \cos\left( \pi + \dfrac{\pi}{3} \right) = -\dfrac{1}{2}$ et $\tan\dfrac{5\pi}{4} = \tan\dfrac{\pi}{4} = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,-0.866,0.5;0,0,0.866,-0.5;0,0,-0.866,-0.5" punti="0.866,0.5,pieno,P;-0.866,0.5,pieno,P′;0.866,-0.5,pieno,P″;-0.866,-0.5,pieno,P‴" segmenti="-0.866,0.5,0.866,0.5;-0.866,-0.5,0.866,-0.5;0.866,-0.5,0.866,0.5;-0.866,-0.5,-0.866,0.5" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Les points correspondant à $\alpha$, $\pi - \alpha$, $-\alpha$ et $\pi + \alpha$ sont symétriques quant aux axes et à l’origine. Ici $\alpha = \dfrac{\pi}{6}$"}

:::

:::teorema{#angoli-complementari titolo="Angles complémentaires"}
Deux angles sont **complémentaire** si leur somme est $\dfrac{\pi}{2}$. Pour chaque nombre réel $\alpha$,
$$
\sin\left( \frac{\pi}{2} - \alpha \right) = \cos\alpha ,
\qquad
\cos\left( \frac{\pi}{2} - \alpha \right) = \sin\alpha ,
$$
et, lorsque les fonctions sont définies, $\tan\left( \dfrac{\pi}{2} - \alpha \right) = \cot\alpha$. Le point correspondant à $\dfrac{\pi}{2} - \alpha$ est la réflexion de $P$ dans le bisecteur $y = x$, et cette réflexion échange les deux coordonnées. Par exemple, $\cos\dfrac{\pi}{3} = \sin\left( \dfrac{\pi}{2} - \dfrac{\pi}{3} \right) = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$, qui donne la relation entre $\dfrac{\pi}{6}$ et $\dfrac{\pi}{3}$ dans la table d’angle spécial.

Substituer $-\alpha$ pour $\alpha$ et utiliser les formules de l’angle négatif donne aussi
$$
\sin\left( \frac{\pi}{2} + \alpha \right) = \cos\alpha ,
\qquad
\cos\left( \frac{\pi}{2} + \alpha \right) = -\sin\alpha .
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,0.5,0.866" punti="0.866,0.5,pieno,P;0.5,0.866,pieno,Q" segmenti="-1.3,-1.3,1.3,1.3;0.866,0.5,0.5,0.866" etichette="1,1.25,y = x" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Le point $Q$ correspondant à $\dfrac{\pi}{2} - \alpha$ est le reflet de $P$ sur la droite $y = x$, de sorte que les coordonnées sont échangées"}

:::

:::esempio{titolo="Réduction au premier quadrant"}
Les identités et la périodicité des angles associés donnent les valeurs trigonométriques exactes pour tout angle qui diffère d’un angle spécial par un multiple de $\dfrac{\pi}{2}$.

- $\sin\dfrac{7\pi}{6} = \sin\left( \pi + \dfrac{\pi}{6} \right) = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$.
- $\cos\dfrac{5\pi}{3} = \cos\left( 2\pi - \dfrac{\pi}{3} \right) = \cos\left( -\dfrac{\pi}{3} \right) = \dfrac{1}{2}$, en utilisant la périodicité d’abord et ensuite l’identité de l’angle négatif.
- $\tan\dfrac{3\pi}{4} = \tan\left( \pi - \dfrac{\pi}{4} \right) = -\tan\dfrac{\pi}{4} = -1$.
- $\cos\dfrac{17\pi}{4} = \cos\left( \dfrac{\pi}{4} + 2 \cdot 2\pi \right) = \cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.

Dans chaque cas, le signe du résultat correspond à celui prédit par le quadrant de l’angle d’origine. Par exemple, $\dfrac{7\pi}{6}$ est dans le troisième quadrant, où le sinus est négatif.
:::

## Courbes du sinus, du cosinus et de la tangente

:::definizione{#funzione-periodica titolo="Fonctions périodiques"}
Une fonction $f$ avec le domaine $D$ est **périodique** s’il y a un nombre $T > 0$ tel que, pour chaque $x$ dans $D$, la valeur $x + T$ appartient également à $D$ et
$$
f(x + T) = f(x) .
$$
Le plus petit nombre $T > 0$ avec cette propriété est appelé la **période** de la fonction. Le graphique d’une fonction périodique se compose d’une section de largeur $T$ qui se répète à droite et à gauche. Pour le dessiner, il suffit donc d’étudier la fonction sur un intervalle de longueur $T$. Par exemple, la fonction $\sin x$ a la période $2\pi$ par le théorème sur des angles qui diffèrent par un multiple de $2\pi$. Aucun nombre positif inférieur à $2\pi$ n’a la même propriété, puisque la valeur $1$ est atteinte en $\left[ 0, 2\pi \right)$ seulement à $x = \dfrac{\pi}{2}$.
:::

:::teorema{#grafico-seno titolo="Courbe de la fonction sinus"}
Soit $x$ l’angle mesuré en radians. La fonction $y = \sin x$ possède les propriétés suivantes.

- Le domaine est $\mathbb{R}$ et l’image est $[-1, 1]$.
- La fonction est périodique avec la période $2\pi$.
- La fonction est **impaire**, c’est-à-dire que $\sin(-x) = -\sin x$. Sa courbe est donc symétrique par rapport à l’origine.
- Les zéros sont $x = k\pi$. Le $1$ maximum est atteint à $x = \dfrac{\pi}{2} + 2k\pi$, et le $-1$ minimum à $x = \dfrac{3\pi}{2} + 2k\pi$, avec $k \in \mathbb{Z}$.
- La fonction augmente sur $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ et diminue sur $\left[ \dfrac{\pi}{2}, \dfrac{3\pi}{2} \right]$.

Ces propriétés peuvent être lues à partir du cercle de l’unité en suivant la coordonnée verticale de $P$ à mesure que l’angle augmente. Par exemple, lorsque $x$ va de $0$ à $\dfrac{\pi}{2}$, le point $P$ passe de $(1, 0)$ à $(0, 1)$ et sa coordonnée verticale augmente de $0$ à $1$. Le graphique est appelé une **onde sinusoïdale**.

::grafico{f="sin(x)" punti="1.571,1,pieno;4.712,-1,pieno;3.1416,0,pieno;6.283,0,pieno" etichette="3.2,0.35,π;6.3,0.35,2π" xmin=-7 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x" titolo="La vague sinusoïdale $y = \sin x$ a des zéros à $k\pi$, un maximum de $1$ à $\dfrac{\pi}{2}$, et un minimum de $-1$ à $\dfrac{3\pi}{2}$. Ces répétitions avec la période $2\pi$"}

:::

:::teorema{#grafico-coseno titolo="Courbe de la fonction cosinus"}
La fonction $y = \cos x$ a le domaine $\mathbb{R}$, l’image $[-1, 1]$ et la période $2\pi$. Elle est **paire**, c’est-à-dire que $\cos(-x) = \cos x$. Sa courbe est donc symétrique par rapport à l’axe $y$. Les zéros sont $x = \dfrac{\pi}{2} + k\pi$. Le $1$ maximum est atteint à $x = 2k\pi$ et le $-1$ minimum à $x = \pi + 2k\pi$, avec $k \in \mathbb{Z}$. La fonction diminue sur $[0, \pi]$ et augmente sur $[\pi, 2\pi]$.

Par l’identité de l’angle complémentaire, $\cos x = \sin\left( x + \dfrac{\pi}{2} \right)$ pour chaque $x$. Le graphique de cosinus est donc le graphique sinusal décalé $\dfrac{\pi}{2}$ à gauche. C’est pourquoi il est appelé une **Onde de cosinus**, et il est aussi un sinusoïde. Par exemple, le maximum de sinus à $\dfrac{\pi}{2}$ correspond au maximum de cosinus à $0$.

::grafico{f="cos(x);sin(x)" punti="0,1,pieno;1.571,1,pieno;3.1416,-1,pieno" etichette="3.1,-1.4,π" xmin=-7 xmax=7 ymin=-2 ymax=2 legenda="y = \cos x;y = \sin x" titolo="Le graphique de $y = \cos x$ est le graphique de $y = \sin x$ déplacé $\dfrac{\pi}{2}$ à gauche"}

:::

:::teorema{#grafico-tangente titolo="Courbe de la fonction tangente"}
La fonction $y = \tan x$ possède les propriétés suivantes.

- Le domaine est $\mathbb{R} \setminus \left\{ \dfrac{\pi}{2} + k\pi \mid k \in \mathbb{Z} \right\}$ et l’image est $\mathbb{R}$.
- La fonction est périodique avec la période $\pi$ par l’identité pour les angles qui diffèrent par $\pi$.
- La fonction est impaire et ses zéros sont $x = k\pi$.
- La fonction augmente sur chaque intervalle $\left( -\dfrac{\pi}{2} + k\pi, \dfrac{\pi}{2} + k\pi \right)$.
- Les droites $x = \dfrac{\pi}{2} + k\pi$ sont **asymptotes verticaux**. Alors que $x$ approche de $\dfrac{\pi}{2}$ à gauche, la tangente prend des valeurs positives de plus en plus grandes. Alors que $x$ approche de $\dfrac{\pi}{2}$ à partir de la droite, il prend des valeurs négatives de plus en plus grandes.

Ce comportement découle de l’interprétation géométrique de la tangente parce que, pour $\alpha$ moins de $\dfrac{\pi}{2}$ et près de $\dfrac{\pi}{2}$, le point $T$ est très élevé sur la droite $x = 1$. Par exemple, $\tan 1.5 \approx 14.1$ et $\tan 1.56 \approx 92.6$.

::grafico{f="tan(x)" asintoti="x=-4.712;x=-1.571;x=1.571;x=4.712" punti="0.785,1,pieno;-0.785,-1,pieno;3.1416,0,pieno" xmin=-6 xmax=6 ymin=-4 ymax=4 legenda="y = \tan x" titolo="La fonction $y = \tan x$ a la période $\pi$ et les asymptotes verticaux $x = \dfrac{\pi}{2} + k\pi$. Sa valeur est $1$ à $\dfrac{\pi}{4}$"}

:::

## Sinusoïdes de la forme y = A sin(ωx + φ) + b

:::definizione{#sinusoide titolo="Fonctions sinusoïdales"}
De nombreux phénomènes périodiques peuvent être décrits par des fonctions dont les graphiques ont la forme du sinus, avec différentes hauteurs, largeurs et positions. Une **fonction sinusoïdale** est une fonction
$$
y = A\sin(\omega x + \varphi) + b ,
$$
avec $A > 0$, $\omega > 0$, et les paramètres réels $\varphi$ et $b$. Les paramètres ont les noms suivants.

- $A$ est le **amplitude** et donne la distance que le graphique monte au-dessus et tombe sous la droite $y = b$.
- $\omega$ est la **fréquence angulaire** et indique combien d’oscillations complètes se produisent dans un intervalle de longueur $2\pi$.
- $\varphi$ est la **phase initiale** et détermine où dans l’oscillation la fonction commence à $x = 0$.
- $b$ est le décalage vertical, et la droite $y = b$ est la droite à propos de laquelle le graphique oscille.

Par exemple, la fonction $y = 3\sin(2x)$ a une amplitude $3$, fréquence angulaire $2$, phase $0$ et $b = 0$. Cosinus donne la même forme parce que $A\cos(\omega x + \varphi) + b = A\sin\left( \omega x + \varphi + \dfrac{\pi}{2} \right) + b$.
:::

::::teorema{#periodo-sinusoide titolo="Période, ensemble des valeurs et déphasage d’une sinusoïde"}
Soit $y = A\sin(\omega x + \varphi) + b$ avec $A > 0$ et $\omega > 0$. Alors

- la période est $T = \dfrac{2\pi}{\omega}$ ;
- l’image est $[b - A, b + A]$ ;
- le graphique est obtenu à partir de celui de $y = A\sin(\omega x) + b$ par un déplacement horizontal de $-\dfrac{\varphi}{\omega}$, à droite si $\varphi < 0$ et à gauche si $\varphi > 0$. Le numéro $-\dfrac{\varphi}{\omega}$ s’appelle le **changement de phase**.

Par exemple, $y = 5\sin\left( \dfrac{x}{2} \right)$ a la période $\dfrac{2\pi}{\frac{1}{2}} = 4\pi$ et l’image $[-5, 5]$. La fonction $y = \sin(3x) - 2$ a la période $\dfrac{2\pi}{3}$ et l’image $[-3, -1]$.

:::dimostrazione
L’idée est que l’argument $\omega x + \varphi$ doit augmenter de $2\pi$ pour que le sinus répète ses valeurs. Définit $f(x) = A\sin(\omega x + \varphi) + b$. Pour chaque $x$,
$$
f\left( x + \frac{2\pi}{\omega} \right) = A\sin\left( \omega x + 2\pi + \varphi \right) + b = A\sin(\omega x + \varphi) + b = f(x) ,
$$
parce que sinus a la période $2\pi$. Le nombre $\dfrac{2\pi}{\omega}$ est le plus petit avec cette propriété, puisque l’argument $\omega x + \varphi$ traverse un intervalle de longueur $\omega \cdot T$ alors que $x$ traverse un intervalle de longueur $T$, et sinus répète ses valeurs seulement après un intervalle de longueur au moins $2\pi$.

Sinus prend chaque valeur de $[-1, 1]$, donc $A\sin(\omega x + \varphi)$ prend chaque valeur de $[-A, A]$ parce que $A > 0$. L’ajout de $b$ donne l’intervalle $[b - A, b + A]$.

Enfin, $\omega x + \varphi = \omega\left( x + \dfrac{\varphi}{\omega} \right)$, donc $f(x) = g\left( x + \dfrac{\varphi}{\omega} \right)$ avec $g(x) = A\sin(\omega x) + b$. Le graphique de $g\left( x - c \right)$ est le graphique de $g$ décalé horizontalement par $c$, et ici $c = -\dfrac{\varphi}{\omega}$.
:::
::::

:::esempio{titolo="Analyser un sinusoïde"}
Considérer la fonction
$$
y = 2\sin\left( 2x - \frac{\pi}{3} \right) + 1 .
$$
L’amplitude est $A = 2$ et la fréquence angulaire est $\omega = 2$, donc la période est $T = \dfrac{2\pi}{2} = \pi$. L’image est $[1 - 2, 1 + 2] = [-1, 3]$. Le décalage de phase est $-\dfrac{\varphi}{\omega} = \dfrac{\pi}{6}$, donc le graphique est celui de $y = 2\sin(2x) + 1$ déplacé $\dfrac{\pi}{6}$ à droite.

La fonction atteint son maximum $3$ lorsque l’argument de la sinus est égal à $\dfrac{\pi}{2} + 2k\pi$ :
$$
2x - \frac{\pi}{3} = \frac{\pi}{2} + 2k\pi
\quad \Longrightarrow \quad
2x = \frac{5\pi}{6} + 2k\pi
\quad \Longrightarrow \quad
x = \frac{5\pi}{12} + k\pi .
$$
Le graphique croise la droite $y = 1$ lorsque l’argument est un multiple de $\pi$, c’est-à-dire à $x = \dfrac{\pi}{6} + k\,\dfrac{\pi}{2}$. Le premier point de ce type avec $x \geq 0$ est $\left( \dfrac{\pi}{6}, 1 \right)$, et de là le graphique augmente à son maximum à $x = \dfrac{5\pi}{12} \approx 1.31$.

::grafico{f="2*sin(2*x-pi/3)+1;2*sin(2*x)+1" segmenti="-4,1,4,1" punti="1.309,3,pieno;0.524,1,pieno" xmin=-4 xmax=4 ymin=-2 ymax=4 legenda="y = 2\sin\left(2x - \frac{\pi}{3}\right) + 1;y = 2\sin(2x) + 1" titolo="Le sinusoïde $y = 2\sin\left( 2x - \dfrac{\pi}{3} \right) + 1$ a la période $\pi$, oscille entre $-1$ et $3$ autour de la droite $y = 1$, et est déplacé $\dfrac{\pi}{6}$ vers la droite"}

:::

:::attenzione
Les fonctions $\sin(2x)$ et $2\sin x$ sont différentes. Le coefficient de $x$ change la période, tandis que le coefficient de la sinus change l’amplitude. En $x = \dfrac{\pi}{2}$, nous avons $\sin(2x) = \sin\pi = 0$, alors que $2\sin\dfrac{\pi}{2} = 2$. La première fonction a la période $\pi$ et l’image $[-1, 1]$, et la seconde la période $2\pi$ et l’image $[-2, 2]$.

::grafico{f="sin(2*x);2*sin(x)" punti="1.571,0,pieno;1.571,2,pieno" xmin=-4 xmax=4 ymin=-3 ymax=3 legenda="y = \sin(2x);y = 2\sin x" titolo="À $x = \dfrac{\pi}{2}$ la valeur de $\sin(2x)$ est $0$ et la valeur de $2\sin x$ est $2$"}

:::

:::esempio{titolo="Du graphique à la formule"}
Un sinusoïde de la forme $y = A\sin(\omega x) + b$, avec $A > 0$ et $\omega > 0$, a un maximum de $4$, minimum $-2$, et deux pics consécutifs à distance $\dfrac{2\pi}{3}$. Sa droite médiane se situe à mi-chemin entre son maximum et son minimum, donc
$$
b = \frac{4 + (-2)}{2} = 1 ,
\qquad
A = \frac{4 - (-2)}{2} = 3 .
$$
La distance entre les pics consécutifs est la période, donc $\dfrac{2\pi}{\omega} = \dfrac{2\pi}{3}$ et $\omega = 3$. La fonction est $y = 3\sin(3x) + 1$.
:::

## Mouvement harmonique simple

:::definizione{#moto-armonico titolo="Mouvement harmonique simple"}
Un point se déplaçant le long d’une droite est dit subir **mouvement harmonique simple** si sa position $x$ au moment $t$ est donnée par
$$
x(t) = A\cos(\omega t + \varphi) ,
$$
avec $A > 0$ et $\omega > 0$. Le point oscille entre les positions $-A$ et $A$ autour du centre de l’oscillation $x = 0$. Les quantités décrivant le mouvement sont les suivantes.

- $A$ est l’amplitude mesurée en mètres.
- $\omega$ est la fréquence angulaire, mesurée en radians par seconde.
- La **période** $T = \dfrac{2\pi}{\omega}$ est le temps d’une oscillation complète, en secondes.
- La **fréquence** $f = \dfrac{1}{T} = \dfrac{\omega}{2\pi}$ est le nombre d’oscillations par seconde, en hertz ($\text{Hz}$).
- $\varphi$ est la phase initiale et détermine la position au temps $t = 0$, qui est $x(0) = A\cos\varphi$.

Un simple mouvement harmonique décrit, par exemple, une masse attachée à un oscillant à ressort sans frottement, ou un pendule subissant de petites oscillations. La période d’un printemps est étudiée en physique.
:::

:::teorema{#moto-armonico-circolare titolo="Mouvement harmonique simple et mouvement circulaire uniforme"}
Soit $Q$ un point se déplaçant sur un cercle avec le centre $O$ et le rayon $A$ à vitesse angulaire constante $\omega$, en partant de la position donnée par l’angle $\varphi$. Ensuite, la projection de $Q$ sur l’axe $x$ subit un simple mouvement harmonique décrit par $x(t) = A\cos(\omega t + \varphi)$.

En effet, au moment $t$, le rayon $OQ$ a balayé l’angle $\omega t$, de sorte que son angle avec l’axe $x$ positif est $\omega t + \varphi$. Les coordonnées de $Q$ sont donc celles du point du cercle d’unité correspondant à $\omega t + \varphi$ multiplié par le rayon $A$, et sa coordonnée horizontale est $A\cos(\omega t + \varphi)$. C’est pourquoi la fréquence angulaire du simple mouvement harmonique est mesurée en radians par seconde, comme la vitesse angulaire de $Q$.
:::

:::esempio{titolo="Une masse fixée à un ressort"}
Une masse attachée à un ressort oscille avec l’amplitude $A = 10\ \text{cm}$ et la période $T = 2\ \text{s}$. Au moment $t = 0$, il est à la position $x = 10\ \text{cm}$. La fréquence angulaire est
$$
\omega = \frac{2\pi}{T} = \frac{2\pi}{2} = \pi\ \text{rad/s} ,
$$
et la fréquence est $f = \dfrac{1}{2}\ \text{Hz} = 0.5\ \text{Hz}$. Comme $x(0) = A\cos\varphi = A$, nous avons $\cos\varphi = 1$ et pouvons choisir $\varphi = 0$. L’équation du mouvement, avec $x$ en centimètres et $t$ en secondes, est donc
$$
x(t) = 10\cos(\pi t) .
$$
Au temps $t = 0.5\ \text{s}$, la masse passe par le centre parce que $x(0.5) = 10\cos\dfrac{\pi}{2} = 0$, et au temps $t = 1\ \text{s}$, c’est à l’autre extrême parce que $x(1) = 10\cos\pi = -10$. À l’époque, $t = \dfrac{1}{3}\ \text{s}$ est $x = 10\cos\dfrac{\pi}{3} = 5\ \text{cm}$.

::grafico{f="10*cos(pi*x)" punti="0,10,pieno;0.5,0,pieno;1,-10,pieno;2,10,pieno" nomi="t,x" xmin=0 xmax=4 ymin=-12 ymax=12 legenda="x(t) = 10\cos(\pi t)" titolo="Position $x(t) = 10\cos(\pi t)$, en centimètres, d’une masse oscillant avec l’amplitude $10\ \text{cm}$ et la période $2\ \text{s}$"}

:::

## Fonctions trigonométriques réciproques

:::definizione{#arcoseno titolo="Arcsinus"}
La fonction sinus n’est pas un à un sur $\mathbb{R}$, par exemple $\sin\dfrac{\pi}{6} = \sin\dfrac{5\pi}{6} = \dfrac{1}{2}$. Pour définir son inverse, limiter la fonction sinus à l’intervalle $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$. Sur cet intervalle, le sinus augmente, donc un à un, et prend chaque valeur en $[-1, 1]$.

Pour chaque $x \in [-1, 1]$, le **arcsinus** de $x$, indiqué par $\arcsin x$, est l’angle unique $y$ de telle sorte que
$$
\begin{cases}
\sin y = x \\[4pt]
-\dfrac{\pi}{2} \leq y \leq \dfrac{\pi}{2} .
\end{cases}
$$
La fonction $y = \arcsin x$ a donc le domaine $[-1, 1]$ et l’image $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$. Elle est croissante et impaire. Par exemple, $\arcsin\dfrac{1}{2} = \dfrac{\pi}{6}$ parce que $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$ et $\dfrac{\pi}{6}$ appartiennent à l’intervalle. Cependant, $\dfrac{5\pi}{6}$ n’est pas l’arcsinus de $\dfrac{1}{2}$ car elle se trouve en dehors de l’intervalle. De même, $\arcsin(-1) = -\dfrac{\pi}{2}$.

Le graphique d’arcsinus est la réflexion sur la droite $y = x$ du graphique de sinus limité à $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, comme pour toute fonction réciproque.

::grafico{f="asin(x)" curve="t,sin(t),-1.5708,1.5708" segmenti="-2,-2,2,2" punti="1,1.571,pieno;-1,-1.571,pieno;0.5,0.524,pieno" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda="y = \arcsin x;y = \sin x \text{ sur } \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]" titolo="Le graphique de $y = \arcsin x$ est la réflexion sur la droite $y = x$ du graphique de sinus limité à $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$"}

:::

:::definizione{#arcocoseno titolo="Arccosinus"}
Le cosinus diminue sur l’intervalle $[0, \pi]$ et prend chaque valeur en $[-1, 1]$ là. Pour chaque $x \in [-1, 1]$, le **Arccosinus** de $x$, indiqué par $\arccos x$, est l’angle unique $y$ de telle sorte que
$$
\begin{cases}
\cos y = x \\[4pt]
0 \leq y \leq \pi .
\end{cases}
$$
La fonction $y = \arccos x$ a le domaine $[-1, 1]$ et l’image $[0, \pi]$ et est décroissante. Par exemple, $\arccos 0 = \dfrac{\pi}{2}$ et $\arccos\left( -\dfrac{1}{2} \right) = \dfrac{2\pi}{3}$ parce que $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$ et $\dfrac{2\pi}{3}$ appartiennent à $[0, \pi]$. La fonction arccosinus n’est pas impaire. L’identité de l’angle supplémentaire donne $\arccos(-x) = \pi - \arccos x$, et en effet $\arccos\left( -\dfrac{1}{2} \right) = \pi - \dfrac{\pi}{3}$.

::grafico{f="acos(x)" punti="-1,3.1416,pieno;0,1.571,pieno;1,0,pieno;-0.5,2.094,pieno" xmin=-2 xmax=2 ymin=-1 ymax=4 uguale=1 legenda="y = \arccos x" titolo="La fonction $y = \arccos x$ diminue et prend la valeur $\pi$ à $-1$, $\dfrac{\pi}{2}$ à $0$, et $0$ à $1$"}

:::

:::definizione{#arcotangente titolo="Arctangente"}
Tangent augmente sur l’intervalle $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ et prend chaque valeur réelle là-bas. Pour chaque $x \in \mathbb{R}$, le **Arctique** de $x$, indiqué par $\arctan x$, est l’angle unique $y$ de telle sorte que
$$
\begin{cases}
\tan y = x \\[4pt]
-\dfrac{\pi}{2} < y < \dfrac{\pi}{2} .
\end{cases}
$$
La fonction $y = \arctan x$ a le domaine $\mathbb{R}$ et l’image $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$. Elle est croissante et impaire. Les droites $y = \dfrac{\pi}{2}$ et $y = -\dfrac{\pi}{2}$ sont **asymptotes horizontaux**, car pour le $x$ positif, l’arctangente est proche de $\dfrac{\pi}{2}$ et pour le $x$ négatif de grande ampleur il est proche de $-\dfrac{\pi}{2}$. Par exemple, $\arctan 1 = \dfrac{\pi}{4}$ et $\arctan\left( -\sqrt{3} \right) = -\dfrac{\pi}{3}$.

::grafico{f="atan(x)" asintoti="y=1.571;y=-1.571" punti="1,0.785,pieno;-1,-0.785,pieno" xmin=-6 xmax=6 ymin=-2 ymax=2 legenda="y = \arctan x" titolo="La fonction $y = \arctan x$ augmente sur $\mathbb{R}$ et a des asymptotes horizontaux $y = \dfrac{\pi}{2}$ et $y = -\dfrac{\pi}{2}$"}

:::

:::teorema{#composizione-inverse titolo="Composition avec les fonctions réciproques"}
Les identités suivantes sont présentes :
$$
\sin(\arcsin x) = x \quad \text{pour } x \in [-1, 1] ,
\qquad
\arcsin(\sin x) = x \quad \text{pour } x \in \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right] ,
$$
avec des identités analogues pour le cosinus, où $x \in [0, \pi]$ dans le second, et pour la tangente, où $x \in \left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$. La première identité découle de la définition, car $\arcsin x$ est un angle dont le sinus est $x$. La seconde demande que $x$ appartienne à l’intervalle sur lequel le sinus a été inversé.

La première identité pythagorienne donne aussi les autres fonctions trigonométriques d’un arcsinus. Par exemple, laissez $y = \arcsin\dfrac{3}{5}$. Ensuite $\sin y = \dfrac{3}{5}$ et $y \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, où le cosinus est non négative, donc $\cos\left( \arcsin\dfrac{3}{5} \right) = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$.
:::

:::attenzione
Pour un angle en dehors de l’intervalle $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, l’arcsinus de sa sinus diffère de l’angle d’origine. En $x = \dfrac{5\pi}{6}$, nous avons $\sin\dfrac{5\pi}{6} = \dfrac{1}{2}$, donc
$$
\arcsin\left( \sin\frac{5\pi}{6} \right) = \arcsin\frac{1}{2} = \frac{\pi}{6} \neq \frac{5\pi}{6} .
$$
De même, l’équation $\sin x = \dfrac{1}{2}$ a infiniment de solutions, et $\arcsin\dfrac{1}{2}$ ne donne qu’une seule d’entre elles. Toutes les solutions sont trouvées dans le chapitre sur les équations trigonométriques.
:::
