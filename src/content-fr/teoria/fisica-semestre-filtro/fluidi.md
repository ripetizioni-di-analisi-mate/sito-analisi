---
titolo: "Mécanique des fluides et modèles de circulation"
sommario: "Pressions relative et absolue, équilibre et poussée d’Archimède, conservation de la masse et de l’énergie, viscosité et réseaux hydrauliques, interfaces et capillarité."
---
:::osservazione{titolo="Trois bilans pour les fluides"}
Un **fluide** est une substance qui peut s’écouler, c’est-à-dire un liquide ou un gaz. Le chapitre comporte trois parties. La première traite des fluides au repos, dans lesquels la pression dépend de la profondeur. La deuxième traite des fluides en mouvement, décrits par les lois de conservation de la masse et de l’énergie, ainsi que par le frottement interne appelé viscosité. La troisième porte sur la surface des liquides, qui se comporte comme un film tendu. La plupart des exemples sont tirés de la circulation sanguine et de la respiration.
:::

## États de la matière, masse volumique et pression

:::osservazione{titolo="Solides, liquides et gaz"}
Un solide possède une forme et un volume propres. Un fluide n’a pas de forme propre et prend celle du récipient qui le contient. Les fluides sont de deux types.

- Un **liquide** possède un volume propre. Il est presque **incompressible**, ce qui signifie que sa masse volumique reste pratiquement constante même lorsque la pression augmente fortement.
- Un **gaz** n’a pas de volume propre et occupe tout l’espace disponible. Il est compressible, ce qui signifie que sa masse volumique varie avec la pression.
:::

:::definizione{#pressione-densita titolo="Masse volumique et pression"}
Deux grandeurs caractérisent un fluide. La **Masse volumique** $\rho$ est la masse contenue dans une unité de volume. La **Pression** $p$ est le rapport de l’intensité de la force perpendiculaire à une surface à l’aire de cette surface.
$$
\rho=\dfrac{m}{V},\qquad p=\dfrac{F_\perp}{A}.
$$
La masse volumique se mesure en $\mathrm{kg/m^3}$. La masse volumique de l’eau vaut $1000\,\mathrm{kg/m^3}$ et celle du sang environ $1060\,\mathrm{kg/m^3}$. La pression se mesure en pascals, $\mathrm{Pa}=\mathrm{N/m^2}$. Dans un fluide au repos, la pression en un point est la même dans toutes les directions. C’est donc une grandeur scalaire. La force exercée par le fluide sur une paroi est toujours perpendiculaire à celle-ci.
:::

:::osservazione{titolo="Force, référence et conversions"}
Il ressort de la définition que $F=pA$. La même force sur une aire plus petite produit une pression plus grande. Une personne pesant $700\,\mathrm{N}$ debout sur deux chaussures de la surface totale $350\,\mathrm{cm^2}=0.035\,\mathrm{m^2}$ exerce sur le sol une pression de $\dfrac{700}{0.035}=2.0\cdot10^4\,\mathrm{Pa}$. Sur les talons de stiletto de la surface totale $2\,\mathrm{cm^2}$, la pression est 175 fois plus élevée.

La pression est exprimée de deux façons, selon la valeur prise comme zéro.

- La **pression absolue** est mesurée à partir du vide. C’est toujours positif.
- La **pression de jauge** est la différence entre la pression absolue et la pression atmosphérique. C’est celui que montrent presque tous les instruments, y compris le sphygmomanomètre utilisé pour mesurer la pression artérielle.
$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{atm}}.
$$
Une pression manométrique négative indique une pression absolue inférieure à l’atmosphère. Avec $p_{\mathrm{atm}}=101\,\mathrm{kPa}$, une pression manométrique de $-20\,\mathrm{kPa}$ correspond à une pression absolue de $101-20=81\,\mathrm{kPa}$, comme dans la figure. Dans la différence entre deux pressions, la pression atmosphérique s’annule, de sorte que la différence est la même de deux façons.

