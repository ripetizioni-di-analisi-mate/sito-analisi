---
titolo: "Vecteurs, composantes et produits"
sommario: "Représenter des vecteurs, calculer leurs composantes et leur résultante et utiliser les produits scalaires et vectoriel pour résoudre des problèmes de physique."
---

## Grandeurs scalaires et vectorielles

:::definizione{#scalari titolo="Scalaires et vecteurs"}
Une **grandeur scalaire** est décrite par une valeur et, au besoin, une unité. Par exemple, la masse d’un objet peut être donnée sous la forme de $2\,\mathrm{kg}$. Une **grandeur vectorielle** précise également une direction et un sens le long de cette direction. Un déplacement de $2\,\mathrm{m}$ vers l’est diffère d’un déplacement de $2\,\mathrm{m}$ vers l’ouest, même si les deux déplacements ont la même norme. Tous deux sont dirigés suivant la droite est-ouest. Leur sens distingue les deux façons de parcourir cette droite.

On représente un vecteur par un segment orienté. L’origine de la flèche marque le point de départ et sa pointe indique le sens. La **norme** est la longueur de la flèche à l’échelle choisie. Des flèches parallèles de même longueur pointant de la même manière représentent le même vecteur libre, même si leurs queues sont à différents points. Pour une force appliquée à un corps rigide, le point d’application est important lors du calcul de son effet de rotation.
:::

:::esempio{titolo="Déplacement et distance parcourue"}
Une personne voyage de $P$ à $Q$, se déplaçant de $3\,\mathrm{m}$ à l’est, puis de $Q$ à $R$, se déplaçant de $4\,\mathrm{m}$ à l’ouest. Les axes positifs $x$ et $y$ pointent respectivement vers l’est et le nord. La distance parcourue est $3\,\mathrm{m}+4\,\mathrm{m}=7\,\mathrm{m}$. Le déplacement total est représenté par la flèche de $P$ à $R$. Les deux déplacements suivant les axes valent $3$ et $4\,\mathrm{m}$. La norme du déplacement total vaut donc
$$
|\vec s|=\sqrt{(3\,\mathrm{m})^2+(4\,\mathrm{m})^2}
=5\,\mathrm{m}.
$$
La distance parcourue dépend du chemin. Le déplacement dépend uniquement des positions initiale et finale. Quelqu’un qui atteint $R$ le long d’une droite de $P$ a le même déplacement total et voyage une distance de $5\,\mathrm{m}$.

::grafico{uguale=1 xmin=-1.1 xmax=4.8 ymin=-1.3 ymax=5.4 vettori="0,0,3,0;3,0,3,4;0,0,3,4" punti="0,0,pieno;3,0,pieno;3,4,pieno,R" etichette="-0.45,0.35,P;3.2,0.25,Q;1.3,-0.6,3 m;3.24,2,4 m" titolo="Le trajet suit les deux côtés de l’angle droit du triangle. La flèche de $P$ à $R$ représente le déplacement."}
:::

:::osservazione{titolo="Vecteur nul"}
Un chemin qui se termine là où il a commencé a déplacement $\vec 0$. Le vecteur nul a une norme zéro. Tous ses composants sont zéro, donc sa direction est indéfinie. Il peut être ajouté à d’autres vecteurs parce que l’addition est effectuée composante par composante, même lorsque tous les composantes d’un terme sont nuls.
:::

:::esempio{titolo="Coordonnées et choix du repère"}
Un ascenseur monte $4\,\mathrm{m}$. Si l’axe vertical pointe vers le haut, la composante de déplacement est $+4\,\mathrm{m}$. Si le même axe pointe vers le bas, la composante est $-4\,\mathrm{m}$. Dans les deux cas, la flèche représente le même déplacement dans l’espace. Seule la description a changé. Le cadre de référence doit donc être choisi avant d’attribuer des signaux. Lorsque deux observations utilisent des axes pointant dans des directions opposées, exprimer les deux dans le même cadre avant de comparer leurs composants.
:::

## Coordonnées, composantes et norme

:::definizione{#componenti titolo="Composantes suivant les axes cartésiens"}
Choisir deux axes perpendiculaires avec la même échelle de longueur, et traduisez la queue d’un vecteur libre à l’origine. Les coordonnées de sa tête sont ses **Composantes cartésiennes**. Pour $\vec A=(A_x,A_y)$, $A_x$ est le déplacement signé le long de $x$, et $A_y$ est le déplacement signé le long de $y$. Une composante négative est orientée dans le sens opposé au sens positif de son axe. Dans trois dimensions, ajouter $A_z$ le long d’un troisième axe perpendiculaire aux deux autres.

Si la flèche passe de $P=(x_P,y_P)$ à $Q=(x_Q,y_Q)$, ses composants sont les changements dans les coordonnées :
$$
\overrightarrow{PQ}=(x_Q-x_P,\;y_Q-y_P).
$$
Par exemple, passer de $P=(2,1)\,\mathrm{m}$ à $Q=(-1,5)\,\mathrm{m}$ donne $\overrightarrow{PQ}=(-3,4)\,\mathrm{m}$. Toujours soustraire la coordonnée de l’origine de la flèche de celle de sa pointe. Permuter les deux points inverse le signe des deux composantes.
:::

:::definizione{#modulo titolo="Norme déduite des composantes"}
La **norme** d’un vecteur du plan se déduit du théorème de Pythagore. Les longueurs des deux côtés de l’angle droit sont les valeurs absolues des composantes, donc $|\vec A|=\sqrt{A_x^2+A_y^2}$. Dans l’espace, appliquer d’abord le théorème dans le plan $xy$, puis au triangle rectangle dont les côtés de l’angle droit mesurent la norme de la projection sur ce plan et $|A_z|$. Cela donne
$$
|\vec A|=\sqrt{A_x^2+A_y^2+A_z^2}.
$$
Pour $\vec A=(-3,4)\,\mathrm{m}$, la norme vaut $5\,\mathrm{m}$ même si la première composante est négative. Le signe donne le sens suivant l’axe, tandis que le carré mesure la contribution de la composante au calcul de la norme.

::grafico{uguale=1 xmin=-4.7 xmax=2 ymin=-1.3 ymax=5.4 vettori="0,0,-3,4,A" segmenti="-3,0,-3,4;0,4,-3,4" punti="-3,4,pieno" etichette="-3.5,-0.66,−3;0.2,4.2,4" titolo="Les projections sur les axes donnent les composantes $-3$ et $4$. La norme du vecteur vaut $5$."}
:::

:::esempio{titolo="Composantes déduites de la norme et de l’angle"}
Considérons un vecteur non nul de norme $A=|\vec A|$. L’angle $\theta$ se mesure dans le sens trigonométrique à partir du demi-axe positif des $x$. La trigonométrie donne $A_x=A\cos\theta$ et $A_y=A\sin\theta$. Un vecteur de norme $6\,\mathrm{N}$ à un angle de $120^\circ$ se trouve dans le second quadrant, de sorte que sa composante horizontale est négative et sa composante verticale positive.
$$
\begin{aligned}
A_x&=6\,\mathrm{N}\cdot\left(-\frac12\right)
=-3\,\mathrm{N}\\[6pt]
A_y&=6\,\mathrm{N}\cdot\frac{\sqrt3}{2}
=3\sqrt3\,\mathrm{N}.
\end{aligned}
$$
La vérification de la norme donne $\sqrt{9+27}\,\mathrm{N}=6\,\mathrm{N}$. Si les composantes sont connus et que l’angle est requis, le rapport $\dfrac{A_y}{A_x}$ ne donne la tangente que lorsque $A_x\ne 0$. Utiliser les signes des deux composantes pour identifier le quadrant, puisque les angles différents par $180^\circ$ ont la même tangente.
:::

:::esempio{titolo="Déplacement en trois dimensions"}
Une sonde se déplace de la position $(1,2,3)\,\mathrm{m}$ à la position $(3,1,5)\,\mathrm{m}$. La soustraction des coordonnées initiales des coordonnées finales donne le déplacement $(2,-1,2)\,\mathrm{m}$. Sa projection sur le plan $xy$ a une norme $\sqrt{2^2+(-1)^2}\,\mathrm{m}=\sqrt5\,\mathrm{m}$. Le déplacement total a une norme $\sqrt{5+2^2}\,\mathrm{m}=3\,\mathrm{m}$. Ces valeurs diffèrent parce que la hauteur change. Si les trois autres coordonnées des deux positions étaient égales, la composante verticale serait nulle et la projection sur le plan aurait la même norme que le déplacement.
:::

## Addition et soustraction

:::osservazione{#somma titolo="Addition par composantes et relation de Chasles"}
Un déplacement $\vec A$ suivi d’un déplacement $\vec B$ donne deux déplacements successifs sur chaque axe. Les changements de coordonnées ajoutent, donc
$$
\vec A+\vec B=(A_x+B_x,\;A_y+B_y)
$$
Dans le plan. Le même calcul s’applique à la troisième composante dans l’espace. Dans le diagramme, placer la queue de $\vec B$ à la tête de $\vec A$. Le résultat court de la queue initiale à la tête finale. Comme l’ajout de composants est commutatif, faire les déplacements dans l’ordre inverse donne le même paramètre.

Soit $\vec A=(3,1)$ et $\vec B=(-1,2)$. Les composantes de la somme sont $3-1=2$ et $1+2=3$, donc $\vec A+\vec B=(2,3)$. Dans la figure, la flèche représentant $\vec B$ a sa queue à $(3,1)$, mais ses composants sont toujours $(-1,2)$.

::grafico{uguale=1 xmin=-1.2 xmax=5.2 ymin=-1.1 ymax=4.5 vettori="0,0,3,1,A;3,1,2,3,B;0,0,2,3" punti="3,1;2,3" etichette="0.56,1.68,R" titolo="Le résultat $R$ complète la construction tête-à-tête pour $A=(3,1)$ et $B=(-1,2)$."}
:::

:::osservazione{titolo="Soustraction et sens du vecteur opposé"}
Le vecteur $-\vec B$ a des composantes $(-B_x,-B_y)$. Pour les $\vec B$ non nul, il a la même norme et se trouve le long de la même droite, pointant dans la direction opposée. La différence $\vec A-\vec B$ est la somme $\vec A+(-\vec B)$. Si les deux vecteurs partagent une queue, la différence va de la tête de $\vec B$ à la tête de $\vec A$. Son négatif, $\vec B-\vec A$, court le même segment dans la direction opposée.

Avec $\vec A=(3,1)$ et $\vec B=(-1,2)$, nous avons $\vec A-\vec B=(4,-1)$. La première composante augmente parce qu’une valeur négative est soustraite. La seconde devient négative parce que la composante correspondante de $\vec B$ dépasse celle de $\vec A$.
:::

:::esempio{titolo="Résultante de deux forces"}
Deux forces avec les composantes $(4,2)\,\mathrm{N}$ et $(-1,-6)\,\mathrm{N}$ agissent sur une particule. Le signe négatif de la deuxième composante de la seconde force indique sa direction le long de $-y$. Ajout des forces donne
$$
\begin{aligned}
\vec F_{\mathrm{ris}}&=(4-1,\;2-6)\,\mathrm{N}=(3,-4)\,\mathrm{N}\\[6pt]
|\vec F_{\mathrm{ris}}|&=\sqrt{3^2+(-4)^2}\,\mathrm{N}=5\,\mathrm{N}.
\end{aligned}
$$
Calculer la norme à partir du résultat. La somme des intensités des forces ne donnerait la norme de la résultante que si les forces étaient parallèles et de même sens.
:::

:::esempio{titolo="Force qui annule une résultante"}
Une particule est soumise aux forces $\vec F_1=(2,-3)\,\mathrm{N}$ et $\vec F_2=(1,5)\,\mathrm{N}$. Leur résultat est $(3,2)\,\mathrm{N}$. Pour que la force totale soit nulle, une troisième force doit annuler les deux composantes du résultat. La troisième force a donc les composantes $(-3,-2)\,\mathrm{N}$. Pour vérifier, ajoutez tous les composantes horizontaux et tous les composantes verticaux. Cela donne $(2+1-3,-3+5-2)\,\mathrm{N}=(0,0)\,\mathrm{N}$. Dans un plan, la force zéro nette impose deux conditions simultanées. Si seul la composante horizontal s’annule, une force de filet vertical reste.
:::

## Multiples scalaires et vecteurs unitaires

:::definizione{#versori titolo="Multiplication par un scalaire et normalisation"}
Pour un nombre réel $k$, le produit $k\vec A$ se trouve en multipliant chaque composant par $k$. Sa norme est de $|k||\vec A|$ parce que chaque composant carré contient le facteur $k^2$. Pour $\vec A\ne\vec 0$, la direction reste la même si $k>0$ et inverse si $k<0$. Avec $k=0$, le résultat est le vecteur nul.

Un **vecteur unitaire** est un vecteur de norme 1. $\vec A\ne\vec0$, le vecteur $\widehat A$ d’unité pointant dans la direction de $\vec A$ est
$$
\widehat A=\frac{\vec A}{|\vec A|}.
$$
Le diviseur est positif, donc la division préserve la direction du vecteur. La nouvella norme est $\dfrac{|\vec A|}{|\vec A|}=1$. Si les composantes de $\vec A$ ont des unités, les mêmes unités apparaissent à la fois dans le numérateur et le dénominateur. Les composantes du vecteur unitaire sont donc sans dimension.
:::

:::esempio{titolo="Direction et norme imposées"}
Le vecteur $\vec A=(3,-4)$ a une norme $5$. Le vecteur de l’unité dans la direction de $\vec A$ est
$$
\widehat A=\left(\frac35,-\frac45\right).
$$
Pour obtenir une force d’intensité $10\,\mathrm{N}$ dans la direction opposée, multipliez le vecteur unitaire par $-10\,\mathrm{N}$. Cela donne
$$
\vec F=(-6,8)\,\mathrm{N}.
$$
La première composante est maintenant négative et la seconde positive. La norme est $\sqrt{36+64}\,\mathrm{N}=10\,\mathrm{N}$.

::grafico{uguale=1 xmin=-7.5 xmax=5.1 ymin=-5.5 ymax=9.4 vettori="0,0,3,-4,A;0,0,-6,8,F" punti="3,-4;-6,8" titolo="Les deux vecteurs ont la même droite support et des sens opposés."}
:::

:::osservazione{titolo="Vecteurs unitaires des axes"}
L’unité cartésienne vectorielle $\hat\imath=(1,0,0)$, $\hat\jmath=(0,1,0)$ et $\hat k=(0,0,1)$ point dans les trois directions d’axe positif. Tout vecteur dans l’espace peut être écrit sous la forme de $A_x\hat\imath+A_y\hat\jmath+A_z\hat k$. Dans le plan $xy$, le coefficient de $\hat k$ est zéro. Cette notation indique clairement quel axe appartient à chaque composant. Par exemple, $(2,-3,0)\,\mathrm{m}$ signifie $2\,\mathrm{m}$ le long de $\hat\imath$ et $-3\,\mathrm{m}$ le long de $\hat\jmath$.
:::

:::osservazione{titolo="Comparaison de deux vecteurs parallèles"}
Deux vecteurs non nuls sont parallèles si l’un est un multiple scalaire de l’autre. Par exemple, $\vec A=(2,6)$ et $\vec B=(-1,-3)$ satisfont à $\vec B=-\dfrac12\vec A$. Ils pointent dans des directions opposées parce que le facteur est négatif. Cette relation peut être vérifiée même lorsqu’un composant est zéro. Pour $\vec U=(0,4)$ et $\vec V=(0,8)$, le facteur $2$ fonctionne parce qu’il prend les deux composantes de $\vec U$ pour les composantes correspondants de $\vec V$. La recherche d’un facteur commun évite la division par zéro.
:::

## Produit scalaire et projection

:::definizione{#scalare titolo="Produit scalaire"}
Pour calculer le **produit scalaire**, multipliez les composantes correspondants et ajoutez les produits. En trois dimensions,
$$
\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z.
$$
Dans le plan, le troisième terme est zéro. Le résultat est un scalaire dont l’unité est le produit des unités des deux vecteurs. Si les deux vecteurs sont non nul et que $\theta$ indique l’angle entre eux, mesuré entre $0$ et $180^\circ$, alors
$$
\vec A\cdot\vec B=|\vec A|\,|\vec B|\cos\theta.
$$
Les deux expressions donnent le même nombre. En effet, la somme des carrés des composantes de la différence $\vec A-\vec B$ est $|\vec A|^2+|\vec B|^2-2\vec A\cdot\vec B$. La loi des cosinus donne la même expression avec le terme final $-2|\vec A||\vec B|\cos\theta$. L’équation des deux expressions donne la formule géométrique.
:::

:::esempio{titolo="Condition d’orthogonalité"}
Soit $\vec A=(1,-2)$ et $\vec B=(4,2)$. Leur produit scalaire est
$$
\vec A\cdot\vec B=1\cdot4+(-2)\cdot2=0.
$$
Les deux normes sont positives, donc la formule géométrique donne $\cos\theta=0$. Dans l’image des angles entre deux vecteurs, cela se produit à $90^\circ$. Le produit scalaire teste donc la perpendiculaire sans trouver l’angle de chaque vecteur par rapport à l’axe $x$.
:::

:::definizione{#proiezioni titolo="Projection scalaire algébrique"}
Étant donné $\vec B\ne\vec 0$, la **projection scalaire** de $\vec A$ dans la direction de $\vec B$ est $\vec A\cdot\widehat B$. La projection vectorielle est $(\vec A\cdot\widehat B)\widehat B$. La première est un nombres relatifs, tandis que la seconde est un vecteur le long de la droite de $\vec B$. Pour $\vec B=(4,0)$, le vecteur unitaire est $(1,0)$. Le vecteur $\vec A=(-2,3)$ a donc une projection scalaire $-2$ et une projection vectorielle $(-2,0)$. Le signe négatif indique une direction opposée à $\vec B$.

::grafico{uguale=1 xmin=-3.7 xmax=5.5 ymin=-1.5 ymax=4.6 vettori="0,0,-2,3,A;0,0,4,0,B;0,-0.32,-2,-0.32" segmenti="-2,0,-2,3" punti="-2,0;-2,3" etichette="-2.95,-0.8,−2" titolo="La projection de $A$ dans la direction de $B$ est négative parce que le pied de la perpendiculaire a une coordonnée horizontale $-2$."}
:::

::::teorema{#scomposizione titolo="Décomposition d’un vecteur suivant une direction choisie"}
Soit $\vec B\ne\vec0$, et soit $\widehat B$ son vecteur unitaire. Chaque vecteur $\vec A$ peut être écrit comme la somme $\vec A=\vec A_{\parallel}+\vec A_{\perp}$, avec
$$
\vec A_{\parallel}=(\vec A\cdot\widehat B)\,\widehat B,
\qquad
\vec A_{\perp}=\vec A-\vec A_{\parallel}.
$$
Nous avons $\vec A_{\perp}\cdot\vec B=0$, donc $\vec A_{\perp}$, quand non nul, est perpendiculaire à $\vec B$. Cette décomposition du poids d’un objet posé sur un plan incliné donne une composante parallèle au plan et une autre perpendiculaire au plan. Pour $\vec A=(1,3)$ et $\vec B=(2,0)$, nous avons $\widehat B=(1,0)$, donc $\vec A_{\parallel}=(1,0)$ et $\vec A_{\perp}=(0,3)$.

:::dimostrazione
Prendre le produit scalaire de $\vec A_{\perp}$ avec $\widehat B$. Le vecteur unitaire a norme 1, donc $\widehat B\cdot\widehat B=1$. La propriété distributive du produit scalaire donne
$$
\begin{aligned}
\vec A_{\perp}\cdot\widehat B
&=\vec A\cdot\widehat B-(\vec A\cdot\widehat B)\,(\widehat B\cdot\widehat B)\\[6pt]
&=\vec A\cdot\widehat B-\vec A\cdot\widehat B=0.
\end{aligned}
$$
Comme $\vec B=|\vec B|\,\widehat B$, $\vec A_{\perp}\cdot\vec B=|\vec B|\,(\vec A_{\perp}\cdot\widehat B)$ est également zéro.
:::
::::

:::esempio{titolo="Déterminer l’angle à partir des composantes"}
Les vecteurs $\vec A=(2,0)$ et $\vec B=(1,\sqrt3)$ ont tous deux une norme $2$. Leur produit scalaire est $2$, donc
$$
\cos\theta=\frac{2}{2\cdot2}=\frac12.
$$
L’angle entre les vecteurs se situe entre zéro et 180 degrés, donc $\theta=60^\circ$. Il est aigu parce que le produit scalaire est positif. Pour les vecteurs non collinéaires, un produit scalaire négatif donne un angle de cosinus et un angle obtus négatifs. La vérification du signe est utile pour comparer la réponse d’une calculatrice en radians avec un diagramme en degrés.
:::

::::teorema{#modulo-somma titolo="Norme de la somme de deux vecteurs"}
Pour deux vecteurs $\vec A$ et $\vec B$,
$$
|\vec A+\vec B|^2=|\vec A|^2+|\vec B|^2+2\,\vec A\cdot\vec B.
$$
Si les deux vecteurs sont non nul et $\theta$ est l’angle entre eux, leur produit scalaire double est $2|\vec A|\,|\vec B|\cos\theta$. Pour $\theta=90^\circ$, ce terme s’annule et la formule se réduit au théorème pythagore. La formule donne la norme de la résultante de deux forces à partir de leur norme et de l’angle entre elles, sans avoir à calculer leurs composantes. Par exemple, deux forces de $3\,\mathrm{N}$ et $5\,\mathrm{N}$ à un angle de $60^\circ$ ont un résultat de norme
$$
|\vec F_{\mathrm{ris}}|
=\sqrt{9+25+2\cdot3\cdot5\cdot\frac12}\,\mathrm{N}
=\sqrt{49}\,\mathrm{N}=7\,\mathrm{N}.
$$

:::dimostrazione
Écrire le carré de la norme comme produit scalaire d’un vecteur avec lui-même. Pour chaque vecteur $\vec V$ nous avons $\vec V\cdot\vec V=V_x^2+V_y^2+V_z^2=|\vec V|^2$. Appliquer cette identité à $\vec V=\vec A+\vec B$ et utiliser la propriété distributive, qui suit de la formule de composante :
$$
\begin{aligned}
|\vec A+\vec B|^2&=(\vec A+\vec B)\cdot(\vec A+\vec B)\\[6pt]
&=\vec A\cdot\vec A+\vec A\cdot\vec B+\vec B\cdot\vec A+\vec B\cdot\vec B.
\end{aligned}
$$
Le produit scalaire est commutatif parce que $A_xB_x=B_xA_x$, et il en est de même pour les autres composants. Les deux termes intermédiaires sont donc égaux et s’additionnent à $2\,\vec A\cdot\vec B$. Comme $\vec A\cdot\vec A=|\vec A|^2$ et $\vec B\cdot\vec B=|\vec B|^2$, le résultat est le suivant. La deuxième expression pour le produit scalaire double découle de la formule géométrique du produit scalaire.
:::
::::

:::esempio{titolo="Composante suivant une direction oblique"}
Soit $\vec A=(7,1)$ et $\vec B=(3,4)$. La norme de $\vec B$ est $5$, donc le vecteur unitaire est $\left(\dfrac35,\dfrac45\right)$. La projection scalaire est
$$
\vec A\cdot\widehat B
=7\cdot\frac35+1\cdot\frac45
=5.
$$
La projection vectorielle est donc $5\widehat B=(3,4)$. La soustraire de $\vec A$ laisse $(4,-3)$. Le produit scalaire de ce reste avec $\vec B$ est $4\cdot3+(-3)\cdot4=0$, donc le reste est perpendiculaire à la direction choisie. Tout vecteur peut être résolu de cette façon par rapport à une direction donnée. Une composante est parallèle à la direction et l’autre lui est perpendiculaire. La première composante de la force est celle qui contribue au travail, puisque la seconde a zéro point produit avec le déplacement.
:::

## Travail d’une force constante

:::osservazione{#lavoro titolo="Composante de la force suivant le déplacement"}
Pour une force constante $\vec F$ et un déplacement $\vec s$, le travail effectué est $W=\vec F\cdot\vec s$. Le produit scalaire choisit la composante de la force le long du déplacement. Si la force et le déplacement sont tous deux non nuls, cette composante est $|\vec F|\cos\theta$, où $\theta$ est l’angle entre les vecteurs. Le travail est positif pour $\theta<90^\circ$, zéro pour $\theta=90^\circ$, et négatif pour $\theta>90^\circ$. Si l’un ou l’autre des vecteurs est zéro, le travail est également zéro. Son unité est la joule, égale à un nouveauton fois un mètre.

Le signe peut être lu directement à partir des composantes lorsque le déplacement est parallèle à un axe. Si $\vec s=(s_x,0)$ avec $s_x>0$, alors $W=F_xs_x$. Le produit des composantes verticales de la force et du déplacement est zéro. Une force verticale peut avoir un effet physique important tout en faisant un travail nul pendant un déplacement horizontal.
:::

:::esempio{titolo="Travail positif et travail négatif"}
Une force constante de norme $10\,\mathrm{N}$ fait un angle de $60^\circ$ avec un déplacement horizontal de $2\,\mathrm{m}$. Le cosinus est de moitié, donc la projection de la force le long du déplacement est $5\,\mathrm{N}$.
$$
W=10\,\mathrm{N}\cdot 2\,\mathrm{m}\cdot\frac12
=10\,\mathrm{J}.
$$
Si une seconde force a la même norme et fait un angle de $120^\circ$ avec le même déplacement, le cosinus de cet angle est $-\dfrac12$. La projection de la seconde force est $-5\,\mathrm{N}$ et son travail est $-10\,\mathrm{J}$. La figure distingue la direction de la force de celle de son composant le long du déplacement.

::grafico{uguale=1 xmin=-6.5 xmax=6.5 ymin=-1.5 ymax=10.5 vettori="0,0,5,8.660254;0,0,-5,8.660254;0,0,2,0,s" etichette="3.08,4.2,F₁;-4.02,4.6,F₂" segmenti="5,0,5,8.660254;-5,0,-5,8.660254" titolo="Les projections le long de la direction du mouvement sont $5\,\mathrm{N}$ et $-5\,\mathrm{N}$. La flèche de déplacement indique seulement la direction."}
:::

:::attenzione
Pour calculer le travail à partir d’une force constante et d’un déplacement, utilisez l’angle entre ces deux vecteurs. L’angle que la force fait avec l’horizontale est égal à l’angle requis lorsque le déplacement est dans la direction horizontale positive. Si le déplacement est à gauche, une force inclinée à $60^\circ$ par rapport à l’axe horizontal positif fait un angle de $120^\circ$ avec le déplacement. Cette variation de l’angle inverse le signe du travail.
:::

:::esempio{titolo="Travaux effectués par deux forces pendant le même déplacement"}
Un objet subit un déplacement $\vec s=(4,0)\,\mathrm{m}$ sous les forces $\vec F_1=(8,2)\,\mathrm{N}$ et $\vec F_2=(-3,0)\,\mathrm{N}$. Le travail effectué par chacun est $8\cdot4\,\mathrm{J}=32\,\mathrm{J}$ et $(-3)\cdot4\,\mathrm{J}=-12\,\mathrm{J}$, respectivement. Le travail total est donc $20\,\mathrm{J}$. Le même résultat suit en trouvant d’abord le résultat $(5,2)\,\mathrm{N}$ et en prenant son produit scalaire avec le déplacement. Cette égalité découle de la propriété distributive du produit scalaire sur l’addition. Le signe du total dépend des contributions combinées le long de la direction du mouvement.
:::

## Produit vectoriel et orientation

:::definizione{#vettoriale titolo="Produit vectoriel dans l’espace"}
Le **produit vectoriel** $\vec A\times\vec B$ est un vecteur. Pour deux vecteurs non parallèles, il est perpendiculaire au plan qui les contient. Sa norme est $|\vec A||\vec B|\sin\theta$, l’aire du parallélogramme parcourue par les deux vecteurs. Pour déterminer le sens à l’aide de la règle de la main droite, replier les doigts de la main droite du premier vecteur vers le second en parcourant le plus petit angle. Le pouce indique le sens du produit vectoriel. La révision de l’ordre inverse la direction et laisse la norme inchangée. Si les vecteurs sont parallèles ou si l’un ou l’autre des vecteurs est zéro, le résultat est $\vec0$.

Dans un système de coordonnées cartésiennes droites, les composantes sont
$$
\vec A\times\vec B=
\bigl(A_yB_z-A_zB_y,\;
A_zB_x-A_xB_z,\;
A_xB_y-A_yB_x\bigr).
$$
Si $\vec A$ et $\vec B$ se trouvent dans le plan $xy$, les composantes $x$ et $y$ de leur produit vectoriel s’annulent. Seul le terme $A_xB_y-A_yB_x$ le long de $z$ reste. Avec $x$ pointant à droite et $y$ pointant vers le haut, la direction positive $z$ indique hors de la page.
:::

:::esempio{titolo="Aire et orientation dans le plan"}
Pour $\vec A=(3,0,0)$ et $\vec B=(1,2,0)$, le composant le long de $z$ est $3\cdot2-0\cdot1=6$. Le parallélogramme a la base $3$ et la hauteur perpendiculaire $2$, de sorte que sa surface est $6$. Dans la figure, la rotation de $\vec A$ à $\vec B$ est dans le sens antihoraire, vu du côté positif de l’axe $z$. Ainsi, le produit vectoriel est $(0,0,6)$.

::grafico{uguale=1 xmin=-1.1 xmax=5.4 ymin=-1.2 ymax=4.1 vettori="0,0,3,0,A;0,0,1,2,B" poligoni="0,0 3,0 4,2 1,2" linee="3,0 4,2 1,2" segmenti="1,0,1,2" etichette="1.2,1.07,2;2.6,2.7,+z sortant" titolo="Le parallélogramme a l’aire $6$. La prise de $A$ en premier et de $B$ en second donne la direction positive de $z$."}
:::

:::osservazione{titolo="Vérification à l’aide de produits scalaires"}
Le produit vectoriel est orthogonal pour les deux facteurs. Pour vérifier un calcul en trois dimensions, prenez deux produits scalaires. Par exemple, $\vec A=(1,2,0)$ et $\vec B=(0,1,1)$ donnent $\vec A\times\vec B=(2,-1,1)$. Ses produits scalaires avec $\vec A$ et $\vec B$ sont respectivement $2-2=0$ et $-1+1=0$. Cela confirme l’orthogonalité. Pour vérifier la direction, utilisez la règle de droite ou vérifiez le signe d’un composant avec la formule du produit vectoriel.
:::

:::esempio{titolo="Produit vectoriel de deux vecteurs à trois composantes"}
Soit $\vec A=(2,-1,3)$ et $\vec B=(1,4,-2)$. Comme les deux composantes verticaux ne sont pas zéro, le produit vectoriel peut avoir des composantes sur les trois axes. Calcul des composants dans l’ordre $x$, $y$, $z$ donne
$$
\begin{aligned}
(\vec A\times\vec B)_x&=(-1)(-2)-3\cdot4=-10\\[6pt]
(\vec A\times\vec B)_y&=3\cdot1-2(-2)=7\\[6pt]
(\vec A\times\vec B)_z&=2\cdot4-(-1)\cdot1=9.
\end{aligned}
$$
Pour vérifier le calcul, vérifiez que $2(-10)-7+3\cdot9=0$ et $(-10)+4\cdot7-2\cdot9=0$. Ces égalités confirment que le résultat est perpendiculaire aux deux vecteurs. La révision de l’ordre des facteurs donne $(10,-7,-9)$.
:::

## Moment d’une force

:::definizione{#momento titolo="Torque à peu près un point"}
Soit $O$ le point sur lequel la rotation doit être étudiée, et que $P$ soit le point où la force $\vec F$ agit. Le vecteur de position $\vec r$ fonctionne de $O$ à $P$. Le **couple** autour de $O$ est $\vec M_O=\vec r\times\vec F$. Sa norme est égale à la norme de la force par le bras moment, à la distance perpendiculaire de $O$ à la ligne d’action de la force. Si la ligne d’action passe par $O$, le bras du moment est zéro et la force produit un couple zéro à ce point.

Dans le plan $xy$, nous obtenons $M_{O,z}=r_xF_y-r_yF_x$. Un couple positif est considéré dans le sens antihoraire du côté positif de l’axe $z$. Un couple négatif est dans le sens horaire, du même point de vue. L’unité est le newton-mètre. Bien qu’il ait les mêmes dimensions que la joule, le newton-mètre ici indique l’unité de couple, une quantité vectorielle.
:::

:::esempio{titolo="Force inclinée appliquée à un levier"}
Une force avec les composantes $(3,-6,0)\,\mathrm{N}$ agit à un point $0.40\,\mathrm{m}$ du pivot le long de l’axe $x$ positif. Le vecteur de position est $\vec r=(0.40;\,0;\,0)\,\mathrm{m}$. La figure utilise différentes échelles pour la position et la force.
$$
\begin{aligned}
M_{O,z}&=r_xF_y-r_yF_x\\[6pt]
&=0.40\,\mathrm{m}\cdot(-6\,\mathrm{N})-0\\[6pt]
&=-2.4\,\mathrm{N\,m}.
\end{aligned}
$$
La composante horizontale de la force a une ligne d’action à travers le pivot, donc elle ne produit pas de couple. La composante verticale pointe vers le bas et agit à droite du pivot. Dans cette position, il tend à tourner le levier dans le sens horaire, en accord avec le signe du couple calculé.

::grafico{assi=0 uguale=1 xmin=-1.2 xmax=6.2 ymin=-3.8 ymax=1.7 riferimento="0.45,-2.3,0,1,x,y" linee="0,0 4,0" vettori="4,0,5.5,-3,F;4,0,4,-3;4,0,5.5,0" segmenti="4,-3,5.5,-3;5.5,0,5.5,-3" punti="0,0,pieno;4,0,pieno,P" etichette="-0.4,0.38,O;0.9,0.3,0.40 m;4.2,-2.35,−6 N;4.5,0.6,3 N" titolo="La composante verticale contribue au couple. La composante horizontale est parallèle au levier."}
:::

:::esempio{titolo="Couples opposés à peu près au même point"}
Deux forces descendantes agissent sur un levier horizontal. Une force de $12\,\mathrm{N}$ agit $0.30\,\mathrm{m}$ à gauche du pivot. Une force de $8\,\mathrm{N}$ agit $0.45\,\mathrm{m}$ à droite. Pour la première force, $r_x<0$ et $F_y<0$, son couple est donc positif et égal à $3.6\,\mathrm{N\,m}$. Pour la deuxième force, $r_x>0$ et $F_y<0$, son couple est donc négatif et égal à $-3.6\,\mathrm{N\,m}$. Les deux couples annulent le pivot. Les forces pointent dans la même direction, de sorte que la force verticale nette est $20\,\mathrm{N}$ vers le bas. Le couple et la force décrivent différents effets et sont vérifiés au moyen d’équations distinctes.
:::

:::osservazione{titolo="Choix du point de référence pour le calcul du couple"}
La même force peut produire des couples différents sur différents points. Une force descendante agissant à droite d’un pivot produit un couple dans le sens horaire autour du pivot. Son couple autour du point d’application est zéro parce que le vecteur de position est zéro. Si le point choisi se trouve sur la même droite verticale que la force, le bras moment est à nouveau zéro. Le choix du point fait donc partie du problème, même lorsque la force et son point d’application sont déjà connus.
:::
