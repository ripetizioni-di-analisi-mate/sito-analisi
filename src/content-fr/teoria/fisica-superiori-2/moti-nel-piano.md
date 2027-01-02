---
titolo: "Mouvement dans le plan et mouvement circulaire"
sommario: "Décrire un mouvement à partir des composantes de la position et de la vitesse. Étudier un lancer horizontal, puis déterminer la fréquence, la vitesse angulaire et l’accélération centripète d’un mouvement circulaire."
---

## Vecteurs et composantes

:::definizione{#componenti titolo="Décrire deux directions"}
Pour décrire le mouvement dans un plan (un sol, une feuille de papier, un mur), on choisit deux **axes perpendiculaires**, c’est-à-dire deux droites orientées qui se coupent à angle droit. L’axe $x$ est généralement horizontal et l’axe $y$ vertical. La position d’un objet est donnée par un couple de nombres $(x,y)$, ses **coordonnées**. La première coordonnée est l’abscisse, la seconde l’ordonnée. Deux axes perpendiculaires gradués avec la même unité de longueur sont appelés **axes cartésiens orthonormaux**. Un mètre est alors représenté par la même longueur sur l’axe $x$ et sur l’axe $y$.

Le **Déplacement** est le vecteur qui va de la position initiale à la position finale. Un vecteur est une grandeur que l’on représente par une flèche. Il se caractérise par une norme (la longueur de la flèche), une direction (celle de la droite qui la porte) et un sens (celui qu’indique la pointe). On note le déplacement $\Delta\vec r$. La flèche au-dessus de la lettre désigne un vecteur. La lettre grecque $\Delta$ (lire « delta ») désigne une variation, c’est-à-dire la différence entre la valeur finale et la valeur initiale. Les **composantes** du déplacement sont les variations des deux coordonnées, $\Delta x=x_f-x_i$ et $\Delta y=y_f-y_i$, où les indices $f$ et $i$ désignent les positions finale et initiale. Une composante est négative lorsque l’objet se déplace dans le sens opposé au sens positif de l’axe. Les deux composantes peuvent donc être de signes différents.

Les deux composantes forment les **cathètes** (les côtés de l’angle droit) d’un triangle rectangle dont le déplacement est l’**hypoténuse** (le côté opposé à l’angle droit). On obtient donc la **norme** du déplacement, c’est-à-dire sa longueur, par le théorème de Pythagore. Le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés. Les barres verticales indiquent la norme.
$$
\lvert \Delta\vec r\rvert=\sqrt{(\Delta x)^2+(\Delta y)^2}.
$$
Si vous marchez $4\,\mathrm{m}$ vers l’est, puis $3\,\mathrm{m}$ vers le nord, l’axe $x$ pointant vers l’est et l’axe $y$ pointant vers le nord, les composantes sont $\Delta x=4\,\mathrm m$ et $\Delta y=3\,\mathrm m$. La norme du déplacement est $\sqrt{4^2+3^2}\,\mathrm m=\sqrt{16+9}\,\mathrm m=\sqrt{25}\,\mathrm m=5\,\mathrm{m}$. La **distance parcourue**, c’est-à-dire la longueur du trajet, vaut quant à elle $4+3=7\,\mathrm{m}$. Sur la figure, les deux parties du trajet suivent les axes et la diagonale $\Delta\vec r$ relie directement le point de départ au point d’arrivée. La longueur de l’itinéraire dépend de la **chemin**, c’est-à-dire de la droite suivie par l’objet, tandis que le déplacement dépend uniquement du point de départ et du point d’arrivée.

Les axes divisent le plan en quatre régions, le **quadrants**. Les signes des composantes indiquent le quadrant des points de flèche. Par exemple, $\Delta x<0$ et $\Delta y>0$ indiquent le quadrant supérieur gauche. Dans la norme, les composantes apparaissent au carré, et le carré d’un nombre négatif est positif, comme dans $(-3)^2=9$. Par conséquent, la norme est toujours positive ou nulle.

::grafico{vettori="0,0,4,0,Δx;4,0,4,3,Δy;0,0,4,3" etichette="1.8,1.68,Δr" xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 nomi="x (m),y (m)" titolo="Les deux jambes le long des axes totalisent 7 m. La diagonale est de 5 m."}
:::

:::esempio{titolo="Déterminer la direction à partir des deux composantes"}
La vitesse est aussi un vecteur, avec la composante $v_x$ le long de l’axe $x$ et $v_y$ le long de l’axe $y$. Sa norme est appelée **vitesse** et indique combien de mètres par seconde l’objet couvre, quelle que soit la direction.

Une bicyclette a des composantes $v_x=-4\,\mathrm{m/s}$ et $v_y=3\,\mathrm{m/s}$. Si $x$ augmente vers l’est et $y$ augmente vers le nord, la composante négative indique un mouvement vers l’ouest et le mouvement positif vers le nord, de sorte que la bicyclette se dirige vers le nord-ouest. Sa vitesse est de
$$
\sqrt{(-4)^2+3^2}\,\mathrm{m/s}=\sqrt{16+9}\,\mathrm{m/s}=5\,\mathrm{m/s}.
$$
Avec $v_x=+4\,\mathrm{m/s}$, la bicyclette se dirige vers le nord-est, et la vitesse serait toujours de $5\,\mathrm{m/s}$ parce que $(+4)^2=(-4)^2=16$. Par conséquent, la norme seule donne la longueur de la flèche, et la direction du vecteur vient des signes des composantes.
:::

:::esempio{titolo="De la position à la vitesse moyenne"}
Un point va de $A=(-2;1)\,\mathrm m$ à $B=(4;-2)\,\mathrm m$ dans $3\,\mathrm s$. Dans les paires de coordonnées on utilise un point-virgule, car dans la convention italienne la virgule est le séparateur décimal. Les coordonnées de $A$ sont soustraites de celles de $B$, dans le même ordre.
$$
\Delta\vec r=\bigl(4-(-2);\,-2-1\bigr)\,\mathrm m=(6;-3)\,\mathrm m.
$$
La **vitesse moyenne** est le déplacement divisé par la durée du mouvement. La division de chaque composant par $3\,\mathrm s$ donne la vitesse moyenne $(2;-1)\,\mathrm{m/s}$, avec norme $\sqrt{2^2+(-1)^2}\,\mathrm{m/s}=\sqrt5\,\mathrm{m/s}\approx2.24\,\mathrm{m/s}$. La même vitesse moyenne résulte d’un déplacement de six mètres à droite puis de trois mètres à terre (la route en tirets dans la figure), à condition que la durée totale soit de trois secondes, car le déplacement et la durée sont les mêmes.

Dans le premier cas, si l’itinéraire est le segment droit de $A$ à $B$, la distance parcourue est $\sqrt{6^2+3^2}\,\mathrm m=\sqrt{45}\,\mathrm m\approx6.71\,\mathrm m$. Dans la seconde, c’est $6+3=9\,\mathrm m$. La **vitesse moyenne** est la distance parcourue divisée par la durée, donc pour la route à deux jambes, c’est $\dfrac{9}{3}\,\mathrm{m/s}=3\,\mathrm{m/s}$. Le vecteur de vitesse moyenne dépend uniquement des positions de départ et de fin. La vitesse moyenne dépend également de la longueur de la route effectivement parcourue.

::grafico{segmenti="-2,1,4,1;4,1,4,-2" vettori="-2,1,4,-2" punti="-2,1,pieno;4,-2,pieno" etichette="-2.45,1.42,A;4.16,-1.8,B;0.7,0.03,Δr" xmin=-3 xmax=5.2 ymin=-3 ymax=2 uguale=1 nomi="x (m),y (m)" titolo="La route en tirets et la route directe rejoignent les mêmes deux points A et B."}
:::

## Composer des mouvements

:::teorema{#composizione titolo="Étudier séparément les deux axes"}
Le mouvement dans un plan est étudié comme deux mouvements linéaires qui se déroulent ensemble, un le long de l’axe $x$ et un le long de l’axe $y$. Les **équations de position** $x(t)$ et $y(t)$ (lire « $x$ de $t$ » et « $y$ de $t$ ») donnent les deux coordonnées comme fonctions de l’heure $t$. Le déplacement le long de l’axe $x$ ne provient que des données le long de $x$, et le déplacement le long de $y$ seulement des données le long de $y$. Les deux coordonnées sont ensuite évaluées à la **même instant**, car ensemble elles décrivent une position unique de l’objet.

Si les composantes de vitesse sont constantes, le déplacement le long de chaque axe est la composante de vitesse multiplié par la durée, comme en mouvement linéaire uniforme, c’est-à-dire en mouvement le long d’une droite à vitesse constante. Par exemple, avec $v_x=3\,\mathrm{m/s}$ et $v_y=-2\,\mathrm{m/s}$, après $4\,\mathrm{s}$
$$
\Delta x=3\cdot4\,\mathrm m=+12\,\mathrm m,\qquad \Delta y=(-2)\cdot4\,\mathrm m=-8\,\mathrm m.
$$
Les deux quantités sont ensuite combinées dans le vecteur de déplacement $(12;-8)\,\mathrm m$.
:::

:::esempio{titolo="Même durée, échelles différentes"}
Un objet a des équations de position $x=2+3t$ et $y=6-t^2$ en unités SI. SI représente le Système international d’unités, donc les coordonnées sont en mètres et le temps en secondes. Après $2\,\mathrm{s}$, les coordonnées sont $x=2+3\cdot2=8$ et $y=6-2^2=2$, donc l’objet est à $(8,2)$, en mètres.

Le graphique de $x$ en fonction du temps est une droite ascendante avec **pente** $3\,\mathrm{m/s}$. La pente est l’augmentation de la quantité sur l’axe vertical pour chaque unité sur l’axe horizontal, donc ici $x$ pousse de $3\,\mathrm m$ toutes les secondes. Le graphique de $y$ en fonction du temps est une parabole, car $y$ contient $t^2$. Dans la figure, les deux courbes partagent le même axe temporel. Le point $A$ sur la droite et le point $B$ sur la parabole sont tous deux lus à $t=2\,\mathrm s$ et donnent la paire $(8,2)$. La courbe dans le plan $xy$, obtenue par des temps variables, est un graphique séparé. Il montre les points dans l’espace traversés par l’objet, les deux axes étant mesurés en mètres.

::grafico{f="2+3*x;6-x^2" punti="2,8,pieno,A;2,2,pieno,B" xmin=0 xmax=3 ymin=-4 ymax=12 nomi="t (s),composantes (m)" legenda="x(t);y(t)" titolo="A et B sont les composantes à 2 s sur le même axe horaire."}
:::

:::esempio{titolo="Deux trajectoires qui se croisent"}
Deux capteurs suivent les points $A$ et $B$ dans le même référentiel avec une horloge commune et $t\geq0$. Leurs positions sont $A(t)=(t;2t)$ et $B(t)=(4-t;3)$, avec des coordonnées en mètres et en secondes. Pour $A$, la coordonnée verticale est toujours le double de la coordonnée horizontale, son chemin se trouve donc sur la droite $y=2x$. Pour $B$, la coordonnée verticale est toujours $3$, donc son chemin se trouve sur la droite horizontale $y=3$. Sur la première droite, le point avec $y=3$ a $x=1.5$, donc les deux chemins passent par le point $P=(1.5;3)\,\mathrm m$.

Pour trouver l’heure d’arrivée à $P$, retourner aux deux équations de position. Le point $A$ a une coordonnée horizontale $1.5\,\mathrm m$ à $t=1.5\,\mathrm s$. Le point $B$ a la même coordonnée lorsque $4-t=1.5$, c’est-à-dire à $t=2.5\,\mathrm s$. Le croisement des chemins indique donc seulement un endroit que les deux points traversent, peut-être à des moments différents. Les deux points **rencontre** s’ils sont au même endroit au même instant, c’est-à-dire si une certaine valeur de $t$ satisfait aux deux conditions ensemble
$$
\begin{cases}
x_A(t)=x_B(t),\\
y_A(t)=y_B(t).
\end{cases}
$$
Ici, les coordonnées horizontales sont égales lorsque $t=4-t$, c’est-à-dire $2t=4$ et $t=2\,\mathrm s$. Les coordonnées verticales sont égales lorsque $2t=3$, c’est-à-dire $t=1.5\,\mathrm s$. Les deux fois diffèrent, donc aucun instant ne satisfait à la fois les conditions et les points ne répondent pas. Avec $B(t)=(3-t;3)$, les coordonnées horizontales seraient égales lorsque $t=3-t$, c’est-à-dire à $t=1.5\,\mathrm s$, le même instant que pour les coordonnées verticales. Dans ce cas, les deux points se réuniraient à $P$. Le chemin de $B$ est toujours la droite $y=3$, donc changer la position initiale de B ne change que le temps qu’il passe par $P$.

::grafico{vettori="0,0,2.4,4.8;4,3,0.3,3" punti="0,0,pieno;4,3,pieno;1.5,3,pieno" etichette="0.27,0.87,A;3.64,3.34,B;1.66,2.73,P" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=5.5 uguale=1 nomi="x (m),y (m)" titolo="P est sur les deux chemins. A passe par 1,5 s et B à 2,5 s."}
:::

## Lancer horizontal

:::teorema{#lancio titolo="Lancer depuis le bord d’une table"}
Une boule laisse un bord de hauteur $h$ avec une vitesse initiale horizontale de norme $u_0>0$ (lire « u nought »). L’axe $x$ est choisi dans la direction de lancement et l’axe $y$ vers le haut, avec une hauteur zéro au niveau du sol. L’**hauteur** est la distance de la balle au-dessus du sol. La résistance de l’air, la seule force sur la balle est son poids, qui est vertical. L’accélération est la variation de vitesse dans chaque seconde. Par conséquent, l’accélération horizontale est nulle et l’accélération verticale est l’accélération due à la gravité $g$, environ $9.81\,\mathrm{m/s^2}$, dirigée vers le bas. Puisque l’axe $y$ pointe vers le haut, la composante verticale de l’accélération est $-g$.

Le long de $x$, le mouvement est donc uniforme, avec une vitesse constante $u_0$. Le long de $y$, le mouvement est uniformément accéléré, c’est-à-dire que la vitesse change de la même quantité chaque seconde, et commence par une vitesse verticale zéro, parce que le lancement est horizontal. Les équations de position et de vitesse sont
$$
x(t)=u_0t,\quad y(t)=h-\frac12gt^2,\qquad
v_x(t)=u_0,\quad v_y(t)=-gt.
$$
L’impact sur le sol survient lorsque $y=0$. L’équation $h-\dfrac12gt^2=0$ est résolue une étape à la fois.
$$
\frac12gt^2=h,\qquad t^2=\frac{2h}{g},\qquad t=\sqrt{\frac{2h}{g}}.
$$
Parmi les deux solutions, la racine positive est prise, car le temps est compté depuis le lancement. C’est le temps de vol $t_f=\sqrt{\dfrac{2h}{g}}$. L’**ensemble image** est le déplacement horizontal jusqu’à l’impact et équivaut à $R=u_0t_f$. La vitesse horizontale affecte la portée, tandis que le temps de vol dépend uniquement de $h$ et $g$. L’augmentation de la norme de $u_0$ laisse la balle dans l’air pour le même temps et la porte plus horizontalement chaque seconde.
:::

:::osservazione{#traiettoria titolo="La parabole dans l’espace"}
La forme du chemin est trouvée en éliminant le temps des équations de position. L’équation horizontale donne $t=\dfrac{x}{u_0}$, qui est substituée dans l’équation verticale.
$$
y=h-\frac12g\left(\frac{x}{u_0}\right)^2=h-\frac{g}{2u_0^2}x^2.
$$
La coordonnée horizontale mesure maintenant la position en mètres, et la courbe est une parabole. La courbe se termine à l’impact, car après la collision les équations de vol ne s’appliquent plus. Si une boule est tombée et qu’une autre est lancée horizontalement à partir de la même hauteur au même instant, les deux commencent par une vitesse verticale nulle. Ils ont donc la même coordonnée $y(t)$ pendant que les deux sont en vol. Le second voyage également horizontalement. Si leurs surfaces d’atterrissage sont à la même hauteur, les deux boules les atteignent au même instant.
:::

:::esempio{titolo="Position et direction de la vitesse à l’impact"}
Une balle est lancée à partir de $h=5\,\mathrm{m}$ à $3\,\mathrm{m/s}$, avec $g=10\,\mathrm{m/s^2}$. Le temps de vol est $t_f=\sqrt{\dfrac{2\cdot5}{10}}\,\mathrm s=\sqrt1\,\mathrm s=1\,\mathrm{s}$ et la coordonnée horizontale à l’impact est $x=3\cdot1\,\mathrm m=3\,\mathrm{m}$. À cet instant $v_x=3\,\mathrm{m/s}$ et $v_y=-10\cdot1\,\mathrm{m/s}=-10\,\mathrm{m/s}$, la balle frappe donc en direction droite et en bas. La vitesse à l’impact est
$$
\sqrt{3^2+(-10)^2}\,\mathrm{m/s}=\sqrt{9+100}\,\mathrm{m/s}=\sqrt{109}\,\mathrm{m/s}\approx10.4\,\mathrm{m/s}.
$$
Le calcul utilise les deux composantes, car une seule composante est insuffisante pour déterminer la norme. Dans la figure, le chemin va du point de lancement $L$, à la hauteur $5\,\mathrm m$, au point d’impact $I$, $3\,\mathrm m$ depuis la verticale jusqu’au point de lancement.

::grafico{curve="t,5-(5/9)*t^2,0,3" punti="0,5,pieno,L;3,0,pieno" etichette="3.04,0.57,I" xmin=0 xmax=3.5 ymin=0 ymax=6 nomi="x (m),y (m)" titolo="La trajectoire de L à I est une parabole. La portée est de 3 m."}
:::

:::esempio{titolo="Reconstituer un lancer à partir des mesures"}
Une balle lancée horizontalement a $x=4\,\mathrm m$ et la hauteur $y=15\,\mathrm m$ après $1\,\mathrm s$. Sa coordination horizontale initiale est nulle, sa résistance de l’air est négligeable et $g=10\,\mathrm{m/s^2}$. L’équation $x=u_0t$ donne $u_0=\dfrac{4\,\mathrm m}{1\,\mathrm s}=4\,\mathrm{m/s}$. Dans cette seconde, la balle a chuté de $\dfrac{1}{2} gt^2=\dfrac12\cdot10\cdot1^2\,\mathrm m=5\,\mathrm m$, donc elle a été lancée de $15+5=20\,\mathrm m$. Le temps de vol est $\sqrt{\dfrac{2\cdot20}{10}}\,\mathrm s=\sqrt4\,\mathrm s=2\,\mathrm s$. Le tableau compare les coordonnées et la composante de vitesse verticale à trois reprises.

| t (s) | x (m) | y (m) | $v_y$ (m/s) |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 20 | 0 |
| 1 | 4 | 15 | -10 |
| 2 | 8 | 0 | -20 |

La position horizontale augmente toujours de quatre mètres en une seconde. La hauteur chute de cinq mètres dans la première seconde et de quinze dans la seconde. Le graphique de vitesse explique la différence. Dans un graphique vitesse-temps, la zone entre la courbe et l’axe du temps est égale au déplacement, et elle est comptée avec un signe moins lorsque la vitesse est négative. La courbe $v_x$ donne deux rectangles égaux, chacun de la surface $4\cdot1=4\,\mathrm m$. Les zones entre la courbe $v_y$ et l’axe temporel sont plutôt négatives et ont des grandeurs différentes dans les deux intervalles. Le vol de deux secondes correspond à une plage de $4\cdot2=8\,\mathrm m$. Après $2\,\mathrm s$, la balle est au sol, de sorte que les équations de vol ne s’appliquent qu’à cet instant.

Les zones de la composante verticale peuvent être vérifiées avec les vitesses moyennes de chaque seconde. En mouvement accéléré uniforme, la vitesse moyenne sur un intervalle est la moyenne des valeurs au début et à la fin. Dans la première seconde, la moyenne est de $\dfrac{0-10}{2}\,\mathrm{m/s}=-5\,\mathrm{m/s}$. Dans la seconde, c’est $\dfrac{-10-20}{2}\,\mathrm{m/s}=-15\,\mathrm{m/s}$. Le multipliage par la durée d’une seconde récupère les gouttes en hauteur de $5\,\mathrm m$ et $15\,\mathrm m$.

::grafico{curve="t,4,0,2;t,-10*t,0,2" punti="0,0,pieno;1,-10,pieno;2,-20,pieno" segmenti="1,0,1,-10;2,0,2,-20" xmin=0 xmax=2.12 ymin=-24 ymax=8 nomi="t (s),v (m/s)" legenda="v_x;v_y" titolo="La composante horizontale reste à 4 m/s. La composante verticale diminue de 10 m/s chaque seconde."}
:::

## Période et fréquence

:::definizione{#periodo titolo="Compter les tours"}
Un objet est en **mouvement circulaire uniforme** lorsqu’il se déplace autour d’un cercle à vitesse constante, comme un point sur la jante d’une roue qui tourne toujours à la même vitesse. La **période** $T$ est la durée d’une révolution. La **fréquence** $f$ est le nombre de tours effectués en une seconde. Si le mouvement a une fréquence constante et que les tours $N$ sont observés dans un intervalle de temps $\Delta t$, alors
$$
f=\frac{N}{\Delta t},\qquad T=\frac{\Delta t}{N},\qquad fT=1.
$$
La dernière égalité découle des deux premières, parce que $\dfrac{N}{\Delta t}\cdot\dfrac{\Delta t}{N}=1$. Par conséquent, $T=\dfrac1f$, c’est-à-dire la période est la réciproque de la fréquence. La fréquence est mesurée en hertz (Hz), avec $\mathrm{Hz}=\mathrm{s^{-1}}$. Le symbole $\mathrm{s^{-1}}$ signifie $\dfrac{1}{\mathrm s}$, donc $1\,\mathrm{Hz}$ est une révolution par seconde. Si la roue effectue des tours $24$ en $6\,\mathrm{s}$, alors $f=\dfrac{24}{6}\,\mathrm{Hz}=4\,\mathrm{Hz}$ et $T=\dfrac{6}{24}\,\mathrm{s}=0.25\,\mathrm{s}$. Une valeur en tours par minute est divisée par $60$, car une minute contient $60$ secondes. Par exemple, les tours de $120$ par minute correspondent à $\dfrac{120}{60}\,\mathrm{Hz}=2\,\mathrm{Hz}$. Lorsque la fréquence augmente, la période diminue parce qu’une révolution prend moins de temps.
:::

:::esempio{titolo="La coordonnée horizontale retourne après une période"}
Un point sur le bord d’un disque de rayon $2\,\mathrm m$ commence à la position la plus droite et tourne uniformément dans le sens antihoraire (en face aux mains d’une horloge), complétant une révolution chaque $4\,\mathrm{s}$. Le centre du disque est l’origine des axes. La coordonnée horizontale $x$ du point est sa **projection** sur l’axe $x$, c’est-à-dire le point de l’axe situé directement au-dessous ou au-dessus de celui-ci.

Après un quart de période, c’est-à-dire après $1\,\mathrm s$, le point a fait un quart de tour et est en haut du disque, sur l’axe vertical positif. La coordonnée horizontale, initialement $2\,\mathrm{m}$, est donc nulle à $1\,\mathrm{s}$. À $2\,\mathrm{s}$, le point a fait un demi-tour et est à la position la plus à gauche, avec $x=-2\,\mathrm{m}$. À $4\,\mathrm{s}$, il a terminé la révolution et $x$ retourne à sa valeur initiale. Dans le graphique, les points $A$, $B$, $C$ et $D$ sont les valeurs de $0$, $1$, $2$ et $4\,\mathrm s$.

::grafico{f="2*cos(PI*x/2)" punti="0,2,pieno,A;1,0,pieno,B;2,-2,pieno,C;4,2,pieno,D" xmin=0 xmax=4.3 ymin=-2.6 ymax=2.6 nomi="t (s),x (m)" titolo="La projection horizontale se répète après 4 s."}
:::

:::esempio{titolo="Deux passages sur la même verticale"}
Sur le disque du graphique précédent, à $1\,\mathrm s$, le point est à $(0;2)\,\mathrm m$. À $3\,\mathrm s$, après trois quarts de tour, il est à $(0;-2)\,\mathrm m$. Un capteur qui lit la projection horizontale donne zéro dans les deux cas. Dans le premier passage, cependant, la projection est décroissante, parce que le point se déplace vers la gauche, tandis que dans le second il est en augmentation. Les deux lectures ont la même coordonnée horizontale et correspondent à deux positions différentes sur le cercle, indiquées dans la figure.

La période est la période suivante, au cours de laquelle le point revient à la même position avec la même direction de mouvement. Pour le mesurer, on peut suivre le point passant par la même position dans la rotation, ou choisir deux maxima successifs de sa projection horizontale, ici à $0\,\mathrm s$ et à $4\,\mathrm s$. Pour un capteur qui enregistre seulement les moments où la projection est nulle, deux passages sont choisis dans lesquels la projection change dans la même direction, en diminuant ou en augmentant les deux. Dans cet exemple, deux secondes séparent les zéros consécutifs, c’est-à-dire une demi-période, alors que la période est quatre. La direction du passage distingue donc les deux moitiés de la révolution.

::grafico{curve="2*cos(t),2*sin(t),0,6.2831853" punti="2,0,pieno;0,2,pieno;0,-2,pieno" etichette="1.31,0.36,0 s;0.23,2.2,1 s;0.23,-2.3,3 s" xmin=-2.65 xmax=2.92 ymin=-2.7 ymax=2.7 uguale=1 nomi="x (m),y (m)" titolo="Les temps 1 s et 3 s ont la même coordonnée horizontale x=0 et les mêmes coordonnées verticales opposées."}
:::

## Vitesse tangentielle et vitesse angulaire

:::teorema{#circolare titolo="Distance parcourue en un tour"}
La longueur d’une révolution au rayon $r$ est la circonférence du cercle, $2\pi r$, où $\pi$ (lire « pi ») est d’environ $3.14$. Les angles sont mesurés ici en **radians** (symbole $\mathrm{rad}$). Un angle central de $1\,\mathrm{rad}$ correspond à un arc aussi long que le rayon. Pour un arc de longueur $s$, l’angle en radians est donc $\dfrac{s}{r}$. Pour un tour complet, l’arc est $2\pi r$ et l’angle est $\dfrac{2\pi r}{r}=2\pi$ radians, c’est-à-dire $360^\circ$.

La **vitesse angulaire** $\omega$ (lettre grecque, lire «omega») est l’angle balayé par le rayon en une seconde et est mesurée en $\mathrm{rad/s}$. En mouvement circulaire uniforme, le rayon balaye les radians $2\pi$ en une seule période, de sorte que la norme de la vitesse angulaire est $\omega=\dfrac{2\pi}{T}$. Comme $\dfrac1T=f$, aussi $\omega=2\pi f$. La **vitesse tangentale** est la vitesse du point le long du cercle. Sa grandeur est la longueur d’une révolution divisée par la durée d’une révolution, et depuis $\dfrac{2\pi}{T}=\omega$,
$$
v=\frac{2\pi r}{T}=\omega r.
$$
La vitesse instantanée pointe le long de la tangente vers le cercle, dans la direction de rotation. La **tangente** en un point est la droite qui touche le cercle seulement en ce point et est perpendiculaire au rayon. Deux points fixés sur le même disque balayent le même angle en même temps, donc ils ont le même $\omega$. Le point plus éloigné du centre a une vitesse plus grande parce que son arc est plus long pour le même angle.
:::

:::esempio{titolo="Points à différentes distances du centre"}
Un disque tourne à $f=2\,\mathrm{Hz}$. Deux marques se trouvent au centre de $0.20\,\mathrm{m}$ et $0.40\,\mathrm{m}$. Les deux ont $\omega=2\pi\cdot2\,\mathrm{rad/s}=4\pi\,\mathrm{rad/s}$. Leur vitesse est
$$
v_A=4\pi\cdot0.20\,\mathrm{m/s}=0.8\pi\,\mathrm{m/s},\qquad v_B=4\pi\cdot0.40\,\mathrm{m/s}=1.6\pi\,\mathrm{m/s},
$$
c’est-à-dire, à peu près $2.51\,\mathrm{m/s}$ et $5.03\,\mathrm{m/s}$. Le rapport de vitesse est égal au rapport de rayon, car $\dfrac{1.6\pi}{0.8\pi}=2$ et $\dfrac{0.40}{0.20}=2$. À fréquence fixe, la vitesse est donc directement proportionnelle au rayon, c’est-à-dire qu’elle double lorsque le rayon double, et son graphique en fonction de $r$ est une droite à travers l’origine, comme dans la figure.

::grafico{f="4*PI*x" punti="0.2,2.513274,pieno;0.4,5.026548,pieno" segmenti="0.2,0,0.2,2.513274;0.4,0,0.4,5.026548" etichette="0.185,-0.48,0.2;0.385,-0.48,0.4;0.2,2.99,A;0.4,5.51,B" xmin=0 xmax=0.5 ymin=0 ymax=7 nomi="r (m),v (m/s)" titolo="La vitesse tangentielle double lorsqu’on passe de A à B"}
:::

:::osservazione{titolo="Sens de rotation et longueur d’arc"}
Un angle de rotation est écrit $\Delta\theta$ ($\theta$ est la lettre grecque « theta »). Si le sens antihoraire est choisi comme positif, un quart de tour dans le sens horaire correspond à $\Delta\theta=-\dfrac{\pi}{2}\,\mathrm{rad}$, car un quart de $2\pi$ est $\dfrac{\pi}{2}$. Sur une roue de rayon $0.60\,\mathrm m$, le point couvre un arc de longueur $0.60\cdot\dfrac{\pi}{2}\,\mathrm m=0.30\pi\,\mathrm m\approx0.94\,\mathrm m$. L’amplitude de l’angle est utilisée pour cette longueur. Le panneau enregistre la direction de rotation.

Avec rotation uniforme, si le quart de tour prend $0.50\,\mathrm s$, la vitesse angulaire, c’est-à-dire la norme de la vitesse angulaire, est $\dfrac{\pi}{2}\cdot\dfrac{1}{0.50}\,\mathrm{rad/s}=\pi\,\mathrm{rad/s}$. La vitesse angulaire signée est $-\pi\,\mathrm{rad/s}$ dans la convention choisie, car la rotation est dans le sens horaire. Une révolution complète dure quatre quarts de tours, donc la période est $4\cdot0.50\,\mathrm s=2\,\mathrm s$. La direction de renversement à la même période change le signe de la vitesse angulaire, tandis que le point couvre la même longueur d’arc à la même vitesse tangentielle.
:::

## Accélération centripète

:::teorema{#centripeta titolo="Le vecteur vitesse change de direction"}
L’**accélération** est la variation du vecteur de vitesse divisée par le temps au cours duquel elle se produit. Le vecteur de vitesse change lorsque sa norme change, et aussi quand seule sa direction change. En mouvement circulaire uniforme, la vitesse reste constante, tandis qu’entre deux points du cercle la direction de la vitesse change, puisqu’elle est toujours tangente. Pour trouver le changement, les deux vecteurs de vitesse sont dessinés avec la même queue, et le changement est la flèche de l’extrémité du premier à l’extrémité du second. Lorsque les deux points sont très proches, cette flèche pointe presque vers le centre du cercle. Pour l’accélération en un instant, la direction est précisément **radial**, c’est-à-dire le long du rayon, et vers l’intérieur vers le centre. C’est pourquoi il s’appelle **accélération centripète** (pointage vers le centre) et est écrit $a_c$. Sa norme vaut
$$
a_c=\frac{v^2}{r}=\omega^2r.
$$
La formule est obtenue comme suit. Dans un petit intervalle $\Delta t$, le rayon tourne à travers un angle $\Delta\theta$. Les deux vitesses sont perpendiculaires aux deux rayons, de sorte qu’elles forment également l’angle $\Delta\theta$ l’un avec l’autre. Les deux vecteurs de vitesse, tous deux de longueur $v$, sont des côtés d’un triangle avec une queue commune, et le troisième côté est le changement de vitesse. Lorsque l’angle est petit, le troisième côté est presque égal à l’arc du rayon $v$ et de l’angle $\lvert\Delta\theta\rvert$, de sorte que l’amplitude du changement de vitesse est d’environ $v\lvert\Delta\theta\rvert$. La division par $\Delta t$ donne environ $v\omega$, parce que $\dfrac{\lvert\Delta\theta\rvert}{\Delta t}=\omega$. En prenant des intervalles plus petits et plus petits, l’approximation devient exacte, et $a_c=v\omega$. Comme $\omega=\dfrac{v}{r}$, $v\omega=\dfrac{v^2}{r}$. Comme $v=\omega r$, aussi $v\omega=\omega^2r$.

La même relation exprime deux dépendances différentes selon la quantité retenue. À $v$ fixe, un rayon plus grand donne une accélération plus faible, car $r$ est dans le dénominateur de $\dfrac{v^2}{r}$. À $\omega$ fixe, un rayon plus grand donne une accélération plus grande, car $r$ multiplie $\omega^2$.
:::

:::esempio{titolo="Vitesse et accélération au même point"}
Un point se déplace autour d’un cercle de rayon $2\,\mathrm{m}$ à la vitesse $4\,\mathrm{m/s}$. Au point $P$ à droite du centre $O$, lorsque la vitesse est antihoraire, elle est tangente et pointe vers le haut. L’accélération pointe vers le centre, c’est-à-dire vers la gauche, avec la norme $\dfrac{4^2}{2}\,\mathrm{m/s^2}=\dfrac{16}{2}\,\mathrm{m/s^2}=8\,\mathrm{m/s^2}$. Les deux flèches de la figure sont perpendiculaires, car la tangente est perpendiculaire au rayon. Leurs directions répètent chaque révolution.

::grafico{curve="2*cos(t),2*sin(t),0,6.2831853" vettori="2,0,2,1.6,v;2,0,0.85,0,a" punti="0,0,pieno;2,0,pieno,P" xmin=-2.8 xmax=3 ymin=-2.8 ymax=2.8 uguale=1 nomi="x (m),y (m)" titolo="À droite du centre, la vitesse est tangente et l’accélération est orientée vers O."}
:::

:::attenzione
Une vitesse constante en mouvement circulaire peut suggérer une accélération nulle. Si le vecteur de vitesse était constant, sa direction serait aussi constante et le mouvement serait droit. En mouvement circulaire, la direction de la vitesse est tangente et change de point en point, de sorte que l’accélération est non nulle. Par exemple, à $2\,\mathrm{m}$ du centre et à $4\,\mathrm{m/s}$, il est $8\,\mathrm{m/s^2}$.
:::

:::esempio{titolo="Comparaison des rayons dans deux conditions"}
Considérer le point à $r=2\,\mathrm m$ qui voyage à $v=4\,\mathrm{m/s}$. Sa vitesse angulaire est $\omega=\dfrac{v}{r}=\dfrac{4}{2}\,\mathrm{rad/s}=2\,\mathrm{rad/s}$ et son accélération centripète est $8\,\mathrm{m/s^2}$. Sur un deuxième cercle de rayon $4\,\mathrm m$, une option est de garder la vitesse d’origine. L’accélération est alors $\dfrac{4^2}{4}\,\mathrm{m/s^2}=\dfrac{16}{4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$. Le sentier se courbe moins fortement pour le même nombre de mètres parcourus par seconde.

Si au lieu de cela, $\omega=2\,\mathrm{rad/s}$ est maintenu à rayon $4\,\mathrm m$, le point couvre deux fois l’arc dans le même intervalle. Cela donne $v=\omega r=2\cdot4\,\mathrm{m/s}=8\,\mathrm{m/s}$ et $a_c=\omega^2r=4\cdot4\,\mathrm{m/s^2}=16\,\mathrm{m/s^2}$. Dans le graphique, la courbe $a_c=\dfrac{16}{r}$ (vitesse fixée à $4\,\mathrm{m/s}$) et la droite $a_c=4r$ (vitesse angulaire fixée à $2\,\mathrm{rad/s}$) passent par le même point de départ, $r=2\,\mathrm m$ et $a_c=8\,\mathrm{m/s^2}$, mais présentent des tendances différentes. Par conséquent, pour décider si $a_c$ augmente ou diminue lorsque le rayon change, il faut savoir lequel des $v$ et $\omega$ reste fixe.

::grafico{f="16/x;4*x" punti="2,8,pieno;4,4,pieno;4,16,pieno" segmenti="4,4,4,16" xmin=1 xmax=5 ymin=0 ymax=21 nomi="r (m),a_c (m/s²)" legenda="\text{Vitesse fixe};\text{Vitesse angulaire fixe}" titolo="Au rayon 4 m, l’accélération est 4 m/s² à vitesse fixe et 16 m/s² à vitesse angulaire fixe."}
:::

:::osservazione{titolo="Accélération moyenne entre deux phases"}
L’**accélération moyenne** est la variation du vecteur de vitesse divisée par le temps écoulé. Si un point commence à droite du centre et tourne dans le sens antihoraire, après une demi-révolution, il se trouve à gauche du centre et ses points de vitesse sont descendus. Si la vitesse initiale est $(0;4)\,\mathrm{m/s}$, la vitesse finale est $(0;-4)\,\mathrm{m/s}$. Le changement est $(0;-4-4)\,\mathrm{m/s}=(0;-8)\,\mathrm{m/s}$ et il est divisé par la durée de la demi-révolution. Après une révolution complète, la vitesse revient à sa valeur initiale et le changement est $(0;0)$. L’accélération moyenne au-dessus de cette révolution est donc nulle, tandis que l’accélération instantanée pointe toujours vers le centre.
:::