En médecine, la pression est mesurée en millimètres de mercure, avec $1\,\mathrm{mmHg}\simeq133.3\,\mathrm{Pa}$. L’atmosphère standard est $1\,\mathrm{atm}=101325\,\mathrm{Pa}=760\,\mathrm{mmHg}$. Une pression artérielle de $120\,\mathrm{mmHg}$ est une pression manométrique et correspond à $120\cdot133.3\simeq1.6\cdot10^4\,\mathrm{Pa}$. Pour les volumes et les aires, les conversions $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$, $1\,\mathrm{mL}=10^{-6}\,\mathrm{m^3}$ et $1\,\mathrm{cm^2}=10^{-4}\,\mathrm{m^2}$ sont nécessaires.

![Échelle montrant une pression absolue de 81 kPa, une pression atmosphérique de 101 kPa et une différence de manomètre de moins 20 kPa.](/figure/fisica-semestre-filtro/fluidi/pressure-fr.svg)
:::

## Équilibre hydrostatique et manomètres

:::osservazione{titolo="Équilibre d’une colonne de fluide au repos"}
Dans un liquide à la pression de repos augmente avec la profondeur, car chaque couche supporte le poids du liquide au-dessus. Considérer une colonne verticale de liquide, de la surface de base $A$ et de la hauteur $h$. Sur la face supérieure, la pression est de $p_0$ et sur la base, de $p$. La colonne est au repos, de sorte que la force vers le haut sur la base, $pA$, équilibre la force vers le bas sur la face supérieure, $p_0A$, plus le poids de la colonne, $\rho Ahg$. A partir de $pA=p_0A+\rho Ahg$, divisé par $A$, la loi suivante est obtenue.
:::

