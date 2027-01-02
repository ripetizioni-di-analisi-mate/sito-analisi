---
titolo: "Figures de même aire et formules d’aire"
sommario: "Comparer et décomposer des figures de même aire. Calculer l’aire de triangles, de quadrilatères, de polygones réguliers et de figures composées, puis résoudre des problèmes inverses."
---

## Mesure des aires<span id="zone-de-mesure"></span>

:::definizione{#equivalenza titolo="Égalité de surface et de congruence"}
L’**aire** d’une figure plane est la mesure de sa surface, c’est-à-dire le nombre de carrés unitaires (carrés de côté $1$) nécessaires pour la couvrir. Le **périmètre** est la longueur de la limite, c’est-à-dire la somme des longueurs des côtés.

Deux chiffres ont **égale surface** lorsque leurs zones sont les mêmes. Deux figures sont **Congruent** quand elles ont la même forme et la même taille, c’est-à-dire quand l’une peut être déplacée de sorte qu’elle se trouve exactement au-dessus de l’autre. Deux figures congruentes couvrent la même surface, donc elles ont également une surface égale. Deux figures avec une surface égale, d’autre part, peuvent avoir des périmètres différents.

Un rectangle avec les côtés $2$ et $6$ a la surface $2\cdot6=12$ et le périmètre $2+6+2+6=16$. Un rectangle avec les côtés $3$ et $4$ a la même zone $3\cdot4=12$, mais le périmètre $3+4+3+4=14$. Par conséquent, les zones égales ne déterminent pas les limites égales.

L’aire est exprimée en **unités carrées**. Un centimètre carré ($\mathrm{cm}^2$) est l’aire d’un carré de côté $1\,\mathrm{cm}$, et un mètre carré ($\mathrm m^2$) est l’aire d’un carré de côté $1\,\mathrm m$. Comme $1\,\mathrm m=100\,\mathrm{cm}$, le carré de côté $1\,\mathrm m$ contient des rangées de $100$ de carrés $100$ de côté $1\,\mathrm{cm}$, donc
$$
1\,\mathrm m^2=100\cdot100\,\mathrm{cm}^2=10000\,\mathrm{cm}^2.
$$
Pour convertir une aire, on multiplie donc par le carré du facteur qui convertit les longueurs. De la même manière, puisque $1\,\mathrm{cm}=10\,\mathrm{mm}$ (millimètres), il en résulte que $1\,\mathrm{cm}^2=10\cdot10\,\mathrm{mm}^2=100\,\mathrm{mm}^2$.
:::

:::esempio{titolo="Même aire, contours différents"}
Le diagramme montre deux rectangles, chacun composé de douze carrés unitaires. La première a les côtés $6$ et $2$, la seconde a les côtés $4$ et $3$. Ils sont les mêmes douze carrés disposés de deux manières différentes, de sorte que les deux zones sont égales à $12$. Compter les bords des petits carrés qui se trouvent sur la limite donne à la place $16$ pour le premier rectangle et $14$ pour le second. Deux rectangles congruents auraient aussi des côtés égaux. Ces deux parties ont des côtés différents, donc elles ont une surface égale sans être congruentes.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=12.8 ymin=-0.7 ymax=3.8 linee="0,0 6,0 6,2 0,2 0,0;8,0 12,0 12,3 8,3 8,0;0,1 6,1;1,0 1,2;2,0 2,2;3,0 3,2;4,0 4,2;5,0 5,2;8,1 12,1;8,2 12,2;9,0 9,3;10,0 10,3;11,0 11,3" etichette="3,-0.34,6;-0.25,1.1,2;10,-0.34,4;7.73,1.59,3" titolo="Douze carrés unitaires disposés en deux rectangles"}
:::

:::attenzione{titolo="Même périmètre, aires différentes"}
Deux figures avec le même périmètre peuvent également avoir des zones différentes. Les rectangles $4\times8$ et $5\times7$ (la notation $4\times8$ signifie un rectangle avec les côtés $4$ et $8$) ont tous deux un périmètre $2(4+8)=2(5+7)=24$, mais leurs zones sont $32$ et $35$.

Parmi les rectangles dans lesquels la somme $s$ de deux côtés adjacents est la même (cette somme est la **semi-périmètre**, c’est-à-dire la moitié du périmètre), le carré de côté $\dfrac s2$ a la plus grande aire. Pour un rectangle avec les côtés $a$ et $b$ et $a+b=s$, la différence entre les deux zones est
$$
\left(\frac s2\right)^2-ab=\frac{(a+b)^2}{4}-ab=\frac{a^2+2ab+b^2-4ab}{4}=\frac{(a-b)^2}{4}.
$$
Le carré d’un nombre n’est jamais négatif, donc la différence est supérieure ou égale à zéro. Il n’est nul que lorsque $a=b$, c’est-à-dire lorsque le rectangle est un carré.
:::

