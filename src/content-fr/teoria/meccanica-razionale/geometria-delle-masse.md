---
titolo: "Géométrie des masses, centres de masse et tenseur d’inertie"
sommario: "Déterminer le centre de masse d’un système matériel et construire son tenseur d’inertie. Appliquer le théorème de Huygens-Steiner, rechercher les axes principaux et calculer les moments d’inertie des solides homogènes usuels."
---

## Systèmes matériels et masse volumique

:::definizione{#sistema-materiale titolo="Système matériel et masse volumique"}
Un **système matériel** est un ensemble de points dotés d’une masse. On distingue deux modèles.

Un **système discret** se compose de $N$ points $P_1, \dots, P_N$ de masses $m_1, \dots, m_N$. La masse totale vaut
$$
M = \sum_{i=1}^{N} m_i .
$$
Un **système continu** occupe une région $\mathcal{C}$ d’espace, d’une surface ou d’une courbe, et sa masse est répartie avec une **masse volumique** : la masse volumique linéaire $\lambda$ pour une tige ou un fil, la masse volumique de surface $\sigma$ pour une plaque, la masse volumique de volume $\rho$ pour un corps tridimensionnel. L’élément de masse est alors écrit $dm = \lambda\,ds$, $dm = \sigma\,dA$ ou $dm = \rho\,dV$, et la masse totale est
$$
M = \int_{\mathcal{C}} dm .
$$
Le système est **homogène** lorsque la masse volumique est constante et, dans ce cas, la masse volumique est obtenue à partir de la masse et de la mesure de la région occupée : pour une plaque de l’aire $A$, on a $\sigma = \dfrac{M}{A}$.

Chaque somme écrite pour les systèmes discrets se transforme en l’intégrale correspondante en remplaçant $m_i$ par $dm$ et le symbole de somme par le symbole intégral, donc dans ce qui suit chaque quantité est définie dans les deux formes.
:::

## Centre de masse

:::definizione{#centro-di-massa titolo="Centre de masse"}
Le **centre de masse**, également appelé le **centre de gravité**, est le point $G$ défini par
$$
G - O = \frac{1}{M} \sum_{i=1}^{N} m_i\,(P_i - O)
\qquad \text{ou} \qquad
G - O = \frac{1}{M} \int_{\mathcal{C}} (P - O)\,dm ,
$$
où $O$ est un point choisi comme origine. La position de $G$ ne dépend pas de $O$ : si un autre point $O'$ est choisi, à partir de la relation $P_i - O' = (P_i - O) + (O - O')$, il s’ensuit que
$$
\frac{1}{M} \sum_i m_i\,(P_i - O') = (G - O) + (O - O') = G - O' ,
$$
d’où la définition localise le même point $G$. Dans le référentiel $(O; x, y, z)$, les coordonnées de $G$ sont
$$
x_G = \frac{1}{M} \sum_i m_i\,x_i ,
\qquad
y_G = \frac{1}{M} \sum_i m_i\,y_i ,
\qquad
z_G = \frac{1}{M} \sum_i m_i\,z_i .
$$
Le centre de masse est le point où la masse est censée être concentrée lorsque le mouvement translationnel du système est étudié, car la première équation fondamentale de dynamique relie le résultat des forces externes à son accélération. Trois points de masse $m$, $m$ et $2m$ placés à $(0, 0)$, $(4\ell, 0)$ et $(2\ell, 3\ell)$ ont une masse totale $4m$ et un centre de masse
$$
x_G = \frac{m \cdot 0 + m \cdot 4\ell + 2m \cdot 2\ell}{4m} = 2\ell ,
\qquad
y_G = \frac{2m \cdot 3\ell}{4m} = \frac{3}{2}\,\ell .
$$

::struttura{punti="0,0,P_1;4,0,P_2;2,3,P_3;2,1.5,G,centre de masse" etichette="-0.55,0.35,m;4.3,0.35,m;1.65,3.4,2m" tratteggi="0,0 4,0;4,0 2,3;2,3 0,0" frecce="-1,0,5.2,0,x;0,-0.8,0,4,y" riferimento=0 titolo="Trois points matériels de masses $m$, $m$ et $2m$ et leur centre de masse $G = \left(2\ell,\ \dfrac{3}{2}\ell\right)$"}

:::

::::teorema{#additivita titolo="Centre de masse d’un système composite"}
Que le système soit divisé en deux parties disjointes, de masses $M_1$ et $M_2$ et de centres de masse $G_1$ et $G_2$. Puis le centre de masse de l’ensemble satisfait
$$
G - O = \frac{M_1\,(G_1 - O) + M_2\,(G_2 - O)}{M_1 + M_2} ,
$$
c’est-à-dire qu’il est obtenu en traitant les deux parties comme deux points matériels placés à leurs centres de masse respectifs. En particulier, $G$ appartient au segment $G_1 G_2$ et le divise en parties inversement proportionnelles aux masses. La propriété s’étend à tout nombre fini de parties, donc le centre de masse d’un support de tiges, d’une plaque composite ou d’un corps avec un trou est calculé sans intégration, une fois que les centres de masse des pièces élémentaires sont connus. Deux tiges homogènes soudées à angle droit, la première de $O$ à $A = (2\ell, 0)$ de masse $2m$ et la seconde de $A$ à $B = (2\ell, \ell)$ de masse $m$, ont des centres partiels de masse $G_1 = (\ell, 0)$ et $G_2 = \left(2\ell, \dfrac{\ell}{2}\right)$, donc
$$
x_G = \frac{2m \cdot \ell + m \cdot 2\ell}{3m} = \frac{4}{3}\,\ell ,
\qquad
y_G = \frac{m \cdot \dfrac{\ell}{2}}{3m} = \frac{\ell}{6} .
$$

::struttura{nodi="O,0,0;A,2,0;B,2,1" aste="O-A;A-B" punti="1,0,G_1;2,0.5,G_2;1.333,0.167,G,centre de masse" tratteggi="1,0 2,0.5" quote="O,A,2ℓ,-0.6;A,B,ℓ,0.75" riferimento=0 titolo="Le centre de masse du support se trouve sur le segment $G_1 G_2$, plus près de $G_1$ parce que la tige $OA$ a la masse la plus grande"}

:::dimostrazione
Soient $\mathcal{C}_1$ et $\mathcal{C}_2$ les deux parties. Comme les pièces sont disjointes, la somme sur l’ensemble du système se divise en la somme sur la première partie plus la somme sur la seconde :
$$
\begin{aligned}
(M_1 + M_2)\,(G - O) &= \sum_{P_i \in \mathcal{C}_1} m_i\,(P_i - O) + \sum_{P_i \in \mathcal{C}_2} m_i\,(P_i - O) \\[6pt]
&= M_1\,(G_1 - O) + M_2\,(G_2 - O) ,
\end{aligned}
$$
où la dernière étape applique la définition du centre de masse à chaque partie. La division par $M_1 + M_2$ donne la formule. Le choix de $O = G_1$ est alors $G - G_1 = \dfrac{M_2}{M_1 + M_2}\,(G_2 - G_1)$, donc $G$ se trouve sur le segment $G_1 G_2$ et sa distance de $G_1$ est jusqu’à la longueur du segment, alors que $M_2$ est jusqu’à la masse totale.
:::
::::

::::teorema{#simmetria-materiale titolo="Symétrie du matériau et centre de masse"}
Un plan $\pi$ est un **plan de symétrie des matériaux** du système lorsque la réflexion par rapport à $\pi$ maquille le système sur lui-même en préservant les masses, c’est-à-dire quand à chaque point de masse $m$ correspond le point réfléchi avec la même masse et, dans le cas continu, la masse volumique prend des valeurs égales aux points réfléchis. Si $\pi$ est un plan de symétrie matérielle, alors $G \in \pi$. Par conséquent, si le système admet deux plans de symétrie matérielle, $G$ se trouve sur leur droite d’intersection, et s’il admet trois plans n’appartenant pas à un et au même crayon, $G$ est leur point commun. La symétrie est l’outil le plus rapide pour localiser le centre de masse des corps standard : le centre de masse d’une plaque rectangulaire homogène est le centre du rectangle, celui d’un disque ou d’une sphère homogène est le centre géométrique.

:::dimostrazione
Choisir le référentiel avec l’origine $O$ sur $\pi$ et avec le plan $\pi$ coïncidant avec le plan $Oxy$, de sorte que la réflexion change le signe de la troisième coordonnée. Les points du groupe système en paires réfléchies $(x_i, y_i, z_i)$ et $(x_i, y_i, -z_i)$ de masse égale, tandis que les points qui peuvent appartenir à $\pi$ ont $z_i = 0$. Dans la somme $\sum_i m_i z_i$ les deux termes de chaque paire sont opposés et les termes des points de $\pi$ disparaissent, donc $\sum_i m_i z_i = 0$ et donc $z_G = 0$, c’est-à-dire $G \in \pi$.
:::
::::

## Centres de masse de barres, plaques, arcs et solides de révolution

Les symétries suffisent pour les corps plus réguliers ; pour le triangle, le demi-disque, le secteur circulaire et les solides de la révolution, le centre de masse est calculé par intégration.

:::richiamo{titolo="Intégrales doubles et triples"}
Pour une fonction continue $f$ sur une région mesurable $D$ du plan, la double intégrale $\displaystyle\int_D f\,dA$ est calculée par des bandes avec les formules de réduction, et en coordonnées polaires avec $dA = r\,dr\,d\vartheta$. Pour une région $E$ de l’espace, la triple intégrale est calculée par tranches ou en coordonnées cylindriques et sphériques, avec $dV = r\,dr\,d\vartheta\,dz$ et $dV = r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi$. Voir les sujets sur les multiples intégrales dans l’analyse mathématique 2.
:::

::::teorema{#baricentri-lamine titolo="Centres de masse de plaques et d’arcs usuels"}
Pour les organismes homogènes, les résultats suivants sont valables.

- Barre de longueur $\ell$ : le centre de masse est le point médian.
- Plaque triangulaire : le centre de masse est l’intersection des médianes, qui est à une distance de chaque côté égale au tiers de la hauteur correspondante. Pour le triangle avec les sommets $(0,0)$, $(b, 0)$ et $(0, h)$, on obtient $G = \left(\dfrac{b}{3},\ \dfrac{h}{3}\right)$.
- Secteur circulaire du rayon $R$ et du demi-angle $\alpha$, avec le bisecteur sur l’axe $x$ et le sommet à l’origine : $x_G = \dfrac{2R\sin\alpha}{3\alpha}$. Pour $\alpha = \dfrac{\pi}{2}$ on obtient la moitié du disque, avec $x_G = \dfrac{4R}{3\pi}$.
- Arc circulaire du rayon $R$ et du demi-angle $\alpha$, dans la même position : $x_G = \dfrac{R\sin\alpha}{\alpha}$. Pour la moitié de la circonférence $x_G = \dfrac{2R}{\pi}$.

Ces quatre résultats sont les éléments de construction avec lesquels les plaques composites et les référentiels de tiges apparaissant dans les exercices sont manipulés par additivité.

::struttura{poligoni="0,0 3,0 0,4.5" punti="1,1.5,G,centre de masse" linee="0,3 1,3" tratteggi="0,1.5 3.6,1.5" etichette="1.3,3.15,b(y);3.75,1.75,y_G" quote="0 0,3 0,b,0.75;0 4.5,0 0,h,0.9" frecce="-0.8,0,4.4,0,x;0,-0.8,0,5.4,y" riferimento=0 titolo="La bande à hauteur $y$ a la largeur $b(y) = b\left(1 - \dfrac{y}{h}\right)$, d’où le centre de masse du triangle est à une distance $\dfrac{h}{3}$ de la base"}

:::dimostrazione
Pour la tige, la symétrie du matériau par rapport au plan orthogonal à la tige à son point médian donne le résultat à la fois.

Pour le triangle avec les sommets $(0,0)$, $(b,0)$ et $(0,h)$, on intègre par des bandes horizontales. La bande à hauteur $y$ a la largeur $b(y) = b\left(1 - \dfrac{y}{h}\right)$ et la surface $b(y)\,dy$, et son centre de masse a l’ordonné $y$, donc, avec $A = \dfrac{bh}{2}$ et masse volumique constante $\sigma$,
$$
y_G = \frac{1}{A} \int_0^h y\,b\left(1 - \frac{y}{h}\right) dy = \frac{2}{bh} \cdot b\left(\frac{h^2}{2} - \frac{h^2}{3}\right) = \frac{h}{3} .
$$
Interchanger les rôles des axes on obtient $x_G = \dfrac{b}{3}$. Comme les deux distances par rapport aux jambes sont d’un tiers des hauteurs respectives, $G$ est le point où les médianes se rencontrent, et cette description ne dépend pas du référentiel choisi.

Pour les coordonnées polaires circulaires, on utilise. L’aire est $A = \alpha R^2$ et
$$
x_G = \frac{1}{\alpha R^2} \int_{-\alpha}^{\alpha} \int_0^R r\cos\vartheta \cdot r\,dr\,d\vartheta = \frac{1}{\alpha R^2} \cdot \frac{R^3}{3} \cdot 2\sin\alpha = \frac{2R\sin\alpha}{3\alpha} .
$$
L’ordonnée disparaît parce que le bissectrice est un axe de symétrie matérielle.

Pour l’arc circulaire, la longueur est $L = 2\alpha R$ et l’élément de droite est $ds = R\,d\vartheta$, donc
$$
x_G = \frac{1}{2\alpha R} \int_{-\alpha}^{\alpha} R\cos\vartheta \cdot R\,d\vartheta = \frac{R\sin\alpha}{\alpha} .
$$
:::
::::

::::teorema{#baricentri-solidi titolo="Centres de masse de solides de révolution"}
Pour les solides homogènes de révolution, le centre de masse se trouve sur l’axe de la révolution, car chaque plan contenant l’axe est un plan de symétrie matérielle. En ce qui concerne la base, et avec l’axe de révolution comme axe $z$, les valeurs suivantes sont maintenues.

- Cone circulaire droit solide de hauteur $h$ : $z_G = \dfrac{h}{4}$ de la base, sur le segment reliant le centre de la base au sommet.
- Demi-sphère solide de rayon $R$ : $z_G = \dfrac{3R}{8}$ à partir du centre du cercle de base.
- Surface demi-sphérique du rayon $R$ : $z_G = \dfrac{R}{2}$.

:::dimostrazione
Pour le cône avec la base dans le plan $z = 0$ et le sommet à $z = h$, la tranche à hauteur $z$ est un disque de rayon $R\left(1 - \dfrac{z}{h}\right)$, donc, avec $V = \dfrac{\pi R^2 h}{3}$,
$$
z_G = \frac{3}{\pi R^2 h} \int_0^h \pi R^2 \left(1 - \frac{z}{h}\right)^2 z\,dz = \frac{3}{h} \cdot \frac{h^2}{12} = \frac{h}{4} .
$$
Pour les coordonnées sphériques solides de la demi-sphère $z \ge 0$ sont utilisées, avec $V = \dfrac{2\pi R^3}{3}$ :
$$
z_G = \frac{3}{2\pi R^3} \int_0^{2\pi} \int_0^{\frac{\pi}{2}} \int_0^R r\cos\vartheta \cdot r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi = \frac{3}{2\pi R^3} \cdot 2\pi \cdot \frac{R^4}{4} \cdot \frac{1}{2} = \frac{3R}{8} .
$$
Pour la surface demi-sphérique, l’élément de surface est $dA = R^2 \sin\vartheta\,d\vartheta\,d\varphi$ et la surface totale est $2\pi R^2$, d’où un calcul analogue donne $z_G = \dfrac{R}{2}$.
:::
::::

## Moments d’inertie, rayon de giration et produits d’inertie

Le centre de masse évacue la description du système tant que le mouvement est translationnel. Dès que le système tourne, *Comment* la masse est répartie autour de l’axe de rotation aussi importe, et la quantité qui mesure c’est le moment d’inertie.

:::definizione{#momento-di-inerzia titolo="Moment d’inertie autour d’un axe et d’un rayon de giration"}
Soit $a$ soit une droite dans l’espace et que $d_i$ soit la distance du point $P_i$ de $a$. Le **moment d’inertie** du système autour de l’axe $a$ est
$$
I_a = \sum_{i=1}^{N} m_i\,d_i^2
\qquad \text{ou} \qquad
I_a = \int_{\mathcal{C}} d^2\,dm ,
$$
et s’exprime en $\mathrm{kg\,m^2}$. Le **rayon de giration** environ $a$ est la longueur $\rho_a$ définie par
$$
I_a = M\,\rho_a^2 ,
\qquad\text{c’est-à-dire}\qquad
\rho_a = \sqrt{\frac{I_a}{M}} ,
$$
et représente la distance par rapport à l’axe où la masse entière doit être placée pour avoir le même moment d’inertie. Il est écrit avec l’inscrit de l’axe de façon au distinguer de la masse volumique de volume.

Le moment d’inertie apparaît dans l’énergie cinétique et dans le moment cinétique d’un corps rotatif, donc deux corps de masse égale mais avec une masse répartie différemment répondent différemment au même couple appliqué. Un anneau homogène de masse $m$ et de rayon $R$ a tous ses points à la distance $R$ de l’axe orthogonal à son plan à travers le centre, donc $I = mR^2$ et $\rho = R$ ; un disque homogène de masse et de rayon égaux a à la place $I = \dfrac{1}{2}\,mR^2$, parce qu’une partie de la masse se trouve plus près de l’axe.

::struttura{poligoni="1.2,0.4 4.4,0.2 5.2,2.6 3.4,4.2 1.5,3.4" punti="3.4,2.1,P,pieno;3.4,0,H" frecce="0,0,6,0,a" tratteggi="3.4,2.1 3.4,0" etichette="3.6,1.05,d" riferimento=0 titolo="Au moment d’inertie autour de l’axe $a$, chaque élément de masse est pondéré par le carré de sa distance $d$ par rapport à $a$, mesurée le long de la perpendiculaire $PH$"}

:::

:::definizione{#prodotti-di-inerzia titolo="Produits d’inertie et moment d’inertie autour d’un point"}
Dans le référentiel $(O; x, y, z)$, les trois **moments axiaux d’inertie** sur les axes de coordonnées sont
$$
I_{xx} = \int (y^2 + z^2)\,dm ,
\qquad
I_{yy} = \int (x^2 + z^2)\,dm ,
\qquad
I_{zz} = \int (x^2 + y^2)\,dm ,
$$
parce que la distance d’un point par rapport à l’axe $x$ est de $\sqrt{y^2 + z^2}$, et de la même façon pour les deux autres axes. Les trois **produits d’inertie** sont
$$
I_{xy} = \int xy\,dm ,
\qquad
I_{xz} = \int xz\,dm ,
\qquad
I_{yz} = \int yz\,dm .
$$
C’est la convention adoptée dans tout le sujet, et avec elle les produits d’inertie apparaissent dans le tenseur avec un signe moins. Les produits d’inertie peuvent être positifs, négatifs ou nuls, contrairement aux moments axiaux, qui sont toujours positifs pour un système qui n’est pas entièrement contenu dans l’axe.

Le **moment d’inertie autour du point** $O$, aussi appelé le moment polaire d’inertie, est
$$
I_O = \int |P - O|^2\,dm = \int (x^2 + y^2 + z^2)\,dm ,
$$
et en ajoutant les trois expressions des moments axiaux on obtient $I_{xx} + I_{yy} + I_{zz} = 2\,I_O$. L’égalité sert de contrôle rapide des calculs, car elle concerne trois quantités calculées séparément.
:::

## Le tenseur d’inertie

:::definizione{#tensore-di-inerzia titolo="Tenseur d’inertie"}
Le **tenseur d’inertie** par rapport au pôle $O$ est l’opérateur linéaire $\mathbb{I}_O$ dont la matrice dans la base $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ est
$$
\mathbb{I}_O =
\begin{pmatrix}
I_{xx} & -I_{xy} & -I_{xz} \\
-I_{xy} & I_{yy} & -I_{yz} \\
-I_{xz} & -I_{yz} & I_{zz}
\end{pmatrix}
=
\begin{pmatrix}
\displaystyle\int (y^2 + z^2)\,dm & -\displaystyle\int xy\,dm & -\displaystyle\int xz\,dm \\[8pt]
-\displaystyle\int xy\,dm & \displaystyle\int (x^2 + z^2)\,dm & -\displaystyle\int yz\,dm \\[8pt]
-\displaystyle\int xz\,dm & -\displaystyle\int yz\,dm & \displaystyle\int (x^2 + y^2)\,dm
\end{pmatrix} .
$$
La matrice est symétrique et dépend du pôle $O$ et du référentiel choisi ; sa diagonale recueille les moments d’inertie autour des trois axes de coordonnées et les positions hors-diagone recueillent les produits d’inertie avec leur signe changé.

La tenseur d’inertie résume en neuf nombres, dont six sont indépendants, toutes les informations sur la répartition de la masse dont a besoin la dynamique du solide indéformable : le moment cinétique d’un solide indéformable avec un point fixe à $O$ est $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ et son énergie cinétique est $T = \dfrac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_O\,\vec{\omega}$, comme on le verra dans les sujets sur la dynamique des systèmes et du solide indéformable. Pour le système de trois points de masse $m$ placé à $(\ell, \ell, 0)$, $(0, \ell, \ell)$ et $(\ell, 0, \ell)$, on obtient
$$
\mathbb{I}_O = m\ell^2
\begin{pmatrix}
4 & -1 & -1 \\
-1 & 4 & -1 \\
-1 & -1 & 4
\end{pmatrix} .
$$
:::

::::teorema{#momento-rispetto-a-un-asse titolo="Moment d’inertie par rapport à un axe passant par le pôle"}
Soit $a$ la droite à travers $O$ avec un vecteur $\vec{u} = u_x\,\hat{\imath} + u_y\,\hat{\jmath} + u_z\,\hat{k}$. Alors
$$
I_a = \vec{u} \cdot \mathbb{I}_O\,\vec{u}
= I_{xx}u_x^2 + I_{yy}u_y^2 + I_{zz}u_z^2 - 2\,I_{xy}u_xu_y - 2\,I_{xz}u_xu_z - 2\,I_{yz}u_yu_z .
$$
Une fois que le tenseur relatif à un pôle est connu, le moment d’inertie autour de chaque axe à travers ce pôle est donc obtenu par multiplication, sans recomptabiliser aucune intégrale. La forme quadratique $\vec{u} \mapsto \vec{u} \cdot \mathbb{I}_O\,\vec{u}$ est positive, sauf dans le cas où la masse entière se trouve sur une droite à travers $O$, car elle prend la valeur $I_a \ge 0$ et disparaît seulement si tous les points ont une distance zéro de l’axe du vecteur unité $\vec{u}$.

:::dimostrazione
La distance d’un point $P$ de la droite à $O$ avec le vecteur $\vec{u}$ unitaire est la norme de la composante de $P - O$ orthogonale à $\vec{u}$, donc, en réglant $\vec{r} = P - O$,
$$
d^2 = |\vec{r}|^2 - (\vec{r} \cdot \vec{u})^2 .
$$
Comme $|\vec{u}| = 1$, on peut écrire $|\vec{r}|^2 = |\vec{r}|^2 (u_x^2 + u_y^2 + u_z^2)$, et l’expansion du second résumé aussi bien on obtient
$$
\begin{aligned}
d^2 &= (x^2 + y^2 + z^2)(u_x^2 + u_y^2 + u_z^2) - (x u_x + y u_y + z u_z)^2 \\[6pt]
&= (y^2 + z^2)u_x^2 + (x^2 + z^2)u_y^2 + (x^2 + y^2)u_z^2 - 2xy\,u_xu_y - 2xz\,u_xu_z - 2yz\,u_yu_z .
\end{aligned}
$$
Multiplier par $dm$ et intégrer sur $\mathcal{C}$, les six intégrales qui apparaissent sont par définition $I_{xx}$, $I_{yy}$, $I_{zz}$, $I_{xy}$, $I_{xz}$ et $I_{yz}$, donc on obtient l’expression de la proposition, qui est exactement le produit $\vec{u} \cdot \mathbb{I}_O\,\vec{u}$ écrit en composants.
:::
::::

:::osservazione{#sistemi-piani titolo="Systèmes plans"}
Si la masse entière se trouve dans le plan $Oxy$, alors $z = 0$ pour chaque point, donc $I_{xz} = I_{yz} = 0$ et
$$
I_{zz} = I_{xx} + I_{yy} .
$$
Le tenseur est donc diagonale de bloc : l’axe $z$ est automatiquement un axe principal et le problème se réduit à la matrice $2 \times 2$ des moments et du produit d’inertie dans le plan. C’est la situation de presque chaque exercice d’examen, dans lequel le système se compose de tiges coplanaires, de plaques et de disques. La relation $I_{zz} = I_{xx} + I_{yy}$ est également utilisée comme un contrôle : pour une plaque rectangulaire homogène des côtés $a$ et $b$ et de la masse $m$, à partir des valeurs $I_{xx} = \dfrac{mb^2}{12}$ et $I_{yy} = \dfrac{ma^2}{12}$ sur les axes centraux parallèles aux côtés, elle suit cette $I_{zz} = \dfrac{m(a^2 + b^2)}{12}$.
:::

:::esempio{titolo="Tenseur d’inertie d’une plaque rectangulaire en un sommet"}
Que la plaque homogène de la masse $m$ soit le rectangle $[0, a] \times [0, b]$ du plan $Oxy$, avec la masse volumique $\sigma = \dfrac{m}{ab}$. Alors
$$
I_{xx} = \sigma \int_0^a \int_0^b y^2\,dy\,dx = \frac{m}{ab} \cdot a \cdot \frac{b^3}{3} = \frac{mb^2}{3} ,
\qquad
I_{yy} = \frac{ma^2}{3} ,
$$
$$
I_{xy} = \sigma \int_0^a \int_0^b xy\,dy\,dx = \frac{m}{ab} \cdot \frac{a^2}{2} \cdot \frac{b^2}{2} = \frac{mab}{4} ,
$$
donc, puisque $I_{zz} = I_{xx} + I_{yy}$,
$$
\mathbb{I}_O = \frac{m}{12}
\begin{pmatrix}
4b^2 & -3ab & 0 \\
-3ab & 4a^2 & 0 \\
0 & 0 & 4(a^2 + b^2)
\end{pmatrix} .
$$
Le produit de l’inertie est positif parce que la plaque se trouve dans le premier quadrant, où $xy > 0$.
:::

## Le théorème de Huygens-Steiner

::::teorema{#huygens-steiner titolo="Théorème de Huygens-Steiner"}
Soit $a$ soit une droite et $a_G$ la droite parallèle à $a$ à travers le centre de masse $G$, et que $d$ soit la distance entre les deux droites. Alors
$$
I_a = I_{a_G} + M\,d^2 .
$$
Parmi toutes les droites d’une direction donnée, celle qui traverse le centre de masse donne donc le plus petit moment d’inertie, et le moment d’inertie autour d’une droite arbitraire est obtenu de celle qui concerne la droite centrale en ajoutant le terme de transport $Md^2$. Le théorème est l’outil avec lequel on passe des valeurs tabulées, toujours référencées aux axes centraux, aux axes qui apparaissent dans le problème : une tige homogène de masse $m$ et de longueur $\ell$ a $I_{a_G} = \dfrac{m\ell^2}{12}$ autour de l’axe orthogonal à lui par le point médian, d’où environ l’axe parallèle à travers une extrémité, qui est à la distance $d = \dfrac{\ell}{2}$, on obtient
$$
I = \frac{m\ell^2}{12} + m\,\frac{\ell^2}{4} = \frac{m\ell^2}{3} .
$$

::struttura{poligoni="1.3,0.5 4.6,0.3 5.4,2.8 3.5,4.3 1.6,3.5" punti="3.3,2.2,G,centre de masse" frecce="0,0,6.2,0,a" tratteggi="0,2.2 6.2,2.2;3.3,2.2 3.3,0" etichette="6.1,2.6,a_G;3.5,1.05,d" riferimento=0 titolo="Les droites $a$ et $a_G$ sont parallèles et à la distance $d$, donc $I_a = I_{a_G} + M d^2$"}

:::dimostrazione
Choisir le référentiel avec l’origine à $G$, avec l’axe $z$ parallèle aux deux droites et avec l’axe $x$ dirigé de $G$ vers la droite $a$, de sorte que $a$ soit la droite des équations $x = d$, $y = 0$. La distance d’un point $P = (x, y, z)$ par rapport à la droite $a$ satisfait
$$
d_a^2 = (x - d)^2 + y^2 = (x^2 + y^2) - 2dx + d^2 ,
$$
alors que sa distance par rapport à l’axe $z$, c’est-à-dire de $a_G$, satisfait $d_{a_G}^2 = x^2 + y^2$. Multiplier par $dm$ et intégrer on obtient
$$
I_a = I_{a_G} - 2d \int x\,dm + M d^2 .
$$
L’origine est le centre de masse, donc $\displaystyle\int x\,dm = M x_G = 0$ et le terme moyen disparaît. Il s’ensuit que $I_a = I_{a_G} + M d^2$.
:::
::::

:::teorema{#steiner-prodotti titolo="Transport des produits d’inertie"}
Soient $(G; x, y, z)$ et $(O; x, y, z)$ soient deux référentiels avec axes parallèles et avec l’origine respectivement au centre de masse et à un point $O$, et que $x_G$, $y_G$, $z_G$ soient les coordonnées de $G$ dans le référentiel avec le pôle $O$. Alors
$$
I_{xy}^{(O)} = I_{xy}^{(G)} + M\,x_G\,y_G ,
$$
et de même pour $I_{xz}$ et $I_{yz}$. La formule découle de l’expansion $x^{(O)} = x^{(G)} + x_G$ et de la disparition des intégrales $\displaystyle\int x^{(G)}\,dm$ et $\displaystyle\int y^{(G)}\,dm$, par la même étape que dans la preuve précédente. Avec le théorème Huygens-Steiner, il permet de transporter l’ensemble de la tenseur d’inertie du centre de masse à n’importe quel autre pôle. Pour la plaque rectangulaire $[0,a] \times [0,b]$ la valeur déjà calculée est vérifiée de cette manière : à partir des axes centraux, où $I_{xy}^{(G)} = 0$ par symétrie, il s’ensuit que $I_{xy}^{(O)} = m \cdot \dfrac{a}{2} \cdot \dfrac{b}{2} = \dfrac{mab}{4}$.
:::

:::attenzione
Le théorème Huygens-Steiner compare une droite avec la droite parallèle à travers le **centre de masse**, et non deux droites parallèles arbitraires. Pour une tige homogène de masse $m$ et de longueur $\ell$, le moment d’inertie autour de l’axe orthogonal à travers une extrémité est $\dfrac{m\ell^2}{3}$ ; l’axe parallèle à travers l’autre extrémité est à la distance $\ell$ de la première, mais l’ajout de $m\ell^2$ donnerait $\dfrac{4m\ell^2}{3}$, alors que la valeur réelle est $\dfrac{m\ell^2}{3}$ par symétrie. Le transport se fait donc en deux étapes, d’abord de l’axe donné à l’axe central, puis de l’axe central à l’axe recherché.
:::

## Axes principaux et moments principaux d’inertie

:::definizione{#assi-principali titolo="Axes principaux et moments principaux d’inertie"}
Une droite à travers $O$ avec un vecteur $\vec{u}$ unitaire est un **axe principal de l’inertie** par rapport au pôle $O$ lorsque $\vec{u}$ est un vecteur propre du tenseur, c’est-à-dire lorsque
$$
\mathbb{I}_O\,\vec{u} = I\,\vec{u}
$$
pour un certain nombre de $I$, qui est appelé un **moment principal d’inertie** et coïncide avec $I_a = \vec{u} \cdot \mathbb{I}_O\,\vec{u}$. Un triple orthogonal des axes principaux par rapport à $O$ est appelé un **repère principal d’inertie** ; si $O = G$ on parle d’un **repère central d’inertie**. Dans le référentiel principal $\xi$, $\eta$, $\zeta$ les produits de l’inertie disparaissent et la matrice est diagonale,
$$
\mathbb{I}_O =
\begin{pmatrix}
A & 0 & 0 \\
0 & B & 0 \\
0 & 0 & C
\end{pmatrix} ,
$$
avec $A$, $B$, $C$ les moments principaux. Dans un référentiel principal, le moment cinétique $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ a des composants $A\omega_\xi$, $B\omega_\eta$, $C\omega_\zeta$ et l’énergie cinétique rotationnelle devient une somme de trois termes, donc les équations de la dynamique rigide du corps d’Euler sont écrites dans ce référentiel.
:::

:::richiamo{titolo="Théorème spectral"}
Une matrice $n \times n$ symétrique réelle a des valeurs propres réelles $n$, comptées avec multiplicité, et il existe une base orthonormale de $\mathbb{R}^n$ formée par ses vecteurs propres ; les vecteurs propres relatifs à des valeurs propres distinctes sont orthogonales. Voir le sujet sur la diagonalisation en algèbre linéaire.
:::

::::teorema{#esistenza-terna-principale titolo="Existence d’un repère principal d’inertie"}
Pour chaque pôle $O$, il existe un triple orthogonal des axes principaux d’inertie par rapport à $O$, et les trois moments principaux sont réels et non négatifs. Par conséquent, pour chaque système matériel et pour chaque pôle, on peut choisir un référentiel dans lequel le tenseur est diagonal, et en lui le moment d’inertie autour de l’axe avec le vecteur $\vec{u} = (u_\xi, u_\eta, u_\zeta)$ unitaire réduit à
$$
I_a = A\,u_\xi^2 + B\,u_\eta^2 + C\,u_\zeta^2 .
$$

:::dimostrazione
La matrice de $\mathbb{I}_O$ est réelle et symétrique, puisque $I_{xy} = I_{yx}$ et de la même manière pour les autres produits d’inertie. Par le théorème spectral il existe alors une base orthonormale $\vec{e}_1$, $\vec{e}_2$, $\vec{e}_3$ des vecteur propres, et les trois droites à travers $O$ dans ces directions sont des axes principaux par définition. Chaque valeur propre est égale à $I_j = \vec{e}_j \cdot \mathbb{I}_O\,\vec{e}_j$, ce qui est le moment d’inertie autour de l’axe correspondant, donc elle est réelle et non négative.
:::
::::

::::teorema{#assi-principali-per-simmetria titolo="Axes principaux déduits des symétries matérielles"}
Soit $\pi$ soit un plan de symétrie matérielle du système et que $O \in \pi$. Ensuite, la droite passant par $O$ orthogonale à $\pi$ est un axe principal d’inertie par rapport à $O$. En particulier, si le système admet un axe de symétrie matérielle, cette droite est principale par rapport à chacun de ses points, et pour un système de plan contenu dans $Oxy$ chaque droite du plan qui est un axe de symétrie matérielle est principale par rapport à chacun de ses points.

Le théorème sauve l’ensemble du calcul des éléments de la plaque : pour la plaque rectangulaire homogène, les axes centraux parallèles aux côtés sont principaux, parce que les deux plans orthogonaux à la plaque qui les contiennent sont des plans de symétrie matérielle, et pour un disque homogène, chaque diamètre est principal par rapport au centre.

::struttura{poligoni="-2.4,-1.6 2.4,-1.6 2.4,1.6 -2.4,1.6" punti="1.2,0.8,P;-1.2,0.8,P′" tratteggi="-1.2,0.8 1.2,0.8" frecce="-3.2,0,3.4,0,x;0,-2.3,0,2.5,y" riferimento=0 titolo="A chaque point $P = (x, y)$ correspond le point réfléchi $P' = (-x, y)$ avec la même masse, donc $I_{xy} = 0$ et les axes $x$ et $y$ sont principaux"}

:::dimostrazione
Choisir le référentiel avec l’origine à $O$ et avec $\pi$ coïncidant avec le plan $Oxy$, de sorte que l’axe $z$ soit orthogonal à $\pi$ et la réflexion par rapport aux cartes $\pi$ $(x, y, z)$ à $(x, y, -z)$. Par l’hypothèse de la symétrie matérielle, les points du groupe en paires réfléchies de masse égale, et les termes $xz$ et $yz$ des deux masses de chaque paire sont opposés, tandis qu’ils disparaissent pour les points avec $z = 0$. Il s’ensuit que
$$
I_{xz} = \int xz\,dm = 0 ,
\qquad
I_{yz} = \int yz\,dm = 0 ,
$$
d’où la troisième colonne de la matrice est $(0, 0, I_{zz})$ et donc $\mathbb{I}_O\,\hat{k} = I_{zz}\,\hat{k}$. Le vecteur $\hat{k}$ est alors un vecteur propre et la droite passant par $O$ orthogonale à $\pi$ est un axe principal.
:::
::::

:::osservazione{#ellissoide-di-inerzia titolo="Ellipsoïde d’inertie"}
Le lieu géométrique des points $P$ de telle sorte que, en réglant $\vec{r} = P - O$, on a $\vec{r} \cdot \mathbb{I}_O\,\vec{r} = 1$ est un quadrique appelé le **ellipsoïde d’inertie** par rapport au pôle $O$. Comme la forme quadratique est positive pour un système non contenu dans une droite à travers $O$, le quadrique est un ellipsoïde, et du théorème sur l’existence du référentiel principal il s’ensuit que ses axes de symétrie sont les axes principaux de l’inertie, avec les semiaxes $\dfrac{1}{\sqrt{A}}$, $\dfrac{1}{\sqrt{B}}$, $\dfrac{1}{\sqrt{C}}$. La distance du centre $O$ par rapport au point de l’ellipsoïde dans la direction $\vec{u}$ est égale à $\dfrac{1}{\sqrt{I_a}}$, d’où l’ellipsoïde représente la distribution des moments d’inertie autour de $O$ : il est aplati dans les directions de grand moment d’inertie et allongé dans celles de petit moment d’inertie.
:::

## Moments d’inertie des solides homogènes usuels<span id="moments-dinertie-des-corps-homogènes-standard"></span>

::::teorema{#momenti-notevoli titolo="Moments d’inertie des corps homogènes"}
Pour les masses homogènes $m$, les valeurs suivantes sont maintenues, indiquées aux axes centraux, sauf si un autre axe est indiqué.

- Barre de longueur $\ell$, axe orthogonal à la tige : $I = \dfrac{m\ell^2}{12}$ ; autour de l’axe orthogonal à travers une extrémité, $I = \dfrac{m\ell^2}{3}$.
- Anneau, c’est-à-dire une circonférence matérielle, de rayon $R$ : $I = mR^2$ autour de l’axe orthogonal au plan à travers le centre, $I = \dfrac{mR^2}{2}$ environ un diamètre.
- Disque de rayon $R$ : $I = \dfrac{mR^2}{2}$ autour de l’axe orthogonal au plan à travers le centre, $I = \dfrac{mR^2}{4}$ environ un diamètre.
- Plaque rectangulaire des côtés $a$ et $b$ : $I = \dfrac{mb^2}{12}$ autour de l’axe parallèle à celui $a$, $I = \dfrac{m(a^2 + b^2)}{12}$ autour de l’axe orthogonal de la plaque.
- Sphère solide de rayon $R$ : $I = \dfrac{2mR^2}{5}$ environ un diamètre. Surface sphérique du rayon $R$ : $I = \dfrac{2mR^2}{3}$.
- Cylindrée solide de rayon $R$ et hauteur $h$ : $I = \dfrac{mR^2}{2}$ autour de son propre axe, $I = \dfrac{m(3R^2 + h^2)}{12}$ autour de l’axe central orthogonal à celui-ci.

Ces valeurs, associées au théorème Huygens-Steiner et à l’additivité, couvrent tous les systèmes des exercices.

::struttura{poligoni="8.8,-0.12 11.2,-0.12 11.2,1.68 8.8,1.68" cerchi="3.4,0.8,1.2;6.6,0.8,1.2;6.6,0.8,0.95,foro;14.2,0.8,1.1" linee="-0.6,0.8 1.6,0.8" punti="0.5,0.8,G,centre de masse;3.4,0.8,G,centre de masse;6.6,0.8,G,centre de masse;10,0.78,G,centre de masse;14.2,0.8,G,centre de masse" frecce="0.5,-0.9,0.5,2.5,z;3.4,-0.9,3.4,2.5,z;6.6,-0.9,6.6,2.5,z;10,-0.9,10,2.5,z;14.2,-0.9,14.2,2.5,z" etichette="0.3,-2.2,tige;3.2,-2.2,disque;6.4,-2.2,anneau;9.8,-2.2,Plaque;14.1,-2.2,sphère" quote="-0.6 0.8,1.6 0.8,ℓ,0.75;3.4 0.8,4.6 0.8,R,1.65;8.8 -0.12,11.2 -0.12,a,0.6;11.2 -0.12,11.2 1.68,b,0.6" riferimento=0 titolo="Les corps standard avec l’axe central $z$ orthogonal à la page pour la tige, le disque, l’anneau et la plaque, et avec un diamètre pour la sphère"}

:::dimostrazione
Pour la tige de masse volumique $\lambda = \dfrac{m}{\ell}$ placée sur l’axe $x$ entre $-\dfrac{\ell}{2}$ et $\dfrac{\ell}{2}$, le moment autour de l’axe $z$ passant par le point médian est
$$
I = \int_{-\frac{\ell}{2}}^{\frac{\ell}{2}} \frac{m}{\ell}\,x^2\,dx = \frac{m}{\ell} \cdot \frac{\ell^3}{12} = \frac{m\ell^2}{12} ,
$$
et la valeur pour l’axe à travers une extrémité suit du théorème Huygens-Steiner avec $d = \dfrac{\ell}{2}$.

Pour le disque de masse volumique $\sigma = \dfrac{m}{\pi R^2}$, en coordonnées polaires,
$$
I_{zz} = \int_0^{2\pi} \int_0^R \sigma\,r^2 \cdot r\,dr\,d\vartheta = \frac{m}{\pi R^2} \cdot 2\pi \cdot \frac{R^4}{4} = \frac{mR^2}{2} .
$$
Le disque est un système plan avec deux diamètres orthogonaux qui sont des axes de symétrie matérielle, donc $I_{xx} = I_{yy}$ ; depuis $I_{zz} = I_{xx} + I_{yy}$, chaque moment environ un diamètre est égal à $\dfrac{mR^2}{4}$. Pour l’anneau, tous les points sont à la distance $R$ de l’axe $z$, donc $I_{zz} = mR^2$ et par le même argument le moment autour d’un diamètre est égal à $\dfrac{mR^2}{2}$.

Pour la sphère solide de masse volumique $\rho = \dfrac{3m}{4\pi R^3}$, en coordonnées sphériques, la distance par rapport à l’axe $z$ est de $r\sin\vartheta$, d’où
$$
I_{zz} = \int_0^{2\pi} \int_0^{\pi} \int_0^R \rho\,(r\sin\vartheta)^2\,r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi = \frac{3m}{4\pi R^3} \cdot 2\pi \cdot \frac{R^5}{5} \cdot \frac{4}{3} = \frac{2mR^2}{5} .
$$
Les valeurs pour la plaque rectangulaire, pour le cylindre et pour la surface sphérique sont obtenues avec des intégrales analogues.
:::
::::

## Solides composés et solides évidés

:::osservazione{#corpi-con-fori titolo="Solides composés et solides évidés"}
Le moment d’inertie est additif, car il s’agit d’une somme ou d’une intégrale étendue au système : le moment d’inertie d’un système formé par plusieurs parties, environ un et le même axe, est la somme des moments d’inertie des parties autour de cet axe. Il en va de même pour les produits d’inertie et donc pour le tenseur, à condition que toutes les pièces soient orientées vers le même pôle et vers le même référentiel.

Un corps homogène avec un trou est traité comme la différence de deux corps solides : le corps solide qui occupe toute la région extérieure, et le corps qui occupe le trou, tous deux avec la masse volumique du corps donné. Les masses des deux corps fictifs sont obtenues à partir de la masse volumique, et non de la masse $m$ du corps avec le trou, donc la première étape est toujours le calcul de $\sigma$ ou $\rho$. Pour un disque homogène de rayon $R$ et de masse $m$ avec un trou circulaire de rayon $\dfrac{R}{2}$ centré à distance $\dfrac{R}{2}$ du centre $O$ on obtient
$$
\sigma = \frac{m}{\pi R^2 - \pi \dfrac{R^2}{4}} = \frac{4m}{3\pi R^2} ,
\qquad
m_1 = \sigma\,\pi R^2 = \frac{4m}{3} ,
\qquad
m_2 = \sigma\,\pi \frac{R^2}{4} = \frac{m}{3} ,
$$
et le moment d’inertie autour de l’axe orthogonal au plan par $O$ est égal
$$
I_O = \frac{1}{2}\,m_1 R^2 - \left( \frac{1}{2}\,m_2 \frac{R^2}{4} + m_2 \frac{R^2}{4} \right) = \frac{2mR^2}{3} - \frac{mR^2}{8} = \frac{13\,mR^2}{24} ,
$$
où le moment du disque manquant a été transporté de son centre à $O$ avec le théorème Huygens-Steiner.

::struttura{cerchi="0,0,2.2;1.1,0,1.1,foro" punti="0,0,O;1.1,0,C_2;-0.367,0,G,centre de masse" quote="0 0,1.1 0,d,-1.4;0 0,2.2 0,R,-2.2" riferimento=0 titolo="Disque avec un trou : le trou a rayon $\dfrac{R}{2}$ et centre $C_2$ à distance $d = \dfrac{R}{2}$ de $O$, d’où le centre de masse $G$ se déplace vers le côté opposé au trou"}

:::
