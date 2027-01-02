---
titolo: "Fluides au repos"
sommario: "Calculer la pression hydrostatique et la poussée d’Archimède, puis expliquer le fonctionnement des manomètres et des presses hydrauliques."
---

## Pression et masse volumique

:::definizione{#pressione titolo="Force répartie sur une surface"}
Un **fluide** est un liquide ou un gaz, c’est-à-dire une substance qui s’écoule et prend la forme du récipient qui la contient. Un fluide au repos exerce des forces perpendiculaires aux surfaces avec lesquelles il est en contact. La **pression** exercée sur une petite face correspond à la force perpendiculaire qui s’exerce sur chaque mètre carré de cette face. Si la pression est uniforme, c’est-à-dire identique en tout point d’une surface plane, alors
$$
p=\frac{F_\perp}{A},
$$
où $A$ est l’aire de la surface et $F_\perp$ (lire « F perpendiculaire ») la composante de la force perpendiculaire à cette surface. Si la force $F$ fait un angle $\theta$ avec la perpendiculaire, alors $F_\perp=F\cos\theta$. L’unité de pression est le **pascal**, avec $1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$. On a aussi $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$.

Si la pression varie d’un point à l’autre, le rapport $\dfrac{F_\perp}{A}$ donne la **pression moyenne**, c’est-à-dire la pression uniforme qui produirait la même force totale. Dans ce cas, la force totale est obtenue en divisant la surface en petites portions, en multipliant la surface de chacune par la pression qui y est exercée et en ajoutant les résultats. Un liquide est **homogène** si chaque mètre cube de celui-ci a la même masse, c’est-à-dire la même masse volumique, à chaque point. Sur une surface verticale plane immergée dans un liquide homogène, la pression varie linéairement en fonction de la hauteur : elle augmente de la même quantité pour chaque centimètre de descente. La pression moyenne est alors la pression à la hauteur du centroïde géométrique (centre) de la zone. Le point où les actes résultants (la force totale) peuvent se trouver en bas (exemple de porte).

La pression est un **scalaire**, une grandeur définie par un nombre et une unité, sans direction. À un point dans un fluide stationnaire, il a la même valeur quelle que soit l’orientation de la petite face utilisée pour la mesurer, tandis que la force sur cette face est perpendiculaire à elle. La **Masse volumique** est la masse contenue dans chaque mètre cube.
$$
\rho=\frac{m}{V},
$$
où $\rho$ est la lettre grecque *kh* ; elle est mesurée en $\mathrm{kg/m^3}$. L’eau a une densité d’environ $1000\,\mathrm{kg/m^3}$. Un litre est $1\,\mathrm L=10^{-3}\,\mathrm{m^3}$. Le **gradient hydrostatique** est l’augmentation de pression pour chaque mètre de descente ; la loi sur la pression hydrostatique montre qu’elle est égale à $\rho g$. Deux fluides ayant la même pression en un point peuvent avoir des densités différentes et donc des gradients hydrostatiques différents.
:::

:::esempio{titolo="Convertir une unité d’aire"}
Une force $120\,\mathrm N$ agit perpendiculairement et uniformément sur $30\,\mathrm{cm^2}$. Comme $1\,\mathrm{cm}=10^{-2}\,\mathrm m$, un centimètre carré est $10^{-2}\cdot10^{-2}\,\mathrm{m^2}=10^{-4}\,\mathrm{m^2}$. La zone est donc $30\cdot10^{-4}\,\mathrm{m^2}=0.003\,\mathrm{m^2}$ et la pression est
$$
p=\frac{120}{0.003}\,\mathrm{Pa}=4\cdot10^4\,\mathrm{Pa}.
$$
Avec la même force, la moitié de cette zone donne double pression. Lors de la conversion des zones, le facteur centimètre-mètre est donc carrément égal.
:::

:::esempio{#risultante-parete titolo="Résultante des forces et moment sur une vanne"}
Un **Porte** est un mur plat, souvent mobile, qui ferme un réservoir ou un canal. Une porte verticale rectangulaire de largeur $b$ s’étend de la surface libre (la surface de l’eau en contact avec l’air) jusqu’à la profondeur $H$. De l’autre côté, il y a de l’air à la même pression atmosphérique qui agit sur la surface de l’eau. La pression atmosphérique pousse donc des deux côtés et les deux forces s’annulent. Il reste la différence de pression due à l’eau, qui, par la loi sur la pression hydrostatique (section suivante), est égale à $\rho gh$ à la profondeur $h$. Cette différence est de $0$ au bord supérieur et de $\rho gH$ au bord inférieur et augmente linéairement, de sorte que son graphique le long de la porte est un triangle. La moyenne est donc la moitié de la somme des deux valeurs finales :
$$
\overline{\Delta p}=\frac{0+\rho gH}{2}=\frac{\rho gH}{2}.
$$
Le résultat est obtenu en multipliant la pression moyenne par la zone $bH$ :
$$
F=\frac{\rho gH}{2}\cdot bH=\frac{\rho gbH^2}{2}.
$$

Le **couple** (moment) d’une force autour d’un point est le produit de la force et du bras du levier, la distance entre le point et la droite sur laquelle la force agit. Pour trouver le couple autour du bord supérieur, la profondeur du point où les actes résultants sont également nécessaires. Les bandes horizontales inférieures reçoivent de plus grandes forces, ce point se trouve donc au-dessous du milieu de la porte. Le résultat agit à la profondeur du centroïde du triangle de pression, qui se trouve $\dfrac{2H}{3}$ sous le bord supérieur. Le couple autour du bord supérieur est donc
$$
M=F\cdot\frac{2H}{3}=\frac{\rho gbH^3}{3}.
$$
Les deux résultats ont des objectifs différents : $\dfrac{H}{2}$ est la profondeur à laquelle la pression est égale à la moyenne, tandis que $\dfrac{2H}{3}$ est le bras de levier du résultat autour du bord supérieur.

::grafico{assi=0 linee="0,0 0,-3;0,0 1.8,0" poligoni="0,0 1.8,-3 0,-3" vettori=".36,-.6,0,-.6;.72,-1.2,0,-1.2;1.08,-1.8,0,-1.8;1.44,-2.4,0,-2.4" segmenti="-.57,-1.5,.9,-1.5;-.57,-2,1.2,-2" punti="0,-2,pieno" etichette="-1.05,-1.38,H/2;-1.05,-1.94,2H/3;.54,-3.22,ρgH" xmin=-1.65 xmax=2.1 ymin=-3.55 ymax=.45 titolo="La distribution de pression triangulaire augmente avec la profondeur. Le point indique la profondeur où les actes qui en résultent."}
:::

## Pression hydrostatique

:::teorema{#stevino titolo="Pression et profondeur"}
Un liquide stationnaire a une densité constante $\rho$ et est en **densité uniforme**, avec la même accélération gravitationnelle $g$ à chaque point. L’**hauteur** $z$ d’un point est mesuré vers le haut à partir d’un niveau choisi. Considérer une colonne de liquide, un cylindre vertical imaginaire avec des bases horizontales de la zone $A$, entre les hauteurs $z_1$ et $z_2>z_1$. Trois forces verticales agissent sur la colonne :
- la force de pression sur la base, $p_1A$, dirigée vers le haut ;
- la force de pression sur le dessus, $p_2A$, dirigée vers le bas ;
- le poids du liquide, dirigé vers le bas, égal à $mg=\rho Vg=\rho A(z_2-z_1)g$.

La colonne est au repos, de sorte que la force vers le haut égale la somme des deux forces vers le bas :
$$
p_1A=p_2A+\rho A(z_2-z_1)g.
$$
Soustraction de $p_2A$ puis division par $A$ donne
$$
(p_1-p_2)A=\rho A(z_2-z_1)g,
\qquad p_1-p_2=\rho g(z_2-z_1).
$$
Soit $p_0$ soit la pression à la surface du liquide et $h$ la **profondeur**, c’est-à-dire la distance d’un point au-dessous de la surface, positive vers le bas. Puis la **loi sur la pression hydrostatique** (loi de Stevin) tient :
$$
p=p_0+\rho gh.
$$
La **pression manométrique** $\Delta p=p-p_0=\rho gh$ est la pression supplémentaire par rapport à la surface (la lettre grecque $\Delta$, *delta*, indique une différence). L’augmentation pour chaque mètre de descente est de $\rho g$, avec des unités de $\mathrm{Pa/m}$ ; pour l’eau avec $g=10\,\mathrm{m/s^2}$, il est de $1000\cdot10\,\mathrm{Pa/m}=10000\,\mathrm{Pa/m}$. Un liquide est **connecté** si deux points peuvent être joints sans laisser le liquide. Deux points à la même hauteur dans le même liquide fixe relié ont une pression égale. La forme du récipient change la quantité de liquide, tandis que par la colonne équilibre la différence de pression entre deux hauteurs dépend uniquement de $\rho$, $g$ et de la différence de hauteur. Par conséquent, deux récipients de formes différentes, remplis du même liquide à la même hauteur et ouverts à la même air, ont la même pression au fond.

Deux liquides sont **Immiscible** s’ils ne se mélangent pas, comme l’huile et l’eau, et dans un récipient ils forment des couches au-dessus de l’autre. Les couches sont numérotées avec un indice $j$ et on se déplace verticalement vers le bas. Pour chaque couche croisée vers le bas on ajoute $\rho_j g h_j$, où $\rho_j$ et $h_j$ sont la densité et l’épaisseur de la couche $j$. Au **interface**, la surface séparant deux liquides fixes, la pression est la même des deux côtés. Cela tient si **tension de surface**, l’effet qui fait que la surface d’un liquide se comporte comme un film étiré, est négligé. Le graphique de pression contre profondeur se compose alors de segments droits ; la **pente** de chaque segment, c’est-à-dire l’augmentation de pression par mètre, est $\rho_j g$ et diffère d’une couche à l’autre.
:::

:::esempio{titolo="Pression relative sous deux couches de liquide"}
Une couche d’huile d’épaisseur $0.50\,\mathrm m$ de densité $800\,\mathrm{kg/m^3}$ se trouve au-dessus d’une couche d’eau d’épaisseur $1\,\mathrm m$, de densité $1000\,\mathrm{kg/m^3}$. Prendre $g=10\,\mathrm{m/s^2}$. Au fond de l’huile, la pression manométrique est
$$
800\cdot10\cdot0.50\,\mathrm{Pa}=4000\,\mathrm{Pa}.
$$
L’eau ajoute $1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}$, donc au fond elle atteint $4000\,\mathrm{Pa}+10000\,\mathrm{Pa}=14000\,\mathrm{Pa}$. L’eau augmente plus pour chaque mètre de profondeur, car sa densité est plus grande.

::grafico{linee="0,0 .5,4 1.5,14" punti="0,0,pieno;.5,4,pieno;1.5,14,pieno" xmin=0 xmax=1.8 ymin=0 ymax=16 nomi="h (m),Δp (kPa)" titolo="La pente augmente à l’interface entre l’huile et l’eau"}
:::

:::osservazione{#quota-colonna titolo="Suivre les variations de pression le long d’un trajet"}
Pour comparer les pressions en deux points, suivre un chemin qui les relie à l’intérieur des liquides, avec $h$ augmentant vers le bas. Sur le chemin :
- sur un segment vers le bas de $\Delta h$ on ajoute $\rho g\Delta h$ ;
- sur un segment ascendant de $\Delta h$ on soustrait $\rho g\Delta h$ ;
- un segment horizontal à l’intérieur du même liquide contribue à zéro.

Dans le diagramme, le bras gauche contient de l’eau et l’huile du bras droit au-dessus de l’eau ; les deux bras sont reliés au bas. Le sentier entre les points A et B, tous deux dans l’eau, descend une certaine distance, traverse le tube horizontal et monte de la même hauteur. Les contributions de la descente et de la montée sont égales et opposées, donc elles annulent et A et B ont la même pression. Les points C et D sont plutôt à la même hauteur mais dans différents liquides, C dans l’huile et D dans l’eau. Pour les comparer, on part de l’interface eau-huile dans le bras droit ; à sa hauteur, l’eau dans le bras gauche a la même pression, car l’eau est reliée. De cette hauteur on monte la même distance dans l’eau, jusqu’à D, et dans l’huile, jusqu’à C. La chute de pression est plus importante dans l’eau, car l’eau est plus dense, donc le C dans l’huile a une plus grande pression que D dans l’eau.

::grafico{assi=0 linee="0,2.8 0,0 3.8,0 3.8,2.8;1.3,2.8 1.3,.6 2.5,.6 2.5,2.8;0,2.4 1.3,2.4;2.5,2.67 3.8,2.67;2.5,1.32 3.8,1.32" segmenti=".62,1.06,.62,.32;.62,.32,3.12,.32;3.12,.32,3.12,1.06" punti=".62,1.06,pieno,A;3.12,1.06,pieno,B;.62,1.69,pieno,D;3.12,1.69,pieno,C" etichette=".3,2.09,eau;2.78,1.91,huile" xmin=-.3 xmax=4.09 ymin=-.13 ymax=2.92 titolo="A et B sont à la même hauteur dans l’eau. Pour comparer C et D, traverser l’interface eau-huile."}
:::

## Pression absolue et manomètres

:::osservazione{#manometri titolo="Comparaison des pressions"}
**Pression absolue** $p_{\mathrm{ass}}$ est mesuré à partir du vide, où la pression est nulle ; pour cette raison, il est toujours positif. **Pression relative**, également appelé **pression manométrique**, est la différence entre la pression absolue et la pression atmosphérique locale $p_{\mathrm{atm}}$ :
$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{atm}}.
$$
Une lecture à zéro signifie que la pression est la même à l’intérieur et à l’extérieur. Une lecture négative signifie que la pression interne est inférieure à la pression atmosphérique. Une paroi avec fluide des deux côtés reçoit deux forces opposées, chacune perpendiculaire à la paroi ; le résultat est calculé en multipliant la zone par la différence entre les deux pressions.

Un **Manomètre à tube en U** est un tube plié dans un U qui contient un liquide, chaque bras étant relié à un gaz. Si le liquide est homogène, deux points à la même hauteur dans le même liquide relié ont une pression égale. Le poids du gaz au-dessus des deux surfaces est négligé. La pression de $\Delta h$ descendant de la surface supérieure à la hauteur de la surface inférieure augmente de $\rho g\Delta h$. À cette hauteur, le liquide des deux bras a la même pression, qui dans le bras inférieur est la pression du gaz qui presse sur sa surface. Par conséquent, la pression sur la surface inférieure dépasse celle sur la surface supérieure par $\rho g\Delta h$. Le bras avec le niveau de liquide inférieur est ainsi relié à la plus grande pression. Avec la même pression sur les deux bras, les surfaces sont à la même hauteur.
:::

:::esempio{titolo="Un manomètre à eau"}
Dans le manomètre du diagramme, les sous-titres $L$ et $R$ indiquent le bras gauche et le bras droit. Le niveau de liquide dans le bras droit est $0.20\,\mathrm m$ plus élevé que dans le bras gauche. Le manomètre contient de l’eau de densité $1000\,\mathrm{kg/m^3}$ et $g=10\,\mathrm{m/s^2}$. La différence de pression est de
$$
p_L-p_R=\rho g\Delta h=1000\cdot10\cdot0.20\,\mathrm{Pa}=2000\,\mathrm{Pa},
$$
la pression de gaz sur la gauche dépasse celle sur la droite par $2000\,\mathrm{Pa}$. Si le bras droit est ouvert à l’atmosphère, la pression manométrique à gauche est de $+2\,\mathrm{kPa}$.

::grafico{assi=0 linee="0,.7 0,0 1,0 1,.7;.2,.7 .2,.2 .8,.2 .8,.7;0,.3 .2,.3;.8,.5 1,.5" segmenti=".2,.3,.8,.3" vettori=".1,.65,.1,.34,p_L;.9,.65,.9,.52,p_R" xmin=-.3 xmax=1.4 ymin=-.1 ymax=.85 titolo="Le niveau du liquide est plus bas dans la branche gauche"}
:::

:::esempio{#riferimento-pressione titolo="Changer la référence et trouver la force"}
L’atmosphère est à $100\,\mathrm{kPa}$. L’ajout de $100\,\mathrm{kPa}$ à chaque mesure donne la pression absolue correspondante.

| Lieu | Equipage (kPa) | En chiffres absolus (kPa) |
| --- | ---: | ---: |
| Atmosphère | $0$ | $100$ |
| Chambre sous pression | $+12$ | $112$ |
| Chambre partiellement évacuée | $-18$ | $82$ |

Une chambre est **partiellement évacué** lorsque sa pression est inférieure à la pression atmosphérique. Le couvercle de cette chambre est pressé par l’air extérieur à $100\,\mathrm{kPa}$ et par le gaz à l’intérieur à $82\,\mathrm{kPa}$. La direction de l’intérieur vers l’extérieur est prise comme positive. La différence entre la pression intérieure et extérieure est de
$$
p_{\mathrm{int}}-p_{\mathrm{est}}=(82-100)\,\mathrm{kPa}=-18\,\mathrm{kPa},
$$
C’est-à-dire, la lecture de jauge. Sur un couvercle de $0.20\,\mathrm{m^2}$, le résultat est $-18000\cdot0.20\,\mathrm N=-3600\,\mathrm N$ ; le signe moins indique que la force $3600\,\mathrm N$ pointe dans la chambre. Les deux pressions absolues sont positives ; le signe négatif provient de leur différence.

::grafico{assi=0 linee="-.55,-1.2 0,-1.2 0,1.2 -.55,1.2" poligoni="0,-1.2 .21,-1.2 .21,1.2 0,1.2" vettori="-1.21,.38,0,.38;1.68561,.38,.21,.38" etichette="-1.19,.7,82 kPa;.78,.7,100 kPa;-1.15,-.86,à l’intérieur;.71,-.86,extérieur" xmin=-1.71 xmax=2.08 ymin=-1.49 ymax=1.42 titolo="La pression extérieure exerce la plus grande force. Le résultat des deux forces de pression pointe dans la chambre."}
:::

:::esempio{#manometro-due-liquidi titolo="Un manomètre avec deux liquides"}
Dans le bras gauche d’un tube en U, une colonne d’huile $0.30\,\mathrm m$ de densité $800\,\mathrm{kg/m^3}$ est située au-dessus de l’eau. Le bras droit ne contient que de l’eau. Les deux surfaces libres sont ouvertes à l’atmosphère et $g=10\,\mathrm{m/s^2}$. À partir de la surface huileuse et en descendant vers l’interface huile-eau I, la pression augmente de
$$
800\cdot10\cdot0.30\,\mathrm{Pa}=2400\,\mathrm{Pa}=2.4\,\mathrm{kPa}.
$$
A la hauteur de moi, l’eau du bras droit a la même pression que moi, car l’eau est reliée. Au-dessus de ce point, il doit donc y avoir une colonne d’eau produisant la même $2400\,\mathrm{Pa}$, c’est-à-dire, de hauteur
$$
\frac{2400}{1000\cdot10}\,\mathrm m=0.24\,\mathrm m.
$$
La surface d’eau D est donc $0.24\,\mathrm m$ au-dessus de I, c’est-à-dire $0.30\,\mathrm m-0.24\,\mathrm m=0.06\,\mathrm m$ au-dessous de la surface libre de l’huile. Les deux surfaces libres sont à la même pression et à différentes hauteurs, car les deux liquides ont des densités différentes.

::grafico{assi=0 linee="0,.76 0,0 1,0 1,.76;.22,.76 .22,.23 .78,.23 .78,.76;0,.40 .22,.40;0,.70 .22,.70;.78,.64 1,.64" segmenti=".11,.40,.89,.40;.89,.4,.89,.64" punti=".11,.40,pieno,I;.89,.64,pieno,D" etichette=".03,.58,huile;.49,.29,eau" xmin=-.26 xmax=1.25 ymin=-.045 ymax=.87 titolo="La droite horizontale en tirets commence à l’interface I. Les deux surfaces libres sont à pression atmosphérique."}
:::

## Principe de Pascal

:::teorema{#pascal titolo="Transmission d’un changement de pression"}
Un liquide est **confiné** s’il est enfermé dans un contenant. **Principe de Pascal** indique qu’un changement de pression appliqué à la limite d’un liquide confiné et stationnaire est transmis sans changement à chaque point du liquide, si la densité et la hauteur restent identiques. La pression absolue à différents points peut encore différer, en raison de l’effet de profondeur décrit par la loi sur la pression hydrostatique.

Un **presse hydraulique** est composé de deux cylindres de section transversale différente, reliés et remplis de liquide, fermés par deux disques **pistons**, qui glissent dans les cylindres avec un joint serré. La presse est idéale si trois conditions sont réunies :
- les pistons sont à la même hauteur ;
- les masses et frottements du piston sont négligeables ;
- l’air extérieur presse avec la même pression sur les deux pistons.

Dans ces conditions, la pression au-dessus de celle de l’air extérieur, appelé **surpression**, est la même sous les deux pistons :
$$
\frac{F_1}{A_1}=\frac{F_2}{A_2}.
$$
Ici $F_j$, avec $j=1$ ou $2$, est la force externe efficace d’équilibrage de la poussée du liquide sur le piston $j$ et $A_j$ est la zone de ce piston. Il s’ensuit que $F_2=F_1\dfrac{A_2}{A_1}$, donc le rapport $\dfrac{F_2}{F_1}$, appelé **gain de force**, est égal au rapport des zones. Pour les pistons circulaires, la zone est $\pi r^2$, donc avec trois fois le rayon de la zone et la force devient $3^2=9$ fois plus grande.

La force de gain au piston plus grand est accompagnée d’un **Voyages** plus court (déplacement du piston). Un liquide est **incompressible** si son volume ne change pas lorsqu’il est pressé. Pour les petits déplacements $s_1$ et $s_2$, le volume sortant d’un cylindre entre dans l’autre, donc $A_1s_1=A_2s_2$ ; les pistons se déplacent dans des directions opposées. Le **travail** d’une force parallèle au déplacement est le produit de la force et du déplacement. Avec $p$ la pression excessive commune,
$$
F_1s_1=pA_1s_1=pA_2s_2=F_2s_2.
$$
Par conséquent, les travaux d’entrée et de sortie ont la même ampleur, si les pertes (par exemple, friction du piston) et les changements de hauteur sont négligés. Avec la friction, le travail de sortie est inférieur au travail d’entrée.

Si les hauteurs du piston diffèrent, le terme $\rho g\Delta z$ de la loi sur la pression hydrostatique est ajouté à la relation entre les pressions du liquide, où $\Delta z$ est la différence de hauteur entre les pistons. Si les pressions extérieures diffèrent, pour chaque piston on calcule la différence entre la pression interne $p_{\mathrm{int},j}$ (dans le liquide, sous le piston) et la pression externe $p_{\mathrm{ext},j}$ (au-dessus du piston). Le multipliage par la zone donne la charge effective
$$
F_j=A_j(p_{\mathrm{int},j}-p_{\mathrm{ext},j}),
$$
dans la direction vers le liquide pris comme positif. Le rapport des zones multiplie la force et non l’énergie.
:::

:::esempio{titolo="Force et déplacement disponibles"}
La zone plus grande est cinq fois plus petite. Une poussée $80\,\mathrm N$ sur le petit piston balance $80\cdot5\,\mathrm N=400\,\mathrm N$ sur le grand. Un déplacement $10\,\mathrm{cm}$ du petit piston donne $\dfrac{10}{5}\,\mathrm{cm}=2\,\mathrm{cm}$ de voyage à la grande. Convertissant les voyages en mètres, les deux produits de voyage de force sont
$$
80\cdot0.10\,\mathrm J=8\,\mathrm J,
\qquad 400\cdot0.020\,\mathrm J=8\,\mathrm J.
$$
:::

:::esempio{#pistoni-quote-diverse titolo="Application et support de charges à différentes hauteurs"}
Dans le liquide d’une presse hydraulique, le grand piston est plus élevé de $\Delta z$. Selon la loi sur la pression hydrostatique, la pression interne sous le piston supérieur est inférieure d’une quantité $\rho g\Delta z$ à celle sous le piston inférieur. Par exemple, avec de l’huile de densité $800\,\mathrm{kg/m^3}$, $g=10\,\mathrm{m/s^2}$ et $\Delta z=1.0\,\mathrm m$,
$$
\rho g\Delta z=800\cdot10\cdot1.0\,\mathrm{Pa}=8000\,\mathrm{Pa}=8\,\mathrm{kPa}.
$$
Une pression manométrique de $26\,\mathrm{kPa}$ sous le piston inférieur devient donc $26\,\mathrm{kPa}-8\,\mathrm{kPa}=18\,\mathrm{kPa}$ sous le piston supérieur. Au-dessus des deux pistons, il y a de l’air à la même pression, de sorte que la charge sur le piston supérieur, de la zone $0.030\,\mathrm{m^2}$, est
$$
F_2=18000\cdot0.030\,\mathrm N=540\,\mathrm N.
$$
Le liquide passant d’un bras à l’autre change la hauteur et donc l’énergie potentielle ; ainsi, la comparaison du travail des deux pistons implique également ce changement.

::grafico{assi=0 linee="0,1.1 0,-.65 4,-.65 4,2.05;.7,1.1 .7,-.18 2.12,-.18 2.12,2.05;0,.58 .7,.58;2.12,1.58 4,1.58" segmenti=".7,.58,2.12,.58;1.73,.58,1.73,1.58;1.73,1.58,2.12,1.58" vettori=".35,1.27,.35,.66,F₁;3.06,2.42,3.06,1.66,F₂" etichette="1.22,1.16,Δz;.03,.1,A₁;2.26,.96,A₂" xmin=-.35 xmax=4.3 ymin=-.78 ymax=2.62 titolo="La hauteur du piston supérieur provoque une chute de pression hydrostatique entre A₁ et A₂."}
:::

## Principe d’Archimède

:::teorema{#archimede titolo="Poussée d’Archimède dans un fluide"}
Le **principe d’Archimède** indique qu’un objet immergé dans un fluide stationnaire reçoit une force ascendante, appelée poussée de **Poussée d’Archimède** ou Archimède, égale au poids du fluide déplacé. Le fluide déplacé est le fluide qui occuperait l’espace de la partie immergée de l’objet. Si la densité du fluide est constante,
$$
F_A=\rho_f gV_{\mathrm{imm}},
$$
où $\rho_f$ est la densité du fluide et $V_{\mathrm{imm}}$ le volume immergé de l’objet.

Remplacer l’objet un instant par le fluide qui occuperait le même espace. Ce volume de liquide reste au repos, de sorte que les pressions du fluide autour de lui équilibrent son poids. Lorsque l’objet est remis en état, les pressions environnantes sont les mêmes, de sorte qu’ils exercent sur l’objet la même force résultante, égale au poids du fluide déplacé et dirigée vers le haut.

Le même résultat est obtenu pour un prisme immergé, avec deux faces horizontales de la zone $A$ et de la hauteur $h$. Les pressions sur les faces latérales donnent des forces horizontales qui s’annulent par paires. Par la loi sur la pression hydrostatique, la pression sur la face inférieure dépasse celle sur la face supérieure par $\rho_f gh$. La force vers le haut sur la face inférieure dépasse donc la force vers le bas sur la face supérieure de $\rho_f gh\cdot A=\rho_f gAh$. Puisque $Ah$ est le volume du prisme, $\rho_f gAh$ est le poids du liquide déplacé.

Un **dynamomètre** est un instrument de ressort qui mesure une force. Si l’objet est suspendu à une droite tendue au-dessus, est au repos, et seulement son poids, la poussée d’Archimède et la tension $T$ de la droite agissent sur elle, l’équilibre vertical donne $T+F_A-mg=0$, c’est-à-dire,
$$
T=mg-F_A.
$$
La tension lue sur le dynamomètre est appelée **poids apparent**. Une droite ne peut tirer que, de sorte qu’une tension négative montre qu’une droite du haut ne peut pas maintenir l’objet en position supposée. Lorsque la poussée d’Archimède dépasse le poids, le maintien de l’objet complètement immergé nécessite une force vers le bas, par exemple une droite fixée au-dessous. Si l’objet accélère, par la seconde loi de Newton, la somme des forces verticales, chacune avec son signe, égale $ma$.
:::

:::esempio{titolo="Poids apparent d’un bloc"}
Un bloc $4\,\mathrm{kg}$ de volume $10^{-3}\,\mathrm{m^3}$ est entièrement immergé dans l’eau et suspendu au repos à partir d’un dynamomètre. Avec $g=10\,\mathrm{m/s^2}$ son poids est $4\cdot10\,\mathrm N=40\,\mathrm N$ et la poussée d’Archimède est $1000\cdot10\cdot10^{-3}\,\mathrm N=10\,\mathrm N$. Le dynamomètre lit $40\,\mathrm N-10\,\mathrm N=30\,\mathrm N$. Le volume et le poids du bloc sont les mêmes avant et après l’immersion.

::grafico{assi=0 poligoni="-.75,-.6 .75,-.6 .75,.6 -.75,.6" linee="-2,1 2,1;0,.6 0,2.6" vettori="-.35,0,-.35,.5,F_A;0,0,0,-2,P;.37,0,.37,1.5,T" xmin=-2 xmax=2 ymin=-2.5 ymax=2.8 titolo="Poids de poussée d’Archimède et de balance de tension vers le bas"}
:::

:::osservazione{#spinta-stratificata titolo="Le liquide déplacé"}
Un objet chevauchant l’interface entre deux liquides déplace un volume de chacun. Soit $V_o$ le volume immergé dans l’huile et $V_a$ le volume immergé dans l’eau. La poussée d’Archimède est la somme des poids des deux liquides déplacés :
$$
F_A=g(\rho_oV_o+\rho_aV_a).
$$
La **densité effective** du fluide déplacé est la densité moyenne des deux liquides, dans laquelle chacun compte en proportion de son volume déplacé :
$$
\rho_{\mathrm{eff}}=\frac{\rho_oV_o+\rho_aV_a}{V_o+V_a}.
$$
Ce calcul est valable si le liquide presse sur toutes les faces immergées de l’objet. Un objet **scellés** contre le fond lorsqu’il y adhère sans laisser passer le liquide. Dans ce cas, le liquide ne peut pas passer sous la face de support, de sorte que la force vers le haut sur cette face est absente.

::grafico{assi=0 poligoni="-.63,-1.2 .63,-1.2 .63,.82 -.63,.82" linee="-2,1.25 2,1.25;-2,0 -.63,0;.63,0 2,0" segmenti="-.63,0,.63,0" etichette="-1.65,.69,huile;-1.65,-.67,eau;-.14,.43,Vₒ;-.14,-.62,Vₐ" xmin=-2.22 xmax=2.22 ymin=-1.46 ymax=1.62 titolo="L’objet déplace l’huile au-dessus de l’interface et de l’eau en dessous. La poussée d’Archimède est égale au poids des deux volumes déplacés."}
:::

:::osservazione{#recipiente-sulla-bilancia titolo="Que mesure une balance placée sous un réservoir ?"}
Un réservoir d’eau repose sur une échelle et un objet, suspendu à un dynamomètre sur un support séparé, est abaissé dans l’eau. Le liquide pousse l’objet vers le haut avec la force $F_A$. Par la troisième loi de Newton (toute action a une réaction égale et opposée), l’objet pousse sur le liquide avec la même force. Si aucun débordement d’eau et que l’objet ne touche pas le réservoir, la lecture de l’échelle augmente donc de $F_A$. Le dynamomètre au-dessus de l’objet indique plutôt $F_A$ moins que dans l’air, si la poussée d’Archimède de l’air est négligée.

::grafico{assi=0 linee="-1.7,1.32 -1.7,-1.06 1.7,-1.06 1.7,1.32;-1.7,.83 1.7,.83;0,.38 0,1.72;-.79,1.72 .79,1.72" poligoni="-.43,-.46 .43,-.46 .43,.38 -.43,.38;-1.32,-1.4 1.32,-1.4 1.32,-1.06 -1.32,-1.06" vettori="-.25,-.27,-.25,.46,F_A;.83,-.2,.83,-.93,F_A" etichette="-1.13,-1.23,balance" xmin=-1.9 xmax=1.93 ymin=-1.62 ymax=1.89 titolo="Le fil possède son propre support. La flèche descendante représente la force que l’objet exerce sur l’eau."}
:::

## Flottaison

:::teorema{#galleggiamento titolo="Fraction immergée"}
Un corps libre flotte en équilibre et seulement son poids et la poussée d’Archimède agissent sur lui. Les deux forces sont égales :
$$
\rho_f gV_{\mathrm{imm}}=mg.
$$
La **densité moyenne** de la caisse est $\rho_c=\dfrac{m}{V_{\mathrm{tot}}}$, où $V_{\mathrm{tot}}$ est le volume extérieur de la caisse ; donc $m=\rho_cV_{\mathrm{tot}}$. Substituer donne $\rho_f gV_{\mathrm{imm}}=\rho_cV_{\mathrm{tot}}g$ et, en divisant par $\rho_f gV_{\mathrm{tot}}$,
$$
\frac{V_{\mathrm{imm}}}{V_{\mathrm{tot}}}=\frac{\rho_c}{\rho_f}.
$$
Dans un liquide plus dense, le même corps a une fraction immergée plus petite. La valeur du rapport distingue trois cas :
- si elle est inférieure à un, une partie du corps reste hors du liquide ;
- si elle est égale à un, le corps est en équilibre complètement submergé, dans le modèle idéal ;
- si elle est supérieure à un, même avec le corps entier submergé le liquide déplacé ne suffit pas au soutenir, et le corps coule.

Pour un corps creux, comme une boîte ou un navire, on utilise la masse totale (murs, air et contenu) et le volume extérieur qui retient le liquide. L’ajout d’une charge augmente le volume submergé nécessaire pour flotter. L’équilibre des forces verticales donne la profondeur d’immersion à l’équilibre. Pour déterminer si le corps revient debout après une petite inclinaison, on étudie plutôt comment le point où la poussée d’Archimède agit et les couples des forces changent (observation suivante).
:::

:::esempio{titolo="Enfoncement supplémentaire sous l’effet d’une charge"}
Une plate-forme flotte dans l’eau ; sa section horizontale a une surface constante de $0.50\,\mathrm{m^2}$. Une charge $25\,\mathrm{kg}$ est ajoutée. Pour le soutenir, il faut déplacer un autre $25\,\mathrm{kg}$ d’eau, c’est-à-dire un volume de $\dfrac{25}{1000}\,\mathrm{m^3}=0.025\,\mathrm{m^3}$. La division par la zone donne une diminution de
$$
\frac{0.025}{0.50}\,\mathrm m=0.050\,\mathrm m.
$$
Le calcul se maintient si le bord supérieur de la plate-forme reste au-dessus du niveau de l’eau. Si la surface de la section transversale change avec la profondeur, le volume supplémentaire est calculé couche par couche, ajoutant surface fois épaisseur pour chaque couche.
:::

:::osservazione{#momento-raddrizzante titolo="Poussée d’Archimède et poids après une légère inclinaison"}
Le poids agit le long de la droite verticale à travers le centre de masse G du récipient. Dans un liquide homogène, la poussée d’Archimède agit le long de la droite verticale à travers le centroïde géométrique B du volume immergé, appelé le **centre de poussée d’Archimède**. Lorsque le récipient bascule, la partie immergée change de forme et B se déplace. Le poids et la poussée d’Archimède ont la même norme et les mêmes directions opposées, mais agissent selon des droites différentes ; ils forment donc un **couple**, qui fait tourner le corps. Dans le diagramme, le récipient est incliné dans le sens horaire et la poussée d’Archimède agit à droite de G. Le couple tourne donc le récipient dans le sens antihoraire, c’est-à-dire en face de l’inclinaison, et le ramène à la verticale. Il y a deux cas :
- si le couple s’oppose à l’inclinaison, l’équilibre est stable ;
- si un changement de charge se produit par déplacement G de sorte que le couple augmente l’inclinaison, l’équilibre est instable.

::grafico{assi=0 uguale=1 poligoni="-1.4,.60 1.36,.03 1.09,-.62 -.54,-.29" linee="-2.03,-.14 -.684944,-.14;1.289385,-.14 1.98,-.14" vettori=".05,.19,.05,-.88,P;.46,-.308593,.46,.761407,F_A" punti=".05,.19,pieno,G;.46,-.308593,pieno,B" xmin=-2.08 xmax=2.13 ymin=-1.02 ymax=1.03 titolo="La poussée d’Archimède et le poids sont égaux selon les droites verticales. Leurs positions déterminent la direction du couple."}
:::