## Décomposer et recomposer des figures

:::teorema{#scomposizioni titolo="Additivité de l’aire"}
Deux parties d’une figure ont **intérieurs disjoints** lorsqu’elles ne se chevauchent pas, c’est-à-dire lorsqu’elles partagent au plus quelques morceaux de limite. Si une figure est divisée en parties avec des intérieurs disjoints, sa surface est la somme des parties de ces parties. Si une figure intérieure est retirée d’une figure, l’aire restante est l’aire originale moins l’aire enlevée.

Un rectangle $8\times5$ avec un trou rectangulaire $3\times2$ a une surface $8\cdot5-3\cdot2=40-6=34$. Son périmètre nécessite un calcul séparé, car la limite comprend également le bord du trou.

Les pièces congruentes mobiles sans chevauchement conservent la surface totale, car chaque pièce conserve sa propre surface. Cette propriété justifie la réorganisation d’un parallélogramme en un rectangle, et de nombreuses formules de surface pour les figures planes en découlent.
:::

:::esempio{titolo="Deux décompositions d’une forme L"}
La forme L du diagramme se trouve à l’intérieur du rectangle $10\times7$. Par rapport à ce rectangle, le rectangle avec les côtés $4$ et $3$ dans le coin supérieur droit est manquant, donc l’aire est $10\cdot7-4\cdot3=70-12=58$.

On peut également trouver la même zone sans sous-traire. La coupe verticale marquée dans le diagramme divise la figure en un rectangle $6\times7$ et un rectangle $4\times4$. Les deux pièces ont des intérieurs disjoints, donc l’aire est $6\cdot7+4\cdot4=42+16=58$. La coupe se trouve à l’intérieur de la région, de sorte qu’elle n’appartient pas à la limite extérieure.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=10.9 ymin=-0.8 ymax=7.9 poligoni="0,0 10,0 10,4 6,4 6,7 0,7" linee="0,0 10,0 10,4 6,4 6,7 0,7 0,0" segmenti="6,0,6,4;6,7,10,7;10,4,10,7" etichette="5,-0.35,10;-0.28,3.5,7;8,7.35,4;10.26,5.5,3" titolo="Ajouter les deux parties ou soustraire le rectangle manquant"}
:::

:::osservazione{titolo="Percer un trou ou découper un coin retire la même aire"}
Un rectangle $3\times2$ est retiré d’un rectangle $8\times5$. L’aire restante est $40-6=34$ à la fois lorsque la pièce enlevée est un trou entièrement à l’intérieur et quand il s’agit d’une découpe à un coin. La limite extérieure du rectangle d’origine mesure $2(8+5)=26$, et les deux cas donnent des périmètres différents.

- Avec le trou intérieur, le bord du trou, de longueur $2(3+2)=10$, est ajouté à la limite extérieure. Le total est $26+10=36$.
- Avec la découpe du coin, deux morceaux extérieurs de longueurs $3$ et $2$ disparaissent de la limite, et les deux côtés intérieurs de la découpe apparaissent, également de longueurs $3$ et $2$. La nouvelle frontière mesure donc toujours $26$.
:::

:::esempio{titolo="Que faire lorsque les pièces se chevauchent"}
Deux rectangles, l’un avec les côtés $7$ et $3$ et l’autre avec les côtés $4$ et $5$, se chevauchent. Leur partie commune, appelée **intersection**, est le rectangle $2\times3$ mis en évidence dans le diagramme, avec l’aire $6$. La somme des zones $7\cdot3+4\cdot5=21+20$ compte deux fois les six carrés de l’intersection. Soustraire une copie donne l’aire couverte par au moins un des deux rectangles :
$$
21+20-6=35.
$$
Pour ne compter que la partie couverte par exactement un des deux rectangles, l’intersection est soustraite deux fois à la place, ce qui donne $41-2\cdot6=29$.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=9.8 ymin=-0.7 ymax=5.8 linee="0,0 7,0 7,3 0,3 0,0;5,0 9,0 9,5 5,5 5,0" poligoni="5,0 7,0 7,3 5,3" etichette="3.5,-0.33,7;-0.26,1.5,3;7,5.33,4;9.28,2.5,5;6,1.5,6" titolo="La région surlignée appartient aux deux rectangles"}
:::

