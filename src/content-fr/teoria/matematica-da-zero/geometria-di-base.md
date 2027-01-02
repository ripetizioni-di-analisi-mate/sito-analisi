---
titolo: "Figures planes, périmètres, aires et théorème de Pythagore"
sommario: "Étudier les points, les droites, les angles, les triangles, les quadrilatères, les cercles et les disques. Justifier et appliquer les formules de périmètre et d’aire, utiliser le théorème de Pythagore et calculer le volume des solides usuels en choisissant les unités adaptées."
---

## Points, droites et angles

:::definizione{#elementi-geometria titolo="Point, droite, demi-droite et segment"}
Le **point** et la **droite** sont les objets de base de la géométrie. Un point indique une position et se désigne par une lettre majuscule, par exemple $A$. Une droite se prolonge à l’infini dans les deux sens. On la désigne par une lettre minuscule, par exemple $r$. Par deux points distincts passe une et une seule droite.

- Un point $O$ partage une droite en deux parties. Chacune de ces parties, avec le point $O$, constitue une demi-droite d’origine $O$. Autrement dit, une demi-droite part d’un point et se prolonge à l’infini dans un seul sens.
- La partie de la droite comprise entre deux points $A$ et $B$ est le segment $AB$. Les points $A$ et $B$ en sont les extrémités. Un segment a une longueur, qui peut être mesurée avec une règle.

Par exemple, le long bord d’une feuille de papier A4 est un segment de $29.7$ cm de long. Les côtés des figures planes sont des segments, et leurs longueurs sont utilisées pour calculer les périmètres et les aires.
:::

:::definizione{#angolo titolo="Angles et mesure en degrés"}
Deux demi-droites de même origine partagent le plan en deux régions, chacune appelée un **angle**. Les deux demi-droites sont les côtés de l’angle et leur origine commune en est le **sommet**. Autrement dit, un angle indique de combien il faut tourner l’une des demi-droites autour du sommet pour la superposer à l’autre.

Les angles sont mesurés en degrés avec un protracteur. Un virage complet du sommet est appelé angle plein et mesure $360^\circ$, donc un degré est un trois cent soixanteième d’un virage. Les angles sont souvent indiqués par des lettres grecques, comme $\alpha$ (alpha), $\beta$ (bêta) et $\gamma$ (gamma). Par exemple, la main de minute d’une horloge fait un tour complet en $60$ minutes, donc en une minute elle tourne à travers $\dfrac{360^\circ}{60} = 6^\circ$.
:::

:::definizione{#tipi-di-angoli titolo="Angles droits, plats, aigus et obtus"}
Les angles sont classés selon leur mesure.

- Un angle **droit** mesure $180^\circ$, ou un demi-tour, et ses côtés forment une droite.
- Un angle **droite** mesure $90^\circ$, un demi angle plat. Un petit carré marque un angle droit dans un diagramme.
- Un angle est aigu s’il mesure moins de $90^\circ$, et obtus s’il mesure plus de $90^\circ$ et moins de $180^\circ$.

Par exemple, un angle de $35^\circ$ est aigu et un angle de $120^\circ$ est obtus. A $3$ heure, les mains d’une horloge forment un angle droit.
:::

:::definizione{#angoli-complementari-supplementari titolo="Angles complémentaires et supplémentaires"}
Deux angles sont **complémentaire** si leurs mesures s’additionnent à un angle droit, ou $90^\circ$. Deux angles sont **supplémentaire** si leurs mesures s’additionnent à un angle plat, ou $180^\circ$. Le complément d’un angle $\alpha$ mesure donc $90^\circ - \alpha$, et ses compléments $180^\circ - \alpha$.

Ces définitions nous permettent de calculer un angle lorsque l’autre est connu. Par exemple, le complément de $30^\circ$ est $90^\circ - 30^\circ = 60^\circ$, et le supplément de $30^\circ$ est $180^\circ - 30^\circ = 150^\circ$.
:::

::::teorema{#angoli-opposti-al-vertice titolo="Angles opposés par le sommet"}
Deux droites de jonction forment quatre angles. Deux de ces derniers sont appelés **angles opposés par le sommet** lorsque les côtés de l’un sont des extensions des côtés de l’autre. Les angles opposés par le sommet sont égaux.

Par exemple, si l’un des quatre angles mesure $50^\circ$, son angle opposé mesure également $50^\circ$. Les deux autres angles mesurent chacun $180^\circ - 50^\circ = 130^\circ$ car chacun forme un angle plat avec l’angle $50^\circ$.

::grafico{assi=0 uguale=1 linee="-3,0 3,0;-1.93,-2.30 1.93,2.30;0.60,0.00 0.60,0.07 0.59,0.13 0.57,0.19 0.54,0.25 0.51,0.31 0.48,0.37 0.43,0.41 0.39,0.46;-0.60,0.00 -0.60,-0.07 -0.59,-0.13 -0.57,-0.19 -0.54,-0.25 -0.51,-0.31 -0.48,-0.37 -0.43,-0.41 -0.39,-0.46;0.55,0.65 0.47,0.71 0.39,0.75 0.31,0.79 0.22,0.82 0.13,0.84 0.04,0.85 -0.05,0.85 -0.14,0.84 -0.23,0.82 -0.32,0.79 -0.40,0.75 -0.48,0.70 -0.55,0.65 -0.62,0.58 -0.68,0.51 -0.73,0.44 -0.77,0.36 -0.81,0.27 -0.83,0.18 -0.85,0.09 -0.85,0.00;-0.55,-0.65 -0.47,-0.71 -0.39,-0.75 -0.31,-0.79 -0.22,-0.82 -0.13,-0.84 -0.04,-0.85 0.05,-0.85 0.14,-0.84 0.23,-0.82 0.32,-0.79 0.40,-0.75 0.48,-0.70 0.55,-0.65 0.62,-0.58 0.68,-0.51 0.73,-0.44 0.77,-0.36 0.81,-0.27 0.83,-0.18 0.85,-0.09 0.85,-0.00" punti="0,0,pieno" etichette="0.85,0.3,α;-0.75,1.05,β;-1.2,-0.6,α′;0.45,-1.3,β′" xmin=-3.2 xmax=3.2 ymin=-2.5 ymax=2.5 titolo="Deux droites de jonction forment deux paires d’angles opposés par le sommet. Pour $\alpha = 50^\circ$, nous avons $\alpha' = 50^\circ$ et $\beta = \beta' = 130^\circ$"}

:::dimostrazione
Dans la figure, les angles $\alpha$ et $\beta$ partagent un côté, et leurs autres côtés forment une droite. Ensemble, ils forment donc un angle plat, donc $\beta = 180^\circ - \alpha$. De même, $\beta$ et $\alpha'$ forment un angle plat, donc $\alpha' = 180^\circ - \beta$. Substituer $\beta = 180^\circ - \alpha$ donne
$$
\alpha' = 180^\circ - (180^\circ - \alpha) = \alpha .
$$
Avec les nombres dans l’exemple, $\beta = 180^\circ - 50^\circ = 130^\circ$, et donc $\alpha' = 180^\circ - 130^\circ = 50^\circ$.
:::
::::

:::definizione{#rette-parallele-perpendicolari titolo="Droites parallèles et perpendiculaires"}
Deux droites dans un plan sont appelées **parallèle** s’ils n’ont pas de points communs, comme les deux rails d’une voie ferrée, ou s’ils coïncident. Deux droites sont appelées **perpendiculaire** si elles se croisent pour former quatre angles droits. Nous écrivons $r \parallel s$ pour deux droites parallèles et $r \perp s$ pour deux droites perpendiculaires.

Des droites parallèles et perpendiculaires aident à décrire les figures. Par exemple, les côtés opposés d’un rectangle sont situés sur des droites parallèles, et les côtés adjacents sont sur des droites perpendiculaires.
:::

:::teorema{#angoli-alterni-interni titolo="Angles alternes-internes"}
Deux droites parallèles $r$ et $s$ croisées par une troisième droite $t$, appelée **transversale**, forment huit angles. Deux angles sont appelés angles intérieurs alternés s’ils se trouvent entre les droites parallèles et sur les côtés opposés de la transversale. Les angles intérieurs alternatifs sont égaux.

Nous acceptons cette propriété sans preuve et l’utilisons pour trouver la somme des angles d’un triangle. Par exemple, si la transverse rencontre $r$ sous un angle de $55^\circ$, l’angle intérieur alternatif qu’elle forme avec $s$ mesure également $55^\circ$.
:::

## Polygones et triangles

:::definizione{#poligono-perimetro titolo="Polygones et périmètre"}
Un **polygone** est une figure plane bornée par des segments consécutifs de ligne qui ne se croisent pas. Le dernier segment se termine là où commence le premier. Les segments sont les côtés du polygone, et leurs extrémités sont les sommets. Un polygone à trois côtés est un triangle, un avec quatre côtés est un quadrilatère, un avec cinq est un pentagone, et un avec six est un hexagone.

Le **périmètre** d’un polygone est la somme de ses longueurs latérales et est indiqué par $2p$. En termes simples, le périmètre est la longueur de la limite de la figure. Il peut être utilisé, par exemple, pour calculer la quantité d’escrime nécessaire pour enfermer une parcelle de terrain. Un triangle avec les côtés $a = 5$ cm, $b = 7$ cm et $c = 9$ cm a un périmètre
$$
2p = 5 + 7 + 9 = 21\ \text{cm} .
$$
La moitié du périmètre est appelée semi-périmètre et est indiquée par $p$. Dans cet exemple, $p = 10.5$ cm.
:::

::::teorema{#somma-angoli-triangolo titolo="Somme des angles intérieurs d’un triangle"}
Dans chaque triangle, les trois angles intérieurs s’additionnent jusqu’à $180^\circ$. Si deux angles sont connus, le troisième est obtenu en soustrayant leur somme de $180^\circ$. Par exemple, dans un triangle avec des angles de $50^\circ$ et $60^\circ$, le troisième angle mesure
$$
180^\circ - (50^\circ + 60^\circ) = 180^\circ - 110^\circ = 70^\circ .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 2,3.5" linee="0.60,0.00 0.60,0.06 0.59,0.13 0.57,0.19 0.55,0.25 0.52,0.30 0.48,0.35 0.44,0.40 0.40,0.45 0.35,0.49 0.30,0.52;5.55,0.40 5.50,0.34 5.47,0.28 5.44,0.21 5.42,0.14 5.40,0.07 5.40,0.00;1.50,3.50 1.50,3.45 1.51,3.40 1.52,3.34 1.54,3.30 1.57,3.25 1.60,3.21 1.63,3.16 1.67,3.13 1.71,3.09 1.75,3.07;1.63,2.85 1.70,2.81 1.77,2.79 1.85,2.77 1.93,2.75 2.01,2.75 2.09,2.75 2.16,2.77 2.24,2.79 2.31,2.82 2.38,2.86 2.45,2.90 2.51,2.95 2.56,3.01;2.38,3.17 2.41,3.22 2.44,3.27 2.47,3.32 2.49,3.38 2.50,3.44 2.50,3.50" segmenti="-1.2,3.5,6.5,3.5" etichette="0.75,0.12,α;5.15,0.12,β;1.1,3.05,α;2.55,3.1,β;1.9,2.4,γ;-0.45,-0.45,A;6.1,-0.45,B;1.9,3.75,C" xmin=-1.5 xmax=7 ymin=-0.8 ymax=4.1 titolo="La droite en tirets passant par $C$ est parallèle à $AB$. Les angles qu’il fabrique avec $CA$ et $CB$ sont des paires d’angles intérieurs alternés avec $\alpha$ et $\beta$, respectivement, donc à $C$ nous avons $\alpha + \gamma + \beta = 180^\circ$"}

:::dimostrazione
Soit $ABC$ un triangle avec des angles $\alpha$ à $A$, $\beta$ à $B$ et $\gamma$ à $C$. Par le sommet $C$, dessinez la droite parallèle au côté $AB$. Le côté $AC$ est une sécante à ces deux droites parallèles. L’angle formé par la nouvelle droite avec $CA$ et l’angle $\alpha$ sont donc alternes-internes. Il est donc égal à $\alpha$. De même, l’angle que la nouvelle droite fait avec $CB$ forme une paire d’angles intérieurs alternés avec $\beta$ et donc $\beta$. À $C$, les trois angles $\alpha$, $\gamma$ et $\beta$ se trouvent à côté et forment ensemble un angle plat. Il s’ensuit que $\alpha + \beta + \gamma = 180^\circ$.
:::
::::

:::definizione{#classificazione-triangoli titolo="Triangles de classement"}
Les triangles sont classés de deux façons.

- Par ses côtés, un triangle est **équilatéral** si les trois côtés sont égaux, **isocèles** si au moins deux côtés sont égaux, et **Échelle** si les trois côtés sont différents.
- Par ses angles, un triangle est **aiguë** si les trois angles sont aigus, **droite** s’il a un angle droit et **Œufs** s’il a un angle obtus.

Par exemple, un triangle avec des angles de $30^\circ$, $60^\circ$ et $90^\circ$ est un triangle rectangle, et un avec des angles de $20^\circ$, $40^\circ$ et $120^\circ$ est obtus. Un triangle a au plus un angle droit ou obtus, car deux angles d’au moins $90^\circ$ s’additionneraient déjà jusqu’à au moins $180^\circ$, laissant $0^\circ$ ou moins pour le troisième angle.
:::

:::definizione{#triangoli-isosceli-rettangoli titolo="Côtés et angles des triangles isocèles et rectangles"}
Dans un triangle isocèle, le côté de longueur différente des deux autres s’appelle la **base**. Les deux côtés de même longueur sont les côtés principaux. Les deux angles adjacents à la base, appelés angles de base, sont égaux. Dans un triangle équilatéral, les trois angles sont également égaux, de sorte que chaque mesure $\dfrac{180^\circ}{3} = 60^\circ$. Par exemple, dans un triangle isocèle dont l’angle en face de la base est $40^\circ$, les deux angles de base s’additionnent à $180^\circ - 40^\circ = 140^\circ$, et chacun mesure $\dfrac{140^\circ}{2} = 70^\circ$.

Dans un triangle rectangle, les deux côtés qui forment l’angle droit sont appelés **cathètes**, et le côté opposé à l’angle droit est appelé **hypoténuse**. Les deux angles aigus s’additionnent à $180^\circ - 90^\circ = 90^\circ$, donc ils sont complémentaires. Par exemple, si un angle aigu mesure $30^\circ$, l’autre mesure $90^\circ - 30^\circ = 60^\circ$.
:::

:::definizione{#altezza-triangolo titolo="Hauteur d’un triangle"}
Le **altitude** d’un triangle à un côté donné est le segment du sommet opposé à la droite contenant ce côté, le rencontrant sous un angle droit. En termes simples, si le triangle repose de ce côté comme sa base, la hauteur mesure la hauteur du triangle. Chaque triangle a trois hauteurs, une par côté.

Dans un triangle rectangle, chacun des côtés de l’angle droit est une hauteur relative à l’autre côté. Dans un triangle isocèle, la hauteur jusqu’à la base rejoint le point médian de la base et divise le triangle en deux triangles rectangles congruents. La hauteur est utilisée pour calculer l’aire du triangle.
:::

## Quadrilatères

:::definizione{#quadrilateri titolo="Quadrilatères"}
Un **quadrilatère** est un polygone à quatre côtés. Un segment reliant deux sommets non consécutifs est appelé une **diagonale**, et chaque quadrilatère a deux diagonales. Les quadrilatères suivants sont communs.

- Un trapèze a deux côtés parallèles, appelés la base plus longue et la base plus courte.
- Un parallélogramme a des côtés parallèles opposés, et ses côtés opposés sont également égaux en longueur.
- Un rectangle est un parallélogramme à quatre angles droits.
- Un losange est un parallélogramme avec quatre côtés égaux. Ses diagonales sont perpendiculaires et se biscendent.
- Un carré a quatre côtés égaux et quatre angles droits, donc il est à la fois un rectangle et un losange.

La distance entre les deux bases d’un trapèze, ou entre les côtés opposés d’un parallélogramme, est appelée sa hauteur.

::grafico{assi=0 uguale=1 poligoni="0,3.2 2,3.2 2,5.2 0,5.2;3,3.2 6.5,3.2 6.5,5.2 3,5.2;7.5,3.2 10.5,3.2 11.3,5.2 8.3,5.2;2,1 3.3,2 4.6,1 3.3,0;5.5,0 9.5,0 8.8,2 6.3,2" linee="0.25,3.2 0.25,3.45 0,3.45;3.25,3.2 3.25,3.45 3,3.45" segmenti="2,1,4.6,1;3.3,0,3.3,2" etichette="0.05,2.6,carré;3.6,2.6,rectangle;7.7,2.6,parallélogramme;2.75,-0.6,losange;6.6,-0.6,trapèze" xmin=-0.4 xmax=11.8 ymin=-1.1 ymax=5.6 titolo="Quadrilatères usuels. Dans le losange, les droites pointillées sont ses diagonales perpendiculaires"}

:::

:::osservazione{#somma-angoli-quadrilatero titolo="Somme des angles d’un quadrilatère"}
Une diagonale divise un quadrilatère en deux triangles. Ensemble, les angles des deux triangles forment les angles du quadrilatère. Les angles de chaque triangle s’additionnent à $180^\circ$, de sorte que la somme des angles intérieurs d’un quadrilatère est $2 \cdot 180^\circ = 360^\circ$. Par exemple, si trois angles d’une mesure quadrilatérale $80^\circ$, $95^\circ$ et $110^\circ$, leur somme est $285^\circ$, et le quatrième angle mesure $360^\circ - 285^\circ = 75^\circ$.
:::

## Périmètres et aires

:::definizione{#area titolo="Aire d’une figure"}
L’**aire** d’une figure plane mesure la partie du plan que la figure occupe et est indiquée par $A$. Il est mesuré par le nombre de carrés unitaires nécessaires pour couvrir la figure. Un carré avec une longueur du côté $1$ cm a une aire d’un centimètre carré, écrite comme $1\ \text{cm}^2$, et un carré avec une longueur du côté $1$ m a une aire $1\ \text{m}^2$.

En termes simples, le périmètre mesure la limite d’une figure et l’aire mesure l’espace clos par cette limite. Par exemple, pour déterminer le nombre de tuiles nécessaires pour couvrir un plancher, calculez son aire. Pour déterminer la quantité de base nécessaire, calculez son périmètre.
:::

:::teorema{#area-rettangolo titolo="Périmètre et aire du rectangle et du carré"}
Un rectangle avec base $b$ et hauteur $h$ a périmètre et surface
$$
2p = 2 \cdot (b + h) , \qquad A = b \cdot h .
$$
Un carré de côté $l$ est un rectangle dont la base et la hauteur sont toutes deux égales à $l$, de sorte que
$$
2p = 4 \cdot l , \qquad A = l \cdot l = l^2 .
$$
La formule de aire suit en comptant les carrés. Un rectangle avec base $4$ cm et hauteur $3$ cm peut être divisé en rangées $3$, chacune contenant des carrés $4$ avec une longueur du côté $1$ cm. Il contient donc des carrés $3 \cdot 4 = 12$ et son aire est $12\ \text{cm}^2$. Son périmètre est de $2 \cdot (4 + 3) = 14$ cm car il a deux côtés de $4$ cm et deux de $3$ cm. Un carré avec une longueur du côté $5$ cm a périmètre $4 \cdot 5 = 20$ cm et surface $5^2 = 25\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" segmenti="1,0,1,3;2,0,2,3;3,0,3,3;0,1,4,1;0,2,4,2" etichette="1.55,-0.5,4 cm;4.15,1.4,3 cm" xmin=-0.5 xmax=5.4 ymin=-0.9 ymax=3.4 titolo="Un rectangle avec base $4$ cm et hauteur $3$ cm contient des rangées de carrés $3$ de $4$ avec longueur du côté $1$ cm, donc sa surface est $3 \cdot 4 = 12\ \text{cm}^2$"}

:::

::::teorema{#area-parallelogramma-triangolo titolo="Aire du parallélogramme et du triangle"}
Un parallélogramme avec base $b$ et hauteur $h$ a une surface $A = b \cdot h$. Un triangle avec base $b$ et altitude correspondante $h$ a une surface
$$
A = \frac{b \cdot h}{2} .
$$
Par exemple, un parallélogramme avec base $6$ cm et hauteur $4$ cm a une surface $6 \cdot 4 = 24\ \text{cm}^2$, et un triangle avec la même base et hauteur a une surface $\dfrac{24}{2} = 12\ \text{cm}^2$. La formule de surface du parallélogramme utilise la hauteur. Le côté incliné n’est nécessaire que pour son périmètre.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 6.5,3 1.5,3;8.5,0 13.5,0 10,3" segmenti="1.5,0,1.5,3;5,0,6.5,0;6.5,0,6.5,3;13.5,0,15,3;15,3,10,3;10,0,10,3" linee="1.5,0.25 1.75,0.25 1.75,0;10,0.25 10.25,0.25 10.25,0" etichette="2.4,-0.5,b;0.95,1.4,h;10.15,1.4,h;10.9,-0.5,b" xmin=-0.6 xmax=15.6 ymin=-0.9 ymax=3.6 titolo="À gauche, couper le long de la hauteur $h$ sépare un triangle du parallélogramme. Le déplacer vers la droite (en pointillés) produit un rectangle avec la base $b$ et la hauteur $h$. A droite, le triangle et une copie tournante (en pointillése) forment un parallélogramme avec la base $b$ et la hauteur $h$"}

:::dimostrazione
Couper le parallélogramme le long de la hauteur d’un point d’extrémité de son côté supérieur pour obtenir un triangle rectangle et un trapèze. Déplacez le triangle à l’autre extrémité, contre le côté opposé. Le chiffre qui en résulte est un rectangle avec la même base $b$ et la même hauteur $h$. La coupe et le déplacement de la pièce ne modifient pas la quantité de surface couverte, de sorte que le parallélogramme a la même surface que le rectangle, à savoir $b \cdot h$.

Pour le triangle, prenez une copie, faites pivoter le triangle en un demi-tour et placez-le contre le triangle original le long d’un des côtés autres que la base. Cela donne un parallélogramme avec la base $b$ et la hauteur $h$, composé de deux triangles congruents. Le triangle original est donc la moitié du parallélogramme, donc sa surface est $\dfrac{b \cdot h}{2}$.
:::
::::

:::teorema{#area-rombo-trapezio titolo="Aire du losange et du trapèze"}
Un losange avec diagonales $D$ et $d$ et un trapèze avec base plus longue $B$, base plus courte $b$ et hauteur $h$ ont des aires
$$
A_{\text{L’homme est un homme.}} = \frac{D \cdot d}{2} , \qquad A_{\text{trapèze}} = \frac{(B + b) \cdot h}{2} .
$$
Ces formules proviennent également de l’aire d’un rectangle. Un losange occupe la moitié du rectangle dont les longueurs latérales sont les longueurs de ses diagonales, parce que les diagonales divisent le rectangle en quatre petits rectangles, chacun coupé en deux par un côté du losange. Un trapèze et une copie ont fait pivoter à travers un demi-tour un parallélogramme avec la base $B + b$ et la hauteur $h$, de sorte que l’aire du trapèze est la moitié de $(B + b) \cdot h$.

Par exemple, un losange avec des diagonales de $8$ cm et $6$ cm a une surface $\dfrac{8 \cdot 6}{2} = 24\ \text{cm}^2$. Un trapèze avec des bases de $10$ cm et $6$ cm et une hauteur de $4$ cm a une surface $\dfrac{(10 + 6) \cdot 4}{2} = \dfrac{64}{2} = 32\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="0,1.5 2,3 4,1.5 2,0;5.5,0 9.5,0 8.5,3 6.5,3" linee="0,0 4,0 4,3 0,3 0,0" segmenti="0,1.5,4,1.5;2,0,2,3;9.5,0,11.5,0;11.5,0,12.5,3;12.5,3,8.5,3;6.5,0,6.5,3" etichette="2.9,1.7,D;2.15,2.4,d;7.3,-0.5,B;7.3,3.25,b;6.65,1.4,h;10.2,-0.5,b;10.2,3.25,B" xmin=-0.5 xmax=13 ymin=-0.9 ymax=3.7 titolo="À gauche, le losange occupe la moitié du rectangle avec les côtés $D$ et $d$. Sur la droite, le trapèze et une copie tournante (en pointillése) forment un parallélogramme avec la base $B + b$ et la hauteur $h$"}

:::

:::attenzione
Deux figures avec le même périmètre peuvent avoir des aires différentes. Un rectangle avec des côtés de $8$ cm et $2$ cm et un carré avec des côtés de longueur $5$ cm ont tous deux un périmètre de $20$ cm. Le rectangle a cependant la surface $8 \cdot 2 = 16\ \text{cm}^2$, alors que le carré a la surface $5 \cdot 5 = 25\ \text{cm}^2$. Ainsi, le périmètre ne détermine pas à lui seul l’aire d’une figure.
:::

## Théorème de Pythagore

:::richiamo{titolo="Racine carrée"}
Pour un nombre $a \geq 0$, la racine carrée $\sqrt{a}$ est le nombre non négatif dont le carré est $a$.
:::

::::teorema{#teorema-di-pitagora titolo="Théorème de Pythagore"}
Dans un triangle rectangle dont les côtés de l’angle droit mesurent $a$ et $b$ et l’hypoténuse $c$,
$$
a^2 + b^2 = c^2 .
$$
L’aire du carré construit sur l’hypoténuse est donc égale à la somme des aires des carrés construits sur les deux côtés de l’angle droit. Si on connaît les deux côtés de l’angle droit, on obtient la longueur de l’hypoténuse en prenant une racine carrée.
$$
c = \sqrt{a^2 + b^2} .
$$
Par exemple, pour des côtés de l’angle droit de $a = 3$ cm et $b = 4$ cm, on a $c^2 = 9 + 16 = 25$, donc $c = \sqrt{25} = 5$ cm.

::grafico{assi=0 uguale=1 poligoni="3,0 7,3 4,7 0,4;9,0 12,0 12,3 9,3;12,3 16,3 16,7 12,7" linee="0,0 7,0 7,7 0,7 0,0;3,0 7,3 4,7 0,4 3,0;9,0 16,0 16,7 9,7 9,0;12,0 12,7;9,3 16,3;12,0 16,3;9,7 12,3" etichette="1.3,-0.6,a;4.9,-0.6,b;7.25,1.3,a;7.25,4.9,b;1.25,1.45,c;2.85,3.6,c²;10.3,1.35,a²;13.7,4.85,b²;10.3,-0.6,a;13.9,-0.6,b" xmin=-0.6 xmax=16.8 ymin=-1.1 ymax=7.6 titolo="Deux carrés avec une longueur du côté $a + b$. À gauche, quatre triangles à droite laissent un carré de la surface $c^2$ à découvert. À droite, les mêmes triangles laissent à découvert deux carrés d’aires respectives $a^2$ et $b^2$. Pour $a = 3$ et $b = 4$, nous avons $9 + 16 = 25 = 5^2$"}

:::dimostrazione
Construire deux carrés congruents, chacun avec une longueur du côté $a + b$, et arrangez quatre copies du triangle rectangle dans chacun comme indiqué dans la figure.

- Dans le premier carré, les quatre triangles occupent les coins et laissent un carré avec la longueur du côté $c$ découvert au centre. La région découverte a donc l’aire $c^2$.
- Dans le deuxième carré, les quatre triangles sont placés en paires pour former deux rectangles avec les côtés $a$ et $b$. La région découverte est constituée d’un carré de côté $a$ et d’un carré de côté $b$, de sorte que son aire est de $a^2 + b^2$.

Les deux grands carrés ont la même surface, et les quatre triangles couvrent la même quantité de surface dans chacun. Les régions découvertes ont donc également des aires égales, donc $c^2 = a^2 + b^2$. Pour $a = 3$ et $b = 4$, les grands carrés ont une longueur du côté $7$ et une surface $49$. L’aire des quatre triangles est $4 \cdot \dfrac{3 \cdot 4}{2} = 24$, donc l’aire découverte est $49 - 24 = 25$, ce qui équivaut à la fois $5^2$ et $9 + 16$.
:::
::::

:::esempio{titolo="Déterminer la longueur d’un côté de l’angle droit"}
L’équation $a^2 + b^2 = c^2$ donne la longueur d’un côté de l’angle droit lorsqu’on connaît l’hypoténuse et l’autre côté. La soustraction de $b^2$ des deux côtés donne $a^2 = c^2 - b^2$, donc
$$
a = \sqrt{c^2 - b^2} .
$$
Par exemple, si l’hypoténuse mesure $c = 13$ cm et un côté de l’angle droit $b = 12$ cm, l’autre côté mesure
$$
a = \sqrt{13^2 - 12^2} = \sqrt{169 - 144} = \sqrt{25} = 5\ \text{cm} .
$$
:::

:::attenzione
En général, $\sqrt{a^2 + b^2}$ est différent de $a + b$. La longueur de l’hypoténuse diffère donc de la somme des longueurs des deux autres côtés. Si les côtés de l’angle droit mesurent $6$ cm et $8$ cm, la somme de leurs longueurs est $14$ cm et l’hypoténuse mesure $\sqrt{36 + 64} = \sqrt{100} = 10$ cm.
:::

:::definizione{#terne-pitagoriche titolo="Triplets pythagoriciens"}
Un **Pythagore triple** est un groupe de trois nombres naturels $a$, $b$ et $c$ tels que $a^2 + b^2 = c^2$. En termes simples, ce sont les longueurs latérales d’un triangle rectangle dont les trois côtés ont tous des longueurs entières. Les triples les plus courants sont
$$
(3, 4, 5) , \qquad (5, 12, 13) , \qquad (8, 15, 17) .
$$
Par exemple, $(5, 12, 13)$ est un triple pythagore parce que $5^2 + 12^2 = 25 + 144 = 169$ et $13^2 = 169$. Multiplier les trois nombres dans un triple par le même nombre naturel non nul donne un autre triple, parce que les trois carrés sont multipliés par le même nombre. Par exemple, en multipliant par $2$ le triple $(3, 4, 5)$ en $(6, 8, 10)$, et en effet $36 + 64 = 100$. Ces triplets permettent de reconnaître la longueur de l’hypoténuse ou d’un côté de l’angle droit sans calculer de racine carrée.
:::

:::osservazione{#diagonale-altezza titolo="Diagonale d’un rectangle et altitude d’un triangle isocèle"}
Le théorème de Pythagore s’applique chaque fois qu’une figure contient un triangle rectangle.

- Une diagonale partage un rectangle de base $b$ et de hauteur $h$ en deux triangles rectangles dont les côtés de l’angle droit mesurent $b$ et $h$. La diagonale a donc une longueur $d = \sqrt{b^2 + h^2}$. Un rectangle avec des côtés de $12$ cm et $5$ cm a une diagonale de $\sqrt{144 + 25} = \sqrt{169} = 13$ cm.
- La hauteur jusqu’à la base divise un triangle isocèle en deux triangles rectangles. Dans chacun des triangles, l’hypoténuse est l’un des côtés de même longueur. Les deux autres côtés sont la hauteur et la moitié de la base. Un triangle isocèle avec une base de $10$ cm et des côtés égaux de $13$ cm a donc une hauteur de $\sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$ cm et une surface de $\dfrac{10 \cdot 12}{2} = 60\ \text{cm}^2$.
:::

## Cercles et disques

:::definizione{#circonferenza-cerchio titolo="Cercles et disques"}
Soit $O$ un point dans le plan et $r$ une longueur. Le **cercle** avec centre $O$ et rayon $r$ est la courbe composée de tous les points du plan à la distance $r$ de $O$. Le **disque** est la région délimitée par le cercle, y compris sa limite. En termes simples, le cercle est la limite et le disque est la figure remplie. Par exemple, le bord d’une pièce est un cercle, et sa face est un disque.

Un segment qui relie deux points sur un cercle et traverse son centre est appelé un diamètre. Sa longueur est deux fois plus grand que le rayon $d = 2r$, de sorte qu’un cercle avec un rayon $3$ cm a un diamètre $6$ cm.
:::

:::definizione{#pi-greco titolo="Le nombre π et la circonférence d’un cercle"}
Si nous mesurons la longueur d’un cercle, par exemple avec un morceau de corde, et si nous diviseons par son diamètre, nous obtenons toujours le même nombre, quel que soit le cercle. Ce nombre est indiqué par la lettre grecque $\pi$ (pi) et est environ $3.14$. Son expansion décimale continue pour toujours sans répéter périodiquement, donc $\pi$ est un nombre irrationnel, comme $\sqrt{2}$ dans le chapitre sur les puissances et les racines.

La circonférence $C$ d’un cercle est donc $\pi$ fois son diamètre :
$$
C = \pi \cdot d = 2\pi r .
$$
Par exemple, un cercle avec un rayon de $5$ cm a une circonférence de $2 \cdot \pi \cdot 5 = 10\pi$ cm, ou environ $10 \cdot 3.14 = 31.4$ cm. Une roue de vélo de diamètre $70$ cm voyage à un tour environ $3.14 \cdot 70 = 219.8$ cm.
:::

::::teorema{#area-cerchio titolo="Aire d’un disque"}
Un disque avec rayon $r$ a une surface
$$
A = \pi \cdot r^2 .
$$
Par exemple, un disque avec un rayon $10$ cm a une surface $\pi \cdot 10^2 = 100\pi\ \text{cm}^2$, ou environ $314\ \text{cm}^2$. Un disque de diamètre $6$ cm a un rayon $3$ cm, donc sa surface est $9\pi\ \text{cm}^2$, ou environ $28.26\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="-3.60,0.95 -1.60,0.95 -1.61,1.15 -1.64,1.34 -1.69,1.53 -1.75,1.72 -1.84,1.89 -1.94,2.06 -2.05,2.22 -2.19,2.36;-3.60,0.95 -3.60,2.95 -3.80,2.94 -3.99,2.91 -4.18,2.86 -4.37,2.80 -4.54,2.71 -4.71,2.61 -4.87,2.50 -5.01,2.36;-3.60,0.95 -5.60,0.95 -5.59,0.75 -5.56,0.56 -5.51,0.37 -5.45,0.18 -5.36,0.01 -5.26,-0.16 -5.15,-0.32 -5.01,-0.46;-3.60,0.95 -3.60,-1.05 -3.40,-1.04 -3.21,-1.01 -3.02,-0.96 -2.83,-0.90 -2.66,-0.81 -2.49,-0.71 -2.33,-0.60 -2.19,-0.46;1.20,1.85 0.43,0.00 0.62,-0.07 0.81,-0.11 1.00,-0.14 1.20,-0.15 1.40,-0.14 1.59,-0.11 1.78,-0.07 1.97,0.00;2.73,1.85 1.97,0.00 2.15,-0.07 2.34,-0.11 2.53,-0.14 2.73,-0.15 2.93,-0.14 3.12,-0.11 3.31,-0.07 3.50,0.00;4.26,1.85 3.50,0.00 3.68,-0.07 3.87,-0.11 4.07,-0.14 4.26,-0.15 4.46,-0.14 4.65,-0.11 4.84,-0.07 5.03,0.00;5.79,1.85 5.03,0.00 5.21,-0.07 5.40,-0.11 5.60,-0.14 5.79,-0.15 5.99,-0.14 6.18,-0.11 6.37,-0.07 6.56,0.00" linee="-1.60,0.95 -1.61,1.12 -1.63,1.30 -1.67,1.47 -1.72,1.63 -1.79,1.80 -1.87,1.95 -1.96,2.10 -2.07,2.24 -2.19,2.36 -2.31,2.48 -2.45,2.59 -2.60,2.68 -2.75,2.76 -2.92,2.83 -3.08,2.88 -3.25,2.92 -3.43,2.94 -3.60,2.95 -3.77,2.94 -3.95,2.92 -4.12,2.88 -4.28,2.83 -4.45,2.76 -4.60,2.68 -4.75,2.59 -4.89,2.48 -5.01,2.36 -5.13,2.24 -5.24,2.10 -5.33,1.95 -5.41,1.80 -5.48,1.63 -5.53,1.47 -5.57,1.30 -5.59,1.12 -5.60,0.95 -5.59,0.78 -5.57,0.60 -5.53,0.43 -5.48,0.27 -5.41,0.10 -5.33,-0.05 -5.24,-0.20 -5.13,-0.34 -5.01,-0.46 -4.89,-0.58 -4.75,-0.69 -4.60,-0.78 -4.45,-0.86 -4.28,-0.93 -4.12,-0.98 -3.95,-1.02 -3.77,-1.04 -3.60,-1.05 -3.43,-1.04 -3.25,-1.02 -3.08,-0.98 -2.92,-0.93 -2.75,-0.86 -2.60,-0.78 -2.45,-0.69 -2.31,-0.58 -2.19,-0.46 -2.07,-0.34 -1.96,-0.20 -1.87,-0.05 -1.79,0.10 -1.72,0.27 -1.67,0.43 -1.63,0.60 -1.61,0.78 -1.60,0.95;-3.60,0.95 -1.60,0.95;-3.60,0.95 -2.19,2.36;-3.60,0.95 -3.60,2.95;-3.60,0.95 -5.01,2.36;-3.60,0.95 -5.60,0.95;-3.60,0.95 -5.01,-0.46;-3.60,0.95 -3.60,-1.05;-3.60,0.95 -2.19,-0.46;1.20,1.85 0.43,0.00 0.62,-0.07 0.81,-0.11 1.00,-0.14 1.20,-0.15 1.40,-0.14 1.59,-0.11 1.78,-0.07 1.97,0.00 1.20,1.85;1.97,0 2.73,1.85 2.55,1.91 2.36,1.96 2.16,1.99 1.97,2.00 1.77,1.99 1.58,1.96 1.38,1.91 1.20,1.85 1.97,0;2.73,1.85 1.97,0.00 2.15,-0.07 2.34,-0.11 2.53,-0.14 2.73,-0.15 2.93,-0.14 3.12,-0.11 3.31,-0.07 3.50,0.00 2.73,1.85;3.50,0 4.26,1.85 4.08,1.91 3.89,1.96 3.69,1.99 3.50,2.00 3.30,1.99 3.11,1.96 2.92,1.91 2.73,1.85 3.50,0;4.26,1.85 3.50,0.00 3.68,-0.07 3.87,-0.11 4.07,-0.14 4.26,-0.15 4.46,-0.14 4.65,-0.11 4.84,-0.07 5.03,0.00 4.26,1.85;5.03,0 5.79,1.85 5.61,1.91 5.42,1.96 5.22,1.99 5.03,2.00 4.83,1.99 4.64,1.96 4.45,1.91 4.26,1.85 5.03,0;5.79,1.85 5.03,0.00 5.21,-0.07 5.40,-0.11 5.60,-0.14 5.79,-0.15 5.99,-0.14 6.18,-0.11 6.37,-0.07 6.56,0.00 5.79,1.85;6.56,0 7.32,1.85 7.14,1.91 6.95,1.96 6.75,1.99 6.56,2.00 6.36,1.99 6.17,1.96 5.98,1.91 5.79,1.85 6.56,0" punti="-3.6,0.95,pieno,O" etichette="-2.75,0.55,r;3.35,-0.75,π · r;-0.2,0.85,r" xmin=-6 xmax=7.8 ymin=-1.4 ymax=3.4 titolo="Les secteurs $8$ du disque, disposés avec leurs extrémités alternant vers le haut et vers le bas, forment une forme ressemblant à un parallélogramme. Sa hauteur est d’environ $r$ et sa base est d’environ la moitié de la circonférence, ou $\pi r$"}

:::dimostrazione
Diviser le disque en secteurs $8$ égaux et arrangez-les côte à côte avec les bouts alternant haut et bas. Le chiffre obtenu ressemble à un parallélogramme. Sa hauteur est environ le rayon $r$ car chaque secteur mesure $r$ de l’extrémité à l’arc. La moitié des arcs forment sa base, de sorte que la base mesure environ la moitié de la circonférence, ou $\dfrac{2\pi r}{2} = \pi r$. Comme les secteurs se rétrécissent, la figure ressemble plus étroitement à un rectangle avec la base $\pi r$ et la hauteur $r$, de sorte que l’aire du disque est $\pi r \cdot r = \pi r^2$.
:::
::::

## Unités de mesure

:::definizione{#unita-lunghezza titolo="Unités de longueur"}
L’unité de longueur est le **compteur**, indiqué par m. Ses multiples et subdivisions les plus courantes sont le kilomètre (km), le décimètre (dm), le centimètre (cm) et le millimètre (mm) :
$$
1\ \text{km} = 1000\ \text{m} , \qquad 1\ \text{m} = 10\ \text{dm} = 100\ \text{cm} = 1000\ \text{mm} .
$$
Dans la séquence km, hm (hectomètre), barrage (décamètre), m, dm, cm, mm, chaque unité est $10$ fois plus grande que la suivante. Pour convertir en une unité plus petite, multipliez par $10$ à chaque étape. Pour convertir en une unité plus grande, diviser par $10$ à chaque étape. Par exemple, $3.5\ \text{m} = 350\ \text{cm}$, parce qu’il y a deux étapes de mètres à centimètres et $3.5 \cdot 100 = 350$. De même, $2400\ \text{m} = 2.4\ \text{km}$, parce qu’il y a trois marches de mètres à kilomètres et $\dfrac{2400}{1000} = 2.4$. Lors du calcul d’un périmètre ou d’une aire, exprimer toutes les longueurs dans la même unité.
:::

:::teorema{#unita-area titolo="Unités d’aire"}
La surface est mesurée en unités carrées, comme $\text{m}^2$, $\text{dm}^2$ et $\text{cm}^2$. Dans la séquence des unités de surface, chaque unité est $100$ fois plus grande que la suivante, donc multipliez ou divisez par $100$ à chaque étape.

Pour voir pourquoi, considérez un carré avec la longueur du côté $1$ dm. Son côté mesure $10$ cm, de sorte que le carré contient des rangées de $10$ de carrés $10$ avec une longueur du côté $1$ cm, ou de petits carrés $10 \cdot 10 = 100$. Il s’ensuit que
$$
1\ \text{dm}^2 = 100\ \text{cm}^2 , \qquad 1\ \text{m}^2 = 100 \cdot 100\ \text{cm}^2 = 10\,000\ \text{cm}^2 .
$$
Par exemple, $2.5\ \text{m}^2 = 2.5 \cdot 10\,000\ \text{cm}^2 = 25\,000\ \text{cm}^2$ et $600\ \text{cm}^2 = \dfrac{600}{100}\ \text{dm}^2 = 6\ \text{dm}^2$. La aire est également mesurée en hectares (ha). Un hectare est l’aire d’un carré de longueur du côté $100$ m, ou $100 \cdot 100 = 10\,000\ \text{m}^2$.
:::

:::attenzione
Un mètre carré diffère de $100$ centimètres carrés. Un carré avec une longueur du côté $1$ m a une longueur du côté $100$ cm, donc son aire est $100 \cdot 100 = 10\,000\ \text{cm}^2$. Le facteur de $100$ s’applique aux longueurs mesurées en mètres et centimètres. Pour les aires, le facteur devient $100 \cdot 100$.
:::

## Solides et volumes

:::definizione{#volume-parallelepipedo titolo="Volume du cube et du pavé droit"}
Le **volume** d’un solide mesure l’espace qu’il occupe. Il est mesuré par le nombre de cubes unitaires qui le remplissent. Un cube avec une longueur de bord $1$ cm a un volume d’un centimètre cube, écrit comme $1\ \text{cm}^3$.

Un **prisme** rectangulaire est un solide avec six faces rectangulaires, comme une boîte à chaussures. Les longueurs des trois bords qui se rencontrent à un sommet sont ses dimensions $a$, $b$ et $c$. Un cube est un prisme rectangulaire avec chaque bord de la longueur $l$. Leurs volumes sont
$$
V_{\text{prisme rectangulaire}} = a \cdot b \cdot c , \qquad V_{\text{cube}} = l \cdot l \cdot l = l^3 .
$$
La formule suit en comptant les cubes. Un prisme rectangulaire aux dimensions $4$ cm, $3$ cm et $2$ cm a des cubes $4 \cdot 3 = 12$ sur sa base et contient des couches identiques $2$, donc son volume est $12 \cdot 2 = 24\ \text{cm}^3$. Un cube avec la longueur de bord $5$ cm a un volume $5 \cdot 5 \cdot 5 = 125\ \text{cm}^3$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.35,1.05 5.35,3.05 1.35,3.05 0,2" linee="0,0 4,0 4,2 0,2 0,0;0,2 1.35,3.05 5.35,3.05 4,2;4,0 5.35,1.05 5.35,3.05" segmenti="1,0,1,2;2,0,2,2;3,0,3,2;0,1,4,1;1,2,2.35,3.05;2,2,3.35,3.05;3,2,4.35,3.05;0.45,2.35,4.45,2.35;0.90,2.70,4.90,2.70;4.45,0.35,4.45,2.35;4.90,0.70,4.90,2.70;4,1,5.35,2.05" etichette="1.55,-0.5,4 cm;5.05,0.25,3 cm;-1.05,0.9,2 cm" xmin=-1.3 xmax=6.2 ymin=-0.9 ymax=3.4 titolo="Un prisme rectangulaire aux dimensions $4$ cm, $3$ cm et $2$ cm se compose de couches $2$ de cubes $4 \cdot 3 = 12$ avec une longueur de bord $1$ cm, donc son volume est $24\ \text{cm}^3$"}

:::

:::teorema{#volume-cilindro titolo="Volume d’un cylindre"}
Un **cylindre** est un solide avec deux bases circulaires parallèles, comme une boîte. Si le rayon de sa base est $r$ et sa hauteur est $h$, son volume est la surface de base multipliée par la hauteur :
$$
V = \pi \cdot r^2 \cdot h .
$$
C’est la même formule que pour un prisme rectangulaire, où $a \cdot b$ est la surface de base et $c$ la hauteur, car dans les deux solides chaque section transversale parallèle à la base est en accord avec elle. Par exemple, un cylindre avec un rayon $3$ cm et une hauteur $10$ cm a un volume $\pi \cdot 3^2 \cdot 10 = 90\pi\ \text{cm}^3$, ou environ $282.6\ \text{cm}^3$.
:::

:::osservazione{#volumi-e-litri titolo="Unités de volume et litres"}
Dans la séquence des unités de volume, chaque unité est $1000$ fois plus grande que la suivante parce qu’un cube avec la longueur de bord $1$ dm contient $10 \cdot 10 \cdot 10 = 1000$ cubes avec la longueur de bord $1$ cm. Ainsi, $1\ \text{dm}^3 = 1000\ \text{cm}^3$ et $1\ \text{m}^3 = 1000\ \text{dm}^3$. La capacité d’un conteneur est mesurée en litres, et un litre est le volume d’un décimètre cube :
$$
1\ \text{Litre} = 1\ \text{dm}^3 = 1000\ \text{cm}^3 , \qquad 1\ \text{m}^3 = 1000\ \text{litres} .
$$
Par exemple, un réservoir en forme de prisme rectangulaire aux dimensions $2$ m, $1$ m et $0.5$ m a un volume $2 \cdot 1 \cdot 0.5 = 1\ \text{m}^3$ et détient donc $1000$ litres d’eau.
:::
