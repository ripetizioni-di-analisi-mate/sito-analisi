---
titolo: "Mouvement dans le plan"
sommario: "Décomposer le vecteur vitesse, étudier la trajectoire d’un projectile sans résistance de l’air et calculer l’accélération dans un mouvement circulaire."
---

## Décrire un mouvement à deux dimensions

:::definizione{#componenti-moto titolo="Position, vitesse et accélération dans un plan"}
Un **point matériel** représente un corps dont seule la position importe, car ses dimensions sont petites devant les distances qu’il parcourt. Dans le plan, on fixe deux axes perpendiculaires. L’axe $x$ est horizontal et orienté vers la droite. L’axe $y$ est vertical et orienté vers le haut. La position du point matériel est donnée par ses deux **coordonnées**, l’abscisse $x$ et l’ordonnée $y$. Au cours du mouvement, elles dépendent toutes deux du même temps $t$. Les fonctions $x(t)$ et $y(t)$ sont les **équations de position** du mouvement. À chaque instant $t$, le couple $(x(t),y(t))$ donne la position du corps. Avec $x(t)=2t$ et $y(t)=t^2$, par exemple, à l’instant $t=1\,\mathrm s$, le corps est au point $(2\,;1)\,\mathrm m$.

La **trajectoire** est la courbe formée par tous les points par lesquels passe le corps. On l’obtient en éliminant $t$. Pour cela, on isole $t$ dans une équation de position, puis on reporte le résultat dans l’autre. La trajectoire seule n’indique ni l’instant auquel le corps passe par chaque point ni le sens dans lequel il parcourt la courbe.

La **Vitesse** est un vecteur, c’est-à-dire une grandeur dotée d’une norme (la longueur de la flèche), d’une direction et d’un sens. Ses **composantes** $v_x$ et $v_y$ indiquent à quelle vitesse varient $x$ et $y$. Le symbole $\Delta$ (delta) désigne la variation d’une grandeur. Ainsi, $\Delta x$ est la différence entre l’abscisse finale et l’abscisse initiale. Le vecteur qui va de la position initiale à la position finale est appelé le **déplacement** et a les composantes $\Delta x$ et $\Delta y$. Sur un intervalle de durée $\Delta t$, les rapports $\dfrac{\Delta x}{\Delta t}$ et $\dfrac{\Delta y}{\Delta t}$ sont les composantes de la **vitesse moyenne**, c’est-à-dire du déplacement divisé par $\Delta t$. Lorsque la durée de l’intervalle tend vers zéro, ces rapports tendent vers les **pentes** instantanées des deux courbes de position, c’est-à-dire les composantes $v_x$ et $v_y$ de la vitesse à cet instant. La vitesse est **tangente** à la trajectoire. Elle est portée par la droite qui touche la courbe en ce point et orientée dans le sens du mouvement. Cette propriété est valable aux points où la courbe ne présente pas de point anguleux et où la vitesse est non nulle.

Les deux composants sont perpendiculaires, de sorte que la norme de la vitesse est trouvée avec le théorème de Pythagore. On appelle cette norme la **vitesse** scalaire.
$$
v=\sqrt{v_x^2+v_y^2}.
$$
À partir de $v_x=6\,\mathrm{m/s}$ et $v_y=-8\,\mathrm{m/s}$, nous trouvons $v=\sqrt{36+64}\,\mathrm{m/s}=\sqrt{100}\,\mathrm{m/s}=10\,\mathrm{m/s}$. Le signe de $v_x$ montre que la flèche pointe à droite, et le signe de $v_y$ qu’il pointe vers le bas. L’ajout de $6$ et de $-8$ mélangerait les contributions le long des axes perpendiculaires. La **vitesse moyenne** sur un trajet est, quant à elle, le rapport de la longueur du trajet à la durée du parcours. Elle dépasse la norme du vecteur vitesse moyenne lorsque le trajet n’est pas un segment de droite parcouru toujours dans le même sens.

L’**Accélération** caractérise la variation du vecteur vitesse au cours du temps. Sur un intervalle $\Delta t$, l’**accélération moyenne** se calcule composante par composante.
$$
\vec a_m=\left(\frac{\Delta v_x}{\Delta t}\,;\frac{\Delta v_y}{\Delta t}\right).
$$
Si dans $0.5\,\mathrm s$, la vitesse passe de $(4\,;0)\,\mathrm{m/s}$ à $(4\,;-5)\,\mathrm{m/s}$, alors $\Delta v_x=0$ et $\Delta v_y=-5\,\mathrm{m/s}$, donc $\vec a_m=(0\,;-10)\,\mathrm{m/s^2}$, verticale et descendante.

Une vitesse peut changer de norme, de direction ou les deux. La partie de l’accélération parallèle à la vitesse, appelée **composant tangentiel**, change la vitesse. La partie perpendiculaire à la vitesse, appelée **composante normale**, change la direction. Le mouvement à vitesse constante peut donc avoir une accélération non nulle, comme lorsqu’une particule suit un cercle. Dans un lancement de projectile sans résistance de l’air, l’accélération est verticale, descendante et constante près du sol.
:::

:::osservazione{titolo="Lire un angle et une projection"}
L’angle $\theta$ (theta) d’une vitesse est mesuré à partir de la demi-axe positive $x$ et est pris dans le sens antihoraire. Le rapport $\dfrac{v_y}{v_x}$ est la tangente de $\theta$, de sorte que l’angle est trouvé avec la fonction $\arctan$ (arctangente), qui retourne l’angle avec une tangente donnée. Pour la vitesse $(6\,;-8)\,\mathrm{m/s}$, l’angle est
$$
\theta=\arctan\left(\frac{-8}{6}\right)=-\arctan\left(\frac{8}{6}\right)\simeq-53^\circ.
$$
L’angle négatif est mesuré dans le sens horaire, de sorte qu’il est en accord avec les éléments horizontaux et verticaux négatifs positifs.

Un **vecteur unitaire** est un vecteur de norme $1$, qui indique seulement une direction et un sens. Le vecteur $\hat e=\left(\dfrac35\,;\dfrac45\right)$ est un vecteur unitaire, car $\dfrac{9}{25}+\dfrac{16}{25}=1$. Une caméra alignée avec $\hat e$ lit la composante de vitesse le long de cette direction, c’est-à-dire la projection de la flèche $\vec v$ sur la droite de $\hat e$. Chaque composante de vitesse est multipliée par la composante correspondante du vecteur unitaire et les deux produits sont ajoutés. Cette opération est appelée **produit scalaire** et est écrite avec un point :
$$
\vec v\cdot\hat e=\left(6\cdot\frac35-8\cdot\frac45\right)\,\mathrm{m/s}=\left(\frac{18}{5}-\frac{32}{5}\right)\,\mathrm{m/s}=-2.8\,\mathrm{m/s}.
$$
Le signe moins signifie que la projection se déplace en face de $\hat e$.
:::

:::esempio{titolo="Un chemin parcouru à deux vitesses"}
Deux chariots idéalisés suivent $A(t)=(2t\,;t^2)$ et $B(t)=(4t\,;4t^2)$ en unités SI (Système International : longueurs en mètres, temps en secondes), pour $t\geq0$. Pour A, $x=2t$ donne $t=\dfrac{x}{2}$, et l’équation pour $y$ devient $y=\left(\dfrac x2\right)^2=\dfrac{x^2}{4}$. Pour B, $x=4t$ donne $t=\dfrac{x}{4}$, et nous obtenons $y=4\left(\dfrac x4\right)^2=\dfrac{4x^2}{16}=\dfrac{x^2}{4}$. Les deux calculs donnent donc $y=\dfrac{x^2}{4}$ pour $x\geq0$, une parabole. Le point $P=(2\,;1)\,\mathrm m$ se trouve sur la courbe. A l’atteint quand $2t=2$, c’est-à-dire après une seconde, et B quand $4t=2$, c’est-à-dire après une demi-seconde.

Les composantes de vitesse sont les pentes instantanées de $x(t)$ et $y(t)$. La pente de $2t$ est $2$ à chaque instant. Pour $t^2$, le rapport est calculé sur un intervalle court $\delta$ :
$$
\frac{(t+\delta)^2-t^2}{\delta}=\frac{2t\delta+\delta^2}{\delta}=2t+\delta,
$$
qui approche $2t$ alors que $\delta$ devient plus petit. De même, la pente de $4t^2$ est $8t$. Chez P, les vitesses sont donc $(2\,;2\cdot1)\,\mathrm{m/s}=(2\,;2)\,\mathrm{m/s}$ pour A et $(4\,;8\cdot0.5)\,\mathrm{m/s}=(4\,;4)\,\mathrm{m/s}$ pour B. Les deux flèches ont la même direction tangente et B a deux fois la vitesse de A. Puisque la composante verticale augmente sous la forme de $2t$ pour A et de $8t$ pour B, les accélérations sont verticales, avec des normes $2$ et $8\,\mathrm{m/s^2}$ respectivement. La même courbe peut donc être parcourue avec des vitesses et des accélérations différentes.

::grafico{curve="t,t^2/4,0,3.7" punti="2,1,pieno" vettori="2,1,3,2;2,1,2.5,1.5" segmenti="2,0,2,1;0,1,2,1" etichette="1.73,1.24,P;2.46,1.81,v A;3.03,2.12,v B" xmin=-0.2 xmax=4.05 ymin=-0.3 ymax=3.8 uguale=1 nomi="x (m),y (m)" titolo="Les chariots suivent la même parabole. À P, les longueurs de flèche sont proportionnelles à leur vitesse."}
:::

## Lancer horizontal

:::teorema{#lancio-orizzontale titolo="Équations indépendantes pour les deux composantes"}
Supposons que la résistance de l’air est négligeable, que le sol est horizontal et que l’accélération gravitationnelle $g$ est uniforme, c’est-à-dire la même chose à chaque point, verticale et dirigée vers le bas. Près de la surface de la Terre $g\simeq9.8\,\mathrm{m/s^2}$, une valeur souvent arrondie à $10\,\mathrm{m/s^2}$ dans les exercices. Prendre $x$ horizontalement et $y$ vers le haut. La gravité n’agit que le long de $y$, de sorte que le composant $v_x$ reste constant, tandis que $v_y$ diminue de $g$ toutes les secondes. Si le corps commence à $(0,h)$ avec une vitesse horizontale $v_0>0$, les équations sont
$$
x(t)=v_0t,\qquad y(t)=h-\tfrac12gt^2.
$$
La première est l’équation du mouvement linéaire uniforme, la seconde celle du mouvement accéléré uniforme avec une vitesse initiale nulle.

Le mouvement vertical commence à partir du repos et détermine le temps d’atterrissage $t_f$. Au sol $y=0$, donc
$$
h=\tfrac12gt_f^2\quad\Longrightarrow\quad t_f^2=\frac{2h}{g}\quad\Longrightarrow\quad t_f=\sqrt{\frac{2h}{g}},
$$
où la racine positive est prise parce que le temps de vol est positif. Le mouvement horizontal se poursuit avec une accélération zéro au cours de la même période. La distance horizontale entre le point de lancement et le point d’atterrissage est appelée **ensemble image** et égale $R=v_0t_f=v_0\sqrt{\dfrac{2h}{g}}$. La plage est donc proportionnelle à $v_0$ et à la racine carrée de $h$. Quadrupling $h$ multiplie le temps par $\sqrt4=2$ et, à $v_0$, fixe, double également la distance.

Avec $h=5\,\mathrm m$, $v_0=6\,\mathrm{m/s}$ et $g=10\,\mathrm{m/s^2}$, nous avons $t_f=\sqrt{\dfrac{2\cdot5}{10}}\,\mathrm s=1\,\mathrm s$ et $R=(6\cdot1)\,\mathrm m=6\,\mathrm m$. Juste avant l’impact $v_x=6\,\mathrm{m/s}$ et $v_y=-gt_f=-10\,\mathrm{m/s}$, donc la vitesse a des composants $(6,-10)\,\mathrm{m/s}$. Il pointe en diagonale parce que la composante horizontale conserve sa valeur initiale tandis que la composante verticale croît en valeur absolue. La substitution de $t=\dfrac{x}{v_0}$ à l’équation verticale donne l’équation de la trajectoire, une parabole :
$$
y=h-\frac12g\left(\frac{x}{v_0}\right)^2=h-\frac{g}{2v_0^2}x^2.
$$
La parabole décrit le mouvement uniquement sur la section de $x=0$ à $x=R$, car le vol se termine au contact du sol.
:::

::grafico{curve="6*t,5-5*t^2,0,1" punti="0,5,pieno;6,0,pieno" vettori="0,5,2,5,v_0" xmin=-0.6 xmax=7 ymin=-0.5 ymax=6.5 nomi="x (m),y (m)" titolo="Le lancement horizontal suit une parabole jusqu’à ce qu’il atteigne le sol"}

:::esempio{titolo="Estimation de l’accélération à partir des images vidéo"}
Une caméra mesure la position d’une balle lancée horizontalement. Chaque lecture de hauteur peut différer de la vraie par environ $0.02\,\mathrm m$ : c’est l’**incertitude** de la lecture. Prendre la première lecture comme référence, avec $x=0$ et $h=4.90\,\mathrm m$. Les coordonnées horizontales augmentent d’un mètre tous les cinq de seconde, donc la vitesse horizontale est $\dfrac{1\,\mathrm m}{0.20\,\mathrm s}=5\,\mathrm{m/s}$. Les hauteurs prévues sont calculées avec $g=9.80\,\mathrm{m/s^2}$, c’est-à-dire avec $y=4.90-4.90\,t^2$ en unités SI ; par exemple, à $t=0.20\,\mathrm s$, nous obtenons $y=4.90-4.90\cdot0.04=4.704$.

| $t$ (s) | $x$ (m) | Mesure de $y$ (m) | $y$ prévu (m) |
| ---: | ---: | ---: | ---: |
| 0.00 | 0.00 | 4.90 | 4.900 |
| 0.20 | 1.00 | 4.70 | 4.704 |
| 0.40 | 2.00 | 4.10 | 4.116 |

La chute $h-y$ est égale à $\tfrac12gt^2$. Par conséquent, le graphique de la chute contre $t^2$ est une droite à travers l’origine avec la pente $\dfrac g2$. La dernière lecture donne $h-y=(4.90-4.10)\,\mathrm m=0.80\,\mathrm m$ à $t^2=0.16\,\mathrm{s^2}$, à partir de laquelle
$$
\frac g2=\frac{0.80}{0.16}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2},\qquad g\simeq10\,\mathrm{m/s^2}.
$$
Avec $9.80\,\mathrm{m/s^2}$, la différence entre la hauteur mesurée et la hauteur prévue est au plus de $(4.116-4.10)\,\mathrm m=0.016\,\mathrm m$, moins que l’incertitude. Avec $10\,\mathrm{m/s^2}$ les hauteurs prévues, $4.70$ et $4.10\,\mathrm m$, coïncident avec celles mesurées. Les deux valeurs de $g$ sont donc compatibles avec ces valeurs. Leur dissocier les deux, cela nécessiterait des mesures de hauteur ou des référentiels plus précis, encore avant l’impact.

L’estimation peut également être faite en utilisant seulement les deux référentiels ultérieurs. La soustraction des équations $y_1=h-\tfrac12gt_1^2$ et $y_2=h-\tfrac12gt_2^2$ élimine $h$ et laisse $y_1-y_2=\tfrac12g\left(t_2^2-t_1^2\right)$. Ceci est utile lorsque la caméra manque l’instant de lancement mais le temps écoulé depuis le lancement est connu. La différence de hauteur est $(4.70-4.10)\,\mathrm m=0.60\,\mathrm m$ et la différence des carrés des temps est $(0.16-0.04)\,\mathrm{s^2}=0.12\,\mathrm{s^2}$. Le rapport $\dfrac{0.60}{0.12}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$ est la moitié de $g$, donc dans ce cas aussi $g\simeq10\,\mathrm{m/s^2}$.

::grafico{f="4.9*x" punti="0,0,pieno;0.04,0.2,pieno;0.16,0.8,pieno" segmenti="0.04,0,0.04,0.2;0.16,0,0.16,0.8" etichette="0.032,-0.069,0.04;0.152,-0.069,0.16;0.043,0.268,0.20;0.146,0.873,0.80" xmin=0 xmax=0.188 ymin=0 ymax=1 nomi="t² (s²),h − y (m)" legenda="g=9.80\,\mathrm{m/s^2}" titolo="Les gouttes mesurées tracées en fonction du temps carré se trouvent près de la droite prévue."}
:::

## Lancer oblique

:::teorema{#lancio-obliquo titolo="Temps de vol, hauteur maximale et portée"}
Soit $\theta$ soit l’angle entre la vitesse de lancement et la demi-axe positive $x$. La flèche $\vec v_0$ est l’hypoténuse d’un triangle droit dont les jambes sont les composants initiaux, de sorte que
$$
v_{0x}=v_0\cos\theta,\qquad v_{0y}=v_0\sin\theta,
$$
où le cosinus $\cos\theta$ et la sinus $\sin\theta$ sont respectivement le rapport du côté adjacent à l’angle $\theta$ à l’hypoténuse et le rapport du côté opposé à l’hypoténuse. Avec $v_0=10\,\mathrm{m/s}$ et un angle d’environ $37^\circ$, pour lequel $\cos\theta=0.8$ et $\sin\theta=0.6$, les composants sont $8\,\mathrm{m/s}$ et $6\,\mathrm{m/s}$. À partir de $(0,h)$ sans résistance de l’air, les équations de position sont
$$
x=v_{0x}t,\qquad y=h+v_{0y}t-\tfrac12gt^2,
$$
et la composante verticale de la vitesse est $v_y=v_{0y}-gt$. Si $v_{0y}>0$, le corps s’élève à son point le plus élevé, appelé le **apex**, où $v_y=0$. Cela se produit à l’instant $t_A=\dfrac{v_{0y}}{g}$. Substituer $t_A$ à l’équation verticale donne la hauteur
$$
H=v_{0y}\cdot\frac{v_{0y}}{g}-\frac12g\left(\frac{v_{0y}}{g}\right)^2=\frac{v_{0y}^2}{g}-\frac{v_{0y}^2}{2g}=\frac{v_{0y}^2}{2g}.
$$
Au sommet, la vitesse est horizontale et égale $v_{0x}$, si $v_{0x}$ n’est pas zéro.

Si le lancement et l’atterrissage sont à la même hauteur, nous avons défini $y(t)=h$, c’est-à-dire $v_{0y}t-\tfrac12gt^2=0$. L’affacturage de $t$ donne $t\left(v_{0y}-\tfrac12gt\right)=0$. La première solution est le lancement, $t=0$. Le second est le temps de vol $t_f=\dfrac{2v_{0y}}{g}$, deux fois le temps de montée. Multiplier par $v_{0x}$ et utiliser la formule double angle $\sin(2\theta)=2\sin\theta\cos\theta$ donne la plage
$$
R=\frac{2v_{0x}v_{0y}}g=\frac{2v_0^2\sin\theta\cos\theta}{g}=\frac{v_0^2\sin(2\theta)}g .
$$
Pour $0<\theta<90^\circ$ et $v_0$, le sinus est au plus $1$, et il atteint cette valeur pour $2\theta=90^\circ$. La gamme est donc la plus grande pour $\theta=45^\circ$. Deux angles sont appelés complémentaires s’ils s’additionnent à $90^\circ$, comme $30^\circ$ et $60^\circ$. Les angles complémentaires ont la même plage dans ces conditions, car leurs doubles se complètent par $180^\circ$ et $\sin\alpha=\sin(180^\circ-\alpha)$. Leurs temps de vol et leur hauteur de pointe diffèrent parce qu’ils dépendent de la composante verticale.

Si la hauteur d’atterrissage diffère, l’équation verticale est résolue avec la nouvelle hauteur. Pour $x=8t$, $y=15+5t-5t^2$ dans les unités SI, le sol $y=0$ donne $5t^2-5t-15=0$, c’est-à-dire $t^2-t-3=0$. La solution positive est
$$
t=\frac{1+\sqrt{1+12}}{2}\,\mathrm s=\frac{1+\sqrt{13}}{2}\,\mathrm s\simeq2.30\,\mathrm s,
$$
et le point d’impact que j’ai abscisse $x\simeq(8\cdot2.30)\,\mathrm m\simeq18.4\,\mathrm m$. La formule de hauteur égale donnerait $t_f=\dfrac{2\cdot5}{10}\,\mathrm s=1\,\mathrm s$, qui marquerait plutôt le retour à la hauteur initiale de quinze mètres, au point P avec abscisse $8\,\mathrm m$. Dans le graphique L est le point de lancement et A l’apex, atteint à $t=0.5\,\mathrm s$ au point $(4\,;16.25)\,\mathrm m$.
:::

::grafico{curve="8*t,15+5*t-5*t^2,0,2.302775638" punti="0,15,pieno,L;4,16.25,pieno,A;8,15,pieno,P;18.4222051,0,pieno" etichette="17.85,1.2,I" segmenti="0,15,8,15" xmin=-0.5 xmax=21 ymin=-0.5 ymax=18.5 nomi="x (m),y (m)" titolo="Le retour à la hauteur de lancement précède l’impact au sol"}

:::esempio{titolo="Deux passages à la même hauteur"}
Une balle commence à une hauteur de $1.5\,\mathrm m$ avec une vitesse horizontale $4\,\mathrm{m/s}$. On le voit passer deux fois une hauteur de $5.25\,\mathrm m$, après $0.5\,\mathrm s$ et après $1.5\,\mathrm s$. La résistance de l’air est négligée et $g=10\,\mathrm{m/s^2}$. Comme $v_y$ diminue linéairement, les deux passages à travers la même hauteur sont symétriques à propos de l’apex. En fait, l’équation des hauteurs $v_{0y}t_1-\tfrac12gt_1^2=v_{0y}t_2-\tfrac12gt_2^2$ donne
$$
v_{0y}(t_2-t_1)=\frac12g\left(t_2^2-t_1^2\right)=\frac12g(t_2-t_1)(t_2+t_1),
$$
et divisé par $t_2-t_1$
$$
v_{0y}=\frac{g(t_1+t_2)}{2}=\frac{10\cdot(0.5+1.5)}{2}\,\mathrm{m/s}=10\,\mathrm{m/s}.
$$
L’apex est à $t=\dfrac{v_{0y}}{g}=1\,\mathrm s$, à mi-chemin entre les deux passages, de sorte que la hauteur maximale est $(1.5+10\cdot1-5\cdot1^2)\,\mathrm m=6.5\,\mathrm m$. Au premier observation $x=(4\cdot0.5)\,\mathrm m=2\,\mathrm m$ et la balle monte à $v_y=(10-10\cdot0.5)\,\mathrm{m/s}=5\,\mathrm{m/s}$. Au deuxième $x=6\,\mathrm m$ et la balle tombe à $v_y=-5\,\mathrm{m/s}$. Deux lectures à la même hauteur peuvent donc correspondre à des endroits et des directions de mouvement différents.

::grafico{curve="4*t,1.5+10*t-5*t^2,0,2.140175425" punti="0,1.5,pieno;2,5.25,pieno;4,6.5,pieno;6,5.25,pieno" segmenti="2,5.25,6,5.25;2,0,2,5.25;6,0,6,5.25" etichette="0.14,1.23,L;1.76,5.61,P;4.02,6.95,A;6.1,5.56,Q" xmin=-0.2 xmax=9.2 ymin=-0.5 ymax=8 nomi="x (m),y (m)" titolo="La balle passe la même hauteur à P sur le chemin de haut et Q sur le chemin de bas. A est le point le plus élevé."}
:::

:::osservazione{titolo="Vérifier les deux coordonnées d’un point"}
Lors du lancement précédent, les deux temps observés donnent la hauteur $5.25\,\mathrm m$. La question est de savoir si la balle passe par une ouverture placée à $x=5\,\mathrm m$ à cette hauteur. L’équation horizontale $x=4t$ donne $t=\dfrac54\,\mathrm s=1.25\,\mathrm s$. A ce moment, la balle est à
$$
y=\left(1.5+10\cdot1.25-5\cdot1.25^2\right)\,\mathrm m\simeq6.19\,\mathrm m,
$$
donc il passe au-dessus de l’ouverture. Pour atteindre un point spécifié, les deux coordonnées doivent correspondre au même instant.
:::

:::esempio{titolo="Même portée, hauteurs maximales différentes"}
Deux projectiles commencent et atterrissent à zéro hauteur. Leurs composants initiaux sont $(8\,;6)\,\mathrm{m/s}$ et $(6\,;8)\,\mathrm{m/s}$. Les deux commencent à $\sqrt{64+36}\,\mathrm{m/s}=10\,\mathrm{m/s}$. Les angles sont complémentaires, car l’échange des composants transforme le sinus d’un angle en cosinus de l’autre. Avec $g=10\,\mathrm{m/s^2}$, les temps de vol sont
$$
t_A=\frac{2\cdot6}{10}\,\mathrm s=1.2\,\mathrm s,\qquad t_B=\frac{2\cdot8}{10}\,\mathrm s=1.6\,\mathrm s.
$$
La plage est $(8\cdot1.2)\,\mathrm m=(6\cdot1.6)\,\mathrm m=9.6\,\mathrm m$ dans les deux cas. Le lancement plus raide augmente de $\dfrac{8^2}{2\cdot10}\,\mathrm m=3.2\,\mathrm m$, tandis que le premier augmente de $\dfrac{6^2}{2\cdot10}\,\mathrm m=1.8\,\mathrm m$. La vérification de la lisibilité d’un projectile permet également de déterminer la forme de la trajectoire. Le sommet est atteint à mi-parcours du temps de vol, donc à mi-chemin de la portée, à $x=4.8\,\mathrm m$, chaque projectile est à son propre sommet. Un bord $2.5\,\mathrm m$ haut à cette position est donc dégagé par le deuxième projectile et non par le premier.

::grafico{curve="8*t,6*t-5*t^2,0,1.2;6*t,8*t-5*t^2,0,1.6" punti="4.8,1.8,pieno;4.8,3.2,pieno;9.6,0,pieno" segmenti="4.8,0,4.8,3.2" etichette="4.98,1.98,A;4.98,3.38,B;9.65,0.27,I" xmin=0 xmax=10.55 ymin=-0.15 ymax=4 nomi="x (m),y (m)" legenda="A;B" titolo="Les deux trajectoires se terminent à I. Leurs apexes ont la même coordination horizontale et des hauteurs différentes."}
:::

## Angles et vitesse angulaire

:::definizione{#radianti titolo="Le radian"}
Sur un cercle de rayon $r$, un angle avec son sommet au centre coupe un arc de longueur $s$. La mesure de l’angle dans **radians** (symbole $\mathrm{rad}$) est le rapport de l’arc au rayon : $\theta=\dfrac{s}{r}$. L’arc est pris avec un signe, positif si parcouru dans le sens antihoraire. Sur un cercle de rayon $4\,\mathrm m$, un arc de $6\,\mathrm m$ correspond à $\dfrac64\,\mathrm{rad}=1.5\,\mathrm{rad}$. Un tour complet a arc $2\pi r$, donc il mesure $\dfrac{2\pi r}{r}=2\pi$ radians, avec $\pi\simeq3.14$. D’où $360^\circ=2\pi\,\mathrm{rad}$ et $180^\circ=\pi\,\mathrm{rad}$ ; un angle droit est $\dfrac\pi2\,\mathrm{rad}$.

**Vitesse angulaire** $\omega$ (omega) est la variation de l’angle divisée par le temps, $\omega=\dfrac{\Delta\theta}{\Delta t}$, et mesurée en $\mathrm{rad/s}$. Avec une rotation dans le sens antihoraire, la rotation dans le sens horaire a une valeur négative $\omega$ ; sa norme est appelée vitesse angulaire. La **période** $T$ est le temps d’un tour complet. La **fréquence** $f$ est le nombre de tours par seconde et est mesuré en hertz ($1\,\mathrm{Hz}$ = un tour par seconde) ; il est égal à $f=\dfrac1T$. En mouvement circulaire uniforme, c’est-à-dire à vitesse constante, l’angle augmente de $2\pi$ en une période, de sorte que la vitesse angulaire est
$$
\omega=\frac{2\pi}{T}=2\pi f.
$$
Si un rotor fait trente tours par minute, la fréquence est $\dfrac{30}{60}\,\mathrm{Hz}=0.5\,\mathrm{Hz}$, c’est-à-dire un demi-tour par seconde, et la période est $2\,\mathrm s$. Par conséquent, $\omega=2\pi\cdot0.5\,\mathrm{rad/s}=\pi\,\mathrm{rad/s}$.

À partir de $s=r\theta$ il s’ensuit que dans un intervalle $\Delta t$ le point couvre l’arc $\Delta s=r\,\Delta\theta$. La division par $\Delta t$ donne la **vitesse tangentale**, c’est-à-dire la vitesse le long du cercle :
$$
v_t=\frac{\Delta s}{\Delta t}=r\,\frac{\Delta\theta}{\Delta t}=r\omega,
$$
valide lorsque $\theta$ est mesuré en radians. Au double du rayon et de la même vitesse angulaire, un point couvre deux fois l’arc en même temps. Dans un disque **rigide**, c’est-à-dire qui ne se déforme pas, tous les points tournent dans le même angle en même temps et terminent un tour dans la même période. Ceux qui sont plus éloignés de l’axe ont une vitesse tangentielle plus grande, et un point sur l’axe, avec $r=0$, a une vitesse tangentielle zéro. Deux disques qui touchent à leurs bords et tournent sans glisser ont la même vitesse tangentielle au point de contact, donc $r_1\omega_1=r_2\omega_2$. Avec $r_1=0.30\,\mathrm m$, $\omega_1=4\,\mathrm{rad/s}$ et $r_2=0.10\,\mathrm m$, nous obtenons $v_t=1.2\,\mathrm{m/s}$ et $\omega_2=\dfrac{1.2}{0.10}\,\mathrm{rad/s}=12\,\mathrm{rad/s}$. L’angle mesure la distance parcourue par le corps et multipliée par le rayon, il donne la distance parcourue le long du cercle.
:::

:::esempio{titolo="Reconstruire la rotation à partir de deux images"}
Deux photos prises séparément $0.20\,\mathrm s$ montrent une marque, c’est-à-dire un signe sur le bord du disque, d’abord à droite du centre (point A) puis directement au-dessus (point B). Le disque tourne uniformément dans le sens antihoraire. Entre les images, la marque voyage au moins un quart de tour, c’est-à-dire $\dfrac\pi2\,\mathrm{rad}$, et peut aussi effectuer des révolutions entières, chacune de $2\pi\,\mathrm{rad}$. Le déplacement angulaire est donc $\Delta\theta=\dfrac{\pi}{2}+2k\pi$, où l’entier $k=0,1,2,\ldots$ compte les tours entiers supplémentaires.

Si l’observation continue confirme que moins d’une révolution s’est produite entre les images, alors $k=0$. Diviser l’angle par le temps donne
$$
\omega=\frac{\frac{\pi}{2}}{0.20}\,\mathrm{rad/s}=\frac{\pi}{2}\cdot\frac{1}{0.20}\,\mathrm{rad/s}=\frac{5\pi}{2}\,\mathrm{rad/s}.
$$
Avec $k=1$ l’angle augmente de $2\pi$ et la vitesse angulaire de $\dfrac{2\pi}{0.20}\,\mathrm{rad/s}=10\pi\,\mathrm{rad/s}$. Cette vitesse angulaire plus grande produirait donc les mêmes deux images après un tour supplémentaire. Compter des passages intermédiaires ou prendre des photos à intervalles plus courts résout cette ambiguïté.

Si au contraire on ne connaît que les deux positions et qu’on exclut une révolution complète, il reste à déterminer la direction de la rotation. Une rotation dans le sens horaire des trois quarts d’un tour rejoint les mêmes deux points. En prenant des angles antihoraires comme positifs donne $\Delta\theta=-\dfrac{3\pi}{2}$ et donc $\omega=-\dfrac{3\pi}{2}\cdot\dfrac{1}{0.20}\,\mathrm{rad/s}=-\dfrac{15\pi}{2}\,\mathrm{rad/s}$. Les deux calculs se réfèrent au même intervalle.

::grafico{curve="cos(t),sin(t),0,6.283185307;0.4*cos(t),0.4*sin(t),0,1.570796327" punti="1,0,pieno;0,1,pieno" segmenti="0,0,1,0;0,0,0,1" etichette="1.05,0.13,A;0.1,1.08,B;0.36,0.34,90°" xmin=-1.35 xmax=1.5 ymin=-1.35 ymax=1.48 uguale=1 nomi="x,y" titolo="Les photos montrent A et B. L’arc intérieur marque un quart de tour, et la marque peut avoir complété des tours supplémentaires."}
:::

## Accélération centripète

:::teorema{#centripeta titolo="Changement de direction de la vitesse"}
Sur un cercle, la vitesse est tangente et donc perpendiculaire au rayon. En mouvement circulaire uniforme, les flèches de vitesse ont toutes la même longueur $v$, mais à différents moments elles pointent dans différentes directions. Lorsque le rayon tourne à travers un angle $\Delta\theta$, la vitesse tourne à travers le même angle, car il reste perpendiculaire au rayon. D’un même point, deux vitesses voisines forment un triangle isocèle avec deux côtés de longueur $v$ et un angle $\Delta\theta$ entre eux. Le troisième côté est la différence $\Delta\vec v$. Pour un angle très petit, mesuré en radians, le troisième côté est presque égal à l’arc du rayon $v$ et de l’angle $\Delta\theta$, donc $|\Delta\vec v|\simeq v\,|\Delta\theta|$. La division par $\Delta t$ donne $v\,\dfrac{|\Delta\theta|}{\Delta t}=v\omega$. Avec $\omega=\dfrac vr$, ou $v=\omega r$, nous obtenons
$$
a_c=v\omega=\frac{v^2}r=\omega^2r .
$$
À mesure que l’intervalle devient plus court et plus court, la différence $\Delta\vec v$ devient perpendiculaire à la vitesse et pointe vers le centre. C’est pourquoi l’accélération est appelée **centripète**, c’est-à-dire dirigée vers le centre. Il change la direction de la vitesse, qui devient tangent au cercle à la nouvelle position, et le chemin se courbe.

La forme la plus utile dépend des données. À vitesse linéaire fixe, un virage de la moitié du rayon nécessite deux fois l’accélération, car $\dfrac{v^2}{\frac r2}=2\,\dfrac{v^2}{r}$. A vitesse angulaire fixe, un point sur un disque à deux fois le rayon a deux fois l’accélération, parce que $\omega^2(2r)=2\,\omega^2r$. La différence apparente se produit parce que la norme de la vitesse double également dans la seconde comparaison, puisque $v=\omega r$.
:::

::grafico{curve="2*cos(t),2*sin(t),0,6.2832" vettori="2,0,2,1.4,v;2,0,0.9,0,a_c" xmin=-2.5 xmax=2.8 ymin=-2.5 ymax=2.5 uguale=1 nomi="x (m),y (m)" titolo="Au point de droite, les points d’accélération vers le centre"}

:::osservazione{titolo="Accélération approximative à partir de deux lectures"}
Un point circule autour d’un cercle de rayon $3\,\mathrm m$ à $6\,\mathrm{m/s}$. Après un quart de tour dans le sens antihoraire à partir du point le plus droit, sa vitesse passe de $\vec v_1=(0\,;6)\,\mathrm{m/s}$ à $\vec v_2=(-6\,;0)\,\mathrm{m/s}$. La différence est de $\Delta\vec v=(-6-0\,;0-6)\,\mathrm{m/s}=(-6\,;-6)\,\mathrm{m/s}$, avec norme $\sqrt{36+36}\,\mathrm{m/s}=6\sqrt2\,\mathrm{m/s}$. La vitesse angulaire est $\omega=\dfrac63\,\mathrm{rad/s}=2\,\mathrm{rad/s}$, donc le quart de tour dure $\dfrac{\pi}{2}\cdot\dfrac12\,\mathrm s=\dfrac{\pi}{4}\,\mathrm s$. L’accélération moyenne a une norme
$$
\left|\vec a_m\right|=6\sqrt2\cdot\frac{4}{\pi}\,\mathrm{m/s^2}=\frac{24\sqrt2}{\pi}\,\mathrm{m/s^2}\simeq10.8\,\mathrm{m/s^2},
$$
alors que la norme instantanée est $a_c=\dfrac{6^2}{3}\,\mathrm{m/s^2}=12\,\mathrm{m/s^2}$.

Avec moins d’un virage entre les lectures, la différence entre les deux vitesses est la base du triangle isocèle avec les côtés $v$ et l’angle $|\Delta\theta|$. Un **accord** est un segment qui relie deux points d’un cercle, et cette base est un accord du cercle de rayon $v$ tracé par les extrémités des flèches. La division du triangle en deux triangles de droite montre que l’accord a une longueur $2v\sin\left(\dfrac{|\Delta\theta|}{2}\right)$. Puisque l’intervalle $\dfrac{|\Delta\theta|}{\omega}$ est proportionnel à l’angle, le rapport entre les grandeurs des accélérations moyennes et instantanées est de
$$
\frac{|\vec a_m|}{a_c}
=\frac{2\sin\left(\dfrac{|\Delta\theta|}{2}\right)}{|\Delta\theta|}.
$$
Pour un quart de tour, avec $|\Delta\theta|=\dfrac\pi2$, ce rapport est d’environ $0.900$. Pour un arc de $10^\circ$, il est d’environ $0.999$. L’utilisation de l’arc pour approximer l’accord devient plus précise lorsque la séparation entre les mesures diminue.

::grafico{vettori="0,0,0,6;0,0,-6,0;0,6,-6,0" punti="0,6,pieno;-6,0,pieno" etichette="0.35,3.4,v₁;-4.55,-0.66,v₂;-3.88,3.2,Δv" xmin=-7 xmax=1.6 ymin=-1.15 ymax=7 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Avec les deux vitesses tirées de l’origine, le changement est le vecteur de la première pointe à la seconde."}
:::

## Mouvement circulaire non uniforme

:::osservazione{#tangenziale titolo="Deux composantes de l’accélération"}
En mouvement circulaire non uniforme, l’amplitude de la vitesse change aussi. La direction tangentielle positive est prise le long du mouvement. La composante tangentielle moyenne est $a_t=\dfrac{\Delta v}{\Delta t}$, où $\Delta v$ est la variation de vitesse le long du segment. La valeur instantanée est obtenue sur des intervalles plus courts et plus courts et est la pente du graphique vitesse-temps à cet instant. Un signe négatif signifie que le corps ralentit. La composante radiale reste $a_c=\dfrac{v^2}{r}$, dirigée vers le centre.

Les deux directions sont perpendiculaires, donc par le théorème de Pythagore $a=\sqrt{a_c^2+a_t^2}$. Pour $v=4\,\mathrm{m/s}$, $r=4\,\mathrm m$ et $a_t=3\,\mathrm{m/s^2}$, l’accélération radiale est $\dfrac{4^2}{4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$ et la norme totale est $\sqrt{16+9}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. Si le corps ralentit avec $a_t=-3\,\mathrm{m/s^2}$, la norme reste $5\,\mathrm{m/s^2}$, mais l’accélération s’incline vers l’arrière par rapport au mouvement. Le signe est important pour dessiner la direction.

Le long d’un cercle fixe, au moment où la vitesse de la caisse est nulle, le composant radial $\dfrac{v^2}{r}$ est nul. Une accélération tangente peut encore exister, comme pour une roue commençant par une vitesse angulaire croissante. À une vitesse non nulle, si l’accélération tangentielle est nulle, il reste une composante centripète de norme positive.
:::

::grafico{curve="4*cos(t),4*sin(t),0,6.2832" vettori="4,0,0.8,0,a_c;4,0,4,2.4,a_t;4,0,0.8,2.4,a" segmenti="0.8,0,0.8,2.4;0.8,2.4,4,2.4" xmin=-5 xmax=5.4 ymin=-5 ymax=5 uguale=1 nomi="x (m),y (m)" titolo="Le résultat est la diagonale du parallélogramme de l’élément"}

:::osservazione{titolo="Accélération angulaire à partir d’images successives"}
**Accélération angulaire** $\alpha$ (alpha) est la variation de la vitesse angulaire divisée par le temps, $\alpha=\dfrac{\Delta\omega}{\Delta t}$, et mesurée en $\mathrm{rad/s^2}$. Comme $v_t=r\omega$, la composante tangentale de l’accélération est $a_t=r\alpha$. Si $\alpha$ est constant, on peut comparer les vitesses angulaires moyennes sur deux intervalles successifs de $0.20\,\mathrm s$. Pour les avances angulaires de $0.30\,\mathrm{rad}$ et $0.70\,\mathrm{rad}$, les deux moyennes sont $\dfrac{0.30}{0.20}\,\mathrm{rad/s}=1.5\,\mathrm{rad/s}$ et $\dfrac{0.70}{0.20}\,\mathrm{rad/s}=3.5\,\mathrm{rad/s}$. Comme la vitesse angulaire change linéairement, chaque moyenne équivaut à la valeur instantanée à mi-parcours de son propre intervalle. Ces points médians sont séparés par $0.20\,\mathrm s$, donc
$$
\alpha=\frac{3.5-1.5}{0.20}\,\mathrm{rad/s^2}=10\,\mathrm{rad/s^2}.
$$
À un rayon de $0.40\,\mathrm m$, l’accélération tangentielle est $r\alpha=(0.40\cdot10)\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$ dans la direction de l’angle croissant. Dans le même temps, le composant radial $\omega^2r$ change, car il dépend du carré de la vitesse angulaire instantanée.
:::

:::esempio{titolo="Trouver la vitesse et la décélération à partir d’un capteur"}
Un point sur le bord d’un disque de rayon $4\,\mathrm m$ passe le point le plus droit du cercle se déplaçant vers le haut. Un capteur reconstitue $\vec a=(-4\,;-3)\,\mathrm{m/s^2}$ avec $x$ à droite et $y$ vers le haut. À ce moment, le centre est à gauche, donc le composant le long de $x$ est le radial et donne $a_c=4\,\mathrm{m/s^2}$. La tangente est verticale et le mouvement est vers le haut, de sorte que la composante le long de $y$ est tangentielle et donne $a_t=-3\,\mathrm{m/s^2}$. Le signe négatif signifie que le point ralentit. Le fait de résoudre $a_c=\dfrac{v^2}{r}$ pour $v$ donne $v=\sqrt{a_cr}=\sqrt{4\cdot4}\,\mathrm{m/s}=4\,\mathrm{m/s}$.

Si la décélération tangentielle reste constante, avec $t$ mesuré à partir de ce passage, la vitesse en unités SI est $v(t)=4-3t$. Le point s’arrête lorsque $4-3t=0$, c’est-à-dire à $t=\dfrac43\,\mathrm s$. La composante centripète diminue selon $a_c(t)=\dfrac{(4-3t)^2}{4}$ et atteint zéro à l’arrêt. L’amplitude de l’accélération $\sqrt{a_c^2+3^2}$ approche donc $3\,\mathrm{m/s^2}$ juste avant l’arrêt du point. Le modèle de décélération couvre l’intervalle dans lequel le point continue de se déplacer dans sa direction d’origine.

::grafico{curve="t,(4-3*t)^2/4,0,1.333333333;t,-3,0,1.333333333" punti="0,4,pieno;1.333333333,0,pieno;1.333333333,-3,pieno" segmenti="1.333333333,0,1.333333333,-3" etichette="1.28,0.57,4/3" xmin=0 xmax=1.58 ymin=-4 ymax=5 nomi="t (s),a (m/s²)" legenda="a_c;a_t" titolo="Pendant la décélération, la composante tangentielle reste constante et la composante centripète tombe à zéro."}
:::