:::osservazione{titolo="Un bord partagé quitte la frontière"}
Deux rectangles sont **rejoint** le long d’un segment de longueur $s$ lorsqu’ils partagent ce morceau de limite et aucun point intérieur. La aire de la figure combinée est la somme des deux zones. Le segment de jonction a été compté à la fois dans le périmètre $P_1$ du premier rectangle et dans le périmètre $P_2$ du second. Dans la figure combinée, à part ses paramètres, ce segment se trouve à l’intérieur, donc il n’appartient plus à la limite. Le nouveau périmètre est donc
$$
P=P_1+P_2-2s.
$$
Par exemple, un rectangle $6\times2$ et un rectangle $4\times3$, réunis le long d’un morceau de longueur $2$, ont des périmètres $16$ et $14$. La figure combinée a le périmètre $16+14-2\cdot2=26$ et l’aire $12+12=24$.
:::

## Rectangles et parallélogrammes

:::teorema{#parallelogramma titolo="Temps de base hauteur"}
Un **parallélogramme** est un quadrilatère dont les côtés opposés sont parallèles. Une face est choisie comme **base**. L’**hauteur** relative à cette base est la distance entre la droite de la base et la droite du côté opposé, mesurée le long d’une perpendiculaire, c’est-à-dire le long d’une droite qui fait des angles droits avec la base.

Un rectangle avec base $b$ et hauteur $h$ a la surface $A=bh$. Par exemple, un rectangle avec base $4$ et hauteur $2$ est fait de lignes $2$ de carrés unitaires $4$, donc son aire est $4\cdot2=8$. Un parallélogramme avec la même base et la même hauteur a la même surface que le rectangle, de sorte que sa surface est donnée par la même formule $A=bh$.

La raison en est qu’un triangle peut être coupé d’un côté du parallélogramme et déplacé de l’autre côté pour former un rectangle. Dans le diagramme, la hauteur est le segment vertical qui descend de $D$ à la base $AB$.

Un parallélogramme avec base $7$, côté incliné $5$, et la hauteur $4$ a la surface $7\cdot4=28$. Le **côté incliné** est le côté incliné, qui n’est pas perpendiculaire à la base. Pour cette raison, le produit $7\cdot5=35$ n’est pas l’aire.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 8,3 2,3" linee="2,0 2,3" punti="0,0,pieno,A;6,0,pieno,B;8,3,pieno,C;2,3,pieno,D" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="La hauteur est perpendiculaire à la base du parallélogramme."}
:::

:::dimostrazione{titolo="Déplacer le triangle de coupe sur le parallélogramme"}
Le parallélogramme du diagramme est de base $6$ et de hauteur $3$. La coupe verticale de $D$ à la base sépare sur la gauche un triangle droit avec la base $2$ et la hauteur $3$. Ce triangle est déplacé à droite, sans le faire tourner, par une distance égale à la base. Ses bords s’adaptent ensuite à l’espace vide à droite du côté $BC$. La figure reconstruite est un rectangle avec la base $6$ et la hauteur $3$, comme le parallélogramme, et le diagramme à droite montre la pièce déplacée. Le triangle déplacé garde sa surface, de sorte que les deux figures ont une surface égale.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=18 ymin=-0.65 ymax=3.7 linee="0,0 6,0 8,3 2,3 0,0;2,0 2,3;11,0 17,0 17,3 11,3 11,0;15,0 17,3" poligoni="0,0 2,0 2,3;15,0 17,0 17,3" etichette="4,-0.34,6;14,-0.34,6;17.38,1.48,3" titolo="Le triangle à gauche remplit l’espace à droite sans chevauchement"}

La **projection** de $D$ sur la base est le point où la perpendiculaire tirée de $D$ correspond à la droite de la base. Lorsque la projection de $D$ dépasse la base, c’est-à-dire que le segment $AB$ peut ne pas former un rectangle. La figure est alors enfermée dans un rectangle de base $b+u$, où $u$ est le déplacement horizontal du côté supérieur par rapport à la base. À l’intérieur du rectangle et à l’extérieur du parallélogramme, il y a deux triangles droit congruents, chacun avec **cathètes** (les deux côtés qui forment l’angle droit) $u$ et $h$ et l’aire $\dfrac{uh}{2}$. Enlever les feuilles
$$
(b+u)h-2\cdot\frac{uh}{2}=bh+uh-uh=bh.
$$
:::

## Triangles

