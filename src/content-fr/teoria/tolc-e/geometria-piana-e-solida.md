---
titolo: "Géométrie plane et géométrie dans l’espace"
sommario: "Étudier les angles, les triangles, les figures semblables, les polygones, les cercles et les disques. Appliquer le théorème de Pythagore et calculer des périmètres, des aires, des surfaces et des volumes de solides."
---

## Segments et angles

:::definizione{#segmenti-e-angoli titolo="Mesurer des segments et des angles"}
Un **segment** est la partie d’une droite entre deux points appelés paramètres. Nous écrivons $A$ et $B$ pour les paramètres et $AB$ pour le segment et sa longueur. Le **milieu** divise le segment en deux parties égales.

Un **angle** est la région du plan entre deux rayons avec un point d’arrêt commun, le **sommet**. L’angle avec le sommet $O$ dont les côtés passent par $A$ et $B$ est indiqué par $A\widehat{O}B$. Les angles sont mesurés en **degrés**, représentés par $^\circ$. Un tour complet autour du sommet mesure $360^\circ$.

| Angle | Mesure |
|---|---|
| plein | $360^\circ$ |
| plat | $180^\circ$ |
| droite | $90^\circ$ |
| aigu | inférieur à $90^\circ$ |
| obtus | entre $90^\circ$ et $180^\circ$ |

Deux droites se rencontrent à un angle droit sont **perpendiculaires**. Deux angles sont **complémentaires** si leurs mesures s’additionnent à $90^\circ$ et **supplémentaires** s’ils s’additionnent à $180^\circ$. Un angle de $28^\circ$ a un complément de $90^\circ - 28^\circ = 62^\circ$ et un supplément de $180^\circ - 28^\circ = 152^\circ$.

Dans un diagramme circulaire, un tour complet représente le total, donc une catégorie représentant $25\%$ du total occupe un angle de $0{,}25 \cdot 360^\circ = 90^\circ$.
:::

:::teorema{#angoli-tra-rette titolo="Angles opposés par le sommet et droites parallèles"}
Deux droites de jonction forment quatre angles. Deux angles qui se trouvent en face sont appelés **angles opposés par le sommet**. Ils ont une mesure égale parce qu’ils sont supplémentaires au même angle.

Deux droites distinctes dans le même plan sont **parallèles** si elles ne se croisent jamais. Une droite traversant les deux est appelée un **sécante**. Il forme huit angles avec les droites parallèles.

- **Angles correspondants** occupe la même position que les droites parallèles et sont égales.
- **Angles alternes-internes** se trouve entre les droites parallèles sur les côtés opposés de la transversale et sont égales.
- Les **angles intérieurs du même côté de la sécante** se trouve entre les droites parallèles du même côté de la transversale et sont supplémentaires.

Si l’un des huit angles mesure $58^\circ$, les quatre angles aigus mesurent $58^\circ$ et les quatre angles obtus mesurent $180^\circ - 58^\circ = 122^\circ$.
:::

::grafico{assi=0 uguale=1 linee="-3,0 4.4,0;-3,2 4.4,2;-0.79,-1.27 2.07,3.31;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.43 0.37,0.47 0.32,0.51;1.85,2 1.85,2.07 1.83,2.13 1.82,2.2 1.79,2.26 1.76,2.32 1.72,2.37 1.67,2.43 1.62,2.47 1.57,2.51;0.65,2 0.65,1.93 0.66,1.87 0.68,1.8 0.71,1.74 0.74,1.68 0.78,1.63 0.83,1.57 0.88,1.53 0.93,1.49;1.01,1.62 1.05,1.6 1.1,1.58 1.14,1.56 1.19,1.55 1.24,1.55 1.29,1.55 1.33,1.56 1.38,1.57 1.42,1.59 1.47,1.61 1.51,1.63 1.55,1.66 1.58,1.69 1.61,1.73 1.64,1.77 1.66,1.81 1.68,1.86 1.69,1.9 1.7,1.95 1.7,2" etichette="0.72,0.22,58°;1.97,2.22,58°;-0.2,1.55,58°;1.7,1.35,122°;4.55,-0.1,r;4.55,1.9,s;2.22,3.31,t" xmin=-3.4 xmax=5.2 ymin=-1.6 ymax=3.7 legenda=0 titolo="Les droites parallèles $r$ et $s$ sont coupées par un $t$ transversal. Les quatre angles aigus mesurent $58^\circ$ et les quatre angles obtus mesurent $122^\circ$"}

## Triangles

:::definizione{#classificazione-triangoli titolo="Classification des triangles"}
Un **triangle** a trois points non collinéaires appelés **sommets**. Les segments qui rejoignent chaque paire de sommets sont ses **côtés**. On peut classer les triangles par leur longueur du côté.

- Un triangle **équilatéral** a trois côtés égaux.
- Un triangle **isocèle** a deux côtés égaux. Le troisième côté est appelé la **base**. Les deux angles adjacents à la base, appelés angles de base, sont égaux.
- Un triangle **scalène** a trois côtés de longueurs différentes.

Par ses angles, un triangle est **aigu** s’il a trois angles aigus, **droite** s’il a un angle droit et **obtus** s’il a un angle obtus.

Une **hauteur** est un segment perpendiculaire d’un sommet vers le côté opposé ou son extension. Sa longueur est l’**hauteur** par rapport à ce côté. Dans un triangle isocèle, la hauteur jusqu’à la base passe par son point médian et divise le triangle en deux triangles droit congruents.

Dans chaque triangle, la longueur de chaque côté est inférieure à la somme des deux autres longueurs. Les segments de longueurs $3$, $4$ et $9$ ne peuvent pas former de triangle parce que $9 > 3 + 4$.
:::

:::teorema{#somma-angoli-triangolo titolo="Somme des angles intérieurs d’un triangle"}
Les angles intérieurs de tout triangle s’additionnent jusqu’à $180^\circ$. En dénotant leurs mesures par $\alpha$, $\beta$ et $\gamma$ (alpha, bêta et gamma), nous écrivons
$$
\alpha + \beta + \gamma = 180^\circ.
$$
Pour voir pourquoi, tracer une droite à travers un sommet parallèle au côté opposé. Trois angles adjacents à ce sommet forment un angle plat. L’un est l’angle intérieur du sommet. Les deux autres sont égaux aux angles intérieurs restants par la règle des angles intérieurs alternés.

Si deux angles sont connus, trouvez le troisième par soustraction. Par exemple, si $\alpha = 52^\circ$ et $\beta = 71^\circ$, alors $\gamma = 180^\circ - 52^\circ - 71^\circ = 57^\circ$. Trois faits utiles découlent de la somme de l’angle.

- Dans un triangle équilatéral, les trois angles sont égaux, de sorte que chaque mesure $60^\circ$.
- Dans un triangle droit, les deux angles aigus sont complémentaires.
- Un **angle extérieur** est formé d’un côté et l’extension d’un côté adjacent. Elle est supplémentaire à l’angle intérieur à ce sommet, donc elle égale la somme des deux angles intérieurs restants. Dans notre exemple, l’angle extérieur adjacent à $\gamma$ mesure $180^\circ - 57^\circ = 123^\circ$, ce qui équivaut à $52^\circ + 71^\circ$.
:::

:::teorema{#criteri-di-congruenza titolo="Critères d’égalité des triangles"}
Deux triangles sont **superposables** si l’un peut être placé exactement sur l’autre. Tous les côtés et angles correspondants sont alors égaux. L’un des ensembles de mesures d’égale valeur suivants suffit à prouver la congruence.

- **Côté-angle-côté (CAC)** nécessite deux côtés correspondants et l’angle inclus.
- **Angle-côté-angle (ACA)** nécessite deux angles correspondants et le côté entre eux.
- **Côté-côté-côté (CCC)** nécessite les trois côtés correspondants.

Une diagonale d’un rectangle rejoint deux sommets opposés. Il divise le rectangle en deux triangles qui partagent la diagonale et ont des côtés correspondants égaux parce que les côtés opposés du rectangle sont égaux. Par SSS les triangles sont congruents, donc chacun a la moitié de la surface du rectangle.
:::

:::teorema{#teorema-di-pitagora titolo="Théorème de Pythagore"}
Dans un triangle droit, les deux côtés formant l’angle droit sont le **cathètes** et le côté opposé à l’angle droit est l’**hypoténuse**. L’hypoténuse est le côté le plus long. Si $a$ et $b$ désignent les longueurs des côtés de l’angle droit et $c$ la longueur de l’hypoténuse, alors
$$
a^2 + b^2 = c^2.
$$
Cette relation permet de calculer un côté lorsque les deux autres sont connus.

- Pour des côtés de l’angle droit de longueurs $6$ et $8$, on obtient $c^2 = 36 + 64 = 100$, donc $c = \sqrt{100} = 10$.
- Pour une hypoténuse de longueur $26$ et un côté de l’angle droit de longueur $10$, on obtient $b^2 = 26^2 - 10^2 = 676 - 100 = 576$, donc $b = 24$.

La réciproque est également vraie. Si les longueurs latérales d’un triangle satisfont à $a^2 + b^2 = c^2$, c’est un triangle droit avec son angle droit opposé à la longueur $c$. Par exemple, un triangle avec les côtés $20$, $21$ et $29$ est un triangle droit parce que $400 + 441 = 841 = 29^2$.

Trois entiers positifs satisfaisant cette relation forment un triple pythagore. Les triples courants comprennent $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ et $(7, 24, 25)$. Multiplier les trois nombres par le même entier positif donne un autre triple. Par exemple, $(3, 4, 5)$ donne $(6, 8, 10)$ et $(9, 12, 15)$.
:::

:::teorema{#triangoli-notevoli titolo="Triangles rectangles remarquables"}
Une diagonale divise un carré de longueur du côté $l$ en deux triangles droits isocèles. Chaque angle aigu mesure $45^\circ$. Par le théorème Pythagore, la diagonale $d$ satisfait $d^2 = l^2 + l^2 = 2l^2$, donc
$$
d = l\sqrt{2}.
$$
Une hauteur divise un triangle équilatéral de longueur du côté $l$ en deux triangles droit avec des angles aigus de $30^\circ$ et $60^\circ$. Dans chaque triangle, l’hypoténuse mesure $l$ et le côté opposé à l’angle de $30^\circ$ mesure $\dfrac{l}{2}$. La hauteur $h$ satisfait donc $h^2 = l^2 - \left(\dfrac{l}{2}\right)^2 = \dfrac{3}{4}\,l^2$, donc
$$
h = \frac{l\sqrt{3}}{2}.
$$
Dans un triangle rectangle dont les angles aigus mesurent $30^\circ$ et $60^\circ$, le petit côté de l’angle droit mesure la moitié de l’hypoténuse. On obtient la longueur du grand côté de l’angle droit en multipliant celle du petit côté par $\sqrt{3}$. Si l’hypoténuse mesure $10$, les côtés de l’angle droit mesurent $5$ et $5\sqrt{3}$. Un carré avec la longueur du côté $7$ a la longueur diagonale $7\sqrt{2}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 2.6,2.6;5,0 7,0 7,3.46" linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;0,0 2.6,2.6;5,0 9,0 7,3.46 5,0;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.42;5.6,0 5.6,0.06 5.59,0.12 5.57,0.19 5.55,0.24 5.52,0.3 5.49,0.35 5.45,0.4 5.4,0.45 5.35,0.49 5.3,0.52;6.62,2.81 6.68,2.78 6.74,2.76 6.81,2.74 6.87,2.73 6.93,2.72 7,2.71;2.35,0 2.35,0.25 2.6,0.25;6.75,0 6.75,0.25 7,0.25" segmenti="7,0,7,3.46" etichette="1.2,-0.45,1;2.75,1.2,1;0.55,1.4,√2;0.75,0.16,45°;5.9,-0.45,1;5.45,1.83,2;7.15,1.53,√3;5.72,0.2,60°;6.38,2.26,30°" xmin=-0.7 xmax=9.8 ymin=-0.8 ymax=4.1 legenda=0 titolo="Sur la gauche, un carré avec une longueur du côté $1$ a une diagonale de longueur $\sqrt{2}$. À droite, la hauteur du triangle équilatéral de côté $2$ le partage en deux triangles rectangles dont les côtés de l’angle droit mesurent $1$ et $\sqrt{3}$."}

## Similitude et théorème de Thalès

:::definizione{#triangoli-simili titolo="Triangles semblables"}
Deux triangles sont **semblables** si leurs angles correspondants sont égaux. Les côtés opposés à des angles égaux sont des côtés correspondants. Dans des triangles similaires, le rapport des longueurs latérales correspondantes est le même pour les trois paires. Ce **rapport de similitude** est indiqué par $k$.

Inversement, deux triangles avec des longueurs latérales proportionnelles sont semblables. Le triangle avec les côtés $2$, $3$ et $4$ est similaire au triangle avec les côtés $5$, $7{,}5$ et $10$ parce que les trois rapports sont égaux.
$$
\frac{5}{2} = \frac{7{,}5}{3} = \frac{10}{4} = 2{,}5.
$$
Les angles d’un triangle s’additionnent à $180^\circ$, de sorte que deux paires d’angles correspondants égaux garantissent que la troisième paire est égale aussi. Nous pouvons utiliser ce test de similarité pour trouver des longueurs difficiles à mesurer. Sur le sol, un poteau vertical et un bâtiment forment des triangles droit semblables avec leurs ombres parce que la lumière du soleil frappe à la fois à un angle identique. Supposons qu’un poteau de hauteur $3\,\mathrm{m}$ jette une ombre de longueur $2\,\mathrm{m}$ et que le bâtiment jette une ombre de longueur $14\,\mathrm{m}$ en même temps. La hauteur $x$ du bâtiment satisfait $x : 14 = 3 : 2$, donc $x = \dfrac{3 \cdot 14}{2} = 21\,\mathrm{m}$.
:::

:::teorema{#teorema-di-talete titolo="Théorème de Thalès"}
Trois droites parallèles ou plus découpent sur deux sécantes des segments de longueurs proportionnelles. Le rapport de deux segments sur un transversal est égal au rapport des segments correspondants sur l’autre. Si les parallèles rencontrent la première transversale à $A$, $B$, $C$ et la seconde à $A'$, $B'$, $C'$, alors
$$
\frac{AB}{BC} = \frac{A'B'}{B'C'}.
$$
Si $AB = 2$, $BC = 3$ et $A'B' = 4$, alors $\dfrac{2}{3} = \dfrac{4}{B'C'}$, donnant $B'C' = 6$.

Dans le triangle $ABC$, une droite parallèle à $BC$ correspond à $AB$ à $D$ et $AC$ à $E$. Les triangles $ADE$ et $ABC$ partagent un angle et ont des angles correspondants égaux aux $D$ et $B$. Ils sont donc similaires, donc
$$
\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}.
$$
Pour $AD = 2$, $AB = 8$ et $BC = 12$, nous obtenons $DE = \dfrac{2}{8} \cdot 12 = 3$.
:::

::grafico{assi=0 uguale=1 linee="-1.2,0 13,0;-1.2,2.94 13,2.94;-1.2,4.9 13,4.9;-0.13,-0.64 1.11,5.54;12.73,-0.34 2.79,5.24" punti="0.98,4.9,pieno;0.59,2.94,pieno;0,0,pieno;3.4,4.9,pieno;6.89,2.94,pieno;12.12,0,pieno" etichette="0.43,5.15,A;-0.01,3.19,B;-0.6,0.25,C;3.7,5.15,A′;7.19,3.19,B′;12.42,0.25,C′;0.98,3.82,2;0.49,1.37,3;5.39,3.97,4;9.75,1.52,6" xmin=-1.6 xmax=13.6 ymin=-1 ymax=5.9 legenda=0 titolo="Trois droites parallèles croisent deux transversales. Les segments $AB = 2$ et $BC = 3$ sont proportionnels aux segments correspondants $A'B' = 4$ et $B'C' = 6$"}

:::attenzione
Lors de la comparaison des triangles similaires $ADE$ et $ABC$, correspondre à $AD$ avec l’ensemble du côté $AB$. Pour $AD = 2$ et $DB = 6$, le rapport des côtés correspondants est $\dfrac{DE}{BC} = \dfrac{2}{8}$. Le rapport $\dfrac{2}{6}$ est à la place égal à $\dfrac{AE}{EC}$ par le théorème de Thalès.
:::

## Quadrilatères et polygones réguliers

:::definizione{#quadrilateri titolo="Quadrilatères"}
Un **polygone** est une figure plane délimitée par une chaîne fermée de segments de ligne, ses côtés. Une **diagonale** rejoint deux sommets non adjacents. Un **quadrilatère** est un polygone à quatre côtés.

| Quadrilatère | Définition | Propriétés |
|---|---|---|
| Trapèze | Deux côtés parallèles appelés bases | La hauteur est la distance entre les bases |
| Parallélogramme | Les côtés opposés sont parallèles | Les côtés opposés sont égaux, les angles opposés sont égaux et les diagonales se biscendent les unes les autres. |
| Rectangle | Quatre angles droits | Les diagonales ont des longueurs égales |
| Losange | Quatre côtés égaux | Les diagonales sont perpendiculaires |
| Carré | Quatre angles droits et quatre côtés égaux | Les diagonales sont perpendiculaires et ont des longueurs égales |

Les rectangles, les losange et les carrés sont tous des parallélogrammes et partagent leurs propriétés. Dans un parallélogramme, les angles adjacents sont supplémentaires car ils sont des angles intérieurs à côté identique entre les droites parallèles. Si un angle mesure $70^\circ$, les angles restants mesurent $110^\circ$, $70^\circ$ et $110^\circ$.

Les diagonales d’un losange le divisent en quatre triangles de droite congruents. Les côtés de l’angle droit sont la moitié des diagonales et l’hypoténuse est un côté du losange. Si les diagonales ont des longueurs $6$ et $8$, la longueur du côté est $\sqrt{3^2 + 4^2} = 5$.
:::

:::teorema{#somma-angoli-poligono titolo="Somme des angles intérieurs d’un polygone"}
Un polygone est **convexe** si tous ses angles intérieurs sont inférieurs à $180^\circ$. La somme des angles intérieurs d’un polygone convexe avec les côtés $n$ est
$$
(n - 2) \cdot 180^\circ.
$$
En tirant toutes les diagonales d’un sommet, on divise le polygone en triangles $n - 2$. Les angles de chaque triangle s’additionnent à $180^\circ$, ce qui donne un total de $2 \cdot 180^\circ = 360^\circ$ pour un quadrilatère et de $4 \cdot 180^\circ = 720^\circ$ pour un hexagone.

Un **polygone régulier** a des côtés égaux et des angles égaux. Pour trouver chaque angle intérieur, divisez la somme par $n$. Pour un hexagone régulier, chaque angle mesure $\dfrac{720^\circ}{6} = 120^\circ$.

Les angles extérieurs de tout polygone convexe, un à chaque sommet, s’additionnent jusqu’à $360^\circ$. Dans un polygone régulier, chaque angle extérieur mesure donc $\dfrac{360^\circ}{n}$. Nous pouvons utiliser cette relation pour trouver le nombre de côtés. Un polygone régulier avec des angles extérieurs de $40^\circ$ a des côtés $\dfrac{360}{40} = 9$.
:::

::grafico{assi=0 uguale=1 poligoni="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2" linee="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2 0,2.4" segmenti="0,2.4,-2.08,-1.2;0,2.4,0,-2.4;0,2.4,2.08,-1.2" etichette="-1.6,0.75,1;-0.75,-0.55,2;0.55,-0.55,3;1.4,0.75,4" xmin=-4.4 xmax=4.4 ymin=-2.8 ymax=2.9 legenda=0 titolo="Les diagonales d’un sommet divisent l’hexagone en triangles $6 - 2 = 4$, de sorte que les angles intérieurs s’additionnent à $4 \cdot 180^\circ = 720^\circ$"}

## Périmètres et aires

:::teorema{#aree-poligoni titolo="Périmètres et aires de polygones"}
Le **périmètre** d’un polygone est la somme de ses longueurs latérales. Son **aire** mesure la quantité du plan qu’il couvre. Un carré de côté $1\,\mathrm{cm}$ a pour aire $1\,\mathrm{cm}^2$, ce qui se lit « un centimètre carré ».

| Figure | Aire | Exemple |
|---|---|---|
| Rectangle avec base $b$ et hauteur $h$ | $b \cdot h$ | $7 \cdot 4 = 28$ |
| Carré avec longueur du côté $l$ | $l^2$ | $5^2 = 25$ |
| Parallélogramme avec base $b$ et hauteur $h$ | $b \cdot h$ | $8 \cdot 5 = 40$ |
| Triangle avec base $b$ et hauteur $h$ | $\dfrac{b \cdot h}{2}$ | $\dfrac{10 \cdot 6}{2} = 30$ |
| Losange avec diagonales $d_1$ et $d_2$ | $\dfrac{d_1 \cdot d_2}{2}$ | $\dfrac{8 \cdot 6}{2} = 24$ |
| Trapèze avec bases $B$ et $b$ et hauteur $h$ | $\dfrac{(B + b) \cdot h}{2}$ | $\dfrac{(9 + 5) \cdot 4}{2} = 28$ |

Dans chaque formule, la hauteur est perpendiculaire à la base. La coupe d’une pièce triangulaire d’une extrémité d’un parallélogramme et son déplacement à l’autre extrémité donne un rectangle avec la même base, la même hauteur et la même surface. Une diagonale divise un parallélogramme en deux triangles congruents, de sorte que la surface d’un triangle est la moitié du produit de sa base et de sa hauteur. Dans un triangle droit, un côté sert de base et l’autre de hauteur.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.2,2.5 1.2,2.5;7,0 12.2,0 10.6,2.5 8,2.5" linee="0,0 4,0 5.2,2.5 1.2,2.5 0,0;7,0 12.2,0 10.6,2.5 8,2.5 7,0;1.2,0.25 1.45,0.25 1.45,0;8,0.25 8.25,0.25 8.25,0" segmenti="1.2,2.5,1.2,0;8,2.5,8,0" etichette="2.4,-0.5,b;1.35,1.15,h;9.5,-0.5,B;9.2,2.7,b;8.15,1.15,h" xmin=-0.6 xmax=12.8 ymin=-0.9 ymax=3.3 legenda=0 titolo="Sur la gauche, un parallélogramme avec la base $b$, la hauteur $h$ et la surface $b \cdot h$. Sur la droite, un trapèze avec bases $B$ et $b$, hauteur $h$ et surface $\dfrac{(B + b) \cdot h}{2}$"}

:::esempio{titolo="Aire d’un triangle équilatéral et d’un hexagone régulier"}
Un triangle équilatéral de côté $l$ a la hauteur $\dfrac{l\sqrt{3}}{2}$, donc sa surface est
$$
\frac{1}{2} \cdot l \cdot \frac{l\sqrt{3}}{2} = \frac{l^2\sqrt{3}}{4}.
$$
Pour $l = 4$, l’aire est $4\sqrt{3}$. L’intégration du centre d’un hexagone régulier à ses sommets donne six triangles équilatéraux avec la même longueur du côté que l’hexagone. Un hexagone régulier avec la longueur du côté $4$ a donc la surface $6 \cdot 4\sqrt{3} = 24\sqrt{3}$.
:::

## Cercles et disques

:::definizione{#circonferenza-e-cerchio titolo="Cercles et disques"}
Le **cercle** avec centre $O$ et rayon $r$ est l’ensemble des points dans le plan à la distance $r$ de $O$. Le **disque** est la région délimitée par le cercle. Un **corde** est un segment avec les deux paramètres sur le cercle. Un accord passant par le centre est un **diamètre** et a une longueur $2r$. Un **arc** est une partie du cercle entre deux de ses points.

Le rapport d’un cercle avec son diamètre est le même pour chaque cercle. Ce numéro irrationnel est indiqué par la lettre grecque $\pi$ (pi), avec $\pi = 3{,}14159\dots$. Dans les calculs, nous utilisons souvent $\pi \approx 3{,}14$, où $\approx$ signifie « est approximativement égal à ». La circonférence $C$ du cercle et l’aire $A$ du disque sont
$$
C = 2\pi r, \qquad A = \pi r^2.
$$
Pour $r = 4\,\mathrm{cm}$, vous obtenez $C = 8\pi \approx 25{,}12\,\mathrm{cm}$ et $A = 16\pi \approx 50{,}24\,\mathrm{cm}^2$.

La région entre deux cercles concentriques avec le rayon $R > r$ est appelée un **couronne circulaire**. Soustraire l’aire du disque plus petit de celle du disque plus grand. Pour $R = 5$ et $r = 3$, l’aire est $25\pi - 9\pi = 16\pi$.
:::

:::teorema{#arco-e-settore titolo="Longueur d’un arc et aire d’un secteur"}
Un **angle au centre** a son sommet au centre du cercle. Un **secteur circulaire** est la région du disque entre les deux rayons qui forment l’angle. La longueur de l’arc et la surface du secteur sont directement proportionnelles à la mesure $\alpha$ de l’angle central. Un tour complet correspond à la circonférence et au disque entier. Ainsi
$$
\text{arc} = \frac{\alpha}{360^\circ} \cdot 2\pi r, \qquad \text{secteur} = \frac{\alpha}{360^\circ} \cdot \pi r^2.
$$
Avec $r = 6$ et $\alpha = 60^\circ$, la fraction est $\dfrac{60}{360} = \dfrac{1}{6}$. La longueur de l’arc est $\dfrac{1}{6} \cdot 12\pi = 2\pi$ et l’aire du secteur est $\dfrac{1}{6} \cdot 36\pi = 6\pi$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 5.98,0.52 5.91,1.04 5.8,1.55 5.64,2.05 5.44,2.54 5.2,3 4.91,3.44 4.6,3.86 4.24,4.24 3.86,4.6 3.44,4.91 3,5.2" linee="6,0 5.99,0.42 5.94,0.84 5.87,1.25 5.77,1.65 5.64,2.05 5.48,2.44 5.3,2.82 5.09,3.18 4.85,3.53 4.6,3.86 4.32,4.17 4.01,4.46 3.69,4.73 3.36,4.97 3,5.2 2.63,5.39 2.25,5.56 1.85,5.71 1.45,5.82 1.04,5.91 0.63,5.97 0.21,6 -0.21,6 -0.63,5.97 -1.04,5.91 -1.45,5.82 -1.85,5.71 -2.25,5.56 -2.63,5.39 -3,5.2 -3.36,4.97 -3.69,4.73 -4.01,4.46 -4.32,4.17 -4.6,3.86 -4.85,3.53 -5.09,3.18 -5.3,2.82 -5.48,2.44 -5.64,2.05 -5.77,1.65 -5.87,1.25 -5.94,0.84 -5.99,0.42 -6,0 -5.99,-0.42 -5.94,-0.84 -5.87,-1.25 -5.77,-1.65 -5.64,-2.05 -5.48,-2.44 -5.3,-2.82 -5.09,-3.18 -4.85,-3.53 -4.6,-3.86 -4.32,-4.17 -4.01,-4.46 -3.69,-4.73 -3.36,-4.97 -3,-5.2 -2.63,-5.39 -2.25,-5.56 -1.85,-5.71 -1.45,-5.82 -1.04,-5.91 -0.63,-5.97 -0.21,-6 0.21,-6 0.63,-5.97 1.04,-5.91 1.45,-5.82 1.85,-5.71 2.25,-5.56 2.63,-5.39 3,-5.2 3.36,-4.97 3.69,-4.73 4.01,-4.46 4.32,-4.17 4.6,-3.86 4.85,-3.53 5.09,-3.18 5.3,-2.82 5.48,-2.44 5.64,-2.05 5.77,-1.65 5.87,-1.25 5.94,-0.84 5.99,-0.42 6,0;0,0 6,0;0,0 3,5.2;1.3,0 1.29,0.14 1.27,0.27 1.24,0.4 1.19,0.53 1.13,0.65 1.05,0.76 0.97,0.87 0.87,0.97 0.76,1.05 0.65,1.13" punti="0,0,pieno" etichette="-0.75,-0.75,O;2.8,-0.75,6;1.6,0.55,60°;5.6,3.4,arc" xmin=-10.5 xmax=10.5 ymin=-6.9 ymax=6.9 legenda=0 titolo="Avec rayon $6$ et angle central $60^\circ$, le secteur ombragé couvre $\dfrac{1}{6}$ du disque et son arc couvre $\dfrac{1}{6}$ du cercle"}

:::teorema{#angoli-al-centro-e-alla-circonferenza titolo="Angles au centre et angles inscrits"}
Un **angle inscrit** a son sommet sur un cercle et ses côtés rencontrent le cercle en deux autres points. L’arc entre ces points est l’arc de l’angle *intercepte*. Un angle inscrit est la moitié de l’angle central qui sous-tend le même arc. Si l’angle central mesure $100^\circ$, l’angle inscrit mesure $50^\circ$.

- Les angles attribués qui sous-tendent le même arc sont égaux car chacun mesure la moitié du même angle central.
- Un angle inscrit subtendant un demi-cercle est un angle droit parce que l’angle central correspondant est droit. Un triangle d’un diamètre d’un côté et son troisième sommet sur le cercle est donc un triangle rectangle avec le diamètre comme hypoténuse.
:::

::grafico{assi=0 uguale=1 linee="3,0 2.99,0.21 2.97,0.42 2.93,0.62 2.88,0.83 2.82,1.03 2.74,1.22 2.65,1.41 2.54,1.59 2.43,1.76 2.3,1.93 2.16,2.08 2.01,2.23 1.85,2.36 1.68,2.49 1.5,2.6 1.32,2.7 1.12,2.78 0.93,2.85 0.73,2.91 0.52,2.95 0.31,2.98 0.1,3 -0.1,3 -0.31,2.98 -0.52,2.95 -0.73,2.91 -0.93,2.85 -1.12,2.78 -1.32,2.7 -1.5,2.6 -1.68,2.49 -1.85,2.36 -2.01,2.23 -2.16,2.08 -2.3,1.93 -2.43,1.76 -2.54,1.59 -2.65,1.41 -2.74,1.22 -2.82,1.03 -2.88,0.83 -2.93,0.62 -2.97,0.42 -2.99,0.21 -3,0 -2.99,-0.21 -2.97,-0.42 -2.93,-0.62 -2.88,-0.83 -2.82,-1.03 -2.74,-1.22 -2.65,-1.41 -2.54,-1.59 -2.43,-1.76 -2.3,-1.93 -2.16,-2.08 -2.01,-2.23 -1.85,-2.36 -1.68,-2.49 -1.5,-2.6 -1.32,-2.7 -1.12,-2.78 -0.93,-2.85 -0.73,-2.91 -0.52,-2.95 -0.31,-2.98 -0.1,-3 0.1,-3 0.31,-2.98 0.52,-2.95 0.73,-2.91 0.93,-2.85 1.12,-2.78 1.32,-2.7 1.5,-2.6 1.68,-2.49 1.85,-2.36 2.01,-2.23 2.16,-2.08 2.3,-1.93 2.43,-1.76 2.54,-1.59 2.65,-1.41 2.74,-1.22 2.82,-1.03 2.88,-0.83 2.93,-0.62 2.97,-0.42 2.99,-0.21 3,0;2.6,-1.5 0,0 1.03,2.82;2.6,-1.5 -2.82,-1.03 1.03,2.82;0.48,-0.27 0.5,-0.22 0.52,-0.17 0.54,-0.11 0.55,-0.05 0.55,0.01 0.55,0.07 0.53,0.13 0.52,0.19 0.49,0.24 0.46,0.3 0.43,0.34 0.39,0.39 0.34,0.43 0.3,0.46 0.24,0.49 0.19,0.52;-1.92,-1.1 -1.92,-1.01 -1.93,-0.91 -1.94,-0.81 -1.97,-0.72 -2.01,-0.63 -2.06,-0.54 -2.12,-0.46 -2.18,-0.39" punti="0,0,pieno;2.6,-1.5,pieno;1.03,2.82,pieno;-2.82,-1.03,pieno" etichette="-0.45,-0.55,O;2.8,-1.85,A;1.13,3.07,B;-3.37,-1.23,C;0.7,0.25,100°;-1.72,-0.73,50°" xmin=-5 xmax=5.2 ymin=-3.6 ymax=3.6 legenda=0 titolo="L’angle central $A\widehat{O}B$ mesure $100^\circ$. L’angle $A\widehat{C}B$ inscrit sous-tend le même arc $AB$ et mesure $50^\circ$"}

## Solides

:::definizione{#prismi titolo="Prismes droits, pavés droits et cubes"}
Un **prisme droit** est limité par deux polygones parallèles congruents, son **bases**, et autant de rectangles, son **faces latérales**, que la base a des côtés. La distance entre les bases est son **hauteur**. Les côtés des faces sont appelés **arêtes**. Un **pavé droit** est un prisme droit avec une base rectangulaire. Il a six faces rectangulaires et trois dimensions $a$, $b$ et $c$. Un **cube** est un prisme rectangulaire avec trois dimensions égales et six faces carrées.

**Volume** mesure l’espace occupé par un solide. Un cube d’arête $1\,\mathrm{cm}$ a pour volume $1\,\mathrm{cm}^3$, ce qui se lit « un centimètre cube ». L’**aire latérale** $S_l$ est la somme des surfaces des faces latérales. La surface totale $S_t$ comprend également les deux bases. Pour un prisme droit avec l’aire de base $A_b$, périmètre de base $p$ et hauteur $h$, nous avons
$$
V = A_b \cdot h, \qquad S_l = p \cdot h, \qquad S_t = S_l + 2A_b.
$$
Pensez au prisme comme une pile de couches. Chaque couche d’une unité d’épaisseur a un volume en unités cubes égal à la surface de base en unités carrées. Le prisme entier a donc le volume $A_b \cdot h$. Le dépliage des faces latérales donne un rectangle avec la base $p$ et la hauteur $h$.

- Un prisme rectangulaire avec les dimensions $2$, $3$ et $6$ a un volume $2 \cdot 3 \cdot 6 = 36$ et une surface totale $2 \cdot (2 \cdot 3 + 2 \cdot 6 + 3 \cdot 6) = 72$.
- Un cube avec la longueur de bord $l$ a volume $l^3$ et surface totale $6l^2$. Pour $l = 3$, il s’agit de $27$ et $54$, respectivement.
- Un prisme de hauteur $10$ a un triangle droit comme base. Si les côtés de l’angle droit mesurent $3$ et $4$, l’aire de la base vaut $6$ et le volume vaut $6 \cdot 10 = 60$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Diagonales des pavés droits et des cubes"}
Une **diagonale du solide** d’un prisme rectangulaire rejoint deux sommets qui ne sont pas couchés sur la même face. Pour un prisme avec les dimensions $a$, $b$ et $c$, sa longueur est
$$
d = \sqrt{a^2 + b^2 + c^2}.
$$
Appliquer le théorème Pythagore deux fois. La diagonale de base $e$ satisfait $e^2 = a^2 + b^2$. Cette diagonale et l’arête verticale $c$ forment les côtés de l’angle droit d’un triangle rectangle d’hypoténuse $d$. On obtient donc $d^2 = e^2 + c^2$. Pour les dimensions $6$, $3$ et $2$, la diagonale a une longueur $d = \sqrt{36 + 9 + 4} = \sqrt{49} = 7$. Dans un cube de longueur de bord $l$, la diagonale a longueur $\sqrt{3l^2} = l\sqrt{3}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 7.7,1.2 7.7,3.2" linee="0,0 6,0 6,2 0,2 0,0;0,2 1.7,3.2 7.7,3.2 6,2;6,0 7.7,1.2 7.7,3.2;0,0 7.7,3.2" segmenti="0,0,1.7,1.2;1.7,1.2,7.7,1.2;1.7,1.2,1.7,3.2;0,0,7.7,1.2" etichette="2.9,-0.5,6;7.05,0.25,3;7.85,2.05,2;3.3,1.65,d;4.6,0.35,e" xmin=-0.7 xmax=8.6 ymin=-0.8 ymax=3.8 legenda=0 titolo="Un prisme rectangulaire avec des dimensions $6$, $3$ et $2$. La diagonale de la base $e$ et une arête verticale forment les côtés de l’angle droit d’un triangle rectangle dont l’hypoténuse est la diagonale du solide $d$."}

:::definizione{#cilindro titolo="Cylindre"}
La rotation d’un rectangle autour d’un de ses côtés produit un **cylindre**. Les bases sont des disques congruents de rayon $r$. La distance entre eux est la hauteur $h$. Comme pour un prisme, le volume est la surface de base multipliée par la hauteur.
$$
V = \pi r^2 h, \qquad S_l = 2\pi r h, \qquad S_t = 2\pi r h + 2\pi r^2.
$$
Couper la surface latérale le long d’un segment vertical et la dérouler pour obtenir un rectangle. Sa largeur est la circonférence $2\pi r$ de la base et sa hauteur est $h$. Un cylindre avec $r = 3$ et $h = 5$ a un volume $9\pi \cdot 5 = 45\pi$, une surface latérale $6\pi \cdot 5 = 30\pi$ et une surface totale $30\pi + 18\pi = 48\pi$.
:::

:::definizione{#piramide-e-cono titolo="Pyramide et cône"}
Un **pyramide** a une base polygonale et des faces latérales triangulaires se rencontrent à un sommet commun, son sommet. Sa hauteur est la distance entre le sommet et le plan de la base. Dans un **pyramide régulière**, la base est un polygone régulier et les faces latérales sont des triangles isocèles congruents. La hauteur de chaque face latérale est la hauteur de l’inclinaison. On obtient un **cône** en faisant tourner un triangle rectangle autour d’un des côtés de l’angle droit. Sa base est un disque de rayon $r$ et le **génératrice** du cône est l’hypoténuse du triangle.

Le volume d’une pyramide ou d’un cône est un tiers du produit de sa surface de base et de sa hauteur.
$$
V = \frac{1}{3}\,A_b \cdot h, \qquad V_{\text{cône}} = \frac{1}{3}\,\pi r^2 h.
$$
Par exemple, un cube de longueur de bord $l$ peut être divisé en trois pyramides congruentes. Ils partagent un sommet du cube comme leur sommet. Les trois faces opposées à ce sommet sont leurs bases, et leurs hauteurs sont égales à la longueur du bord. Chaque pyramide a un volume $\dfrac{1}{3}\,l^3$.

Avec $a$ dénotant la hauteur de l’inclinaison et $p$ le périmètre de base, les surfaces latérales sont
$$
S_l = \frac{p \cdot a}{2} \ \text{ pour la pyramide régulière}, \qquad S_l = \pi r a \ \text{ pour le cône}.
$$
La hauteur de l’inclinaison est l’hypoténuse d’un triangle droit. Pour un cône, la hauteur et le rayon forment les côtés de l’angle droit. Pour une pyramide carrée régulière, ils sont la hauteur et la moitié de la longueur du côté de la base.

- Un cône avec $r = 3$ et $h = 4$ a une hauteur d’inclinaison $\sqrt{9 + 16} = 5$, volume $\dfrac{1}{3} \cdot 9\pi \cdot 4 = 12\pi$ et surface latérale $\pi \cdot 3 \cdot 5 = 15\pi$.
- Une pyramide carrée régulière avec la longueur de base $10$ et la hauteur $12$ a une hauteur inclinée $\sqrt{12^2 + 5^2} = 13$, volume $\dfrac{1}{3} \cdot 100 \cdot 12 = 400$ et surface latérale $\dfrac{40 \cdot 13}{2} = 260$.
:::

::grafico{assi=0 uguale=1 poligoni="6.2,0 8,0 6.2,2.4" linee="-1.8,0 -1.78,-0.07 -1.74,-0.13 -1.66,-0.19 -1.56,-0.25 -1.43,-0.3 -1.27,-0.35 -1.1,-0.4 -0.9,-0.43 -0.69,-0.46 -0.47,-0.48 -0.23,-0.5 0,-0.5 0.23,-0.5 0.47,-0.48 0.69,-0.46 0.9,-0.43 1.1,-0.4 1.27,-0.35 1.43,-0.3 1.56,-0.25 1.66,-0.19 1.74,-0.13 1.78,-0.07 1.8,0;1.8,3 1.78,3.07 1.74,3.13 1.66,3.19 1.56,3.25 1.43,3.3 1.27,3.35 1.1,3.4 0.9,3.43 0.69,3.46 0.47,3.48 0.23,3.5 0,3.5 -0.23,3.5 -0.47,3.48 -0.69,3.46 -0.9,3.43 -1.1,3.4 -1.27,3.35 -1.43,3.3 -1.56,3.25 -1.66,3.19 -1.74,3.13 -1.78,3.07 -1.8,3 -1.78,2.93 -1.74,2.87 -1.66,2.81 -1.56,2.75 -1.43,2.7 -1.27,2.65 -1.1,2.6 -0.9,2.57 -0.69,2.54 -0.47,2.52 -0.23,2.5 0,2.5 0.23,2.5 0.47,2.52 0.69,2.54 0.9,2.57 1.1,2.6 1.27,2.65 1.43,2.7 1.56,2.75 1.66,2.81 1.74,2.87 1.78,2.93 1.8,3;-1.8,0 -1.8,3;1.8,0 1.8,3;4.4,0 4.42,-0.07 4.46,-0.13 4.54,-0.19 4.64,-0.25 4.77,-0.3 4.93,-0.35 5.1,-0.4 5.3,-0.43 5.51,-0.46 5.73,-0.48 5.97,-0.5 6.2,-0.5 6.43,-0.5 6.67,-0.48 6.89,-0.46 7.1,-0.43 7.3,-0.4 7.47,-0.35 7.63,-0.3 7.76,-0.25 7.86,-0.19 7.94,-0.13 7.98,-0.07 8,0;4.4,0 6.2,2.4 8,0" segmenti="1.8,0,1.74,0.13;1.74,0.13,1.56,0.25;1.56,0.25,1.27,0.35;1.27,0.35,0.9,0.43;0.9,0.43,0.47,0.48;0.47,0.48,0,0.5;0,0.5,-0.47,0.48;-0.47,0.48,-0.9,0.43;-0.9,0.43,-1.27,0.35;-1.27,0.35,-1.56,0.25;-1.56,0.25,-1.74,0.13;-1.74,0.13,-1.8,0;8,0,7.94,0.13;7.94,0.13,7.76,0.25;7.76,0.25,7.47,0.35;7.47,0.35,7.1,0.43;7.1,0.43,6.67,0.48;6.67,0.48,6.2,0.5;6.2,0.5,5.73,0.48;5.73,0.48,5.3,0.43;5.3,0.43,4.93,0.35;4.93,0.35,4.64,0.25;4.64,0.25,4.46,0.13;4.46,0.13,4.4,0;0,0,0,3;0,0,1.8,0;6.2,0,6.2,2.4;6.2,0,8,0" etichette="0.7,0.08,r;-0.4,1.5,h;6.9,0.08,r;5.8,1,h;7.3,1.35,a" xmin=-2.5 xmax=8.7 ymin=-0.9 ymax=3.8 legenda=0 titolo="Un cylindre et un cône avec rayon de base $r$ et hauteur $h$. La génératrice $a$ du cône est l’hypoténuse du triangle rectangle dont les côtés de l’angle droit mesurent $r$ et $h$."}

:::definizione{#sfera titolo="Sphère"}
Un **boule** avec centre $O$ et rayon $r$ se compose de tous les points dans l’espace dont la distance de $O$ est au plus $r$. Sa surface et son volume sont
$$
S = 4\pi r^2, \qquad V = \frac{4}{3}\,\pi r^3.
$$
La surface est quatre fois plus grande que celle d’un disque de rayon $r$. Une sphère de rayon $6$ a une surface $4\pi \cdot 36 = 144\pi$ et un volume $\dfrac{4}{3}\,\pi \cdot 216 = 288\pi$.
:::

:::definizione{#unita-di-misura titolo="Unités d’aire et de volume"}
Pour convertir les unités, carrér le facteur de conversion de la longueur pour les zones et le cube pour les volumes. Comme $1\,\mathrm{m} = 100\,\mathrm{cm}$,
$$
1\,\mathrm{m}^2 = 100^2\,\mathrm{cm}^2 = 10\,000\,\mathrm{cm}^2, \qquad 1\,\mathrm{m}^3 = 100^3\,\mathrm{cm}^3 = 1\,000\,000\,\mathrm{cm}^3.
$$
Un carré de longueur du côté $1\,\mathrm{m}$ contient des rangées de $100$ de carrés $100$ de longueur du côté $1\,\mathrm{cm}$. Une zone de $4500\,\mathrm{cm}^2$ est donc égale à $\dfrac{4500}{10\,000} = 0{,}45\,\mathrm{m}^2$.

Un **litre** est le volume d’un cube avec la longueur de bord d’un décimètre, ou $10\,\mathrm{cm}$. Un mètre contient des décimètres $10$, donc un mètre cube contient des litres $10^3 = 1000$.
:::

## Aires et volumes de figures semblables

:::teorema{#rapporto-aree-volumi titolo="Rapports des aires et des volumes de figures semblables"}
Deux figures planes ou solides sont **semblables** si l’un est une copie à échelle de l’autre. Multiplier chaque longueur dans la première par le même nombre positif $k$, appelé facteur d’échelle, pour obtenir la longueur correspondante dans la seconde.

- Les longueurs latérales, les hauteurs, les rayons et les périmètres sont multipliés par $k$.
- Les zones sont multipliées par $k^2$.
- Les volumes sont multipliés par $k^3$.

Échelles de surface avec le produit de deux longueurs et volume avec le produit de trois. Chaque longueur est multipliée par $k$. Pour deux cubes avec des longueurs de bord $2$ et $6$, le facteur d’échelle est $k = 3$. Leurs surfaces sont $24$ et $216 = 24 \cdot 9$, et leurs volumes sont $8$ et $216 = 8 \cdot 27$.

Sur une carte avec une échelle de $1 : 1000$, les distances réelles sont $1000$ fois les distances correspondantes. Une longueur de $1\,\mathrm{cm}$ sur la carte représente $1000\,\mathrm{cm} = 10\,\mathrm{m}$, et une aire de $1\,\mathrm{cm}^2$ représente $1000^2\,\mathrm{cm}^2 = 1\,000\,000\,\mathrm{cm}^2$ ou $100\,\mathrm{m}^2$.
:::

## Raccourcis pour les QCM

:::esempio{titolo="Triplets pythagoriciens et leurs multiples"}
Si deux côtés d’un triangle droit correspondent à deux nombres dans un triple pythagore multiplié par un facteur commun, multipliez le troisième nombre par ce facteur aussi. Par exemple, des côtés de l’angle droit de longueurs $21$ et $28$ correspondent à $7 \cdot 3$ et $7 \cdot 4$. L’hypoténuse mesure donc $7 \cdot 5 = 35$.
:::

:::esempio{titolo="Estimation à l’aide d’une valeur approchée de pi"}
L’utilisation de $\pi \approx 3$ sous-estime légèrement une aire de cercle. Lorsque les choix sont très différents, cela peut suffire à identifier la réponse. Un cercle de rayon $10$ a une aire proche de $3 \cdot 100 = 300$. Parmi les choix $31{,}4$, $62{,}8$, $314$ et $628$, seul $314$ est proche de l’estimation.
:::

:::esempio{titolo="Vérifier l’unité de mesure"}
Vérifier si la réponse doit être une longueur, une aire ou un volume. Pour un cercle de rayon $5\,\mathrm{cm}$, la circonférence est $10\pi\,\mathrm{cm}$ et l’aire est $25\pi\,\mathrm{cm}^2$. Convertissez toutes les longueurs en la même unité avant de calculer. Un rectangle de mesure $50\,\mathrm{cm}$ par $2\,\mathrm{m}$ a une surface $0{,}5 \cdot 2 = 1\,\mathrm{m}^2$.
:::

:::esempio{titolo="Doubler les dimensions"}
Le doublement de toutes les longueurs multiplie les zones par $2^2 = 4$ et les volumes par $2^3 = 8$. Par exemple, doubler le rayon quadruple l’aire d’un disque et multiplie le volume d’une sphère par $8$.
:::
