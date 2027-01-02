---
titolo: "Géométrie plane et géométrie dans l’espace"
sommario: "Utiliser les angles, les triangles, le théorème de Pythagore et les figures semblables pour résoudre rapidement les questions de concours. Calculer des périmètres, des aires et des volumes, étudier les cercles et se repérer dans le plan cartésien."
---

## Angles

:::definizione{#angolo titolo="Angles et mesures d’angles"}
Un **angle** est l’une des deux régions du plan bornées par deux rayons ayant un point d’arrêt commun. Le paramètre est le **sommet**, et les rayons sont les **côtés**. Les angles sont mesurés en degrés. Un tour complet balaye tout le plan autour du sommet et mesure $360^\circ$. Cela donne les mesures des angles les plus communs :

- Un angle **plat** a des côtés qui forment une ligne droite. C’est un demi-tour complet et mesure $180^\circ$.
- Un angle **droite** est un demi angle plat et mesure $90^\circ$.
- Un angle est **aigu** s’il mesure plus de zéro degrés mais moins de $90^\circ$ et **obtus** s’il mesure plus de $90^\circ$ mais moins de $180^\circ$.

La mesure des angles en degrés nous permet de travailler avec eux comme nombres. Par exemple, en $20$ minutes, la main minute d’une horloge tourne à travers $\dfrac{20}{60} \cdot 360^\circ = 120^\circ$ parce qu’elle effectue un tour complet en $60$ minutes.
:::

:::definizione{#angoli-complementari-supplementari titolo="Angles complémentaires et supplémentaires"}
Deux angles sont **complémentaires** si leurs mesures s’additionnent à $90^\circ$ et **supplémentaires** si leurs mesures s’additionnent à $180^\circ$. Ainsi, un angle $\alpha$ a complément $90^\circ - \alpha$ et supplément $180^\circ - \alpha$. Le complément de $35^\circ$ est $55^\circ$, et le supplément de $35^\circ$ est $145^\circ$. Ces deux définitions apparaissent dans presque toutes les questions sur les angles parce qu’elles nous permettent de trouver un angle inconnu d’un angle connu. Le supplément d’un angle aigu dépasse son complément par $90^\circ$ parce que $(180^\circ - \alpha) - (90^\circ - \alpha) = 90^\circ$.
:::

:::teorema{#angoli-opposti-al-vertice titolo="Angles opposés par le sommet"}
Deux lignes qui se croisent en un point forment quatre angles. Deux angles dont les côtés sont des rayons opposés en paires sont appelés **angles opposés par le sommet** et ont des mesures égales. Chacun est supplémentaire au même angle adjacent $\beta$, de sorte que les deux mesures $180^\circ - \beta$. Si l’un des quatre angles mesure $50^\circ$, les autres mesurent $130^\circ$, $50^\circ$ et $130^\circ$.

::grafico{assi=0 uguale=1 linee="-2.82,-1.03 2.82,1.03;1.72,-2.46 -1.72,2.46;0.52,0.19 0.49,0.26 0.44,0.32 0.39,0.38 0.34,0.44 0.27,0.48 0.2,0.51 0.13,0.53 0.05,0.55 -0.03,0.55 -0.1,0.54 -0.18,0.52 -0.25,0.49 -0.32,0.45;-0.52,-0.19 -0.49,-0.26 -0.44,-0.32 -0.39,-0.38 -0.34,-0.44 -0.27,-0.48 -0.2,-0.51 -0.13,-0.53 -0.05,-0.55 0.03,-0.55 0.1,-0.54 0.18,-0.52 0.25,-0.49 0.32,-0.45;-0.4,0.57 -0.48,0.51 -0.55,0.43 -0.61,0.35 -0.65,0.26 -0.68,0.16 -0.7,0.06 -0.7,-0.04 -0.69,-0.14 -0.66,-0.24;0.4,-0.57 0.48,-0.51 0.55,-0.43 0.61,-0.35 0.65,-0.26 0.68,-0.16 0.7,-0.06 0.7,0.04 0.69,0.14 0.66,0.24" etichette="0.2,0.85,α;-0.4,-1.05,α;-1.05,0.2,β;0.85,-0.4,β" xmin=-3.2 xmax=3.2 ymin=-2.6 ymax=2.6 titolo="Deux lignes de jonction forment deux paires d’angles opposés par le sommet. Chaque angle marqué $\alpha$ est supplémentaire à chacun des deux angles adjacents marqués $\beta$"}

:::

::::teorema{#rette-parallele-trasversale titolo="Droites parallèles coupées par une sécante"}
Deux lignes parallèles $r$ et $s$ croisées par une troisième ligne $t$, appelée **sécante**, forment huit angles. Ces angles ont les relations suivantes :

- **Angles alternes-internes**, qui se trouvent entre les lignes parallèles et les côtés opposés de la transversale, ont des mesures égales.
- **Angles correspondants**, qui occupent la même position par rapport à $r$ et par rapport à $s$, ont des mesures égales.
- **Angles intérieurs du même côté**, qui se trouve entre les lignes parallèles et du même côté de la transversale, sont supplémentaires.

Les huit angles ont donc au maximum deux mesures distinctes, $\alpha$ et $180^\circ - \alpha$. Si l’angle de la forme transversale avec $r$ est $60^\circ$, chaque angle de la figure mesure $60^\circ$ ou $120^\circ$.

::grafico{assi=0 uguale=1 linee="-3,0 4,0;-3,2 4,2;-0.75,-1.3 1.91,3.3;0.45,0 0.44,0.07 0.43,0.13 0.41,0.2 0.37,0.25 0.33,0.31 0.28,0.35 0.23,0.39;0.7,2 0.71,1.93 0.72,1.87 0.75,1.8 0.78,1.75 0.82,1.69 0.87,1.65 0.93,1.61;1.6,2 1.6,2.07 1.58,2.13 1.56,2.2 1.53,2.25 1.48,2.31 1.44,2.35 1.38,2.39;0.3,0.52 0.22,0.56 0.15,0.58 0.06,0.6 -0.02,0.6 -0.1,0.59 -0.19,0.57 -0.26,0.54 -0.34,0.5 -0.4,0.45 -0.46,0.39 -0.51,0.32 -0.55,0.24 -0.58,0.17 -0.59,0.08 -0.6,0" etichette="0.6,0.12,α;0.15,1.65,α;1.7,2.15,α;-0.75,0.5,β;4.1,-0.1,r;4.1,1.9,s;2.01,3.2,t" xmin=-3.2 xmax=4.6 ymin=-1.5 ymax=3.5 titolo="Deux lignes parallèles $r$ et $s$ sont coupées par le $t$ transversal. Les trois angles marqués $\alpha$ sont égaux car ils sont des angles intérieurs alternés ou correspondants. Les angles $\alpha$ et $\beta$ sont supplémentaires"}

:::dimostrazione
La conversion de $r$ sur $s$ le long de la transversale préserve les angles, de sorte que les angles correspondants sont égaux. Un angle intérieur alternatif est vertical à un angle correspondant, donc il a aussi la même mesure. L’un des angles intérieurs du même côté est supplémentaire à un angle adjacent qui est alternatif à l’autre. Les deux angles intérieurs du même côté s’additionnent donc jusqu’à $180^\circ$.
:::
::::

## Triangles et polygones

::::teorema{#somma-angoli-triangolo titolo="Somme des angles intérieurs d’un triangle"}
Les angles intérieurs de chaque triangle s’additionnent à $180^\circ$. Sous deux angles, trouvez le troisième par soustraction. Dans un triangle avec des angles de $48^\circ$ et $77^\circ$, le troisième angle mesure $180^\circ - 48^\circ - 77^\circ = 55^\circ$.

:::dimostrazione
Tracer la ligne à travers le sommet $C$ parallèle à la face $AB$. Les angles qu’il forme avec les côtés $CA$ et $CB$ sont alternés à l’intérieur de $\alpha$ à $A$ et à l’angle $\beta$ à $B$, de sorte que leurs mesures sont $\alpha$ et $\beta$. Avec l’angle $\gamma$ à $C$, ils forment un angle plat. Donc $\alpha + \beta + \gamma = 180^\circ$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6.5,0 2.2,4" linee="0.7,0 0.69,0.11 0.67,0.21 0.63,0.31 0.57,0.4 0.51,0.48 0.43,0.55 0.34,0.61;5.99,0.48 5.92,0.39 5.87,0.3 5.83,0.21 5.81,0.1 5.8,0;1.5,4 1.51,3.89 1.53,3.79 1.57,3.69 1.63,3.6 1.69,3.52 1.77,3.45 1.86,3.39;2.71,3.52 2.78,3.61 2.83,3.7 2.87,3.79 2.89,3.9 2.9,4;1.98,3.61 2.04,3.58 2.11,3.56 2.17,3.55 2.24,3.55 2.3,3.56 2.37,3.58 2.43,3.61 2.48,3.65 2.53,3.69" segmenti="-1.2,4,6.5,4" etichette="0.85,0.2,α;5.55,0.2,β;1.05,3.55,α;3.05,3.55,β;2.05,3.2,γ;-0.4,-0.4,A;6.6,-0.4,B;2.1,4.25,C" xmin=-1.5 xmax=7.2 ymin=-0.8 ymax=4.7 titolo="La ligne en tirets passe par $C$ et est parallèle à $AB$. Les angles qu’il forme avec les côtés $CA$ et $CB$ sont alternés à $\alpha$ et $\beta$, donc à $C$ nous avons $\alpha + \gamma + \beta = 180^\circ$"}

::::

:::definizione{#classificazione-triangoli titolo="Classification des triangles"}
Classée par ses côtés, un triangle est **équilatéral** si les trois côtés ont des longueurs égales, **isocèle** si au moins deux font, et **scalène** si les trois longueurs sont différentes. Classé par ses angles, il est **aigu** s’il a trois angles aigus, **droite** s’il a un angle droit, et **obtus** s’il a un angle obtus. Dans un triangle droit, les deux côtés qui forment l’angle droit sont le **cathètes**, et le côté opposé est l’**hypoténuse**.

Les deux classifications donnent des informations sur les angles. Dans un triangle isocèle, les angles de base sont égaux, de sorte que si l’angle sommet mesure $40^\circ$, chaque angle de base mesure $\dfrac{180^\circ - 40^\circ}{2} = 70^\circ$. Dans un triangle équilatéral, les trois angles sont égaux et mesurent donc $60^\circ$ chacun. Dans un triangle droit, les deux angles aigus sont complémentaires.
:::

:::teorema{#somma-angoli-poligono titolo="Somme des angles intérieurs d’un polygone"}
Dans un polygone convexe avec des côtés $n$, les angles intérieurs s’additionnent à
$$
(n - 2) \cdot 180^\circ .
$$
Les diagonales tirées d’un sommet divisent le polygone en triangles $n - 2$. Ensemble, les angles de ces triangles composent les angles du polygone. Les angles intérieurs d’un hexagone s’additionnent donc jusqu’à $4 \cdot 180^\circ = 720^\circ$. Dans un polygone **régulier**, tous les côtés sont égaux et tous les angles sont égaux, de sorte que chaque angle intérieur mesure $\dfrac{(n - 2) \cdot 180^\circ}{n}$. Dans un hexagone régulier, cela donne $\dfrac{720^\circ}{6} = 120^\circ$.

::grafico{assi=0 uguale=1 poligoni="0,2 -1.9,0.62 -1.18,-1.62 1.18,-1.62 1.9,0.62" segmenti="0,2,-1.18,-1.62;0,2,1.18,-1.62" etichette="-1.3,0.35,1;-0.15,-0.9,2;1.05,0.35,3" xmin=-2.6 xmax=2.6 ymin=-2.1 ymax=2.4 titolo="Les deux diagonales d’un sommet divisent le pentagone en triangles $5 - 2 = 3$, de sorte que ses angles intérieurs s’additionnent à $3 \cdot 180^\circ = 540^\circ$"}

:::

:::osservazione{#angoli-esterni titolo="Angles extérieurs d’un polygone"}
À chaque sommet, l’angle extérieur est supplémentaire à l’angle intérieur. Les angles extérieurs d’un polygone convexe s’additionnent à $360^\circ$ indépendamment du nombre de côtés, puisque $n \cdot 180^\circ - (n - 2) \cdot 180^\circ = 360^\circ$. Dans un polygone régulier, chaque angle extérieur mesure donc $\dfrac{360^\circ}{n}$. Cette relation donne le nombre de côtés d’un polygone régulier lorsque son angle intérieur est connu. Si l’angle intérieur est $150^\circ$, l’angle extérieur est $30^\circ$, de sorte que le polygone a des côtés $\dfrac{360}{30} = 12$.
:::

## Théorème de Pythagore

:::teorema{#teorema-di-pitagora titolo="Théorème de Pythagore"}
Dans un triangle rectangle dont les côtés de l’angle droit mesurent $a$ et $b$ et l’hypoténuse $c$,
$$
a^2 + b^2 = c^2 .
$$
L’aire du carré construit sur l’hypoténuse est égale à la somme des aires des carrés construits sur les deux autres côtés. Le théorème nous permet de trouver un côté d’un triangle droit quand les deux autres sont connus :
$$
c = \sqrt{a^2 + b^2},
\qquad
a = \sqrt{c^2 - b^2} .
$$
Si les côtés de l’angle droit mesurent $6$ et $8$, l’hypoténuse mesure $\sqrt{36 + 64} = \sqrt{100} = 10$. Si l’hypoténuse mesure $17$ et un côté de l’angle droit $8$, l’autre côté mesure $\sqrt{289 - 64} = \sqrt{225} = 15$. L’hypoténue est toujours le côté le plus long, ce qui permet de vérifier rapidement le résultat.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,-4 0,-4;0,0 0,3 -3,3 -3,0;4,0 0,3 3,7 7,4" linee="0,0 4,0 0,3 0,0;0.35,0 0.35,0.35 0,0.35" etichette="1.6,-2.2,16;-1.75,1.3,9;3.2,3.4,25;1.8,0.25,4;0.15,1.3,3;2.15,1.75,5" xmin=-3.5 xmax=7.5 ymin=-4.5 ymax=7.5 titolo="Dans ce triangle rectangle, les côtés de l’angle droit mesurent $3$ et $4$ et l’hypoténuse $5$. Le carré construit sur l’hypoténuse a une aire de $25$, égale à la somme $9 + 16$ des aires des carrés construits sur les deux autres côtés"}

:::

:::attenzione
La longueur de l’hypoténuse ne s’obtient *pas* en additionnant les longueurs des deux autres côtés. Lorsque les côtés de l’angle droit mesurent $3$ et $4$, la somme de leurs longueurs est $7$ et l’hypoténuse mesure $\sqrt{9 + 16} = 5$. De même, $\sqrt{a^2 + b^2}$ diffère de $a + b$ chaque fois que $a$ et $b$ sont positifs. Une réponse égale à la somme des longueurs des deux côtés de l’angle droit révèle cette erreur.
:::

:::osservazione{#terne-pitagoriche titolo="Triplets pythagoriciens"}
Un **Pythagore triple** est un triple de nombre entiers $a$, $b$, $c$ satisfaisant $a^2 + b^2 = c^2$. Les examens les plus fréquents sont les suivants :
$$
(3, 4, 5),
\qquad
(5, 12, 13),
\qquad
(8, 15, 17),
\qquad
(7, 24, 25),
$$
Avec leurs multiples, parce que multiplier les trois nombres par le même facteur préserve l’égalité. Par exemple, $(6, 8, 10)$ et $(9, 12, 15)$ sont des multiples de $(3, 4, 5)$. Reconnaître un triple épargne prend une racine carrée. Pour des côtés de l’angle droit de longueurs $15$ et $20$, l’hypoténuse mesure $25$, car ces deux longueurs s’écrivent $5 \cdot 3$ et $5 \cdot 4$.
:::

:::teorema{#triangoli-rettangoli-particolari titolo="Triangles rectangles avec des angles de 45°, de 30° ou de 60°"}
Les triangles droit avec des angles aigus de $45^\circ$, ou avec des angles aigus de $30^\circ$ et $60^\circ$, ont des rapports latéraux fixes qui suivent du théorème de Pythagore.

- Une diagonale divise un carré avec une longueur du côté $l$ en deux triangles droits isocèles avec des angles aigus de $45^\circ$. L’hypoténuse, qui est la diagonale du carré, est $d = \sqrt{l^2 + l^2} = l\sqrt{2}$.
- Une hauteur divise un triangle équilatéral de longueur du côté $l$ en deux triangles droit avec des angles de $30^\circ$ et $60^\circ$. Le côté opposé à l’angle de $30^\circ$ mesure la moitié de l’hypoténuse, soit $\dfrac{l}{2}$. L’autre côté de l’angle droit, qui est la hauteur du triangle équilatéral, mesure $h = \sqrt{l^2 - \dfrac{l^2}{4}} = \dfrac{l\sqrt{3}}{2}$.

Ainsi, un carré avec la longueur du côté $5$ a la diagonale $5\sqrt{2} \approx 7.07$, et un triangle équilatéral avec la longueur du côté $8$ a la hauteur $4\sqrt{3} \approx 6.93$. Cela donne également l’aire du triangle équilatéral, $\dfrac{l \cdot h}{2} = \dfrac{l^2\sqrt{3}}{4}$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,3 0,3" linee="0,0 3,0 3,3 0,3 0,0;0,0 3,3;0.42,0.42 0.35,0.49 0.27,0.53 0.19,0.57 0.09,0.59 0,0.6;2.4,3 2.41,2.91 2.43,2.81 2.47,2.73 2.51,2.65 2.58,2.58" etichette="1.35,-0.4,l;3.15,1.4,l;1.65,1.25,d;0.12,0.75,45°;1.75,2.6,45°" xmin=-0.6 xmax=3.8 ymin=-0.7 ymax=3.4 titolo="La diagonale divise le carré de la longueur du côté $l$ en deux isocèles triangles droit avec des angles aigus de $45^\circ$. Par le théorème Pythagore, $d = l\sqrt{2}$"}

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,3.46" linee="0,0 4,0 2,3.46 0,0;2,0.3 1.7,0.3 1.7,0;0.6,0 0.59,0.09 0.57,0.18 0.54,0.26 0.5,0.34 0.44,0.41 0.37,0.47 0.3,0.52;1.65,2.86 1.73,2.82 1.82,2.79 1.91,2.77 2,2.76" segmenti="2,0,2,3.46" etichette="0.7,0.15,60°;1.65,2.55,30°;2.15,1.6,h;0.55,1.95,l;3.15,1.95,l" xmin=-0.6 xmax=4.6 ymin=-0.7 ymax=3.9 titolo="La hauteur divise le triangle équilatéral avec la longueur du côté $l$ en deux triangles droit avec les angles $30^\circ$ et $60^\circ$. Le plus petit côté de l’angle droit mesure $\dfrac{l}{2}$ et la hauteur mesure $h = \dfrac{l\sqrt{3}}{2}$"}

:::

## Quadrilatères, périmètres et aires

:::definizione{#quadrilateri titolo="Quadrilatères"}
Un **quadrilatère** est un polygone à quatre côtés. Ses angles intérieurs s’ajoutent à $360^\circ$. Les quadrilatères suivants apparaissent dans les questions d’examen :

- Un **trapèze** a une paire de côtés parallèles appelés bases.
- Un **parallélogramme** a des côtés opposés qui sont parallèles et égaux en longueur. Ses diagonales se biscendent.
- Un **rectangle** est un parallélogramme à quatre angles droits.
- Un **losange** est un parallélogramme à quatre côtés égaux. Ses diagonales sont perpendiculaires.
- Un **carré** est un rectangle avec quatre côtés égaux, donc il est aussi un losange.

Les propriétés des diagonales nous permettent de construire des triangles droits. Dans un losange de diagonales $16$ et $12$, les demi-diagonales $8$ et $6$ sont les côtés de l’angle droit d’un triangle dont l’hypoténuse est un côté du losange. La longueur du côté est donc $10$.
:::

:::teorema{#aree-poligoni titolo="Périmètres et aires de polygones"}
Le **périmètre** d’un polygone est la somme de ses longueurs latérales. Son **aire** mesure la région qu’il contient. Soit $b$ une base, $h$ la hauteur par rapport à cette base, $l$ la longueur du côté, $D$ et $d$ les longueurs diagonales, et $B$ et $b$ les bases d’un trapèze. Alors
$$
\begin{aligned}
\text{rectangle : } & A = b \cdot h, \qquad 2p = 2\,(b + h) \\[6pt]
\text{carré } & A = l^2, \qquad 2p = 4\,l \\[6pt]
\text{parallélogramme } & A = b \cdot h \\[6pt]
\text{triangle : } & A = \frac{b \cdot h}{2} \\[6pt]
\text{losange } & A = \frac{D \cdot d}{2} \\[6pt]
\text{trapèze } & A = \frac{(B + b) \cdot h}{2}
\end{aligned}
$$
Le symbole $2p$ indique le périmètre et $p$ le semi-périmètre. Toutes les formules suivent de la formule pour un rectangle. Un triangle a la moitié de la surface d’un parallélogramme avec la même base et la même hauteur, et un losange a la moitié de la surface du rectangle dont les côtés ont les longueurs de ses diagonales. Un trapèze avec bases $10$ et $6$ et hauteur $4$ a la surface $\dfrac{16 \cdot 4}{2} = 32$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 4.5,2.5 1,2.5;8.1,1.25 9.5,3.25 10.9,1.25 9.5,-0.75" segmenti="1,2.5,1,0;8.1,1.25,10.9,1.25;9.5,3.25,9.5,-0.75" linee="1.25,0 1.25,0.25 1,0.25" etichette="2.8,-0.45,B;2.6,2.7,b;1.15,1.1,h;10.2,1.45,d;9.65,2.2,D" xmin=-0.5 xmax=11.5 ymin=-1.1 ymax=3.6 titolo="Sur la gauche, un trapèze avec les bases $B$ et $b$ et la hauteur $h$ a la surface $\dfrac{(B + b) \cdot h}{2}$. Sur la droite, un losange avec diagonales $D$ et $d$ a une surface $\dfrac{D \cdot d}{2}$"}

:::

:::osservazione{#unita-di-superficie titolo="Unités d’aire"}
La aire est mesurée en unités carrées. Le passage à la prochaine plus petite unité métrique de longueur multiplie la mesure numérique de la surface par $100$. Comme $1\ \text{m} = 100\ \text{cm}$, nous avons
$$
1\ \text{m}^2 = 100\ \text{cm} \cdot 100\ \text{cm} = 10\,000\ \text{cm}^2 .
$$
De même, $1\ \text{km}^2 = 1\,000\,000\ \text{m}^2$ et $1\ \text{m}^3 = 1\,000\,000\ \text{cm}^3$. Une zone de $3.5\ \text{m}^2$ est donc $35\,000\ \text{cm}^2$. Voir le sujet sur les unités de mesure pour d’autres conversions.
:::

:::attenzione
Le périmètre et l’aire ne varient *pas* ensemble. Un rectangle $9 \times 1$ et un carré $5 \times 5$ ont le même périmètre, $20$, mais leurs zones sont $9$ et $25$. Deux figures avec le même périmètre peuvent donc avoir des zones très différentes, et vice versa.
:::

## Cercles et disques

:::teorema{#circonferenza-e-cerchio titolo="Périmètre du cercle et aire du disque"}
Le **cercle** avec centre $O$ et rayon $r$ est l’ensemble des points dans le plan à la distance $r$ de $O$. Le **disque** est la région que ce cercle entoure. Le diamètre est $d = 2r$. Soit $\pi \approx 3.14$ indique le rapport de circonférence au diamètre, qui est le même pour chaque cercle. Alors
$$
C = 2\pi r = \pi d,
\qquad
A = \pi r^2 .
$$
Avec $\pi \approx 3.14$, un cercle de rayon $5$ cm a une circonférence $10\pi \approx 31.4$ cm et une surface $25\pi \approx 78.5\ \text{cm}^2$. Compte tenu de la circonférence, diviser par $2\pi$ pour trouver le rayon et ensuite calculer l’aire. Avec $C = 12\pi$, cela donne $r = 6$ et $A = 36\pi$. La formule de zone nécessite le rayon, donc de moitié un diamètre donné avant du mettre en passage au carré.
:::

:::teorema{#arco-e-settore titolo="Arcs et secteurs circulaires"}
Un **angle au centre** $\alpha$, dont le sommet est au centre, détermine un **arc** sur le cercle et un **secteur** du disque. L’arc et le secteur constituent chacun la fraction $\dfrac{\alpha}{360^\circ}$ de la circonférence et de la surface entière, respectivement :
$$
\ell = \frac{\alpha}{360^\circ} \cdot 2\pi r,
\qquad
A_{\text{secteur}} = \frac{\alpha}{360^\circ} \cdot \pi r^2 .
$$
Les deux formules expriment des proportions. La longueur de l’arc est jusqu’à la circonférence, tandis que $\alpha$ est jusqu’à $360^\circ$. Avec $r = 6$ et $\alpha = 60^\circ$, la fraction est $\dfrac{1}{6}$, donc la longueur d’arc est $2\pi$ et le secteur a la surface $6\pi$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6" linee="3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 -3,0 -2.99,-0.26 -2.95,-0.52 -2.9,-0.78 -2.82,-1.03 -2.72,-1.27 -2.6,-1.5 -2.46,-1.72 -2.3,-1.93 -2.12,-2.12 -1.93,-2.3 -1.72,-2.46 -1.5,-2.6 -1.27,-2.72 -1.03,-2.82 -0.78,-2.9 -0.52,-2.95 -0.26,-2.99 0,-3 0.26,-2.99 0.52,-2.95 0.78,-2.9 1.03,-2.82 1.27,-2.72 1.5,-2.6 1.72,-2.46 1.93,-2.3 2.12,-2.12 2.3,-1.93 2.46,-1.72 2.6,-1.5 2.72,-1.27 2.82,-1.03 2.9,-0.78 2.95,-0.52 2.99,-0.26 3,0;0,0 3,0;0,0 1.5,2.6;0.6,0 0.59,0.09 0.57,0.18 0.54,0.26 0.5,0.34 0.44,0.41 0.37,0.47 0.3,0.52" punti="0,0,pieno,O" etichette="1.3,-0.35,r;0.65,0.25,α;2.85,2.0,arc" xmin=-3.4 xmax=3.6 ymin=-3.4 ymax=3.4 titolo="L’angle central $\alpha$ détermine un arc et un secteur. Lorsque $\alpha = 60^\circ$, leur longueur et leur surface sont $\dfrac{60}{360} = \dfrac{1}{6}$ de la circonférence complète et la surface du disque, respectivement"}

:::

## Similitude

:::definizione{#similitudine titolo="Figures semblables et rapports de similitude"}
Deux chiffres sont **semblables** si l’un est un élargissement ou une réduction de l’autre. Les angles correspondants sont égaux et les côtés correspondants sont proportionnels. Le rapport constant $k$ des longueurs latérales correspondantes est appelé **rapport de similitude**. Les périmètres, les hauteurs et toutes les autres longueurs correspondantes ont également un rapport $k$. Deux triangles avec deux paires égales d’angles correspondants sont similaires. Leurs troisièmes angles sont également égaux car les angles de chaque triangle s’additionnent à $180^\circ$. Si un triangle a des côtés $3$, $4$ et $5$, et que le côté le plus court d’un triangle similaire est $6$, alors $k = 2$ et ses autres côtés sont $8$ et $10$. Une échelle cartographique est un facteur d’échelle, comme on l’a vu dans le sujet sur les proportions.
:::

:::teorema{#rapporto-aree-volumi titolo="Rapports des aires et des volumes de figures semblables"}
Si deux chiffres sont similaires avec le facteur d’échelle $k$, le rapport de leurs surfaces est $k^2$ et, pour les solides, le rapport de leurs volumes est $k^3$. Une zone est un produit de deux longueurs, chacune multipliée par $k$, tandis qu’un volume est un produit de trois longueurs. Le doublement du côté d’un carré multiplie sa surface par $4$. Le doublement du bord d’un cube multiplie son volume par $8$. L’augmentation de chaque dimension par $10\%$ multiplie l’aire par $1.1^2 = 1.21$, une augmentation de $21\%$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 0,2;5,0 11,0 5,4" linee="0.3,0 0.3,0.3 0,0.3;5.3,0 5.3,0.3 5,0.3" etichette="1.4,-0.45,3;-0.4,0.9,2;7.9,-0.45,6;4.6,1.9,4" xmin=-0.8 xmax=11.6 ymin=-0.9 ymax=4.4 titolo="Deux triangles similaires avec facteur d’échelle $k = 2$. Leurs côtés doublent, et leurs surfaces augmentent de $3$ à $12$, un facteur de $k^2 = 4$"}

:::

:::osservazione{#cambio-di-una-dimensione titolo="Modifier une seule dimension"}
Le fait de ne modifier qu’une seule dimension ne préserve généralement pas la similitude. La façon dont l’aire ou le volume change dépend de la façon dont cette dimension entre dans la formule. Si la surface ou le volume est proportionnel à une puissance de la dimension, augmenter son facteur d’échelle à cette même puissance. Dans un rectangle, doubler la base tout en maintenant la hauteur fixe double l’aire. Le rayon est carrément exprimé dans les formules de volume pour un cylindre et un cône, ce qui double le rayon tout en maintenant la hauteur fixée multiplie le volume par $4$. Doubler la hauteur tout en maintenant le rayon fixe double le volume.
:::

## Aires et volumes des solides

:::teorema{#prismi titolo="Cubes, pavés droits et autres prismes"}
Un **prisme droit** a deux bases polygonales parallèles et rectangulaires latérales. Sa surface latérale est le périmètre de la base multiplié par la hauteur. L’ajout des zones des deux bases donne sa surface totale. Son volume est la surface de base multipliée par la hauteur :
$$
S_{\text{est}} = 2p \cdot h,
\qquad
S_{\text{tot}} = S_{\text{est}} + 2\,A_{\text{base}},
\qquad
V = A_{\text{base}} \cdot h .
$$
Un **pavé droit** aux dimensions $a$, $b$ et $c$ est un prisme à base rectangulaire, son volume est donc $V = a \cdot b \cdot c$ et sa surface totale est $2\,(ab + bc + ac)$. Un **cube** avec la longueur de bord $l$ a six faces carrées, donc $S_{\text{tot}} = 6\,l^2$ et $V = l^3$. Un prisme rectangulaire avec des dimensions $5 \times 4 \times 3$ a un volume $60$ et une surface totale $2\,(20 + 12 + 15) = 94$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Diagonales des pavés droits et des cubes"}
La diagonale de l’espace d’un prisme rectangulaire avec les dimensions $a$, $b$ et $c$ a la longueur
$$
d = \sqrt{a^2 + b^2 + c^2} .
$$
La formule suit en appliquant le théorème Pythagore deux fois. La diagonale de la base est $e = \sqrt{a^2 + b^2}$. La diagonale de l’espace est l’hypoténuse d’un triangle rectangle dont les autres côtés mesurent $e$ et $c$. On en déduit $d = \sqrt{e^2 + c^2} = \sqrt{a^2 + b^2 + c^2}$. Pour un cube avec la longueur de bord $l$, cela donne $d = l\sqrt{3}$. Un prisme rectangulaire avec des dimensions $12 \times 4 \times 3$ a une diagonale d’espace $\sqrt{144 + 16 + 9} = \sqrt{169} = 13$.

::grafico{assi=0 uguale=1 poligoni="0,0 5.2,0.9 5.2,2.9" linee="0,0 4,0 4,2 0,2 0,0;0,2 1.2,2.9 5.2,2.9 4,2;4,0 5.2,0.9 5.2,2.9;0,0 5.2,2.9" segmenti="0,0,1.2,0.9;1.2,0.9,5.2,0.9;1.2,0.9,1.2,2.9;0,0,5.2,0.9" etichette="1.9,-0.4,a;4.75,0.25,b;5.35,1.8,c;2.3,1.55,d;2.9,0.2,e" xmin=-0.5 xmax=6 ymin=-0.7 ymax=3.3 titolo="Dans le prisme rectangulaire avec les dimensions $a$, $b$ et $c$, la diagonale $e$ de la base a la longueur $\sqrt{a^2 + b^2}$. Le triangle ombragé est un triangle droit, donc la diagonale de l’espace est $d = \sqrt{e^2 + c^2} = \sqrt{a^2 + b^2 + c^2}$"}

:::

:::teorema{#piramide titolo="Pyramides"}
Un **pyramide** a une base polygonale et des faces latérales triangulaires qui partagent un sommet commun $V$. Son volume est un tiers du volume d’un prisme avec la même base et la même hauteur :
$$
V = \frac{A_{\text{base}} \cdot h}{3} .
$$
Dans une pyramide régulière, la surface latérale est $\dfrac{2p \cdot a}{2}$, où $a$ est le **apothème**, la hauteur d’une face latérale. Dans une pyramide carrée régulière, la hauteur de l’inclinaison peut être trouvée à partir de la hauteur de la pyramide et la moitié de la longueur du côté de la base en utilisant le théorème Pythagore. Avec la longueur de base $6$ et la hauteur $4$, nous obtenons $a = \sqrt{16 + 9} = 5$, surface latérale $\dfrac{24 \cdot 5}{2} = 60$ et volume $\dfrac{36 \cdot 4}{3} = 48$.

::grafico{assi=0 uguale=1 poligoni="2.6,3.65 2.6,0.45 2,0" linee="0,0 4,0 5.2,0.9;2.6,3.65 0,0;2.6,3.65 4,0;2.6,3.65 5.2,0.9;2.6,3.65 2,0" segmenti="0,0,1.2,0.9;1.2,0.9,5.2,0.9;1.2,0.9,2.6,3.65;2.6,0.45,2.6,3.65;2.6,0.45,2,0" etichette="2.7,1.9,h;1.55,1.5,a;2.2,-0.4,l;2.7,3.8,V" xmin=-0.5 xmax=5.6 ymin=-0.7 ymax=4.3 titolo="Une pyramide carrée régulière a une longueur de base côté $l$. Sa hauteur $h$, la distance $\dfrac{l}{2}$ du centre de la base à un côté, et la hauteur inclinée $a$ forment un triangle droit, donc $a = \sqrt{h^2 + \left(\dfrac{l}{2}\right)^2}$"}

:::

:::teorema{#solidi-rotondi titolo="Cylindres, cônes et sphères"}
Les formules suivantes s’appliquent à un cylindre et à un cône avec rayon de base $r$ et hauteur $h$, et à une sphère de rayon $r$ :
$$
\begin{aligned}
\text{cylindre } & S_{\text{est}} = 2\pi r h, \qquad V = \pi r^2 h \\[6pt]
\text{cône } & S_{\text{est}} = \pi r a, \qquad V = \frac{\pi r^2 h}{3} \\[6pt]
\text{sphère } & S = 4\pi r^2, \qquad V = \frac{4}{3}\pi r^3
\end{aligned}
$$
Pour le cône, $a = \sqrt{r^2 + h^2}$ est la génératrice. Elle forme l’hypoténuse d’un triangle rectangle dont les autres côtés mesurent $r$ et $h$. Comme pour un prisme, le volume d’un cylindre est la surface de sa base circulaire par sa hauteur. Un cône se rapporte à un cylindre comme une pyramide fait à un prisme. Un cône avec $r = 3$ et $h = 4$ a une hauteur d’inclinaison $5$, une surface latérale $15\pi$ et un volume $12\pi$. Une sphère avec rayon $3$ a une surface $36\pi$ et un volume $36\pi$.

::grafico{assi=0 uguale=1 linee="2,4 1.97,4.09 1.88,4.17 1.73,4.25 1.53,4.32 1.29,4.38 1,4.43 0.68,4.47 0.35,4.49 0,4.5 -0.35,4.49 -0.68,4.47 -1,4.43 -1.29,4.38 -1.53,4.32 -1.73,4.25 -1.88,4.17 -1.97,4.09 -2,4 -1.97,3.91 -1.88,3.83 -1.73,3.75 -1.53,3.68 -1.29,3.62 -1,3.57 -0.68,3.53 -0.35,3.51 0,3.5 0.35,3.51 0.68,3.53 1,3.57 1.29,3.62 1.53,3.68 1.73,3.75 1.88,3.83 1.97,3.91 2,4;-2,0 -1.97,-0.09 -1.88,-0.17 -1.73,-0.25 -1.53,-0.32 -1.29,-0.38 -1,-0.43 -0.68,-0.47 -0.35,-0.49 0,-0.5 0.35,-0.49 0.68,-0.47 1,-0.43 1.29,-0.38 1.53,-0.32 1.73,-0.25 1.88,-0.17 1.97,-0.09 2,0;-2,0 -2,4;2,0 2,4;4,0 4.03,-0.09 4.12,-0.17 4.27,-0.25 4.47,-0.32 4.71,-0.38 5,-0.43 5.32,-0.47 5.65,-0.49 6,-0.5 6.35,-0.49 6.68,-0.47 7,-0.43 7.29,-0.38 7.53,-0.32 7.73,-0.25 7.88,-0.17 7.97,-0.09 8,0;4,0 6,4 8,0" segmenti="2,0,1.97,0.09;1.88,0.17,1.73,0.25;1.53,0.32,1.29,0.38;1,0.43,0.68,0.47;0.35,0.49,0,0.5;-0.35,0.49,-0.68,0.47;-1,0.43,-1.29,0.38;-1.53,0.32,-1.73,0.25;-1.88,0.17,-1.97,0.09;8,0,7.97,0.09;7.88,0.17,7.73,0.25;7.53,0.32,7.29,0.38;7,0.43,6.68,0.47;6.35,0.49,6,0.5;5.65,0.49,5.32,0.47;5,0.43,4.71,0.38;4.47,0.32,4.27,0.25;4.12,0.17,4.03,0.09;0,0,0,4;0,0,2,0;6,0,6,4;6,0,8,0" punti="0,0,pieno;6,0,pieno" etichette="0.8,0.15,r;-0.45,2,h;6.8,0.15,r;5.6,2,h;7.25,2.2,a" xmin=-2.6 xmax=8.6 ymin=-0.9 ymax=4.9 titolo="Un cylindre et un cône avec rayon de base $r$ et hauteur $h$. Dans le cône, la génératrice $a$ est l’hypoténuse d’un triangle rectangle dont les autres côtés mesurent $r$ et $h$"}

:::

:::osservazione{#volumi-e-litri titolo="Volume et capacité"}
Pour les citernes et les conteneurs, convertissez le volume en litres en utilisant $1\ \text{dm}^3 = 1$ litres, donc $1\ \text{m}^3 = 1000$ litres. Un réservoir rectangulaire avec des dimensions $3\ \text{m} \times 1.5\ \text{m} \times 0.8\ \text{m}$ a un volume $3.6\ \text{m}^3$ et détient donc des $3600$ litres. Voir le sujet sur les unités de mesure pour d’autres conversions entre volume et capacité.
:::

## Le plan cartésien

:::teorema{#distanza-e-punto-medio titolo="Distance entre deux points et milieu d’un segment"}
Dans le plan cartésien, une paire de nombres $(x, y)$, les coordonnées horizontales et verticales, spécifie chaque point. La distance entre $A(x_1, y_1)$ et $B(x_2, y_2)$ et le point médian $M$ du segment $AB$ est donnée par
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},
\qquad
M = \left( \frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2} \right) .
$$
La formule de distance est le théorème pythagore appliqué à un triangle droit dont les côtés de l’angle droit sont parallèles aux axes et ont des longueurs $|x_2 - x_1|$ et $|y_2 - y_1|$. Les coordonnées médianes sont les moyennes des coordonnées de fin de mesure correspondantes. Pour $A(1, 1)$ et $B(5, 4)$, nous obtenons $\overline{AB} = \sqrt{16 + 9} = 5$ et $M = (3;\ 2.5)$. Le point-virgule sépare les coordonnées car la deuxième coordonnée est écrite avec une virgule décimale dans la notation italienne.

::grafico{xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 linee="1,1 5,4" punti="1,1,pieno,A;5,4,pieno,B" segmenti="1,1,5,1;5,1,5,4" etichette="2.9,0.55,4;5.15,2.4,3;2.6,2.55,5" titolo="La distance entre $A(1, 1)$ et $B(5, 4)$ est l’hypoténuse d’un triangle droit avec les côtés de l’angle droit $5 - 1 = 4$ et $4 - 1 = 3$, donc $\overline{AB} = 5$"}

:::

:::definizione{#retta titolo="La droite y = mx + q"}
Chaque ligne non verticale a une équation de la forme $y = mx + q$. Le nombre $q$ est l’**ordonnée à l’origine**, la coordonnée verticale du point où la ligne traverse l’axe $y$, car le choix $x = 0$ donne $y = q$. Le nombre $m$ est la **pente**, le changement de $y$ lorsque $x$ augmente de $1$. Si la ligne passe par $(x_1, y_1)$ et $(x_2, y_2)$, alors
$$
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
La ligne augmente si $m > 0$, tombe si $m < 0$, et est horizontale si $m = 0$. La ligne $y = 2x - 1$ traverse l’axe $y$ à $(0, -1)$ et l’axe $x$ où $2x - 1 = 0$, c’est-à-dire à $\left( \dfrac{1}{2}, 0 \right)$. Dans les questions d’examen, une ligne peut décrire une quantité qui augmente à un taux constant à partir d’un montant de départ fixe, comme le coût d’un service avec un tarif fixe $q$ et un taux de $m$ par unité.

::grafico{f="2*x-1" xmin=-2 xmax=4 ymin=-2 ymax=6 uguale=1 legenda="y = 2x - 1" punti="0,-1,pieno,q;0.5,0,pieno" segmenti="1,1,2,1;2,1,2,3" etichette="1.4,0.6,1;2.15,1.9,2" titolo="La ligne $y = 2x - 1$ traverse l’axe $y$ à la coordonnée verticale $q = -1$. Déplacer l’unité $1$ à droite produit une montée de $2$, donc la pente est $m = 2$"}

:::

## Méthodes rapides pour les questions de concours

:::osservazione{#metodi-rapidi titolo="Vérifications et raccourcis en géométrie"}
Quelques observations peuvent aider à résoudre de nombreuses questions de géométrie en quelques secondes.

- **Reconnaître les triples pythagoréens** et triangles avec angles de $30^\circ$, $45^\circ$ et $60^\circ$. Avec l’hypoténuse $26$ et un côté $10$, l’autre côté est $24$ parce que $(10, 24, 26)$ est deux fois $(5, 12, 13)$.
- **Vérifier les dimensions**. Le périmètre est une longueur, la surface est un produit de deux longueurs, et le volume est un produit de trois. Une réponse en $\text{cm}^2$ peut être exclue immédiatement pour un volume.
- **Utiliser les facteurs d’échelle** $k$, $k^2$ et $k^3$ pour éviter de recalculer. Si le rayon d’une sphère triple, son volume est multiplié par $27$.
- **Montant estimatif** le résultat en utilisant $\pi \approx 3$. Un cercle de rayon $10$ a une aire juste au-dessus de $300$, donc parmi $31.4$, $314$ et $3140$, la réponse est $314$.
- **Vérifier l’ordre de grandeur**. L’hypoténuse est le côté le plus long, mais est plus court que la somme des côtés de l’angle droit. De même, la diagonale spatiale d’un prisme rectangulaire est plus courte que la somme de ses trois dimensions.

Les mauvais choix proviennent généralement de l’utilisation du diamètre au lieu du rayon, de la division d’omission par $2$ ou $3$ dans l’aire d’un triangle ou du volume d’un cône ou d’une pyramide, ou d’un facteur de $10$ ou $100$ lors de la conversion d’unités de surface.
:::