:::teorema{#triangolo titolo="La moitié du parallélogramme"}
Dans un triangle, un côté est choisi comme base. Le **altitude correspondante** est le segment perpendiculaire du sommet opposé à la droite de la base, et son **pied** est le point où il rencontre cette droite. Un triangle avec base $b$ et altitude correspondante $h$ a la surface $A=\dfrac{bh}{2}$. La raison en est que deux copies congruentes du triangle forment un parallélogramme avec la même base et la même hauteur, de l’aire $bh$, et chaque copie en remplit la moitié.

Les triangles avec la même base et hauteurs congruentes ont des zones égales. Cela se maintient également lorsque les sommets opposés à la base se trouvent à des positions différentes sur une droite parallèle à la base, car tous les points de cette droite sont à la même distance de la base. Pour la base $10$ et la hauteur $3$, l’aire est toujours $\dfrac{10\cdot3}{2}=15$.

Un triangle est **Œufs** lorsqu’il a un angle supérieur à $90^\circ$. Dans un triangle obtus, le pied d’une hauteur peut se trouver sur l’**extension** d’un côté, c’est-à-dire sur la droite du côté mais en dehors du segment. La formule utilise toujours comme altitude la distance perpendiculaire du sommet à la droite de la base.

Dans le diagramme, la base $AB$ mesure $6$ et la hauteur $CH$ mesure $4$, donc l’aire est $\dfrac{6\cdot4}{2}=12$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 2,4" linee="2,0 2,4" punti="0,0,pieno,A;6,0,pieno,B;2,4,pieno,C;2,0,pieno,H" xmin=-1 xmax=7 ymin=-1 ymax=5 titolo="Base $6$ et hauteur $4$ donnent la surface $12$"}
:::

:::esempio{titolo="Une hauteur extérieure dans un triangle obtus"}

Triangle $ABC$ a base $AB=6\,\mathrm{cm}$ et un angle obtus à $A$. Le pied $H$ de la hauteur de $C$ se trouve sur l’extension de $AB$ au-delà de $A$, avec $HA=2\,\mathrm{cm}$ et $CH=3\,\mathrm{cm}$. Triangle $HBC$ a la base $HB=2+6=8\,\mathrm{cm}$, et le triangle $HAC$ plus petit a la base $2\,\mathrm{cm}$. Les deux ont une hauteur $3\,\mathrm{cm}$. Triangle $ABC$ est obtenu en retirant $HAC$ de $HBC$, de sorte que sa surface est la différence de leurs zones.

$$
\begin{aligned}
\mathcal A_{ABC}&=\frac{8\cdot3}{2}-\frac{2\cdot3}{2} \\[5pt]
&=12-3 \\[5pt]
&=\frac{6\cdot3}{2}=9\,\mathrm{cm}^2
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 -2,3" linee="-2,3 -2,0 0,0;-2,0.3 -1.7,0.3 -1.7,0" punti="0,0,pieno,A;6,0,pieno,B;-2,3,pieno,C;-2,0" etichette="-1,-0.27,2;3,-0.27,6;-2.35,1.35,3;-2.15,-0.37,H" xmin=-3 xmax=7 ymin=-1 ymax=4 titolo="Altitude $CH$ tombe sur l’extension de la base"}
:::

:::dimostrazione{titolo="Doubler le triangle avec un demi-tour"}
Prendre une seconde copie du triangle $ABC$ et faire pivoter par $180^\circ$, c’est-à-dire par demi-tour, vers le point médian de $BC$. Le point médian se situe à mi-chemin entre $B$ et $C$, de sorte que la rotation prend $B$ à $C$ et $C$ à $B$. Sommet $A$ va à un point $D$ de l’autre côté de $BC$. Une demi-tour cartographie chaque droite à une droite parallèle. Le segment $AB$ devient le segment $DC$, donc $AB$ et $CD$ sont parallèles. De la même façon, $AC$ devient $DB$, donc $AC$ et $BD$ sont parallèles. L’union des deux copies est donc un parallélogramme avec la base $AB$ et la même hauteur que le triangle. Les deux copies sont congruentes, donc chacune a la moitié de la surface du parallélogramme, c’est-à-dire, $\dfrac{bh}{2}$.
:::

:::osservazione
La **Moyenne** $M$ de $AB$ est le point qui divise $AB$ en deux parties égales. Les triangles $AMC$ et $MBC$ ont des bases égales, $AM=MB$, et partagent la hauteur, c’est-à-dire la distance entre $C$ et la droite $AB$. Leurs zones sont donc égales même lorsque les côtés $AC$ et $BC$ diffèrent.

Plus généralement, si un point $M$ divise la base en deux parties, les zones des deux triangles sont dans le même rapport que les deux parties, parce que la hauteur est la même pour les deux parties. Par exemple, si $AM=1$, $MB=2$, et l’aire de $ABC$ est $30$, le triangle $AMC$ a l’aire $30\cdot\dfrac{1}{3}=10$ et le triangle $MBC$ a l’aire $30\cdot\dfrac{2}{3}=20$.
:::

:::esempio{titolo="Calculer une hauteur extérieure à partir d’un côté oblique"}
Le pied $H$ de la hauteur de $C$ se trouve sur l’extension de $AB$ au-delà de $B$. Triangle $BHC$ est alors à droite à $H$, avec hypoténuse $BC$. Soit $AB=10$, $BH=4$ et $BC=5$. D’après le **Théorème pythagore**, dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés. On obtient donc
$$
CH=\sqrt{BC^2-BH^2}=\sqrt{5^2-4^2}=\sqrt{25-16}=\sqrt9=3.
$$
L’aire de $ABC$ est donc $\dfrac{10\cdot3}{2}=15$. Le segment $BH$ se trouve sur la droite de la base et est utilisé uniquement pour trouver la longueur perpendiculaire $CH$. La soustraction donne la même valeur. Triangle $AHC$ a base $10+4=14$ et la surface $\dfrac{14\cdot3}{2}=21$, triangle $BHC$ a zone $\dfrac{4\cdot3}{2}=6$ et $21-6=15$.
:::

:::esempio{titolo="Changer la base change la hauteur correspondante"}
Si $AB=12$ et la hauteur de $C$ est $5$, le triangle a l’aire $\dfrac{12\cdot5}{2}=30$. On peut aussi choisir le côté $AC=10$ comme base. La hauteur correspondant à $AC$ est la distance entre $B$ et la droite $AC$. L’aire est toujours $30$, donc de $\dfrac{10\cdot h}{2}=30$ il s’ensuit que
$$
h=\frac{2\cdot30}{10}=6.
$$
Le produit de la base et de la hauteur est égal à $60$ dans les deux cas, donc si la base est plus courte, la hauteur correspondante devient plus longue. Chaque altitude est jumelée à la droite contenant son propre côté, parce qu’elle est perpendiculaire à cette droite et part du sommet opposé.
:::

## Trapèzes<span id="trapézoïdes"></span>

:::teorema{#trapezio titolo="Somme des bases"}
Un **trapèze** est un quadrilatère avec deux côtés parallèles, appelé le **bases**. La base plus longue est écrite $B$ et la base plus courte $b$. La hauteur $h$ est la distance entre les droites des deux bases. L’aire du trapèze est
$$
A=\frac{(B+b)h}{2}.
$$
Une **diagonale** est un segment qui rejoint deux sommets non adjacents. Le dessin d’une diagonale donne deux triangles avec des intérieurs disjoints, un avec la base $B$ et un avec la base $b$. Les deux ont la hauteur $h$, parce que le sommet opposé à chaque base se trouve sur la droite de l’autre base. Ajouter leurs zones prouve la formule :
$$
\frac{Bh}{2}+\frac{bh}{2}=\frac{(B+b)h}{2}.
$$
La formule consiste à multiplier la longueur moyenne des bases, $\dfrac{B+b}{2}$, par la hauteur.

Pour les bases $9$ et $5$ et la hauteur $4$, l’aire est $\dfrac{(9+5)\cdot4}{2}=\dfrac{56}{2}=28$, comme dans le diagramme. Multiplier la formule par $2$ et diviser par $B+b$ donne la **formule inverse** pour la hauteur
$$
h=\frac{2A}{B+b}.
$$
Les bases sont des longueurs positives, donc $B+b$ n’est pas zéro et la division est définie.

::grafico{assi=0 uguale=1 poligoni="0,0 9,0 7,4 2,4" linee="2,0 2,4" xmin=-1 xmax=10 ymin=-1 ymax=5 titolo="Un trapèze avec bases $9$ et $5$ et hauteur $4$ a une surface $28$"}
:::

:::esempio{titolo="Déterminer une base et vérifier quelle base il est"}
Un trapèze a la surface $52\,\mathrm{cm}^2$, la hauteur $4\,\mathrm{cm}$ et la base $10\,\mathrm{cm}$ plus courte. La multiplication de la formule de surface par $2$ et la division par $h$ donne la somme des bases :
$$
B+b=\frac{2A}{h}=\frac{2\cdot52}{4}=26\,\mathrm{cm}.
$$
L’autre base mesure donc $26-10=16\,\mathrm{cm}$. Substituant, $\dfrac{(16+10)\cdot4}{2}=52$ est l’aire donnée, et $16>10$ confirme que $10\,\mathrm{cm}$ est la base plus courte. Si le calcul donnait une longueur positive inférieure à $10$, les données seraient **Incohérence**, c’est-à-dire qu’elles ne pouvaient pas toutes être vraies en même temps. Dans ce cas, la base connue serait la plus longue, en contradiction avec la « base plus courte » donnée, même si le produit avec la hauteur a rendu l’aire.
:::

## Losanges et diagonales<span id="les-hombus-et-diagonales"></span>

:::teorema{#rombo titolo="Diagonales perpendiculaires"}
Un **L’homme est un homme.** est un quadrilatère avec quatre côtés égaux. Les diagonales d’un losange sont perpendiculaires et se biscendent, c’est-à-dire qu’elles se rencontrent à angle droit à leur point médian commun. Si les diagonales mesurent $D$ et $d$, leurs moitiés, appelées **semi-diagoniques**, mesurent $\dfrac D2$ et $\dfrac d2$. Les diagonales partagent le losange en quatre triangles rectangles dont les côtés de l’angle droit mesurent $\dfrac D2$ et $\dfrac d2$. La somme de leurs aires vaut donc
$$
A=4\cdot\frac12\cdot\frac D2\cdot\frac d2=\frac{4Dd}{8}=\frac{Dd}{2}.
$$
La surface du losange est donc la moitié du produit des diagonales. Pour les diagonales $12$ et $16$, comme dans le diagramme, les semi-diagonales mesurent $6$ et $8$ et l’aire est $\dfrac{12\cdot16}{2}=96$. Un losange est également un parallélogramme, de sorte que la formule $A=bh$ s’applique quand un côté et la hauteur correspondante sont connus.

La formule utilisant la moitié du produit des diagonales tient pour les quadrilatères avec diagonales perpendiculaires et ne s’applique pas automatiquement à chaque quadrilatère. Un carré est un losange avec diagonales égales, de sorte qu’un carré avec diagonale $d$ a une surface $\dfrac{d\cdot d}{2}=\dfrac{d^2}{2}$. Pour $d=8$, l’aire est $\dfrac{64}{2}=32$.

::grafico{assi=0 uguale=1 poligoni="-8,0 0,6 8,0 0,-6" linee="-8,0 8,0;0,-6 0,6" xmin=-9 xmax=9 ymin=-7 ymax=7 titolo="Diagonaux $16$ et $12$ divisent le losange en quatre triangles de droite"}
:::

:::dimostrazione{titolo="Pourquoi la perpendiculaire est suffisante"}
Un quadrilatère est **convexe** lorsque chaque segment qui joint deux de ses points reste à l’intérieur de la figure. Dans un quadrilatère convexe, les deux diagonales se rencontrent à un point intérieur. Soit $ABCD$ un quadrilatère convexe avec des diagonales perpendiculaires $AC$ et $BD$, qui se rencontrent au point $O$. Diagonal $AC$ est la base commune des triangles $ABC$ et $ACD$. Diagonal $BD$ est perpendiculaire à $AC$, de sorte que les hauteurs des deux triangles correspondant à $AC$ sont des segments $BO$ et $DO$, avec leur pied au même point $O$. Ajouter les deux zones donne
$$
\frac{AC\cdot BO}{2}+\frac{AC\cdot DO}{2}=\frac{AC\,(BO+DO)}{2}=\frac{AC\cdot BD}{2},
$$
parce que $BO+DO=BD$. L’argument utilise seulement la perpendiculaire, donc le point $O$ n’a pas besoin de séparer les diagonales. Dans les diagrammes $AC=6$ et $BD=4$, et l’aire est $\dfrac{6\cdot4}{2}=12$, même si $O$ n’est pas le point médian de l’une ou l’autre diagonale.

::grafico{assi=0 uguale=1 xmin=-4.8 xmax=2.8 ymin=-1.7 ymax=3.8 poligoni="-4,0 0,3 2,0 0,-1" linee="-4,0 0,3 2,0 0,-1 -4,0;0,0.22 0.22,0.22 0.22,0" segmenti="-4,0,2,0;0,-1,0,3" etichette="-4.28,0.28,A;0,3.27,B;2.29,0.27,C;0,-1.3,D;0.34,-0.34,O" titolo="Les diagonales permettent de calculer l’aire même lorsque O n’est pas un milieu"}
:::

:::attenzione{titolo="Des diagonales concordantes peuvent se rencontrer obliquement"}
Un rectangle $4\times2$ a deux diagonales congruentes, toutes deux de longueur $\sqrt{4^2+2^2}=\sqrt{20}$ par le théorème Pythagore. La moitié de leur produit est $\dfrac{\sqrt{20}\cdot\sqrt{20}}{2}=\dfrac{20}{2}=10$, alors que l’aire est $4\cdot2=8$. Les diagonales de ce rectangle ne sont pas perpendiculaires, de sorte que la formule demi-produit ne s’applique pas. Les longueurs diagonales égales ne donnent pas à elles seules les hauteurs utilisées dans la preuve précédente.
:::

## Polygones réguliers

:::teorema{#regolari titolo="Périmètre et apothème"}
Un **polygone régulier** a tous les côtés égaux et tous les angles égaux, comme le triangle équilatéral, le carré et l’hexagone régulier. Son **Centre** est le point à la même distance de tous les sommets et de tous les côtés. La **apothème** $a$ est la distance entre le centre et le côté, c’est-à-dire la longueur du segment perpendiculaire du centre au point médian du côté.

L’union du centre aux sommets divise le polygone en triangles dont les bases sont les côtés et dont les hauteurs sont toutes égales par l’apothéme $a$. Ajouter les zones et écrire $P$ pour le périmètre donne
$$
A=\frac{Pa}{2}.
$$
Un hexagone régulier de longueur du côté $6$ a un périmètre $6\cdot6=36$ et un apothème $3\sqrt3$, la hauteur d’un triangle équilatéral de longueur du côté $6$. Par le théorème de Pythagore que la hauteur est $\sqrt{6^2-3^2}=\sqrt{27}=3\sqrt3$. Sa zone est $\dfrac{36\cdot3\sqrt3}{2}=54\sqrt3$. Dans un carré de longueur du côté $l$, l’apothème est $\dfrac l2$ et le périmètre est $4l$, donc la formule donne $\dfrac{4l}{2}\cdot\dfrac l2=l^2$.

Un polygone est **circonscrit** autour d’un cercle lorsque tous ses côtés sont **tangente** au cercle, c’est-à-dire que chaque côté le touche à un point exactement. Le cercle est alors dit **inscrits** dans le polygone. La même expression $A=\dfrac{Pa}{2}$ est utilisée pour un polygone convexe circonscrit autour d’un cercle, avec $a$ égal au rayon, car la distance du centre à chaque côté est le rayon du cercle inscrit.
:::

:::esempio{titolo="Trouver l’apothème d’une construction"}

L’intégration du centre $O$ aux sommets d’un hexagone régulier de longueur du côté $4$ donne six triangles. Chacun a deux côtés égaux, du centre à deux sommets, et l’angle entre eux mesure $\dfrac{360^\circ}{6}=60^\circ$. Les deux autres angles sont égaux, car ils sont opposés aux deux côtés égaux, et ensemble ils mesurent $180^\circ-60^\circ=120^\circ$. Chaque mesure donc $60^\circ$, de sorte que les six triangles sont équilatéraux. L’apothéme est la hauteur d’un de ces triangles. Dans le triangle $OAB$, le pied $H$ des bisects d’altitude $AB$. Dans le triangle rectangle $OHA$, le côté $AH$ mesure $2$ et l’hypoténuse $OA$ mesure $4$.

$$
\begin{aligned}
a&=\sqrt{4^2-2^2}=\sqrt{12}=2\sqrt3 \\[5pt]
\mathcal A&=\frac{(6\cdot4)\,2\sqrt3}{2}=\frac{48\sqrt3}{2}=24\sqrt3
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="4,0 2,3.464102 -2,3.464102 -4,0 -2,-3.464102 2,-3.464102" linee="-4,0 4,0;2,3.464102 -2,-3.464102;-2,3.464102 2,-3.464102;0,0 3,1.732051" punti="0,0;4,0,pieno,A;2,3.464102,pieno,B;3,1.732051,pieno,H" etichette="-0.55,0.3,O" xmin=-5 xmax=5 ymin=-4.3 ymax=4.3 titolo="Apothème $OH$ est la hauteur du triangle équilatéral $OAB$"}
:::

:::dimostrazione{titolo="Quand une hauteur suffit pour calculer l’aire totale"}
Les bases des triangles avec sommet au centre sont les côtés du polygone, de longueurs $l_1,l_2,\dots,l_n$, où $n$ est le nombre de côtés. Si la hauteur est la même $a$ dans chaque triangle, la somme des zones est
$$
\frac{l_1a}{2}+\frac{l_2a}{2}+\dots+\frac{l_na}{2}=\frac{a\,(l_1+l_2+\dots+l_n)}{2}=\frac{aP}{2},
$$
parce que la somme des côtés est le périmètre $P$. Dans un polygone régulier, tous les côtés ont le même apothème, donc la régularité suffit. Lorsque tous les côtés sont tangents à un même cercle, les hauteurs sont égales au rayon, même si les côtés ont des longueurs différentes. Dans un polygone convexe général, par contre, les distances entre un point intérieur et les différents côtés peuvent différer. Dans ce cas, chaque triangle a sa propre altitude, et les zones des triangles sont calculées séparément puis ajoutées.
:::

## Problèmes inverses et figures composées

:::osservazione{#problemi titolo="Inconnus et unités"}
Dans un **problème inverse**, l’aire est indiquée et l’une des mesures à partir desquelles elle est calculée est recherchée. La formule de zone est ensuite résolue pour la mesure manquante. De $A=\dfrac{bh}{2}$, en multipliant les deux **côtés** de l’équation (les expressions à gauche et à droite du signe égal) par $2$ donne $2A=bh$. La division par $b$ donne $h=\dfrac{2A}{b}$. Si $A=42\,\mathrm{cm}^2$ et $b=12\,\mathrm{cm}$, alors $h=\dfrac{2\cdot42}{12}=\dfrac{84}{12}=7\,\mathrm{cm}$.

Lorsque deux longueurs dépendent du même inconnu, l’aire peut conduire à une **équation du second degré**, c’est-à-dire une équation dans laquelle l’inconnu apparaît au carré. Pour un rectangle avec les côtés $x$ et $x+3$ et l’aire $40$, on résout $x(x+3)=40$. La solution positive est $5$.

Un **figure composite** est fait de plusieurs figures simples, telles que les rectangles et les triangles. Dans une figure composite, les parties à ajouter ou à soustraire sont identifiées en premier. Les longueurs sont converties en une unité commune avant de calculer les surfaces.
:::

:::esempio{titolo="De la solution algébrique à la longueur"}
Pour le rectangle de l’aire $40$, le produit est élargi et tout est déplacé à gauche :
$$
x(x+3)=40\quad\Longrightarrow\quad x^2+3x-40=0.
$$
Les deux nombres avec le produit $-40$ et la somme $3$ sont $8$ et $-5$, donc l’équation devient $(x-5)(x+8)=0$. Un produit est nul quand un de ses facteurs est nul, de sorte que les solutions algébriques sont $5$ et $-8$. Une longueur est positive, donc seule la première est une longueur, donnant des côtés de $5$ et $5+3=8$. Leur produit $5\cdot8=40$ vérifie l’aire et leur différence $8-5=3$ vérifie l’état d’origine. La même configuration exclut toute valeur qui rend une dimension zéro ou négative.
:::

:::esempio{titolo="Utiliser la même unité pour les deux longueurs"}
Une feuille rectangulaire mesure $120\,\mathrm{cm}$ par $0.8\,\mathrm m$. Les deux longueurs sont en unités différentes, donc elles sont d’abord converties en une même unité.

- En mètres, $120\,\mathrm{cm}=1.2\,\mathrm m$ et l’aire est $1.2\cdot0.8=0.96\,\mathrm{m}^2$.
- En centimètres, $0.8\,\mathrm m=80\,\mathrm{cm}$ et l’aire est $120\cdot80=9600\,\mathrm{cm}^2$.

Les deux formes sont d’accord, car diviser $9600$ par $100^2=10000$ donne $0.96$. Le produit $120\cdot0.8=96$ des nombres écrits sans conversion ne donne pas directement un résultat en mètres carrés ou centimètres carrés.
:::

| Données disponibles | Calcul | Condition à vérifier |
|---|---|---|
| Zone et base du triangle | $h=\dfrac{2A}{b}$ | Altitude perpendiculaire à la droite de base |
| Zone de Losange et une diagonale | $d=\dfrac{2A}{D}$ | Diagonales perpendiculaires |
| Aire du trapèze, hauteur et une base | $B=\dfrac{2A}{h}-b$ | Base positive et ordre de base correct |
| Zone et périmètre de polygones réguliers | $a=\dfrac{2A}{P}$ | Une hauteur commune pour chaque triangle |
