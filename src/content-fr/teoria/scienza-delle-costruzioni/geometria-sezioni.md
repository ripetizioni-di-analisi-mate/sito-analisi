---
titolo: "Caractéristiques géométriques des sections droites"
sommario: "Déterminer l’aire, le centre de gravité, les moments quadratiques et les modules de flexion des sections pleines et creuses."
---

## Aire et moments statiques

:::definizione{#momenti-statici titolo="Moments statiques"}
Couper une poutre par un plan perpendiculaire à son axe longitudinal $x$. La partie du plan occupée par la matière constitue la **section droite** $A$. Dans ce chapitre, les coordonnées dans le plan de la section sont $(z,y)$. Sur les figures, l’axe des $z$ est orienté vers la droite et celui des $y$ vers le haut. L’élément $dA$ représente une aire infinitésimale. Si les coordonnées sont mesurées en millimètres, son unité est le millimètre carré.

Pour résumer les distances signées de tous les éléments de l’aire par rapport à un axe, poids chaque distance par rapport à l’aire de son élément. L’intégration sur la section transversale donne le **les moments statiques**.

$$
A=\int_A dA,
\qquad
S_z=\int_A y\,dA,
\qquad
S_y=\int_A z\,dA.
$$

Le moment autour de $z$ utilise la coordonnée verticale $y$, car c’est la distance signée de l’axe horizontal. Le moment autour de $y$ utilise la coordonnée horizontale $z$. Les aires situées sur les côtés opposés d’un axe contribuent à l’apparition de signes opposés. Un résultat nul signifie donc que les contributions positives et négatives s’annulent. Les moments statiques sont mesurés en $\mathrm{mm^3}$.
:::

:::esempio{titolo="Moment statique par rapport à un bord"}
Un rectangle a la largeur $40\,\mathrm{mm}$ et la hauteur $60\,\mathrm{mm}$. L’axe $z$ coïncide avec son bord inférieur. À la hauteur $y$, une bande horizontale d’épaisseur $dy$ a une surface $40\,dy$. Par conséquent

$$
S_z=\int_0^{60}40y\,dy
=40\,\frac{60^2}{2}\,\mathrm{mm^3}
=72\,000\,\mathrm{mm^3}.
$$

::struttura{riferimento=0 poligoni="0,0 40,0 40,60 0,60" linee="0,31 40,31;0,35 40,35" frecce="0,0,54,0,z;0,0,0,72,y" quote="0 60,40 60,40 mm,-8;40 0,40 60,60 mm,9" titolo="Une bande horizontale dans le rectangle"}

Si l’origine monte par $30\,\mathrm{mm}$, la coordonnée de la bande devient $y-30\,\mathrm{mm}$. Puisque la surface est $2\,400\,\mathrm{mm^2}$, le moment statique du nouvel axe est $72\,000-30\cdot2\,400=0$, dans $\mathrm{mm^3}$. La section transversale est la même. Seule la position de l’axe de référence a changé.
:::

:::esempio{titolo="Moment statique de la seule partie supérieure"}
Considérer un rectangle de largeur $20\,\mathrm{mm}$ et de hauteur $100\,\mathrm{mm}$ centré à l’origine. Le moment statique de la section transversale entière autour de $z$ est zéro. Si l’intégration est limitée à $y\geq30\,\mathrm{mm}$, la partie a la surface $20\cdot20=400\,\mathrm{mm^2}$ et la hauteur moyenne $40\,\mathrm{mm}$. Son moment statique est donc $16\,000\,\mathrm{mm^3}$. Dans le chapitre sur le problème de Saint-Venant, la formule de cisaillement Jourawski utilise précisément ce moment statique d’un côté d’une coupe.

::struttura{riferimento=0 poligoni="-10,30 10,30 10,50 -10,50" linee="-10,-50 10,-50 10,50 -10,50 -10,-50" frecce="0,0,22,0,z;0,0,0,64,y" quote="-10 0,-10 30,30 mm,-8;10 -50,10 50,100 mm,22" titolo="La surface grisée sert au calcul du moment statique"}
:::

:::esempio{titolo="Semelles et âme d’un profilé laminé"}
L’âme sépare les deux semelles. Dans la section idéale, les semelles sont loin de l’axe passant par le centre de gravité parallèle à eux. Le carré de cette distance entre dans le calcul du moment quadratique autour de cet axe.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/profilo-h.webp" alt="Vue de bout d’une section en acier H avec deux semelles et une âme centrale" width="1211" height="1024" loading="lazy" decoding="async"><figcaption>Semelles et âme d’un profilé laminé. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Balk6.jpg">Anders Lagerås</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>.</figcaption></figure>
:::

## Centre de gravité et symétrie

:::definizione{#coordinate-baricentro titolo="Coordonnées du centre de gravité"}
Le **centre de gravité** $G$ est le point dont les coordonnées sont les moyennes pondérées par aire des coordonnées de tous les points de la section transversale. Pour une partie de l’aire positive,

$$
z_G=\frac{S_y}{A},
\qquad
y_G=\frac{S_z}{A}.
$$

Cette définition décrit la répartition géométrique du matériau. Si le corps a une masse volumique uniforme, le centre de gravité de sa section transversale coïncide avec le centre de masse de la lamina correspondante. Si la section est constituée de plusieurs matériaux, les moyennes pondérées en masse et pondérées en fonction de la surface peuvent différer.

Le moment statique autour d’un axe parallèle à $z$ et passant par $G$ est zéro, parce que $\int_A(y-y_G)\,dA=S_z-Ay_G=0$. Le même raisonnement s’applique à l’axe parallèle à $y$. Cette propriété fournit un moyen de vérifier les coordonnées centre de gravité en utilisant les moments statiques des pièces individuelles.
:::

:::osservazione{#simmetria-sezioni titolo="Le centre de gravité appartient à tout axe de symétrie"}
Si la réflexion sur une droite laisse la section transversale inchangée, chaque élément de surface d’un côté a une contrepartie identique à la même distance de l’autre côté. Leurs moments statiques sur la droite annulent par paire. Le centre de gravité se trouve donc sur la droite de symétrie. Deux droites de symétrie distinctes entre les deux axes déterminent les deux coordonnées de $G$.

Dans une section en T avec une semelle centrée, l’axe vertical est une droite de symétrie et fixe donc la coordonnée horizontale. La coordination verticale dépend des surfaces de l’âme et de la semelle et des hauteurs de leurs centres de gravité. Dans un annulaire concentrique, chaque diamètre passe par le centre. Le centre est donc le centre de gravité de l’annulaire même s’il est dans le trou.

::struttura{riferimento=0 cerchi="0,0,30;0,0,17,foro" frecce="0,0,42,0,z;0,0,0,42,y" punti="0,0,G,baricentro" titolo="Le centre de gravité de la couronne coïncide avec le centre du trou"}
:::

## Addition et soustraction d’aires

::::teorema{#baricentro titolo="Centre de gravité d’une section composée"}
Soit $A$ soit une section assemblée à partir de parties élémentaires dont les surfaces et les centres de gravité sont connus. Les parties solides peuvent partager les limites. S’ils se chevauchent sur une région de surface positive, soustrayez l’intersection qui a été comptée deux fois. Si $A_i$ est la surface signée de la partie $i$ et $(z_i,y_i)$ sont ses coordonnées centres de gravité, alors

$$
A=\sum_i A_i,
\qquad
z_G=\frac{\sum_i A_i z_i}{\sum_i A_i},
\qquad
y_G=\frac{\sum_i A_i y_i}{\sum_i A_i}.
$$

Utiliser une aire négative pour un trou situé entièrement à l’intérieur de la limite extérieure. Les coordonnées du centre du trou conservent leurs propres signes. Le signe de l’aire représente l’enlèvement de la région, tandis que les signes des coordonnées indiquent sa position par rapport à l’origine.

:::dimostrazione
Calculer séparément la surface et le moment statique. Ajouter les intégrales de $1$ sur les pièces solides et les soustraire sur les pièces enlevées. Les intégrales de $y$ sont ajoutées ou soustraites pour la même raison. Pour chaque partie, le moment statique équivaut à sa surface multipliée par sa hauteur moyenne. Ainsi, $S_z=\sum_i A_i y_i$. La division par l’aire nette $\sum_i A_i$ donne $y_G$. L’intégration de $z$ donne l’expression de $z_G$.
:::
::::

:::esempio{titolo="Âme et semelle d’une section en T"}
Une âme de largeur $20\,\mathrm{mm}$ et de hauteur $80\,\mathrm{mm}$ supporte une semelle centrée de largeur $100\,\mathrm{mm}$ et d’épaisseur $20\,\mathrm{mm}$. Placez l’origine à la base de l’âme. Les aires de l’âme et de la semelle sont respectivement $1\,600$ et $2\,000\,\mathrm{mm^2}$. Leurs centres de gravité sont $40$ et $90\,\mathrm{mm}$. Par conséquent

$$
y_G=\frac{1\,600\cdot40+2\,000\cdot90}{3\,600}\,\mathrm{mm}
=\frac{610}{9}\,\mathrm{mm}\simeq67.78\,\mathrm{mm}.
$$

Le résultat se situe entre $40$ et $90\,\mathrm{mm}$ et est plus proche du centre de gravité de la semelle, qui a la plus grande surface. Par symétrie, $z_G=0$.

::struttura{riferimento=0 poligoni="-10,0 10,0 10,80 50,80 50,100 -50,100 -50,80 -10,80" tratteggi="-10,80 10,80" punti="0,40,G_a,centro;0,90,G_b,centro;0,67.778,G,baricentro" frecce="0,0,64,0,z;0,0,0,113,y" quote="-50 100,50 100,100 mm,-23;10 0,10 80,80 mm,11" titolo="Centres de gravité de l’âme, de la semelle et de la section entière"}
:::

:::esempio{titolo="Trou situé sous le centre de gravité de la section pleine"}
Un rectangle de mesure $80\times60\,\mathrm{mm}$ contient un trou carré de côté $20\,\mathrm{mm}$ centré sur $(30,20)\,\mathrm{mm}$. L’origine est située en bas à gauche. Le centre de gravité du rectangle solide est à la hauteur $30\,\mathrm{mm}$, et sa surface est $4\,800\,\mathrm{mm^2}$. Le trou enlève une aire de $400\,\mathrm{mm^2}$ à la hauteur $20\,\mathrm{mm}$. Cela donne

$$
y_G=\frac{4\,800\cdot30-400\cdot20}{4\,800-400}\,\mathrm{mm}
=\frac{340}{11}\,\mathrm{mm}.
$$

Pour établir la direction du déplacement, utilisez le centre du rectangle externe comme référence. Par rapport à ce point, l’aire enlevée par le trou avait une hauteur négative. En retranchant sa contribution négative, on obtient un moment statique positif pour l’aire restante. Son centre de gravité se trouve donc au-dessus du centre du rectangle extérieur.

::struttura{riferimento=0 poligoni="0,0 80,0 80,60 0,60" fori="20,10 40,10 40,30 20,30" punti="30,20,C,centro;40.909,30.909,G,baricentro" frecce="0,0,95,0,z;0,0,0,71,y" quote="0 60,80 60,80 mm,-8;80 0,80 60,60 mm,9" titolo="La surface retirée se trouve sous le centre géométrique du contour extérieur"}
:::

## Moments quadratiques

:::definizione{#momenti-inerzia titolo="Moment quadratique par rapport à un axe"}
Le **moment quadratique** autour d’un axe pèse chaque élément de surface par le carré de sa distance par rapport à cet axe. Pour les deux axes de coordonnées,

$$
I_z=\int_A y^2\,dA,
\qquad
I_y=\int_A z^2\,dA.
$$

Comme la distance est carrée, les portions à distances égales des côtés opposés contribuent également. Ainsi, le moment statique autour d’un axe passant par le centre de gravité est zéro, tandis que le moment quadratique est positif. Son unité est $\mathrm{mm^4}$, car chaque contribution est une distance carrée multipliée par une surface.

Pour la même surface, le déplacement du matériel plus loin de l’axe augmente sa contribution au moment quadratique. Dans une section I, les deux semelles se trouvent à une certaine distance de l’axe passant par le centre de gravité horizontal. Leur contribution à $I_z$ dépend donc de la distance entre chaque centre de gravité à semelle et l’axe de la section entière. Cela explique également pourquoi la rotation d’un rectangle à travers $90^\circ$ peut changer substantiellement son moment quadratique autour d’un axe fixe.
:::

::::teorema{#inerzia-rettangolo titolo="Moments quadratiques d’un rectangle"}
Pour un rectangle avec $b$ latéral parallèle à $z$ et $h$ parallèle à $y$, les moments quadratiques autour des deux axes à travers son centre sont

$$
I_z=\frac{bh^3}{12},
\qquad
I_y=\frac{hb^3}{12}.
$$

La dimension cube est perpendiculaire à l’axe sur lequel le moment est calculé. Si $h$ est deux fois $b$, alors $I_z$ est quatre fois $I_y$.

:::dimostrazione
Diviser le rectangle en bandes horizontales de l’aire $b\,dy$ entre les hauteurs $-\dfrac h2$ et $\dfrac h2$. Puisque $y^2$ est pair, les deux moitiés contribuent également. Donc

$$
I_z=2b\int_0^{h/2} y^2\,dy
=2b\,\frac{\left(\frac h2\right)^3}{3}
=\frac{bh^3}{12}.
$$

Les bandes verticales de l’aire $h\,dz$ et une demi-largeur de $\dfrac b2$ donnent la deuxième formule.
:::
::::


:::esempio{titolo="Répartition de la matière dans une section en I"}
Une section I a une profondeur globale de $100\,\mathrm{mm}$. Les deux semelles sont de largeur $60\,\mathrm{mm}$ et de épaisseur $10\,\mathrm{mm}$. L’âme est épais de $12\,\mathrm{mm}$ et a une profondeur claire de $80\,\mathrm{mm}$. Par double symétrie, $G$ se trouve à l’intersection des droites horizontales et verticales. La section peut être formée à partir d’un rectangle mesurant $60\times100\,\mathrm{mm}$ en soustrayant deux régions rectangulaires de largeur $24\,\mathrm{mm}$ et de hauteur $80\,\mathrm{mm}$. Puisque les deux régions enlevées sont centrées à zéro hauteur, leurs moments quadratiques autour de leurs propres droites de centre horizontales suffisent pour le calcul sur l’axe horizontal.

$$
I_z=\frac{60\cdot100^3-2\cdot24\cdot80^3}{12}\,\mathrm{mm^4}
=2\,952\,000\,\mathrm{mm^4}.
$$

Pour l’axe vertical, il est plus facile d’ajouter les moments quadratiques des trois parties solides. L’âme et les deux semelles sont centrées sur la même droite verticale. Les deux semelles peuvent donc être traitées comme des rectangles identiques sur leurs axes passant par le centre de gravité, même si leurs centres de gravité sont à différentes hauteurs. Cela donne

$$
I_y=\frac{80\cdot12^3+2\cdot10\cdot60^3}{12}\,\mathrm{mm^4}
=371\,520\,\mathrm{mm^4}.
$$

::struttura{riferimento=0 poligoni="-30,-50 30,-50 30,-40 6,-40 6,40 30,40 30,50 -30,50 -30,40 -6,40 -6,-40 -30,-40" frecce="0,0,46,0,z;0,0,0,64,y" quote="-30 50,30 50,60 mm,-23;30 -50,30 50,100 mm,28;-6 -40,-6 40,80 mm,-34" titolo="Section en I à semelles identiques et âme centrée"}

Les positions des semelles par rapport à chaque axe expliquent la différence entre les deux secondes minutes. À propos de $z$, les semelles sont très éloignées verticalement et contribuent substantiellement en plus de l’âme. Environ $y$, l’épaisseur verticale des semelles apparaît comme un facteur linéaire, et toute l’âme est concentrée près de l’axe. Par rapport au rectangle extérieur solide, le matériau a été enlevé sur toute la profondeur de l’âme et sur une grande partie de la largeur. Le rapport entre la surface enlevée et le moment quadratique enlevé dépend donc du choix de l’axe.

Dans la méthode de soustraction, les deux vides ont une largeur combinée de $48\,\mathrm{mm}$. Dans la méthode d’ajout, l’âme a la largeur $12\,\mathrm{mm}$. Leur somme donne la largeur extérieure de $60\,\mathrm{mm}$, confirmant que les trois portions représentent toute la largeur à l’axe horizontal. Ce contrôle géométrique empêche l’épaisseur du réseau d’être utilisée dans le terme pour le vide.
:::

## Transport à un axe parallèle

::::teorema{#steiner titolo="Théorème de Huygens-Steiner"}
Soit $z_G$ soit l’axe horizontal à travers le centre de gravité $G$ d’une section. Un axe $z$ parallèle à $z_G$ se trouve à une distance de $d$. Le moment quadratique autour de $z$ est

$$
I_z=I_{z,G}+Ad^2,
$$

où $I_{z,G}$ est le moment quadratique de $z_G$. La même formule s’applique à toute autre paire d’axes parallèles. Pour une direction donnée, le moment quadratique est le plus petit autour de l’axe à travers le centre de gravité. Tout changement parallèle ajoute la contribution positive $Ad^2$.

:::dimostrazione
Mesurer la hauteur $\eta$ de chaque élément à partir de l’axe passant par le centre de gravité. Soit $d$ soit le déplacement signé de $z$ à l’axe passant par le centre de gravité. La hauteur par rapport à $z$ est de $y=\eta+d$. L’élargissement du carré dans l’intégrale donne

$$
\begin{aligned}
I_z
&=\int_A \eta^2\,dA+2d\int_A \eta\,dA+d^2\int_A dA\\[6pt]
&=I_{z,G}+Ad^2.
\end{aligned}
$$

L’intégrale de $\eta$ est le moment statique autour de l’axe passant par le centre de gravité et est zéro. La direction du déplacement n’apparaît que dans ce terme linéaire qui disparaît. Le carré de la distance reste donc.
:::
::::

:::esempio{titolo="Moment quadratique d’un rectangle par rapport à un bord"}
Un rectangle de largeur $30\,\mathrm{mm}$ et de hauteur $40\,\mathrm{mm}$ a une surface $1\,200\,\mathrm{mm^2}$. Son moment quadratique autour de son axe passant par le centre de gravité horizontal est $160\,000\,\mathrm{mm^4}$. Le bord inférieur est une distance $20\,\mathrm{mm}$ par rapport à cet axe. Ainsi

$$
I_z=160\,000+1\,200\cdot20^2
=640\,000\,\mathrm{mm^4}.
$$

L’intégration directe sur le rectangle donne $30\displaystyle\int_0^{40}y^2\,dy=640\,000$, en $\mathrm{mm^4}$. Les deux calculs utilisent la même géométrie avec des références différentes. Le premier transfère le moment quadratique centroïdal à un axe parallèle. La seconde mesure toutes les hauteurs du bord inférieur.

::struttura{riferimento=0 poligoni="0,0 30,0 30,40 0,40" tratteggi="-7,20 41,20" etichette="46,20,z_G" frecce="0,0,49,0,z;0,0,0,52,y" quote="30 0,30 20,20 mm,10" titolo="Axe du bord inférieur et axe parallèle passant par le centre de gravité"}
:::

:::osservazione{titolo="Transport des contributions d’une section creuse"}
Pour une section composite, toutes les contributions doivent se référer à un axe commun. Transporter chaque moment quadratique central sur cet axe, puis ajouter les contributions des parties pleines et soustraire celles des parties évidées. Pour un trou excentrique de la surface positive $A_f$ dont le centre de gravité est une distance $d_f$ de l’axe commun, soustrayez $I_{z,f,G}+A_f d_f^2$. Si le trou est centré sur l’axe, la distance $d_f$ est zéro, ne laissant que le terme centroidal. Ce calcul distingue l’effet de la forme du trou de celui de sa position.
:::

## Produit d’inertie

:::definizione{#prodotto-inerzia titolo="Produit d’inertie et signes dans les quatre quadrants"}
Le calcul des moments quadratiques par rapport à des axes inclinés fait aussi intervenir les produits des deux coordonnées. Le **produit d’inertie** est

$$
I_{yz}=\int_A yz\,dA.
$$

Dans le cadre de la convention utilisée ici, le produit est positif si les quadrants où $y$ et $z$ ont le même signe contribuent davantage. Il est négatif si les quadrants où leurs signes diffèrent contribuent davantage. Son unité est $\mathrm{mm^4}$.

Si la section transversale est symétrique autour de l’axe $y$, chaque point $(z,y)$ a un équivalent $(-z,y)$ avec le même élément de surface. Les deux parties fournissent des produits de signes opposés. Ainsi, $I_{yz}=0$. Il en va de même pour la symétrie autour de $z$. Dans les deux cas, choisissez les axes passant par le centre de gravité le long de l’axe de symétrie et perpendiculairement à celui-ci.
:::

::::teorema{#trasporto-prodotto titolo="Transport du produit d’inertie à des axes parallèles"}
Soit $G=(z_G,y_G)$ soit le centre de gravité de la section du système de coordonnées donné. Si $I_{yz,G}$ indique le produit d’inertie sur les axes parallèles à travers $G$, alors

$$
I_{yz}=I_{yz,G}+Ay_Gz_G.
$$

Le terme de transfert dépend du quadrant contenant $G$. Pour une section composite, appliquer la formule séparément à chaque partie, en mesurant toutes les coordonnées centres de gravité dans le même portique.

:::dimostrazione
Écrire $y=\eta+y_G$ et $z=\zeta+z_G$, où $\eta$ et $\zeta$ sont des coordonnées centroïdales. Leur produit contient quatre termes. L’intégration de $\eta\zeta$ donne $I_{yz,G}$. Les termes $z_G\eta$ et $y_G\zeta$ ont des intégrales zéro parce que les moyennes de $\eta$ et $\zeta$ sur la section sont zéro. Le terme constant $y_Gz_G$ donne $Ay_Gz_G$.
:::
::::

:::esempio{titolo="Signe du produit d’inertie d’une cornière"}
Un angle de jambe égale a une longueur extérieure de jambe de $60\,\mathrm{mm}$ et d’épaisseur de $10\,\mathrm{mm}$. Diviser-le en un rectangle horizontal et la partie verticale au-dessus. Par rapport à $G$, le centre de gravité du premier rectangle se trouve à droite et en bas, et celui du second se trouve à gauche et en haut. Chaque rectangle a un produit centroïdal zéro d’inertie. Les deux conditions de transfert sont donc négatives. Pour les axes passant par le centre de gravité parallèles aux jambes, le produit de l’inertie de l’angle est négatif.

::struttura{riferimento=0 poligoni="0,0 60,0 60,10 10,10 10,60 0,60" tratteggi="0,10 10,10" punti="30,5,G_a,centro;5,35,G_b,centro;18.636,18.636,G,baricentro" frecce="18.636,18.636,74,18.636,z_G;18.636,18.636,18.636,71,y_G" titolo="Centres de gravité des deux parties en quadrants avec un produit à coordonnées négatives"}
:::

## Rotation et axes principaux

::::teorema{#rotazione-assi titolo="Moment quadratique par rapport à un axe après rotation"}
Considérer un système de coordonnées centroïdales dans le plan $(z,y)$. L’axe $z^\prime$ est obtenu en tournant $z$ vers $y$ par un angle $\theta$. Les coordonnées du point dans le nouveau système sont $y^\prime=y\cos\theta-z\sin\theta$ et $z^\prime=z\cos\theta+y\sin\theta$. Le moment quadratique de $z^\prime$ est

$$
I_{z^\prime}
=I_z\cos^2\theta+I_y\sin^2\theta
-2I_{yz}\sin\theta\cos\theta.
$$

La formule donne $I_z$ pour $\theta=0$ et $I_y$ pour $\theta=90^\circ$. Le signe du terme croisé dépend à la fois de la direction de rotation et de la convention de signe pour $I_{yz}$.

:::dimostrazione
La distance signée de $z^\prime$ est la coordonnée $y^\prime$. En articulant son expression et son intégration, les termes en $y^2$ et $z^2$ donnent les moments $I_z$ et $I_y$. Deux fois le produit de $y\cos\theta$ et $-z\sin\theta$ donne la contribution $-2I_{yz}\sin\theta\cos\theta$. La même procédure, intégrant $y^\prime z^\prime$, donne

$$
I_{y^\prime z^\prime}
=I_{yz}\cos(2\theta)
+\frac{I_z-I_y}{2}\sin(2\theta).
$$
:::
::::

:::esempio{titolo="Rotation dans le plan d’un rectangle"}
Pour un rectangle de largeur $80\,\mathrm{mm}$ et de hauteur $40\,\mathrm{mm}$, la symétrie fait le produit de l’inertie zéro. Comme $I_y=4I_z$, une rotation de $30^\circ$ de $z$ vers $y$ donne $I_{z^\prime}=\dfrac34 I_z+\dfrac14 I_y=\dfrac74 I_z$. Le résultat est plus proche du moment quadratique autour de l’axe horizontal parce que les poids carrés de le cosinus qui contribuent de trois quarts.

::struttura{riferimento=0 poligoni="-40,-20 40,-20 40,20 -40,20" frecce="0,0,57,0,z;0,0,0,34,y;0,0,48,27.713,z′" quote="-40 -20,40 -20,80 mm,8;40 -20,40 20,40 mm,26" titolo="Rectangle avec un axe incliné de 30° par rapport à z"}
:::

::::teorema{#assi-principali titolo="Axes principaux et moments quadratiques principaux"}
Les **axes principaux** sont des axes passant par le centre de gravité orthogonaux pour lesquels le produit de l’inertie disparaît. Les moments quadratiques autour de ces deux axes sont le maximum et le minimum sur tous les axes passant par le centre de gravité. Leurs valeurs sont :

$$
I_{\max,\min}=\frac{I_y+I_z}{2}
\pm\sqrt{\left(\frac{I_y-I_z}{2}\right)^2+I_{yz}^2}.
$$

Pour trouver les directions, résoudre $I_{y^\prime z^\prime}=0$ et remplacer l’angle par l’expression de $I_{z^\prime}$ pour déterminer la valeur qu’il donne. Si $I_y=I_z$ et $I_{yz}=0$, chaque paire d’axes passant par le centre de gravité orthogonaux est principale.

:::dimostrazione
Réécrire la formule de rotation en termes de double angle. La partie variable est une combinaison de la sinus et de le cosinus de $2\theta$,

$$
I_{z^\prime}-\frac{I_y+I_z}{2}
=\frac{I_z-I_y}{2}\cos(2\theta)-I_{yz}\sin(2\theta).
$$

Le maximum de cette combinaison est la racine carrée de la somme des coefficients carrés. Son minimum est le négatif de cette valeur. Si la racine carrée est positive, les deux directions diffèrent par $90^\circ$. De plus, la dérivée par rapport à $\theta$ est $-2I_{y^\prime z^\prime}$. Le produit de l’inertie disparaît donc précisément dans le sens stationnaire.
:::
::::

## Moment polaire et rayons de giration

:::definizione{#momento-polare titolo="Moment quadratique polaire"}
Le **moment quadratique polaire** $I_p$ sur l’origine est l’intégrale de la distance carrée de l’origine. Puisque cette distance carrée est $y^2+z^2$,

$$
I_p=\int_A(y^2+z^2)\,dA=I_y+I_z.
$$

Cette somme est invariante lorsque les axes tournent à peu près de la même origine. Pour un annulaire concentrique avec rayon intérieur $r$ et rayon extérieur $R$, un mince anneau de rayon $\rho$ et d’épaisseur $d\rho$ a une surface $2\pi\rho\,d\rho$. Chaque point de l’anneau est à la même distance $\rho$ du centre. Il s’ensuit que

$$
I_p=2\pi\int_r^R\rho^3\,d\rho
=\frac{\pi}{2}(R^4-r^4).
$$

Comme un annulaire a le même moment quadratique environ chaque diamètre, $I_y=I_z=\dfrac{I_p}{2}$. Pour les sections circulaires, le moment polaire entre dans le calcul de la torsion. Pour les autres formes, la constante de torsion doit être obtenue à partir du modèle de torsion Saint-Venant pour cette section transversale.
:::

:::definizione{#raggio-inerzia titolo="Rayon de giration par rapport à un axe"}
Le **rayon de giration** $\rho_z$ est la distance par rapport à l’axe où la surface $A$ entière pourrait être concentrée pour donner le même moment quadratique $I_z$. L’identité $A\rho_z^2=I_z$ donne

$$
\rho_z=\sqrt{\frac{I_z}{A}}.
$$

Le résultat est une longueur. La surface d’une section est la même pour les deux axes principaux, de sorte que le moment quadratique plus petit correspond aussi au rayon plus petit de la gyration. Lorsque les conditions de fin sont les mêmes dans les deux plans de flambement, c’est la première direction à examiner dans le chapitre sur la stabilité. Si les contraintes diffèrent, il faut aussi comparer les longueurs de flambement effectives dans les deux avions.
:::

## Modules de flexion aux fibres extrêmes et vérification des unités

:::definizione{#modulo-resistente titolo="Module de flexion élastique"}
Soit $z_G$ soit un axe principal horizontal. Soient $c_{\mathrm{sup}}$ et $c_{\mathrm{inf}}$ soient les distances positives des fibres supérieures et inférieures de cet axe. Les deux **modules de flexion élastiques** sont

$$
W_{\mathrm{sup}}=\frac{I_z}{c_{\mathrm{sup}}},
\qquad
W_{\mathrm{inf}}=\frac{I_z}{c_{\mathrm{inf}}}.
$$

Si la section est symétrique autour de $z_G$, les deux fibres extrêmes sont également éloignées et leurs modules de flexion sont égaux. Pour une section asymétrique, la fibre la plus éloignée a le module de flexion plus petite. La formule de flexure, discutée dans le chapitre sur le problème de Saint-Venant, utilise le module de flexion pour la fibre à l’étude. Le module de flexion est mesuré en $\mathrm{mm^3}$ car il s’agit d’un moment quadratique en $\mathrm{mm^4}$ divisé par une distance en $\mathrm{mm}$.
:::

:::esempio{titolo="Distances aux fibres extrêmes de la section en T"}
Pour la section T avec la profondeur globale $100\,\mathrm{mm}$ et la hauteur du centre de gravité $\dfrac{610}{9}\,\mathrm{mm}$, les distances sont $c_{\mathrm{inf}}=\dfrac{610}{9}\,\mathrm{mm}$ et $c_{\mathrm{sup}}=\dfrac{290}{9}\,\mathrm{mm}$. Le même $I_z$ apparaît dans les deux rapports. Donc $\dfrac{W_{\mathrm{sup}}}{W_{\mathrm{inf}}}=\dfrac{61}{29}$. Cette comparaison peut être faite dès que $G$ est connu, avant de calculer le moment quadratique.

::struttura{riferimento=0 poligoni="-10,0 10,0 10,80 50,80 50,100 -50,100 -50,80 -10,80" tratteggi="-54,67.778 54,67.778" punti="0,67.778,G,baricentro" frecce="0,0,68,0,z;0,0,0,114,y" quote="50 67.778,50 100,c_sup,13;50 0,50 67.778,c_inf,13" titolo="Différentes distances entre les fibres extrêmes et l’axe passant par le centre de gravité"}
:::

:::osservazione{#scala-sezioni titolo="Similitude géométrique et conversion d’unités"}
Si toutes les dimensions linéaires d’une section sont multipliées par $\lambda>0$, sa surface est multipliée par $\lambda^2$. Chaque moment statique est multiplié par $\lambda^3$ parce qu’une surface est pondérée par une puissance de distance. Chaque seconde moment est multiplié par $\lambda^4$ parce que la distance est carrée. Le module de flexion est multiplié par $\lambda^3$ et le rayon de giration par $\lambda$. Ces lois de calibrage s’appliquent lorsque les axes correspondants sont comparés dans les deux géométries.

Les mêmes puissances régissent les conversions unitaires. Comme $1\,\mathrm{cm}=10\,\mathrm{mm}$, il s’ensuit que $1\,\mathrm{cm^4}=10^4\,\mathrm{mm^4}$. Par exemple, $864\,\mathrm{cm^4}$ est équivalent à $8.64\cdot10^6\,\mathrm{mm^4}$. Si une surface ou une longueur doit être utilisée avec des dimensions en millimètres, convertissez-la avant d’appliquer le théorème de Huygens-Steiner. Les deux termes en $I_{z,G}+Ad^2$ seront ensuite exprimés dans les mêmes unités.
:::
