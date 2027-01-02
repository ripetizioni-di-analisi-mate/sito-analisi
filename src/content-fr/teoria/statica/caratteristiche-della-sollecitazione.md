---
titolo: "Efforts intérieurs et moments. Diagrammes de N, T et M"
sommario: "Définir l’effort normal, l’effort tranchant et le moment fléchissant dans une section de poutre. Les calculer en écrivant l’équilibre de l’une ou l’autre partie et tracer leurs diagrammes pour les poutres simples, les poutres Gerber, les portiques et les arcs à trois articulations."
---

## Efforts intérieurs et moments dans une poutre

Les réactions d’appui obtenues à partir des équations d’équilibre de la statique montrent comment une structure transmet ses charges à ses appuis. Pour dimensionner une poutre, il faut connaître les efforts que ses différentes parties se transmettent à travers chaque section.

:::definizione{#trave-e-sezione titolo="Poutre, axe et section droite"}
Une **poutre** est un solide dont une dimension, la longueur, est beaucoup plus grande que les deux autres. Sa géométrie se décrit par son **axe**, ligne joignant les centres de gravité des sections, et par ses **sections droites**, régions planes perpendiculaires à cet axe. Les centres de gravité et les caractéristiques géométriques des sections sont étudiés dans le chapitre sur la géométrie des masses. Dans une structure plane, l’axe appartient au plan $xy$ et les charges agissent dans ce même plan. Pour une poutre rectiligne horizontale, on repère chaque section par l’abscisse $x$ de son centre de gravité. Pour une barre inclinée ou verticale, on mesure la coordonnée $s$ le long de son axe.

On appelle **élément de poutre** le court tronçon compris entre deux sections voisines. Il permet de définir les sens positifs des efforts intérieurs et des moments.
:::

:::definizione{#caratteristiche-della-sollecitazione titolo="Résultantes des efforts intérieurs et moments résultants"}
Considérer une structure en équilibre. Une section $S$ divise sa poutre en une partie gauche et une partie droite, qui exercent des forces réparties l’une sur l’autre sur $S$. La réduction de ce système de forces au centre de gravité de la section donne une force équivalente et couple. Leurs composants sont les **force interne et résultats moment** à $S$ :

- le **effort normal** $N$, l’élément de force le long de l’axe de la poutre ;
- le **effort tranchant** $T$, l’élément de force perpendiculaire à l’axe du plan de la structure ;
- le **moment fléchissant** $M$, le moment du couple autour d’un axe perpendiculaire à ce plan.

Par le principe de l’action et de la réaction, la partie droite exerce des forces et des moments à gauche égaux et opposés à ceux exercés par la partie gauche à droite. Ainsi, chaque résultat interne a une valeur unique à la section et agit dans des directions opposées sur les deux faces. $N$ et $T$ sont mesurés en $\mathrm{kN}$, et $M$ en $\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;B,8,0" aste="A-3 0;5 0-B" vincoli="A,cerniera;B,carrello" forze="3.7 0,0.7,0,N;4.3 0,-0.7,0,N;3.05 -0.9,0,-0.8,T;4.95 -0.1,0,0.8,T" coppie="3 0,1,M;5 0,-1,M" etichette="1.5,-0.9,segment gauche;6.5,-0.9,segment droit;4,0.9,S" titolo="Les deux segments de poutre séparés par la section $S$ et les forces et moments internes égaux et opposés qu’ils exercent l’un sur l’autre"}

Ces résultats sont utilisés pour évaluer les contraintes dans le matériau : $N$ allonge ou raccourcit la poutre, $T$ tend à glisser une section après la suivante, et $M$ courbe la poutre. Les contrôles de résistance, couverts par la mécanique structurelle, commencent par les valeurs maximales de ces résultats.
:::

## Convention de signe

Les directions de $N$, $T$ et $M$ sur la face gauche sont opposées à celles de la face droite. Leurs signaux sont donc définis par leur effet sur l’élément de poutre, qui est le même pour les deux faces.

:::definizione{#convenzione-di-segno titolo="Convention de signe"}
Pour une poutre horizontale orienté de gauche à droite, avec les fibres de référence le long du bas, utiliser les signaux suivants :

- $N$ est positif en **traction**, lorsqu’il tend à allonger l’élément ;
- $T$ est positif lorsqu’il a tendance à faire tourner l’élément *dans le sens horaire* ;
- $M$ est positif quand il met les fibres *inférieur* en traction, flexion de l’élément concave vers le haut.

Sur la face droite de l’élément, dont les points normaux extérieurs dans le sens de l’augmentation $x$, positif $N$ agit vers la droite, $T$ vers le bas et $M$ dans le sens antihoraire. Sur la face gauche, $N$ positif agit vers la gauche, $T$ vers le haut et $M$ dans le sens horaire.

::struttura{poligoni="0,0 1.2,0 1.2,0.8 0,0.8;3.2,0 4.4,0 4.4,0.8 3.2,0.8;6.4,0 7.6,0 7.6,0.8 6.4,0.8" tratteggi="0,0.12 1.2,0.12;3.2,0.12 4.4,0.12;6.4,0.12 7.6,0.12" forze="1.9 0.4,0.7,0,N;-0.7 0.4,-0.7,0,N;4.55 0.05,0,-0.7,T;3.05 0.75,0,0.7,T" coppie="7.75 0.4,1,M;6.25 0.4,-1,M" etichette="0.6,-0.6,N > 0;3.8,-0.6,T > 0;7,-0.6,M > 0" riferimento=0 titolo="Directions positives de $N$, $T$ et $M$ sur les deux faces de l’élément. L’éclosion identifie les fibres inférieures, qui sont en traction lorsque $M$ est positif"}

Avec cette convention, sur un segment soumis à une charge répartie $q$ (positive vers le bas), les relations $\dfrac{dT}{dx} = -q$ et $\dfrac{dM}{dx} = T$ tiennent. Ils sont dérivés dans le chapitre sur les équations d’équilibre différentiel pour une poutre. Un moment fléchissant positif signifie que la poutre s’agrippe, comme dans une poutre sur deux appuis chargé d’en haut. Un moment fléchissant négatif met les fibres supérieures en traction, comme à l’extrémité encastrée d’une poutre en console.
:::

:::definizione{#diagrammi-delle-sollecitazioni titolo="Diagrammes de N, T et M"}
Un **schéma** d’une force ou d’un moment interne trace sa valeur par rapport à la position en utilisant l’axe de la poutre comme ligne de base. Utiliser les conventions suivantes :

- dessiner le diagramme de $M$ sur le côté des **Fibres en traction**, au-dessous de l’axe où $M > 0$ et au-dessus où $M < 0$, sans étiquette de signalisation ;
- dessiner les diagrammes de $N$ et $T$ avec des valeurs positives au-dessus de l’axe et les marquer avec des signes $+$ et $-$ ;
- marquez les valeurs aux extrémités de chaque segment et aux maxima et minima.

Les diagrammes identifient les sections les plus chargées de la poutre et du côté en traction. Ces informations déterminent, par exemple, les cas où un fer de renforcement est nécessaire dans une poutre de béton armé.
:::

## Méthode des coupures

Une fois que les réactions d’appui sont connues, on peut trouver les forces et les moments internes en prenant une partie de la structure en équilibre.

::::teorema{#calcolo-per-sezioni titolo="Détermination des efforts intérieurs et des moments par la méthode des sections"}
Considérer une structure en équilibre sous ses charges et ses réactions d’appui, et soit $S$ être une section à travers elle. Ensuite, $N$, $T$ et $M$ à $S$ sont les résultats internes qui, appliqués sur la face coupée de la partie gauche, équilibrent toutes les forces externes (charges et réactions) sur cette partie. Prendre la partie droite en équilibre donne les mêmes valeurs.

Ce résultat réduit le calcul de $N$, $T$ et $M$ à une section à trois équations d’équilibre avec trois inconnues, une par équation. La partie la plus simple à analyser est celle qui a moins de forces. Pour une poutre en console, choisissez la partie contenant la fin libre, car aucune réaction d’appui n’agit sur elle.

:::dimostrazione
Chaque partie d’un corps en équilibre est elle-même en équilibre lorsque les forces transmises par le reste du corps sont incluses. Soient $R^{\mathrm{gauche}}_x$ et $R^{\mathrm{gauche}}_y$ soient les composantes de la force extérieure résultante sur la partie gauche et $M^{\mathrm{gauche}}_S$ son moment autour du centre de gravité de $S$, positif dans le sens antihoraire. Sur la face droite de la partie gauche, $N$ positif agit à droite, $T$ vers le bas et $M$ dans le sens antihoraire. La prise de moments autour du centre de gravité de $S$ donne les équations d’équilibre suivantes pour la partie gauche :
$$
\begin{cases}
R^{\mathrm{gauche}}_x + N = 0 \\[4pt]
R^{\mathrm{gauche}}_y - T = 0 \\[4pt]
M^{\mathrm{gauche}}_S + M = 0
\end{cases}
$$
et les moments de $N$ et $T$ sur ce point disparaissent parce que les deux droites d’action passent à travers elle. Le système a une solution unique, donc $N$, $T$ et $M$ sont déterminés.

Sur la partie droite, $N$ positif agit à gauche, $T$ vers le haut et $M$ dans le sens horaire. Les mêmes équations donnent $N = R^{\mathrm{droite}}_x$, $T = -R^{\mathrm{droite}}_y$ et $M = M^{\mathrm{droite}}_S$. Les forces extérieures sur les deux parties se combinent pour donner toutes les forces extérieures sur la structure, qui sont en équilibre. Par conséquent, $R^{\mathrm{droite}}_x = -R^{\mathrm{gauche}}_x$, $R^{\mathrm{droite}}_y = -R^{\mathrm{gauche}}_y$ et $M^{\mathrm{droite}}_S = -M^{\mathrm{gauche}}_S$. Les deux parties donnent donc les mêmes résultats internes.
:::
::::

:::osservazione{#regole-pratiche titolo="Équations de calcul pour une poutre horizontale"}
La preuve donne les formules utilisées dans les exercices. Utiliser les forces externes agissant à gauche de la section $S$ donne
$$
N = -R^{\mathrm{gauche}}_x ,
\qquad
T = R^{\mathrm{gauche}}_y ,
\qquad
M = -M^{\mathrm{gauche}}_S ;
$$
et l’utilisation des forces extérieures à sa droite donne
$$
N = R^{\mathrm{droite}}_x ,
\qquad
T = -R^{\mathrm{droite}}_y ,
\qquad
M = M^{\mathrm{droite}}_S .
$$
En mots, en utilisant la partie gauche, l’effort tranchant est égal à la somme des éléments de force verticale, pris comme positif vers le haut. Le moment fléchissant est égal à la somme de leurs moments autour de $S$, pris comme positif *dans le sens horaire*. Par exemple, considérez une poutre sur deux appuis avec une réaction vers le haut $V_A = 8\,\mathrm{kN}$ à $A$ et aucune charge sur le premier $2\,\mathrm{m}$. À une distance de $1.5\,\mathrm{m}$ de $A$, les résultats sont $T = 8\,\mathrm{kN}$ et $M = 8 \cdot 1.5 = 12\,\mathrm{kN\,m}$ parce que $V_A$ produit un moment dans le sens horaire autour de la section.
:::

## Forces ponctuelles

Entre deux points où le chargement change, chaque force ou moment interne est décrit par une seule expression. Ces intervalles sont appelés **segments**, et les diagrammes sont construits un segment à la fois.

::::teorema{#andamento-nei-campi titolo="Variation sur un tronçon uniformément chargé"}
Soit $(a, b)$ soit un segment d’une poutre horizontale ne portant qu’une charge uniforme vers le bas $q$, qui peut être nulle. Soit $N_a$, $T_a$ et $M_a$ être les valeurs immédiatement à droite de $a$. Puis pour $a < x < b$,
$$
N(x) = N_a ,
\qquad
T(x) = T_a - q\,(x - a) ,
\qquad
M(x) = M_a + T_a\,(x - a) - \frac{q\,(x - a)^2}{2} .
$$
Sur les segments déchargés, $T$ est constant et $M$ linéaire. Sur les segments chargés uniformément, $T$ est linéaire et $M$ est parabolique. De plus, la dérivée de $M$ est $T$, donc à chaque point la pente du diagramme $M$ est égale à l’effort tranchant.

:::dimostrazione
Les forces à gauche de la section à $x$ sont celles à gauche de $a$ avec la charge sur le segment de $a$ à $x$. Son résultat $q\,(x - a)$ agit vers le bas à travers le point médian du segment. Le résultat horizontal est inchangé, de sorte que les équations de travail donnent $N$ égal à $N_a$. Le résultat vertical diminue de $q\,(x - a)$, donc $T(x) = T_a - q\,(x - a)$. Pour des moments, utilisez la formule de changement de centre de mouvement du chapitre sur les systèmes de force. Le moment de $x$ des forces à gauche de $a$ est $M^{\mathrm{gauche}}_a - (x - a)\,T_a$. La charge sur le segment a un bras de levier $\dfrac{x - a}{2}$ et un moment dans le sens antihoraire $\dfrac{q\,(x - a)^2}{2}$. La modification du signe selon la règle $M = -M^{\mathrm{gauche}}_S$ donne l’expression de $M(x)$, et la différenciation donne $T(x)$.
:::
::::

::::teorema{#salto-del-taglio titolo="Discontinuité de l’effort tranchant sous une force ponctuelle"}
À la coordination $x_0$, supposons qu’une force concentrée agit avec les composantes $F_x$ et $F_y$. Passer de gauche à droite en travers de $x_0$,
$$
N(x_0^+) - N(x_0^-) = -F_x ,
\qquad
T(x_0^+) - T(x_0^-) = F_y ,
$$
alors que $M$ est continu. Une force verticale vers le bas $F$ abaisse donc le diagramme d’effort tranchant par $F$. Le diagramme $M$ a un **coin** à $x_0$, puisque les deux valeurs d’effort tranchant différentes sont les pentes immédiatement à gauche et à droite.

:::dimostrazione
Les forces à gauche d’une section juste à droite de $x_0$ sont celles à gauche d’une section juste à gauche, plus la force appliquée à $x_0$. Par les équations de travail, $N$ change par $-F_x$ et $T$ par $F_y$. Le moment de la force de point autour d’une section approchant $x_0$ tend vers zéro parce que le bras de levier tend vers zéro. Ainsi, $M$ n’a pas de saut.
:::
::::

:::esempio{titolo="Poutre sur deux appuis sous charge ponctuelle"}
La poutre $AB$ a une longueur $6\,\mathrm{m}$ avec une articulation à $A$ et un rouleau à $B$. À $C$, une distance de $2\,\mathrm{m}$ par rapport à $A$, elle porte la force vers le bas $F = 12\,\mathrm{kN}$. Les réactions sont $H_A = 0$, $V_A = 8\,\mathrm{kN}$ et $V_B = 4\,\mathrm{kN}$, les deux réactions verticales étant ascendantes. Sur le segment $AC$, la seule force à gauche est $V_A$, ce qui donne $T = 8\,\mathrm{kN}$ et $M = 8x$. Sur le segment $CB$, la partie droite est plus simple car elle ne contient que $V_B$, donnant $T = -4\,\mathrm{kN}$ et $M = 4\,(6 - x)$. À $C$ l’effort tranchant tombe par $12\,\mathrm{kN}$, c’est-à-dire par $F$. Le moment fléchissant atteint son maximum $M_C = 16\,\mathrm{kN\,m}$, égal à $\dfrac{F a b}{L}$ avec $a = 2\,\mathrm{m}$, $b = 4\,\mathrm{m}$ et $L = 6\,\mathrm{m}$.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,8;2,0,6,0,-4" segni=1 titolo="Diagramme de l’effort tranchant $T$ ($\mathrm{kN}$)"}

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,8*s;2,0,6,0,-4*s+16" verso=-1 forze="C,0,-1.5,F" titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$)"}
:::

## Charges réparties

Sous une charge répartie, le diagramme du moment fléchissant est courbé, et son maximum se trouve généralement à l’intérieur d’un segment.

:::esempio{titolo="Poutre sur deux appuis sous charge uniforme"}
La poutre $AB$ de longueur $L = 6\,\mathrm{m}$ est simplement supporté aux deux extrémités et porte la charge uniforme $q = 4\,\mathrm{kN/m}$ sur toute sa portée. Par symétrie, $V_A = V_B = \dfrac{qL}{2} = 12\,\mathrm{kN}$. La partie à gauche d’une section à la coordonnée $x$ porte la réaction $V_A$ et charge $q x$ avec le bras moment $\dfrac{x}{2}$, donnant
$$
T(x) = 12 - 4x ,
\qquad
M(x) = 12x - 4x \cdot \frac{x}{2} = 12x - 2x^2 .
$$
L’effort tranchant disparaît à l’échelle médiane, où le moment fléchissant est $M(3) = 18\,\mathrm{kN\,m}$, ou $\dfrac{qL^2}{8}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,-2*s^2+12*s" verso=-1 carichi="A,B,0.6,0.6,q" titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$)"}
:::

:::osservazione{#momento-massimo titolo="Moment maximal au point où l’effort tranchant s’annule"}
Par le résultat pour un segment chargé uniformément, la dérivée de $M$ est $T$. Ainsi, dans un segment, un moment fléchissant extrême se produit à une section où l’effort tranchant disparaît. Un extrémum peut aussi se produire à une limite de segment où l’effort tranchant change de signe par un saut. Pour trouver le moment maximum dans un segment, résolvez $T(x) = 0$ et remplacez la coordonnée résultante en $M(x)$. La relation $\dfrac{dM}{dx} = T$ tient pour toute charge répartie, comme dérivé dans le chapitre sur les équations d’équilibre différentiel pour une poutre.
:::

:::esempio{titolo="Poutre en console sous charge triangulaire"}
Poutre en console $AB$, de la longueur $L = 3\,\mathrm{m}$, est fixé à $A$. Sa charge triangulaire est de $q_0 = 6\,\mathrm{kN/m}$ à $A$ et de zéro à l’extrémité libre $B$. Considérer la partie à droite de la section à $x$, qui ne comporte aucune réaction d’appui. La charge qui s’y trouve forme un triangle de base $3 - x$ et de hauteur $2\,(3 - x)$. Son résultat $(3 - x)^2$ agit vers le bas d’un tiers de la longueur de base de la section. Les équations de travail donnent
$$
T(x) = (3 - x)^2 ,
\qquad
M(x) = -(3 - x)^2 \cdot \frac{3 - x}{3} = -\frac{(3 - x)^3}{3} .
$$
L’effort tranchant est quadratique et le moment fléchissant cubique. À l’encastrement, $T = 9\,\mathrm{kN}$ et $M = -9\,\mathrm{kN\,m}$, avec les fibres supérieures en traction. Les réactions correspondantes sont $V_A = 9\,\mathrm{kN}$ vers le haut et $M_A = 9\,\mathrm{kN\,m}$ dans le sens antihoraire.
:::

## Couples ponctuels et porte-à-faux

::::teorema{#salto-del-momento titolo="Saut du moment fléchissant au droit d’un couple ponctuel"}
Dans la section avec la coordination $x_0$, supposons un couple ponctuel $\mathcal{M}$ agit, positif dans le sens antihoraire. Alors
$$
M(x_0^+) - M(x_0^-) = -\mathcal{M} ,
$$
alors que $N$ et $T$ sont continus. Un couple dans le sens antihoraire réduit la valeur de $M$ par $\mathcal{M}$, tandis qu’un couple dans le sens horaire l’augmente. Les pentes de chaque côté sont d’accord parce que l’effort tranchant est inchangé.

:::dimostrazione
Les forces à gauche d’une section juste à droite de $x_0$ sont celles juste à gauche plus le couple $\mathcal{M}$. Le couple a une force zéro résultant, donc $N$ et $T$ sont inchangés. Son moment est $\mathcal{M}$ sur n’importe quel point. Par la règle $M = -M^{\mathrm{gauche}}_S$ le moment fléchissant change donc de $-\mathcal{M}$.
:::
::::

:::esempio{titolo="Poutre sur deux appuis soumise à un couple"}
La poutre $AB$ de longueur $6\,\mathrm{m}$ est simplement supporté à ses extrémités. À $C$, une distance de $2\,\mathrm{m}$ de $A$, elle porte le couple $\mathcal{M} = 12\,\mathrm{kN\,m}$ dans le sens antihoraire. La prise de moments autour de $B$ donne $V_A = \dfrac{\mathcal{M}}{L} = 2\,\mathrm{kN}$ vers le haut, et l’équilibre de force verticale donne $V_B = -2\,\mathrm{kN}$, ou $2\,\mathrm{kN}$ vers le bas. L’effort tranchant est $2\,\mathrm{kN}$ dans toute la poutre. Le moment fléchissant est $M = 2x$ sur les segments $AC$ et $M = 2x - 12$ sur le segment $CB$. À $C$, il passe de $4\,\mathrm{kN\,m}$ à $-8\,\mathrm{kN\,m}$, et les deux segments linéaires du diagramme sont parallèles.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,2*s;2,0,6,0,2*s-8" verso=-1 coppie="C,1,ℳ" titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$)"}
:::

:::esempio{titolo="Poutre avec porte-à-faux"}
La poutre $AC$, de longueur $6\,\mathrm{m}$, a une articulation à $A$ et un rouleau à $B$ à une distance de $4\,\mathrm{m}$ de $A$. Le segment $BC$ est un **porte-à-faux**. Charge uniforme $q = 3\,\mathrm{kN/m}$ agit sur $AB$ et la force vers le bas $F = 4\,\mathrm{kN}$ agit sur la partie libre $C$. L’équilibre des moments autour de $A$ donne $4\,V_B - 12 \cdot 2 - 4 \cdot 6 = 0$, donc $V_B = 12\,\mathrm{kN}$, et l’équilibre vertical donne $V_A = 4\,\mathrm{kN}$. Les deux réactions agissent vers le haut. Sur le segment $AB$,
$$
T(x) = 4 - 3x ,
\qquad
M(x) = 4x - \frac{3x^2}{2} ;
$$
pendant que sur le porte-à-faux, l’utilisation de la partie droite donne $T = 4\,\mathrm{kN}$ et $M = -4\,(6 - x)$. A $B$, l’effort tranchant augmente de $12\,\mathrm{kN}$, ou $V_B$, et le moment est égal à $-8\,\mathrm{kN\,m}$. L’effort tranchant disparaît à $x = \dfrac{4}{3}\,\mathrm{m}$, où le moment positif atteint son maximum de $\dfrac{8}{3}\,\mathrm{kN\,m} \approx 2.67\,\mathrm{kN\,m}$. Le porte-à-faux rend le moment sur l’appui négatif et met les fibres supérieures en traction.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-1.5*s^2+4*s;4,0,6,0,4*s-8" verso=-1 titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$)"}
:::

## Poutres Gerber

Dans une poutre Gerber, les réactions et les forces de articulations internes peuvent être trouvées en séparant la poutre en segments, comme dans le chapitre sur les structures composées. Une fois les réactions connues, la poutre peut être analysé comme un seul assemblage continu.

:::osservazione{#cerniera-interna titolo="Moment fléchissant nul au droit d’une articulation interne"}
Une articulation interne transmet les forces $X_C$ et $Y_C$ entre les deux segments, mais pas de couple. Le moment fléchissant à l’articulation est le moment transmis entre les segments, donc il est zéro, $M_C = 0$. Si aucune force concentrée n’agit à l’articulation, $N$ et $T$ sont continus, et le diagramme du moment passe à travers l’articulation sans saut ni coin. La condition $M_C = 0$ fournit également un contrôle numérique.
:::

:::esempio{titolo="Poutre Gerber sous charge uniforme"}
La poutre $AB$, de longueur $6\,\mathrm{m}$, est fixé à $A$, a une articulation interne à $C$ à une distance de $2\,\mathrm{m}$ de $A$, et repose sur un rouleau à $B$. Charge uniforme $q = 2\,\mathrm{kN/m}$ agit sur l’ensemble de la poutre. Le segment $CB$, pris en charge aux $C$ et $B$, porte $8\,\mathrm{kN}$, donc $V_B = 4\,\mathrm{kN}$ et le segment $CB$ portent sur le segment $AC$ avec une force de $4\,\mathrm{kN}$. Pour l’ensemble de la poutre, l’équilibre donne $V_A = 8\,\mathrm{kN}$ vers le haut et $M_A = 12\,\mathrm{kN\,m}$ dans le sens antihoraire. Utiliser la partie à gauche d’une section à $x$ donne
$$
T(x) = 8 - 2x ,
\qquad
M(x) = -12 + 8x - x^2 ,
$$
une seule expression sur l’ensemble de la poutre, car la charge répartie est la même tout au long. Le moment disparaît à l’articulation $C$ et atteint son maximum positif $4\,\mathrm{kN\,m}$ à $x = 4\,\mathrm{m}$, où $T = 0$.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" cerniere="C" diagramma="0,0,2,0,-s^2+8*s-12;2,0,6,0,-s^2+4*s" verso=-1 titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$)"}
:::

## Portiques à barres verticales et inclinées

Les éléments d’un portique tournent dans différentes directions, de sorte que *gauche*, *droite*, *ci-dessus* et *ci-dessous* doivent être interprétés par rapport à l’élément individuel.

:::definizione{#fibre-di-riferimento titolo="Orientation des barres et fibres de référence"}
Choisir un **orientation** pour chaque élément du portique pour définir la coordonnée $s$ le long de son axe. Attrapez les **fibres de référence** sur la droite en regardant dans cette direction. Faites tourner le croquis jusqu’à ce que l’élément tourne horizontalement de gauche à droite. Les fibres écloses sont alors au bas, et la convention horizontale de signalisation de poutre et les équations de travail s’appliquent : $M > 0$ met les fibres écloses en traction et $T > 0$ tend à tourner l’élément dans le sens horaire. La convention de force axiale est indépendante de l’orientation : $N > 0$ indique la traction.

Pour un portique, l’orientation habituelle suit la structure d’une base à l’autre : vers le haut de la colonne de gauche, en passant par la poutre et en bas de la colonne de droite. Les fibres écloses sont alors à l’intérieur dans tout le portique. Comme pour une poutre, le diagramme $M$ est dessiné du côté traction.
:::

:::osservazione{#aste-inclinate titolo="Composantes parallèle et perpendiculaire à une barre"}
Considérer un élément faisant un angle $\alpha$ avec l’axe $x$, orienté le long du vecteur $\hat{t} = (\cos\alpha, \sin\alpha)$ de l’unité. Soit $\hat{n} = (-\sin\alpha, \cos\alpha)$ soit le vecteur unitaire obtenu en tournant ce vecteur $90^\circ$ dans le sens antihoraire. Les équations de travail deviennent
$$
N = -\big( R^{\mathrm{gauche}}_x \cos\alpha + R^{\mathrm{gauche}}_y \sin\alpha \big) ,
\qquad
T = -R^{\mathrm{gauche}}_x \sin\alpha + R^{\mathrm{gauche}}_y \cos\alpha ,
\qquad
M = -M^{\mathrm{gauche}}_S ,
$$
où *gauche* indique la partie précédant la section dans la direction choisie. À $\alpha = 0$, nous récupérons les équations de poutre horizontale. Pour une colonne orientée de bas en haut, avec $\alpha = 90^\circ$, les relations sont $N = -R^{\mathrm{gauche}}_y$ et $T = -R^{\mathrm{gauche}}_x$. Une force verticale sur un élément incliné contribue ainsi à la fois à l’effort normal et à l’effort tranchant.
:::

::::teorema{#nodo-rigido titolo="Continuité du moment à un nœud rigide"}
Considérer une articulation rigide reliant deux éléments orientés successivement, les fibres de référence étant écloses à droite de cette orientation sur les deux éléments. Supposons au maximum qu’une force concentrée agisse à l’articulation. Le moment fléchissant à la fin du premier élément est alors égal à celui au début du second. Si un couple $\mathcal{M}$ est également appliqué dans le sens antihoraire, le moment fléchissant change de $-\mathcal{M}$, tout comme dans une poutre droite.

Pour un portique orienté d’une base à l’autre, le diagramme $M$ reste donc du même côté qu’il traverse de la colonne à la poutre. Si les fibres intérieures de la colonne sont en traction, les fibres intérieures de la poutre sont également en traction.

:::dimostrazione
Isoler la portion entre une section du premier élément et une section du second, chacune à une distance de $\varepsilon$ de l’articulation. La première section est une face gauche dans la direction choisie, avec un moment dans le sens horaire $M_1$. La seconde est une face droite, avec un moment dans le sens antihoraire $M_2$. L’équilibre des moments autour de l’articulation donne $M_2 - M_1$ plus les moments des forces sur les deux faces et de toute force appliquée à l’articulation, tous égaux à zéro. Ces forces ont des bras de levier de au plus $\varepsilon$, de sorte que $\varepsilon \to 0$ nous obtenons $M_2 = M_1$. Avec un couple de $\mathcal{M}$ à l’articulation, l’équation devient $M_2 - M_1 + \mathcal{M} = 0$.
:::
::::

:::esempio{titolo="Portique soumis à une force horizontale"}
Le portique $ABCD$ comporte des colonnes $AB$ et $DC$ de hauteur $4\,\mathrm{m}$ et une traverse $BC$ de longueur $4\,\mathrm{m}$. Il a une articulation à $A$ et un rouleau à $D$ et porte à $B$ une force horizontale $F = 6\,\mathrm{kN}$ à droite. Les réactions sont $H_A = -6\,\mathrm{kN}$, $6\,\mathrm{kN}$ vers la gauche, $V_A = -6\,\mathrm{kN}$, $6\,\mathrm{kN}$ vers le bas et $V_D = 6\,\mathrm{kN}$ vers le haut. Orienter le cadre de $A$ à $D$, les fibres de référence étant écloses à l’intérieur.

- Colonne $AB$, avec $s$ mesuré à partir de $A$. La partie précédant la section porte $H_A$ avec le bras de levier $s$, donnant $M = 6s$, un moment positif qui met les fibres intérieures en traction. Les autres résultats sont $N = 6\,\mathrm{kN}$ en traction et $T = 6\,\mathrm{kN}$.
- Poutre de croisement $BC$, avec $s$ mesuré à partir de $B$. La partie qui suit ne porte que $V_D$, donnant $M = 6\,(4 - s)$, de $24\,\mathrm{kN\,m}$ à $B$ à zéro à $C$. Les autres résultats sont $T = -6\,\mathrm{kN}$ et $N = 0$.
- Colonne $CD$. La force $V_D$ agit le long de l’axe, donc $M = 0$, $T = 0$ et $N = -6\,\mathrm{kN}$, avec la colonne en compression.

À $B$, le moment fléchissant est $24\,\mathrm{kN\,m}$ en haut de la colonne et au début de la poutre de croisement. Les fibres intérieures sont en traction dans les deux éléments, comme l’exige le théorème à nœud rigide.

::struttura{nodi="A,0,0;B,0,4;C,4,4;D,4,0" aste="A-B;B-C;C-D" vincoli="A,cerniera;D,carrello" diagramma="0,0,0,4,6*s;0,4,4,4,-6*s+24;4,4,4,0,0" verso=-1 scala=0.025 numeri=0 etichette="-0.35,3.7,24" titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$)"}
:::

## Arc à trois articulations

Une arche à trois articulations avec des segments droits peut être analysée comme un portique. La poussée horizontale trouvée dans le chapitre sur les structures composées compresse la traverse et produit des moments opposés à ceux d’une poutre sur deux appuis.

:::osservazione{#asta-tra-due-cerniere titolo="Barre non chargée entre deux articulations"}
Considérer un élément droit articulé au reste de la structure aux deux extrémités, sans charge sur sa longueur. L’élément est en équilibre sous les deux seules forces d’articulation. Ces forces sont donc égales et opposées et agissent le long de la droite reliant les articulations, qui coïncide avec l’axe de la membrure. Ainsi, à chaque section $T = 0$, $M = 0$ et $N$ est constante. L’élément agit comme élément de deux forces. Dans une arche à trois articulations composée de deux éléments de droite de ce type, avec une seule force appliquée à la couronne, les deux éléments satisfont à ces conditions et ne portent que la compression.
:::

:::esempio{titolo="Portique à trois articulations sous charge uniforme"}
Le portique est articulé aux bases $A$ et $B$. Les colonnes $AD$ et $BE$ ont une hauteur $4\,\mathrm{m}$, et la poutre de croisement $DE$ de longueur $6\,\mathrm{m}$ a une articulation interne $C$ à l’échelle médiane. Charge uniforme $q = 4\,\mathrm{kN/m}$ agit sur la poutre de croisement. Par symétrie, $V_A = V_B = 12\,\mathrm{kN}$. L’annulation du moment en $C$ pour la partie gauche donne une poussée $H_A = \dfrac{9}{2}\,\mathrm{kN}$ vers la droite. L’équilibre des forces horizontales donne $H_B = -\dfrac{9}{2}\,\mathrm{kN}$, vers la gauche. Orienter le portique de $A$ à $B$ avec les fibres intérieures écloses.

- Colonne $AD$ : $M = -\dfrac{9}{2}\,s$, donc les fibres extérieures sont en traction et à $D$ le moment est $M = -18\,\mathrm{kN\,m}$. Les autres résultats sont $N = -12\,\mathrm{kN}$.
- Poutre de croisement $DE$, avec $s$ mesuré à partir de $D$ : $M = -18 + 12s - 2s^2$, qui disparaît à $C$ pour $s = 3\,\mathrm{m}$ et retourne à $-18\,\mathrm{kN\,m}$ à $E$. L’effort normal est de $N = -\dfrac{9}{2}\,\mathrm{kN}$, donc la poussée met la poutre de croisement en compression.
- Colonne $EB$ : par symétrie, $M$ varie de $-18\,\mathrm{kN\,m}$ à $E$ à zéro à $B$.

Sans la poussée, la poutre de croisement agirait comme une poutre sur deux appuis avec un moment maximum $\dfrac{qL^2}{8} = 18\,\mathrm{kN\,m}$ à l’échelle médiane. La poussée déplace le diagramme vers les fibres extérieures et réduit le moment à zéro à l’articulation $C$.

::struttura{nodi="A,0,0;D,0,4;C,3,4;E,6,4;B,6,0" aste="A-D;D-E;E-B" vincoli="A,cerniera;B,cerniera" cerniere="C" diagramma="0,0,0,4,-4.5*s;0,4,3,4,-2*s^2+12*s-18;3,4,6,4,-2*s^2;6,4,6,0,4.5*s-18" verso=-1 titolo="Diagramme du moment fléchissant $M$ ($\mathrm{kN\,m}$)"}
:::
