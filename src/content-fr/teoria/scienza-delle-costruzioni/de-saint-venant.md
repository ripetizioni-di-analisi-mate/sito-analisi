---
titolo: "Problème de Saint-Venant"
sommario: "Calculer les contraintes dans des poutres prismatiques soumises à un effort normal, à la flexion, au cisaillement ou à la torsion. Étudier les sections pleines, creuses et à parois minces."
---

## Des efforts intérieurs et des moments aux contraintes

:::definizione{#sezione-prismatica titolo="Poutres prismatiques et efforts résultants dans une section"}
Dans une poutre prismatique, les sections droites conservent la même forme et la même orientation tout au long de l’axe. On note $x$ la coordonnée longitudinale. Dans le plan de la section, orienter l’axe des $y$ vers le haut et celui des $z$ vers l’observateur, l’origine étant le centre de gravité $G$. Ces axes forment un repère direct. Sur les vues en coupe, les flèches indiquent directement les sens positifs des axes de coordonnées.

Sur la face de normale positive $x$, le vecteur contrainte possède une composante normale $\sigma_x$ et deux composantes tangentielles $\tau_{xy}$ et $\tau_{xz}$ dirigées respectivement selon $y$ et $z$. En intégrant chacune de ces composantes sur l’aire $A$, on obtient la résultante des forces. Le vecteur position du point d’application de chaque force élémentaire a pour origine $G$. Le moment résultant est donc l’intégrale du produit vectoriel de ce vecteur position par la force.

$$
\begin{aligned}
N &= \int_A \sigma_x\,\mathrm dA,\\[4pt]
M_z &= -\int_A y\,\sigma_x\,\mathrm dA,\\[4pt]
M_y &= \int_A z\,\sigma_x\,\mathrm dA,\\[4pt]
M_t &= \int_A(y\tau_{xz}-z\tau_{xy})\,\mathrm dA.
\end{aligned}
$$

On compte l’effort normal $N$ positivement en traction. Le moment fléchissant $M_z$ est positif lorsqu’il met les fibres inférieures en traction. Le sens positif du moment de torsion $M_t$ est donné par la règle de la main droite autour de $x$. Ces relations peuvent également être utilisées pour vérifier un champ de contrainte. Si le champ est correct, l’intégration de ses contraintes récupère les forces et moments internes spécifiés.
:::

:::osservazione{#principio-saint-venant titolo="Principe de Saint-Venant"}
Considérer un prisme homogène et linéairement élastique avec une surface latérale sans traction et des charges appliquées à ses extrémités. Deux distributions de charge sur le même extrémité sont statiquement équivalentes si elles ont la même force et le même moment résultant autour d’un point. Leur différence est donc une charge auto-équilibre. Le champ de contrainte causé par cette différence se désintègre avec la distance de la région chargée. La distance requise dépend de la géométrie et de la façon dont la charge est transmise.

::struttura{nodi="A,0,0,-;B,7,0,-" poligoni="0,-0.65 7,-0.65 7,0.65 0,0.65" tratteggi="1.2,-0.65 1.2,0.65;5.8,-0.65 5.8,0.65" forze="0 0.35,-0.45,0;0 0,-0.45,0;0 -0.35,-0.45,0;7 0,1.35,0,N" etichette="3.5,1.05,loin des extrémités" titolo="Charges finales et région dans laquelle la répartition des contraintes est examinée"}

Une le tirant maintenue dans une poignée reçoit une charge par des régions de contact concentrées. Une liaison identique avec une traction répartie sur toute son extrémité reçoit le même résultat d’une manière différente. Les contraintes des deux modèles diffèrent près de la poignée. Loin de la fin, une distribution uniforme représente la liaison en traction concentrique.

Les trous, les encoches et les changements brusques de section transversale provoquent également des perturbations locales. La contrainte nominale de la poutre fournit la référence pour évaluer l’effet d’un détail. Au détail lui-même, un modèle qui représente sa géométrie est nécessaire.
:::

:::esempio{titolo="Section transversale d’un élément en acier"}
Dans ce type de section transversale, les semelles et les bandes ont des largeurs différentes lorsqu’elles sont montrées à la même échelle. Dans la formule de cisaillement Jourawski, la largeur locale est la largeur de l’élément entrecoupé par la coupe. Le moment statique est calculé pour la partie de la section transversale séparée par cette coupe.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/profilo-h.webp" alt="Vue de bout d’une section en acier montrant ses semelles et son bandeau" width="1211" height="1024" loading="lazy" decoding="async"><figcaption>Section transversale d’un élément en acier. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Balk6.jpg">Anders Lagerås</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>.</figcaption></figure>
:::

## Traction et compression centrées

::::teorema{#sforzo-normale-centrato titolo="Contrainte et déformation axiales"}
Pour un prisme isotrope homogène, linéairement élastique, avec une surface latérale libre, soumis à un effort normal concentrique $N$, la contrainte normale loin des extrémités est $\sigma_x=\dfrac{N}{A}$. Si $E$ est le module de Young et $L$ la longueur du segment, la déformation longitudinale est $\varepsilon_x=\dfrac{N}{EA}$ et la longueur change $\Delta L=\dfrac{NL}{EA}$, à condition que $N$, $E$ et $A$ soient constants.

:::dimostrazione
La distribution uniforme satisfait l’équilibre local car tous ses dérivées disparaissent. La surface latérale est exempte de traction parce que les contraintes normales transversales et de cisaillement disparaissent. La force résultante est $\sigma_x A$. Les moments qui en résultent disparaissent parce que les moments statiques autour des axes passant par le centre de gravité sont zéro. La loi de Hooke donne alors $\varepsilon_x=\dfrac{\sigma_x}{E}$. L’intégration de la déformation constante le long du segment donne $\Delta L$.
:::
::::

:::esempio{titolo="Allongement et contraction transversale"}
Une le tirant de section rectangulaire avec les côtés $30\,\mathrm{mm}$ et $40\,\mathrm{mm}$ et la longueur $1\,200\,\mathrm{mm}$ porte une force de traction de $48\,\mathrm{kN}$. Le module de Young est $200\,000\,\mathrm{MPa}$ et le coefficient de Poisson est $\nu=0.30$. La contrainte vaut $\dfrac{48\,000}{1\,200}\,\mathrm{MPa}=40\,\mathrm{MPa}$ et la déformation axiale vaut $2\cdot10^{-4}$. Le changement de longueur est donc $0.24\,\mathrm{mm}$.

::struttura{nodi="A,0,0,-;B,8,0,-" poligoni="0,-0.5 8,-0.5 8,0.5 0,0.5" forze="A,-1.45,0,N;B,1.45,0,N" quote="A,B,1 200 mm,0.95" titolo="Tirant prismatique soumis à une traction centrée"}

Comme les contraintes transversales sont nulles, la loi isotrope de Hooke donne $\varepsilon_y=\varepsilon_z=-\nu\varepsilon_x$. Le côté mesurant initialement $40\,\mathrm{mm}$ raccourcit par $0.0024\,\mathrm{mm}$. Le changement latéral est donc faible par rapport à l’allongement axial, bien qu’il fasse partie de l’état de la déformation tridimensionnelle.

Le même calcul s’applique à la compression concentrique avec $N<0$. Si la partie est mince, sa configuration droite devient instable à une charge qui dépend de sa rigidité flexurale et de ses contraintes d’extrémité. Cette condition est traitée dans l’analyse de stabilité élastique.
:::

## Flexion droite et formule de Navier<span id="pendus-autour-dun-axe-principal-et-de-la-formule-de-flexion"></span>

::::teorema{#navier titolo="Formule de Navier en flexion"}
Considérer une poutre prismatique homogène et linéairement élastique. Les axes $y$ et $z$ sont les principaux axes passant par le centre de gravité. Si seulement $N$ et $M_z$ agissent, la contrainte est

$$
\sigma_x(y)=\frac{N}{A}-\frac{M_z y}{I_z},
\qquad
I_z=\int_A y^2\,\mathrm dA.
$$

:::dimostrazione
Commencez par la déformation longitudinale des fibres. En flexion pure, les sections peuvent tourner tout en restant plan, et la déformation axiale varie linéairement avec $y$. Sous la convention de signe utilisée ici, un moment positif raccourcit les fibres à des hauteurs positives. Soit $\varepsilon_0$ soit la déformation axiale au centre de gravité et $\kappa$ le coefficient indiquant le gradient de déformation. Puis $\varepsilon_x=\varepsilon_0-\kappa y$. Comme le matériau est homogène et linéairement élastique, la contrainte est de $E(\varepsilon_0-\kappa y)$.

L’intégrale du terme linéaire dans $y$ disparaît parce que l’axe est centroïdal. Donc $N=EA\varepsilon_0$. Dans le moment de $z$, le terme constant ne fait aucune contribution et le terme linéaire donne $M_z=EI_z\kappa$. La substitution de ces deux expressions donne la formule.
:::

Si $N=0$ et $M_z\ne0$, l’axe neutre est $y=0$. Pour $M_z>0$, la fibre supérieure est en compression et la fibre inférieure en traction. Dans une section transversale sans symétrie autour de $z$, les normes de contrainte aux deux fibres extrêmes peuvent différer parce que leurs distances de $z$ diffèrent.
::::

:::esempio{titolo="Contraintes dans les fibres extrêmes d’une section rectangulaire"}
Une section transversale de largeur $60\,\mathrm{mm}$ et de profondeur $100\,\mathrm{mm}$ a $I_z=\dfrac{60\cdot100^3}{12}\,\mathrm{mm^4}=5\cdot10^6\,\mathrm{mm^4}$. Le module de flexion est égal à $I_z$ divisé par la distance à la fibre extrême, ici $W_z=100\,000\,\mathrm{mm^3}$. Avec $M_z=2\,\mathrm{kN\,m}$, la contrainte supérieure est $-20\,\mathrm{MPa}$ et la contrainte inférieure est $20\,\mathrm{MPa}$.

::grafico{curve="t,-0.4*t,-50,50" xmin=-55 xmax=55 ymin=-25 ymax=25 nomi="y,σ" legenda="\sigma_x=-0.4y\quad(y\ \text{en mm},\ \sigma_x\ \text{en MPa})" punti="-50,20;0,0;50,-20" titolo="Répartition normale des contraintes dans une section rectangulaire"}

L’ajout d’une force de compression concentrique de $30\,\mathrm{kN}$ à la même section donne une contribution $\dfrac{N}{A}$ égale à $-5\,\mathrm{MPa}$. La pente du diagramme de contrainte est inchangée, mais chaque ordre diminue de $5\,\mathrm{MPa}$. L’axe neutre se déplace à la hauteur $-12.5\,\mathrm{mm}$. Plus de la moitié de la profondeur de la section est maintenant en compression.
:::

## Flexion déviée et compression excentrée

:::teorema{#flessione-deviata titolo="Flexion autour de deux axes principaux"}
En superposant les flexions autour des deux axes principaux centraux $y$ et $z$, on obtient une contrainte normale qui est une fonction affine des coordonnées dans la section

$$
\sigma_x(y,z)=\frac{N}{A}-\frac{M_z y}{I_z}+\frac{M_y z}{I_y},
\qquad
I_y=\int_A z^2\,\mathrm dA.
$$

Le signe du terme dans $z$ découle de la définition $M_y=\int_A z\sigma_x\,\mathrm dA$. Puisque les axes sont principaux, $\int_A yz\,\mathrm dA=0$. Chaque terme de flexion ne produit donc que son propre moment. Réglez $\sigma_x=0$ pour trouver l’axe neutre. Cette droite peut se trouver en dehors de la section si la contribution uniforme est suffisamment importante pour que toutes les contraintes aient le même signe.

::struttura{poligoni="-20,-30 20,-30 20,30 -20,30" tratteggi="-20,-20 20,20" frecce="-25,0,25,0,z;0,-35,0,35,y" punti="20,15,P" quote="-20 -30,20 -30,40 mm,5;20 -30,20 30,60 mm,13" riferimento=0 titolo="Axe neutre incliné et point P dans la section"}

Par exemple, avec $N=0$, $I_z=720\,000\,\mathrm{mm^4}$, $I_y=320\,000\,\mathrm{mm^4}$, $M_z=1.44\,\mathrm{kN\,m}$ et $M_y=0.64\,\mathrm{kN\,m}$, les deux coefficients ont des grandeurs égales. L’axe neutre est donc $y=z$. Au point $P$ avec $y=15\,\mathrm{mm}$ et $z=20\,\mathrm{mm}$, la contrainte est $-30\,\mathrm{MPa}+40\,\mathrm{MPa}=10\,\mathrm{MPa}$. Pour une section polygonale, l’extrémité de cette fonction d’affine se produit aux sommets, car la contrainte varie linéairement sur chaque segment de ligne reliant deux points.
:::

:::osservazione{titolo="Calculs dans des axes non principaux passant par le centre de gravité"}
Pour une section d’angle, les axes passant par le centre de gravité parallèles aux jambes ont généralement un produit d’inertie non nul. Une approche consiste à tourner vers les axes principaux et à résoudre le moment présent dans ce système de coordination. Ou bien, écrivez directement $\sigma_x=\dfrac{N}{A}+a y+b z$ et déterminez les coefficients $a$ et $b$ ensemble. Si $I_{yz}=\int_A yz\,\mathrm dA$, les conditions du moment deviennent

$$
\begin{cases}
a I_z+b I_{yz}=-M_z,\\
a I_{yz}+b I_y=M_y.
\end{cases}
$$

Le terme $I_{yz}$ combine les deux équations. Pour une section transversale d’aire positive s’étendant dans deux directions, l’inégalité de Cauchy-Schwarz donne $I_y I_z>I_{yz}^2$. Le système a donc une solution unique. Pour les axes principaux, $I_{yz}=0$, de sorte que les coefficients peuvent être trouvés séparément et la formule de flexion asymétrique est récupérée. Les coordonnées auxquelles la contrainte est évaluée doivent se référer aux mêmes axes que les moments et les secondes moments de la surface.
:::

:::esempio{#nocciolo titolo="Compression excentrée et noyau central"}
Une force de compression de norme $P$ a une droite d’action par $y=e_y$, $z=e_z$. Le résultat axial est $N=-P$. Le transfert de la force au centre de gravité préserve les moments $M_z=Pe_y$ et $M_y=-Pe_z$. Pour un rectangle avec profondeur $h$ le long de $y$ et largeur $b$ le long de $z$, la contrainte maximale se produit au coin opposé au point d’application. La substitution de $I_z=\dfrac{Ah^2}{12}$ et $I_y=\dfrac{Ab^2}{12}$ donne

$$
\sigma_{\max}=\frac{P}{A}
\left(-1+\frac{6|e_y|}{h}+\frac{6|e_z|}{b}\right).
$$

::struttura{poligoni="-60,-90 60,-90 60,90 -60,90" linee="0,30 20,0 0,-30 -20,0 0,30" frecce="-75,0,75,0,z;0,-103,0,103,y" punti="10,15,P" riferimento=0 titolo="Mèche d’un rectangle de 120 mm et 180 mm"}

Le **er** est l’ensemble de points où une force de compression peut être appliquée tout en maintenant la compression dans toute la section. Pour un rectangle, c’est le losange défini par $\dfrac{6|e_y|}{h}+\dfrac{6|e_z|}{b}\le1$. Si l’excentricité est purement verticale, la condition se réduit à $|e_y|\le\dfrac{h}{6}$. Si la charge traverse un bord du losange, au moins un coin est soumis à une contrainte nulle. Une section sans résistance à la traction peut nécessiter un modèle de contact partiel si la droite d’action se trouve en dehors de la kern.
:::

## Effort tranchant et formule de Jourawski

::::teorema{#jourawski titolo="Flux de cisaillement et contrainte moyenne de cisaillement"}
Considérer une poutre prismatique mince symétrie autour de $y$ et soumis à un cisaillement vertical. Soit $V_y$ indiquer le résultat de cisaillement sur la face avec $x$ normal positif. Avec la convention de signalisation utilisée dans ce cours pour le diagramme d’effort tranchant, $V_y=-T$. À la hauteur $y$, laissez $b(y)$ être la largeur du matériau le long d’une bande horizontale et $S_z(y)$ être le moment statique, environ $z$, de la surface au-dessus de la bande. La contrainte de cisaillement moyenne sur la bande est de

$$
\overline{\tau}_{xy}(y)=\frac{V_y S_z(y)}{I_z b(y)}.
$$

:::dimostrazione
Dans l’aire au-dessus de la bande, la contrainte de flexion produit un résultat axial $-\dfrac{M_z S_z}{I_z}$. Entre deux sections une distance $\mathrm dx$ à l’écart, ce qui entraîne des changements de $-\dfrac{T S_z}{I_z}\,\mathrm dx$, puisque $M_z'=T$. Pour que l’élément supérieur soit en équilibre, sa face inférieure doit avoir une force longitudinale opposée à ce changement. La face inférieure a une normale $-y$. Par symétrie des contraintes de cisaillement, la traction longitudinale sur cette face a le signe opposé à $\tau_{xy}$. La division de la force par $b\,\mathrm dx$ et l’utilisation de $V_y=-T$ donne la formule.
:::

Le produit $q_V=b\overline{\tau}_{xy}$ est le **cisaillement**, mesuré en $\mathrm{N/mm}$. La division par la largeur locale donne une contrainte moyenne en $\mathrm{MPa}$. La formule détermine la force longitudinale qu’une connexion le long de la poutre doit transmettre.
::::

:::esempio{titolo="Cisaillement dans une section rectangulaire"}
Dans un rectangle de largeur $b$ et de profondeur $h$, la surface au-dessus de la hauteur $y$ est un rectangle de hauteur $\dfrac h2-y$. Son centre de gravité est à $\dfrac{\frac h2+y}{2}$, donc $S_z(y)=\dfrac b2(\dfrac{h^2}{4}-y^2)$. Substituer $I_z=\dfrac{bh^3}{12}$ donne

$$
\overline{\tau}_{xy}(y)=\frac{3V_y}{2A}
\left(1-\frac{4y^2}{h^2}\right).
$$

::grafico{curve="t,1.875*(1-t^2/120^2),-120,120" xmin=-130 xmax=130 ymin=-0.15 ymax=2.3 nomi="y,τ" legenda="|\tau_{xy}|=1.875\left(1-\dfrac{y^2}{120^2}\right)\quad(y\ \text{en mm},\ \tau_{xy}\ \text{en MPa})" punti="-120,0;0,1.875;60,1.40625;120,0" titolo="Contrainte moyenne de cisaillement pour une section de 120 × 240 mm soumise à un effort de 36 kN"}

La parabole est nulle aux deux fibres extrêmes et atteint son maximum à mi-profondeur. La moyenne sur toute la section transversale est de $\dfrac{V_y}{A}$, alors que la valeur au centre de gravité est une fois et demie cette moyenne. Pour $b=120\,\mathrm{mm}$, $h=240\,\mathrm{mm}$ et $|V_y|=36\,\mathrm{kN}$, les normes au centre de gravité et au $60\,\mathrm{mm}$ sont respectivement $1.875\,\mathrm{MPa}$ et $1.40625\,\mathrm{MPa}$.
:::

:::osservazione{titolo="Cisaillement dans la semelle et dans l’âme"}
Dans une section I, le moment statique s’approche de la même valeur de chaque côté de la jonction semelle-âme supérieure. La largeur passe de celle de la semelle à l’épaisseur de l’âme. Dans ce modèle, le flux de cisaillement reste donc continu tandis que la contrainte moyenne de cisaillement change. Par exemple, avec la largeur de semelle $100\,\mathrm{mm}$ et l’épaisseur de l’âme $8\,\mathrm{mm}$, le rapport des deux grandeurs de contrainte moyennes est $12.5$, avec la plus forte contrainte dans l’âme.

::struttura{poligoni="-50,-50 50,-50 50,-38 4,-38 4,38 50,38 50,50 -50,50 -50,38 -4,38 -4,-38 -50,-38" tratteggi="-50,38 50,38" frecce="-61,0,61,0,z;0,-58,0,58,y" etichette="37,24,fixation supérieure" riferimento=0 titolo="Variation de la largeur à la jonction entre la semelle et l’âme"}

Le modèle donne des moyennes sur deux bandes différentes. Dans une vraie section, le filet a sa propre géométrie et le champ local est tridimensionnel. Le rapport des moyennes compare donc semelle et âme, tandis que la contrainte à un point individuel du filet nécessite un modèle local.
:::

## Torsion des sections circulaires

::::teorema{#torsione-circolare titolo="Torsion d’une section circulaire"}
Dans un arbre isotrope homogène, de section circulaire solide ou annulaire, les sections transversales tournent comme des solides indéformables sous torsion pure. Soit $R$ soit le rayon extérieur, $r$ le rayon intérieur, $\rho$ la distance par rapport à l’axe, $G$ le module de cisaillement et $\vartheta(x)$ l’angle de torsion de la section transversale autour de $x$. Pour un segment à rigidité torsionnelle constante,

$$
\begin{aligned}
J&=\frac{\pi}{2}(R^4-r^4),\\[4pt]
|\tau(\rho)|&=\frac{|M_t|\rho}{J},\\[4pt]
\vartheta'(x)&=\frac{M_t}{GJ}.
\end{aligned}
$$

:::dimostrazione
Un point situé à une distance de $\rho$ de l’axe passe par $\rho\,\mathrm d\vartheta$ entre les sections transversales adjacentes. La séparation $\mathrm dx$ donne la déformation de cisaillement $\gamma=\rho\vartheta'$. La loi élastique donne $\tau=G\rho\vartheta'$. Chaque contrainte de cisaillement agit tangentement sur un cercle et a donc un bras de levier $\rho$ autour de l’axe. L’intégration donne $M_t=G\vartheta'\int_A\rho^2\,\mathrm dA$. Pour un annulaire, l’élément de surface intégré autour de la circonférence est $2\pi\rho\,\mathrm d\rho$. Donc $J=\int_r^R2\pi\rho^3\,\mathrm d\rho=\dfrac{\pi}{2}(R^4-r^4)$.
:::

La contrainte dans le matériau augmente linéairement avec le rayon. Dans un arbre solide, il disparaît à l’axe, tandis que la paroi intérieure d’un arbre creux se trouve déjà au rayon $r$. Le maximum est à la surface extérieure. La torsion relative des extrémités d’un segment de longueur $L$ est $\varphi=\dfrac{M_t L}{GJ}$, le produit du couple et de la longueur divisé par la rigidité torsionnelle.
::::

:::esempio{titolo="Tube soumis à un couple de torsion"}
Un tube de rayons $30\,\mathrm{mm}$ et $20\,\mathrm{mm}$ a $J=325\,000\pi\,\mathrm{mm^4}$. Sous $M_t=260\,\mathrm{N\,m}$, la contrainte de cisaillement à la surface extérieure a une norme $\dfrac{24}{\pi}\,\mathrm{MPa}$. Sur une longueur $400\,\mathrm{mm}$ avec $G=80\,000\,\mathrm{MPa}$, la torsion relative est $\dfrac{0.004}{\pi}\,\mathrm{rad}$.

::struttura{cerchi="0,0,30;0,0,20,foro" frecce="-38,0,43,0,z;0,-38,0,38,y" punti="20,0,P_i;30,0,P_e" riferimento=0 titolo="Points sur les surfaces intérieure et extérieure du tube circulaire"}

À la surface intérieure, la norme est les deux tiers de la valeur extérieure, car le rayon intérieur est les deux tiers du rayon extérieur. Le trou réduit la rigidité torsionnelle par rapport à un arbre solide. La réduction est obtenue en soustrayant la contribution de la quatrième puissance du rayon intérieur, car le matériau plus éloigné de l’axe contribue davantage au couple de transmission.
:::

## Sections fermées à paroi mince

::::teorema{#bredt titolo="Formule de Bredt pour une cellule fermée"}
Une paroi mince a une épaisseur $t(s)$ petite par rapport aux dimensions de la section transversale. La coordonnée $s$ mesure la distance le long de la droite centrale du mur, et $A_m$ est l’aire fermée par cette droite. Pour la torsion pure d’une seule cellule fermée de matériau homogène, le flux de cisaillement $q_t$ et la constante de torsion $J_t$ sont

$$
q_t=\frac{M_t}{2A_m},
\qquad
\overline{\tau}_t(s)=\frac{q_t}{t(s)},
\qquad
J_t=\frac{4A_m^2}{\displaystyle\oint\frac{\mathrm ds}{t(s)}}.
$$

:::dimostrazione
L’équilibre longitudinal d’un élément mural sans efforts tranchants externes exige que les débits sur les sections adjacentes du contour soient égaux. Ainsi, $q_t$ est constant. La force élémentaire de norme $q_t\,\mathrm ds$ est tangente à la droite centrale du mur. Son moment sur $x$ est $q_t(y\,\mathrm dz-z\,\mathrm dy)$. L’intégration autour du contour orienté donne une intégrale géométrique égale à $2A_m$. Il s’ensuit que $M_t=2A_m q_t$.

L’énergie élastique par unité de longueur est $\oint\dfrac{q_t^2}{2Gt(s)}\,\mathrm ds$, puisque la contrainte de cisaillement moyenne est $\dfrac{q_t}{t(s)}$ et l’élément de surface est $t(s)\,\mathrm ds$. Substituer le flux de cisaillement vient de trouver et comparer avec $\dfrac{M_t^2}{2GJ_t}$ donne la constante de torsion.
:::
::::

:::esempio{titolo="Parois d’épaisseurs différentes"}
Pour une cellule avec une droite rectangulaire de centre des côtés $80\,\mathrm{mm}$ et $60\,\mathrm{mm}$, l’aire fermée est $4\,800\,\mathrm{mm^2}$. Si le couple est $480\,\mathrm{N\,m}$, le flux de cisaillement est $50\,\mathrm{N/mm}$. Les parois verticales d’épaisseur $2\,\mathrm{mm}$ ont une contrainte de cisaillement moyenne $25\,\mathrm{MPa}$. Les parois horizontales d’épaisseur $4\,\mathrm{mm}$ ont une contrainte $12.5\,\mathrm{MPa}$. La différence est due à l’épaisseur locale, tandis que le flux de cisaillement est le même.

::struttura{poligoni="-41,-32 41,-32 41,32 -41,32" fori="-39,-28 39,-28 39,28 -39,28" tratteggi="-40,-30 40,-30 40,30 -40,30 -40,-30" frecce="-52,0,52,0,z;0,-40,0,40,y" quote="-40 -30,40 -30,80 mm,7;40 -30,40 30,60 mm,23" riferimento=0 titolo="Cellule fermée avec dimensions mesurées le long de la droite centrale de la paroi en tirets"}

Évaluer l’intégrale $\oint\dfrac{\mathrm ds}{t(s)}$ en additionnant la longueur de chaque paroi divisée par son épaisseur. Dans l’exemple, cela donne $\dfrac{2\cdot80}{4}+\dfrac{2\cdot60}{2}=100$, donc $J_t=921\,600\,\mathrm{mm^4}$. Pour une section multicellulaire, introduire un flux de cisaillement circulant dans chaque cellule et exiger une torsion égale par unité de longueur.
:::

## Sections ouvertes à parois minces

:::teorema{#torsione-aperta titolo="Constante de torsion d’une section ouverte"}
Une section ouverte à paroi mince peut être approximative par des bandes de longueur de droite centrale $b_i$ et d’épaisseur $t_i$, avec $t_i$ petite par rapport à $b_i$. Pour la torsion uniforme avec la distorsion libre, la constante de torsion de la section est

$$
J_t\simeq\sum_i\frac{b_i t_i^3}{3}.
$$

Le **gauchissement** est le déplacement longitudinal qui fait sortir la section transversale déformée de son plan initial. Dans une bande mince, loin des bords courts et des jonctions, la norme de la contrainte de cisaillement augmente avec la distance $|n|$ de la droite centrale du mur. Le modèle donne $|\tau(n)|\simeq2G|\vartheta'||n|$. Sur les deux faces de la paroi, les contraintes de cisaillement sont de sens opposés et leur valeur absolue maximale est $G|\vartheta'|t_i=\dfrac{|M_t|t_i}{J_t}$.

Pour obtenir $J_t$, intégrer la masse volumique d’énergie élastique $\dfrac{\tau^2}{2G}$ à travers l’épaisseur. La bande contribue $\dfrac{G\vartheta'^2 b_i t_i^3}{6}$ par unité de longueur. Le résumé des contributions donne $\dfrac{GJ_t\vartheta'^2}{2}$. La rigidité torsionnelle se développe donc avec le cube de l’épaisseur. Un mur très mince contribue peu même quand sa droite centrale est longue.
:::

:::esempio{titolo="Cellule fermée et même section ouverte par une fente"}
Considérer un rectangle fermé avec les côtés centrés $80\,\mathrm{mm}$ et $60\,\mathrm{mm}$ et une épaisseur uniforme $2\,\mathrm{mm}$. Le périmètre de la droite centrale est $280\,\mathrm{mm}$, et la formule de Bredt donne $J_t\simeq658\,286\,\mathrm{mm^4}$. Présentez maintenant une fente longitudinale étroite qui rompt la continuité d’un mur. La longueur totale de la bande reste environ $280\,\mathrm{mm}$, et la formule à coupe ouverte donne $J_t\simeq747\,\mathrm{mm^4}$.

::struttura{linee="-40,-30 40,-30 40,30 5,30;-5,30 -40,30 -40,-30" frecce="-49,0,49,0,z;0,-39,0,39,y" etichette="28,42,coupe longitudinale" riferimento=0 titolo="L’axe de la section ouverte par une fente longitudinale"}

Le rapport des deux constantes est d’environ $882$. Pour le même couple et le même matériau, la torsion par unité de longueur est inversement proportionnelle à $J_t$, de sorte que la section ouverte tourne davantage par le même facteur dans le modèle. Cette comparaison explique pourquoi des sections de poids similaire peuvent différer grandement en termes de rigidité torsionnelle. Des contraintes longitudinales supplémentaires peuvent se produire près d’une extrémité encastrée qui empêche les déformations. Les formules de tération uniforme s’appliquent aux régions où cet effet est négligeable.
:::

## Combiner les contraintes en un point

:::teorema{#von-mises-flessione-torsione titolo="Contrainte de von Mises pour une composante normale et deux composantes tangentielles"}
Comme le problème élastique est linéaire, les contraintes dues aux forces internes individuelles et les moments ajoutent des composantes par composant. Si les seules composantes non nulles sont $\sigma_x$, $\tau_{xy}$ et $\tau_{xz}$, la contrainte équivalente de von Mises vaut

$$
\sigma_{\mathrm{eq}}=
\sqrt{\sigma_x^2+3(\tau_{xy}^2+\tau_{xz}^2)}.
$$

Les deux éléments de cisaillement forment un vecteur dans le plan de la section transversale. Rotation des axes autour de $x$ peut aligner un axe avec ce vecteur et réduire l’autre composant à zéro. La norme du vecteur est $\sqrt{\tau_{xy}^2+\tau_{xz}^2}$, et le critère von Mises est invariant sous rotation de l’axe. Cela donne la formule de contrainte plane avec un seul composant de cisaillement équivalent.

Ajouter les contraintes **au même moment**. Lorsqu’une poutre transporte à la fois le cisaillement vertical et le couple, la contribution de torsion peut agir avec ou contre la contribution du cisaillement transversal, selon le point. Ajouter les composants signés d’abord, puis calculer la contrainte équivalente.
:::

:::esempio{titolo="Flexion et cisaillement dans un rectangle"}
Dans un rectangle sous cisaillement vertical et flexion seulement, la contrainte de flexion a sa plus grande norme aux fibres extrêmes, où la contrainte de cisaillement Jourawski disparaît. Au centre de gravité, la contrainte normale disparaît et la contrainte de cisaillement atteint son maximum. Supposons que les contraintes extrêmes de fibres soient $\pm30\,\mathrm{MPa}$ et que la contrainte maximale de cisaillement soit $12\,\mathrm{MPa}$. Aux fibres extrêmes, la contrainte équivalente est $30\,\mathrm{MPa}$. Au centre de gravité, il est $12\sqrt3\,\mathrm{MPa}$.

Poser $\eta=\dfrac{2y}{h}$ donne la contrainte équivalente au carré comme $900\eta^2+432(1-\eta^2)^2$ dans $\mathrm{MPa^2}$. L’expansion donne $432+36\eta^2+432\eta^4$. Comme tous les coefficients non constants sont positifs, l’expression augmente avec $|\eta|$ et atteint son maximum aux fibres extrêmes. La combinaison de la contrainte normale maximale et de la contrainte de cisaillement maximale à un point donnerait plutôt $\sqrt{1\,332}\,\mathrm{MPa}$, une valeur jamais atteinte dans cette section.
:::
