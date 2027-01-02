---
titolo: "Géométrie pour le TOLC-S"
sommario: "Étudier les figures planes et les solides, calculer des distances, reconnaître des figures semblables et utiliser les coordonnées. Des exemples et des schémas illustrent les méthodes."
---

## Angles, triangles et distances

:::definizione{#angoli titolo="Angles et droites parallèles"}
Un **angle** est la partie du plan entre deux rayons avec le même point d’arrêt, appelé le sommet ; un rayon est la partie d’une droite qui commence à un point et continue d’un seul côté. La taille d’un angle est mesurée en degrés, avec le symbole $^\circ$ : un tour complet mesure $360^\circ$, un angle droit $180^\circ$ et un angle droit $90^\circ$. Un angle aigu est plus petit que $90^\circ$ ; un angle obtus se situe entre $90^\circ$ et $180^\circ$.

Deux angles sont **complémentaires** si leur somme est $90^\circ$ et **supplémentaires** si elle est $180^\circ$. Le complément de $38^\circ$ est $52^\circ$ et son supplément est $180^\circ-38^\circ=142^\circ$.

Deux droites de jonction forment quatre angles. Deux d’entre eux avec un côté commun sont appelés adjacents ; ensemble ils forment un angle plat, donc ils sont supplémentaires. Deux angles verticaux opposés, qui se font face, sont égaux, car ils sont des suppléments du même angle. Si les quatre angles sont des angles droits, les deux droites sont perpendiculaires.

Deux droites **parallèles** sont des droites du même plan sans points communs. Une droite qui se croise les deux, appelée transversale, forme huit angles avec eux.

- Les angles **Correspondants** occupent la même position aux deux intersections, par exemple au-dessus de la droite parallèle et à droite de la transversale, et sont égaux.
- Les angles **Alternes-internes** sont situés entre les deux droites parallèles, sur les côtés opposés de la transversale, et sont égaux.

Si la transversale forme un angle de $38^\circ$ avec une droite parallèle, l’angle correspondant sur l’autre mesure $38^\circ$ et l’autre adjacent $142^\circ$. De cette façon, la mesure d’un angle est portée d’une partie d’une figure à l’autre, et elle est obtenue à partir des données et de ces relations, même lorsque l’apparence du dessin suggère une valeur différente.
:::

::::teorema{#triangoli titolo="Somme des angles et inégalité triangulaire"}
Dans un triangle, la figure dont les sommets ne sont pas sur une droite, la somme des trois angles intérieurs est $180^\circ$. Si deux angles mesurent $50^\circ$ et $60^\circ$, le troisième mesure $180^\circ-50^\circ-60^\circ=70^\circ$.

De plus, chaque côté est plus court que la somme des deux autres (**inégalité triangulaire**). Si deux côtés mesurent $a$ et $b$, le troisième côté $c$ satisfait
$$
|a-b|<c<a+b,
$$
où $|a-b|$ est la valeur absolue de la différence, le côté plus long moins le côté plus court. Avec les côtés $4$ et $7$, le troisième côté est supérieur à $7-4=3$ et inférieur à $7+4=11$. Trois segments de longueurs $4$, $7$ et $12$ ne forment pas de triangle, car $12>11$.

:::dimostrazione
Pour la somme des angles, la droite parallèle au côté opposé est tracée à travers un sommet. Les deux côtés laissant ce sommet forment deux angles, qui sont égaux aux deux autres angles du triangle parce qu’ils sont des angles intérieurs alternés. Avec l’angle du triangle au sommet, ils forment un angle plat, donc la somme est $180^\circ$.

Pour l’inégalité, un segment est le chemin le plus court entre deux points, de sorte que le chemin entre deux sommets à travers le troisième est plus long que le côté qui les rejoint, c’est-à-dire $c<a+b$. $a<b+c$ et $b<a+c$, donc $c>a-b$ et $c>b-a$, qui sont ensemble équivalents à $c>|a-b|$.
:::
::::

::::teorema{#pitagora titolo="Théorème de Pythagore"}
Un triangle **droite** a un angle droit. Les deux côtés qui le forment sont le **cathètes** ; le côté opposé à l’angle droit est l’**hypoténuse**, qui est le côté le plus long. Si $a,b$ sont les côtés de l’angle droit et $c$ l’hypoténuse, alors
$$
c^2=a^2+b^2.
$$
Le théorème donne un côté quand les deux autres sont connus, et donc une distance oblique de deux déplacements perpendiculaires. Lorsque les côtés de l’angle droit mesurent $6$ et $8$, on a $c^2=36+64=100$, donc $c=10$.

L’inverse tient aussi : si le carré du côté le plus long est égal à la somme des carrés des deux autres, le triangle est en angle droit. C’est le cas des côtés $5$, $12$ et $13$, parce que $25+144=169$.

:::dimostrazione
De chaque côté d’un carré de côté $a+b$, le point qui le divise en une partie de longueur $a$ et une partie de longueur $b$ est marqué, toujours dans la même direction. En reliant ces quatre points, on partage le carré en quatre triangles rectangles superposables, de côtés de l’angle droit $a$ et $b$, et un carré intérieur de côté $c$. En comparant les aires, on obtient
$$
(a+b)^2=4\cdot\frac{ab}{2}+c^2.
$$
Le côté gauche est $a^2+2ab+b^2$ et le côté droit est $2ab+c^2$. Soustraction de $2ab$ des deux feuilles $a^2+b^2=c^2$.
:::
::::

:::esempio{titolo="Hauteur d’un triangle isocèle"}
Un triangle isocèle a deux côtés égaux ; le troisième côté est la base. L’**hauteur** d’un côté est le segment perpendiculaire tiré de ce côté du sommet opposé. Dans un triangle isocèle, la hauteur jusqu’à la base le divise en deux.

Dans la figure, le triangle $ABC$ a des côtés égaux de $13\,\mathrm{cm}$ et de base $AB$ de $10\,\mathrm{cm}$. La hauteur $CH$ divise la base en deux segments de $5\,\mathrm{cm}$. Triangle $AHC$ est à angle droit à $H$ et a une hypoténuuse $AC$, donc
$$
CH=\sqrt{13^2-5^2}=\sqrt{144}=12\,\mathrm{cm}.
$$
La surface d’un triangle est la moitié du produit d’une base et de la hauteur correspondante, de sorte que la surface de $ABC$ est $\dfrac{10\cdot12}{2}=60\,\mathrm{cm^2}$. Le côté de $13\,\mathrm{cm}$ est oblique à la base, de sorte que la hauteur utilisée dans le produit est $CH=12\,\mathrm{cm}$.

::struttura{nodi="A,-5,0;B,5,0;C,0,12;H,0,0" linee="-5,0 5,0 0,12 -5,0;0,0 0,12;0,0.7 0.7,0.7 0.7,0" quote="A,H,5 cm;H,B,5 cm;A,C,13 cm,-0.8" titolo="La hauteur CH partage le triangle isocèle en deux triangles rectangles."}
:::

:::osservazione{titolo="Classer un triangle à partir des longueurs de ses côtés"}
Un triangle est aigu s’il a trois angles aigus et obtuse s’il a un angle obtus. Soit $a,b,c$ soit les côtés d’un triangle, avec $c$ le plus long. Le plus grand angle est celui opposé à $c$.

- Si $c^2=a^2+b^2$, le triangle est en angle droit.
- Si $c^2<a^2+b^2$, le triangle est aigu. Avec les côtés $4$, $5$ et $6$, $36<16+25$.
- Si $c^2>a^2+b^2$, le triangle est obtus. Avec les côtés $3$, $5$ et $7$, $49>9+25$.

Le critère découle de la règle de cosinus, $c^2=a^2+b^2-2ab\cos\gamma$, où $\gamma$ (gamma) est l’angle opposé à $c$ ; la règle est énoncée dans le chapitre de trigonométrie. Le cosinus d’un angle obtus est négative, donc dans ce cas $c^2>a^2+b^2$ ; le cosinus d’un angle aigu est positive, donc $c^2<a^2+b^2$. Le critère s’applique aux longueurs qui satisfont à l’inégalité de triangle, comme $3$, $5$ et $7$, pour lesquelles $7<3+5$.
:::

## Similitude et rapport de similitude

:::definizione{#similitudine titolo="Figures semblables"}
Deux chiffres sont **semblables** s’ils ont la même forme : l’un est un élargissement ou une réduction de l’autre. Les angles correspondants sont égaux et chaque longueur de la deuxième figure est la longueur correspondante du premier multiplié par le même nombre $k>0$, appelé **rapport de similitude**.

Les triangles avec les côtés $3,4,5$ et $6,8,10$ sont similaires avec $k=2$, parce que $\dfrac63=\dfrac84=\dfrac{10}{5}=2$. Les rapports sont tous écrits dans le même ordre et entre les côtés correspondants, ceux opposés sont des angles égaux. Deux triangles avec deux paires d’angles égaux sont semblables ; en effet, le troisième angle est également égal, car dans les deux cas la somme est $180^\circ$.

- Les côtés, les hauteurs et les périmètres sont multipliés par $k$. Le périmètre est la somme des côtés et dans l’exemple va de $12$ à $24$.
- Les zones sont multipliées par $k^2$, car une aire est le produit de deux longueurs. Les deux triangles de l’exemple sont en angle droit et ont des zones $\dfrac{3\cdot4}{2}=6$ et $\dfrac{6\cdot8}{2}=24=6\cdot2^2$.
- Les volumes de deux solides similaires sont multipliés par $k^3$. Un cube de côté $2$ a volume $8$, un de côté $6$ a volume $216=8\cdot3^3$.
:::

:::esempio{titolo="Déduire des longueurs à partir des aires"}
Deux carrés ont des surfaces $18\,\mathrm{cm^2}$ et $50\,\mathrm{cm^2}$. Le rapport des zones est $k^2=\dfrac{18}{50}$, donc le rapport du côté du premier au côté du second est
$$
k=\sqrt{\frac{18}{50}}=\sqrt{\frac{9}{25}}=\frac35.
$$
Le même rapport est valable pour les périmètres, qui sont des longueurs. Le nombre $\dfrac{9}{25}$ est le rapport des zones ; l’utiliser pour les côtés appliquerait le facteur d’échelle deux fois.

Dans un dessin à l’échelle $1:200$ chaque longueur réelle est $200$ fois la longueur du dessin. Un segment de $3\,\mathrm{cm}$ représente $3\cdot200=600\,\mathrm{cm}=6\,\mathrm{m}$.
:::

:::osservazione
Un poteau vertical et un arbre vertical, sur un sol horizontal, reçoivent les rayons du Soleil dans la même direction. Les triangles droit formés par chacun d’eux avec son ombre ont donc les mêmes angles et sont similaires. Si le poteau est haut $2\,\mathrm{m}$ et jette une ombre de $3\,\mathrm{m}$, et l’ombre de l’arbre mesure $12\,\mathrm{m}$, la hauteur $h$ de l’arbre satisfait
$$
\frac{h}{12}=\frac23,\qquad h=12\cdot\frac23=8\,\mathrm{m}.
$$
:::

## Polygones, aires et décompositions

:::definizione{#aree titolo="Aire et hauteur correspondante"}
**Aire** mesure l’étendue d’une région plane et est exprimé en unités carrées, comme $\mathrm{cm^2}$. Dans les formules $b$ est un côté choisi comme base et l’**hauteur** $h$ est la distance perpendiculaire entre la droite de la base et le côté opposé ou, dans un triangle, le sommet opposé.

| Figure | Aire | Exemple |
|---|---|---|
| Rectangle | $bh$ | $b=5$, $h=3$: $15$ |
| Parallélogramme, avec faces opposées parallèles | $bh$ | $b=5$, $h=3$: $15$ |
| Triangle | $\dfrac{bh}{2}$ | $b=5$, $h=3$: $7.5$ |
| Trapèze, avec deux côtés parallèles $B$ et $b$ appelés bases | $\dfrac{(B+b)h}{2}$ | $B=7$, $b=3$, $h=4$: $20$ |
| Losange, avec quatre côtés égaux et diagonales perpendiculaires $d_1$, $d_2$ | $\dfrac{d_1d_2}{2}$ | $d_1=6$, $d_2=8$: $24$ |

Le déplacement d’un triangle d’un côté à l’autre transforme un parallélogramme en un rectangle avec la même base et la même hauteur. Deux copies d’un triangle forment un parallélogramme, de sorte que la moitié de l’aire du triangle en est la moitié ; de même deux copies d’un trapèze forment un parallélogramme avec la base $B+b$. Les diagonales d’un losange relient ses sommets opposés. Elles le partagent en quatre triangles rectangles superposables dont les côtés de l’angle droit mesurent $\dfrac{d_1}{2}$ et $\dfrac{d_2}{2}$. L’aire de chacun vaut $\dfrac{d_1d_2}{8}$ et l’aire totale vaut $\dfrac{d_1d_2}{2}$.

Avant de multiplier, les longueurs sont exprimées dans la même unité.
:::

:::esempio{titolo="Aire après retrait d’une partie de la figure"}
Un rectangle de $10\,\mathrm{cm}$ par $6\,\mathrm{cm}$ retire un rectangle de $4\,\mathrm{cm}$ par $2\,\mathrm{cm}$ à un coin. Dans la figure, la région restante a des sommets de $A$ à $F$, et les côtés $DC$ et $ED$ sont le bord gauche par la partie enlevée. L’aire restante est la différence entre les deux zones :
$$
A=10\cdot6-4\cdot2=60-8=52\,\mathrm{cm^2}.
$$
Le périmètre est la somme des six côtés. Les deux côtés sans mesure dans la figure sont $BC=6-2=4\,\mathrm{cm}$ et $EF=10-4=6\,\mathrm{cm}$, donc le périmètre est $10+4+4+2+6+6=32\,\mathrm{cm}$. L’aire a diminué, tandis que le périmètre est celui du rectangle entier, $2\cdot(10+6)=32\,\mathrm{cm}$, parce que les deux tronçons de limite enlevés sont remplacés par $DC$ et $ED$, qui ont les mêmes longueurs.

::struttura{poligoni="0,0 10,0 10,4 6,4 6,6 0,6" nodi="A,0,0;B,10,0;C,10,4;D,6,4;E,6,6;F,0,6" quote="A,B,10 cm;F,A,6 cm;D,C,4 cm;E,D,2 cm" titolo="La partie restante a une aire de 52 centimètres carrés."}
:::

:::teorema{#poligoni titolo="Angles et diagonales d’un polygone"}
Un **polygone** est une figure de plan fermé délimitée par des segments, appelés côtés. Il est convexe si tous ses angles intérieurs sont plus petits que $180^\circ$ et réguliers si tous ses côtés sont égaux et tous ses angles sont égaux. Une **diagonale** est un segment qui relie deux sommets non consécutifs.

Les diagonales tirées d’un seul sommet divisent un polygone convexe avec des côtés $n\ge3$ en triangles $n-2$ ; le symbole $\ge$ indique « plus grand que ou égal à ». La somme des angles intérieurs est donc $(n-2)\cdot180^\circ$. Pour un hexagone, avec $n=6$, la somme est $4\cdot180^\circ=720^\circ$.

Dans un polygone régulier, chaque angle intérieur mesure $\dfrac{(n-2)\cdot180^\circ}{n}$ et chaque angle extérieur, qui est son supplément, mesure $\dfrac{360^\circ}{n}$. Dans un hexagone régulier, ils mesurent $\dfrac{720^\circ}{6}=120^\circ$ et $\dfrac{360^\circ}{6}=60^\circ$.

De chaque sommet il y a des diagonales $n-3$, parce que le sommet lui-même et ses deux voisins sont exclus. Dans le produit $n(n-3)$ chaque diagonale est comptée deux fois, une fois pour chaque paramètre, de sorte que le nombre de diagonales est $\dfrac{n(n-3)}{2}$. Un hexagone a $\dfrac{6\cdot3}{2}=9$.
:::

## Cercles, arcs et cordes

:::definizione{#cerchio titolo="Cercle et disque"}
Un **cercle** est la droite formée par les points à la même distance $r>0$, appelé le rayon, d’un point $O$, appelé le centre. Le **disque** comprend également les points intérieurs. Un diamètre est un segment qui relie deux points du cercle à travers le centre et mesure $2r$. La longueur du cercle, ou circonférence, est $2\pi r$ et l’aire du disque est $\pi r^2$, où $\pi$ (pi) est d’environ $3.14$. Avec $r=5\,\mathrm{cm}$, la circonférence est $10\pi\approx31.4\,\mathrm{cm}$ et l’aire est $25\pi\approx78.5\,\mathrm{cm^2}$ ; le symbole $\approx$ se lit comme suit : « environ égal à ». Le rayon apparaît à la première puissance de la longueur, mesurée en $\mathrm{cm}$, et au carré dans l’aire, mesurée en $\mathrm{cm^2}$.

Un **corde** est un segment qui relie deux points du cercle. La perpendiculaire du centre à une corde le divise en deux. Si la corde est à distance $d<r$ du centre, la distance $d$, la moitié de la corde et un rayon forment un triangle droit avec l’hypoténuse $r$, donc la moitié de la corde mesure $\sqrt{r^2-d^2}$.

Une droite **tangente** n’a qu’un seul point en commun avec le cercle, le point de contact, et à ce point elle est perpendiculaire au rayon. Si $T$ est le point de contact d’une tangente tirée d’un point $P$, le triangle $OTP$ est donc en angle droit à $T$.
:::

:::definizione{#settori titolo="Arc et secteur circulaire"}
Un angle central a son sommet au centre du disque. Ses côtés lient un **arc**, une partie du cercle, et un **secteur circulaire**, la partie du disque entre les deux rayons et l’arc. Un secteur avec l’angle central $\alpha$ en degrés est la fraction $\dfrac{\alpha}{360^\circ}$ du disque. La longueur $\ell$ de l’arc et la surface $A$ du secteur sont donc
$$
\ell=\frac{\alpha}{360^\circ}2\pi r,
\qquad A=\frac{\alpha}{360^\circ}\pi r^2.
$$
Avec $r=6\,\mathrm{cm}$ et $\alpha=60^\circ$, la fraction est $\dfrac16$. L’arc mesure $\dfrac16\cdot12\pi=2\pi\approx6.28\,\mathrm{cm}$ et l’aire du secteur est $\dfrac16\cdot36\pi=6\pi\approx18.85\,\mathrm{cm^2}$. La limite du secteur est constituée par l’arc et les deux rayons, donc le périmètre est $\ell+2r=2\pi+12\approx18.28\,\mathrm{cm}$.

Un angle inscrit a son sommet sur le cercle et ses côtés passent par les deux extrémités d’un arc. Il mesure la moitié de l’angle central qui sous-tend le même arc, celui dont les côtés passent par les mêmes extrémités : un angle central de $80^\circ$ correspond à un angle inscrit de $40^\circ$. Si l’arc est un demi-cercle, l’angle central est un angle droit et l’angle inscrit est un angle droit.
:::

:::esempio{titolo="Corde et distance au centre"}
Un accord $AB$ d’un cercle avec centre $O$ et rayon $5\,\mathrm{cm}$ est à distance $3\,\mathrm{cm}$ du centre. Dans la figure $OM$ est la perpendiculaire du centre à la corde, de sorte qu’il mesure $3\,\mathrm{cm}$ et $M$ est le point médian de $AB$. Triangle $OMA$ est à angle droit à $M$ et a une hypoténuuse $OA=5\,\mathrm{cm}$, donc
$$
MA=\sqrt{5^2-3^2}=\sqrt{16}=4\,\mathrm{cm}.
$$
L’accord entier mesure $AB=2\cdot4=8\,\mathrm{cm}$.

::struttura{cerchi="0,0,5" nodi="O,0,0;M,3,0;A,3,4;B,3,-4" linee="0,0 3,4;3,-4 3,4;0,0 3,0" quote="O,M,3 cm,0.5;O,A,5 cm,-0.8" titolo="Le rayon OA et la distance OM permettent de calculer la moitié de la longueur de la corde AB."}
:::

## Solides et unités de mesure

:::definizione{#volumi titolo="Prismes, pyramides et solides de révolution"}
**Volume** mesure l’espace occupé par un solide et est exprimé en unités cubiques, comme $\mathrm{cm^3}$. Un prisme a deux bases égales et parallèles, qui sont des polygones ; la boîte rectangulaire est le prisme avec toutes les faces rectangulaires. Un cylindre a deux disques comme bases. Une pyramide a un polygone comme base et un cône a un disque comme base ; les deux extrémités dans un sommet. La hauteur $h$ est la distance perpendiculaire entre les deux bases ou entre le sommet et le plan de la base, et $A_b$ est l’aire de la base.

| Solide | Volume | Exemple |
|---|---|---|
| Prisme | $A_bh$ | boîte avec côtés $3$, $4$, $12$ : $3\cdot4\cdot12=144$ |
| Cylindre | $\pi r^2h$ | $r=3$, $h=10$: $90\pi\approx282.7$ |
| Pyramide | $\dfrac{A_bh}{3}$ | base carrée de côté $6$, $h=10$ : $\dfrac{36\cdot10}{3}=120$ |
| Cône | $\dfrac{\pi r^2h}{3}$ | $r=3$, $h=10$: $30\pi\approx94.2$ |
| Sphère du rayon $r$ | $\dfrac43\pi r^3$ | $r=3$: $36\pi\approx113.1$ |

Le cylindre, le cône et la sphère sont des solides de révolution, obtenus en tournant un plan de figure autour d’une droite.

Le facteur $\dfrac13$ ne concerne que les volumes de pyramides et de cônes. La surface d’un solide est la somme des surfaces des parties qui l’ont lié.

- La sphère a une surface $4\pi r^2$.
- La surface latérale d’un cylindre, posée à plat sur un plan, est un rectangle avec les côtés $2\pi r$ et $h$. Avec les deux bases, la surface totale est $2\pi rh+2\pi r^2$, ce qui est $r=3$ et $h=10$ $60\pi+18\pi=78\pi\approx245.0$. Un cylindre ouvert au sommet n’a qu’une seule base.
- Dans un cône droit, avec le sommet au-dessus du centre de la base, le **génératrice** $s$ est la distance du sommet au cercle de la base. La hauteur, le rayon et la hauteur de l’inclinaison forment un triangle droit, donc $s=\sqrt{r^2+h^2}$, et la surface latérale est $\pi rs$. Avec $r=3$ et $h=4$, $s=5$ et la surface latérale est $15\pi\approx47.1$.
:::

:::esempio{titolo="Diagonale d’un pavé droit"}
Une boîte rectangulaire a des bords (les côtés de ses faces) de $3$, $4$ et $12\,\mathrm{cm}$. La diagonale de l’espace relie deux sommets qui ne sont pas couchés sur la même face. La diagonale de la base, un rectangle avec les côtés $3\,\mathrm{cm}$ et $4\,\mathrm{cm}$, mesure $\sqrt{3^2+4^2}=5\,\mathrm{cm}$. Il est perpendiculaire au bord vertical de $12\,\mathrm{cm}$, de sorte que la diagonale de l’espace est l’hypoténuse d’un triangle droit et mesure
$$
d=\sqrt{5^2+12^2}=\sqrt{169}=13\,\mathrm{cm}.
$$
Le théorème de Pythagore est appliqué deux fois et, pour les bords $a,b,c$, les deux étapes ensemble donnent $d=\sqrt{a^2+b^2+c^2}$. Dans un cube de bord $a$, la diagonale d’une face mesure $\sqrt{a^2+a^2}=a\sqrt2$ et l’espace $\sqrt{3a^2}=a\sqrt3$.
:::

:::osservazione{#unita-geometriche titolo="Conversion des unités d’aire et de volume"}
Comme $1\,\mathrm{m}=100\,\mathrm{cm}$, un carré de côté $1\,\mathrm{m}$ contient des rangées de $100$ de carrés $100$ de côté $1\,\mathrm{cm}$. Ainsi, $1\,\mathrm{m^2}=100^2\,\mathrm{cm^2}=10000\,\mathrm{cm^2}$. De même, $1\,\mathrm{m^3}=100^3\,\mathrm{cm^3}=1000000\,\mathrm{cm^3}$.

La capacité d’un conteneur est mesurée en litres, avec le symbole $\mathrm{L}$. Un litre est le volume d’un cube avec un bord d’un décimètre ($10\,\mathrm{cm}$), donc $1\,\mathrm{L}=1\,\mathrm{dm^3}=1000\,\mathrm{cm^3}$.

Un réservoir en forme de boîte rectangulaire a une base interne de $40\,\mathrm{cm}$ par $30\,\mathrm{cm}$ et contient $6\,\mathrm{L}=6000\,\mathrm{cm^3}$ d’eau. L’eau occupe une boîte rectangulaire avec la même base et la même hauteur $h$, donc $40\cdot30\cdot h=6000$ et $h=\dfrac{6000}{1200}=5\,\mathrm{cm}$. La vérification donne $1200\cdot5=6000\,\mathrm{cm^3}$. La valeur trouvée est la hauteur de l’eau ; la hauteur du réservoir est une autre quantité, supérieure ou égale à $5\,\mathrm{cm}$.
:::

## Coordonnées, milieux et lieux géométriques

:::definizione{#coordinate titolo="Distance et milieu d’un segment"}
Dans le **plan cartésien** deux droites perpendiculaires orientées sont fixées, l’axe horizontal $x$ et l’axe vertical $y$, qui se rencontrent à l’origine. Un point $P(x,y)$ a deux coordonnées : l’**abscisse** $x$ est le déplacement horizontal de l’origine, positif à droite ; l’**ordonnée** $y$ est le déplacement vertical, positif vers le haut. Le point $(3,-2)$ est atteint depuis l’origine en déplaçant les unités $3$ vers le bas et $2$ vers le bas.

Étant donnés $A(x_1,y_1)$ et $B(x_2,y_2)$, les différences $x_2-x_1$ et $y_2-y_1$ représentent les déplacements horizontal et vertical de $A$ à $B$. Ils forment les côtés de l’angle droit d’un triangle rectangle d’hypoténuse $AB$. Par le théorème de Pythagore
$$
AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.
$$
Pour $A(1,2)$ et $B(4,6)$, les déplacements sont $3$ et $4$, donc $AB=\sqrt{9+16}=5$.

Le **milieu** d’un segment est son point équidistant des paramètres, c’est-à-dire à la même distance des deux, et ses coordonnées sont les moyennes de leurs coordonnées :
$$
M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right).
$$
Le point médian de $(-2,5)$ et $(6,-1)$ est $\left(\dfrac{-2+6}{2},\dfrac{5-1}{2}\right)=(2,2)$.

La distance de $(x,y)$ par rapport à l’axe $x$ est $|y|$ et sa distance par rapport à l’axe $y$ est $|x|$. La valeur absolue est le nombre sans son signe, et une distance est positive ou nulle.
:::

:::definizione{#luoghi titolo="Lieux géométriques"}
Un **lieu géométrique** est l’ensemble de tous les points qui ont une propriété donnée. Le cercle, par exemple, est le lieu des points à la distance $r$ du centre.

Le **médiatrice** d’un segment $AB$ est la droite perpendiculaire au segment à son point médian, et c’est le lieu géométrique des points équidistants de $A$ et $B$. En coordonnées, la condition $PA=PB$ est écrite $PA^2=PB^2$, qui ne contient aucune racine. Avec $A(0,0)$, $B(4,2)$ et $P(x,y)$, cela donne $x^2+y^2=(x-4)^2+(y-2)^2$. Lorsque les carrés sont élargis, les termes $x^2$ et $y^2$ s’annulent et $0=-8x-4y+20$ reste : la droite $2x+y=5$, qui passe par le point médian $(2,1)$.

Dans un triangle, les droites de chacun des quatre triples suivants se rencontrent à un seul point.

| Droites | Définition | Point de concours |
|---|---|---|
| Bisectoriels perpendiculaires des côtés | perpendiculaires aux côtés à leur point médian | **centre du cercle circonscrit**, équidistant des trois sommets |
| Bissectrices | diviser chaque angle intérieur en deux angles égaux | **centre du cercle inscrit**, équidistant des trois côtés |
| Médianes | joindre chaque sommet au point médian du côté opposé | **centre de gravité** |
| Hauteurs | perpendiculaires tirées de chaque sommet à la droite du côté opposé | **orthocentre** |

Le centroïde divise chaque médiane en deux parties, et la partie vers le sommet est deux fois l’autre (ratio $2:1$) : sur une longueur médiane de $9\,\mathrm{cm}$, il est $6\,\mathrm{cm}$ du sommet et $3\,\mathrm{cm}$ du point médian du côté. L’orthocentre est à l’intérieur des triangles aigus, est le sommet de l’angle droit dans les triangles droit et est à l’extérieur des triangles obtus. Les quatre points sont définis par des propriétés différentes et occupent des positions différentes ; ils ne coïncident que dans un triangle équilatéral, qui a trois côtés égaux.
:::

:::osservazione{titolo="Coordonnées et transformations"}
Une **transformation** du plan attribue à chaque point $(x,y)$ un autre point et est décrit en indiquant comment les coordonnées changent. Les trois suivants sont appliqués à $P(3,1)$.

- Une **translation** déplace tous les points par le même vecteur $(u,v)$, $u$ horizontalement et $v$ verticalement, donc $(x,y)$ devient $(x+u,y+v)$. Avec le vecteur $(2,-4)$, le point $P$ devient $(5,-3)$.
- Une **réflexion** dans une droite envoie chaque point de l’autre côté de la droite, à la même distance, le long de la perpendiculaire. Dans l’axe $x$, le signe de changement $y$ et $P$ devient $(3,-1)$ ; dans l’axe $y$, le signe de changement $x$ et $P$ devient $(-3,1)$ ; dans la droite $y=x$, les coordonnées sont échangées et $P$ devient $(1,3)$.
- Un **homothétie** avec le centre $C$ et le facteur $k>0$ laisse $C$ fixe et multiplie par $k$ la distance de $C$ de chaque autre point, dans la même direction. Si le centre est l’origine, $(x,y)$ devient $(kx,ky)$ et, avec $k=2$, $P$ devient $(6,2)$.

Les translations et les réflexions préservent les distances. Une dilatation transforme chaque chiffre en un chiffre similaire, avec le facteur d’échelle $k$.

Si le centre $C$ n’est pas l’origine, le déplacement de $C$ à $P$ est multiplié par $k$ et appliqué à partir de $C$. Avec $C(1,2)$ et $k=2$, le déplacement est $(3-1,1-2)=(2,-1)$ et son double est $(4,-2)$, donc $P$ va à $(1+4,2-2)=(5,0)$. Le centre reste fixe et la distance de $P$ de $C$ doubles, de $\sqrt5$ à $2\sqrt5$. Multiplier les coordonnées de $P$ directement par $2$ donne $(6,2)$, qui est le résultat de la dilatation centrée à l’origine.
:::

## Droites et points d’intersection

:::definizione{#rette titolo="Coefficient directeur et équation d’une droite"}
Une droite non verticale est formée par les points $(x,y)$ qui satisfont à une équation $y=mx+q$. La **pente** $m$, aussi appelé le gradient, est le changement de $y$ lorsque $x$ augmente d’une unité : si $m>0$ la droite monte de gauche à droite, si $m<0$ elle tombe. Le nombre $q$ est l’ordonnée du point où la droite rencontre l’axe $y$, car $x=0$ donne $y=q$. Dans les droites $y=2x+1$, $m=2$ et $q=1$.

Compte tenu de deux points de la droite avec des abscisses différentes, $m$ est le rapport entre le déplacement vertical et le déplacement horizontal :
$$
m=\frac{y_2-y_1}{x_2-x_1}.
$$
La droite passant par $(x_0,y_0)$ avec la pente $m$ a l’équation $y-y_0=m(x-x_0)$. Pour les points $(1,3)$ et $(3,7)$, $m=\dfrac{7-3}{3-1}=2$. La droite est $y-3=2(x-1)$ ou $y=2x+1$.

Une droite horizontale a l’équation $y=k$ et la pente zéro. Une droite verticale a l’équation $x=k$ : ses points ont la même abscisse, donc dans le rapport qui définit $m$ le dénominateur est zéro et la pente n’est pas définie.
:::

:::teorema{#parallelismo titolo="Parallélisme, perpendicularité et distance"}
Deux droites non verticales distinctes, avec des pentes $m_1$ et $m_2$, sont parallèles si $m_1=m_2$ et perpendiculaires si $m_1m_2=-1$. Les droites $y=2x+1$ et $y=-\dfrac12x+4$ sont perpendiculaires, car $2\cdot\left(-\dfrac12\right)=-1$. Une droite verticale $x=k$ et une droite horizontale $y=h$ sont toujours perpendiculaires ; ce cas est reconnu à partir des équations, car une droite verticale n’a pas de pente.

Le point d’intersection de deux droites satisfait aux deux équations, donc on le trouve en résolvant le système qu’elles forment.

- Si le système a exactement une solution, les droites se rencontrent à un moment donné.
- Si le système n’a pas de solution, les droites sont parallèles et distinctes. Pour les droites parallèles $y=2x+1$ et $y=2x-3$, l’égalité $2x+1=2x-3$ se réduit à $1=-3$, ce qui est faux.
- Si les deux équations ont les mêmes solutions, les droites coïncident. C’est le cas pour $y=2x+1$ et $2y=4x+2$.

Chaque droite, y compris verticale, peut être écrite dans la forme $ax+by+c=0$, avec $a$ et $b$ pas les deux zéro. La distance d’un point $P(x_0,y_0)$ par rapport à la droite est la longueur du segment perpendiculaire tracé de $P$ à la droite, et elle est
$$
d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
La valeur absolue supprime le signe, qui dépend du côté de la droite sur laquelle se trouve le point. Pour $P(1,2)$ et la droite $3x+4y+4=0$,
$$
d=\frac{|3\cdot1+4\cdot2+4|}{\sqrt{3^2+4^2}}=\frac{15}{5}=3.
$$
Si le numérateur est zéro, $P$ satisfait à l’équation, donc il appartient à la droite et la distance est zéro.
:::

:::esempio{titolo="L’intersection comme condition commune"}
Au point commun des droites $y=2x+1$ et $y=-x+7$, les deux expressions pour $y$ sont égales, donc $2x+1=-x+7$. Déplacer les termes avec $x$ sur le côté gauche et les chiffres à droite donne $3x=6$, donc $x=2$. La première équation donne $y=2\cdot2+1=5$ et la seconde donne la même valeur, $y=-2+7=5$.

Dans le graphique, la droite ascendante est $y=2x+1$, la droite descendante est $y=-x+7$ et le point marqué est leur intersection $(2,5)$.

::grafico{f="2*x+1; -x+7" xmin=-1 xmax=5 ymin=-1 ymax=9 punti="2,5,pieno" titolo="Les deux droites se coupent au point (2 ; 5)."}
:::

## Cercle en coordonnées cartésiennes

:::definizione{#circonferenza-cartesiana titolo="Déterminer le centre et le rayon à partir d’une équation"}
Un point $P(x,y)$ appartient au cercle avec le centre $(a,b)$ et le rayon $r>0$ si sa distance du centre est $r$. La mesure de la formule de distance donne l’équation
$$
(x-a)^2+(y-b)^2=r^2.
$$
Le cercle avec centre $(2,-3)$ et rayon $5$ a l’équation $(x-2)^2+(y+3)^2=25$, où $y+3$ vient de $y-(-3)$.

Le côté gauche est le carré de la distance du centre, et la comparaison avec $r^2$ établit la position d’un point.

- Le point $(5,1)$ donne $3^2+4^2=25$, donc il se trouve sur le cercle.
- L’origine donne $4+9=13<25$, donc il est à l’intérieur.
- Le point $(8,0)$ donne $36+9=45>25$, donc il est extérieur.

L’expansion des carrés transforme l’équation en $x^2+y^2-4x+6y-12=0$, et dans cette forme le centre et le rayon ne peuvent pas être lus directement. Ils sont récupérés par **mise sous forme canonique**.

1. Les termes sont groupés et le nombre est déplacé vers la droite : $(x^2-4x)+(y^2+6y)=12$.
2. L’expression $x^2-4x$ devient un carré en ajoutant $4$, le carré de la moitié du coefficient de $x$ : $x^2-4x+4=(x-2)^2$.
3. De même, $y^2+6y+9=(y+3)^2$.
4. Les numéros $4$ et $9$ sont ajoutés aux deux côtés : $(x-2)^2+(y+3)^2=12+4+9=25$.

Le centre est $(2,-3)$ et le rayon est $\sqrt{25}=5$. Une somme de carrés est positive ou zéro. Par conséquent, si le côté droit s’avère négatif, aucun point ne satisfait à l’équation ; si elle est zéro, seul le centre le satisfait.
:::

:::osservazione{#intersezioni-circonferenza titolo="Positions relatives de droites et de cercles"}
Une droite à la distance $d$ du centre d’un cercle de rayon $r$ est une **sécante** si $d<r$, avec deux points communs, une tangente si $d=r$, avec un seul point commun, et une droite extérieure si $d>r$, sans points communs.

Substituer l’équation de la droite à celle du cercle donne une équation du second degré, qui dans les trois cas a deux, une ou aucune solution. Pour le cercle $x^2+y^2=25$, avec centre l’origine et le rayon $5$, la droite $y=3$ est à la distance $3$ du centre et est un sédant. La substitution donne $x^2+9=25$, c’est-à-dire $x^2=16$, et les points communs sont $(4,3)$ et $(-4,3)$.

Pour deux cercles distincts, avec les rayons $r_1$ et $r_2$ et les centres à distance $d$, $d$ est comparé à la somme et à la différence des rayons. Dans les exemples, les rayons sont $5$ et $3$.

| Condition | Position et points communs | Exemple |
|---|---|---|
| $d>r_1+r_2$ | extérieurs, aucun point commun | $d=10$ |
| $d=r_1+r_2$ | tangents extérieurement, un point commun | $d=8$ |
| $\lvert r_1-r_2\rvert<d<r_1+r_2$ | sécants, deux points communs | $d=6$ |
| $d=\lvert r_1-r_2\rvert$ | tangents intérieurement, un point commun | $d=2$ |
| $d<\lvert r_1-r_2\rvert$ | l’un à l’intérieur de l’autre, aucun point commun | $d=1$ |

Deux cercles avec le même centre et le même rayon coïncident et ont infiniment beaucoup de points communs. Ce cas est distinct de la tangence interne, bien que ici aussi $d=\lvert r_1-r_2\rvert=0$.
:::

## Transformations et régions du plan

:::definizione{#trasformazioni titolo="Translations, symétries axiales et rotations"}
Un **isométrie** est une transformation qui préserve les distances, et donc aussi les angles et les zones. Les translations, les réflexions et les rotations sont des isometries. Une **rotation** tourne tous les points à travers le même angle autour d’un point fixe, le centre ; la direction dans le sens contraire des aiguilles d’une horloge est opposée à celle des aiguilles.

| Transformation | $(x,y)$ devient | $(3,2)$ devient |
|---|---|---|
| Translation par le vecteur $(u,v)$ | $(x+u,y+v)$ | $(4,-2)$ avec le vecteur $(1,-4)$ |
| Réflexion dans l’axe $x$ | $(x,-y)$ | $(3,-2)$ |
| Réflexion dans l’axe $y$ | $(-x,y)$ | $(-3,2)$ |
| Réflexion dans la droite $y=x$ | $(y,x)$ | $(2,3)$ |
| Rotation dans le sens antihoraire de $90^\circ$ sur l’origine | $(-y,x)$ | $(-2,3)$ |
| Rotation de $180^\circ$ sur l’origine | $(-x,-y)$ | $(-3,-2)$ |

Les translations et rotations préservent également l’orientation, la direction dans laquelle les sommets d’une figure se suivent les uns les autres ; une réflexion la renverse.

Si le centre de rotation est $C(a,b)$, le déplacement de $C$ au point est tourné puis appliqué à partir de $C$. Dans la rotation de $180^\circ$ le déplacement $(x-a,y-b)$ devient $(a-x,b-y)$, donc le point va à $(2a-x,2b-y)$. Avec $C(1,1)$ le point $(3,2)$ va à $(2-3,2-2)=(-1,0)$.

La dilatation avec centre l’origine et le facteur $k>0$ envoie $(x,y)$ à $(kx,ky)$. Il préserve les angles, multiplie les distances par $k$ et les zones par $k^2$, donc il est une isométrie seulement pour $k=1$. Un cercle de rayon $r$ devient un cercle de rayon $kr$ : avec $k=3$, celui avec centre $(1,0)$ et rayon $2$ devient celui avec centre $(3,0)$ et rayon $6$. Dans une isométrie, le rayon reste le même.
:::

:::esempio{titolo="Ordre des transformations"}
La translation par le vecteur $(3,0)$ et la réflexion dans l’axe $y$ sont appliquées au point $P(2,1)$. Si la translation est effectuée en premier, $P$ va à $Q(5,1)$ et la réflexion envoie $Q$ à $R(-5,1)$. Dans la figure, la flèche de $P$ à $Q$ est la translation et la flèche de $Q$ à $R$ est la réflexion ; $Q$ et $R$ sont à la même distance de l’axe $y$.

Si la réflexion est exécutée en premier, $P$ va à $(-2,1)$ et la translation l’envoie à $(-2+3,1)=(1,1)$. Le dernier point est $(-5,1)$ dans le premier cas et $(1,1)$ dans le second, donc le résultat dépend de l’ordre des deux transformations.

::struttura{punti="2,1,P;5,1,Q;-5,1,R" frecce="0,0,6,0,x;0,0,0,3,y;2,1,5,1;5,1,-5,1" riferimento=0 titolo="La translation envoie P sur Q, puis la symétrie envoie Q sur R."}
:::

:::definizione{#regioni titolo="Conditions simultanées dans le plan"}
Une droite divise le plan en deux **demi-plans**. Une inégalité linéaire dans $x$ et $y$, une condition écrite avec $<$, $>$, $\le$ ou $\ge$, est satisfaite par les points de l’un des deux. Avec $\le$ (« inférieur ou égal à ») et $\ge$ les points de la droite appartiennent à la région ; avec $<$ et $>$, ils sont exclus. La condition $x\ge2$ décrit la droite verticale $x=2$ et les points à droite ; $y<3$ décrit les points au-dessous de la droite horizontale $y=3$, sans la droite.

Un système exige des conditions de maintien, il décrit donc l’intersection des régions, leur partie commune. Déterminer si un point appartient à la région du système
$$
\begin{cases}
x\ge2\\
y<3
\end{cases}
$$
ses coordonnées sont remplacées dans les deux conditions.

- Le point $(4,1)$ appartient à la région, parce que $4\ge2$ et $1<3$.
- Le point $(4,3)$ est en dehors de la région, car $3<3$ est faux.

Une équation ajoutée au système limite la région aux points de la courbe correspondante. Avec $y=1$ les points de la droite $y=1$ qui ont $x\ge2$ restent.
:::
