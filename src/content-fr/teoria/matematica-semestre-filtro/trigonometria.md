---
titolo: "Trigonométrie et triangles rectangles"
sommario: "Utiliser les triangles rectangles, les angles, les fonctions trigonométriques et les projections pour déterminer des distances, des directions et des composantes."
---

## Côtés d’un triangle rectangle

:::definizione{titolo="Côtés de l’angle droit et hypoténuse"}
Un **triangle rectangle** possède un angle droit. Les deux côtés qui forment cet angle sont les côtés de l’angle droit. Le côté opposé à cet angle est l’hypoténuse. Une fois l’un des angles aigus choisi, le côté de l’angle droit situé en face est le côté *opposé* et l’autre est le côté *adjacent*. Si on change d’angle de référence, l’hypoténuse reste la même et les deux autres côtés échangent leurs rôles.

Cette distinction se produit dans les problèmes impliquant deux distances perpendiculaires. Par exemple, supposons que nous atteignions un point en déplaçant quatre centimètres horizontalement et ensuite trois verticalement. Ces deux segments sont les côtés de l’angle droit. La distance directe du point de départ au point d’arrivée est la longueur de l’hypoténuse.
:::

::::teorema{#pitagora titolo="Théorème de Pythagore"}
Dans un triangle rectangle dont les côtés de l’angle droit mesurent $a$ et $b$ et l’hypoténuse $c$,
$$
c^2=a^2+b^2.
$$
Puisque les longueurs sont positives, l’identité donne $c=\sqrt{a^2+b^2}$. Si on connaît l’hypoténuse et le côté de l’angle droit $a$, l’autre côté mesure $b=\sqrt{c^2-a^2}$.

:::dimostrazione
Placez une copie du triangle dans chaque coin d’un carré de côté $a+b$. De chaque côté du carré extérieur, les deux triangles adjacents occupent un segment de longueur $a$ et un de longueur $b$. Leurs quatre hypoténus forment les côtés de la figure intérieure. Chaque angle intérieur est un angle droit car il forme un angle droit avec les deux angles aigus du triangle. La figure intérieure est donc un carré de côté $c$.

La surface de la place extérieure est $(a+b)^2$. Soustraction quatre fois la surface d’un triangle donne
$$
c^2=(a+b)^2-4\cdot\frac{ab}{2}=a^2+b^2.
$$
:::
::::

:::esempio{titolo="Distance directe et trajet comportant un virage à angle droit"}
Un point déplace $4\,\mathrm{cm}$ à droite de $A$ à $B$, puis $3\,\mathrm{cm}$ vers le haut de $B$ à $C$. L’angle à $B$ est un angle droit. La distance entre $A$ et $C$ est
$$
c=\sqrt{4^2+3^2}\,\mathrm{cm}
=\sqrt{25}\,\mathrm{cm}
=5\,\mathrm{cm}.
$$
La longueur du trajet le long des côtés de l’angle droit vaut $7\,\mathrm{cm}$. Dans un problème de déplacement, l’hypoténuse donne la distance entre les positions initiales et finales, tandis que la longueur du chemin dépend des segments effectivement parcourus.

::grafico{assi=0 uguale=1 xmin=-0.55 xmax=4.95 ymin=-0.52 ymax=3.55 linee="0,0 4,0 4,3 0,0;3.72,0 3.72,0.28 4,0.28" etichette="-0.15,-0.19,A;4.08,-0.19,B;4.08,3.05,C;1.79,-0.23,4 cm;4.18,1.38,3 cm;1.54,1.67,5 cm" titolo="Les côtés de l’angle droit représentent les déplacements horizontal et vertical. L’hypoténuse représente la distance directe."}
:::

:::osservazione{titolo="Vérifier si un triangle est rectangle"}
La relation pythagorienne peut également être utilisée pour identifier un triangle rectangle. Supposons qu’un triangle ait des longueurs latérales $a,b,c$, avec $c$ le plus long, et que $c^2=a^2+b^2$. Construire un triangle rectangle dont les côtés de l’angle droit mesurent $a$ et $b$. Par le théorème de Pythagore, son hypoténuse a la longueur $c$. Les trois paires de côtés correspondants sont donc égales, de sorte que les deux triangles sont congruents. Ainsi, l’angle opposé à $c$ dans le triangle d’origine est également un angle droit.

Par exemple, les longueurs latérales de $8\,\mathrm{cm}$, $15\,\mathrm{cm}$ et $17\,\mathrm{cm}$ donnent $8^2+15^2=64+225=289=17^2$. On peut donc prendre le côté $17\,\mathrm{cm}$ comme hypoténuse et appliquer les rapports trigonométriques aux angles aigus.
:::

## Degrés, radians et longueur d’arc

:::definizione{#radianti titolo="Mesure en radians"}
Un tour complet mesure $360^\circ$. Dans un cercle de rayon $r>0$, un angle central subtend un arc. Si l’arc a une longueur $s$, la mesure radienne positive de l’angle est le rapport $\theta=\dfrac{s}{r}$. Un **radian** est donc l’angle qui sous-tend un arc de longueur égale au rayon.

La circonférence est $2\pi r$, donc un tour complet mesure $2\pi\,\mathrm{rad}$. Un angle plat mesure donc $180^\circ=\pi\,\mathrm{rad}$. Les deux mesures décrivent le même angle. Le rapport entre la mesure radianne et la mesure du degré est donc constant.
$$
\begin{aligned}
\theta_{\mathrm{rad}}&=\theta_{\mathrm{deg}}\frac{\pi}{180},\\[6pt]
\theta_{\mathrm{deg}}&=\theta_{\mathrm{rad}}\frac{180}{\pi}.
\end{aligned}
$$
:::

:::esempio{titolo="Arc de longueur égale au rayon"}
Sur un cercle de rayon $2\,\mathrm{cm}$, un arc a une longueur $2\,\mathrm{cm}$ lorsque l’angle central est $1\,\mathrm{rad}$. Sur un cercle avec deux fois le rayon, le même angle subtend un arc deux fois plus long. Ceci est dû au fait que le rapport longueur/rayon de l’arc est inchangé.

::grafico{assi=0 uguale=1 xmin=-2.35 xmax=2.8 ymin=-2.26 ymax=2.3 curve="2*cos(t),2*sin(t),0,1;2*cos(t),2*sin(t),1,6.283185307179586;0.65*cos(t),0.65*sin(t),0,1" linee="2,0 0,0 1.080604612,1.682941970" etichette="0.73,0.19,1 rad;1.14,-0.22,r = 2 cm;1.72,1.27,arc de 2 cm" legenda=0 titolo="Le rapport longueur/rayon de l’arc est un, de sorte que l’angle mesure un radian."}
:::

:::esempio{titolo="Passer des degrés à la longueur d’arc et inversement"}
Une roue de rayon $24\,\mathrm{cm}$ tourne à travers $150^\circ$. Pour calculer la longueur de l’arc tracée par un point sur la jante, exprimez d’abord l’angle en radians.
$$
\begin{aligned}
\theta&=150\cdot\frac{\pi}{180}\,\mathrm{rad}
=\frac{5\pi}{6}\,\mathrm{rad},\\[6pt]
s&=24\,\mathrm{cm}\cdot\frac{5\pi}{6}
=20\pi\,\mathrm{cm}.
\end{aligned}
$$
Pour vérifier, observez que $150^\circ$ est cinq douzièmes d’un virage. Cinq-douzièmes de la circonférence, qui est $48\pi\,\mathrm{cm}$, donne en effet $20\pi\,\mathrm{cm}$. Pour le calcul inverse, diviser la longueur de l’arc par le rayon pour obtenir l’angle en radians. Par exemple, un arc de longueur $7\pi\,\mathrm{m}$ sur un cercle de rayon $9\,\mathrm{m}$ correspond à $\dfrac{7\pi}{9}\,\mathrm{rad}$ ou $140^\circ$.
:::

:::attenzione{titolo="Unités de la formule de longueur de l’arc"}
La formule $s=r\theta$ utilise la valeur numérique de l’angle dans les radians. Si un angle mesure $90^\circ$ et que le rayon est $4\,\mathrm{m}$, l’arc est le quart de la circonférence. La conversion donne $\theta=\dfrac{\pi}{2}\,\mathrm{rad}$, donc $s=2\pi\,\mathrm{m}$. L’utilisation du nombre $90$ dans la formule donnerait $360\,\mathrm{m}$, plus que la circonférence entière.

Pour un mouvement le long du bord, on calcule la distance parcourue à partir de la valeur absolue de l’angle balayé. Par exemple, une rotation dans le sens horaire de $90^\circ$ a un angle signé de $-\dfrac{\pi}{2}\,\mathrm{rad}$, mais la distance parcourue le long de la jante est positive, $2\pi\,\mathrm{m}$.
:::

## Sinus, cosinus et tangente dans un triangle rectangle<span id="sinus-cosinus-et-tangent-dans-un-triangle"></span>

:::definizione{#rapporti titolo="Rapports trigonométriques d’un angle aigu"}
Soit $\theta$ un angle aigu dans un triangle rectangle. Notons $a$ le côté opposé à $\theta$, $b$ le côté adjacent et $c$ l’hypoténuse. Les trois ratios sont les suivants :
$$
\begin{aligned}
\sin\theta&=\frac{a}{c},\\[6pt]
\cos\theta&=\frac{b}{c},\\[6pt]
\tan\theta&=\frac{a}{b}.
\end{aligned}
$$
Les côtés sont mesurés dans la même unité, de sorte que les rapports sont sans dimension. Les triangles rectangles avec le même angle aigu sont similaires, de sorte que leurs longueurs latérales correspondantes sont proportionnelles. Ainsi, les trois rapports dépendent uniquement de l’angle, même si le triangle est agrandi. La séparation du sinus par le cosinus donne $\dfrac{\frac{a}{c}}{\frac{b}{c}}=\dfrac{a}{b}$, la tangente.
:::

:::esempio{titolo="Triangles semblables et rapport des côtés de l’angle droit"}
Dans un triangle rectangle, le côté opposé à $\theta$ mesure $1\,\mathrm{m}$ et le côté adjacent mesure $2\,\mathrm{m}$. Dans un second triangle, les côtés correspondants mesurent $2\,\mathrm{m}$ et $4\,\mathrm{m}$. Chaque côté du deuxième triangle est deux fois plus long. Les tangents sont donc les deux $\dfrac{1}{2}$. Le même facteur d’échelle annule les ratios pour le sinus et le cosinus.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=7.85 ymin=-0.6 ymax=2.55 curve="0.59*cos(t),0.59*sin(t),0,0.463647609;3+0.59*cos(t),0.59*sin(t),0,0.463647609" legenda=0 linee="0,0 2,0 2,1 0,0;1.8,0 1.8,0.2 2,0.2;3,0 7,0 7,2 3,0;6.77,0 6.77,0.23 7,0.23" etichette="0.72,-0.29,2 m;2.12,0.44,1 m;4.64,-0.29,4 m;7.14,0.92,2 m;0.67,0.12,θ;3.69,0.12,θ" titolo="Le deuxième triangle a deux fois plus de longueur du côté que le premier. Le rapport du côté opposé au côté adjacent reste constant."}
:::

:::esempio{titolo="Calculer un dénivelé à partir d’une distance horizontale"}
Un point est observé à un angle d’élévation de $30^\circ$. La distance horizontale entre l’observateur et la droite verticale passant par le point est $9\,\mathrm{m}$. Le dénivelé $h$ correspond au côté opposé et les neuf mètres à la longueur du côté adjacent. Ainsi, le rapport entre les deux est la tangente.
$$
\begin{aligned}
\frac{h}{9\,\mathrm{m}}&=\tan 30^\circ=\frac{1}{\sqrt{3}},\\[6pt]
h&=\frac{9}{\sqrt{3}}\,\mathrm{m}=3\sqrt{3}\,\mathrm{m}.
\end{aligned}
$$
La distance de visibilité est l’hypoténuse. Pour la déterminer à partir des mêmes données, utiliser le cosinus, qui relie le côté horizontal à l’hypoténuse. Le choix de la fonction dépend donc de la façon dont les deux côtés entrent le calcul.
:::

:::osservazione{titolo="Pente, angle et unités"}
La pente d’un étirement droit est sa montée divisée par sa distance horizontale. Si ces distances sont $3\,\mathrm{m}$ et $12\,\mathrm{m}$, la pente est $\dfrac{1}{4}$ ou $25\%$. Pour un angle $\theta$ mesuré à partir de l’horizontale, ce rapport est égal à $\tan\theta$. Par conséquent, l’angle est $\arctan\left(\dfrac{1}{4}\right)$, ou environ $14.0^\circ$.

Le nombre $25$ donne la hausse en mètres par cent mètres horizontaux. L’angle en degrés décrit l’inclinaison de l’étirement vers l’horizontale. Une note de $100\%$ correspond à un angle de $45^\circ$ car la montée et la distance horizontale sont alors égales.
:::

## Valeurs trigonométriques exactes des angles remarquables

:::osservazione{titolo="Triangle rectangle isocèle à angles aigus de 45°"}
Dans un triangle rectangle isocèle, les angles aigus sont égaux. Ils se résument à $90^\circ$, donc les deux mesurent $45^\circ$. Si chaque côté de l’angle droit mesure $1$, l’hypoténuse mesure $\sqrt{2}$ d’après le théorème de Pythagore. En conséquence,
$$
\sin45^\circ=\cos45^\circ=\frac{1}{\sqrt{2}}
=\frac{\sqrt{2}}{2},
\qquad \tan45^\circ=1.
$$
Le calcul est plus simple si les côtés de l’angle droit sont de longueur unitaire. Dans un triangle de taille différente, les rapports ont les mêmes valeurs parce que les angles sont les mêmes.
:::

:::osservazione{titolo="Triangle rectangle à angles de 30°, 60° et 90°"}
Un triangle équilatéral de côté $4$ a trois angles de $60^\circ$. Son altitude divise la base en deux segments de longueur $2$ et l’angle sommet en deux angles de $30^\circ$. Cela donne deux triangles de droite avec l’hypoténuse $4$. La hauteur a une longueur $\sqrt{4^2-2^2}=2\sqrt{3}$.

Pour l’angle de $30^\circ$, le côté opposé vaut la moitié de la base et le côté adjacent correspond à la hauteur. Ainsi, le sinus est $\dfrac{2}{4}=\dfrac{1}{2}$ et le cosinus est $\dfrac{2\sqrt{3}}{4}=\dfrac{\sqrt{3}}{2}$. Pour l’angle de $60^\circ$, les deux côtés de l’angle droit échangent leurs rôles. Les valeurs du sinus et du cosinus s’échangent donc aussi.

::grafico{assi=0 uguale=1 xmin=-0.55 xmax=4.6 ymin=-0.45 ymax=3.85 linee="0,0 4,0 2,3.464101615 0,0;2,0 2,3.464101615;1.78,0 1.78,0.22 2,0.22" etichette="0.48,0.28,60°;1.65,2.22,30°;0.75,-0.23,2;2.82,-0.23,2;2.23,1.50,2√3;0.55,1.65,4" titolo="La hauteur partage en deux l’angle au sommet et coupe la base en son milieu."}
:::

:::esempio{titolo="Calculer une longueur à l’aide de radicaux"}
Une rampe de longueur $8\,\mathrm{m}$ fait un angle de $30^\circ$ avec l’horizontale. Sa projection horizontale est $8\cos30^\circ\,\mathrm{m}=4\sqrt{3}\,\mathrm{m}$ et sa montée est $8\sin30^\circ\,\mathrm{m}=4\,\mathrm{m}$. Les valeurs exactes peuvent être vérifiées en utilisant le théorème de Pythagore. Les carrés des deux valeurs numériques sont $48$ et $16$. Leur somme est $64$, confirmant que l’hypoténue est de huit mètres de long.
:::

:::osservazione{titolo="Sinus et cosinus d’angles complémentaires"}
Dans un triangle rectangle, les deux angles aigus sont complémentaires. Le côté opposé à l’un des angles est donc adjacent à l’autre. Son rapport à l’hypoténuse est le même, donc $\sin\theta=\cos(90^\circ-\theta)$ pour un angle aigu $\theta$. De même, $\cos\theta=\sin(90^\circ-\theta)$.

L’identité nous aide à calculer une projection lorsque le diagramme donne l’angle de l’autre axe. Par exemple, un segment de longueur $8\,\mathrm{m}$ à $60^\circ$ à l’horizontale a une projection verticale $8\sin60^\circ\,\mathrm{m}=4\sqrt{3}\,\mathrm{m}$. La mesure de l’angle par rapport à la verticale donne la même valeur en calculant $8\cos30^\circ\,\mathrm{m}$.
:::

:::osservazione{titolo="Valeurs exactes et approximatives"}
Lorsqu’un exercice nécessite une approximation, la valeur décimale peut être calculée après avoir trouvé l’expression radicale. Dans l’exemple de rampe, $4\sqrt{3}\,\mathrm{m}$ est environ $6.93\,\mathrm{m}$. Le résultat exact conserve les informations nécessaires pour vérifier la relation Pythagore. Le passage au carré de la valeur arrondie permet également d’obtenir une approximation du contrôle.
:::

## Cercle trigonométrique et quadrants

:::definizione{#quadranti titolo="Coordonnées sur le cercle trigonométrique"}
Considérer le cercle centré sur l’origine $O$ avec rayon $1$. Un angle dirigé $\theta$ est mesuré à partir de l’axe positif $x$, dans le sens antihoraire, pour des angles positifs. Son côté terminal rencontre le cercle en un point $P$. Définir $\cos\theta$ et $\sin\theta$ comme les coordonnées horizontales et verticales de $P$, respectivement. Pour un angle aigu, le triangle formé avec l’axe $x$ a une hypoténuse de longueur unitaire, donc cette définition est conforme à la définition basée sur les rapports latéraux.

Les coordonnées déterminent les signaux dans chaque quadrant. Les deux coordonnées sont positives dans le premier quadrant. Dans le second, la coordonnée horizontale est négative et la coordonnée verticale positive. Les deux sont négatifs dans le troisième quadrant. Dans la quatrième, la coordonnée horizontale est positive et la coordonnée verticale négative. Lorsque le point est situé sur un axe, une coordonnée est zéro. Un tour complet renvoie le point à la même position, donc sinus et cosinus répéter quand des multiples entiers de $360^\circ$ sont ajoutés ou soustraits.
:::

:::esempio{titolo="Angle de référence dans le deuxième quadrant"}
L’angle $150^\circ$ se trouve dans le deuxième quadrant. L’angle entre son rayon et l’axe négatif de $x$ est $180^\circ-150^\circ=30^\circ$. Les normes de ses coordonnées sont donc celles du point correspondant à $30^\circ$ dans le premier quadrant. Dans le deuxième quadrant, le signe de changement de coordonnées horizontales et la coordonnée verticale restent positifs.
$$
\cos150^\circ=-\frac{\sqrt{3}}{2},
\qquad
\sin150^\circ=\frac{1}{2}.
$$

::grafico{uguale=1 xmin=-1.45 xmax=1.45 ymin=-1.35 ymax=1.35 curve="cos(t),sin(t),0,6.283185307179586;0.35*cos(t),0.35*sin(t),0,2.617993877991494" legenda=0 punti="-0.866025403784,0.5,pieno,P" linee="0,0 -0.866025403784,0.5" segmenti="-0.866025403784,0,-0.866025403784,0.5;-0.866025403784,0.5,0,0.5" etichette="0.12,0.39,150°" titolo="Le point P correspondant à 150° a une abscisse négative et une ordonnée positive."}
:::

::::teorema{#angoli-supplementari titolo="Sinus et cosinus d’angles supplémentaires"}
Pour chaque angle $\theta$,
$$
\begin{aligned}
\sin(180^\circ-\theta)&=\sin\theta,\\[6pt]
\cos(180^\circ-\theta)&=-\cos\theta.
\end{aligned}
$$
Les deux identités expriment les fonctions d’un angle de deuxième quadrant en termes d’angle aigu. Par exemple, le paramètre $\theta=60^\circ$ donne $\sin120^\circ=\sin60^\circ=\dfrac{\sqrt{3}}{2}$ et $\cos120^\circ=-\cos60^\circ=-\dfrac{1}{2}$.

:::dimostrazione
Les points du cercle unitaire correspondant aux $\theta$ et $180^\circ-\theta$ sont des reflets les uns des autres à travers l’axe $y$. La réflexion dans l’axe $y$ prend l’axe positif $x$ dans l’axe négatif $x$ et inverse la direction de rotation. Le rayon à l’angle $\theta$, mesuré dans le sens antihoraire à partir de l’axe positif $x$, est donc reflété dans le rayon à l’angle $\theta$ mesuré dans le sens horaire à partir de l’axe négatif $x$. Ce dernier rayon correspond à l’angle $180^\circ-\theta$.

Ainsi, le point $(\cos\theta,\sin\theta)$ est la carte de $(\cos(180^\circ-\theta),\sin(180^\circ-\theta))$. La réflexion à travers l’axe $y$ inverse le signe de la coordonnée horizontale et laisse la coordonnée verticale inchangée, donc $\cos(180^\circ-\theta)=-\cos\theta$ et $\sin(180^\circ-\theta)=\sin\theta$.
:::
::::

:::osservazione{titolo="Angles négatifs et angles de même extrémité sur le cercle"}
L’angle $-60^\circ$ est mesuré dans le sens horaire à partir de l’axe $x$ positif. Son côté terminal coïncide avec celui de $300^\circ$ car les deux mesures diffèrent d’un tour à l’autre. Ainsi, $\cos(-60^\circ)=\dfrac{1}{2}$ et $\sin(-60^\circ)=-\dfrac{\sqrt{3}}{2}$. La même direction dans le plan peut être représentée par différentes mesures d’angle dirigé. Si le problème demande une valeur dans $[0^\circ,360^\circ)$, la réponse dans cet exemple est $300^\circ$.
:::

## Les identités trigonométriques et la tangente

::::teorema{#identita titolo="Identité de Pythagore pour le sinus et le cosinus"}
Pour chaque angle réel $\theta$,
$$
\sin^2\theta+\cos^2\theta=1.
$$
L’identité donne la norme d’une fonction trigonométrique lorsque la valeur de l’autre est connue. Le quadrant détermine alors le signe.

:::dimostrazione
Le point représentant l’angle du cercle de l’unité a les coordonnées $(\cos\theta,\sin\theta)$. Puisque sa distance par rapport à l’origine est $1$, la somme des carrés des coordonnées est égale au carré de cette distance. Cela donne l’identité.
:::
::::

:::esempio{titolo="Déterminer le sinus connaissant le cosinus et le quadrant"}
Supposons que $\cos\theta=-\dfrac{5}{13}$ soit dans le troisième quadrant. Par l’identité pythagorienne, le carré du sinus est
$$
\begin{aligned}
\sin^2\theta
&=1-\frac{25}{169}\\[6pt]
&=\frac{144}{169}.
\end{aligned}
$$
Le sinus est négatif dans le troisième quadrant, donc $\sin\theta=-\dfrac{12}{13}$. La tangente est alors $\dfrac{-12}{-5}=\dfrac{12}{5}$. Les deux coordonnées ont le même signe, donc leur rapport est positif.
:::

:::attenzione{titolo="Quand la tangente est-elle définie ?"}
La tangente de $\theta$ est le rapport $\dfrac{\sin\theta}{\cos\theta}$ pour $\cos\theta\ne0$. Aux points $90^\circ$ et $270^\circ$, le point est situé sur l’axe vertical, de sorte que le dénominateur du rapport est zéro et la tangente est indéfinie. Au point $0^\circ$, les coordonnées sont $(1,0)$, donc la tangente est zéro. Si la projection horizontale est nulle, que le segment pointe vers le haut ou vers le bas détermine directement son angle, avant qu’un rapport ne soit nécessaire.
:::

::::teorema{#tangente-coseno titolo="Relation entre la tangente et le cosinus"}
Pour chaque angle $\theta$ avec $\cos\theta\ne0$,
$$
1+\tan^2\theta=\frac{1}{\cos^2\theta}.
$$
Cette relation donne le cosinus quand la tangente est connue, sans calculer l’angle. Par exemple, si $\tan\theta=\dfrac{3}{4}$ et $\theta$ sont aigus, alors $\dfrac{1}{\cos^2\theta}=1+\dfrac{9}{16}=\dfrac{25}{16}$, donc $\cos^2\theta=\dfrac{16}{25}$. Le cosinus d’un angle aigu est positive, donc $\cos\theta=\dfrac{4}{5}$ et $\sin\theta=\tan\theta\cos\theta=\dfrac{3}{5}$.

:::dimostrazione
Commencez par l’identité $\sin^2\theta+\cos^2\theta=1$. Comme $\cos\theta\ne0$, nous avons aussi $\cos^2\theta\ne0$, donc les deux côtés peuvent être divisés par $\cos^2\theta$ :
$$
\frac{\sin^2\theta}{\cos^2\theta}+\frac{\cos^2\theta}{\cos^2\theta}=\frac{1}{\cos^2\theta}.
$$
Le premier terme est le carré de $\dfrac{\sin\theta}{\cos\theta}=\tan\theta$ et le second est $1$. Ainsi, $\tan^2\theta+1=\dfrac{1}{\cos^2\theta}$.
:::
::::

:::osservazione{titolo="Période de la tangente et vérification des signes"}
L’ajout d’un angle plat prend le point du cercle de l’unité à l’autre extrémité d’un diamètre. Les deux coordonnées changent le signe. Ainsi, chaque fois que le cosinus est non nulle, le rapport des deux coordonnées reste inchangé. La tangente répète donc chaque $180^\circ$.

Par exemple, $\tan 45^\circ=1$ et $\tan225^\circ=1$. Pour un angle de deuxième quadrant, le numérateur est positif et le dénominateur négatif. Par conséquent, $\tan135^\circ=-1$. La vérification des signes permet de détecter une erreur avant même de calculer les valeurs absolues des coordonnées.
:::

## Projections orthogonales et composantes

:::definizione{#proiezioni titolo="Composantes suivant les axes de coordonnées"}
Un segment dirigé de norme $A>0$ fait un angle $\theta$ avec l’axe $x$ positif. Sa composante horizontale est $A_x=A\cos\theta$ et sa composante verticale est $A_y=A\sin\theta$. En effet, les composantes d’un segment de norme $1$ sont les coordonnées du point sur le cercle de l’unité. Multiplier sa longueur par $A$ multiplie également chaque composant par $A$.

Les composantes sont des quantités signées. Par exemple, si un segment pointe vers la gauche et vers le haut, sa composante horizontale est négative et sa composante verticale est positive. Les longueurs des deux projections sont les valeurs absolues des composantes.
:::

:::esempio{titolo="Projection pour un angle mesuré par rapport à la verticale"}
Un segment de longueur $6\,\mathrm{m}$ se trouve dans le premier quadrant et fait un angle de $30^\circ$ avec la verticale. L’angle mesuré à partir de l’axe positif $x$ est $60^\circ$ car les axes sont perpendiculaires. La projection horizontale a une longueur $6\cos60^\circ\,\mathrm{m}=3\,\mathrm{m}$ et la projection verticale a une longueur $6\sin60^\circ\,\mathrm{m}=3\sqrt{3}\,\mathrm{m}$.

L’utilisation de l’angle de la verticale donne directement le même résultat. Dans ce cas, la projection horizontale est le côté opposé et la projection verticale est le côté adjacent. Le choix entre le sinus et le cosinus dépend donc de l’axe à partir duquel l’angle est mesuré.

::grafico{uguale=1 xmin=-0.65 xmax=4.45 ymin=-0.5 ymax=5.9 nomi="x,y" curve="1.17*cos(t),1.17*sin(t),1.047197551196598,1.570796326794897" legenda=0 vettori="0,0,3,5.196152423" segmenti="3,0,3,5.196152423;0,5.196152423,3,5.196152423" etichette="0.2,1.55,30°;2.12,3.08,6 m;0.72,-0.37,Projection horizontale" titolo="Le segment fait un angle de 30° avec la verticale et de 60° avec l’horizontale."}
:::

:::esempio{titolo="Deux composantes négatives"}
Un déplacement de la longueur $12\,\mathrm{m}$ fait un angle de $210^\circ$ mesuré dans le sens antihoraire à partir de l’axe $x$ positif. L’angle se trouve dans le troisième quadrant et son angle de référence est $30^\circ$. Ainsi, le cosinus est $-\dfrac{\sqrt{3}}{2}$ et le sinus est $-\dfrac{1}{2}$. La composante horizontale est $-6\sqrt{3}\,\mathrm{m}$ et la composante verticale est $-6\,\mathrm{m}$.

Le déplacement se fait donc à gauche et vers le bas depuis le point de départ. Ses projections ont des longueurs $6\sqrt{3}\,\mathrm{m}$ et $6\,\mathrm{m}$. Leurs carrés sont $108\,\mathrm{m^2}$ et $36\,\mathrm{m^2}$. Leur somme est le carré de $12\,\mathrm{m}$, ce qui confirme la norme du déplacement. Le calcul pythagorien vérifie les longueurs. Le quadrant détermine séparément les signes des composants.
:::

## Calculer l’angle à partir des côtés ou des composantes

:::definizione{#inverse titolo="Fonctions trigonométriques réciproques"}
Les fonctions trigonométriques prennent la même valeur à plus d’un angle. Pour trouver un angle à partir d’un rapport, déterminez d’abord l’intervalle dans lequel il faut le chercher. Dans un triangle rectangle, l’angle recherché est aigu. Dans cet intervalle, chacun des trois rapports, sinus, cosinus et tangent, détermine un angle unique.

Si le rapport du côté opposé à l’hypoténuse vaut $r$, l’angle aigu vaut $\arcsin r$. Si on connaît le rapport du côté adjacent à l’hypoténuse, utiliser $\arccos r$. Si on connaît le rapport entre les deux côtés de l’angle droit, utiliser $\arctan r$. Par exemple, deux côtés de même longueur ont un rapport égal à un, donc l’angle aigu vaut $\arctan 1=45^\circ$. L’expression $\arctan r$ indique un angle, tandis que $\dfrac{1}{\tan\theta}$ indique la réciproque d’un rapport.
:::

:::esempio{titolo="Directions de même tangente"}
Deux segments dirigés ont des composants $(1,1)$ et $(-1,-1)$. Pour chacun, le rapport entre la composante verticale et la composante horizontale est $1$. Dans le premier cas, les deux composantes sont positifs, donc le segment se trouve dans le premier quadrant et sa direction est $45^\circ$. Dans le deuxième cas, les deux sont négatifs, donc le segment se situe dans le troisième quadrant. Sa direction est donc $180^\circ+45^\circ=225^\circ$.

Les tangents des deux angles sont égaux parce que le numérateur et le signe de changement de dénominateur. Compte tenu de deux composantes, nous pouvons d’abord trouver l’angle aigu en utilisant le rapport de leur norme. Ensuite, nous déterminons l’angle dirigé du quadrant. Si une composante est nulle, il suffit d’identifier l’axe de coordonnées et le sens, positif ou négatif, selon lequel le segment est orienté.

::grafico{assi=0 uguale=1 xmin=-1.55 xmax=1.6 ymin=-1.43 ymax=1.55 riferimento="0,0,0,1.42,x,y" vettori="0,0,1,1;0,0,-1,-1" linee="-1.42,0 0,0;0,-1.38 0,0" segmenti="1,0,1,1;-1,0,-1,-1" etichette="0.70,1.22,45°;-1.49,-1.20,225°;-0.17,0.10,O;0.97,-0.14,1;-1.08,0.08,−1" titolo="Deux segments orientés en sens opposés ont le même rapport de composantes et leurs angles diffèrent de 180°."}
:::

:::esempio{titolo="Mesure algébrique d’un angle dans le quatrième quadrant"}
Un segment dirigé a des composantes horizontaux $3\,\mathrm{m}$ et verticaux $-3\,\mathrm{m}$. Le rapport de leur norme est de $1$, de sorte que l’angle de référence aigu est de $45^\circ$. Les panneaux placent le segment dans le quatrième quadrant. Son angle dirigé peut être écrit comme $-45^\circ$. Pour l’exprimer dans l’intervalle $[0^\circ,360^\circ)$, ajouter un tour complet pour obtenir $315^\circ$.

Pour un segment le long de l’axe vertical, le rapport entre la composante verticale et la composante horizontale aurait un dénominateur zéro. Si la composante verticale est positive, la direction est $90^\circ$. Si elle est négative, la direction est $270^\circ$. Un segment de longueur zéro comporte deux composantes zéro et ne détermine pas un angle.
:::

## Composantes du poids sur un plan incliné

:::osservazione{#piano-inclinato titolo="Axes parallèle et perpendiculaire au plan"}
Considérer un plan qui monte de gauche à droite et fait un angle aigu $\alpha$ avec l’horizontale. Choisir l’axe $x'$ positif pointant vers le haut et l’axe $y'$ positif perpendiculaire au plan et pointant loin de lui. Le poids agit verticalement vers le bas et a une norme $P=mg$, où $m$ est la masse et $g$ la norme de l’accélération due à la gravité.

L’axe $y'$ négatif fait le même angle $\alpha$ avec la verticale vers le bas que le plan fait avec l’horizontale. En effet, la rotation de chaque direction de quatre-vingt-dix degrés donne l’autre paire de directions et préserve l’angle. Dans le triangle rectangle formé par les projections, le côté opposé à $\alpha$ est parallèle au plan. Sa longueur est de $P\sin\alpha$, tandis que la projection perpendiculaire a la longueur $P\cos\alpha$.

Les deux composantes sont négatifs dans le système de coordonnées choisi parce que les points de poids descendent et dans le plan.
$$
P_{x'}=-mg\sin\alpha,\qquad
P_{y'}=-mg\cos\alpha.
$$

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=6.4 ymin=-0.3 ymax=3.95 linee="0,0 5.75,0 5.75,3.319764048 0,0" riferimento="3.48,2.009178936,30,1.2,x′,y′" vettori="3.48,2.009178936,3.48,0.309178936;3.48,2.009178936,2.743878407,1.584178936;3.48,2.009178936,4.216121593,0.734178936" segmenti="2.743878407,1.584178936,3.48,0.309178936;4.216121593,0.734178936,3.48,0.309178936" etichette="0.83,0.19,α;3.09,0.25,P;1.87,0.70,P le long de x′;4.36,0.70,P le long de y′" titolo="Les composantes du poids sont dirigées vers le bas de la pente et vers l’intérieur du plan."}
:::

:::esempio{titolo="Calcul des deux composantes du poids"}
Un objet de masse $6\,\mathrm{kg}$ repose sur un plan incliné à $30^\circ$. Prendre $g=10\,\mathrm{m/s^2}$ pour le calcul. Son poids a une norme $60\,\mathrm{N}$. Avec $x'$ positif pointant vers le haut et $y'$ positif pointant loin du plan, nous obtenons
$$
\begin{aligned}
P_{x'}&=-60\sin30^\circ\,\mathrm{N}
=-30\,\mathrm{N},\\[6pt]
P_{y'}&=-60\cos30^\circ\,\mathrm{N}
=-30\sqrt{3}\,\mathrm{N}.
\end{aligned}
$$
Les composantes sont perpendiculaires, de sorte que la somme de leurs carrés doit être égale à $P^2$. Les valeurs trouvées donnent $900+2700=3600$ en newtons au carré, ce qui correspond à un poids de $60\,\mathrm{N}$. Lorsque l’inclinaison diminue, la valeur absolue de la composante parallèle diminue car le sinus d’un angle aigu diminue avec l’angle. Sur un plan horizontal, cette composante est nulle et le poids est entièrement perpendiculaire au plan.
:::