:::teorema{#stevino titolo="Loi fondamentale de l’hydrostatique"}
Dans un liquide au repos de masse volumique $\rho$, la pression à la profondeur $h$ sous un niveau où la pression vaut $p_0$ s’écrit
$$
p=p_0+\rho gh.
$$
L’aire $A$ n’apparaît pas. La pression dépend donc uniquement de la profondeur et non de la forme ou de la largeur du réservoir. Il s’ensuit que deux points à la même hauteur, dans le même liquide au repos sans interruption entre eux, ont la même pression. Dans l’eau, la pression augmente d’environ $1\,\mathrm{atm}$ tous les $10\,\mathrm{m}$, parce que $1000\cdot9.81\cdot10\simeq9.8\cdot10^4\,\mathrm{Pa}$.
:::

:::osservazione{titolo="Récipients et colonnes manométriques"}
La loi de Stevin est le principe de fonctionnement des instruments qui mesurent la pression avec une colonne de liquide.

Le **Manomètre à tube en U** est un tube en U contenant un liquide. Un bras est relié au gaz dont la pression doit être mesurée et l’autre est ouvert à l’air. Si le gaz a une pression au-dessus de l’atmosphère, il pousse le liquide dans son propre bras et le fait monter dans l’autre. La différence de niveau $\Delta h$ entre les deux bras donne la pression manométrique du gaz, $p_{\mathrm{gaz}}-p_{\mathrm{atm}}=\rho g\Delta h$. En général, le long d’un tube contenant des liquides au repos, la pression augmente de $\rho gh$ quand on descend de $h$ et diminue de la même quantité quand on monte. Si plusieurs liquides se superposent, on utilise pour chaque couche la masse volumique du liquide correspondant.

Le **Baromètre Torricelli** mesure la pression atmosphérique. C’est un tube plein de mercure, fermé en haut et inversé dans un plat de mercure. Le mercure tombe jusqu’à ce que la colonne soit d’environ $760\,\mathrm{mm}$ haut, et un espace presque vide est laissé au-dessus. La pression atmosphérique, agissant sur le plat, soutient la colonne :
$$
p_{\mathrm{atm}}-p_{\mathrm{haut}}=\rho_{\mathrm{Hg}}gh.
$$
La pression $p_{\mathrm{haut}}$ au-dessus de la colonne est presque nulle, donc $p_{\mathrm{atm}}=\rho_{\mathrm{Hg}}gh$. Avec $\rho_{\mathrm{Hg}}=13600\,\mathrm{kg/m^3}$ et $h=0.760\,\mathrm{m}$, on obtient $13600\cdot9.81\cdot0.760\simeq1.01\cdot10^5\,\mathrm{Pa}$. L’unité millimètre de mercure provient de cet instrument. La hauteur $h$ est mesurée verticalement, même si le tube est incliné.
:::

:::esempio{titolo="Différence de hauteur"}
Chez une personne debout, le cœur et un point sur le bras abaissé sont à peu près séparés verticalement par $0.40\,\mathrm{m}$. Le sang a une masse volumique de $1060\,\mathrm{kg/m^3}$. Si le sang était au repos, la différence de pression entre les deux points serait :
$$
\Delta p=1060\cdot9.81\cdot0.40\,\mathrm{Pa}
\simeq4.16\cdot10^3\,\mathrm{Pa}\simeq31.2\,\mathrm{mmHg}.
$$
La pression est plus élevée au point inférieur. C’est pourquoi la pression artérielle est mesurée sur le bras maintenu à la hauteur du cœur : à une hauteur différente, l’instrument montrerait une valeur supérieure ou inférieure de quelques dizaines de mmHg.
:::

:::osservazione{titolo="Lecture d’un graphique de pression hydrostatique"}
![Pression d’eau au repos : droite de zéro à 19,62 kPa entre zéro et deux mètres de profondeur.](/figure/fisica-semestre-filtro/fluidi/hydrostatic-fr.svg)
:::

## Principe de Pascal et poussée d’Archimède

:::osservazione{titolo="Variations de pression dans une presse hydraulique"}
Un liquide enfermé dans un contenant transmet des changements de pression. Si un piston est pressé, la pression augmente de la même quantité à tous les points du liquide. C’est la base du **presse hydraulique**, composé de deux cylindres reliés de différentes aires, pleins de liquide, chacun fermé par un piston.
:::

:::teorema{#pascal-archimede titolo="Transmission de la pression et poussée d’Archimède"}
Le **principe de Pascal** indique qu’un changement de pression appliqué à un liquide fermé est transmis sans changement à tous les points du liquide. Dans la presse hydraulique, la pression sous les deux pistons est la même, de sorte que :
$$
\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}.
$$
Une petite force sur le petit piston produit une grande force sur le grand piston. Avec $A_2=10A_1$, la force est dix fois plus grande.

Le **principe d’Archimède** indique qu’un corps immergé dans un fluide reçoit une force ascendante, appelée **poussée d’Archimède**, égale au poids du fluide que le corps déplace :
$$
F_A=\rho_f gV_{\mathrm{sub}}.
$$
Dans la formule $\rho_f$ est la masse volumique du fluide, et non celle du corps, et $V_{\mathrm{sub}}$ est le volume de la partie immergée. Un volume $2\,\mathrm{L}=2\cdot10^{-3}\,\mathrm{m^3}$ complètement immergé dans l’eau reçoit une poussée d’Archimède de $1000\cdot9.81\cdot2\cdot10^{-3}\simeq19.6\,\mathrm{N}$, quel que soit le matériau en lequel il est fabriqué.
:::

:::osservazione{titolo="Flottaison et réactions de liaison"}
La poussée d’Archimède existe parce que la pression augmente avec la profondeur. La face inférieure du corps est plus profonde que la face supérieure, de sorte que le fluide le pousse vers le haut avec une force plus grande que celle avec laquelle il pousse la face supérieure vers le bas. Deux forces agissent sur le corps, le poids vers le bas et la poussée d’Archimède vers le haut, et la comparaison entre elles détermine ce qui se passe.

- Si la masse volumique du corps est supérieure à celle du fluide, le poids dépasse la poussée d’Archimède et le corps coule.
- Si elle est plus petite, la poussée d’Archimède dépasse le poids et le corps monte jusqu’à ce qu’il flotte, avec une partie de lui hors du fluide.

Un corps flottant est en équilibre, de sorte que la poussée d’Archimède sur la partie immergée égale le poids, $\rho_fgV_{\mathrm{sub}}=\rho_cgV$. La fraction immergée du volume est la suivante :
$$
\dfrac{V_{\mathrm{sub}}}{V}=\dfrac{\rho_c}{\rho_f}.
$$
La glace a une masse volumique de $917\,\mathrm{kg/m^3}$. Dans l’eau de mer, de masse volumique $1025\,\mathrm{kg/m^3}$, la fraction immergée est $\dfrac{917}{1025}\simeq0.89$. Environ 11 % d’un iceberg émerge donc.

Pour une poussée d’Archimède corporelle entièrement immergée ne dépend pas de la profondeur, car le volume déplacé reste le même. Un corps plus dense que le fluide, suspendu à une corde et immergé, tire la corde avec une force $T=mg-F_A$, moins que son poids. Le poids d’un corps dans l’air et dans l’eau donne donc son volume.

Dans la presse hydraulique, le liquide qui quitte un cylindre entre dans l’autre, de sorte que les volumes déplacés sont égaux, $A_1s_1=A_2s_2$, où $s$ est le déplacement de chaque piston. Le grand piston se déplace moins que le petit. Le travail est le même des deux côtés, $F_1s_1=F_2s_2$ : la presse multiplie la force et non l’énergie.

![Force sur un cube flottant : poids égal et poussée d’Archimède, avec 60 % de son volume submergé.](/figure/fisica-semestre-filtro/fluidi/buoyancy-fr.svg)
:::

## Débit et équation de continuité

:::osservazione{titolo="Vitesse et débit"}
Pour un fluide qui coule dans un tuyau, deux quantités sont utilisées. **Vitesse** $v$ indique la vitesse de déplacement du fluide. **Débit** $Q$ indique la quantité de liquide qui traverse une section du tuyau en une seconde. Le cœur d’un adulte au repos, par exemple, a un débit d’environ $5\,\mathrm{L/min}$.
:::

:::teorema{#continuita titolo="Conservation de la masse"}
Le **débit volumique** est le volume traversant une section divisée par le temps, $Q=\dfrac{\Delta V}{\Delta t}$, et est mesuré en $\mathrm{m^3/s}$. Il est égal à la surface $A$ de la section multipliée par la vitesse moyenne $\bar v$ du fluide. En une seconde, en fait, un cylindre de fluide de base $A$ et de hauteur $\bar v$ traverse la section. Le **débit massique** $\dot m$ est la masse traversant la section en une seconde.
$$
Q=A\bar v,\qquad \dot m=\rho Q.
$$
Dans un tuyau sans fuites ni branches, dans lequel le mouvement ne change pas au fil du temps (écoulement **permanent**), la masse entrant en une seconde correspond à la masse sortante. C’est l’**équation de continuité** :
$$
\rho_1A_1\bar v_1=\rho_2A_2\bar v_2.
$$
Pour un liquide, la masse volumique est constante et se simplifie. On a donc $A_1\bar v_1=A_2\bar v_2$ et le débit volumique est le même dans chaque section. Lorsque le tuyau rétrécit le liquide, il s’écoule plus rapidement et plus lentement.
:::

:::osservazione{titolo="Conservation, accumulation et aires"}
Pour un tuyau de section circulaire $A=\pi r^2$, la surface dépend du carré du rayon. Si le rayon diminue de moitié, l’aire devient un quart et la vitesse quadruple.

L’équation se maintient également lorsque le tuyau se divise en plusieurs branches. À une jonction, le débit entrant correspond à la somme des débits sortants. Dans la circulation, l’aorte a une section d’environ $3\,\mathrm{cm^2}$ et le sang coule dans elle à environ $30\,\mathrm{cm/s}$. Les capillaires sont extrêmement minces mais il y en a des milliards, et leur superficie totale est environ $3000\,\mathrm{cm^2}$, mille fois celle de l’aorte. Le débit est le même, donc dans les capillaires la vitesse est mille fois plus petite, environ $0.3\,\mathrm{mm/s}$. Cette lenteur donne le temps nécessaire pour les échanges avec les tissus.

L’équation de continuité exprime la conservation de la masse, donc elle tient aussi pour les fluides visqueux. Pour un gaz dont la masse volumique change le long du tuyau, le débit massique est conservé et non le débit volumique.

![Deux sections circulaires avec des diamètres en rapport deux contre un : les aires en rapport quatre contre un et les vitesses en rapport un contre quatre.](/figure/fisica-semestre-filtro/fluidi/continuity-fr.svg)
:::

## Équation de Bernoulli et variations de section

:::osservazione{titolo="Travail des forces de pression"}
L’équation de Bernoulli est la conservation de l’énergie appliquée à un fluide fluide. Un volume de fluide a de l’énergie cinétique, parce qu’il se déplace, et de l’énergie potentielle, parce qu’il se trouve à une certaine hauteur. En outre, le fluide derrière lui pousse et travaille sur lui, en proportion de la pression. S’il n’y a pas de friction, la somme de ces trois contributions reste constante le long du tuyau.
:::

:::teorema{#bernoulli titolo="Bilan d’énergie pour un fluide parfait"}
Pour un **fluide parfait**, c’est-à-dire incompressible et sans viscosité, en débit constant, le long du tuyau :
$$
p+\dfrac12\rho v^2+\rho gz=\text{constante}.
$$
Les trois termes sont des énergies par unité de volume et ont l’unité de pression. Le terme $p$ est la pression du fluide. Le terme $\dfrac12\rho v^2$ est l’énergie cinétique par unité de volume. Le terme $\rho gz$ est l’énergie potentielle par unité de volume, la hauteur $z$ étant mesurée vers le haut. Si l’un des trois augmente, la somme des deux autres diminue du même montant.
:::

:::osservazione{titolo="Applications et limites de l’équation de Bernoulli"}
Dans un tuyau horizontal, la hauteur est constante et l’équation se réduit à $p+\dfrac12\rho v^2=\text{constante}$. Lorsque le liquide est plus rapide, la pression est plus faible. Avec l’équation de continuité, il s’ensuit que dans une vitesse de constriction augmente et la pression diminue. Dans la figure plus loin, l’eau passe de $1\,\mathrm{m/s}$ à $3\,\mathrm{m/s}$ et la pression tombe de $\dfrac12\cdot1000\cdot(3^2-1^2)=4000\,\mathrm{Pa}$.

Un second cas est le vidange d’un réservoir ouvert par un petit trou, à une profondeur $\Delta h$ sous la surface. À la surface et à la sortie du trou, la pression est atmosphérique, et la surface tombe si lentement que sa vitesse est négligée. L’équation de Bernoulli donne alors $\rho g\Delta h=\dfrac12\rho v^2$, donc **La loi de Torricelli** :
$$
v=\sqrt{2g\Delta h}.
$$
C’est la même vitesse que celle d’un corps tombant du repos d’une hauteur $\Delta h$. Un trou $0.80\,\mathrm{m}$ sous l’eau de surface sort à $\sqrt{2\cdot9.81\cdot0.80}\simeq4.0\,\mathrm{m/s}$. La valeur est idéale, et dans un vrai frottement de réservoir le réduit légèrement.
:::

:::osservazione{#circolazione titolo="Sténose, anévrisme et récupération de pression"}
Les deux équations décrivent deux altérations des vaisseaux sanguins. Dans un **sténose**, c’est-à-dire un rétrécissement d’une artère, la section diminue. Le sang y coule plus vite et sa pression sur le mur est plus faible. Dans un **anévrisme**, c’est-à-dire une dilatation, la section augmente. Le sang ralentit et la pression sur la paroi est plus élevée, ce qui tend à élargir la dilatation. Le modèle idéal est une première approximation. En vrai frottement sanguin dissipe l’énergie, de sorte que en aval d’une sténose la pression reste inférieure à celle en amont, et les parois des vaisseaux sont élastiques.
:::

:::osservazione{titolo="Comparaison des termes du bilan énergétique"}
![Bilan idéal dans une conduite horizontale. Lorsque la vitesse passe de 1 à 3 mètres par seconde, la pression statique diminue de 4 kPa et la somme des termes énergétiques reste constante.](/figure/fisica-semestre-filtro/fluidi/bernoulli-fr.svg)
:::

## Viscosité et régimes d’écoulement

:::osservazione{titolo="Origine des contraintes visqueuses"}
Les fluides réels ont une friction interne, appelée **viscosité**. Le miel est plus visqueux que l’eau. On pense que le fluide est divisé en couches minces qui glissent les unes sur les autres. La couche en contact avec une paroi stationnaire est au repos, et les couches plus éloignées sont progressivement plus rapides. Chaque couche ralentit la plus rapide qui glisse à côté. Une force est donc nécessaire pour maintenir le mouvement, et l’énergie dépensée devient chaleur.
:::

:::definizione{#viscosita titolo="Fluides newtoniens et régimes d’écoulement"}
La force de frottement entre deux couches, divisée par l’aire de contact, s’appelle la **contrainte de cisaillement** $\tau$. Dans un **Fluide néotonien**, il est proportionnel à la vitesse de la vitesse qui passe d’une couche à l’autre, c’est-à-dire au gradient de vitesse $\dfrac{dv}{dy}$ :
$$
\tau=\eta\left|\dfrac{dv}{dy}\right|,
$$
La constante $\eta$ est la **viscosité** du fluide et est mesurée en $\mathrm{Pa\,s}$. L’eau à $20\,^\circ\mathrm{C}$ présente une viscosité de $1.0\cdot10^{-3}\,\mathrm{Pa\,s}$ et du sang autour de $3.5\cdot10^{-3}\,\mathrm{Pa\,s}$. L’eau est un fluide néotonien. Le sang est un seul environ, car il contient des cellules et sa viscosité change avec la vitesse et le diamètre du vaisseau.
:::

:::osservazione{titolo="Régimes d’écoulement et nombre de Reynolds"}
Un fluide visqueux coule en deux régimes.

- Dans le **régime laminaire**, les couches glissent en ordre sur l’autre sans mélanger. Le flux est silencieux.
- Dans les vortices irréguliers **régime turbulent** se forment et les couches se mélangent. Le flux dissipe plus d’énergie et produit du bruit.

Laminaire et stable sont des propriétés différentes. La stabilité signifie qu’à chaque point la vitesse ne change pas au fil du temps. Le flux sanguin dans les artères est laminaire et non stable, car il se fait à chaque battement.

Le régime est prédit avec le **Nombre de Reynolds**. Pour un tuyau de diamètre $D$ :
$$
\mathrm{Re}=\dfrac{\rho\bar vD}{\eta}
$$
C’est un nombre pur. Dans un tuyau droit, le débit est laminaire si $\mathrm{Re}$ est inférieur à environ 2000 et devient turbulent pour des valeurs beaucoup plus grandes. La valeur seuil dépend de la forme du conduit. Dans l’aorte, avec $\rho=1060\,\mathrm{kg/m^3}$, $\bar v=0.30\,\mathrm{m/s}$, $D=0.020\,\mathrm{m}$ et $\eta=3.5\cdot10^{-3}\,\mathrm{Pa\,s}$, on obtient $\mathrm{Re}\simeq1800$. Le débit est laminaire, proche de la limite. Dans une sténose, la vitesse augmente, le flux devient turbulent et produit un bruit, appelé murmure, qui est entendu avec un stéthoscope.

![Profil parabolique laminaire normalisé : vitesse zéro aux parois, maximale sur l’axe et vitesse moyenne égale à la moitié du maximum.](/figure/fisica-semestre-filtro/fluidi/profile-fr.svg)

Dans le flux laminaire dans un tuyau, la vitesse est nulle à la paroi et la plus grande sur l’axe, et son profil est une parabole. Dans le graphique $x$, la position est le long d’un diamètre, avec l’origine sur l’axe du tuyau.
:::

## Loi de Poiseuille et résistance hydraulique
:::teorema{#poiseuille titolo="Régime laminaire dans une conduite cylindrique"}
Pour faire un flux de fluide visqueux dans un tuyau, il faut une différence de pression entre les deux extrémités, ce qui compense le frottement. **Loi de Poiseuille** donne le débit d’un fluide Newtonien dans un flux laminaire dans un tuyau cylindrique rigide de rayon $r$ et de longueur $L$ :
$$
Q=\dfrac{\pi r^4}{8\eta L}\Delta p,\qquad
R_h=\dfrac{8\eta L}{\pi r^4},\qquad \Delta p=R_hQ.
$$
Dans la formule $\Delta p$, la pression d’entrée est moins la pression de sortie. La quantité $R_h$ est la **résistance hydraulique** du tuyau. Avec elle, la loi prend la forme $\Delta p=R_hQ$, similaire à la loi d’Ohm des circuits électriques : la différence de pression correspond à la tension, le débit au courant. La résistance augmente avec la viscosité et la longueur, et dépend de la quatrième puissance du rayon.
:::

:::osservazione{titolo="Profil de vitesse établi et pertes de pression"}
La vitesse du fluide à la distance $s$ de l’axe du tuyau est :
$$
v(s)=\dfrac{\Delta p}{4\eta L}(r^2-s^2),\qquad
v_{\max}=2\bar v.
$$
La vitesse est nulle à la paroi, où $s=r$, et la plus grande sur l’axe, où $s=0$. La vitesse maximale est le double de la vitesse moyenne.

La dépendance à la quatrième puissance du rayon est le résultat le plus important. Si le rayon se réduit, la résistance devient $2^4=16$ fois plus grande. Pour la même différence de pression, le débit tombe à un seizième. Pour maintenir le même débit, il faut une différence de pression 16 fois plus importante. Une réduction de 16 % du rayon suffit pour réduire de moitié le débit, car $0.84^4\simeq0.50$. Le corps régule ainsi la distribution du sang : les petites artères changent légèrement leur rayon et le débit change beaucoup.
:::

:::teorema{#resistenze-idrauliche titolo="Associations en série et en parallèle"}
Plusieurs tuyaux connectés sont équivalents à un seul tuyau, avec une résistance équivalente $R_{\mathrm{eq}}$. Il y a deux types de connexion. Les tuyaux **en série** sont reliés les uns aux autres. Le même débit passe à travers eux et les différences de pression ajoutent, de sorte que les résistances ajoutent :
$$
R_{\mathrm{eq}}=\sum_iR_i.
$$
Les tuyaux **en parallèle** partent du même point et arrivent au même point. Ils ont la même différence de pression et leurs débits ajoutent, de sorte que les réciproques des résistances ajoutent :
$$
\dfrac1{R_{\mathrm{eq}}}=\sum_i\dfrac1{R_i}.
$$
:::

:::osservazione{titolo="Réseaux et contraintes imposées par la pompe"}
En série, la résistance équivalente est plus grande que chaque résistance. En parallèle, il est plus petit que le plus petit. Deux tuyaux égaux en parallèle, par exemple, ont une résistance équivalente à la moitié de celle d’un seul. Les capillaires sont des milliards de récipientx en parallèle, et c’est pourquoi leur résistance globale est modérée, même si chacun a une résistance énorme.

La puissance dissipée par frottement dans un tuyau est $\mathcal P=\Delta p\,Q=R_hQ^2$. Le cœur d’un adulte au repos pousse $Q=5\,\mathrm{L/min}\simeq8.3\cdot10^{-5}\,\mathrm{m^3/s}$ avec une différence de pression moyenne d’environ $100\,\mathrm{mmHg}\simeq1.3\cdot10^4\,\mathrm{Pa}$, donc il fournit au sang avec une puissance d’environ $1.1\,\mathrm{W}$.

![Réseau série avec débit égal et réseau parallèle avec différence de pression égale ; les lois de combinaison sont indiquées séparément.](/figure/fisica-semestre-filtro/fluidi/network-fr.svg)
:::

## Tension superficielle et loi de Laplace

:::osservazione{titolo="Énergie d’interface"}
La surface d’un liquide se comporte comme un film élastique tendu. Les molécules à l’intérieur du liquide sont attirées par leurs voisins dans toutes les directions. Ceux qui sont à la surface sont attirés seulement vers l’intérieur et latéralement, de sorte que la surface tend à se rétrécir autant que possible. C’est pourquoi une goutte libre est sphérique, car la sphère est la forme avec la plus petite surface pour un volume donné, et certains insectes marchent sur l’eau.
:::

:::definizione{#laplace titolo="Interfaces planes et courbes"}
**Tension superficielle** $\gamma$ mesure cet effet. C’est la force avec laquelle la surface tire le long d’un de ses bords, divisé par la longueur du bord. C’est aussi l’énergie nécessaire pour augmenter la surface d’une unité de surface. Pour l’eau à $20\,^\circ\mathrm{C}$, c’est $0.073\,\mathrm{N/m}$.
$$
[\gamma]=\mathrm{N/m}=\mathrm{J/m^2}.
$$
Une surface courbée, précisément parce qu’elle est sous tension, presse sur le fluide qu’elle enferme. La pression du côté concave est donc plus grande que du côté convexe. **La loi de Laplace** donne cette différence de pression en fonction des deux rayons de courbure $R_1$ et $R_2$ de la surface, mesurés dans deux directions perpendiculaires :
$$
\Delta p=\gamma\left(\dfrac1{R_1}+\dfrac1{R_2}\right).
$$
Plus la surface est courbée, plus le rayon est petit, plus la différence de pression est grande.
:::

:::osservazione{titolo="Courbures et nombre d’interfaces"}
Il y a quatre cas spéciaux.

- **Sphère** de rayon $r$, par exemple une goutte ou une bulle d’air dans un liquide. Les deux rayons sont égaux à $r$, donc $\Delta p=\dfrac{2\gamma}{r}$.
- **Cylindre** du rayon $r$. Un rayon est $r$ et l’autre est infini, donc $\Delta p=\dfrac{\gamma}{r}$.
- **Surface plane**. Les deux rayons sont infinis, donc $\Delta p=0$.
- **Bombe de savon**. Le mur est un film avec deux surfaces, un intérieur et un extérieur, donc l’effet est double : $\Delta p=\dfrac{4\gamma}{r}$.

Les **alvéoles** des poumons sont de petites cavités presque sphériques, bordées à l’intérieur d’un film liquide. Selon la loi de Laplace, un alvéole plus petit exige une pression plus forte pour rester ouvert. Avec la tension de surface de l’eau, les petits alvéoles s’effondreraient. Le liquide contient cependant une substance, **surfactant**, qui réduit la tension de surface, surtout lorsque l’alvéole est petit. Les bébés prématurés, qui ne produisent pas encore de surfactant, ont de graves difficultés respiratoires pour cette raison.

![Comparaison des courbes : plan, cylindre, sphère avec une interface et bulle de savon avec deux interfaces.](/figure/fisica-semestre-filtro/fluidi/laplace-fr.svg)
:::

## Capillarité

:::osservazione{titolo="Géométrie du ménisque"}
La **capillarité** est la montée, ou chute, d’un liquide dans un tube très mince, appelé capillaire. Cela dépend de l’attraction entre le liquide et le mur. Lorsque la surface du liquide touche la paroi, elle forme un angle avec elle, appelé **angle de contact** $\theta$, mesuré sur le côté liquide. Si le liquide est attiré par la paroi plus que par lui-même, comme l’eau sur le verre, l’angle est inférieur à $90^\circ$ et la surface dans le tube, appelé le ménisque, est concave. Le liquide est dit pour humidifier le mur. Si l’inverse se produit, comme pour le mercure sur le verre, l’angle est supérieur à $90^\circ$ et le ménisque est convexe.
:::

:::teorema{#capillarita titolo="Ascension et dépression capillaires"}
Dans un tube vertical de rayon $r$ trempé dans un liquide, la tension superficielle tire le liquide vers le haut tout au long de la circonférence de contact, de la longueur $2\pi r$. La composante verticale de cette force est $2\pi r\gamma\cos\theta$. Le liquide monte jusqu’à ce que cette force égale le poids de la colonne relevée, du volume $\pi r^2h$. L’égalité donne la hauteur $h$, connue sous le nom de **loi de Jurin** :
$$
2\pi r\gamma\cos\theta=\rho g\pi r^2h,
\qquad h=\dfrac{2\gamma\cos\theta}{\rho gr}.
$$
La hauteur est inversement proportionnelle au rayon : dans un tube de la moitié du rayon, le liquide monte deux fois plus haut. Pour l’eau dans un tube de verre, avec $\theta\simeq0$ et $r=0.50\,\mathrm{mm}$, on obtient $h=\dfrac{2\cdot0.072}{1000\cdot9.81\cdot5.0\cdot10^{-4}}\simeq2.9\,\mathrm{cm}$, comme dans la figure plus loin.
:::

:::osservazione{titolo="Ascension, dépression et limites du modèle"}
Le signe de $h$ dépend de $\cos\theta$.

- Si $\theta<90^\circ$ le cosinus est positive et le liquide se lève dans le tube. C’est le cas de l’eau en verre.
- Si $\theta>90^\circ$ le cosinus est négative et que le liquide dans le tube tombe sous le niveau extérieur. C’est le cas du mercure dans le verre.
- Si $\theta=90^\circ$ le niveau ne change pas.

La même loi est obtenue de la loi de Laplace. Sous un ménisque concave, la pression du liquide est inférieure à celle de l’air, d’une quantité $\dfrac{2\gamma\cos\theta}{r}$. Le liquide monte jusqu’à ce que la pression $\rho gh$ de la colonne compense cette différence. Une fois l’équilibre atteint, le liquide reste au repos.

![Hauteur capillaire par rapport au rayon pour l’eau avec angle de contact zéro : 5,87 cm à 0,25 mm, 2,94 cm à 0,50 mm et 1,47 cm à 1,00 mm.](/figure/fisica-semestre-filtro/fluidi/capillary-fr.svg)
:::
