---
titolo: "Vecteurs"
sommario: "Décomposer, additionner et soustraire des vecteurs. Déterminer leur norme et calculer une force équilibrante en s’appuyant sur des constructions géométriques et en vérifiant les signes."
---

Deux déplacements de $4$ mètres, l’un vers l’est et l’autre vers l’ouest, ont la même longueur mais aboutissent à des points différents. Ce chapitre décrit ces grandeurs à l’aide d’une flèche ou d’un couple de nombres, puis utilise ces nombres pour calculer des sommes, des différences et des longueurs.

## Norme, direction et sens

:::definizione{#definizione titolo="Représentation d’une grandeur orientée"}
Une **grandeur** est une propriété mesurable, comme une longueur ou une durée. Le résultat de la mesure est un nombre suivi d’une unité de mesure. Dans $4\,\mathrm m$, le nombre est $4$ et l’unité est le mètre, dont le symbole est $\mathrm m$. Le **déplacement** d’un objet correspond à sa variation de position entre le point de départ et le point d’arrivée.

Un **vecteur** est une grandeur caractérisée par trois éléments, sa norme, sa direction et son sens. On le représente par une flèche. Le point de départ de la flèche s’appelle l’*origine* et la pointe marque l’*extrémité*. On note un vecteur à l’aide d’une lettre surmontée d’une flèche, par exemple $\vec u$, qui se lit « vecteur u ».

- La **norme** est la longueur de la flèche. C’est un nombre positif ou nul suivi d’une unité de mesure.
- La **direction** est celle de la droite qui porte la flèche. Elle peut, par exemple, être horizontale ou verticale.
- Le **sens** est l’une des deux façons de parcourir cette droite, par exemple vers la droite ou vers la gauche.

Un déplacement de $4\,\mathrm m$ est et de $4\,\mathrm m$ ouest ont la même norme, à savoir $4\,\mathrm m$, et la même direction, parce que les deux se trouvent sur la droite est-ouest. Ils ont des sens opposés.

Une quantité **scalaire** est une quantité décrite complètement par un nombre et son unité. La distance parcourue est un scalaire. Pour les deux déplacements ci-dessus, il est $4\,\mathrm m$ dans les deux cas, et cette valeur ne contient aucune information sur le sens.
:::

:::osservazione{#traslazione titolo="Déplacement d’une flèche parallèle à elle-même"}
Un déplacement dépend uniquement de la différence entre la position finale et la position de départ. Sur le papier, l’échelle du dessin compte aussi, c’est-à-dire combien de mètres chaque carré représente.

Deux droites sont *parallèle* quand elles ont la même direction. Deux flèches parallèles ont la *même sens* si elles pointent de la même manière et *sens opposés* si elles pointent des manières opposées. Deux flèches parallèles de longueur égale avec le même sens représentent le même vecteur, même lorsqu’elles sont dessinées à différents endroits sur la page. Dans la figure, les deux flèches nommées $u$ commencent à $(0;0)$ et à $(3;2)$, sont horizontales, pointent à droite et sont longues $4\,\mathrm m$, donc elles sont le même vecteur. La troisième flèche a la même longueur et pointe à gauche, donc c’est le vecteur $-\vec u$ opposé. Grâce à cette propriété, dans une construction géométrique, une flèche est redessinée au point où elle est nécessaire.

Une **force** est une poussée ou une traction exercée sur un objet. Son unité de mesure est le newton, dont le symbole est $\mathrm N$. Le *point d’application* d’une force est le point de l’objet où la force agit. Dans les problèmes où le point d’application est important, il s’agit d’un élément supplémentaire de données, gardé à côté de la flèche.

Le **vecteur nul** a une norme zéro. Écrit avec des composantes cartésiens, qui sont les deux numéros signés utilisés pour décrire une flèche, il a les deux composantes égaux à zéro. Sa flèche se réduit à un point, de sorte que le vecteur nul n’a ni direction ni sens.
:::

::grafico{uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=5 vettori="0,0,4,0,u;3,2,7,2,u;4,4,0,4,−u" punti="0,0,pieno;3,2,pieno;4,4,pieno" nomi="x (m),y (m)" titolo="Deux flèches égales à différents emplacements et une flèche pointant vers l’autre sens"}

:::esempio{titolo="Un trajet fermé et un déplacement nul"}
Sur une carte, une personne marche $6\,\mathrm m$ à l’est de $A$ à $B$. Ils marchent ensuite au nord de l’$8\,\mathrm m$ pour atteindre l’$C$. La distance parcourue jusqu’à $C$ est $6+8=14\,\mathrm m$.

Le déplacement de $A$ à $C$ est la flèche qui relie directement les deux points. Les directions est et nord forment un angle droit, c’est-à-dire un angle de $90^\circ$, de sorte que $A$, $B$ et $C$ sont les sommets d’un triangle droit. Les deux côtés qui forment l’angle droit sont appelés *cathètes* et mesurent $6\,\mathrm m$ et $8\,\mathrm m$. Le côté opposé à l’angle droit est appelé *hypoténuse* et le segment $AC$. Par théorème de Pythagore, le carré de l’hypoténuse est la somme des carrés des jambes :
$$
\begin{aligned}
AC^2&=6^2+8^2=36+64=100\,\mathrm{m^2},\\[6pt]
AC&=\sqrt{100}\,\mathrm m=10\,\mathrm m.
\end{aligned}
$$
La racine carrée de $100$ est le nombre positif dont le carré est $100$, à savoir $10$. Le vecteur de $A$ à $C$ a donc une norme $10\,\mathrm m$, alors que la distance parcourue est $14\,\mathrm m$.

La personne retourne ensuite directement de $C$ à $A$ le long de la diagonale, qui est longue de $10\,\mathrm m$. Au total, ils ont marché $14+10=24\,\mathrm m$. Le point final coïncide avec le point de départ, de sorte que le déplacement global est le vecteur nul et a une norme zéro.

Dans la figure, l’axe horizontal pointe vers l’est et l’axe vertical pointe vers le nord. Le segment $AB$ représente $6\,\mathrm m$, donc sa longueur sur papier fixe l’échelle : si $AB$ couvre des carrés $6$, chaque carré vaut $1\,\mathrm m$. La grandeur d’une flèche n’est mesurée avec une règle que si une unité a la même longueur sur le papier le long des deux axes. Si les deux échelles sont différentes, par exemple un carré vaut $1\,\mathrm m$ horizontalement et $2\,\mathrm m$ verticalement, les coordonnées des points sont toujours correctes. Dans ce cas, la longueur de la flèche tirée n’est pas convertie en mètres en la multipliant par un seul chiffre.
:::

::grafico{uguale=1 xmin=-1.4 xmax=8.2 ymin=-1.2 ymax=9.4 nomi="est (m),nord (m)" vettori="0,0,6,0,AB;6,0,6,8,BC;6,8,0,0" punti="0,0,pieno;6,0,pieno,B;6,8,pieno,C" etichette="0.38,-0.45,A;3.42,3.76,CA" titolo="Le sentier fermé a trois côtés de 6 m, 8 m et 10 m. Les points de départ et de fin coïncident."}

## Composantes cartésiennes

:::definizione{#componenti titolo="Projections signées"}
Les **Axes cartésiens** sont deux droites numérotées qui se rencontrent à un angle droit. L’axe horizontal est appelé l’axe $x$, l’axe vertical $y$, et le point où il se rencontre est l’*origine*. Chaque point du plan est identifié par deux nombres, ses *coordonnées* : le premier, l’*abscisse*, est lu sur l’axe $x$ ; le second, l’*ordonnée*, est lu sur l’axe $y$. Le point $(3;-2)$ a une coordonnée horizontale $3$ et une coordonnée verticale $-2$.

Les **composantes** d’un vecteur $\vec u$ sont deux numéros signés. Le composant $u_x$, lu « u sub x », est le déplacement le long de l’axe horizontal. Le composant $u_y$ est le déplacement le long de l’axe vertical. Le vecteur est écrit $\vec u=(u_x;u_y)$, suivi de l’unité de mesure.

Si l’axe $x$ est positif à droite et que l’axe $y$ est positif vers le haut, le vecteur $(3;-2)\,\mathrm m$ se déplace à trois mètres vers la droite et à deux mètres vers le bas. Dans la figure, sa queue est à l’origine et son extrémité est le point $B=(3;-2)$. Deux segments partent de $B$ et atteignent les axes à angle droit. Cette opération s’appelle *projection*. Le segment vertical correspond à l’axe $x$ à la valeur $3$, qui est $u_x$. Le segment horizontal répond à l’axe $y$ à la valeur $-2$, qui est $u_y$.

Si l’un des composantes est zéro et l’autre non nul, le vecteur est parallèle à l’axe de l’autre composant. Par exemple, $(3;0)\,\mathrm m$ est horizontal.

Le signe d’une composante dépend du sens choisi pour l’axe. Si l’axe vertical était positif vers le bas, le même vecteur serait écrit $(3;2)\,\mathrm m$. Le déplacement physique reste le même, à savoir trois mètres à droite et deux mètres en bas.
:::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-3.6 ymax=2 vettori="0,0,3,-2,u" segmenti="3,0,3,-2;0,-2,3,-2" punti="3,-2,pieno,B" etichette="2.95,0.35,3;-0.55,-1.9,−2" nomi="x (m),y (m)" titolo="Lire les composantes de u en projetant B sur les axes"}

:::esempio{#punti-estremi titolo="De deux points à un déplacement"}
Le symbole $\overrightarrow{AB}$ est lu "vecteur AB" et indique la flèche avec sa queue à $A$ et son extrémité à $B$. Ses composantes sont obtenus en soustrayant les coordonnées du point de départ de celles du point d’extrémité.

Soit $A=(2;1)\,\mathrm m$ et $B=(5;3)\,\mathrm m$. En passant de $A$ à $B$, la coordonnée horizontale augmente de $5-2=3\,\mathrm m$ et la coordonnée verticale augmente de $3-1=2\,\mathrm m$. Ainsi, $\overrightarrow{AB}=(3;2)\,\mathrm m$.

La paire $(5;3)\,\mathrm m$ est une *position*, car elle indique où se trouve le point final. La paire $(3;2)\,\mathrm m$ est un *changement de position*, car elle indique la distance parcourue.

Sur le chemin inverse, de $B$ à $A$, le point de départ et le point d’extrémité sont échangés, de sorte que les deux composantes changent de signe : $\overrightarrow{BA}=(2-5;1-3)\,\mathrm m=(-3;-2)\,\mathrm m$.
:::

::grafico{uguale=1 xmin=0 xmax=6 ymin=0 ymax=4 vettori="2,1,5,3" punti="2,1,pieno;5,3,pieno,B" etichette="1.70,1.29,A;3.50,2.28,AB" segmenti="2,1,5,1;5,1,5,3" nomi="x (m),y (m)" titolo="De A à B, le changement est de 3 m horizontalement et de 2 m verticalement."}

:::esempio{titolo="Un axe vertical orienté vers le bas"}
Dans une salle de sport, une cible passe de la position $A=(2;5)\,\mathrm m$ à la position $B=(7;3)\,\mathrm m$. La deuxième coordonnée est l’*hauteur* au-dessus du plancher, mesurée vers le haut. Soustraire les coordonnées de départ des dernières donne
$$
\overrightarrow{AB}=(7-2;3-5)\,\mathrm m=(5;-2)\,\mathrm m.
$$
Les deux hauteurs sont positives. La composante verticale du déplacement est négative parce que la hauteur finale, $3\,\mathrm m$, est inférieure à la hauteur de départ, $5\,\mathrm m$.

Une caméra utilise les mêmes coordonnées horizontales et mesure la coordonnée verticale vers le bas, à partir d’un zéro placé à une hauteur de $6\,\mathrm m$. La lecture de la caméra est donc $6$ moins la hauteur. Pour $A$, c’est $6-5=1\,\mathrm m$ et pour $B$, c’est $6-3=3\,\mathrm m$. Le composante verticale selon la caméra est $3-1=+2\,\mathrm m$.

Dans la différence, le zéro de l’échelle est éliminé, parce que $(6-3)-(6-5)=5-3=2$. Le signe est plutôt opposé à celui du précédent, car une diminution de la hauteur mesurée vers le haut est une augmentation de la coordonnée mesurée vers le bas. La norme est la même dans les deux descriptions et équivaut à $\sqrt{5^2+2^2}\,\mathrm m=\sqrt{29}\,\mathrm m$, environ $5.4\,\mathrm m$. L’échange du point de départ et du point d’arrivée modifie le signe des deux composantes pour la caméra. Le signe d’une composante n’a donc de sens qu’en même temps que le sens de l’axe sur lequel il est mesuré.
:::

:::esempio{titolo="De la lecture des positions aux changements"}
Un chariot passe par les points $A$, $B$ et $C$, dans cet ordre. Le tableau présente les positions lues sur deux règles, en centimètres (symbole $\mathrm{cm}$). L’*augmentation* d’une coordonnée est son changement, c’est-à-dire la valeur finale moins la valeur de départ.

| Point | x (cm) | y (cm) |
| --- | ---: | ---: |
| Un | 6 | 4 |
| B | 4 | 9 |
| C | 8 | 5 |

La composante verticale de la section A à B est obtenue à partir de la colonne verticale seule et égale $9-4=5\,\mathrm{cm}$. La distance entre A et B nécessite également la colonne horizontale.

De A à B, le vecteur est $(4-6;9-4)=(-2;5)\,\mathrm{cm}$ et de B à C, il est $(8-4;5-9)=(4;-4)\,\mathrm{cm}$. La composante horizontale change de signe, car la coordonnée horizontale diminue d’abord de $6$ à $4$ puis augmente de $4$ à $8$.

Le changement global de A à C est obtenu en soustrayant la première rangée de la dernière, sans utiliser la lecture intermédiaire, et équivaut à $(8-6;5-4)=(2;1)\,\mathrm{cm}$. L’ajout des deux déplacements donne la même paire, car $(-2+4;5-4)=(2;1)\,\mathrm{cm}$. Le retour de $C$ à $A$ a changé les deux signes, donc c’est $(-2;-1)\,\mathrm{cm}$.
:::

## Somme, différence et multiplication par un scalaire

::::teorema{#operazioni titolo="Opérations composante par composante"}
Considérer les déplacements $\vec u=(3;1)\,\mathrm m$ et $\vec v=(-1;3)\,\mathrm m$, effectués l’un après l’autre à partir de l’origine. Horizontalement, le mouvement est $3\,\mathrm m$ à droite, puis $1\,\mathrm m$ à gauche, donc $3+(-1)=2\,\mathrm m$ au total. Verticalement, le mouvement est $1+3=4\,\mathrm m$. Le point final est $(2;4)$. Le vecteur qui va du début à la fin est la **somme** des deux vecteurs et est également appelé la **résultante**. Dans la figure, c’est la flèche $R$.

La règle s’applique à chaque paire de vecteurs $\vec u=(u_x;u_y)$ et $\vec v=(v_x;v_y)$ exprimés dans la même unité de mesure. La somme et la différence sont calculées comme suit :
$$
\vec u+\vec v=(u_x+v_x;u_y+v_y),\qquad
\vec u-\vec v=(u_x-v_x;u_y-v_y).
$$

:::dimostrazione
Le premier $\vec u$ est dessiné. Ensuite, $\vec v$ est tiré avec sa queue sur l’extrémité de $\vec u$. Cette construction s’appelle la **règle de pointe à queue**. Le déplacement horizontal global est celui de la première flèche suivie de celui de la seconde, donc il est égal à $u_x+v_x$. Le même raisonnement est appliqué le long de l’axe vertical, de sorte que le déplacement global est $u_y+v_y$.

Le vecteur *opposé* de $\vec v$ est écrit $-\vec v$ et a la même norme, la même direction et le sens opposé. Ses composantes sont $(-v_x;-v_y)$. Soustraire $\vec v$ signifie ajouter $-\vec v$. Puisque le contraire a les deux composantes avec le signe changé, les sommes deviennent des différences et le résultat est $(u_x-v_x;u_y-v_y)$.
:::
::::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=5 vettori="0,0,3,1,u;3,1,2,4,v;0,0,2,4,R" punti="3,1,pieno;2,4,pieno" nomi="x (m),y (m)" titolo="La somme de (3; 1) et (−1; 3) va de l’origine à (2; 4)"}

:::esempio{#differenza-punte titolo="Différence de deux vecteurs de même origine"}
Dessiner $\vec u=(3;2)\,\mathrm m$ et $\vec v=(1;4)\,\mathrm m$ avec la même queue, placé à l’origine. La pointe de $\vec u$ est alors le point $(3;2)$ et la pointe de $\vec v$ est le point $(1;4)$. Le déplacement qui mène de la pointe de $\vec v$ à la pointe de $\vec u$ est calculé comme étant final moins le début :
$$
(3-1;2-4)\,\mathrm m=(2;-2)\,\mathrm m.
$$
Les mêmes soustractions définissent $\vec u-\vec v$, donc cette flèche est la différence $\vec u-\vec v$.

Le sens est vérifié en ajoutant la différence à $\vec v$. Le résultat est $(1+2;4-2)\,\mathrm m=(3;2)\,\mathrm m$, qui est $\vec u$, de sorte que la flèche $\vec u-\vec v$ se termine à l’extrémité de $\vec u$.
:::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=5 vettori="0,0,3,2,u;0,0,1,4,v;1,4,3,2,u−v" punti="3,2,pieno;1,4,pieno" nomi="x (m),y (m)" titolo="Avec une queue partagée, u − v s’écoule de la pointe de v à la pointe de u"}

:::osservazione{#scalare titolo="Multiplier par un scalaire"}
Dans ce contexte, un *scalaire* est simplement un nombre, indiqué par $k$. Multiplier un vecteur par $k$ signifie multiplier les deux composantes par $k$ :
$$
k\vec u=(ku_x;ku_y).
$$
Pour $\vec u=(3;-1)\,\mathrm m$ et $k=-2$, le résultat est $-2\vec u=(-2\cdot3;-2\cdot(-1))\,\mathrm m=(-6;2)\,\mathrm m$.

La *valeur absolue* d’un nombre est le nombre sans son signe et est écrit entre deux barres verticales : $\lvert-2\rvert=2$ et $\lvert2\rvert=2$. La norme de $k\vec u$ est la norme de $\vec u$ multipliée par $\lvert k\rvert$.

- Si $k>0$, le vecteur $k\vec u$ a le même sens que $\vec u$.
- Si $k<0$, le vecteur $k\vec u$ a le sens opposé à $\vec u$.
- Si $k=0$, le résultat est le vecteur nul.

Pour $k\neq0$, le vecteur $k\vec u$ est parallèle à $\vec u$. Par exemple, $(4;6)=2\cdot(2;3)$ est parallèle à $(2;3)$. Le vecteur $(3;2)$, au contraire, n’est pas parallèle à $(2;3)$, car le facteur qui prend $2$ à $3$ est $\dfrac32$ et celui qui prend $3$ à $2$ est $\dfrac23$.

Dans l’exemple $k=-2$ est négatif et $\lvert-2\rvert=2$. Le produit $-2\vec u$ a donc les deux composantes avec le signe changé, le sens opposé et le double de la norme, comme le montre la figure.

Le scalaire $k$ est *sans dimension*, c’est-à-dire un nombre sans unité de mesure. Pour cette raison, les composantes de $k\vec u$ conservent l’unité de $\vec u$.
:::

::grafico{uguale=1 xmin=-7 xmax=4 ymin=-2.5 ymax=3.5 vettori="0,0,3,-1,u;0,0,-6,2,−2u" punti="3,-1,pieno;-6,2,pieno" nomi="x (m),y (m)" titolo="Le facteur −2 inverse la flèche et double sa longueur"}

:::esempio{titolo="Construire graphiquement les sommes et la différence"}
Prendre $\vec u=(4;1)\,\mathrm m$ et $\vec v=(-1;2)\,\mathrm m$. Dans la construction de pointe à queue, l’application de $\vec u$ d’abord, puis $\vec v$ passe par le point $(4;1)$ et se termine à
$$
(4-1;1+2)\,\mathrm m=(3;3)\,\mathrm m.
$$
Appliquer $\vec v$ d’abord, puis $\vec u$ passe par le point $(-1;2)$ et se termine à $(-1+4;2+1)\,\mathrm m=(3;3)\,\mathrm m$. Les points intermédiaires dépendent de l’ordre, le point final est le même.

Les quatre flèches des deux constructions forment un *parallélogramme*, c’est-à-dire un quadrilatère avec des côtés opposés parallèles. Sa diagonale, du début commun au point $(3;3)$, est la somme $\vec u+\vec v$.

Le déplacement qui mène de la pointe de $\vec v$ à la pointe de $\vec u$ est plutôt la différence :
$$
\vec u-\vec v=(4-(-1);1-2)\,\mathrm m=(5;-1)\,\mathrm m.
$$
La diagonale de la somme, au contraire, commence à la queue commune, donc c’est une flèche différente de la différence.

La vérification de la différence est $\vec v+(\vec u-\vec v)=\vec u$. La coordonnée horizontale est $-1+5=4$ et la coordonnée verticale est $2-1=1$, qui sont les composantes de $\vec u$.

Si un vecteur est donné en centimètres et l’autre en mètres, la même construction est effectuée après que les deux ont été exprimés dans la même unité.
:::

::grafico{uguale=1 xmin=-2.2 xmax=5.4 ymin=-1 ymax=5.4 vettori="0,0,4,1,u;0,0,-1,2,v;4,1,3,3,v;-1,2,3,3,u;0,0,3,3" punti="4,1,pieno;-1,2,pieno;3,3,pieno" etichette="1.51,1.20,u+v" nomi="x (m),y (m)" titolo="Les chemins ont différents points intermédiaires et le même résultat (3; 3)."}

:::esempio{titolo="Compensation d’une contribution dans la même unité"}
Un déplacement $\vec u=(0.60;-0.20)\,\mathrm m$ est suivi de $\vec v=(-20;10)\,\mathrm{cm}$. Les deux paires ont des unités différentes, donc avant d’ajouter, la seconde est convertie en mètres. Un mètre contient $100$ centimètres, de sorte que les valeurs sont divisées par $100$ :
$$
-20\,\mathrm{cm}=-\frac{20}{100}\,\mathrm m=-0.20\,\mathrm m,\qquad
10\,\mathrm{cm}=\frac{10}{100}\,\mathrm m=0.10\,\mathrm m.
$$
Avec $\vec v=(-0.20;0.10)\,\mathrm m$, la somme est
$$
\vec u+\vec v=(0.60-0.20;-0.20+0.10)\,\mathrm m=(0.40;-0.10)\,\mathrm m.
$$
Ce sont les coordonnées du point d’extrémité par rapport à la queue d’origine. La composante horizontale demeure positive parce que le $20\,\mathrm{cm}$ à gauche annule seulement une partie du $60\,\mathrm{cm}$ parcouru à droite.

Une troisième flèche qui restaure la hauteur d’origine tout en laissant la coordonnée horizontale atteinte inchangée a les composantes $(0;0.10)\,\mathrm m$, parce que $-0.10+0.10=0$. Une troisième flèche qui retourne exactement au point de départ a les composantes $(-0.40;0.10)\,\mathrm m$, car elle doit également annuler le $0.40\,\mathrm m$ horizontalement. Les deux exigences sont différentes, de sorte que les deux flèches sont différentes, même si elles ont le même composante verticale.
:::

## Norme et théorème de Pythagore

::::teorema{#modulo titolo="Composantes perpendiculaires"}
Deux droites sont *perpendiculaire* quand elles se rencontrent à angle droit, comme les axes cartésiens. La norme de $\vec u$ est écrite $\lVert\vec u\rVert$, qui est lue comme « norme de u ». Dans les exercices, il est également écrit $\lvert\vec u\rvert$ ou avec la seule lettre, par exemple $R$ pour la norme de $\vec R$.

Dans la figure, la force $\vec u=(6;8)\,\mathrm N$ a sa queue à l’origine et son extrémité à $P=(6;8)$. Avec ses deux projections, la flèche forme un triangle à angle droit dont elle est l’hypoténuse, avec des jambes de $6\,\mathrm N$ et $8\,\mathrm N$. Par le théorème de Pythagore
$$
\lVert\vec u\rVert=\sqrt{6^2+8^2}\,\mathrm N=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$

Pour chaque vecteur $\vec u=(u_x;u_y)$ orienté vers les axes perpendiculaires, la norme est
$$
\lVert\vec u\rVert=\sqrt{u_x^2+u_y^2}.
$$

:::dimostrazione
Dessiner $\vec u$ avec sa queue à l’origine. La flèche, sa projection sur l’axe $x$ et le segment vertical qui tombe de l’extrémité forment un triangle à angle droit, car les axes sont perpendiculaires. Les jambes ont des longueurs $\lvert u_x\rvert$ et $\lvert u_y\rvert$. La valeur absolue est utilisée parce qu’une longueur est positive même lorsque la composante est négatif. La flèche est l’hypoténuse.

Par théorème de Pythagore, le carré de l’hypoténuse est la somme des carrés des jambes, donc $\lVert\vec u\rVert^2=u_x^2+u_y^2$. Le carré d’un nombre et le carré de sa valeur absolue coïncident, de sorte que les composantes apparaissent directement dans la formule. Parmi les deux nombres qui ont ce carré, la racine positive ou zéro est prise, parce que la norme est une longueur.

Si l’un des deux composantes est zéro, le triangle se réduit à un segment. La formule donne alors la valeur absolue de l’autre composant : pour $(0;-3)$, le résultat est $\sqrt{0+9}=3$.
:::
::::

::grafico{uguale=1 xmin=-1 xmax=9 ymin=-2 ymax=10 nomi="uₓ (N),uᵧ (N)" vettori="0,0,6,8" etichette="3.17,3.75,u" segmenti="6,0,6,8;0,8,6,8" punti="6,8,pieno,P" titolo="Deux composantes perpendiculaires de 6 N et 8 N donnent une force de norme 10 N"}

:::esempio{#componente-mancante titolo="Déterminer une composante à partir de la norme"}
Un vecteur a une norme $5\,\mathrm m$ et une composante horizontal $3\,\mathrm m$. De la relation $5^2=3^2+u_y^2$ le carré de la composante verticale est trouvé en soustrayant $3^2$ des deux côtés de l’égalité :
$$
u_y^2=5^2-3^2=25-9=16\,\mathrm{m^2}.
$$
La racine carrée de $16$ est $4$, de sorte que la composante verticale, prise sans son signe, est $4\,\mathrm m$. Cette valeur sans signe est son **taille**.

$+4$ et $-4$ ont tous deux la case $16$, donc les données sont satisfaites par $u_y=+4\,\mathrm m$ et par $u_y=-4\,\mathrm m$. Si le texte de l’exercice indique que la flèche pointe vers le bas, avec l’axe $y$ positif vers le haut, la composante est $u_y=-4\,\mathrm m$.

Une composante de la taille $6\,\mathrm m$ est impossible pour un vecteur de norme $5\,\mathrm m$, car $6^2=36$ dépasse $5^2=25$ et le carré de l’autre composante serait négatif.
:::

:::esempio{titolo="Deux flèches possibles et une mesure qui les distingue"}
Un détecteur donne pour $\vec u$ la composante $u_x=-5\,\mathrm m$ et la norme $13\,\mathrm m$. Le théorème de Pythagore donne
$$
u_y^2=13^2-5^2=169-25=144\,\mathrm{m^2},
$$
et la racine carrée de $144$ est $12$. Les conseils $(-5;12)$ et $(-5;-12)$ satisfont tous les deux les données.

Dans la figure, le *cercle* avec centre à l’origine et rayon $13$ contient tous les points à la distance $13$ de l’origine, c’est-à-dire tous les bouts possibles d’une flèche de norme $13\,\mathrm m$. La droite verticale contient tous les points avec la coordonnée horizontale $-5$. Les deux conseils trouvés sont les points où la droite rencontre le cercle.

Si une deuxième photographie montre que l’extrémité est plus haute que la queue, alors $u_y=+12\,\mathrm m$. Cette information sélectionne l’un des deux points et laisse la grandeur mesurée inchangée.

Avec une norme de $5\,\mathrm m$ et la même composante horizontale, le résultat serait $u_y^2=25-25=0$. Les deux possibilités coïncideraient au point $(-5;0)$ et la flèche serait horizontale. Avec une norme inférieure à $5\,\mathrm m$ aucun point ne satisfait les données, car la valeur absolue d’une composante est toujours inférieure ou égale à la norme. Cette comparaison entre la composante et la norme est faite avant le calcul de la racine.
:::

::grafico{uguale=1 xmin=-15 xmax=15 ymin=-15 ymax=15 nomi="x (m),y (m)" curve="13*cos(t),13*sin(t),0,6.283185307" vettori="0,0,-5,12,u₁;0,0,-5,-12,u₂" segmenti="-5,-13,-5,13" punti="-5,12,pieno;-5,-12,pieno" titolo="Les deux flèches ont une composante horizontale −5 m et une norme 13 m."}

## Vecteurs de même direction

:::teorema{#collineari titolo="Sommes algébriques et encadrement de la résultante"}
Deux vecteurs sont **collinéaire** lorsqu’ils sont situés sur la même droite ou sur des droites parallèles, c’est-à-dire lorsqu’ils ont la même direction. Pour les ajouter, un numéro signé pour chacun suffit. Un sens positif est choisi sur la droite, la composante des vecteurs avec ce sens est écrite avec le signe $+$ et celle des vecteurs avec le sens opposé avec le signe $-$. La composante du résultat est la somme de ces nombres.

Un déplacement de $8\,\mathrm m$ vers la droite est suivi d’un déplacement de $3\,\mathrm m$ vers la gauche. Avec le bon choix comme sens positif, les composantes sont $+8\,\mathrm m$ et $-3\,\mathrm m$. La somme comprend la composante $8-3=5\,\mathrm m$. Le résultat est positif, donc le résultat se situe à droite et a une norme $5\,\mathrm m$.

La longueur totale du chemin est $8+3=11\,\mathrm m$, car les deux sections sont parcourues, y compris celle au sens opposé.
:::

:::osservazione{#limiti-modulo titolo="Minimum et maximum à normes fixées"}
Deux forces ont des normes $7\,\mathrm N$ et $4\,\mathrm N$ et toutes les directions. Si elles sont alignées avec le même sens, le résultat a norme $7+4=11\,\mathrm N$. Si elles sont alignées avec des sens opposés, le résultat a norme $7-4=3\,\mathrm N$. Dans toutes les autres positions, la norme du résultat se situe entre $3\,\mathrm N$ et $11\,\mathrm N$.

Pour deux flèches de normes $a$ et $b$, la norme du résultat se situe entre $\lvert a-b\rvert$ et $a+b$. La valeur absolue est nécessaire parce que la différence $a-b$ est négative lorsque $b$ dépasse $a$.

La raison peut être lue dans la construction de pointe à queue, dans laquelle les deux flèches et le résultat sont les trois côtés d’un triangle. Dans un triangle, chaque côté est au plus long que la somme des deux autres, parce que le segment est le chemin le plus court entre deux points.

- Le résultat est le côté qui rejoint directement le début et la fin, donc il est au plus long $a+b$. C’est la borne supérieure.
- La flèche de norme $a$ est à son tour au plus aussi longtemps que le résultat plus l’autre flèche, de sorte que le résultat est au moins $a-b$ long. Le même raisonnement sur la flèche de norme $b$ donne au moins $b-a$. C’est la borne inférieure.
:::

:::esempio{titolo="Tester deux lectures de candidats sans connaître l’angle"}
Deux forces appliquées au même point ont des normes $10\,\mathrm N$ et $6\,\mathrm N$. Si elles ont le même sens, le résultat a norme $10+6=16\,\mathrm N$. Si elles sont opposées, la norme est $10-6=4\,\mathrm N$. Quel que soit l’angle entre les deux forces, la norme du résultat se situe donc entre $4\,\mathrm N$ et $16\,\mathrm N$.

Une lecture de $17\,\mathrm N$ est impossible avec ces données, car elle dépasse la somme des grandeurs. Une lecture de $3\,\mathrm N$ est également impossible, car elle est inférieure à $4\,\mathrm N$. Une flèche de norme $6$ pointant dans le sens opposé à une de norme $10$ annule au plus $6$ de lui, et $4$ reste.

Si les forces sont perpendiculaires, la norme est calculée avec le théorème de Pythagore :
$$
\sqrt{10^2+6^2}\,\mathrm N=\sqrt{136}\,\mathrm N=\sqrt{4\cdot34}\,\mathrm N=2\sqrt{34}\,\mathrm N,
$$
environ $11.7\,\mathrm N$. L’inverse tient aussi : si une lecture donne $R^2=10^2+6^2$, les deux forces sont perpendiculaires. C’est le convers du théorème de Pythagore, par lequel un triangle avec $c^2=a^2+b^2$ a un angle droit entre les côtés $a$ et $b$.

Les axes divisent le plan en quatre régions, appelées *quadrants*. Le premier contient les points avec les coordonnées positives et les autres sont comptés dans le sens antihoraire. Pour déterminer dans quel secteur les points qui en résultent sont situés, il faut indiquer les directions et les sens des deux forces. La norme seule n’indique pas lequel des deux éléments est plus grand. Pour les vecteurs sur la même droite, en revanche, le signe attribué à chaque flèche contient toutes les informations sur le sens.
:::

## Le vecteur équilibrant

:::definizione{#equilibrante titolo="Annuler une résultante"}
Un point est en *équilibre* lorsque la somme des forces appliquées à lui est le vecteur nul. L’**Équilibre** d’un résultat $\vec R$ est le vecteur qui, ajouté à $\vec R$, donne le vecteur nul. C’est donc le vecteur $-\vec R$ opposé.

La somme est zéro lorsqu’elle est zéro sur chaque axe, de sorte que chaque composant de l’équilibre est l’opposé de la composante correspondante de $\vec R$. Si $\vec R=(-4;2)\,\mathrm N$, l’équilibre est $\vec E=(4;-2)\,\mathrm N$. En effet
$$
\vec R+\vec E=(-4+4;2-2)\,\mathrm N=(0;0)\,\mathrm N.
$$
Les deux flèches ont la même grandeur et les mêmes sens opposés, comme le montre la figure.

Cette vérification ne concerne que la somme des vecteurs. Pour un *corps étendu*, c’est-à-dire un objet dont la taille compte, comme une tige ou une porte, l’étude de l’équilibre implique également les points d’application des forces.
:::

::grafico{uguale=1 xmin=-5.4 xmax=5.4 ymin=-3.6 ymax=3.6 vettori="0,0,-4,2,R;0,0,4,-2,E" nomi="x (N),y (N)" titolo="R et E ont des composantes opposées sur chacun des deux axes"}

:::esempio{titolo="Plus de deux contributions"}
Les forces $\vec a=(5;-2)\,\mathrm N$ et $\vec b=(-3;4)\,\mathrm N$ sont données. Premièrement, le résultat est calculé comme suit :
$$
\vec R=\vec a+\vec b=(5-3;-2+4)\,\mathrm N=(2;2)\,\mathrm N.
$$
La force qui l’annule est l’équilibre $\vec c=-\vec R=(-2;-2)\,\mathrm N$.

Le contrôle se fait en ajoutant les trois forces, un axe à la fois. La somme horizontale est $5-3-2=0$ et la somme verticale est $-2+4-2=0$. Les deux contrôles sont séparés, car les sommes le long des deux axes sont indépendantes. Avec $\vec c=(-2;0)\,\mathrm N$, par exemple, la somme horizontale serait zéro et la somme verticale $-2+4=2\,\mathrm N$.
:::

:::esempio{titolo="Deux contraintes alignées sur différents axes"}
Une bague est tirée par une force $\vec R=(8;-6)\,\mathrm N$. Deux cordes sont attachées à la même bague. Un cordon n’exerce une force qu’en tirant, dans sa propre direction. Le premier cordon tire à gauche et le second tire vers le haut. Cette restriction sur la direction et le sens est la *contrainte* de chaque cordon.

La *tension* d’un cordon est la norme de la force avec laquelle il tire. Les tensions sont indiquées par $T_1$ et $T_2$ et sont des nombres positifs ou zéro, dans les symboles $T_1\geq0$ et $T_2\geq0$. Le premier cordon exerce la force $(-T_1;0)$ et le second la force $(0;T_2)$. L’anneau est en équilibre lorsque la somme des trois forces est nulle le long des deux axes. Avec les forces exprimées en newtons, les deux conditions se maintiennent :
$$
\begin{cases}
8-T_1=0\\
-6+T_2=0
\end{cases}
$$
La première donne $T_1=8\,\mathrm N$ et la seconde donne $T_2=6\,\mathrm N$. Ensemble, les deux cordes exercent la force $(-8;6)\,\mathrm N$, qui est l’équilibre de $\vec R$. Sa norme vaut
$$
\sqrt{(-8)^2+6^2}\,\mathrm N=\sqrt{64+36}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
Le même effet est obtenu avec un cordon unique sous une tension de $10\,\mathrm N$ dans la direction et le sens de l’équilibre, qui dans la figure est la flèche $E$.

Si les deux cordes ne sont tirées que horizontalement, la composante verticale $-6\,\mathrm N$ ne sera pas annulée pour toute valeur des tensions. L’examen des composantes que chaque cordon fournit est donc avant le calcul. Lorsque le calcul donne une tension négative pour un cordon qui tire seulement dans le sens assigné, ces cordons ne maintiennent pas l’équilibre.
:::

::grafico{uguale=1 xmin=-11 xmax=10.3 ymin=-8.4 ymax=8.2 nomi="Fₓ (N),Fᵧ (N)" vettori="0,0,8,-6,R;0,0,-8,0,T₁;0,0,0,6,T₂;0,0,-8,6,E" segmenti="-8,0,-8,6;-8,6,0,6" titolo="Les cordons alimentent −8 N le long de x et 6 N le long de y. La diagonale E est l’équilibre."}
